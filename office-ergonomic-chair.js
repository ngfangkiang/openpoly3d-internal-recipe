// Asset: office_ergonomic_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated 5-star caster base, swivel hub, recline backrest with Y-spine exoskeleton, lumbar pod & 4D armrests.

export const meta = {
    id: 'office_ergonomic_chair',
    name: 'Office Ergonomic Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'recline_backrest', 'office_workstation'],
    sceneTags: ['chair', 'office', 'ergonomic', 'furniture', 'seating', 'workstation', 'mesh'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_mesh', options: ['graphite_mesh', 'arctic_studio', 'executive_cognac'] },
        seatWidth: { type: 'number', group: 'proportion', default: 0.52, min: 0.46, max: 0.60, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Graphite Pro Mesh',
            values: { colorway: 'graphite_mesh', seatWidth: 0.52, scale: 1.0, hasHeadrest: true, hasArmrests: true, reclineAmount: 0.15, nightMode: false }
        },
        compact_min: {
            label: 'Compact Armless Task',
            values: { colorway: 'arctic_studio', seatWidth: 0.46, scale: 0.92, hasHeadrest: false, hasArmrests: false, reclineAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Wide Executive Cognac',
            values: { colorway: 'executive_cognac', seatWidth: 0.58, scale: 1.08, hasHeadrest: true, hasArmrests: true, reclineAmount: 0.35, nightMode: false }
        },
        night_or_state: {
            label: 'Late Night Recline',
            values: { colorway: 'graphite_mesh', seatWidth: 0.54, scale: 1.0, hasHeadrest: true, hasArmrests: true, reclineAmount: 0.85, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mid-Back Studio Chair',
            values: { colorway: 'arctic_studio', seatWidth: 0.50, scale: 1.0, hasHeadrest: false, hasArmrests: true, reclineAmount: 0.10, nightMode: false }
        }
    },
    relatedAssets: ['golden_artisan_desk', 'standing_workstation_desk', 'studio_monitor_arm', 'office_filing_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_mesh', 'arctic_studio', 'executive_cognac'], 'graphite_mesh');
    const seatWidth = clamp(options.seatWidth, 0.46, 0.60, 0.52);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, seatWidth, scale: S, hasHeadrest, hasArmrests, reclineAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        graphite_mesh: {
            upholstery: '#353B45', meshBack: '#2A3039', frame: '#23272F',
            metal: '#BCC6D2', rubber: '#1F232A', accent: '#2F6FD6', glow: '#00E5FF'
        },
        arctic_studio: {
            upholstery: '#D9DFE8', meshBack: '#C5CEDB', frame: '#E5E9F0',
            metal: '#C4CDD8', rubber: '#4E5766', accent: '#3B8C5A', glow: '#56E39F'
        },
        executive_cognac: {
            upholstery: '#8C4E2B', meshBack: '#6E3B1E', frame: '#262930',
            metal: '#D0B078', rubber: '#222429', accent: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_mesh;

    const L = strictLayout({
        S,
        rCaster: 0.028 * S,
        casterW: 0.015 * S,
        rBase: 0.315 * S,
        rHub: 0.052 * S,
        hubBotY: 0.072 * S,
        hubTopY: 0.148 * S,
        rCylOuter: 0.027 * S,
        rCylInner: 0.016 * S,
        mechY: 0.376 * S,
        seatW: seatWidth * S,
        seatD: 0.49 * S,
        seatThick: 0.068 * S,
        seatLocalY: 0.060 * S,
        seatTopLocalY: 0.094 * S,
        armTopLocalY: 0.285 * S,
        backW: (seatWidth * 0.94) * S,
        backH: 0.55 * S,
        backPivotY: -0.010 * S,
        backPivotZ: -0.105 * S,
        reclineRad: reclineAmount * THREE.MathUtils.degToRad(26),
        smoothness: roleProfile.smoothness || 2.35
    });

    const upholsteryMicro = colorway === 'executive_cognac' ? 'leather' : 'cloth_fold';
    const matUpholstery = makeMat('mat_chair_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: 0.80, metalness: 0.02,
        microKind: upholsteryMicro, weathering: roleProfile.weatheringPreset
    });
    const matMeshBack = makeMat('mat_chair_mesh', 'cloth_accent', {
        color: pal.meshBack, roughness: 0.78, metalness: 0.04,
        microKind: colorway === 'executive_cognac' ? 'leather' : 'carbon_weave'
    });
    const matFrame = makeMat('mat_chair_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.06
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_chair_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_chair_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C2028';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-PRO', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SERIES 01', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_mesh;
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.upholstery);
        if (matByName.mat_chair_mesh) matByName.mat_chair_mesh.color.set(p.meshBack);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(p.accent);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chair_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_chair_glow, p.glow, 1.45);
        }
    });

    const segRadial = lodSeg(12, 8);

    // 1. 5-Star Cast-Aluminum Caster Base & Telescopic Gas-Lift Cylinder
    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [L.rHub * 0.85, L.hubBotY],
        [L.rHub, L.hubBotY + 0.024 * S],
        [L.rHub * 0.96, L.hubTopY - 0.012 * S],
        [L.rCylOuter * 1.25, L.hubTopY],
        [0, L.hubTopY]
    ], segRadial);
    const hubMesh = markNamedPart(makeMesh('base_center_hub', hubGeo, matMetal));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const cylOuterGeo = makeLatheProfile([
        [0, L.hubTopY - 0.02 * S],
        [L.rCylOuter, L.hubTopY - 0.02 * S],
        [L.rCylOuter, 0.278 * S],
        [L.rCylOuter * 0.82, 0.286 * S],
        [0, 0.286 * S]
    ], segRadial);
    const cylOuter = markNamedPart(makeMesh('gas_lift_sleeve', cylOuterGeo, matFrame));
    const cylInnerGeo = makeLatheProfile([
        [0, 0.268 * S],
        [L.rCylInner, 0.268 * S],
        [L.rCylInner, L.mechY + 0.018 * S],
        [0, L.mechY + 0.018 * S]
    ], segRadial);
    const cylInner = markNamedPart(makeMesh('gas_lift_piston', cylInnerGeo, matMetal));
    animGroup.add(cylOuter, cylInner);
    cylOuterGeo.dispose();
    cylInnerGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -L.casterW * 0.5],
        [L.rCaster * 0.88, -L.casterW * 0.5],
        [L.rCaster, -L.casterW * 0.30],
        [L.rCaster, L.casterW * 0.30],
        [L.rCaster * 0.88, L.casterW * 0.5],
        [0, L.casterW * 0.5]
    ], segRadial);
    wheelGeo.rotateZ(Math.PI * 0.5);

    const stemGeo = makeLatheProfile([
        [0, L.rCaster + 0.015 * S],
        [0.008 * S, L.rCaster + 0.015 * S],
        [0.010 * S, 0.088 * S],
        [0, 0.088 * S]
    ], 8);
    const hoodGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, 2.3);

    for (let i = 0; i < 5; i++) {
        const ang = i * (Math.PI * 2 / 5) + Math.PI / 5;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const tipX = dx * L.rBase;
        const tipZ = dz * L.rBase;

        const spokePts = [
            [dx * (L.rHub * 0.55), 0.118 * S, dz * (L.rHub * 0.55)],
            [dx * (L.rBase * 0.45), 0.106 * S, dz * (L.rBase * 0.45)],
            [dx * (L.rBase * 0.84), 0.086 * S, dz * (L.rBase * 0.84)],
            [tipX, 0.076 * S, tipZ]
        ];
        const spokeGeo = makeTaperedTube(spokePts, [0.026 * S, 0.023 * S, 0.019 * S, 0.017 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
        });
        const spokeMesh = makeMesh(`base_spoke_${i + 1}`, spokeGeo, matMetal);
        animGroup.add(spokeMesh);

        const casterGroup = new THREE.Group();
        casterGroup.name = `caster_unit_${i + 1}`;
        casterGroup.position.set(tipX, 0, tipZ);
        casterGroup.rotation.y = ang;

        const stemMesh = makeMesh(`caster_stem_${i + 1}`, stemGeo, matMetal);
        const hoodMesh = makeMesh(`caster_hood_${i + 1}`, hoodGeo, matFrame);
        hoodMesh.position.set(0, L.rCaster + 0.017 * S, 0);

        const wheelL = makeMesh(`caster_wheel_${i + 1}_l`, wheelGeo, matRubber);
        wheelL.position.set(0.016 * S, L.rCaster, 0);
        const wheelR = makeMesh(`caster_wheel_${i + 1}_r`, wheelGeo, matRubber);
        wheelR.position.set(-0.016 * S, L.rCaster, 0);

        casterGroup.add(stemMesh, hoodMesh, wheelL, wheelR);
        animGroup.add(casterGroup);
    }
    wheelGeo.dispose();
    stemGeo.dispose();
    hoodGeo.dispose();

    // 2. Swivel Pivot, Tilt Mechanism, Control Levers & Contoured Seat
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.mechY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const mechBox = markNamedPart(makeMesh('tilt_mechanism_housing', bakeConvexEdgeHighlight(
        makeRoundedBox(0.175 * S, 0.074 * S, 0.225 * S, 0.014 * S, 2, 2.4)
    ), matFrame));
    mechBox.position.set(0, 0, -0.010 * S);
    swivelPivot.add(mechBox);

    const tensionKnobGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.025 * S, 0.012 * S],
        [0.024 * S, 0.044 * S],
        [0.014 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 10);
    const tensionKnob = makeMesh('tilt_tension_knob', tensionKnobGeo, matRubber);
    tensionKnob.position.set(0, -0.072 * S, 0.068 * S);
    tensionKnob.rotation.x = 0.26;
    swivelPivot.add(tensionKnob);
    tensionKnobGeo.dispose();

    const ledPod = makeMesh('ergo_status_led', makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    ledPod.position.set(0, -0.012 * S, 0.104 * S);
    swivelPivot.add(ledPod);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-0.078 * S, -0.008 * S, 0.020 * S], {
        role: 'tilt_lever', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-18, 18] }
    }));
    makeStrutBetween('height_lever_rod', [0.015 * S, 0, 0], [-0.145 * S, 0.005 * S, 0.020 * S], 0.0055 * S, matMetal, {
        parent: leverPivot, embed: 0.012 * S
    });
    const leverPaddle = makeMesh('height_lever_paddle', makeRoundedBox(0.064 * S, 0.014 * S, 0.042 * S, 0.005 * S, 2, 2.4), matRubber);
    leverPaddle.position.set(-0.165 * S, 0.006 * S, 0.024 * S);
    leverPivot.add(leverPaddle);

    makeStrutBetween('lock_lever_rod', [0.072 * S, -0.008 * S, -0.015 * S], [0.205 * S, -0.002 * S, -0.015 * S], 0.0055 * S, matMetal, {
        parent: swivelPivot, embed: 0.012 * S
    });
    const lockPaddle = makeMesh('lock_lever_paddle', makeRoundedBox(0.056 * S, 0.014 * S, 0.038 * S, 0.005 * S, 2, 2.4), matAccent);
    lockPaddle.position.set(0.222 * S, -0.001 * S, -0.015 * S);
    swivelPivot.add(lockPaddle);

    // Seat under-pan + plump ergonomic cushion + waterfall front lip + side bolsters
    const seatPan = markNamedPart(makeMesh('seat_under_pan', makeRoundedBox(
        L.seatW * 0.94, 0.032 * S, L.seatD * 0.92, 0.014 * S, 2, L.smoothness
    ), matFrame));
    seatPan.position.set(0, L.seatLocalY - 0.028 * S, 0.018 * S);

    const seatCushion = markNamedPart(makeMesh('seat_cushion_main', makeRoundedBox(
        L.seatW, L.seatThick, L.seatD, 0.032 * S, 3, 2.2
    ), matUpholstery));
    seatCushion.position.set(0, L.seatLocalY, 0.020 * S);

    const lipZ = 0.020 * S + L.seatD * 0.445;
    const waterfallGeo = makeTaperedTube([
        [-L.seatW * 0.41, L.seatLocalY - 0.006 * S, lipZ - 0.008 * S],
        [-L.seatW * 0.20, L.seatLocalY - 0.002 * S, lipZ + 0.012 * S],
        [0, L.seatLocalY - 0.001 * S, lipZ + 0.016 * S],
        [L.seatW * 0.20, L.seatLocalY - 0.002 * S, lipZ + 0.012 * S],
        [L.seatW * 0.41, L.seatLocalY - 0.006 * S, lipZ - 0.008 * S]
    ], [0.022 * S, 0.027 * S, 0.028 * S, 0.027 * S, 0.022 * S], 12, 8, {
        profile: 'round', capEnds: true
    });
    const waterfallLip = makeMesh('seat_waterfall_lip', waterfallGeo, matUpholstery);
    swivelPivot.add(seatPan, seatCushion, waterfallLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(
            0.056 * S, 0.038 * S, L.seatD * 0.72, 0.016 * S, 2, 2.25
        ), matUpholstery);
        bolster.position.set(sgn * (L.seatW * 0.44), L.seatLocalY + 0.018 * S, -0.010 * S);
        bolster.rotation.z = sgn * 0.14;
        swivelPivot.add(bolster);
    }

    // 3. Optional 4D Sculpted Armrests
    if (hasArmrests) {
        const armX = L.seatW * 0.5 + 0.042 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bracketPts = [
                [sgn * 0.068 * S, -0.008 * S, 0.010 * S],
                [sgn * (armX * 0.72), -0.008 * S, 0.010 * S],
                [sgn * armX, 0.022 * S, 0.010 * S],
                [sgn * armX, L.armTopLocalY - 0.095 * S, 0.012 * S]
            ];
            const bracketGeo = makeTaperedTube(bracketPts, [0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S], 12, 8, {
                profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
            });
            const bracketMesh = markNamedPart(makeMesh(`armrest_bracket_${tag}`, bracketGeo, matMetal));

            const sleeveMesh = makeMesh(`armrest_sleeve_${tag}`, makeRoundedBox(
                0.034 * S, 0.115 * S, 0.044 * S, 0.008 * S, 2, 2.4
            ), matFrame);
            sleeveMesh.position.set(sgn * armX, L.armTopLocalY - 0.060 * S, 0.014 * S);

            const btnMesh = makeMesh(`armrest_button_${tag}`, makeRoundedBox(
                0.012 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1, 2.5
            ), matAccent);
            btnMesh.position.set(sgn * (armX + 0.017 * S), L.armTopLocalY - 0.036 * S, 0.022 * S);

            const padMesh = markNamedPart(makeMesh(`armrest_pad_${tag}`, makeRoundedBox(
                0.088 * S, 0.028 * S, 0.255 * S, 0.012 * S, 2, 2.3
            ), matRubber));
            padMesh.position.set(sgn * armX, L.armTopLocalY, 0.038 * S);

            swivelPivot.add(bracketMesh, sleeveMesh, btnMesh, padMesh);
        }
    }

    // 4. Reclining Ergonomic Backrest, Y-Spine Exoskeleton, Lumbar Support & Optional Headrest
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, L.backPivotY, L.backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-28, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    // Lower J-bar spine arm connecting tilt mechanism to rear exoskeleton
    const jBarPts = [
        [0, 0.002 * S, 0.025 * S],
        [0, 0.006 * S, -0.085 * S],
        [0, 0.045 * S, -0.155 * S],
        [0, 0.145 * S, -0.172 * S],
        [0, 0.275 * S, -0.160 * S]
    ];
    const jBarGeo = makeTaperedTube(jBarPts, [0.028 * S, 0.028 * S, 0.025 * S, 0.023 * S, 0.024 * S], 14, 8, {
        profile: 'd_trim', aspect: 0.56, normalHint: [0, 0, 1], capEnds: true
    });
    const jBarMesh = markNamedPart(makeMesh('back_spine_jbar', jBarGeo, matMetal));
    backOff.add(jBarMesh);

    // Central upper Y-spine rib (BACK 3/4 sculptural detail)
    const upperSpinePts = [
        [0, 0.255 * S, -0.162 * S],
        [0, 0.395 * S, -0.168 * S],
        [0, 0.525 * S, -0.174 * S],
        [0, 0.618 * S, -0.162 * S]
    ];
    const upperSpineGeo = makeTaperedTube(upperSpinePts, [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 12, 8, {
        profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1], capEnds: true
    });
    const upperSpineMesh = markNamedPart(makeMesh('back_spine_rib', upperSpineGeo, matMetal));
    backOff.add(upperSpineMesh);

    const halfBackW = L.backW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Upper Y-branch from spine yoke to shoulder corner
        const yUpPts = [
            [0, 0.495 * S, -0.170 * S],
            [sgn * halfBackW * 0.48, 0.555 * S, -0.162 * S],
            [sgn * halfBackW * 0.88, 0.618 * S, -0.132 * S]
        ];
        const yUpMesh = makeMesh(`back_y_upper_${tag}`, makeTaperedTube(yUpPts, [0.016 * S, 0.015 * S, 0.014 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        }), matMetal);

        // Lower Y-branch from lumbar hub to side frame
        const yLowPts = [
            [0, 0.265 * S, -0.158 * S],
            [sgn * halfBackW * 0.50, 0.255 * S, -0.148 * S],
            [sgn * halfBackW * 0.90, 0.245 * S, -0.122 * S]
        ];
        const yLowMesh = makeMesh(`back_y_lower_${tag}`, makeTaperedTube(yLowPts, [0.017 * S, 0.016 * S, 0.015 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        }), matMetal);

        // Contoured perimeter side rail
        const sideRailPts = [
            [sgn * halfBackW * 0.86, 0.165 * S, -0.126 * S],
            [sgn * halfBackW * 0.94, 0.280 * S, -0.114 * S],
            [sgn * halfBackW * 0.94, 0.460 * S, -0.124 * S],
            [sgn * halfBackW * 0.88, 0.620 * S, -0.132 * S]
        ];
        const sideRail = makeMesh(`back_frame_side_${tag}`, makeTaperedTube(sideRailPts, [0.017 * S, 0.018 * S, 0.018 * S, 0.017 * S], 12, 8, {
            profile: 'round', capEnds: true
        }), matFrame);

        backOff.add(yUpMesh, yLowMesh, sideRail);
    }

    // Top and bottom perimeter arches
    const topArchPts = [
        [-halfBackW * 0.88, 0.620 * S, -0.132 * S],
        [-halfBackW * 0.44, 0.668 * S, -0.150 * S],
        [0, 0.680 * S, -0.156 * S],
        [halfBackW * 0.44, 0.668 * S, -0.150 * S],
        [halfBackW * 0.88, 0.620 * S, -0.132 * S]
    ];
    const topArch = markNamedPart(makeMesh('back_frame_top', makeTaperedTube(topArchPts, [0.017 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.017 * S], 14, 8, {
        profile: 'round', capEnds: true
    }), matFrame));

    const botArchPts = [
        [-halfBackW * 0.86, 0.165 * S, -0.126 * S],
        [-halfBackW * 0.42, 0.142 * S, -0.136 * S],
        [0, 0.138 * S, -0.140 * S],
        [halfBackW * 0.42, 0.142 * S, -0.136 * S],
        [halfBackW * 0.86, 0.165 * S, -0.126 * S]
    ];
    const botArch = makeMesh('back_frame_bottom', makeTaperedTube(botArchPts, [0.017 * S, 0.018 * S, 0.018 * S, 0.018 * S, 0.017 * S], 12, 8, {
        profile: 'round', capEnds: true
    }), matFrame);
    backOff.add(topArch, botArch);

    // Tensioned contoured backrest mesh panel
    const meshPanelGeo = makeCurvedPatch(L.backW * 0.90, L.backH * 0.92, 0.018 * S, 0.14, 0.06, {
        segX: 10, segY: 12, oval: 0.20
    });
    const meshPanel = markNamedPart(makeMesh('backrest_mesh_panel', meshPanelGeo, matMeshBack));
    meshPanel.position.set(0, 0.415 * S, -0.124 * S);
    meshPanel.rotation.x = -0.06;
    backOff.add(meshPanel);

    // Sculpted ergonomic lumbar cushion + rear tension pod + brand badge decal
    const lumbarPadGeo = makeCurvedPatch(L.backW * 0.72, 0.115 * S, 0.026 * S, 0.18, 0.04, {
        segX: 8, segY: 4, oval: 0.32
    });
    const lumbarPad = markNamedPart(makeMesh('lumbar_support_pad', lumbarPadGeo, matUpholstery));
    lumbarPad.position.set(0, 0.258 * S, -0.104 * S);
    backOff.add(lumbarPad);

    const lumbarHousing = makeMesh('lumbar_rear_housing', bakeConvexEdgeHighlight(
        makeRoundedBox(0.135 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.4)
    ), matFrame);
    lumbarHousing.position.set(0, 0.268 * S, -0.168 * S);
    backOff.add(lumbarHousing);

    mountSurfaceDecal('rear_brand_badge', lumbarHousing, matBadge, [0.092 * S, 0.046 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, parent: backOff
    });

    const lumbarDialGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.016 * S],
        [0.016 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 10);
    lumbarDialGeo.rotateX(-Math.PI * 0.5);
    const lumbarDial = makeMesh('lumbar_tension_dial', lumbarDialGeo, matAccent);
    lumbarDial.position.set(0, 0.355 * S, -0.172 * S);
    backOff.add(lumbarDial);
    lumbarDialGeo.dispose();

    // 5. Optional Contoured Headrest
    if (hasHeadrest) {
        const neckStemPts = [
            [0, 0.625 * S, -0.162 * S],
            [0, 0.710 * S, -0.168 * S],
            [0, 0.785 * S, -0.145 * S],
            [0, 0.805 * S, -0.118 * S]
        ];
        const neckStem = markNamedPart(makeMesh('headrest_neck_stem', makeTaperedTube(neckStemPts, [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.60, normalHint: [0, 0, 1], capEnds: true
        }), matMetal));

        const knuckleGeo = makeLatheProfile([
            [0, -0.028 * S],
            [0.016 * S, -0.028 * S],
            [0.018 * S, 0],
            [0.016 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 10);
        knuckleGeo.rotateZ(Math.PI * 0.5);
        const knuckleMesh = makeMesh('headrest_hinge_knuckle', knuckleGeo, matFrame);
        knuckleMesh.position.set(0, 0.798 * S, -0.125 * S);
        knuckleGeo.dispose();

        const headrestPillow = markNamedPart(makeMesh('headrest_cushion', makeRoundedBox(
            0.275 * S, 0.132 * S, 0.068 * S, 0.028 * S, 3, 2.2
        ), matUpholstery));
        headrestPillow.position.set(0, 0.802 * S, -0.095 * S);
        headrestPillow.rotation.x = 0.18;

        backOff.add(neckStem, knuckleMesh, headrestPillow);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', swivelPivot, [0, L.seatTopLocalY, 0.020 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', backOff, [0, hasHeadrest ? 0.868 * S : 0.685 * S, -0.105 * S], [0, 0, 0], {
        accepts: ['prop_small', 'hat']
    });

    addAutoCollider([hubMesh, cylOuter], { name: 'col_chair_base', type: 'box', parentNode: animGroup, pad: 0.24 * S, layer: 'prop' });
    addAutoCollider([seatPan, seatCushion, mechBox], { name: 'col_chair_seat', type: 'box', parentNode: swivelPivot, layer: 'prop' });
    addAutoCollider([meshPanel, topArch, botArch], { name: 'col_chair_back', type: 'box', parentNode: backOff, layer: 'prop' });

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