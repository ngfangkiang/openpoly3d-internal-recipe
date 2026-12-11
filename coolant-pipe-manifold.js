// Asset: coolant_pipe_manifold | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'coolant_pipe_manifold',
    name: 'Coolant Pipe Manifold',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'coolant_flow'],
    sceneTags: ['coolant', 'pipe', 'manifold', 'valve', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cryo_industrial', options: ['cryo_industrial', 'hazard_foundry', 'cleanroom_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasBypassLoop: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cryo Industrial 3-Branch', values: { colorway: 'cryo_industrial', accentColor: '', branchCount: 3, hasBypassLoop: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Branch Inline', values: { colorway: 'hazard_foundry', accentColor: '', branchCount: 2, hasBypassLoop: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Branch Cleanroom', values: { colorway: 'cleanroom_mint', accentColor: '', branchCount: 4, hasBypassLoop: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Coolant Flow', values: { colorway: 'cryo_industrial', accentColor: '#00E5FF', branchCount: 3, hasBypassLoop: true, hasValveWheel: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Foundry 4-Branch Direct', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', branchCount: 4, hasBypassLoop: false, hasValveWheel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_coolant_chiller', 'pressurized_steam_boiler', 'hydraulic_pump_skid', 'factory_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cryo_industrial', 'hazard_foundry', 'cleanroom_mint'], 'cryo_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchCount = clampInt(options.branchCount, 2, 4, 3);
    const hasBypassLoop = options.hasBypassLoop !== undefined ? Boolean(options.hasBypassLoop) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, branchCount, hasBypassLoop, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cryo_industrial: { body: '#3B5872', cast: '#323842', brass: '#D4A24C', wheel: '#C93B4B', base: '#262B33', coolant: '#00E5FF', glass: '#B5EEFF' },
        hazard_foundry: { body: '#4A525E', cast: '#2C313A', brass: '#D4A24C', wheel: '#E89B2D', base: '#22262E', coolant: '#FF9E2C', glass: '#FFE3B8' },
        cleanroom_mint: { body: '#387064', cast: '#333C42', brass: '#C8D4DE', wheel: '#2F6FD6', base: '#272D32', coolant: '#3BF2A2', glass: '#C7FFF0' }
    };
    const pal = PALETTES[colorway] || PALETTES.cryo_industrial;
    const coolantHex = resolveHex(accentColor, pal.coolant);

    const headerHalfW = (0.48 + branchCount * 0.12) * S;
    const L = strictLayout({
        S,
        branchCount,
        headerHalfW,
        baseW: headerHalfW * 2 + 0.32 * S,
        baseH: 0.14 * S,
        baseD: 0.88 * S,
        headerY: 0.56 * S,
        rHeader: 0.175 * S,
        rFlange: 0.24 * S,
        rPort: 0.125 * S,
        portX: headerHalfW + 0.20 * S,
        rRiser: 0.068 * S,
        riserH: 0.34 * S,
        riserSpacing: 0.26 * S,
        rWheel: 0.18 * S,
        rPurge: 0.125 * S,
        rGauge: 0.092 * S,
        ctrlX: headerHalfW * 0.72,
        ctrlZ: 0.25 * S,
        gaugeX: -headerHalfW * 0.68,
        gaugeY: 0.82 * S,
        gaugeZ: 0.19 * S
    });

    const matBase = makeMat('mat_manifold_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_manifold_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCast = makeMat('mat_manifold_cast', 'secondary_trim', {
        color: pal.cast, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.76,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_manifold_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWheelZ = makeMat('mat_manifold_wheel_z', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matWheelY = makeMat('mat_manifold_wheel_y', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_manifold_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, transparentLayer: 'outer'
    });
    const matCoolant = makeMat('mat_manifold_coolant', 'emissive_core', {
        color: coolantHex, roughness: 0.12, metalness: 0.08,
        emissive: coolantHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coolantHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coolantHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cryo_industrial;
        const cHex = rHex(applied.accentColor, p.coolant);
        if (matByName.mat_manifold_base) matByName.mat_manifold_base.color.set(p.base);
        if (matByName.mat_manifold_body) matByName.mat_manifold_body.color.set(p.body);
        if (matByName.mat_manifold_cast) matByName.mat_manifold_cast.color.set(p.cast);
        if (matByName.mat_manifold_brass) matByName.mat_manifold_brass.color.set(p.brass);
        if (matByName.mat_manifold_wheel_z) matByName.mat_manifold_wheel_z.color.set(p.wheel);
        if (matByName.mat_manifold_wheel_y) matByName.mat_manifold_wheel_y.color.set(p.wheel);
        if (matByName.mat_manifold_glass) matByName.mat_manifold_glass.color.set(p.glass);
        if (matByName.mat_manifold_coolant) {
            matByName.mat_manifold_coolant.color.set(cHex);
            setDayEmissive(matByName.mat_manifold_coolant, cHex, 0.35);
            setNightEmissive(matByName.mat_manifold_coolant, cHex, 1.45);
        }
    });

    // ---- 1. Plinth, Anchor Bolts & Cast-Iron Pipe Saddles ----
    const plinth = markNamedPart(makeMesh('manifold_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, 2.45)), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const anchorPadGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5);
    const anchorBoltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.032 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ax = sx * (L.baseW * 0.43);
            const az = sz * (L.baseD * 0.39);
            const pad = makeMesh(`manifold_anchor_pad_${tag}`, anchorPadGeo, matCast);
            pad.position.set(ax, L.baseH + 0.008 * S, az);
            const bolt = makeMesh(`manifold_anchor_bolt_${tag}`, anchorBoltGeo, matBrass);
            bolt.position.set(ax, L.baseH + 0.028 * S, az);
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    anchorBoltGeo.dispose();

    const saddleX = L.headerHalfW * 0.64;
    const saddleH = L.headerY - L.baseH - L.rHeader * 0.68;
    const saddleColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, saddleH + 0.04 * S, 0.34 * S, 0.018 * S, 2, 2.4, 0.84));
    const saddleFootGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.42 * S, 0.010 * S, 1, 2.5);
    const strapGeo = new THREE.TorusGeometry(L.rHeader + 0.012 * S, 0.016 * S, 8, lodSeg(18, 12));
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const px = sx * saddleX;
        const foot = makeMesh(`manifold_saddle_foot_${side}`, saddleFootGeo, matCast);
        foot.position.set(px, L.baseH + 0.012 * S, 0);
        const col = markNamedPart(makeMesh(`manifold_saddle_cradle_${side}`, saddleColGeo, matCast));
        col.position.set(px, L.baseH + saddleH * 0.5 + 0.01 * S, 0);
        const strap = makeMesh(`manifold_clamp_strap_${side}`, strapGeo, matBrass);
        strap.position.set(px, L.headerY, 0);
        animGroup.add(foot, col, strap);
    }
    saddleColGeo.dispose();
    saddleFootGeo.dispose();
    strapGeo.dispose();

    // ---- 2. Main Horizontal Manifold Header & Bolted Port Flanges ----
    const segLathe = lodSeg(20, 14);
    const barrelGeo = makeLatheProfile([
        [0, -L.headerHalfW],
        [L.rHeader * 0.94, -L.headerHalfW],
        [L.rHeader, -L.headerHalfW + 0.04 * S],
        [L.rHeader * 1.04, -L.headerHalfW + 0.09 * S],
        [L.rHeader, -L.headerHalfW + 0.13 * S],
        [L.rHeader, L.headerHalfW - 0.13 * S],
        [L.rHeader * 1.04, L.headerHalfW - 0.09 * S],
        [L.rHeader, L.headerHalfW - 0.04 * S],
        [L.rHeader * 0.94, L.headerHalfW],
        [0, L.headerHalfW]
    ], segLathe);
    barrelGeo.rotateZ(-Math.PI * 0.5);
    const headerBarrel = markNamedPart(makeMesh('manifold_header_barrel', bakeConvexEdgeHighlight(barrelGeo), matBody));
    headerBarrel.position.set(0, L.headerY, 0);
    animGroup.add(headerBarrel);
    barrelGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rFlange, -0.02 * S],
        [L.rFlange, 0.045 * S],
        [L.rPort * 1.12, 0.055 * S],
        [L.rPort, 0.075 * S],
        [L.rPort, 0.19 * S],
        [L.rPort * 1.14, 0.19 * S],
        [L.rPort * 1.14, 0.215 * S],
        [0, 0.215 * S]
    ], segLathe);
    const fBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.08 * S, 6);
    fBoltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'b' : 'a';
        const flange = markNamedPart(makeMesh(`manifold_port_flange_${side}`, flangeGeo, matCast));
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.headerHalfW - 0.01 * S), L.headerY, 0);
        animGroup.add(flange);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const fb = makeMesh(`manifold_flange_bolt_${side}_${b + 1}`, fBoltGeo, matBrass);
            fb.position.set(
                sx * (L.headerHalfW + 0.015 * S),
                L.headerY + Math.cos(ang) * (L.rFlange - 0.036 * S),
                Math.sin(ang) * (L.rFlange - 0.036 * S)
            );
            animGroup.add(fb);
        }
    }
    flangeGeo.dispose();
    fBoltGeo.dispose();

    // ---- 3. Dynamic Coolant Branch Risers with Borosilicate Sight Glasses ----
    const riserBaseGeo = makeLatheProfile([
        [0, 0], [L.rRiser * 1.38, 0], [L.rRiser * 1.38, 0.035 * S],
        [L.rRiser * 1.12, 0.045 * S], [L.rRiser * 1.12, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    const sightGlassGeo = new THREE.CylinderGeometry(L.rRiser * 0.96, L.rRiser * 0.96, L.riserH * 0.56, lodSeg(16, 10));
    const coolantCoreGeo = new THREE.CylinderGeometry(L.rRiser * 0.72, L.rRiser * 0.72, L.riserH * 0.58, lodSeg(14, 10));
    const riserCapGeo = makeLatheProfile([
        [0, 0], [L.rRiser * 1.24, 0], [L.rRiser * 1.24, 0.038 * S],
        [L.rRiser * 0.78, 0.052 * S], [L.rRiser * 0.34, 0.085 * S],
        [L.rRiser * 0.34, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    const cageRingGeo = new THREE.TorusGeometry(L.rRiser * 1.04, 0.008 * S, 6, lodSeg(14, 10));
    cageRingGeo.rotateX(Math.PI * 0.5);

    const riserStartY = L.headerY + L.rHeader - 0.025 * S;
    for (let i = 0; i < L.branchCount; i++) {
        const rx = (i - (L.branchCount - 1) * 0.5) * L.riserSpacing;
        const idx = i + 1;
        const rBase = markNamedPart(makeMesh(`manifold_riser_collar_${idx}`, riserBaseGeo, matCast));
        rBase.position.set(rx, riserStartY, 0);
        const core = makeMesh(`manifold_coolant_core_${idx}`, coolantCoreGeo, matCoolant, false);
        core.position.set(rx, riserStartY + 0.085 * S + L.riserH * 0.28, 0);
        const glass = makeMesh(`manifold_sight_glass_${idx}`, sightGlassGeo, matGlass, false);
        glass.position.set(rx, riserStartY + 0.085 * S + L.riserH * 0.28, 0);
        const ring = makeMesh(`manifold_sight_ring_${idx}`, cageRingGeo, matBrass);
        ring.position.set(rx, riserStartY + 0.085 * S + L.riserH * 0.28, 0);
        const cap = makeMesh(`manifold_riser_cap_${idx}`, riserCapGeo, matBrass);
        cap.position.set(rx, riserStartY + 0.075 * S + L.riserH * 0.56, 0);
        animGroup.add(rBase, core, glass, ring, cap);
    }
    riserBaseGeo.dispose();
    sightGlassGeo.dispose();
    coolantCoreGeo.dispose();
    riserCapGeo.dispose();
    cageRingGeo.dispose();

    // ---- 4. Primary Front Rotary Flow-Control Valve Wheel (rotor_pivot) ----
    const bonnetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S],
        [0.068 * S, 0.055 * S], [0.052 * S, 0.14 * S],
        [0.030 * S, 0.145 * S], [0.030 * S, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(14, 10));
    bonnetGeo.rotateX(Math.PI * 0.5);
    const frontBonnet = markNamedPart(makeMesh('manifold_front_bonnet', bonnetGeo, matCast));
    frontBonnet.position.set(0, L.headerY, L.rHeader - 0.02 * S);
    animGroup.add(frontBonnet);
    bonnetGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headerY, L.rHeader + 0.165 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 8, lodSeg(20, 14));
    rotorPivot.add(markNamedPart(makeMesh('manifold_main_valve_rim', wheelRimGeo, matWheelZ)));
    wheelRimGeo.dispose();
    const wheelSpokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const spA = makeMesh('manifold_main_valve_spoke_a', wheelSpokeGeo, matWheelZ);
    const spB = makeMesh('manifold_main_valve_spoke_b', wheelSpokeGeo, matWheelZ);
    spB.rotation.z = Math.PI * 0.5;
    rotorPivot.add(spA, spB);
    wheelSpokeGeo.dispose();
    const hubNutGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.05 * S, 6);
    hubNutGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('manifold_main_valve_nut', hubNutGeo, matBrass));
    hubNutGeo.dispose();

    // ---- 5. Optional Top Purge Handwheel (gear_pivot) ----
    if (hasValveWheel) {
        const purgeX = L.headerHalfW * 0.78;
        const purgeStemGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S],
            [0.038 * S, 0.045 * S], [0.024 * S, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(12, 8));
        const purgeStem = markNamedPart(makeMesh('manifold_purge_bonnet', purgeStemGeo, matBrass));
        purgeStem.position.set(purgeX, L.headerY + L.rHeader - 0.02 * S, -0.02 * S);
        animGroup.add(purgeStem);
        purgeStemGeo.dispose();

        const purgePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [purgeX, L.headerY + L.rHeader + 0.21 * S, -0.02 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pRimGeo = new THREE.TorusGeometry(L.rPurge, 0.018 * S, 8, lodSeg(16, 12));
        pRimGeo.rotateX(Math.PI * 0.5);
        purgePivot.add(markNamedPart(makeMesh('manifold_purge_wheel_rim', pRimGeo, matWheelY)));
        pRimGeo.dispose();
        const pSpokeGeo = makeRoundedBox(L.rPurge * 1.9, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const pSp1 = makeMesh('manifold_purge_spoke_a', pSpokeGeo, matWheelY);
        const pSp2 = makeMesh('manifold_purge_spoke_b', pSpokeGeo, matWheelY);
        pSp2.rotation.y = Math.PI * 0.5;
        purgePivot.add(pSp1, pSp2);
        pSpokeGeo.dispose();
        const pNutGeo = new THREE.CylinderGeometry(0.026 * S, 0.03 * S, 0.04 * S, 6);
        purgePivot.add(makeMesh('manifold_purge_nut', pNutGeo, matBrass));
        pNutGeo.dispose();
    }

    // ---- 6. Asymmetric Front-Left Pressure Gauge & Gooseneck Tap ----
    const gooseneckGeo = makeTaperedTube([
        [L.gaugeX, L.headerY + L.rHeader * 0.72, 0.02 * S],
        [L.gaugeX, L.headerY + L.rHeader + 0.07 * S, 0.14 * S],
        [L.gaugeX, L.gaugeY - L.rGauge * 0.85, L.gaugeZ - 0.02 * S]
    ], 0.018 * S, 10, 8);
    animGroup.add(makeMesh('manifold_gauge_stem', gooseneckGeo, matBrass));
    gooseneckGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rGauge * 0.92, -0.034 * S],
        [L.rGauge, -0.022 * S], [L.rGauge, 0.028 * S],
        [L.rGauge * 0.94, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(18, 12));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('manifold_pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_manifold_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, Math.PI * 1.9, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = coolantHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + h * 0.28, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: coolantHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coolantHex, nightEmissiveIntensity: 1.15
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('manifold_pressure_gauge_dial', gaugeCase, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 7. Asymmetric Front-Right Telemetry Control Box & Beacon ----
    const ctrlW = 0.24 * S;
    const ctrlH = 0.26 * S;
    const ctrlD = 0.16 * S;
    const ctrlY = L.baseH + 0.17 * S;
    const ctrlBox = markNamedPart(makeMesh('manifold_telemetry_box', bakeConvexEdgeHighlight(makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.024 * S, 0.018 * S, 0.008 * S, { face: '+z' })), matCast));
    ctrlBox.position.set(L.ctrlX, ctrlY, L.ctrlZ);
    animGroup.add(ctrlBox);

    makeStrutBetween('manifold_ctrl_post', [L.ctrlX, L.baseH, L.ctrlZ], [L.ctrlX, ctrlY - ctrlH * 0.42, L.ctrlZ], 0.028 * S, matCast, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('manifold_ctrl_conduit', [L.ctrlX, ctrlY + 0.02 * S, L.ctrlZ - ctrlD * 0.4], [L.ctrlX, L.headerY - 0.06 * S, 0.06 * S], 0.02 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

    const matScreen = makeCanvasDecal('mat_manifold_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = coolantHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = coolantHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('COOLANT', 28, 66, w - 56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('4.8 BAR', 28, 130, w - 56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 168, w * 0.68, 22);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TEMP -12C', 28, 226, w - 56);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: coolantHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coolantHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('manifold_telemetry_screen', ctrlBox, matScreen, [ctrlW * 0.72, ctrlH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const beaconBase = makeMesh('manifold_beacon_base', beaconBaseGeo, matCast);
    beaconBase.position.set(L.ctrlX + 0.05 * S, ctrlY + ctrlH * 0.5 - 0.004 * S, L.ctrlZ);
    const beaconDome = makeMesh('manifold_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matCoolant, false);
    beaconDome.position.set(L.ctrlX + 0.05 * S, ctrlY + ctrlH * 0.5 + 0.038 * S, L.ctrlZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // ---- 8. Back-3/4 Radiator Fins, Hazard Stencil & Optional Thermal Bypass Loop ----
    const finGeo = makeRoundedBox(L.headerHalfW * 0.96, 0.022 * S, 0.058 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`manifold_rear_fin_${f + 1}`, finGeo, matCast);
        fin.position.set(0, L.headerY - 0.08 * S + f * 0.052 * S, -L.rHeader - 0.014 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = makeMesh('manifold_rear_plate', makeRoundedBox(0.32 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5), matCast);
    rearPlate.position.set(0, L.baseH + 0.16 * S, -0.22 * S);
    animGroup.add(rearPlate);
    makeStrutBetween('manifold_rear_plate_leg_l', [-0.11 * S, L.baseH, -0.22 * S], [-0.11 * S, L.baseH + 0.12 * S, -0.22 * S], 0.018 * S, matCast, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('manifold_rear_plate_leg_r', [0.11 * S, L.baseH, -0.22 * S], [0.11 * S, L.baseH + 0.12 * S, -0.22 * S], 0.018 * S, matCast, { embed: 0.015 * S, parent: animGroup });

    const matStencil = makeCanvasDecal('mat_manifold_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E89B2D';
        for (let k = -2; k < 8; k++) {
            ctx2d.beginPath();
            ctx2d.moveTo(k * 44, 0);
            ctx2d.lineTo(k * 44 + 22, 0);
            ctx2d.lineTo(k * 44 - 10, 36);
            ctx2d.lineTo(k * 44 - 32, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CRYO-LINE', w * 0.5, 92, w - 24);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('manifold_rear_stencil', rearPlate, matStencil, [0.27 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasBypassLoop) {
        const bpX = L.headerHalfW * 0.74;
        const bpZ = -0.34 * S;
        const bpY = L.headerY - 0.04 * S;
        const bypassGeo = makeTaperedTube([
            [-bpX, L.headerY, -L.rHeader * 0.72],
            [-bpX, bpY, bpZ],
            [0, bpY - 0.04 * S, bpZ - 0.03 * S],
            [bpX, bpY, bpZ],
            [bpX, L.headerY, -L.rHeader * 0.72]
        ], 0.046 * S, lodSeg(22, 14), lodSeg(10, 8));
        const bypassPipe = markNamedPart(makeMesh('manifold_bypass_loop', bypassGeo, matBody));
        animGroup.add(bypassPipe);
        bypassGeo.dispose();

        const checkCollarGeo = makeLatheProfile([
            [0, -0.055 * S], [0.072 * S, -0.055 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
        ], lodSeg(12, 8));
        checkCollarGeo.rotateZ(-Math.PI * 0.5);
        const checkCollar = makeMesh('manifold_bypass_check_valve', checkCollarGeo, matBrass);
        checkCollar.position.set(0, bpY - 0.04 * S, bpZ - 0.03 * S);
        animGroup.add(checkCollar);
        checkCollarGeo.dispose();

        makeStrutBetween('manifold_bypass_support', [0, L.baseH, bpZ - 0.02 * S], [0, bpY - 0.04 * S, bpZ - 0.03 * S], 0.022 * S, matCast, { embed: 0.02 * S, parent: animGroup });
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.headerY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.headerY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    const bodyColGroup = makeGroup('col_body_bounds_tmp');
    addAutoCollider(plinth, { name: 'col_manifold_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headerBarrel, frontBonnet, ctrlBox], { name: 'col_manifold_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    void bodyColGroup;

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