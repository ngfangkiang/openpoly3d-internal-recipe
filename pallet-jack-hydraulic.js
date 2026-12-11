// Asset: pallet_jack_hydraulic | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism

export const meta = {
    id: 'pallet_jack_hydraulic',
    name: 'Pallet Jack Hydraulic',
    pack: 'warehouse_logistics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'lifting_mechanism'],
    sceneTags: ['pallet_jack', 'hydraulic', 'logistics', 'warehouse', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'safety_orange', 'stealth_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftAmount: { type: 'number', group: 'proportion', default: 0.4, min: 0.0, max: 1.0, step: 0.1 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Logistics Yellow', values: { colorway: 'industrial_yellow', accentColor: '', liftAmount: 0.4, hasBackrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Profile Slim Jack', values: { colorway: 'stealth_gray', accentColor: '', liftAmount: 0.0, hasBackrest: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Heavy Duty Lift Unit', values: { colorway: 'safety_orange', accentColor: '', liftAmount: 1.0, hasBackrest: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Indicator', values: { colorway: 'industrial_yellow', accentColor: '#FF3B6B', liftAmount: 0.5, hasBackrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean High-Lift Steel', values: { colorway: 'stealth_gray', accentColor: '#00E5FF', liftAmount: 0.8, hasBackrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forklift_reach_truck', 'heavy_cargo_pallet', 'warehouse_rack_shelf', 'logistics_hand_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset, buildTelescopingPiston
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'safety_orange', 'stealth_gray'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.4);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftAmount, hasBackrest, nightMode, scale: S });

    const PALETTES = {
        industrial_yellow: { primary: '#F4C430', hardware: '#3A414A', trim: '#23272F', glow: '#FF9E2C' },
        safety_orange: { primary: '#FF5F1F', hardware: '#4A5260', trim: '#1D2127', glow: '#00E5FF' },
        stealth_gray: { primary: '#525964', hardware: '#B8C4D0', trim: '#171A21', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalL: 1.6 * S,
        chassisW: 0.58 * S,
        forkL: 1.15 * S,
        forkW: 0.15 * S,
        forkH: 0.07 * S,
        mastW: 0.42 * S,
        mastH: 0.52 * S,
        wheelR: 0.09 * S,
        loadWheelR: 0.04 * S,
        liftH: liftAmount * 0.12 * S // Max 12cm vertical mechanical lift rise
    });

    // Enforce >= 0.24 PBR Roughness Spread (Chassis paint vs brushed steel cylinder vs matte black rubber)
    const matChassis = makeMat('mat_chassis', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.15, microKind: 'panel_lines' });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88 });
    const matPiston = makeMat('mat_piston', 'metal_hardware', { color: '#EAF0F6', roughness: 0.14, metalness: 0.85, hdrMetalness: 0.95 });
    const matRubber = makeMat('mat_rubber', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.05, microKind: 'rubber' });
    const matGlow = makeMat('mat_status_light', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chassis) matByName.mat_chassis.color.set(p.primary);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_rubber) matByName.mat_rubber.color.set(p.trim);
        if (matByName.mat_status_light) {
            matByName.mat_status_light.color.set(g);
            setDayEmissive(matByName.mat_status_light, g, 0.2);
            setNightEmissive(matByName.mat_status_light, g, 1.4);
        }
    });

    // 1. BASE REAR ASSEMBLY (Stays grounded, houses steering structure)
    const steeringBase = makeMesh('jack_rear_base', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.12 * S], [0.11 * S, 0.12 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]], 16), matHardware);
    steeringBase.position.set(0, L.wheelR, -0.45 * S);
    animGroup.add(steeringBase);

    // Main Steering Pivot & Handle (Idle continuous rotation setup)
    const handlePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', steeringBase, [0, 0.24 * S, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-65, 65] }, idleMotion: { swayAmpDeg: 12, swayHz: 0.25 }
    }));

    const steeringArmGeo = makeTaperedTube([[0, 0, 0], [0, 0.65 * S, 0.12 * S]], [0.03 * S, 0.018 * S], 8, 8);
    const steeringArm = makeMesh('jack_steering_arm', steeringArmGeo, matHardware);
    handlePivot.add(steeringArm);

    // Crossbar handle grip
    const crossbarGeo = makeTaperedTube([[-0.18 * S, 0.65 * S, 0.12 * S], [0.18 * S, 0.65 * S, 0.12 * S]], 0.02 * S, 6, 8);
    const crossbar = makeMesh('jack_handle_grip', crossbarGeo, matRubber);
    handlePivot.add(crossbar);

    // Twin Rear Steer Wheels
    const tireGeo = makeLatheProfile([[0.05 * S, -0.04 * S], [L.wheelR, -0.04 * S], [L.wheelR, 0.04 * S], [0.05 * S, 0.04 * S]], 16);
    tireGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const rearWheel = makeMesh(`jack_rear_steer_wheel_${sgn > 0 ? 'l' : 'r'}`, tireGeo, matRubber);
        rearWheel.position.set(sgn * 0.08 * S, -L.wheelR + 0.08 * S, 0);
        steeringBase.add(rearWheel);
    }

    // Status Indicator Beacon (Subtle safety flare)
    const safetyBeacon = makeMesh('jack_safety_beacon', new THREE.SphereGeometry(0.015 * S, 8, 8), matGlow);
    safetyBeacon.position.set(0, 0.68 * S, 0.15 * S);
    handlePivot.add(safetyBeacon);

    // 2. LIFT FRAME ASSEMBLY (Lifts vertically based on liftHeight)
    const liftFrameGroup = makeOffsetGroup(animGroup, 'lift_frame_offset', { pos: [0, L.liftH, 0] });

    const hydraulicPumpHousing = makeMesh('jack_pump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.35 * S, 0.2 * S, 0.02 * S, 2)), matHardware);
    hydraulicPumpHousing.position.set(0, L.wheelR + 0.16 * S, -0.32 * S);
    liftFrameGroup.add(hydraulicPumpHousing);

    // Twin lifting fork prongs
    const forkWSpacing = L.chassisW - L.forkW;
    for (const sgn of [-1, 1]) {
        const forkGroup = makeOffsetGroup(liftFrameGroup, `fork_assembly_${sgn > 0 ? 'l' : 'r'}`);
        
        // Fork Main Prong
        const prong = makeMesh(`jack_fork_prong_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.forkW, L.forkH, L.forkL, 0.01 * S, 2)), matChassis);
        prong.position.set(sgn * (forkWSpacing * 0.5), L.wheelR + L.forkH * 0.5, L.forkL * 0.5 - 0.2 * S);
        forkGroup.add(prong);

        // Angled nose/tip wedge
        const tipGeo = makeRoundedBox(L.forkW, L.forkH * 0.5, 0.1 * S, 0.005 * S);
        const tip = makeMesh(`jack_fork_tip_${sgn > 0 ? 'l' : 'r'}`, tipGeo, matChassis);
        tip.position.set(sgn * (forkWSpacing * 0.5), L.wheelR + L.forkH * 0.25, L.forkL - 0.15 * S);
        forkGroup.add(tip);

        // Compact Load Wheels underneath fork tips
        const loadWheel = makeMesh(`jack_load_wheel_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0.01 * S, -0.03 * S], [L.loadWheelR, -0.03 * S], [L.loadWheelR, 0.03 * S], [0.01 * S, 0.03 * S]], 12), matRubber);
        loadWheel.rotation.z = Math.PI * 0.5;
        loadWheel.position.set(sgn * (forkWSpacing * 0.5), -L.liftH + L.loadWheelR, L.forkL - 0.25 * S);
        forkGroup.add(loadWheel);
    }

    // Heavy vertical mast/backrest structural plate
    const backplate = makeMesh('jack_mast_face', bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastH, 0.06 * S, 0.012 * S)), matChassis);
    backplate.position.set(0, L.wheelR + L.mastH * 0.5, -0.22 * S);
    liftFrameGroup.add(backplate);

    // Optional warehouse safety load guard
    if (hasBackrest) {
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, 0.4 * S, 0.02 * S, 0.008 * S));
        const guard = makeMesh('jack_safety_load_guard', guardGeo, matHardware);
        guard.position.set(0, L.wheelR + L.mastH + 0.2 * S, -0.22 * S);
        liftFrameGroup.add(guard);
    }

    // 3. HYDRAULIC TELESCOPING ACTUATOR PISTON
    // Connects Ground Base (Steering housing top) directly up to Lifted Pump Frame
    buildTelescopingPiston(
        'hydraulic_cylinder',
        steeringBase, // Lower attachment host
        [0, 0.18 * S, 0.06 * S], // localPtA on the steer axle
        hydraulicPumpHousing, // Upper lifted assembly
        [0, -0.15 * S, -0.05 * S], // localPtB inside pump housing base
        [0.032 * S, 0.022 * S], // Cyl / Rod radii
        { cylinder: matHardware, rod: matPiston }
    );

    // 4. DECAL EMBELLISHMENTS & BRAND STENCILS
    const decMat = makeCanvasDecal('mat_dec_warning', (ctx, w, h) => {
        ctx.fillStyle = '#11151B';
        ctx.fillRect(0, 0, w, h);
        // Striking safety stripes
        ctx.fillStyle = '#FF9E2C';
        for (let i = -10; i < 20; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 30, 0);
            ctx.lineTo(i * 30 + 15, 0);
            ctx.lineTo(i * 30 - 15, h);
            ctx.lineTo(i * 30 - 30, h);
            ctx.fill();
        }
        // Bold load capability rating text
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MAX 2500 KG', w * 0.5, h * 0.5 + 12, w * 0.85);
    }, { width: 512, height: 128 });

    mountSurfaceDecal('jack_load_stamp', backplate, decMat, [0.32 * S, 0.08 * S], {
        face: '+z',
        offsetUV: [0, 0.12 * S],
        surfaceOffset: 0.005 * S,
        parent: liftFrameGroup
    });

    // 5. AFFORDANCES & COLLIDERS
    addSocket('cargo_mount', liftFrameGroup, [0, L.wheelR + L.forkH, L.forkL * 0.35], [0, 0, 0], { accepts: ['heavy_pallet', 'cargo_box'] });
    addAutoCollider(animGroup, { name: 'col_jack_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}