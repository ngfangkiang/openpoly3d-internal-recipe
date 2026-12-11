// Asset: post_apocalyptic_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'post_apocalyptic_generator',
    name: 'Post-Apocalyptic Scrap Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['post_apocalyptic', 'generator', 'wasteland', 'salvage', 'diesel', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wasteland_rust', options: ['wasteland_rust', 'bunker_olive', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flywheelTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        hasAuxFuelDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wasteland Rust Rig', values: { colorway: 'wasteland_rust', accentColor: '', flywheelTeeth: 12, hasRollCage: true, hasAuxFuelDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Salvage Core', values: { colorway: 'bunker_olive', accentColor: '', flywheelTeeth: 8, hasRollCage: false, hasAuxFuelDrum: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Overdrive', values: { colorway: 'hazard_yellow', accentColor: '', flywheelTeeth: 16, hasRollCage: true, hasAuxFuelDrum: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Bunker Power-On', values: { colorway: 'wasteland_rust', accentColor: '#00E5FF', flywheelTeeth: 12, hasRollCage: true, hasAuxFuelDrum: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bunker Field Reserve', values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', flywheelTeeth: 14, hasRollCage: false, hasAuxFuelDrum: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wasteland_floodlight_tower', 'scrap_fuel_storage_tank', 'salvage_water_purifier', 'bunker_blast_door_valve'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wasteland_rust', 'bunker_olive', 'hazard_yellow'], 'wasteland_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flywheelTeeth = clampInt(options.flywheelTeeth, 8, 16, 12);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const hasAuxFuelDrum = options.hasAuxFuelDrum !== undefined ? Boolean(options.hasAuxFuelDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flywheelTeeth, hasRollCage, hasAuxFuelDrum, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wasteland_rust: { engine: '#525964', rust: '#A84E2C', flywheel: '#D4A24C', cage: '#3A414A', drum: '#B84A39', glow: '#FF9E2C' },
        bunker_olive: { engine: '#4B5B44', rust: '#7A5438', flywheel: '#B8C4D0', cage: '#323A36', drum: '#6D7A52', glow: '#3FB950' },
        hazard_yellow: { engine: '#C89228', rust: '#8E4A28', flywheel: '#D4A24C', cage: '#2E333B', drum: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.wasteland_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidW: 1.44 * S,
        skidH: 0.12 * S,
        skidD: 0.96 * S,
        footH: 0.05 * S,
        deckTopY: 0.16 * S,
        engineX: -0.14 * S,
        engineW: 0.74 * S,
        engineH: 0.62 * S,
        engineD: 0.54 * S,
        engineZ: -0.06 * S,
        axleY: 0.47 * S,
        gearZ: 0.29 * S,
        rFlywheel: 0.27 * S,
        altX: 0.37 * S,
        altY: 0.44 * S,
        rAlt: 0.21 * S,
        rFan: 0.15 * S,
        fanY: 0.71 * S,
        portY: 0.29 * S,
        portZ: 0.08 * S,
        rDrum: 0.145 * S,
        drumX: -0.62 * S,
        drumY: 0.62 * S,
        drumZ: -0.14 * S,
        cageTopY: 0.98 * S,
        rGauge: 0.088 * S
    });

    const matSkid = makeMat('mat_gen_skid', 'stone_mineral', { color: '#2B3038', roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matRubber = makeMat('mat_gen_rubber', 'secondary_trim', { color: '#22262C', roughness: 0.85, metalness: 0.02, microKind: 'rubber' });
    const matEngine = makeMat('mat_gen_engine', 'primary_surface', { color: pal.engine, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset });
    const matRust = makeMat('mat_gen_rust', 'secondary_trim', { color: pal.rust, roughness: 0.66, metalness: 0.30, hdrMetalness: 0.54, microKind: 'metal', weathering: roleProfile.weatheringPreset });
    const matDrum = makeMat('mat_gen_drum', 'cloth_accent', { color: pal.drum, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.64, microKind: 'panel_lines' });
    const matCage = makeMat('mat_gen_cage', 'metal_hardware', { color: pal.cage, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matFlywheel = makeMat('mat_gen_flywheel', 'metal_hardware', { color: pal.flywheel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matFan = makeMat('mat_gen_fan', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matCopper = makeMat('mat_gen_copper', 'metal_hardware', { color: '#C8783A', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
    const matCableRed = makeMat('mat_gen_cable_red', 'secondary_trim', { color: '#C93B4B', roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matGlow = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wasteland_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_engine) matByName.mat_gen_engine.color.set(p.engine);
        if (matByName.mat_gen_rust) matByName.mat_gen_rust.color.set(p.rust);
        if (matByName.mat_gen_flywheel) matByName.mat_gen_flywheel.color.set(p.flywheel);
        if (matByName.mat_gen_cage) matByName.mat_gen_cage.color.set(p.cage);
        if (matByName.mat_gen_drum) matByName.mat_gen_drum.color.set(p.drum);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.55);
        }
    });

    const footGeo = makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gen_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.skidW * 0.41), L.footH * 0.5, sz * (L.skidD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const skidSlab = markNamedPart(makeMesh('gen_skid_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.025 * S, 2, 2.5)), matSkid));
    skidSlab.position.set(0, L.footH + L.skidH * 0.5 - 0.01 * S, 0);
    animGroup.add(skidSlab);

    const railGeo = makeRoundedBox(L.skidW + 0.06 * S, 0.048 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`gen_skid_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matCage);
        rail.position.set(0, L.footH + 0.028 * S, sz * (L.skidD * 0.44));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gen_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFlywheel);
            bolt.position.set(sx * (L.skidW * 0.43), L.deckTopY + 0.012 * S, sz * (L.skidD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const engineBlock = markNamedPart(makeMesh('gen_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(L.engineW, L.engineH, L.engineD, 0.038 * S, 2, 2.45)), matEngine));
    engineBlock.position.set(L.engineX, L.deckTopY + L.engineH * 0.5 - 0.01 * S, L.engineZ);
    animGroup.add(engineBlock);

    const patchPlate = makeMesh('gen_weld_patch', makeRoundedBox(0.28 * S, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.5), matRust);
    patchPlate.position.set(L.engineX - 0.20 * S, L.deckTopY + 0.34 * S, L.engineZ + L.engineD * 0.5 + 0.004 * S);
    patchPlate.rotation.z = 0.06;
    animGroup.add(patchPlate);

    const valveCover = markNamedPart(makeMesh('gen_valve_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.13 * S, 0.36 * S, 0.028 * S, 2, 2.4)), matRust));
    valveCover.position.set(L.engineX, L.deckTopY + L.engineH + 0.045 * S, L.engineZ);
    animGroup.add(valveCover);

    const headFinGeo = makeRoundedBox(0.48 * S, 0.026 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`gen_head_fin_${i + 1}`, headFinGeo, matCage);
        fin.position.set(L.engineX, L.deckTopY + L.engineH + 0.115 * S, L.engineZ + (i - 1) * 0.10 * S);
        animGroup.add(fin);
    }
    headFinGeo.dispose();

    const louverGeo = makeRoundedBox(0.54 * S, 0.034 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`gen_rear_louver_${i + 1}`, louverGeo, matCage);
        louver.position.set(L.engineX, L.deckTopY + 0.18 * S + i * 0.14 * S, L.engineZ - L.engineD * 0.5 - 0.012 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const matHazard = makeCanvasDecal('mat_gen_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5B22C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 28, 0);
            ctx2d.lineTo(x + 28 - h * 0.5, h);
            ctx2d.lineTo(x - h * 0.5, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(w * 0.12, h * 0.28, w * 0.76, h * 0.44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION 440V', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: false });
    mountSurfaceDecal('gen_hazard_stencil', engineBlock, matHazard, [0.46 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const altGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rAlt * 0.82, -0.22 * S], [L.rAlt, -0.18 * S],
        [L.rAlt, 0.18 * S], [L.rAlt * 0.84, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const altDrum = markNamedPart(makeMesh('gen_alternator_drum', bakeConvexEdgeHighlight(altGeo), matEngine));
    altDrum.rotation.z = -Math.PI * 0.5;
    altDrum.position.set(L.altX, L.altY, L.engineZ);
    animGroup.add(altDrum);
    altGeo.dispose();

    const altFoot = makeMesh('gen_alternator_cradle', makeRoundedBox(0.34 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.5), matCage);
    altFoot.position.set(L.altX, L.deckTopY + 0.06 * S, L.engineZ);
    animGroup.add(altFoot);

    const coilRingGeo = new THREE.TorusGeometry(L.rAlt + 0.008 * S, 0.018 * S, 8, 18);
    coilRingGeo.rotateY(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`gen_copper_coil_${i + 1}`, coilRingGeo, matCopper);
        ring.position.set(L.altX + (i - 1) * 0.10 * S, L.altY, L.engineZ);
        animGroup.add(ring);
    }
    coilRingGeo.dispose();

    const coilGlowStrip = makeMesh('gen_coil_glow_slit', makeRoundedBox(0.24 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
    coilGlowStrip.position.set(L.altX, L.altY + 0.02 * S, L.engineZ - L.rAlt - 0.006 * S);
    animGroup.add(coilGlowStrip);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.engineX, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(flywheelTeeth, L.rFlywheel, L.rFlywheel * 0.80, 0.46), 0.085 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gen_flywheel_cog', cogGeo, matFlywheel)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.065 * S], [0.065 * S, 0.085 * S], [0, 0.085 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gen_flywheel_hub', hubGeo, matCage));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rFlywheel * 1.48, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 2; i++) {
        const sp = makeMesh(`gen_flywheel_spoke_${i + 1}`, spokeGeo, matFlywheel);
        sp.rotation.z = i * Math.PI * 0.5;
        sp.position.set(0, 0, 0.038 * S);
        gearPivot.add(sp);
    }
    spokeGeo.dispose();

    const guardArcGeo = new THREE.TorusGeometry(L.rFlywheel + 0.045 * S, 0.020 * S, 8, 16, Math.PI * 1.05);
    const flywheelGuard = makeMesh('gen_flywheel_guard', guardArcGeo, matRust);
    flywheelGuard.position.set(L.engineX, L.axleY, L.gearZ - 0.01 * S);
    flywheelGuard.rotation.z = -0.05;
    animGroup.add(flywheelGuard);
    guardArcGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`gen_guard_bracket_${sx > 0 ? 'l' : 'r'}`,
            [L.engineX + sx * (L.rFlywheel + 0.04 * S), L.axleY, L.gearZ - 0.01 * S],
            [L.engineX + sx * 0.28 * S, L.axleY, L.engineZ + L.engineD * 0.44],
            0.016 * S, matCage, { embed: 0.018 * S, parent: animGroup });
    }

    const fanShroudGeo = makeLatheProfile([
        [L.rFan + 0.025 * S, 0], [L.rFan + 0.055 * S, 0],
        [L.rFan + 0.055 * S, 0.095 * S], [L.rFan + 0.025 * S, 0.095 * S],
        [L.rFan + 0.025 * S, 0]
    ], 18);
    const fanShroud = markNamedPart(makeMesh('gen_fan_shroud', fanShroudGeo, matCage));
    fanShroud.position.set(L.altX, L.altY + L.rAlt - 0.02 * S, L.engineZ);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.altX, L.fanY, L.engineZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.045 * S], [0.048 * S, -0.045 * S], [0.048 * S, 0.032 * S], [0, 0.042 * S]], 10);
    rotorPivot.add(makeMesh('gen_fan_hub', fanHubGeo, matCage));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rFan * 0.84, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const blade = makeMesh(`gen_fan_blade_${i + 1}`, bladeGeo, matFan);
        blade.position.set(Math.cos(ang) * (L.rFan * 0.48), 0, Math.sin(ang) * (L.rFan * 0.48));
        blade.rotation.set(0.28, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const ctrlBoxGeo = makeRecessedPanel(0.36 * S, 0.34 * S, 0.14 * S, 0.032 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' });
    const ctrlBox = markNamedPart(makeMesh('gen_control_box', bakeConvexEdgeHighlight(ctrlBoxGeo), matCage));
    ctrlBox.position.set(L.altX, L.deckTopY + 0.25 * S, L.engineZ + L.rAlt + 0.07 * S);
    animGroup.add(ctrlBox);
    ctrlBoxGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.032 * S],
        [L.rGauge * 0.96, 0.042 * S], [0, 0.042 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('gen_gauge_bezel', gaugeBezelGeo, matFlywheel);
    gaugeBezel.position.set(L.altX - 0.065 * S, L.deckTopY + 0.28 * S, L.engineZ + L.rAlt + 0.115 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gen_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('gen_pressure_gauge', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const swGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.048 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 2; i++) {
        const sw = makeMesh(`gen_breaker_switch_${i + 1}`, swGeo, i === 0 ? matCableRed : matFlywheel);
        sw.position.set(L.altX + 0.085 * S, L.deckTopY + 0.31 * S - i * 0.095 * S, L.engineZ + L.rAlt + 0.12 * S);
        sw.rotation.x = i === 0 ? -0.25 : 0.25;
        animGroup.add(sw);
    }
    swGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const beaconBase = makeMesh('gen_beacon_base', beaconBaseGeo, matCage);
    beaconBase.position.set(L.altX + 0.09 * S, L.deckTopY + 0.41 * S, L.engineZ + L.rAlt + 0.07 * S);
    const beaconDome = makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.altX + 0.09 * S, L.deckTopY + 0.47 * S, L.engineZ + L.rAlt + 0.07 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    const exhaustPipeGeo = makeTaperedTube([
        [L.engineX - 0.24 * S, L.deckTopY + 0.56 * S, L.engineZ - 0.18 * S],
        [L.engineX - 0.36 * S, L.deckTopY + 0.64 * S, L.engineZ - 0.28 * S],
        [L.engineX - 0.36 * S, L.deckTopY + 0.88 * S, L.engineZ - 0.28 * S]
    ], [0.048 * S, 0.044 * S, 0.042 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh('gen_exhaust_manifold', exhaustPipeGeo, matRust)));
    exhaustPipeGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.088 * S, 0.04 * S],
        [0.088 * S, 0.26 * S], [0.072 * S, 0.30 * S],
        [0.042 * S, 0.30 * S], [0.042 * S, 0.40 * S], [0, 0.40 * S]
    ], 14);
    const muffler = markNamedPart(makeMesh('gen_muffler_stack', bakeConvexEdgeHighlight(mufflerGeo), matRust));
    muffler.position.set(L.engineX - 0.36 * S, L.deckTopY + 0.78 * S, L.engineZ - 0.28 * S);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    const capGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.4);
    const rainCap = makeMesh('gen_exhaust_rain_cap', capGeo, matCage);
    rainCap.position.set(L.engineX - 0.35 * S, L.deckTopY + 1.19 * S, L.engineZ - 0.28 * S);
    rainCap.rotation.z = -0.32;
    animGroup.add(rainCap);
    capGeo.dispose();

    const batteryBox = markNamedPart(makeMesh('gen_salvage_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matRubber));
    batteryBox.position.set(L.altX - 0.04 * S, L.deckTopY + 0.11 * S, -L.skidD * 0.34);
    animGroup.add(batteryBox);

    const posCableGeo = makeTaperedTube([
        [L.altX - 0.11 * S, L.deckTopY + 0.23 * S, -L.skidD * 0.34],
        [L.altX - 0.18 * S, L.deckTopY + 0.34 * S, -L.skidD * 0.22],
        [L.engineX + 0.22 * S, L.deckTopY + 0.36 * S, L.engineZ - 0.16 * S]
    ], 0.016 * S, 10, 8);
    const negCableGeo = makeTaperedTube([
        [L.altX + 0.04 * S, L.deckTopY + 0.23 * S, -L.skidD * 0.34],
        [L.altX + 0.06 * S, L.deckTopY + 0.32 * S, -L.skidD * 0.20],
        [L.altX, L.altY - 0.06 * S, L.engineZ - 0.14 * S]
    ], 0.016 * S, 10, 8);
    animGroup.add(makeMesh('gen_jumper_cable_pos', posCableGeo, matCableRed), makeMesh('gen_jumper_cable_neg', negCableGeo, matRubber));
    posCableGeo.dispose();
    negCableGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.036 * S],
        [0.082 * S, 0.036 * S], [0.082 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`gen_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCage);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.55 * S, L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasAuxFuelDrum) {
        const drumGeo = makeLatheProfile([
            [0, -0.22 * S], [L.rDrum * 0.92, -0.22 * S], [L.rDrum, -0.19 * S],
            [L.rDrum, -0.07 * S], [L.rDrum * 1.06, -0.055 * S], [L.rDrum, -0.04 * S],
            [L.rDrum, 0.04 * S], [L.rDrum * 1.06, 0.055 * S], [L.rDrum, 0.07 * S],
            [L.rDrum, 0.19 * S], [L.rDrum * 0.92, 0.22 * S], [0, 0.22 * S]
        ], 16);
        const drum = markNamedPart(makeMesh('gen_aux_fuel_drum', bakeConvexEdgeHighlight(drumGeo), matDrum));
        drum.rotation.x = Math.PI * 0.5;
        drum.position.set(L.drumX, L.drumY, L.drumZ);
        animGroup.add(drum);
        drumGeo.dispose();

        const capFiller = makeMesh('gen_fuel_cap', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.035 * S], [0, 0.035 * S]], 10), matFlywheel);
        capFiller.position.set(L.drumX, L.drumY + L.rDrum - 0.005 * S, L.drumZ + 0.08 * S);
        animGroup.add(capFiller);

        const strapGeo = new THREE.TorusGeometry(L.rDrum + 0.010 * S, 0.012 * S, 6, 16);
        for (const sz of [-0.11 * S, 0.11 * S]) {
            const strap = makeMesh(`gen_fuel_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matCage);
            strap.position.set(L.drumX, L.drumY, L.drumZ + sz);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        for (const sz of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(`gen_fuel_cradle_${sz > 0 ? 'f' : 'b'}`,
                [L.drumX + 0.04 * S, L.drumY - L.rDrum + 0.01 * S, L.drumZ + sz],
                [L.engineX - L.engineW * 0.44, L.deckTopY + 0.34 * S, L.drumZ + sz],
                0.020 * S, matCage, { embed: 0.02 * S, parent: animGroup });
        }

        const fuelHoseGeo = makeTaperedTube([
            [L.drumX + 0.06 * S, L.drumY - 0.08 * S, L.drumZ + 0.14 * S],
            [L.drumX + 0.14 * S, L.drumY - 0.02 * S, L.drumZ + 0.18 * S],
            [L.engineX - L.engineW * 0.42, L.deckTopY + 0.48 * S, L.engineZ + 0.08 * S]
        ], 0.018 * S, 10, 8);
        animGroup.add(makeMesh('gen_fuel_feed_hose', fuelHoseGeo, matRubber));
        fuelHoseGeo.dispose();
    }

    if (hasRollCage) {
        const cx = L.skidW * 0.45;
        const cz = L.skidD * 0.43;
        const rTube = 0.022 * S;
        const posts = [
            [-cx, cz], [cx, cz], [-cx, -cz], [cx, -cz]
        ];
        for (let i = 0; i < posts.length; i++) {
            const [px, pz] = posts[i];
            makeStrutBetween(`gen_cage_post_${i + 1}`,
                [px, L.deckTopY - 0.01 * S, pz],
                [px, L.cageTopY, pz],
                rTube, matCage, { embed: 0.018 * S, parent: animGroup });
        }
        makeStrutBetween('gen_cage_top_f', [-cx, L.cageTopY, cz], [cx, L.cageTopY, cz], rTube, matCage, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('gen_cage_top_b', [-cx, L.cageTopY, -cz], [cx, L.cageTopY, -cz], rTube, matCage, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('gen_cage_top_l', [cx, L.cageTopY, -cz], [cx, L.cageTopY, cz], rTube, matCage, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('gen_cage_top_r', [-cx, L.cageTopY, -cz], [-cx, L.cageTopY, cz], rTube, matCage, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('gen_cage_cross_top', [0.06 * S, L.cageTopY, -cz], [0.06 * S, L.cageTopY, cz], rTube * 0.92, matCage, { embed: 0.018 * S, parent: animGroup });

        const hookGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 14);
        const liftHook = markNamedPart(makeMesh('gen_lift_eye_hook', hookGeo, matFlywheel));
        liftHook.position.set(0.06 * S, L.cageTopY + 0.048 * S, 0);
        animGroup.add(liftHook);
        hookGeo.dispose();
    }

    addSocket('port_a', animGroup, [-0.71 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.71 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_generator_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}