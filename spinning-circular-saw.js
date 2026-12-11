// Asset: spinning_circular_saw | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial spinning circular saw bench with toothed X-axis blade, true slotted cast-iron table,
// rip fence, finned drive motor, elevation handwheel, telemetry gauge, and optional hinged safety guard.

export const meta = {
    id: 'spinning_circular_saw',
    name: 'Spinning Circular Saw',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hazard_saw'],
    sceneTags: ['circular_saw', 'saw', 'blade', 'factory', 'machinery', 'industrial', 'hazard', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 20, min: 14, max: 28, step: 2 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Mill Saw', values: { colorway: 'hazard_yellow', accentColor: '', teethCount: 20, hasSafetyGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 14-Tooth Open Saw', values: { colorway: 'factory_steel', accentColor: '', teethCount: 14, hasSafetyGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 28-Tooth Forge Saw', values: { colorway: 'crimson_forge', accentColor: '', teethCount: 28, hasSafetyGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active Saw', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', teethCount: 22, hasSafetyGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Steel Rip Saw', values: { colorway: 'factory_steel', accentColor: '#00E5FF', teethCount: 24, hasSafetyGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_conveyor_belt', 'hydraulic_press_rig', 'factory_ventilation_fan', 'heavy_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'crimson_forge'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 14, 28, 20);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasSafetyGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { chassis: '#D99B26', trim: '#2D333C', blade: '#CFD8E3', brass: '#D4A24C', base: '#242830', glow: '#FF9E2C' },
        factory_steel: { chassis: '#4A5666', trim: '#262C35', blade: '#DCE4EC', brass: '#C8A458', base: '#20242B', glow: '#00E5FF' },
        crimson_forge: { chassis: '#A8383E', trim: '#2B2F38', blade: '#C9D3DE', brass: '#D8A24A', base: '#23262E', glow: '#FF4F38' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.5,
        baseW: 1.34 * S,
        baseH: 0.14 * S,
        baseD: 1.04 * S,
        cabW: 0.94 * S,
        cabH: 0.60 * S,
        cabD: 0.78 * S,
        tableW: 1.26 * S,
        tableH: 0.085 * S,
        tableD: 0.98 * S,
        tableY: 0.78 * S,
        slotHalfW: 0.032 * S,
        axleY: 0.76 * S,
        rBlade: 0.34 * S,
        bladeThick: 0.026 * S,
        rArbor: 0.095 * S,
        rMotor: 0.165 * S,
        rWheel: 0.135 * S,
        rGauge: 0.095 * S,
        hasSafetyGuard
    });

    const matBase = makeMat('mat_saw_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_saw_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_saw_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matArbor = makeMat('mat_saw_arbor', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRedBtn = makeMat('mat_saw_estop', 'cloth_accent', {
        color: '#D63838', roughness: 0.34, metalness: 0.06
    });
    const matGreenBtn = makeMat('mat_saw_start', 'cloth_accent', {
        color: '#34A853', roughness: 0.34, metalness: 0.06
    });
    const matGuardGlass = makeMat('mat_saw_guard_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_saw_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_saw_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const rIn = i % 2 === 0 ? w * 0.30 : w * 0.34;
            ctx2d.strokeStyle = i >= 8 ? '#FF4F38' : '#B8C4D0';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * rIn, h * 0.5 + Math.sin(ang) * rIn);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * (w * 0.40), h * 0.5 + Math.sin(ang) * (w * 0.40));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_saw_hazard_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E0A826';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F27';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x - h * 0.45 + 24, h);
            ctx2d.lineTo(x - h * 0.45, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx2d.strokeStyle = '#E0A826';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.15, h * 0.21, w * 0.70, h * 0.58);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION: BLADE', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.08 });

    const matRearStencil = makeCanvasDecal('mat_saw_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UNIT CS-400', w * 0.5, h * 0.42, w * 0.80);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('400V · 3-PHASE', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_chassis) matByName.mat_saw_chassis.color.set(p.chassis);
        if (matByName.mat_saw_iron) matByName.mat_saw_iron.color.set(p.trim);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.blade);
        if (matByName.mat_saw_arbor) matByName.mat_saw_arbor.color.set(p.brass);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_beacon) {
            matByName.mat_saw_beacon.color.set(g);
            setDayEmissive(matByName.mat_saw_beacon, g, 0.30);
            setNightEmissive(matByName.mat_saw_beacon, g, 1.65);
        }
        if (matByName.mat_saw_gauge) {
            setDayEmissive(matByName.mat_saw_gauge, g, 0.22);
            setNightEmissive(matByName.mat_saw_gauge, g, 1.20);
        }
    });

    // 1. Base Plinth, Foot Pads & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh(
        'saw_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`saw_foot_pad_${tag}`, padGeo, matIron);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad);
            const bolt = makeMesh(`saw_base_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.034 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main Heavy Steel Cabinet Pedestal
    const cabinet = markNamedPart(makeMesh(
        'saw_cabinet_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.038 * S, 2, L.smooth, 0.94)),
        matChassis
    ));
    cabinet.position.set(0, L.baseH + L.cabH * 0.5 - 0.012 * S, 0);
    animGroup.add(cabinet);

    const cabTopY = L.baseH + L.cabH - 0.012 * S;

    // Front Recessed Control Panel + E-Stop / Start Buttons + Hazard Strip
    const frontPanel = markNamedPart(makeMesh(
        'saw_front_control_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.24 * S, 0.055 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' })),
        matIron
    ));
    frontPanel.position.set(-0.18 * S, L.baseH + 0.36 * S, L.cabD * 0.5 + 0.018 * S);
    animGroup.add(frontPanel);

    const btnCollarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]], 12);
    btnCollarGeo.rotateX(Math.PI * 0.5);
    const estopCollar = makeMesh('saw_estop_collar', btnCollarGeo, matBrass);
    estopCollar.position.set(-0.26 * S, L.baseH + 0.36 * S, L.cabD * 0.5 + 0.024 * S);
    animGroup.add(estopCollar);
    btnCollarGeo.dispose();

    const estopCapGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.042 * S, 0.028 * S], [0.042 * S, 0.046 * S], [0.030 * S, 0.052 * S], [0, 0.052 * S]], 14);
    estopCapGeo.rotateX(Math.PI * 0.5);
    const estopBtn = markNamedPart(makeMesh('saw_estop_button', estopCapGeo, matRedBtn));
    estopBtn.position.set(-0.26 * S, L.baseH + 0.36 * S, L.cabD * 0.5 + 0.038 * S);
    animGroup.add(estopBtn);
    estopCapGeo.dispose();

    const startBtnGeo = makeRoundedBox(0.058 * S, 0.058 * S, 0.036 * S, 0.012 * S, 2, 2.4);
    const startBtn = makeMesh('saw_start_button', startBtnGeo, matGreenBtn);
    startBtn.position.set(-0.10 * S, L.baseH + 0.36 * S, L.cabD * 0.5 + 0.036 * S);
    animGroup.add(startBtn);
    startBtnGeo.dispose();

    // Front-Left Circular RPM Pressure Gauge (Lathe Bezel + Clipped Circular Decal)
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.044 * S],
        [L.rGauge * 0.96, 0.052 * S], [0, 0.052 * S]
    ], 18);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('saw_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(0.24 * S, L.baseH + 0.37 * S, L.cabD * 0.5 - 0.008 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('saw_rpm_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower Front Hazard Stripe Stencil
    mountSurfaceDecal('saw_front_hazard_decal', cabinet, matHazardDecal, [0.76 * S, 0.14 * S], {
        face: '+z', offsetUV: [0, -0.17 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Service Hatch, Cooling Louvers & Specification Plate (Back-3/4 Polish)
    const rearHatch = markNamedPart(makeMesh(
        'saw_rear_service_hatch',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.38 * S, 0.050 * S, 0.038 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' })),
        matIron
    ));
    rearHatch.position.set(0, L.baseH + 0.30 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(rearHatch);

    const louverGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`saw_rear_louver_${i + 1}`, louverGeo, matChassis);
        louver.position.set(0, L.baseH + 0.19 * S + i * 0.068 * S, -L.cabD * 0.5 - 0.032 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    mountSurfaceDecal('saw_rear_spec_plate', rearHatch, matRearStencil, [0.34 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. True Slotted Cast-Iron Saw Table (Left & Right Halves + Front/Rear Bridges -> Zero Blade Clip!)
    const sideSlabW = (L.tableW * 0.5) - L.slotHalfW;
    const tableHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideSlabW, L.tableH, L.tableD, 0.018 * S, 2, 2.6));
    const tableL = markNamedPart(makeMesh('saw_table_slab_l', tableHalfGeo, matIron));
    tableL.position.set(L.slotHalfW + sideSlabW * 0.5, L.tableY, 0);
    const tableR = markNamedPart(makeMesh('saw_table_slab_r', tableHalfGeo, matIron));
    tableR.position.set(-(L.slotHalfW + sideSlabW * 0.5), L.tableY, 0);
    animGroup.add(tableL, tableR);
    tableHalfGeo.dispose();

    const bridgeD = (L.tableD * 0.5) - (L.rBlade + 0.045 * S);
    const bridgeGeo = makeRoundedBox(L.slotHalfW * 2 + 0.02 * S, L.tableH - 0.006 * S, bridgeD, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const bridge = makeMesh(`saw_table_bridge_${sz > 0 ? 'f' : 'b'}`, bridgeGeo, matIron);
        bridge.position.set(0, L.tableY - 0.003 * S, sz * (L.tableD * 0.5 - bridgeD * 0.5));
        animGroup.add(bridge);
    }
    bridgeGeo.dispose();

    // Recessed Brass Throat Plate Framing the Blade Slot
    const throatTrimGeo = makeRoundedBox(0.036 * S, 0.014 * S, L.rBlade * 2 + 0.11 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const trim = makeMesh(`saw_throat_trim_${sx > 0 ? 'l' : 'r'}`, throatTrimGeo, matBrass);
        trim.position.set(sx * (L.slotHalfW + 0.020 * S), L.tableY + L.tableH * 0.5 + 0.003 * S, 0);
        animGroup.add(trim);
    }
    throatTrimGeo.dispose();

    // Twin Top-Down Miter T-Slot Tracks
    const miterGeo = makeRoundedBox(0.042 * S, 0.012 * S, L.tableD - 0.08 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const miter = makeMesh(`saw_miter_track_${sx > 0 ? 'l' : 'r'}`, miterGeo, matBrass);
        miter.position.set(sx * 0.38 * S, L.tableY + L.tableH * 0.5 + 0.002 * S, 0);
        animGroup.add(miter);
    }
    miterGeo.dispose();

    // Front & Rear Guide Rails + Parallel Rip Fence on -X Side
    const railGeo = makeRoundedBox(L.tableW + 0.10 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`saw_guide_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matBrass);
        rail.position.set(0, L.tableY - 0.006 * S, sz * (L.tableD * 0.5 + 0.028 * S));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const fenceX = -0.26 * S;
    const ripFence = markNamedPart(makeMesh(
        'saw_rip_fence',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, L.tableD + 0.08 * S, 0.012 * S, 2, 2.5)),
        matChassis
    ));
    ripFence.position.set(fenceX, L.tableY + L.tableH * 0.5 + 0.046 * S, 0);
    animGroup.add(ripFence);

    const fenceClamp = makeMesh('saw_fence_clamp', makeRoundedBox(0.11 * S, 0.078 * S, 0.09 * S, 0.014 * S, 1, 2.5), matIron);
    fenceClamp.position.set(fenceX, L.tableY + 0.032 * S, L.tableD * 0.5 + 0.032 * S);
    const fenceLever = makeMesh('saw_fence_lever', makeRoundedBox(0.036 * S, 0.095 * S, 0.036 * S, 0.010 * S, 1, 2.4), matRedBtn);
    fenceLever.position.set(fenceX, L.tableY + 0.072 * S, L.tableD * 0.5 + 0.076 * S);
    fenceLever.rotation.x = 0.35;
    animGroup.add(fenceClamp, fenceLever);

    // 4. Left Side (+X) Finned Drive Motor Housing, Conduit & Port B
    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.85, 0], [L.rMotor, 0.04 * S],
        [L.rMotor, 0.34 * S], [L.rMotor * 0.88, 0.40 * S], [0, 0.40 * S]
    ], 16);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('saw_drive_motor', motorGeo, matIron));
    motorBody.position.set(L.cabW * 0.5 - 0.03 * S, L.baseH + 0.32 * S, -0.06 * S);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const motorFinGeo = makeLatheProfile([
        [L.rMotor * 0.96, 0], [L.rMotor * 1.12, 0.006 * S],
        [L.rMotor * 1.12, 0.022 * S], [L.rMotor * 0.96, 0.028 * S]
    ], 16);
    motorFinGeo.rotateZ(-Math.PI * 0.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`saw_motor_fin_${f + 1}`, motorFinGeo, matChassis);
        fin.position.set(L.cabW * 0.5 + 0.04 * S + f * 0.065 * S, L.baseH + 0.32 * S, -0.06 * S);
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [L.cabW * 0.5 + 0.16 * S, L.baseH + 0.32 * S + L.rMotor * 0.85, -0.06 * S],
        [L.cabW * 0.5 + 0.16 * S, L.baseH + 0.54 * S, -0.14 * S],
        [L.cabW * 0.5 - 0.04 * S, L.baseH + 0.54 * S, -0.18 * S]
    ], 0.026 * S, 12, 8);
    animGroup.add(makeMesh('saw_power_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // Flanged Industrial Ports (-X Dust Exhaust Port A & +X Conduit Port B)
    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S],
        [0.102 * S, 0.036 * S], [0.102 * S, 0.15 * S], [0.075 * S, 0.15 * S]
    ], 14);
    const portL = markNamedPart(makeMesh('saw_port_flange_l', flangeGeo, matIron));
    portL.rotation.z = -Math.PI * 0.5;
    portL.position.set(L.cabW * 0.5 + 0.35 * S, L.baseH + 0.32 * S, -0.06 * S);
    const portR = markNamedPart(makeMesh('saw_port_flange_r', flangeGeo, matIron));
    portR.rotation.z = Math.PI * 0.5;
    portR.position.set(-L.cabW * 0.5 + 0.02 * S, L.baseH + 0.24 * S, -0.14 * S);
    animGroup.add(portL, portR);
    flangeGeo.dispose();

    // 5. Right Side (-X) Articulated Elevation Handwheel
    const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [-L.cabW * 0.5 - 0.08 * S, L.baseH + 0.44 * S, 0.14 * S], {
        role: 'elevation_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const hwStem = makeStrutBetween('saw_handwheel_stem', [-L.cabW * 0.5 + 0.04 * S, L.baseH + 0.44 * S, 0.14 * S], [-L.cabW * 0.5 - 0.08 * S, L.baseH + 0.44 * S, 0.14 * S], 0.024 * S, matIron);
    animGroup.add(hwStem);
    const hwRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 18);
    hwRimGeo.rotateY(Math.PI * 0.5);
    handwheelPivot.add(makeMesh('saw_handwheel_rim', hwRimGeo, matArbor));
    hwRimGeo.dispose();
    const hwSpokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.92, 0.024 * S, 0.006 * S, 1, 2.5);
    const hwSp1 = makeMesh('saw_handwheel_spoke_1', hwSpokeGeo, matIron);
    const hwSp2 = makeMesh('saw_handwheel_spoke_2', hwSpokeGeo, matIron);
    hwSp2.rotation.x = Math.PI * 0.5;
    handwheelPivot.add(hwSp1, hwSp2);
    hwSpokeGeo.dispose();
    const hwGripGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.075 * S], [0.014 * S, 0.085 * S], [0, 0.085 * S]], 10);
    hwGripGeo.rotateZ(Math.PI * 0.5);
    const hwGrip = makeMesh('saw_handwheel_grip', hwGripGeo, matRedBtn);
    hwGrip.position.set(0, L.rWheel * 0.92, 0);
    handwheelPivot.add(hwGrip);
    hwGripGeo.dispose();

    // 6. Spinning Circular Saw Blade Assembly (Zeroed X-Axis Rotary Pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 95, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const sawPts = [];
    const rOuter = L.rBlade;
    const rRoot = L.rBlade * 0.825;
    const stepAng = (Math.PI * 2) / teethCount;
    for (let i = 0; i < teethCount; i++) {
        const a0 = i * stepAng;
        const aGullet = a0 + stepAng * 0.14;
        const aTip = a0 + stepAng * 0.34;
        const aBack = a0 + stepAng * 0.84;
        sawPts.push([Math.cos(a0) * rRoot, Math.sin(a0) * rRoot]);
        sawPts.push([Math.cos(aGullet) * (rRoot * 0.96), Math.sin(aGullet) * (rRoot * 0.96)]);
        sawPts.push([Math.cos(aTip) * rOuter, Math.sin(aTip) * rOuter]);
        sawPts.push([Math.cos(aBack) * (rRoot + (rOuter - rRoot) * 0.42), Math.sin(aBack) * (rRoot + (rOuter - rRoot) * 0.42)]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.bladeThick, 0.0045 * S, { axis: 'x', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('saw_blade_disc', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const arborFlangeGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rArbor, -0.026 * S], [L.rArbor, -0.015 * S],
        [L.rArbor * 1.15, -0.015 * S], [L.rArbor * 1.15, 0.015 * S],
        [L.rArbor, 0.015 * S], [L.rArbor, 0.026 * S], [0, 0.026 * S]
    ], 16);
    arborFlangeGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('saw_blade_arbor_flange', arborFlangeGeo, matArbor)));
    arborFlangeGeo.dispose();

    const arborNutGeo = makeLatheProfile([
        [0, -0.038 * S], [0.042 * S, -0.038 * S], [0.048 * S, -0.024 * S],
        [0.048 * S, 0.024 * S], [0.042 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    arborNutGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('saw_blade_arbor_nut', arborNutGeo, matIron));
    arborNutGeo.dispose();

    const ventBossGeo = makeRoundedBox(L.bladeThick + 0.008 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = k * (Math.PI * 0.5) + Math.PI * 0.25;
        const boss = makeMesh(`saw_blade_vent_boss_${k + 1}`, ventBossGeo, matIron);
        boss.position.set(0, Math.sin(ang) * (L.rBlade * 0.54), Math.cos(ang) * (L.rBlade * 0.54));
        boss.rotation.x = ang;
        rotorPivot.add(boss);
    }
    ventBossGeo.dispose();

    // 7. Rear Steel Riving Knife & Optional Hinged Safety Blade Guard
    const rivingPts = [
        [-L.rBlade - 0.025 * S, -0.02 * S],
        [-L.rBlade - 0.075 * S, -0.02 * S],
        [-L.rBlade - 0.085 * S, L.rBlade * 0.62],
        [-L.rBlade - 0.020 * S, L.rBlade * 0.88],
        [-L.rBlade + 0.010 * S, L.rBlade * 0.80],
        [-L.rBlade - 0.028 * S, L.rBlade * 0.45]
    ];
    const rivingGeo = makeBeveledExtrude(rivingPts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    const rivingKnife = markNamedPart(makeMesh('saw_riving_knife', rivingGeo, matIron));
    rivingKnife.position.set(0, L.axleY, 0);
    animGroup.add(rivingKnife);
    rivingGeo.dispose();

    if (L.hasSafetyGuard) {
        const guardArmGeo = makeTaperedTube([
            [0, L.tableY + 0.02 * S, -L.rBlade - 0.075 * S],
            [0, L.axleY + L.rBlade * 0.96, -L.rBlade - 0.075 * S],
            [0, L.axleY + L.rBlade + 0.068 * S, -0.16 * S]
        ], 0.022 * S, 14, 8);
        animGroup.add(markNamedPart(makeMesh('saw_guard_support_arm', guardArmGeo, matIron)));
        guardArmGeo.dispose();

        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, L.axleY + L.rBlade + 0.062 * S, -0.15 * S], {
            role: 'blade_guard_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
        }));
        const guardOffset = makeOffsetGroup(guardPivot, 'guard_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const hoodSpineGeo = makeTaperedTube([
            [0, 0.008 * S, -0.04 * S],
            [0, 0.024 * S, 0.16 * S],
            [0, -0.038 * S, 0.38 * S],
            [0, -0.165 * S, 0.50 * S]
        ], 0.036 * S, 14, 8, { profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0] });
        guardOffset.add(markNamedPart(makeMesh('saw_guard_hood', hoodSpineGeo, matChassis)));
        hoodSpineGeo.dispose();

        const shieldPts = [
            [-0.02 * S, 0.01 * S],
            [0.36 * S, 0.01 * S],
            [0.50 * S, -0.17 * S],
            [0.44 * S, -0.25 * S],
            [-0.04 * S, -0.22 * S]
        ];
        const shieldGeo = makeBeveledExtrude(shieldPts, 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
        for (const sx of [-1, 1]) {
            const shield = makeMesh(`saw_guard_shield_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matGuardGlass, false);
            shield.position.set(sx * 0.048 * S, 0, 0);
            guardOffset.add(shield);
        }
        shieldGeo.dispose();

        const nozzleGeo = makeLatheProfile([[0.026 * S, 0], [0.038 * S, 0], [0.038 * S, 0.08 * S], [0.026 * S, 0.08 * S]], 12);
        const nozzle = makeMesh('saw_guard_dust_nozzle', nozzleGeo, matIron);
        nozzle.position.set(0, 0.024 * S, 0.12 * S);
        nozzle.rotation.x = -0.45;
        guardOffset.add(nozzle);
        nozzleGeo.dispose();

        const knobGeo = makeLatheProfile([[0, -0.056 * S], [0.026 * S, -0.056 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]], 10);
        knobGeo.rotateZ(-Math.PI * 0.5);
        guardOffset.add(makeMesh('saw_guard_pivot_knob', knobGeo, matBrass));
        knobGeo.dispose();
    }

    // 8. Macro Asymmetric Focal Accent: Left-Rear Status Beacon Mast (Clear of Blade Sweep)
    const beaconX = 0.52 * S;
    const beaconZ = -0.38 * S;
    const beaconMast = makeStrutBetween('saw_beacon_mast', [beaconX, L.tableY + 0.02 * S, beaconZ], [beaconX, L.tableY + 0.36 * S, beaconZ], 0.022 * S, matIron);
    const beaconCollarGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.052 * S, 0.048 * S], [0, 0.048 * S]], 12);
    const beaconCollar = makeMesh('saw_beacon_collar', beaconCollarGeo, matBrass);
    beaconCollar.position.set(beaconX, L.tableY + 0.34 * S, beaconZ);
    beaconCollarGeo.dispose();
    const beaconDome = markNamedPart(makeMesh('saw_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false));
    beaconDome.position.set(beaconX, L.tableY + 0.415 * S, beaconZ);
    animGroup.add(beaconMast, beaconCollar, beaconDome);

    // 9. Standard Machinery Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.cabW * 0.5 - 0.13 * S, L.baseH + 0.24 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.50 * S, L.baseH + 0.32 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, cabinet, tableL, tableR], { name: 'col_saw_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_saw_blade', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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