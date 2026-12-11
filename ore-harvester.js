// Asset: ore_harvester | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: X-axis rotary cutter drum, Y-axis separator flywheel, optional ore hopper chute & asymmetric telemetry mast

export const meta = {
    id: 'ore_harvester',
    name: 'Industrial Ore Harvester',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_extraction'],
    sceneTags: ['ore', 'harvester', 'mining', 'drill', 'crusher', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'deep_cobalt', 'foundry_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cutterBlades: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasHopperChute: { type: 'boolean', group: 'structure', default: true },
        hasRadarBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', cutterBlades: 8, hasHopperChute: true, hasRadarBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Blade Unit',
            values: { colorway: 'deep_cobalt', accentColor: '', cutterBlades: 6, hasHopperChute: false, hasRadarBeacon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Blade Foundry',
            values: { colorway: 'foundry_rust', accentColor: '', cutterBlades: 12, hasHopperChute: true, hasRadarBeacon: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Extractor',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', cutterBlades: 10, hasHopperChute: true, hasRadarBeacon: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cobalt Telemetry Rig',
            values: { colorway: 'deep_cobalt', accentColor: '#FF9E2C', cutterBlades: 10, hasHopperChute: false, hasRadarBeacon: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['ore_conveyor_sorter', 'mining_drill_tower', 'slag_smelter_furnace', 'heavy_dump_hauler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'deep_cobalt', 'foundry_rust'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cutterBlades = clampInt(options.cutterBlades, 6, 12, 8);
    const hasHopperChute = options.hasHopperChute !== undefined ? Boolean(options.hasHopperChute) : true;
    const hasRadarBeacon = options.hasRadarBeacon !== undefined ? Boolean(options.hasRadarBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cutterBlades, hasHopperChute, hasRadarBeacon, nightMode, scale: S });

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
        hazard_yellow: { hull: '#D89B28', frame: '#363D47', drum: '#B8C4D0', brass: '#D4A24C', base: '#252932', ore: '#5A6270', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#2F63A8', frame: '#2E3540', drum: '#C2CDD8', brass: '#D6A856', base: '#20242C', ore: '#546478', glow: '#00E5FF' },
        foundry_rust: { hull: '#A84B32', frame: '#34383F', drum: '#A8B3BE', brass: '#C99642', base: '#262322', ore: '#665852', glow: '#FF6B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cutterBlades,
        hasHopperChute,
        hasRadarBeacon,
        baseW: 1.56 * S,
        baseH: 0.16 * S,
        baseD: 1.48 * S,
        bodyW: 1.16 * S,
        bodyH: 0.82 * S,
        bodyD: 1.04 * S,
        bodyZ: -0.18 * S,
        drumY: 0.48 * S,
        drumZ: 0.78 * S,
        drumW: 0.96 * S,
        rDrum: 0.24 * S,
        rCog: 0.29 * S,
        yokeHalfX: 0.56 * S,
        topGearY: 1.06 * S,
        topGearZ: -0.02 * S,
        rTopGear: 0.30 * S,
        portY: 0.52 * S,
        portZ: -0.34 * S,
        rGauge: 0.105 * S
    });

    const matHull = makeMat('mat_harv_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_harv_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matDrum = makeMat('mat_harv_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_harv_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_harv_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matOre = makeMat('mat_harv_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.68, metalness: 0.18, microKind: 'stone'
    });
    const matGlow = makeMat('mat_harv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_harv_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = (-210 + i * 30) * Math.PI / 180;
            ctx2d.strokeStyle = i >= 7 ? '#FF4D4D' : '#9EB0C2';
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_harv_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D89B28';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 6, 36);
            ctx2d.lineTo(x - 18, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 36, w, h - 36);
        ctx2d.strokeStyle = '#D89B28';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OH-04', w * 0.5, h * 0.54, w * 0.84);
        ctx2d.fillStyle = '#D89B28';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ORE HARVESTER', w * 0.5, h * 0.80, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harv_hull) matByName.mat_harv_hull.color.set(p.hull);
        if (matByName.mat_harv_frame) matByName.mat_harv_frame.color.set(p.frame);
        if (matByName.mat_harv_drum) matByName.mat_harv_drum.color.set(p.drum);
        if (matByName.mat_harv_brass) matByName.mat_harv_brass.color.set(p.brass);
        if (matByName.mat_harv_base) matByName.mat_harv_base.color.set(p.base);
        if (matByName.mat_harv_ore) matByName.mat_harv_ore.color.set(p.ore);
        if (matByName.mat_harv_glow) {
            matByName.mat_harv_glow.color.set(g);
            setDayEmissive(matByName.mat_harv_glow, g, 0.32);
            setNightEmissive(matByName.mat_harv_glow, g, 1.60);
        }
        if (matByName.mat_harv_gauge) {
            setDayEmissive(matByName.mat_harv_gauge, g, 0.22);
            setNightEmissive(matByName.mat_harv_gauge, g, 1.25);
        }
    });

    // 1. Primary Foundation Skid, Rails & Corner Stabilizer Feet
    const baseSlab = markNamedPart(makeMesh('harv_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(baseSlab);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, L.baseD * 1.06, 0.022 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`harv_skid_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * (L.baseW * 0.44), L.baseH + 0.035 * S, -0.06 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const footGeo = makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`harv_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.49), 0.04 * S, -0.06 * S + sz * (L.baseD * 0.45));
            const bolt = makeMesh(`harv_base_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.49), 0.092 * S, -0.06 * S + sz * (L.baseD * 0.45));
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Main Crusher & Separator Chassis
    const bodyCenterY = L.baseH + L.bodyH * 0.5 - 0.02 * S;
    const bodyTopY = L.baseH + L.bodyH - 0.02 * S;
    const mainHull = markNamedPart(makeMesh('harv_main_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.055 * S, 2, 2.45)), matHull));
    mainHull.position.set(0, bodyCenterY, L.bodyZ);
    animGroup.add(mainHull);

    // Side recessed intake bays (proud of chassis wall by >= 0.015*S)
    const sideVentL = makeMesh('harv_side_vent_l', makeRecessedPanel(0.08 * S, 0.36 * S, 0.54 * S, 0.05 * S, 0.042 * S, 0.012 * S, { upAxis: '+x' }), matFrame);
    sideVentL.position.set(L.bodyW * 0.5 + 0.018 * S, bodyCenterY + 0.02 * S, L.bodyZ + 0.04 * S);
    const sideVentR = makeMesh('harv_side_vent_r', makeRecessedPanel(0.08 * S, 0.36 * S, 0.54 * S, 0.05 * S, 0.042 * S, 0.012 * S, { upAxis: '-x' }), matFrame);
    sideVentR.position.set(-(L.bodyW * 0.5 + 0.018 * S), bodyCenterY + 0.02 * S, L.bodyZ + 0.04 * S);
    animGroup.add(sideVentL, sideVentR);

    // Front armored nose bumper & twin work lamps
    const frontBumper = makeMesh('harv_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.82, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matFrame);
    frontBumper.position.set(0, L.baseH + 0.16 * S, L.bodyZ + L.bodyD * 0.5 + 0.06 * S);
    animGroup.add(frontBumper);

    const lampHousingGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.10 * S, 0.018 * S, 2, 2.5);
    const lampLensGeo = makeRoundedBox(0.10 * S, 0.07 * S, 0.03 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lh = makeMesh(`harv_front_lamp_${tag}`, lampHousingGeo, matFrame);
        lh.position.set(sgn * 0.34 * S, bodyTopY - 0.12 * S, L.bodyZ + L.bodyD * 0.5 + 0.03 * S);
        const lens = makeMesh(`harv_front_lens_${tag}`, lampLensGeo, matGlow, false);
        lens.position.set(sgn * 0.34 * S, bodyTopY - 0.12 * S, L.bodyZ + L.bodyD * 0.5 + 0.08 * S);
        animGroup.add(lh, lens);
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // Rear cooling fins, twin exhaust stacks & rear stencil decal
    const finGeo = makeRoundedBox(0.76 * S, 0.034 * S, 0.075 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`harv_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.15 * S + f * 0.11 * S, L.bodyZ - L.bodyD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.06 * S], [0.052 * S, 0.07 * S],
        [0.052 * S, 0.38 * S], [0.074 * S, 0.42 * S], [0.074 * S, 0.46 * S], [0, 0.46 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`harv_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matFrame);
        stack.position.set(sgn * 0.42 * S, bodyTopY - 0.03 * S, L.bodyZ - L.bodyD * 0.36);
        animGroup.add(stack);
    }
    exhaustGeo.dispose();

    mountSurfaceDecal('harv_serial_decal', mainHull, matStencil, [0.46 * S, 0.23 * S], {
        face: '-z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side control box + circular lathe gauge bezel + circular pressure gauge decal
    const ctrlBox = markNamedPart(makeMesh('harv_control_box', makeRoundedBox(0.24 * S, 0.30 * S, 0.26 * S, 0.024 * S, 2, 2.5), matFrame));
    ctrlBox.position.set(-(L.bodyW * 0.5 + 0.08 * S), bodyTopY - 0.22 * S, L.bodyZ + 0.24 * S);
    animGroup.add(ctrlBox);

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.04 * S], [L.rGauge * 1.02, 0.05 * S], [0, 0.05 * S]
    ], 18);
    bezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('harv_gauge_bezel', bezelGeo, matBrass);
    gaugeBezel.position.set(-(L.bodyW * 0.5 + 0.08 * S), bodyTopY - 0.19 * S, L.bodyZ + 0.36 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const dialSize = L.rGauge * 1.80;
    mountSurfaceDecal('harv_pressure_gauge', gaugeBezel, matGauge, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side flanged pipe ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.045 * S], [0.115 * S, 0.045 * S],
        [0.115 * S, 0.18 * S], [0.145 * S, 0.18 * S], [0.145 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`harv_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bodyW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Forward Twin Yoke Arms, Hydraulic Braces & Overhead Debris Fender
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.72 * S, 0.026 * S, 2, 2.5));
    const axleCapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`harv_yoke_arm_${tag}`, yokeArmGeo, matHull));
        arm.position.set(sgn * L.yokeHalfX, L.drumY + 0.04 * S, 0.48 * S);
        animGroup.add(arm);

        const cap = makeMesh(`harv_axle_cap_${tag}`, axleCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfX + 0.05 * S), L.drumY, L.drumZ);
        animGroup.add(cap);

        makeStrutBetween(
            `harv_yoke_strut_${tag}`,
            [sgn * (L.bodyW * 0.42), bodyTopY - 0.08 * S, L.bodyZ + L.bodyD * 0.42],
            [sgn * L.yokeHalfX, L.drumY + 0.12 * S, 0.62 * S],
            [0.042 * S, 0.032 * S],
            matDrum,
            { embed: 0.025 * S, parent: animGroup }
        );
    }
    yokeArmGeo.dispose();
    axleCapGeo.dispose();

    const debrisFender = markNamedPart(makeMesh('harv_debris_fender', bakeConvexEdgeHighlight(makeRoundedBox(L.drumW + 0.14 * S, 0.08 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matHull));
    debrisFender.position.set(0, L.drumY + L.rCog + 0.11 * S, L.drumZ - 0.14 * S);
    debrisFender.rotation.x = 0.24;
    animGroup.add(debrisFender);

    // 4. Hero Rotary Cutter Drum (X-Axis Continuous Spin, Centered at Local [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumCoreGeo = makeLatheProfile([
        [0, -L.drumW * 0.5], [L.rDrum, -L.drumW * 0.5], [L.rDrum * 1.04, -L.drumW * 0.36],
        [L.rDrum * 0.96, 0], [L.rDrum * 1.04, L.drumW * 0.36], [L.rDrum, L.drumW * 0.5], [0, L.drumW * 0.5]
    ], 16);
    drumCoreGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('harv_cutter_drum', drumCoreGeo, matDrum)));
    drumCoreGeo.dispose();

    const endCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCog, L.rDrum * 0.96, 0.45), 0.065 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cog = makeMesh(`harv_drum_cog_${sgn > 0 ? 'l' : 'r'}`, endCogGeo, matDrum);
        cog.position.set(sgn * (L.drumW * 0.45), 0, 0);
        rotorPivot.add(cog);
    }
    endCogGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.11 * S, 0.065 * S, 0.014 * S, 1, 2.4, 0.72));
    for (let i = 0; i < L.cutterBlades; i++) {
        const ang = (i / L.cutterBlades) * Math.PI * 2;
        const lane = (i % 3) - 1;
        const xOff = lane * (L.drumW * 0.25);
        const rOrbit = L.rDrum + 0.036 * S;
        const blade = makeMesh(`harv_cutter_blade_${i + 1}`, bladeGeo, matDrum);
        blade.position.set(xOff, Math.sin(ang) * rOrbit, Math.cos(ang) * rOrbit);
        blade.rotation.x = -ang + Math.PI * 0.5;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Top Separator Collar, Inspection Hatch & Rotary Flywheel (Y-Axis Continuous Spin)
    const topCollarGeo = makeLatheProfile([
        [0, 0], [L.rTopGear * 1.18, 0], [L.rTopGear * 1.18, 0.06 * S], [L.rTopGear * 1.06, 0.09 * S], [0, 0.09 * S]
    ], 18);
    const topCollar = makeMesh('harv_top_collar', topCollarGeo, matFrame);
    topCollar.position.set(0, bodyTopY - 0.02 * S, L.topGearZ);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const topHatch = makeMesh('harv_top_hatch', makeRoundedBox(0.42 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.5), matFrame);
    topHatch.position.set(0, bodyTopY + 0.01 * S, L.bodyZ - 0.34 * S);
    const hatchHandle = makeMesh('harv_hatch_handle', makeRoundedBox(0.18 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.6), matBrass);
    hatchHandle.position.set(0, bodyTopY + 0.048 * S, L.bodyZ - 0.34 * S);
    animGroup.add(topHatch, hatchHandle);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.topGearY, L.topGearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rTopGear, L.rTopGear * 0.82, 0.46), 0.08 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('harv_top_flywheel', flyGeo, matBrass)));
    flyGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.095 * S, -0.055 * S], [0.095 * S, 0.065 * S], [0.06 * S, 0.085 * S], [0, 0.085 * S]], 12);
    gearPivot.add(makeMesh('harv_top_flywheel_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rTopGear * 1.48, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    const sp1 = makeMesh('harv_flywheel_spoke_1', spokeGeo, matFrame);
    const sp2 = makeMesh('harv_flywheel_spoke_2', spokeGeo, matFrame);
    sp2.rotation.y = Math.PI * 0.5;
    gearPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // 6. Optional Structure 1: Rear Ore Hopper Chute & Faceted Raw Ore Chunks
    if (L.hasHopperChute) {
        const hopperBin = markNamedPart(makeMesh('harv_ore_hopper', makeRecessedPanel(0.76 * S, 0.32 * S, 0.52 * S, 0.06 * S, 0.20 * S, 0.018 * S, { upAxis: '+y' }), matHull));
        hopperBin.position.set(0, bodyTopY + 0.14 * S, L.bodyZ - 0.36 * S);
        animGroup.add(hopperBin);

        const chuteLip = makeMesh('harv_chute_lip', makeRoundedBox(0.56 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.5), matFrame);
        chuteLip.position.set(0, bodyTopY + 0.06 * S, L.bodyZ - 0.68 * S);
        chuteLip.rotation.x = 0.36;
        animGroup.add(chuteLip);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `harv_hopper_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.32 * S, bodyTopY - 0.14 * S, L.bodyZ - L.bodyD * 0.48],
                [sgn * 0.30 * S, bodyTopY + 0.05 * S, L.bodyZ - 0.58 * S],
                0.026 * S,
                matFrame,
                { embed: 0.02 * S, parent: animGroup }
            );
        }

        const oreCoords = [[-0.14, 0.06, -0.04], [0.12, 0.08, 0.02], [0.0, 0.11, -0.09]];
        for (let k = 0; k < oreCoords.length; k++) {
            const [ox, oy, oz] = oreCoords[k];
            const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.105 * S, {
                wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.8, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.96, seed: 31 + k * 19
            })));
            const oreMesh = makeMesh(`harv_ore_chunk_${k + 1}`, oreGeo, matOre);
            oreMesh.position.set(ox * S, bodyTopY + 0.12 * S + oy * S, L.bodyZ - 0.36 * S + oz * S);
            oreMesh.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            animGroup.add(oreMesh);
            oreGeo.dispose();
        }
    }

    // 7. Optional Structure 2: Asymmetric Left-Side Telemetry Mast & Status Beacon (Outside Flywheel Sweep)
    if (L.hasRadarBeacon) {
        const mastX = L.bodyW * 0.44;
        const mastZ = L.bodyZ + 0.16 * S;
        const mastBaseGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.085 * S, 0.06 * S], [0.046 * S, 0.09 * S],
            [0.046 * S, 0.52 * S], [0.072 * S, 0.55 * S], [0.072 * S, 0.60 * S], [0, 0.60 * S]
        ], 12);
        const mast = markNamedPart(makeMesh('harv_telemetry_mast', mastBaseGeo, matFrame));
        mast.position.set(mastX, bodyTopY - 0.03 * S, mastZ);
        animGroup.add(mast);
        mastBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.064 * S, 0.065 * S], [0.046 * S, 0.105 * S], [0, 0.12 * S]
        ], 12);
        const beaconDome = markNamedPart(makeMesh('harv_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(mastX, bodyTopY + 0.56 * S, mastZ);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const dishArm = makeMesh('harv_sensor_arm', makeRoundedBox(0.18 * S, 0.048 * S, 0.06 * S, 0.010 * S, 1, 2.5), matBrass);
        dishArm.position.set(mastX + 0.09 * S, bodyTopY + 0.36 * S, mastZ);
        const sensorHead = makeMesh('harv_sensor_head', makeRoundedBox(0.06 * S, 0.13 * S, 0.15 * S, 0.016 * S, 2, 2.5), matHull);
        sensorHead.position.set(mastX + 0.18 * S, bodyTopY + 0.36 * S, mastZ);
        animGroup.add(dishArm, sensorHead);
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.bodyW * 0.5 + 0.20 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.20 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0.42 * S, bodyTopY + 0.43 * S, L.bodyZ - L.bodyD * 0.36], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_trail', 'vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_harvester_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_cutter_drum', type: 'capsule', axis: 'x', parentNode: rotorPivot, layer: 'mechanism' });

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