// Asset: swivel_office_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'swivel_office_chair',
    name: 'Ergonomic Swivel Office Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'ergonomic_recline'],
    sceneTags: ['chair', 'office_chair', 'swivel', 'seating', 'furniture', 'office', 'ergonomic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_mesh', options: ['graphite_mesh', 'executive_cognac', 'nordic_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Mesh Chair', values: { colorway: 'graphite_mesh', accentColor: '', hasHeadrest: true, hasArmrests: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Task Chair', values: { colorway: 'nordic_pearl', accentColor: '', hasHeadrest: false, hasArmrests: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Reclined Executive Suite', values: { colorway: 'executive_cognac', accentColor: '', hasHeadrest: true, hasArmrests: true, reclineAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Shift Studio', values: { colorway: 'graphite_mesh', accentColor: '#00E5FF', hasHeadrest: true, hasArmrests: false, reclineAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mid-Back Armchair', values: { colorway: 'nordic_pearl', accentColor: '#FF9E2C', hasHeadrest: false, hasArmrests: true, reclineAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'ergonomic_standing_desk', 'office_filing_cabinet', 'dual_monitor_workstation'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_mesh', 'executive_cognac', 'nordic_pearl'], 'graphite_mesh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasHeadrest, hasArmrests, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        graphite_mesh: { fabric: '#3B424E', shell: '#262B34', metal: '#B8C4D0', darkMetal: '#323842', rubber: '#22262D', glow: '#00E5FF', badgeBg: '#1E232B' },
        executive_cognac: { fabric: '#8F532E', shell: '#3E2B20', metal: '#D4A24C', darkMetal: '#2E2825', rubber: '#26211E', glow: '#FF9E2C', badgeBg: '#2A1D15' },
        nordic_pearl: { fabric: '#7B8A9C', shell: '#DCE3EC', metal: '#C2CDD8', darkMetal: '#4D5562', rubber: '#3A404A', glow: '#2F6FD6', badgeBg: '#303947' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_mesh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rCaster: 0.028 * S,
        casterSpread: 0.305 * S,
        hubBotY: 0.078 * S,
        hubTopY: 0.145 * S,
        rHub: 0.048 * S,
        rGasOuter: 0.028 * S,
        rGasInner: 0.017 * S,
        mechY: 0.382 * S,
        mechW: 0.175 * S,
        mechH: 0.058 * S,
        mechD: 0.215 * S,
        seatW: 0.50 * S,
        seatD: 0.47 * S,
        seatH: 0.072 * S,
        seatCenterY: 0.436 * S,
        seatTopY: 0.472 * S,
        backW: 0.455 * S,
        backH: 0.545 * S,
        backBaseY: 0.095 * S,
        backZ: -0.215 * S,
        armX: 0.285 * S,
        armTopY: 0.652 * S,
        headW: 0.265 * S,
        headH: 0.135 * S,
        reclineMaxRad: THREE.MathUtils.degToRad(26),
        hasHeadrest,
        hasArmrests
    });

    const isLeather = colorway === 'executive_cognac';
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matFabric = makeMat('mat_chair_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: isLeather ? 0.72 : 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: isLeather ? 'leather' : 'cloth_fold'
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.05
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_chair_dark_metal', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBadge = makeCanvasDecal('mat_chair_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `700 ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-PRO', w * 0.5, h * 0.42, w * 0.78);
        ctx.fillStyle = glowHex;
        ctx.font = `600 ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('SERIES V1.0', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_mesh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_dark_metal) matByName.mat_chair_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Five-Star Cast Base, Casters & Pneumatic Gas Lift ----
    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [L.rHub * 0.85, L.hubBotY],
        [L.rHub, L.hubBotY + 0.015 * S],
        [L.rHub * 0.94, L.hubTopY - 0.010 * S],
        [L.rHub * 0.72, L.hubTopY],
        [0, L.hubTopY]
    ], lodSeg(14, 10));
    const hubMesh = markNamedPart(makeMesh('base_center_hub', hubGeo, matMetal));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rCaster * 0.88, -0.009 * S],
        [L.rCaster, -0.006 * S],
        [L.rCaster, 0.006 * S],
        [L.rCaster * 0.88, 0.009 * S],
        [0, 0.009 * S]
    ], lodSeg(12, 8));
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 8);
    const hoodGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.062 * S, 0.012 * S, 2, 2.3);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const tipX = dx * L.casterSpread;
        const tipZ = dz * L.casterSpread;

        const legGeo = makeTaperedTube([
            [dx * L.rHub * 0.55, L.hubTopY - 0.022 * S, dz * L.rHub * 0.55],
            [dx * L.casterSpread * 0.52, L.hubBotY + 0.026 * S, dz * L.casterSpread * 0.52],
            [tipX, 0.078 * S, tipZ]
        ], [0.024 * S, 0.020 * S, 0.016 * S], 8, 8, { profile: 'd_trim', aspect: 0.82, normalHint: [0, 1, 0] });
        const legMesh = markNamedPart(makeMesh(`base_star_leg_${i + 1}`, bakeConvexEdgeHighlight(legGeo), matMetal));
        animGroup.add(legMesh);

        const capGeo = makeLatheProfile([
            [0, 0.060 * S],
            [0.019 * S, 0.060 * S],
            [0.021 * S, 0.088 * S],
            [0.016 * S, 0.094 * S],
            [0, 0.094 * S]
        ], 10);
        const capMesh = makeMesh(`base_leg_cap_${i + 1}`, capGeo, matShell);
        capMesh.position.set(tipX, 0, tipZ);
        animGroup.add(capMesh);
        capGeo.dispose();

        const stemMesh = makeMesh(`caster_stem_${i + 1}`, stemGeo, matDarkMetal);
        stemMesh.position.set(tipX, 0.034 * S, tipZ);
        animGroup.add(stemMesh);

        const casterTrailX = tipX - dx * 0.014 * S;
        const casterTrailZ = tipZ - dz * 0.014 * S;
        const hoodMesh = makeMesh(`caster_hood_${i + 1}`, hoodGeo, matShell);
        hoodMesh.position.set(casterTrailX, L.rCaster + 0.016 * S, casterTrailZ);
        hoodMesh.rotation.y = ang;
        animGroup.add(hoodMesh);

        for (const sideSgn of [-1, 1]) {
            const perpX = dz * sideSgn * 0.016 * S;
            const perpZ = -dx * sideSgn * 0.016 * S;
            const wheelMesh = makeMesh(`caster_wheel_${i + 1}_${sideSgn > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
            wheelMesh.position.set(casterTrailX + perpX, L.rCaster, casterTrailZ + perpZ);
            wheelMesh.rotation.order = 'YXZ';
            wheelMesh.rotation.set(0, ang, Math.PI * 0.5);
            animGroup.add(wheelMesh);
        }
    }
    wheelGeo.dispose();
    stemGeo.dispose();
    hoodGeo.dispose();

    const gasOuterGeo = makeLatheProfile([
        [0, L.hubBotY + 0.010 * S],
        [L.rGasOuter, L.hubBotY + 0.010 * S],
        [L.rGasOuter, 0.275 * S],
        [L.rGasOuter * 0.85, 0.282 * S],
        [0, 0.282 * S]
    ], lodSeg(14, 10));
    const gasOuter = markNamedPart(makeMesh('gas_lift_cylinder', gasOuterGeo, matDarkMetal));
    const gasInnerGeo = makeLatheProfile([
        [0, 0.265 * S],
        [L.rGasInner, 0.265 * S],
        [L.rGasInner, L.mechY + 0.008 * S],
        [0, L.mechY + 0.008 * S]
    ], lodSeg(12, 8));
    const gasInner = markNamedPart(makeMesh('gas_lift_piston', gasInnerGeo, matMetal));
    animGroup.add(gasOuter, gasInner);
    gasOuterGeo.dispose();
    gasInnerGeo.dispose();

    // ---- 2. Swivel Assembly, Tilt Mechanism & Seat Cushion ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.mechY, 0], {
        role: 'swivel_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const mechBox = markNamedPart(makeMesh(
        'tilt_mechanism_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mechW, L.mechH, L.mechD, 0.012 * S, 2, smooth)),
        matDarkMetal
    ));
    mechBox.position.set(0, 0, -0.01 * S);
    swivelPivot.add(mechBox);

    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.026 * S, 0.018 * S],
        [0.028 * S, 0.056 * S],
        [0.020 * S, 0.064 * S],
        [0, 0.064 * S]
    ], 12);
    const tensionKnob = makeMesh('tilt_tension_knob', knobGeo, matRubber);
    tensionKnob.position.set(0, -0.018 * S, L.mechD * 0.42);
    tensionKnob.rotation.x = Math.PI * 0.5;
    const tensionRingGeo = makeLatheProfile([
        [0, 0],
        [0.027 * S, 0],
        [0.027 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 12);
    const tensionRing = makeMesh('tilt_tension_ring', tensionRingGeo, matGlow, false);
    tensionRing.position.set(0, -0.018 * S, L.mechD * 0.48);
    tensionRing.rotation.x = Math.PI * 0.5;
    swivelPivot.add(tensionKnob, tensionRing);
    knobGeo.dispose();
    tensionRingGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-L.mechW * 0.48, -0.008 * S, 0.02 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 0] }
    }));
    makeStrutBetween('height_lever_rod', [0.01 * S, 0, 0], [-0.125 * S, 0.006 * S, 0.012 * S], 0.0065 * S, matMetal, { parent: leverPivot, embed: 0.008 * S });
    const leverPaddle = makeMesh('height_lever_paddle', makeRoundedBox(0.062 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.4), matShell);
    leverPaddle.position.set(-0.145 * S, 0.008 * S, 0.014 * S);
    leverPivot.add(leverPaddle);

    const seatLocalY = L.seatCenterY - L.mechY;
    const seatPan = markNamedPart(makeMesh(
        'seat_under_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.94, 0.028 * S, L.seatD * 0.92, 0.012 * S, 2, smooth)),
        matShell
    ));
    seatPan.position.set(0, seatLocalY - L.seatH * 0.42, 0.015 * S);

    const seatCushion = markNamedPart(makeMesh(
        'seat_cushion_main',
        makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.030 * S, 3, 2.2),
        matFabric
    ));
    seatCushion.position.set(0, seatLocalY, 0.020 * S);

    const waterfallGeo = makeTaperedTube([
        [-L.seatW * 0.42, seatLocalY - 0.008 * S, L.seatD * 0.46 + 0.018 * S],
        [-L.seatW * 0.20, seatLocalY - 0.005 * S, L.seatD * 0.49 + 0.018 * S],
        [0, seatLocalY - 0.004 * S, L.seatD * 0.50 + 0.018 * S],
        [L.seatW * 0.20, seatLocalY - 0.005 * S, L.seatD * 0.49 + 0.018 * S],
        [L.seatW * 0.42, seatLocalY - 0.008 * S, L.seatD * 0.46 + 0.018 * S]
    ], [0.022 * S, 0.027 * S, 0.028 * S, 0.027 * S, 0.022 * S], 12, 10);
    const waterfallMesh = makeMesh('seat_waterfall_lip', waterfallGeo, matFabric);
    swivelPivot.add(seatPan, seatCushion, waterfallMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolsterGeo = makeTaperedTube([
            [sgn * L.seatW * 0.44, seatLocalY + 0.012 * S, -L.seatD * 0.36 + 0.02 * S],
            [sgn * L.seatW * 0.47, seatLocalY + 0.018 * S, 0.02 * S],
            [sgn * L.seatW * 0.44, seatLocalY + 0.010 * S, L.seatD * 0.36 + 0.02 * S]
        ], [0.020 * S, 0.028 * S, 0.020 * S], 10, 8);
        const bolster = makeMesh(`seat_bolster_${tag}`, bolsterGeo, matFabric);
        swivelPivot.add(bolster);
    }

    // ---- 3. Sculpted T-Armrests (Optional Structure) ----
    if (L.hasArmrests) {
        const armLocalTopY = L.armTopY - L.mechY;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bracketGeo = makeTaperedTube([
                [sgn * L.mechW * 0.35, -0.006 * S, 0.01 * S],
                [sgn * L.seatW * 0.46, -0.002 * S, 0.01 * S],
                [sgn * L.armX, 0.045 * S, 0.01 * S],
                [sgn * L.armX, armLocalTopY - 0.095 * S, 0.01 * S]
            ], [0.019 * S, 0.018 * S, 0.017 * S, 0.016 * S], 12, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] });
            const bracket = markNamedPart(makeMesh(`armrest_bracket_${tag}`, bakeConvexEdgeHighlight(bracketGeo), matMetal));

            const sleeve = makeMesh(
                `armrest_sleeve_${tag}`,
                makeRoundedBox(0.038 * S, 0.095 * S, 0.052 * S, 0.010 * S, 2, 2.4),
                matShell
            );
            sleeve.position.set(sgn * L.armX, armLocalTopY - 0.056 * S, 0.01 * S);

            const triggerBtn = makeMesh(
                `armrest_trigger_${tag}`,
                makeRoundedBox(0.012 * S, 0.028 * S, 0.020 * S, 0.004 * S, 1, 2.5),
                matMetal
            );
            triggerBtn.position.set(sgn * (L.armX + 0.020 * S), armLocalTopY - 0.036 * S, 0.01 * S);

            const pad = markNamedPart(makeMesh(
                `armrest_pad_${tag}`,
                makeRoundedBox(0.088 * S, 0.028 * S, 0.255 * S, 0.012 * S, 2, 2.3),
                matRubber
            ));
            pad.position.set(sgn * L.armX, armLocalTopY - 0.010 * S, 0.025 * S);

            swivelPivot.add(bracket, sleeve, triggerBtn, pad);
        }
    }

    // ---- 4. Reclining Backrest, Y-Spine Exoskeleton, Lumbar & Headrest ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, 0.006 * S, -L.mechD * 0.42], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-26, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', {
        rot: [-reclineAmount * L.reclineMaxRad, 0, 0]
    });

    const spineCenterGeo = makeTaperedTube([
        [0, 0, 0.025 * S],
        [0, 0.025 * S, -0.105 * S],
        [0, 0.145 * S, -0.165 * S],
        [0, 0.345 * S, -0.185 * S],
        [0, 0.560 * S, -0.168 * S]
    ], [0.032 * S, 0.030 * S, 0.028 * S, 0.025 * S, 0.020 * S], 14, 10, { profile: 'd_trim', aspect: 1.45, normalHint: [1, 0, 0] });
    const spineCenter = markNamedPart(makeMesh('backrest_spine_center', bakeConvexEdgeHighlight(spineCenterGeo), matMetal));
    backrestOff.add(spineCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const yArmGeo = makeTaperedTube([
            [sgn * 0.015 * S, 0.335 * S, -0.180 * S],
            [sgn * 0.115 * S, 0.445 * S, -0.168 * S],
            [sgn * L.backW * 0.40, 0.565 * S, -0.145 * S]
        ], [0.022 * S, 0.018 * S, 0.014 * S], 10, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, -1] });
        const yArm = makeMesh(`backrest_y_arm_${tag}`, bakeConvexEdgeHighlight(yArmGeo), matMetal);
        backrestOff.add(yArm);
    }

    // Rear recessed badge housing + 256px branding decal + subtle spine LED strip (BACK 3/4 detail)
    const badgeHost = markNamedPart(makeMesh(
        'backrest_rear_badge_plate',
        makeRecessedPanel(0.115 * S, 0.068 * S, 0.024 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '-z' }),
        matShell
    ));
    badgeHost.position.set(0, 0.360 * S, -0.194 * S);
    backrestOff.add(badgeHost);
    mountSurfaceDecal('backrest_brand_decal', badgeHost, matBadge, [0.086 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.008 * S
    });

    const spineLed = makeMesh('backrest_spine_led', makeRoundedBox(0.014 * S, 0.140 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    spineLed.position.set(0, 0.220 * S, -0.192 * S);
    backrestOff.add(spineLed);

    // Ergonomic curved backrest shell + stepped mesh upholstery + side bolsters
    const backCenterY = L.backBaseY + L.backH * 0.5;
    const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.024 * S, 0.72, 0.22, { segX: 12, segY: 12, oval: 0.22 });
    const backShell = markNamedPart(makeMesh('backrest_outer_shell', backShellGeo, matShell));
    backShell.position.set(0, backCenterY, -0.150 * S);
    backShell.rotation.y = Math.PI;

    const backMeshGeo = makeCurvedPatch(L.backW * 0.90, L.backH * 0.91, 0.022 * S, 0.68, 0.20, { segX: 12, segY: 12, oval: 0.20 });
    const backMesh = markNamedPart(makeMesh('backrest_cushion_mesh', backMeshGeo, matFabric));
    backMesh.position.set(0, backCenterY, -0.132 * S);
    backMesh.rotation.y = Math.PI;
    backrestOff.add(backShell, backMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frameRailGeo = makeTaperedTube([
            [sgn * L.backW * 0.42, L.backBaseY + 0.035 * S, -0.125 * S],
            [sgn * L.backW * 0.47, backCenterY, -0.118 * S],
            [sgn * L.backW * 0.41, L.backBaseY + L.backH - 0.035 * S, -0.122 * S]
        ], [0.016 * S, 0.020 * S, 0.016 * S], 10, 8);
        const frameRail = makeMesh(`backrest_side_rail_${tag}`, frameRailGeo, matShell);
        backrestOff.add(frameRail);
    }

    // Adjustable lumbar support bridge + dual rear tension dials
    const lumbarPad = markNamedPart(makeMesh(
        'lumbar_support_pad',
        makeRoundedBox(L.backW * 0.78, 0.098 * S, 0.034 * S, 0.016 * S, 2, 2.2),
        matFabric
    ));
    lumbarPad.position.set(0, L.backBaseY + 0.145 * S, -0.124 * S);
    const lumbarBridge = makeMesh(
        'lumbar_support_bridge',
        makeRoundedBox(L.backW * 0.84, 0.052 * S, 0.026 * S, 0.010 * S, 2, 2.4),
        matShell
    );
    lumbarBridge.position.set(0, L.backBaseY + 0.145 * S, -0.168 * S);
    backrestOff.add(lumbarPad, lumbarBridge);

    const dialGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.014 * S],
        [0.016 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const dial = makeMesh(`lumbar_dial_${sgn > 0 ? 'l' : 'r'}`, dialGeo, matMetal);
        dial.position.set(sgn * L.backW * 0.34, L.backBaseY + 0.145 * S, -0.178 * S);
        dial.rotation.x = -Math.PI * 0.5;
        backrestOff.add(dial);
    }
    dialGeo.dispose();

    // ---- 5. Ergonomic Headrest (Optional Structure) ----
    if (L.hasHeadrest) {
        const topBackY = L.backBaseY + L.backH;
        const neckStalkGeo = makeTaperedTube([
            [0, topBackY - 0.085 * S, -0.164 * S],
            [0, topBackY + 0.020 * S, -0.158 * S],
            [0, topBackY + 0.095 * S, -0.128 * S]
        ], [0.020 * S, 0.018 * S, 0.015 * S], 10, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [1, 0, 0] });
        const neckStalk = markNamedPart(makeMesh('headrest_neck_stalk', bakeConvexEdgeHighlight(neckStalkGeo), matMetal));

        const headShell = makeMesh(
            'headrest_rear_shell',
            makeRoundedBox(L.headW * 0.92, L.headH * 0.86, 0.026 * S, 0.012 * S, 2, 2.4),
            matShell
        );
        headShell.position.set(0, topBackY + 0.105 * S, -0.122 * S);
        headShell.rotation.x = 0.16;

        const headCushion = markNamedPart(makeMesh(
            'headrest_cushion',
            makeRoundedBox(L.headW, L.headH, 0.068 * S, 0.026 * S, 3, 2.2),
            matFabric
        ));
        headCushion.position.set(0, topBackY + 0.105 * S, -0.094 * S);
        headCushion.rotation.x = 0.16;

        backrestOff.add(neckStalk, headShell, headCushion);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', swivelPivot, [0, L.seatTopY - L.mechY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addAutoCollider([hubMesh, seatCushion, seatPan], { name: 'col_chair_base', type: 'box', parentNode: swivelPivot, layer: 'prop' });
    addAutoCollider([backShell, backMesh, lumbarPad], { name: 'col_chair_back', type: 'box', parentNode: backrestOff, layer: 'prop' });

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