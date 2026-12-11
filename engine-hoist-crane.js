// Asset: engine_hoist_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Splayed 6-caster H-base + upright A-mast + telescoping boom + look_at_pair hydraulic ram + swivel hook

export const meta = {
    id: 'engine_hoist_crane',
    name: 'Hydraulic Engine Hoist Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_lift', 'hook_rig'],
    sceneTags: ['engine_hoist', 'crane', 'hydraulic', 'workshop', 'garage', 'factory', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shop_red', options: ['shop_red', 'hazard_yellow', 'workshop_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasEngineLeveler: { type: 'boolean', group: 'structure', default: true },
        hasPumpGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '2-Ton Shop Red Hoist', values: { colorway: 'shop_red', accentColor: '', boomReach: 1.0, hasEngineLeveler: true, hasPumpGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garage Hoist', values: { colorway: 'workshop_blue', accentColor: '', boomReach: 0.8, hasEngineLeveler: false, hasPumpGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 3-Ton Extended', values: { colorway: 'hazard_yellow', accentColor: '', boomReach: 1.25, hasEngineLeveler: true, hasPumpGauge: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Bay Worklight', values: { colorway: 'shop_red', accentColor: '#00E5FF', boomReach: 1.1, hasEngineLeveler: true, hasPumpGauge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Hook Hoist', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', boomReach: 0.95, hasEngineLeveler: false, hasPumpGauge: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydraulic_floor_jack', 'rolling_tool_chest', 'workshop_engine_stand', 'air_compressor_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shop_red', 'hazard_yellow', 'workshop_blue'], 'shop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.8, 1.25, 1.0);
    const hasEngineLeveler = options.hasEngineLeveler !== undefined ? Boolean(options.hasEngineLeveler) : true;
    const hasPumpGauge = options.hasPumpGauge !== undefined ? Boolean(options.hasPumpGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasEngineLeveler, hasPumpGauge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shop_red: { primary: '#C93B4B', frameDark: '#363D47', chrome: '#DCE4EC', brass: '#D4A24C', rubber: '#252932', glow: '#FF9E2C' },
        hazard_yellow: { primary: '#E5A924', frameDark: '#2E343D', chrome: '#DCE4EC', brass: '#B8C4D0', rubber: '#22262E', glow: '#00E5FF' },
        workshop_blue: { primary: '#2F6FD6', frameDark: '#353C46', chrome: '#E2E9F0', brass: '#D4A24C', rubber: '#242830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.shop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomReach,
        rWheelFront: 0.068 * S,
        rWheelRear: 0.058 * S,
        legH: 0.095 * S,
        legW: 0.095 * S,
        legY: 0.19 * S,
        rearZ: -0.56 * S,
        mastZ: -0.44 * S,
        frontZ: 1.02 * S,
        rearHalfW: 0.43 * S,
        frontHalfW: 0.50 * S,
        mastW: 0.125 * S,
        mastD: 0.125 * S,
        mastTopY: 1.54 * S,
        boomPitchRad: -0.22,
        outerBoomLen: 1.08 * S,
        innerBoomExt: 0.44 * S * boomReach,
        boomW: 0.115 * S,
        boomH: 0.115 * S,
        ramBaseY: 0.56 * S,
        ramBaseZ: -0.34 * S,
        ramBoomLocalY: -0.055 * S,
        ramBoomLocalZ: 0.52 * S,
        rRamCyl: 0.052 * S,
        rRamRod: 0.028 * S,
        rCog: 0.095 * S,
        rGauge: 0.085 * S
    });

    const matPrimary = makeMat('mat_hoist_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.30, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrameDark = makeMat('mat_hoist_dark', 'secondary_trim', {
        color: pal.frameDark, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_hoist_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_hoist_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSwivel = makeMat('mat_hoist_swivel', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_hoist_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matBeacon = makeMat('mat_hoist_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoist_primary) matByName.mat_hoist_primary.color.set(p.primary);
        if (matByName.mat_hoist_dark) matByName.mat_hoist_dark.color.set(p.frameDark);
        if (matByName.mat_hoist_gear) matByName.mat_hoist_gear.color.set(p.brass);
        if (matByName.mat_hoist_beacon) {
            matByName.mat_hoist_beacon.color.set(g);
            setDayEmissive(matByName.mat_hoist_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hoist_beacon, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'XYZ', axes: []
    }));

    // 1. Base H-Frame & Splayed Outrigger Legs
    const rearBeam = markNamedPart(makeMesh(
        'hoist_rear_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearHalfW * 2 + L.legW * 0.6, L.legH, L.legW * 1.15, 0.016 * S, 2, 2.4)),
        matPrimary
    ));
    rearBeam.position.set(0, L.legY, L.rearZ);
    chassisPivot.add(rearBeam);

    const midTieBeam = makeMesh(
        'hoist_mast_saddle_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearHalfW * 1.92, L.legH * 0.92, L.legW * 1.35, 0.014 * S, 2, 2.4)),
        matPrimary
    );
    midTieBeam.position.set(0, L.legY, L.mastZ + 0.08 * S);
    chassisPivot.add(midTieBeam);

    const legLen = Math.hypot(L.frontZ - L.rearZ, L.frontHalfW - L.rearHalfW);
    const legYaw = Math.atan2(L.frontHalfW - L.rearHalfW, L.frontZ - L.rearZ);
    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, legLen, 0.016 * S, 2, 2.4));
    const capGeo = makeRoundedBox(L.legW * 1.06, L.legH * 1.06, 0.032 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = markNamedPart(makeMesh(`hoist_outrigger_leg_${tag}`, outriggerGeo, matPrimary));
        leg.position.set(sgn * (L.rearHalfW + L.frontHalfW) * 0.5, L.legY, (L.rearZ + L.frontZ) * 0.5);
        leg.rotation.y = sgn * legYaw;
        chassisPivot.add(leg);

        const cap = makeMesh(`hoist_leg_endcap_${tag}`, capGeo, matFrameDark);
        cap.position.set(sgn * L.frontHalfW, L.legY, L.frontZ);
        cap.rotation.y = sgn * legYaw;
        chassisPivot.add(cap);

        const foldPlate = makeMesh(`hoist_leg_hinge_plate_${tag}`, makeRoundedBox(L.legW * 1.35, L.legH * 1.24, 0.16 * S, 0.012 * S, 1, 2.5), matFrameDark);
        foldPlate.position.set(sgn * (L.rearHalfW + 0.018 * S), L.legY, L.mastZ + 0.24 * S);
        chassisPivot.add(foldPlate);
    }
    outriggerGeo.dispose();
    capGeo.dispose();

    // 2. Six Heavy-Duty Swivel Casters (Wheels rest cleanly at y = 0)
    const wheelFrontGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rWheelFront * 0.88, -0.026 * S], [L.rWheelFront, -0.018 * S],
        [L.rWheelFront, 0.018 * S], [L.rWheelFront * 0.88, 0.026 * S], [0, 0.026 * S]
    ], 16);
    wheelFrontGeo.rotateZ(Math.PI * 0.5);

    const wheelRearGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rWheelRear * 0.88, -0.022 * S], [L.rWheelRear, -0.015 * S],
        [L.rWheelRear, 0.015 * S], [L.rWheelRear * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 14);
    wheelRearGeo.rotateZ(Math.PI * 0.5);

    const casterConfigs = [
        { tag: 'fl', x: L.frontHalfW, z: L.frontZ - 0.08 * S, r: L.rWheelFront, geo: wheelFrontGeo },
        { tag: 'fr', x: -L.frontHalfW, z: L.frontZ - 0.08 * S, r: L.rWheelFront, geo: wheelFrontGeo },
        { tag: 'ml', x: (L.rearHalfW + L.frontHalfW) * 0.5, z: 0.16 * S, r: L.rWheelRear, geo: wheelRearGeo },
        { tag: 'mr', x: -(L.rearHalfW + L.frontHalfW) * 0.5, z: 0.16 * S, r: L.rWheelRear, geo: wheelRearGeo },
        { tag: 'rl', x: L.rearHalfW, z: L.rearZ, r: L.rWheelRear, geo: wheelRearGeo },
        { tag: 'rr', x: -L.rearHalfW, z: L.rearZ, r: L.rWheelRear, geo: wheelRearGeo }
    ];

    for (const c of casterConfigs) {
        const plateH = 0.024 * S;
        const forkH = Math.max(0.06 * S, L.legY - L.legH * 0.5 - c.r + 0.02 * S);
        const plate = makeMesh(`hoist_caster_plate_${c.tag}`, makeRoundedBox(0.085 * S, plateH, 0.085 * S, 0.008 * S, 1, 2.5), matFrameDark);
        plate.position.set(c.x, L.legY - L.legH * 0.5 - plateH * 0.3, c.z);
        chassisPivot.add(plate);

        const fork = makeMesh(`hoist_caster_fork_${c.tag}`, makeRoundedBox(0.072 * S, forkH, 0.048 * S, 0.008 * S, 1, 2.5), matFrameDark);
        fork.position.set(c.x, c.r + forkH * 0.45, c.z);
        chassisPivot.add(fork);

        const wheel = makeMesh(`hoist_caster_wheel_${c.tag}`, c.geo, matRubber);
        wheel.position.set(c.x, c.r, c.z);
        chassisPivot.add(wheel);

        const hub = makeMesh(`hoist_caster_hub_${c.tag}`, makeRoundedBox(0.082 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4), matChrome);
        hub.position.set(c.x, c.r, c.z);
        chassisPivot.add(hub);
    }
    wheelFrontGeo.dispose();
    wheelRearGeo.dispose();

    // 3. Upright A-Frame Mast, Diagonal Struts & Rear Push Handle
    const mastH = L.mastTopY - (L.legY - L.legH * 0.2);
    const mastPost = markNamedPart(makeMesh(
        'hoist_mast_post',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.018 * S, 2, 2.45)),
        matPrimary
    ));
    mastPost.position.set(0, L.legY - L.legH * 0.2 + mastH * 0.5, L.mastZ);
    chassisPivot.add(mastPost);

    const mastBaseCollar = makeMesh('hoist_mast_base_collar', makeRoundedBox(L.mastW * 1.48, 0.14 * S, L.mastD * 1.48, 0.014 * S, 1, 2.5), matFrameDark);
    mastBaseCollar.position.set(0, L.legY + 0.08 * S, L.mastZ);
    chassisPivot.add(mastBaseCollar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `hoist_mast_brace_${tag}`,
            [sgn * L.rearHalfW * 0.92, L.legY + 0.02 * S, L.mastZ + 0.10 * S],
            [sgn * (L.mastW * 0.42), L.mastTopY * 0.62, L.mastZ],
            [0.028 * S, 0.024 * S], matFrameDark, { embed: 0.025 * S, radialSeg: 10, parent: chassisPivot }
        );
        const cheek = makeMesh(`hoist_top_clevis_${tag}`, makeRoundedBox(0.026 * S, 0.16 * S, 0.18 * S, 0.008 * S, 1, 2.5), matFrameDark);
        cheek.position.set(sgn * (L.mastW * 0.62), L.mastTopY, L.mastZ);
        chassisPivot.add(cheek);
    }

    const pushHandleGeo = makeTaperedTube([
        [-0.20 * S, 1.08 * S, L.mastZ - 0.04 * S],
        [-0.20 * S, 1.08 * S, L.mastZ - 0.20 * S],
        [0, 1.08 * S, L.mastZ - 0.22 * S],
        [0.20 * S, 1.08 * S, L.mastZ - 0.20 * S],
        [0.20 * S, 1.08 * S, L.mastZ - 0.04 * S]
    ], 0.019 * S, 18, 10);
    chassisPivot.add(markNamedPart(makeMesh('hoist_rear_push_handle', pushHandleGeo, matFrameDark)));
    pushHandleGeo.dispose();

    const matPlacard = makeCanvasDecal('mat_hoist_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A924';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.fillRect(16, 16, w - 32, 54);
        ctx2d.fillStyle = '#14171C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, 53, w - 44);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('MAX 2000 KG', w * 0.5, 118, w - 40);
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.fillText('LOCK PIN BEFORE LIFT', w * 0.5, 166, w - 40);
        ctx2d.fillText('HYDRAULIC 8T RAM', w * 0.5, 206, w - 40);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('hoist_safety_placard', mastPost, matPlacard, [0.105 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // 4. Right-Side Hydraulic Pump Block, Lever & Spinning Ratchet/Release Gear (gear_pivot)
    const ramClevis = makeMesh('hoist_ram_lower_clevis', makeRoundedBox(0.14 * S, 0.12 * S, 0.13 * S, 0.012 * S, 1, 2.5), matFrameDark);
    ramClevis.position.set(0, L.ramBaseY, L.ramBaseZ - 0.04 * S);
    chassisPivot.add(ramClevis);

    const pumpBlock = markNamedPart(makeMesh('hoist_pump_block', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.19 * S, 0.13 * S, 0.014 * S, 2, 2.4)), matFrameDark));
    pumpBlock.position.set(-L.mastW * 0.85, L.ramBaseY + 0.08 * S, L.mastZ + 0.04 * S);
    chassisPivot.add(pumpBlock);

    const pumpHandle = makeMesh('hoist_pump_lever', makeTaperedTube([
        [-L.mastW * 1.05, L.ramBaseY + 0.14 * S, L.mastZ + 0.04 * S],
        [-L.mastW * 1.18, L.ramBaseY + 0.36 * S, L.mastZ - 0.12 * S],
        [-L.mastW * 1.24, L.ramBaseY + 0.56 * S, L.mastZ - 0.24 * S]
    ], [0.016 * S, 0.016 * S, 0.020 * S], 12, 10), matChrome);
    chassisPivot.add(pumpHandle);

    const pumpGrip = makeMesh('hoist_pump_grip', makeTaperedTube([
        [-L.mastW * 1.22, L.ramBaseY + 0.49 * S, L.mastZ - 0.20 * S],
        [-L.mastW * 1.27, L.ramBaseY + 0.65 * S, L.mastZ - 0.30 * S]
    ], 0.024 * S, 8, 10), matRubber);
    chassisPivot.add(pumpGrip);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [-L.mastW * 1.46, L.ramBaseY + 0.08 * S, L.mastZ + 0.04 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCog, L.rCog * 0.78, 0.46), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hoist_ratchet_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const cogHubGeo = makeLatheProfile([[0, -0.028 * S], [0.034 * S, -0.028 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]], 12);
    cogHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('hoist_ratchet_hub', cogHubGeo, matFrameDark));
    cogHubGeo.dispose();

    // 5. Optional Left-Side Pressure Gauge Console, Tool Tray & LED Work Light (hasPumpGauge)
    if (hasPumpGauge) {
        const gaugeArm = makeMesh('hoist_gauge_arm', makeRoundedBox(0.12 * S, 0.045 * S, 0.045 * S, 0.008 * S, 1, 2.5), matFrameDark);
        gaugeArm.position.set(L.mastW * 0.85, 1.12 * S, L.mastZ + 0.02 * S);
        chassisPivot.add(gaugeArm);

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.032 * S], [L.rGauge, -0.032 * S], [L.rGauge * 1.04, 0.024 * S], [L.rGauge * 0.92, 0.034 * S], [0, 0.034 * S]
        ], 20);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('hoist_pressure_gauge_housing', gaugeBodyGeo, matFrameDark));
        gaugeHousing.position.set(L.mastW * 1.42, 1.12 * S, L.mastZ + 0.05 * S);
        chassisPivot.add(gaugeHousing);
        gaugeBodyGeo.dispose();

        const matGauge = makeCanvasDecal('mat_hoist_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.65); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
        mountSurfaceDecal('hoist_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });

        const hoseGeo = makeTaperedTube([
            [L.mastW * 1.42, 1.05 * S, L.mastZ + 0.05 * S],
            [L.mastW * 1.42, 0.82 * S, L.mastZ + 0.06 * S],
            [L.mastW * 0.65, L.ramBaseY + 0.08 * S, L.ramBaseZ + 0.02 * S]
        ], 0.012 * S, 14, 8);
        chassisPivot.add(makeMesh('hoist_hydraulic_hose', hoseGeo, matRubber));
        hoseGeo.dispose();

        const tray = makeMesh('hoist_magnetic_bolt_tray', makeRoundedBox(0.18 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.5), matChrome);
        tray.position.set(L.mastW * 1.22, 0.84 * S, L.mastZ);
        chassisPivot.add(tray);

        const lightPod = makeMesh('hoist_worklight_housing', makeRoundedBox(0.11 * S, 0.085 * S, 0.07 * S, 0.012 * S, 1, 2.5), matFrameDark);
        lightPod.position.set(L.mastW * 0.96, L.mastTopY - 0.06 * S, L.mastZ + 0.04 * S);
        chassisPivot.add(lightPod);

        const lightLens = markNamedPart(makeMesh('hoist_worklight_lens', makeRoundedBox(0.082 * S, 0.058 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBeacon, false));
        lightLens.position.set(L.mastW * 0.96, L.mastTopY - 0.06 * S, L.mastZ + 0.075 * S);
        chassisPivot.add(lightLens);
    }

    // 6. Articulated Boom Pivot -> Offset -> Telescoping Boom & Hydraulic Ram
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.mastTopY, L.mastZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 18] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPitchRad, 0, 0] });

    const outerBoom = markNamedPart(makeMesh(
        'hoist_outer_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, L.outerBoomLen, 0.016 * S, 2, 2.45)),
        matPrimary
    ));
    outerBoom.position.set(0, 0, L.outerBoomLen * 0.5 - 0.08 * S);
    boomOffset.add(outerBoom);

    const boomCollar = makeMesh('hoist_boom_collar', makeRoundedBox(L.boomW * 1.18, L.boomH * 1.18, 0.095 * S, 0.012 * S, 1, 2.5), matFrameDark);
    boomCollar.position.set(0, 0, L.outerBoomLen - 0.11 * S);
    boomOffset.add(boomCollar);

    const lockPin = makeMesh('hoist_boom_lock_pin', makeRoundedBox(L.boomW * 1.56, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5), matGear);
    lockPin.position.set(0, 0, L.outerBoomLen - 0.11 * S);
    boomOffset.add(lockPin);

    const innerBoomLen = 0.62 * S;
    const innerBoomZ = L.outerBoomLen - 0.12 * S + L.innerBoomExt - innerBoomLen * 0.5;
    const innerBoom = markNamedPart(makeMesh(
        'hoist_inner_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW * 0.78, L.boomH * 0.78, innerBoomLen, 0.012 * S, 2, 2.45)),
        matFrameDark
    ));
    innerBoom.position.set(0, 0, innerBoomZ);
    boomOffset.add(innerBoom);

    const boomTipZ = innerBoomZ + innerBoomLen * 0.5;
    const tipClevis = makeMesh('hoist_boom_tip_clevis', makeRoundedBox(0.085 * S, 0.11 * S, 0.085 * S, 0.012 * S, 1, 2.5), matPrimary);
    tipClevis.position.set(0, -0.02 * S, boomTipZ - 0.01 * S);
    boomOffset.add(tipClevis);

    const ramUpperClevis = makeMesh('hoist_ram_upper_clevis', makeRoundedBox(0.12 * S, 0.085 * S, 0.11 * S, 0.010 * S, 1, 2.5), matFrameDark);
    ramUpperClevis.position.set(0, L.ramBoomLocalY, L.ramBoomLocalZ);
    boomOffset.add(ramUpperClevis);

    const matBoomStencil = makeCanvasDecal('mat_hoist_boom_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('2T  |  1.5T  |  1T  |  0.5T', w * 0.5, h * 0.64, w - 36);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('hoist_boom_stencil_l', outerBoom, matBoomStencil, [0.58 * S, 0.072 * S], {
        face: '+x', offsetUV: [0.06 * S, 0], surfaceOffset: 0.0045 * S, parent: boomOffset
    });
    mountSurfaceDecal('hoist_boom_stencil_r', outerBoom, matBoomStencil, [0.58 * S, 0.072 * S], {
        face: '-x', offsetUV: [-0.06 * S, 0], surfaceOffset: 0.0045 * S, parent: boomOffset
    });

    // Coupled Telescoping Hydraulic Ram (look_at_pair across chassis_pivot -> boom_offset)
    buildTelescopingPiston(
        'hydraulic_ram',
        chassisPivot, [0, L.ramBaseY, L.ramBaseZ],
        boomOffset, [0, L.ramBoomLocalY, L.ramBoomLocalZ],
        [L.rRamCyl, L.rRamRod],
        { cylinder: matPrimary, rod: matChrome },
        { embed: 0.025 * S, maxStrokeRatio: 0.58 }
    );

    // 7. Boom Tip Swivel Hook & Optional Engine Load Leveler (rotor_pivot)
    const hookAttachOffset = makeOffsetGroup(boomOffset, 'hook_plumb_offset', {
        rot: [-L.boomPitchRad, 0, 0],
        pos: [0, -0.065 * S, boomTipZ]
    });
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', hookAttachOffset, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const swivelBodyGeo = makeLatheProfile([
        [0, 0.02 * S], [0.032 * S, 0.02 * S], [0.042 * S, -0.04 * S], [0.030 * S, -0.10 * S], [0, -0.10 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('hoist_swivel_block', swivelBodyGeo, matSwivel)));
    swivelBodyGeo.dispose();

    const chainDropGeo = makeTaperedTube([
        [0, -0.09 * S, 0],
        [0, -0.22 * S, 0]
    ], 0.016 * S, 6, 8);
    rotorPivot.add(makeMesh('hoist_hook_stem', chainDropGeo, matSwivel));
    chainDropGeo.dispose();

    const hookCurveGeo = makeTaperedTube([
        [0, -0.20 * S, 0],
        [0, -0.27 * S, -0.025 * S],
        [0, -0.34 * S, 0.0],
        [0, -0.35 * S, 0.055 * S],
        [0, -0.29 * S, 0.072 * S]
    ], [0.018 * S, 0.020 * S, 0.022 * S, 0.018 * S, 0.011 * S], 16, 10);
    rotorPivot.add(markNamedPart(makeMesh('hoist_forged_hook', hookCurveGeo, matGear)));
    hookCurveGeo.dispose();

    const hookLatch = makeMesh('hoist_hook_latch', makeRoundedBox(0.012 * S, 0.068 * S, 0.014 * S, 0.003 * S, 1, 2.4), matChrome);
    hookLatch.position.set(0, -0.255 * S, 0.042 * S);
    hookLatch.rotation.x = -0.58;
    rotorPivot.add(hookLatch);

    let hookSocketY = -0.32 * S;
    if (hasEngineLeveler) {
        const levelerY = -0.44 * S;
        const barW = 0.44 * S;
        const levelerBar = markNamedPart(makeMesh(
            'hoist_leveler_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.058 * S, 0.058 * S, 0.010 * S, 2, 2.4)),
            matPrimary
        ));
        levelerBar.position.set(0, levelerY, 0);
        rotorPivot.add(levelerBar);

        const levelerRing = makeMesh('hoist_leveler_center_bracket', makeRoundedBox(0.068 * S, 0.095 * S, 0.072 * S, 0.008 * S, 1, 2.5), matFrameDark);
        levelerRing.position.set(0, levelerY + 0.075 * S, 0);
        rotorPivot.add(levelerRing);

        const crankShaft = makeMesh('hoist_leveler_screw', makeRoundedBox(barW + 0.14 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.4), matChrome);
        crankShaft.position.set(0.04 * S, levelerY, 0);
        rotorPivot.add(crankShaft);

        const crankHandle = makeMesh('hoist_leveler_crank', makeRoundedBox(0.024 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5), matRubber);
        crankHandle.position.set(barW * 0.5 + 0.11 * S, levelerY - 0.035 * S, 0);
        rotorPivot.add(crankHandle);

        for (const sx of [-1, 1]) {
            const xEnd = sx * (barW * 0.42);
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `hoist_leveler_chain_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [xEnd, levelerY - 0.02 * S, 0],
                    [xEnd, levelerY - 0.24 * S, sz * 0.065 * S],
                    0.010 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: rotorPivot }
                );
            }
        }
        hookSocketY = levelerY - 0.24 * S;
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('claw_tip', rotorPivot, [0, hookSocketY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('port_a', chassisPivot, [L.mastW * 0.62, L.ramBaseY + 0.08 * S, L.mastZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-L.mastW * 0.62, L.ramBaseY + 0.08 * S, L.mastZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([rearBeam, midTieBeam], { name: 'col_hoist_base', type: 'box', parentNode: chassisPivot, pad: 0.06 * S, layer: 'mechanism' });
    addAutoCollider([mastPost, pumpBlock], { name: 'col_hoist_mast', type: 'box', parentNode: chassisPivot, pad: 0.03 * S, layer: 'mechanism' });
    addAutoCollider([outerBoom, innerBoom], { name: 'col_hoist_boom', type: 'box', parentNode: boomOffset, pad: 0.02 * S, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}