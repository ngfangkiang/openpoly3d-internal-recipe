// Asset: molded_cockpit_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Molded ergonomic cockpit chair with G2 cocoon shell, 5-star cast base,
// reclining backrest, under-seat retractable footrest slide, and optional flight control pods.

export const meta = {
    id: 'molded_cockpit_chair',
    name: 'Molded Cockpit Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ergonomic_seating', 'swivel_chair', 'reclining_backrest', 'retractable_footrest'],
    sceneTags: ['chair', 'cockpit', 'molded', 'seating', 'office', 'studio', 'ergonomic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_ivory', options: ['orbital_ivory', 'stealth_carbon', 'aero_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.60, max: 0.78, step: 0.03 },
        hasControlPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Ivory Cockpit', values: { colorway: 'orbital_ivory', accentColor: '', widthSpan: 0.68, hasControlPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aero Lounge', values: { colorway: 'aero_cobalt', accentColor: '', widthSpan: 0.60, hasControlPods: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Reclined Command Suite', values: { colorway: 'stealth_carbon', accentColor: '', widthSpan: 0.78, hasControlPods: true, openAmount: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Telemetry Mode', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', widthSpan: 0.71, hasControlPods: true, openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Executive Minimal Shell', values: { colorway: 'orbital_ivory', accentColor: '#FF9E2C', widthSpan: 0.65, hasControlPods: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['curved_cockpit_desk', 'articulated_monitor_rig', 'acoustic_studio_pod', 'ergonomic_foot_ottoman'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCurvedPatch,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_ivory', 'stealth_carbon', 'aero_cobalt'], 'orbital_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.60, 0.78, 0.68);
    const hasControlPods = options.hasControlPods !== undefined ? Boolean(options.hasControlPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasControlPods, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_ivory: { shell: '#EEF2F7', cushion: '#323A46', bolster: '#465161', metal: '#C0CAD6', trim: '#2B313B', glow: '#00E5FF' },
        stealth_carbon: { shell: '#2B303A', cushion: '#3E4552', bolster: '#C93B4B', metal: '#98A4B3', trim: '#1E222A', glow: '#FF9E2C' },
        aero_cobalt: { shell: '#2F6FD6', cushion: '#EAEFF5', bolster: '#3A4659', metal: '#C4CFD9', trim: '#232B38', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chairW: widthSpan * S,
        seatW: widthSpan * 0.80 * S,
        seatD: 0.50 * S,
        seatY: 0.45 * S,
        swivelY: 0.34 * S,
        seatLocalY: 0.11 * S,
        backH: 0.76 * S,
        backW: widthSpan * 0.78 * S,
        headH: 0.19 * S,
        headW: widthSpan * 0.44 * S,
        rBase: 0.33 * S,
        rCaster: 0.028 * S,
        casterHubY: 0.028 * S,
        baseHubY: 0.115 * S,
        rColBot: 0.036 * S,
        rColTop: 0.024 * S,
        armY: 0.25 * S,
        armX: widthSpan * 0.47 * S,
        footrestStroke: 0.30 * S,
        reclineMaxRad: (26 * Math.PI) / 180,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_cockpit_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.32, metalness: 0.08,
        clearcoat: 0.42, clearcoatRoughness: 0.22, hdrClearcoat: 0.72,
        microKind: 'panel_lines'
    });
    const matCushion = makeMat('mat_cockpit_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02,
        microKind: 'leather'
    });
    const matBolster = makeMat('mat_cockpit_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_cockpit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_cockpit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.08,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_cockpit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matRearBadge = makeCanvasDecal('mat_cockpit_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO-09', w * 0.5, h * 0.40, w * 0.80);
        ctx.fillStyle = glowHex;
        ctx.font = '600 22px monospace';
        ctx.fillText('COCKPIT SERIES', w * 0.5, h * 0.72, w * 0.82);
    }, {
        width: 256, height: 128, roughness: 0.28, metalness: 0.15,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matPodScreen = hasControlPods ? makeCanvasDecal('mat_cockpit_pod_ui', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const barH = 22 + ((i * 19) % 44);
            ctx.fillRect(20 + i * 28, h - 20 - barH, 16, barH);
        }
        ctx.fillStyle = '#D9E6F2';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('SYNC', 136, 22, 100);
        ctx.fillStyle = glowHex;
        ctx.fillText('98%', 136, 56, 100);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.08,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    }) : null;

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cockpit_shell) matByName.mat_cockpit_shell.color.set(p.shell);
        if (matByName.mat_cockpit_cushion) matByName.mat_cockpit_cushion.color.set(p.cushion);
        if (matByName.mat_cockpit_bolster) matByName.mat_cockpit_bolster.color.set(p.bolster);
        if (matByName.mat_cockpit_metal) matByName.mat_cockpit_metal.color.set(p.metal);
        if (matByName.mat_cockpit_trim) matByName.mat_cockpit_trim.color.set(p.trim);
        if (matByName.mat_cockpit_glow) {
            matByName.mat_cockpit_glow.color.set(g);
            setDayEmissive(matByName.mat_cockpit_glow, g, 0.25);
            setNightEmissive(matByName.mat_cockpit_glow, g, 1.50);
        }
        if (matByName.mat_cockpit_rear_badge) {
            setDayEmissive(matByName.mat_cockpit_rear_badge, g, 0.12);
            setNightEmissive(matByName.mat_cockpit_rear_badge, g, 0.65);
        }
        if (matByName.mat_cockpit_pod_ui) {
            setDayEmissive(matByName.mat_cockpit_pod_ui, g, 0.20);
            setNightEmissive(matByName.mat_cockpit_pod_ui, g, 1.10);
        }
    });

    // ---- 1. 5-Star Cast Aluminum Pedestal & Gas-Lift Column ----
    const colGeo = makeLatheProfile([
        [0, L.baseHubY - 0.03 * S],
        [L.rColBot * 1.45, L.baseHubY - 0.03 * S],
        [L.rColBot * 1.52, L.baseHubY + 0.025 * S],
        [L.rColBot, L.baseHubY + 0.045 * S],
        [L.rColBot * 0.96, L.baseHubY + 0.145 * S],
        [L.rColTop * 1.15, L.baseHubY + 0.155 * S],
        [L.rColTop, L.baseHubY + 0.165 * S],
        [L.rColTop, L.swivelY + 0.02 * S],
        [0, L.swivelY + 0.02 * S]
    ], 14);
    const centerCol = markNamedPart(makeMesh('pedestal_gas_column', colGeo, matMetal));
    animGroup.add(centerCol);
    colGeo.dispose();

    const bellowsGeo = makeLatheProfile([
        [0, L.baseHubY + 0.04 * S],
        [L.rColBot * 1.14, L.baseHubY + 0.04 * S],
        [L.rColBot * 1.06, L.baseHubY + 0.075 * S],
        [L.rColBot * 1.12, L.baseHubY + 0.11 * S],
        [L.rColBot * 1.02, L.baseHubY + 0.145 * S],
        [0, L.baseHubY + 0.145 * S]
    ], 12);
    const colBellows = makeMesh('pedestal_bellows_sleeve', bellowsGeo, matTrim);
    animGroup.add(colBellows);
    bellowsGeo.dispose();

    const casterWheelGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rCaster * 0.78, -0.020 * S],
        [L.rCaster, -0.014 * S],
        [L.rCaster, 0.014 * S],
        [L.rCaster * 0.78, 0.020 * S],
        [0, 0.020 * S]
    ], 12);
    const casterHoodGeo = makeRoundedBox(0.044 * S, 0.040 * S, 0.056 * S, 0.014 * S, 2, 2.4);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
        const ux = Math.sin(ang);
        const uz = Math.cos(ang);
        const tipX = ux * L.rBase;
        const tipZ = uz * L.rBase;
        makeStrutBetween(
            `pedestal_leg_${i + 1}`,
            [ux * 0.032 * S, L.baseHubY + 0.008 * S, uz * 0.032 * S],
            [tipX, L.casterHubY + 0.036 * S, tipZ],
            [0.024 * S, 0.016 * S],
            matMetal,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
        const hood = makeMesh(`caster_hood_${i + 1}`, casterHoodGeo, matTrim);
        hood.position.set(tipX, L.casterHubY + 0.020 * S, tipZ);
        hood.rotation.y = ang;
        const wheel = makeMesh(`caster_wheel_${i + 1}`, casterWheelGeo, matTrim);
        wheel.position.set(tipX, L.casterHubY, tipZ);
        wheel.rotation.set(0, ang, Math.PI * 0.5);
        animGroup.add(hood, wheel);
    }
    casterWheelGeo.dispose();
    casterHoodGeo.dispose();

    // ---- 2. Swivel Pivot & Under-Seat Tilt Mechanism ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const mechHousing = markNamedPart(makeMesh('seat_tilt_mechanism', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.26 * S, 0.014 * S, 2, 2.5)), matTrim));
    mechHousing.position.set(0, 0.026 * S, -0.01 * S);
    swivelPivot.add(mechHousing);

    const tensionKnobGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.014 * S], [0.028 * S, 0.044 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const tensionKnob = makeMesh('tilt_tension_knob', tensionKnobGeo, matTrim);
    tensionKnob.position.set(0, -0.042 * S, 0.075 * S);
    swivelPivot.add(tensionKnob);
    tensionKnobGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-0.105 * S, 0.024 * S, 0.01 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-22, 22] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, openAmount * 0.24] });
    makeStrutBetween('lever_shaft', [0.01 * S, 0, 0], [-0.125 * S, -0.008 * S, 0], 0.008 * S, matMetal, { parent: leverOff, embed: 0.010 * S });
    const leverPaddle = makeMesh('lever_paddle', makeRoundedBox(0.064 * S, 0.014 * S, 0.046 * S, 0.005 * S, 2, 2.4), matTrim);
    leverPaddle.position.set(-0.145 * S, -0.008 * S, 0);
    leverOff.add(leverPaddle);

    // ---- 3. Molded Lower Cockpit Bucket Shell & Contoured Seat Cushions ----
    const lowerShell = markNamedPart(makeMesh('cockpit_seat_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.07 * S, 0.068 * S, L.seatD + 0.06 * S, 0.028 * S, 3, L.smooth)), matShell));
    lowerShell.position.set(0, L.seatLocalY - 0.044 * S, 0.01 * S);
    swivelPivot.add(lowerShell);

    const seatCushion = markNamedPart(makeMesh('cockpit_seat_cushion', makeRoundedBox(L.seatW * 0.78, 0.074 * S, L.seatD * 0.88, 0.032 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatLocalY - 0.008 * S, 0.02 * S);
    swivelPivot.add(seatCushion);

    const frontWaterfall = makeMesh('seat_waterfall_bolster', makeRoundedBox(L.seatW * 0.86, 0.066 * S, 0.11 * S, 0.028 * S, 3, 2.2), matBolster);
    frontWaterfall.position.set(0, L.seatLocalY - 0.016 * S, L.seatD * 0.44);
    frontWaterfall.rotation.x = 0.22;
    swivelPivot.add(frontWaterfall);

    const sideCheekPts = [
        [-0.24 * S, -0.03 * S],
        [0.24 * S, -0.03 * S],
        [0.21 * S, 0.07 * S],
        [-0.10 * S, 0.13 * S],
        [-0.25 * S, 0.11 * S]
    ];
    const sideShellGeo = makeBeveledExtrude(sideCheekPts, 0.042 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 });
    const thighBolsterGeo = makeRoundedBox(0.088 * S, 0.088 * S, L.seatD * 0.82, 0.034 * S, 3, 2.2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shellSide = markNamedPart(makeMesh(`seat_shell_wing_${tag}`, sideShellGeo, matShell));
        shellSide.position.set(sgn * (L.seatW * 0.5 + 0.012 * S), L.seatLocalY - 0.026 * S, 0.01 * S);
        shellSide.rotation.z = -sgn * 0.14;
        const thighBolster = makeMesh(`seat_thigh_bolster_${tag}`, thighBolsterGeo, matBolster);
        thighBolster.position.set(sgn * (L.seatW * 0.40), L.seatLocalY + 0.012 * S, 0.025 * S);
        thighBolster.rotation.z = -sgn * 0.18;
        swivelPivot.add(shellSide, thighBolster);
    }
    sideShellGeo.dispose();
    thighBolsterGeo.dispose();

    // ---- 4. Sculpted C-Frame Armrests & Optional Cockpit Control Pods ----
    const armPadGeo = makeRoundedBox(0.095 * S, 0.036 * S, 0.30 * S, 0.014 * S, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;
        makeStrutBetween(`arm_strut_low_${tag}`, [sgn * (L.seatW * 0.34), L.seatLocalY - 0.055 * S, -0.02 * S], [ax, L.seatLocalY - 0.015 * S, -0.02 * S], 0.018 * S, matMetal, { parent: swivelPivot, embed: 0.015 * S });
        makeStrutBetween(`arm_strut_up_${tag}`, [ax, L.seatLocalY - 0.015 * S, -0.02 * S], [ax, L.armY - 0.012 * S, 0.01 * S], 0.017 * S, matMetal, { parent: swivelPivot, embed: 0.015 * S });
        const armShell = makeMesh(`arm_shell_cradle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.024 * S, 0.32 * S, 0.009 * S, 2, 2.5)), matShell);
        armShell.position.set(ax, L.armY - 0.014 * S, 0.03 * S);
        const armPad = markNamedPart(makeMesh(`arm_pad_${tag}`, armPadGeo, matCushion));
        armPad.position.set(ax, L.armY + 0.010 * S, 0.02 * S);
        swivelPivot.add(armShell, armPad);

        if (hasControlPods) {
            const podBase = markNamedPart(makeMesh(`control_pod_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.145 * S, 0.012 * S, 2, 2.5)), matTrim));
            podBase.position.set(ax, L.armY - 0.002 * S, 0.23 * S);
            swivelPivot.add(podBase);

            const ledStrip = makeMesh(`control_pod_led_${tag}`, makeRoundedBox(0.082 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
            ledStrip.position.set(ax, L.armY + 0.016 * S, 0.295 * S);
            swivelPivot.add(ledStrip);

            if (sgn > 0) {
                const throttleGrip = makeMesh('control_pod_throttle_l', makeRoundedBox(0.068 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, 2.3), matMetal);
                throttleGrip.position.set(ax, L.armY + 0.032 * S, 0.23 * S);
                throttleGrip.rotation.x = 0.25;
                swivelPivot.add(throttleGrip);
            } else {
                const stickStem = makeStrutBetween('control_pod_stick_r', [ax, L.armY + 0.012 * S, 0.22 * S], [ax, L.armY + 0.088 * S, 0.235 * S], 0.011 * S, matMetal, { parent: swivelPivot, embed: 0.010 * S });
                stickStem.name = 'control_pod_stick_r';
                const stickHead = makeMesh('control_pod_stick_cap_r', makeRoundedBox(0.032 * S, 0.038 * S, 0.032 * S, 0.012 * S, 2, 2.3), matBolster);
                stickHead.position.set(ax, L.armY + 0.095 * S, 0.238 * S);
                swivelPivot.add(stickHead);
            }

            if (matPodScreen) {
                const screenBezel = makeMesh(`control_pod_screen_${tag}`, makeRoundedBox(0.086 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.4), matShell);
                screenBezel.position.set(ax, L.armY + 0.024 * S, 0.175 * S);
                screenBezel.rotation.x = -0.35;
                swivelPivot.add(screenBezel);
                mountSurfaceDecal(`control_pod_decal_${tag}`, screenBezel, matPodScreen, [0.074 * S, 0.038 * S], {
                    face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: swivelPivot
                });
            }
        }
    }
    armPadGeo.dispose();

    // ---- 5. Under-Seat Retractable Footrest Slide (prismatic_slide) ----
    const footrestPivot = markNamedPart(mountPivotAtLocal('drawer_footrest_pivot', swivelPivot, [0, L.seatLocalY - 0.082 * S, L.seatD * 0.34], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.footrestStroke] }, defaultOpenRatio: openAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_slide_offset', { pos: [0, 0, openAmount * L.footrestStroke] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footrest_rail_${tag}`, [sgn * 0.11 * S, 0, -0.32 * S], [sgn * 0.11 * S, 0, 0.04 * S], 0.010 * S, matMetal, { parent: footrestOff, embed: 0.008 * S });
    }
    const footrestTray = markNamedPart(makeMesh('footrest_shell_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.026 * S, 0.18 * S, 0.010 * S, 2, 2.5)), matShell));
    footrestTray.position.set(0, -0.004 * S, 0.05 * S);
    footrestTray.rotation.x = 0.18;
    const footrestPad = makeMesh('footrest_cushion', makeRoundedBox(0.29 * S, 0.034 * S, 0.155 * S, 0.014 * S, 2, 2.2), matCushion);
    footrestPad.position.set(0, 0.016 * S, 0.055 * S);
    footrestPad.rotation.x = 0.18;
    footrestOff.add(footrestTray, footrestPad);

    // ---- 6. Articulated Reclining Molded Cockpit Backrest ----
    const reclinePivot = markNamedPart(mountPivotAtLocal('recline_pivot', swivelPivot, [0, L.seatLocalY - 0.02 * S, -L.seatD * 0.44], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-30, 0] }, defaultOpenRatio: openAmount
    }));
    const reclineOff = makeOffsetGroup(reclinePivot, 'recline_offset', { rot: [-openAmount * L.reclineMaxRad, 0, 0] });

    // Rear heavy-duty aluminum spine bracket bridging seat hinge to molded shell
    makeStrutBetween('spine_hinge_bracket_l', [0.065 * S, -0.02 * S, -0.02 * S], [0.065 * S, 0.24 * S, -0.082 * S], 0.018 * S, matMetal, { parent: reclineOff, embed: 0.016 * S });
    makeStrutBetween('spine_hinge_bracket_r', [-0.065 * S, -0.02 * S, -0.02 * S], [-0.065 * S, 0.24 * S, -0.082 * S], 0.018 * S, matMetal, { parent: reclineOff, embed: 0.016 * S });

    const hingeKnuckle = makeMesh('recline_hinge_knuckle', makeRoundedBox(0.22 * S, 0.056 * S, 0.056 * S, 0.018 * S, 2, 2.4), matMetal);
    hingeKnuckle.position.set(0, 0, -0.01 * S);
    reclineOff.add(hingeKnuckle);

    // Molded curved cockpit outer shell (negative curvX wraps side edges forward toward +Z)
    const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.044 * S, -0.78 / S, -0.14 / S, { segX: 16, segY: 16, oval: 0.28 });
    const backShell = markNamedPart(makeMesh('cockpit_back_shell', bakeConvexEdgeHighlight(backShellGeo), matShell));
    backShell.position.set(0, L.backH * 0.50 + 0.02 * S, -0.055 * S);
    backShell.rotation.x = -0.10;
    reclineOff.add(backShell);

    // Rear Spine Panel, Cooling Louvers, Telemetry Badge & Accent LED Strip (Back 3/4 Polish)
    const rearSpinePanel = markNamedPart(makeMesh('back_rear_spine_panel', makeRecessedPanel(L.backW * 0.42, L.backH * 0.64, 0.032 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '-z' }), matTrim));
    rearSpinePanel.position.set(0, L.backH * 0.48 + 0.02 * S, -0.092 * S);
    rearSpinePanel.rotation.x = -0.10;
    reclineOff.add(rearSpinePanel);

    const rearBadgePlate = makeMesh('back_telemetry_plate', makeRoundedBox(0.15 * S, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.5), matMetal);
    rearBadgePlate.position.set(0, L.backH * 0.66 + 0.02 * S, -0.118 * S);
    rearBadgePlate.rotation.x = -0.10;
    reclineOff.add(rearBadgePlate);
    mountSurfaceDecal('back_telemetry_decal', rearBadgePlate, matRearBadge, [0.132 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: reclineOff
    });

    for (let i = 0; i < 4; i++) {
        const ventY = L.backH * (0.28 + i * 0.075) + 0.02 * S;
        const ventSlat = makeMesh(`back_vent_slat_${i + 1}`, makeRoundedBox(L.backW * 0.30, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
        ventSlat.position.set(0, ventY, -0.106 * S + (i - 1.5) * 0.005 * S);
        ventSlat.rotation.x = -0.35;
        reclineOff.add(ventSlat);
    }

    const rearSpineLed = makeMesh('back_spine_accent_led', makeRoundedBox(0.018 * S, L.backH * 0.56, 0.014 * S, 0.005 * S, 1, 2.4), matGlow, false);
    rearSpineLed.position.set(0, L.backH * 0.48 + 0.02 * S, -0.112 * S);
    rearSpineLed.rotation.x = -0.10;
    reclineOff.add(rearSpineLed);

    // Front Ergonomic Backrest Cushions (Lumbar, Torso, Shoulder Wings & Harness Bezels)
    const lumbarPad = markNamedPart(makeMesh('back_lumbar_cushion', makeRoundedBox(L.backW * 0.72, 0.18 * S, 0.088 * S, 0.036 * S, 3, 2.2), matBolster));
    lumbarPad.position.set(0, 0.16 * S, 0.016 * S);
    lumbarPad.rotation.x = -0.06;
    reclineOff.add(lumbarPad);

    const upperBackPad = markNamedPart(makeMesh('back_torso_cushion', makeRoundedBox(L.backW * 0.68, 0.36 * S, 0.072 * S, 0.030 * S, 3, 2.2), matCushion));
    upperBackPad.position.set(0, 0.42 * S, -0.006 * S);
    upperBackPad.rotation.x = -0.11;
    reclineOff.add(upperBackPad);

    const shoulderWingGeo = makeRoundedBox(0.096 * S, 0.44 * S, 0.105 * S, 0.036 * S, 3, 2.2);
    const harnessBezelGeo = makeRecessedPanel(0.095 * S, 0.052 * S, 0.036 * S, 0.012 * S, 0.024 * S, 0.005 * S, { face: '+z' });
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`back_shoulder_bolster_${tag}`, shoulderWingGeo, matBolster);
        wing.position.set(sgn * (L.backW * 0.38), 0.38 * S, 0.024 * S);
        wing.rotation.set(-0.10, -sgn * 0.32, sgn * 0.08);
        const bezel = makeMesh(`back_harness_grommet_${tag}`, harnessBezelGeo, matMetal);
        bezel.position.set(sgn * (L.backW * 0.21), 0.61 * S, -0.032 * S);
        bezel.rotation.x = -0.11;
        const bolt = makeMesh(`back_rear_bolt_${tag}`, boltGeo, matMetal);
        bolt.position.set(sgn * (L.backW * 0.24), 0.22 * S, -0.094 * S);
        bolt.rotation.x = -Math.PI * 0.5 - 0.10;
        reclineOff.add(wing, bezel, bolt);
    }
    shoulderWingGeo.dispose();
    harnessBezelGeo.dispose();
    boltGeo.dispose();

    // Contoured Cockpit Headrest Pillow & Dual Chrome Stays
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`headrest_stay_${tag}`, [sgn * 0.065 * S, L.backH - 0.04 * S, -0.068 * S], [sgn * 0.065 * S, L.backH + 0.075 * S, -0.068 * S], 0.011 * S, matMetal, { parent: reclineOff, embed: 0.014 * S });
    }
    const headrestShell = makeMesh('headrest_molded_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.035 * S, L.headH, 0.056 * S, 0.022 * S, 3, L.smooth)), matShell);
    headrestShell.position.set(0, L.backH + 0.085 * S, -0.078 * S);
    headrestShell.rotation.x = 0.06;
    const headrestPad = markNamedPart(makeMesh('headrest_pillow', makeRoundedBox(L.headW, L.headH * 0.86, 0.074 * S, 0.032 * S, 3, 2.2), matCushion));
    headrestPad.position.set(0, L.backH + 0.082 * S, -0.038 * S);
    headrestPad.rotation.x = 0.06;
    reclineOff.add(headrestShell, headrestPad);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', swivelPivot, [0, L.seatLocalY, 0.02 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('cup_slot', swivelPivot, [L.armX, L.armY + 0.028 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', footrestOff, [0, 0.034 * S, 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_cockpit_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(reclineOff, { name: 'col_cockpit_backrest', type: 'box', parentNode: reclineOff, layer: 'prop' });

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