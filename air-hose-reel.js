// Asset: air_hose_reel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (X-axis drum spindle)
// Blueprint: Heavy-duty bolted floor stand, concentric spring-return hose drum, 4-way roller guide arm & PSI regulator

export const meta = {
    id: 'air_hose_reel',
    name: 'Industrial Air Hose Reel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['air_hose_reel', 'pneumatic', 'workshop', 'garage', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'workshop_red', options: ['workshop_red', 'safety_yellow', 'cobalt_blue', 'olive_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reelRadius: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        hasGuideArm: { type: 'boolean', group: 'structure', default: true },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Workshop Red Auto-Reel', values: { colorway: 'workshop_red', accentColor: '', reelRadius: 0.30, hasGuideArm: true, hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Reel', values: { colorway: 'cobalt_blue', accentColor: '', reelRadius: 0.24, hasGuideArm: false, hasPressureGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Plant 300-PSI Reel', values: { colorway: 'safety_yellow', accentColor: '', reelRadius: 0.36, hasGuideArm: true, hasPressureGauge: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Pressurized Reel', values: { colorway: 'workshop_red', accentColor: '#00E5FF', reelRadius: 0.32, hasGuideArm: true, hasPressureGauge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Front Regulated Reel', values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', reelRadius: 0.28, hasGuideArm: false, hasPressureGauge: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['air_compressor_tank', 'pneumatic_impact_wrench', 'factory_workbench_vise', 'industrial_tool_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['workshop_red', 'safety_yellow', 'cobalt_blue', 'olive_tactical'], 'workshop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reelRadiusRaw = clamp(options.reelRadius, 0.24, 0.36, 0.30);
    const hasGuideArm = options.hasGuideArm !== undefined ? Boolean(options.hasGuideArm) : true;
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, reelRadius: reelRadiusRaw, hasGuideArm, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        workshop_red: { frame: '#C4343B', drum: '#323842', hose: '#E8A825', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#262A30', glow: '#3FB950' },
        safety_yellow: { frame: '#D99B26', drum: '#2B3038', hose: '#2F6FD6', brass: '#D4A24C', steel: '#C2CCD6', rubber: '#22262C', glow: '#FF9E2C' },
        cobalt_blue: { frame: '#295EA8', drum: '#343B46', hose: '#E05A2B', brass: '#CFA049', steel: '#BCC7D4', rubber: '#252930', glow: '#00E5FF' },
        olive_tactical: { frame: '#4C5C42', drum: '#2F3438', hose: '#D67C28', brass: '#C6994A', steel: '#AEB8C2', rubber: '#24272B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.workshop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrum = reelRadiusRaw * S;
    const footH = 0.024 * S;
    const baseH = 0.052 * S;
    const baseTopY = footH + baseH - 0.004 * S;
    const drumW = 0.28 * S;
    const drumHalfW = drumW * 0.5;
    const pedX = drumHalfW + 0.072 * S;
    const baseW = (pedX + 0.11 * S) * 2;
    const baseD = Math.max(0.46 * S, rDrum * 1.48);
    const axleY = baseTopY + rDrum + 0.095 * S;

    const L = strictLayout({
        S, rDrum, rCore: rDrum * 0.44, rHose: 0.022 * S, rAxle: 0.036 * S, rCanister: rDrum * 0.42, rGauge: 0.058 * S, rRoller: 0.017 * S,
        footH, baseH, baseTopY, baseW, baseD,
        drumW, drumHalfW, pedX, pedThick: 0.044 * S, pedDepth: 0.15 * S, axleY,
        guideZ: rDrum + 0.155 * S, guideY: axleY - rDrum * 0.22
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matFrame = makeMat('mat_reel_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matDrum = makeMat('mat_reel_drum', 'secondary_trim', {
        color: pal.drum, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x', microKind: 'panel_lines'
    });
    const matDrumStatic = makeMat('mat_reel_drum_static', 'secondary_trim', {
        color: pal.drum, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matHoseSpin = makeMat('mat_reel_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.66, metalness: 0.04, aoAxis: 'radial_x', microKind: 'rubber'
    });
    const matHoseStatic = makeMat('mat_reel_hose_static', 'cloth_accent', {
        color: pal.hose, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_reel_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteelSpin = makeMat('mat_reel_steel_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_reel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_reel_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.workshop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reel_frame) matByName.mat_reel_frame.color.set(p.frame);
        if (matByName.mat_reel_drum) matByName.mat_reel_drum.color.set(p.drum);
        if (matByName.mat_reel_drum_static) matByName.mat_reel_drum_static.color.set(p.drum);
        if (matByName.mat_reel_hose) matByName.mat_reel_hose.color.set(p.hose);
        if (matByName.mat_reel_hose_static) matByName.mat_reel_hose_static.color.set(p.hose);
        if (matByName.mat_reel_brass) matByName.mat_reel_brass.color.set(p.brass);
        if (matByName.mat_reel_steel) matByName.mat_reel_steel.color.set(p.steel);
        if (matByName.mat_reel_steel_spin) matByName.mat_reel_steel_spin.color.set(p.steel);
        if (matByName.mat_reel_beacon) {
            matByName.mat_reel_beacon.color.set(g);
            setDayEmissive(matByName.mat_reel_beacon, g, 0.30);
            setNightEmissive(matByName.mat_reel_beacon, g, 1.55);
        }
    });

    // ---- 1. Heavy-Duty Base Plinth, Rubber Anti-Vibration Feet & Anchor Bolts ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.45], [0.040 * S, L.footH], [0, L.footH]
    ], 12);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.baseW * 0.41);
            const fz = sz * (L.baseD * 0.38);
            const foot = makeMesh(`reel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
            const bolt = makeMesh(`reel_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(fx, L.baseTopY - 0.002 * S, fz);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const basePlate = markNamedPart(makeMesh(
        'reel_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, smooth)),
        matFrame
    ));
    basePlate.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
    animGroup.add(basePlate);

    const specDecalMat = makeCanvasDecal('mat_reel_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(14, 14, w - 28, 34);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAX 300 PSI AIR', w * 0.5, 32, w - 40);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('AUTO-RETRACT REEL', w * 0.5, 78, w - 40);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = '16px monospace';
        ctx2d.fillText('3/8 IN RUBBER HOSE', w * 0.5, 106, w - 40);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('reel_front_spec_plate', basePlate, specDecalMat, [0.22 * S, 0.044 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Upright A-Frame Pedestals, Gussets, Bearing Blocks & Rear Cross-Brace ----
    const pedH = L.axleY - L.baseTopY + 0.055 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedThick, pedH, L.pedDepth, 0.012 * S, 2, smooth, 0.74));
    const gussetGeo = makeRoundedBox(L.pedThick * 0.62, pedH * 0.48, 0.068 * S, 0.008 * S, 1, 2.5, 0.55);
    const bearingGeo = makeLatheProfile([
        [0, -0.036 * S], [0.068 * S, -0.036 * S], [0.074 * S, -0.022 * S],
        [0.074 * S, 0.022 * S], [0.068 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    bearingGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ped = markNamedPart(makeMesh(`reel_pedestal_${tag}`, pedGeo, matFrame));
        ped.position.set(sgn * L.pedX, L.baseTopY + pedH * 0.5 - 0.010 * S, 0);
        animGroup.add(ped);

        for (const gz of [-1, 1]) {
            const gus = makeMesh(`reel_gusset_${tag}_${gz > 0 ? 'f' : 'b'}`, gussetGeo, matDrumStatic);
            gus.position.set(sgn * L.pedX, L.baseTopY + pedH * 0.22, gz * (L.pedDepth * 0.48));
            animGroup.add(gus);
        }

        const bearing = markNamedPart(makeMesh(`reel_bearing_block_${tag}`, bearingGeo, matDrumStatic));
        bearing.position.set(sgn * L.pedX, L.axleY, 0);
        animGroup.add(bearing);
    }
    pedGeo.dispose();
    gussetGeo.dispose();
    bearingGeo.dispose();

    const rearBraceZ = -(L.rDrum + 0.058 * S);
    const rearBraceY = L.baseTopY + 0.14 * S;
    const rearBrace = markNamedPart(makeMesh(
        'reel_rear_crossbrace',
        makeRoundedBox(L.pedX * 2 + 0.02 * S, 0.058 * S, 0.044 * S, 0.009 * S, 1, smooth),
        matDrumStatic
    ));
    rearBrace.position.set(0, rearBraceY, rearBraceZ);
    animGroup.add(rearBrace);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `reel_rear_strut_${tag}`,
            [sgn * L.pedX, L.axleY - 0.05 * S, -0.02 * S],
            [sgn * L.pedX, rearBraceY, rearBraceZ],
            [0.016 * S, 0.016 * S],
            matFrame,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `reel_rear_foot_strut_${tag}`,
            [sgn * L.pedX, L.baseTopY, rearBraceZ + 0.02 * S],
            [sgn * L.pedX, rearBraceY, rearBraceZ],
            [0.016 * S, 0.016 * S],
            matFrame,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 3. Concentric Rotating Hose Drum (rotor_pivot around X, radial_x AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'hose_reel_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleHalfLen = L.pedX + 0.055 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfLen], [L.rAxle, -axleHalfLen], [L.rAxle, axleHalfLen], [0, axleHalfLen]
    ], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('reel_spindle_axle', axleGeo, matSteelSpin)));
    axleGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, -L.drumHalfW], [L.rCore, -L.drumHalfW], [L.rCore, L.drumHalfW], [0, L.drumHalfW]
    ], 18);
    coreGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('reel_drum_core', coreGeo, matDrum));
    coreGeo.dispose();

    const flangeThick = 0.024 * S;
    const flangeProfile = [
        [0, -flangeThick * 0.5],
        [L.rDrum * 0.94, -flangeThick * 0.5],
        [L.rDrum, -flangeThick * 0.72],
        [L.rDrum, flangeThick * 0.72],
        [L.rDrum * 0.94, flangeThick * 0.5],
        [L.rCore * 1.15, flangeThick * 0.5],
        [L.rCore * 1.05, flangeThick * 0.90],
        [0, flangeThick * 0.90]
    ];
    const flangeGeoL = makeLatheProfile(flangeProfile, 24);
    flangeGeoL.rotateZ(-Math.PI * 0.5);
    const flangeL = markNamedPart(makeMesh('reel_drum_flange_l', flangeGeoL, matDrum));
    flangeL.position.set(L.drumHalfW + flangeThick * 0.45, 0, 0);
    rotorPivot.add(flangeL);
    flangeGeoL.dispose();

    const flangeGeoR = makeLatheProfile(flangeProfile, 24);
    flangeGeoR.rotateZ(Math.PI * 0.5);
    const flangeR = markNamedPart(makeMesh('reel_drum_flange_r', flangeGeoR, matDrum));
    flangeR.position.set(-(L.drumHalfW + flangeThick * 0.45), 0, 0);
    rotorPivot.add(flangeR);
    flangeGeoR.dispose();

    const spokeLen = L.rDrum * 0.72;
    const spokeGeo = makeRoundedBox(0.016 * S, spokeLen, 0.032 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.drumHalfW + flangeThick * 0.95);
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const spoke = makeMesh(`reel_flange_rib_${tag}_${k + 1}`, spokeGeo, matSteelSpin);
            spoke.position.set(sx, Math.cos(ang) * (L.rDrum * 0.52), Math.sin(ang) * (L.rDrum * 0.52));
            spoke.rotation.x = ang;
            rotorPivot.add(spoke);
        }
    }
    spokeGeo.dispose();

    // Helical Wound Pneumatic Hose (2 Concentric Layers)
    const turnsPerLayer = Math.max(4, Math.round((L.drumW - 0.032 * S) / (L.rHose * 2.15)));
    const buildHelixLayer = (layerIdx, layerRadius, totalTurns) => {
        const pts = [];
        const steps = totalTurns * 14;
        const xSpan = L.drumW - L.rHose * 2.2;
        const xStart = -xSpan * 0.5;
        const dir = layerIdx % 2 === 0 ? 1 : -1;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * totalTurns * Math.PI * 2;
            const px = dir > 0 ? (xStart + t * xSpan) : (xStart + (1 - t) * xSpan);
            const py = Math.cos(ang) * layerRadius;
            const pz = Math.sin(ang) * layerRadius;
            pts.push([px, py, pz]);
        }
        const geo = makeTaperedTube(pts, L.rHose, steps, 8, { profile: 'round', capEnds: true });
        rotorPivot.add(markNamedPart(makeMesh(`reel_hose_layer_${layerIdx + 1}`, geo, matHoseSpin)));
        geo.dispose();
    };
    const rLayer1 = L.rCore + L.rHose * 0.92;
    const rLayer2 = Math.min(L.rDrum - L.rHose * 1.45, rLayer1 + L.rHose * 1.82);
    buildHelixLayer(0, rLayer1, turnsPerLayer);
    if (rLayer2 > rLayer1 + L.rHose * 1.2) {
        buildHelixLayer(1, rLayer2, Math.max(4, turnsPerLayer - 1));
    }

    // Concentric Ratchet Gear & Spring-Return Tension Canister (Right -X Side)
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rCanister * 0.96, L.rCanister * 0.80, 0.44),
        0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchet = markNamedPart(makeMesh('reel_ratchet_gear', ratchetGeo, matSteelSpin));
    ratchet.position.set(-(L.drumHalfW + flangeThick * 1.45), 0, 0);
    rotorPivot.add(ratchet);
    ratchetGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.78, 0], [L.rCanister * 0.84, 0.015 * S],
        [L.rCanister * 0.84, 0.056 * S], [L.rCanister * 0.72, 0.072 * S], [0, 0.072 * S]
    ], 18);
    canisterGeo.rotateZ(Math.PI * 0.5);
    const canister = markNamedPart(makeMesh('reel_spring_canister', canisterGeo, matFrame));
    canister.position.set(-(L.pedX + 0.024 * S), L.axleY, 0);
    animGroup.add(canister);
    canisterGeo.dispose();

    const pawlPivot = makeMesh('reel_ratchet_pawl', makeRoundedBox(0.026 * S, 0.072 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    pawlPivot.position.set(-(L.drumHalfW + flangeThick * 1.45), L.axleY - L.rCanister * 0.98, 0.042 * S);
    pawlPivot.rotation.x = 0.38;
    animGroup.add(pawlPivot);

    // Brass Swivel Inlet Union on Left (+X) Side
    const swivelGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.028 * S], [0.028 * S, 0.032 * S],
        [0.028 * S, 0.072 * S], [0.036 * S, 0.076 * S], [0.036 * S, 0.098 * S], [0, 0.098 * S]
    ], 12);
    swivelGeo.rotateZ(-Math.PI * 0.5);
    const swivel = markNamedPart(makeMesh('reel_brass_swivel_inlet', swivelGeo, matBrass));
    swivel.position.set(L.pedX + 0.026 * S, L.axleY, 0);
    animGroup.add(swivel);
    swivelGeo.dispose();

    // ---- 4. Optional Forward 4-Way Roller Guide Arm & Extended Leader Hose ----
    let outletPos = [0, L.axleY - rLayer2 * 0.75, rLayer2 + 0.05 * S];
    if (hasGuideArm) {
        const armHalfW = L.pedX - 0.008 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `reel_guide_arm_${tag}`,
                [sgn * L.pedX, L.axleY - 0.025 * S, 0.02 * S],
                [sgn * armHalfW, L.guideY, L.guideZ],
                [0.020 * S, 0.017 * S],
                matFrame,
                { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `reel_guide_lower_brace_${tag}`,
                [sgn * L.pedX, L.baseTopY + 0.08 * S, 0.04 * S],
                [sgn * armHalfW, L.guideY - 0.025 * S, L.guideZ - 0.02 * S],
                [0.015 * S, 0.014 * S],
                matDrumStatic,
                { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const bridgeBar = markNamedPart(makeMesh(
            'reel_guide_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(armHalfW * 2 + 0.04 * S, 0.074 * S, 0.046 * S, 0.010 * S, 2, smooth)),
            matFrame
        ));
        bridgeBar.position.set(0, L.guideY, L.guideZ);
        animGroup.add(bridgeBar);

        const rollerW = 0.095 * S;
        const rollerGeo = makeLatheProfile([
            [0, -rollerW * 0.5], [L.rRoller, -rollerW * 0.5], [L.rRoller, rollerW * 0.5], [0, rollerW * 0.5]
        ], 12);
        const hRollerGeo = rollerGeo.clone();
        hRollerGeo.rotateZ(-Math.PI * 0.5);
        for (const sy of [-1, 1]) {
            const rMesh = makeMesh(`reel_fairlead_roller_h_${sy > 0 ? 't' : 'b'}`, hRollerGeo, matSteel);
            rMesh.position.set(0, L.guideY + sy * 0.032 * S, L.guideZ + 0.026 * S);
            animGroup.add(rMesh);
        }
        for (const sx of [-1, 1]) {
            const rMesh = makeMesh(`reel_fairlead_roller_v_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matSteel);
            rMesh.position.set(sx * 0.036 * S, L.guideY, L.guideZ + 0.026 * S);
            animGroup.add(rMesh);
        }
        rollerGeo.dispose();
        hRollerGeo.dispose();

        // Leader Hose Exiting Through Rollers + Rubber Bumper Stop + Brass Quick Coupler
        const leaderPts = [
            [0, L.axleY - rLayer2 * 0.72, rLayer2 * 0.68],
            [0, L.guideY + 0.006 * S, L.guideZ - 0.03 * S],
            [0, L.guideY, L.guideZ + 0.055 * S],
            [0, L.guideY - 0.018 * S, L.guideZ + 0.145 * S],
            [0, L.guideY - 0.042 * S, L.guideZ + 0.215 * S]
        ];
        const leaderGeo = makeTaperedTube(leaderPts, L.rHose * 0.98, 22, 10, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('reel_leader_hose', leaderGeo, matHoseStatic)));
        leaderGeo.dispose();

        const bumperGeo = makeLatheProfile([
            [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.044 * S, 0], [0.036 * S, 0.026 * S], [0, 0.026 * S]
        ], 14);
        bumperGeo.rotateX(Math.PI * 0.5);
        const bumper = markNamedPart(makeMesh('reel_hose_bumper_stop', bumperGeo, matRubber));
        bumper.position.set(0, L.guideY - 0.008 * S, L.guideZ + 0.095 * S);
        animGroup.add(bumper);
        bumperGeo.dispose();

        const couplerGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.016 * S], [0.026 * S, 0.044 * S],
            [0.018 * S, 0.048 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
        ], 12);
        couplerGeo.rotateX(Math.PI * 0.5);
        const coupler = markNamedPart(makeMesh('reel_brass_quick_coupler', couplerGeo, matBrass));
        coupler.position.set(0, L.guideY - 0.040 * S, L.guideZ + 0.205 * S);
        coupler.rotation.x = 0.28;
        animGroup.add(coupler);
        couplerGeo.dispose();

        outletPos = [0, L.guideY - 0.058 * S, L.guideZ + 0.275 * S];
    }

    // ---- 5. Optional Side Pneumatic Pressure Regulator, Circular PSI Gauge & Status Beacon ----
    let inletPos = [L.pedX + 0.125 * S, L.axleY, 0];
    if (hasPressureGauge) {
        const regX = L.pedX + 0.105 * S;
        const regY = L.axleY - 0.065 * S;
        const regBlock = markNamedPart(makeMesh(
            'reel_regulator_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.115 * S, 0.088 * S, 0.012 * S, 2, smooth)),
            matDrumStatic
        ));
        regBlock.position.set(regX, regY, 0);
        animGroup.add(regBlock);

        // Pipe bridge from swivel into regulator
        makeStrutBetween(
            'reel_swivel_elbow_pipe',
            [L.pedX + 0.095 * S, L.axleY, 0],
            [regX, regY + 0.045 * S, 0],
            [0.018 * S, 0.018 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );

        // Circular Brass Pressure Gauge Housing + 256px Clipped Circle PSI Dial
        const gaugeCaseGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rGauge, -0.022 * S], [L.rGauge * 1.06, -0.012 * S],
            [L.rGauge * 1.06, 0.018 * S], [L.rGauge * 0.92, 0.022 * S], [0, 0.022 * S]
        ], 18);
        gaugeCaseGeo.rotateX(Math.PI * 0.5);
        const gaugeCase = markNamedPart(makeMesh('reel_psi_gauge_case', gaugeCaseGeo, matBrass));
        gaugeCase.position.set(regX, regY + 0.012 * S, 0.056 * S);
        animGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const psiDialMat = makeCanvasDecal('mat_reel_psi_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.44;
            ctx2d.fillStyle = '#F6F4EC';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.lineWidth = 10;
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.65); ctx2d.stroke();
            ctx2d.strokeStyle = '#D99B26';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.65, Math.PI * 1.98); ctx2d.stroke();
            ctx2d.strokeStyle = '#D9383A';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.98, Math.PI * 2.25); ctx2d.stroke();
            ctx2d.strokeStyle = '#1E242B';
            ctx2d.lineWidth = 5;
            for (let i = 0; i <= 8; i++) {
                const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#1E242B';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PSI', cx, cy + r * 0.36, w * 0.42);
            ctx2d.strokeStyle = '#C4343B';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36); ctx2d.stroke();
            ctx2d.fillStyle = '#1E242B';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85
        });
        const dialD = L.rGauge * 1.62;
        mountSurfaceDecal('reel_psi_gauge_dial', gaugeCase, psiDialMat, [dialD, dialD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Regulator Top Adjustment Knob & Shutoff Lever
        const knobGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.032 * S, 0.022 * S],
            [0.032 * S, 0.048 * S], [0.024 * S, 0.054 * S], [0, 0.054 * S]
        ], 10);
        const regKnob = makeMesh('reel_regulator_knob', knobGeo, matRubber);
        regKnob.position.set(regX, regY + 0.052 * S, 0);
        animGroup.add(regKnob);
        knobGeo.dispose();

        // Compact Status Beacon LED on Regulator Shoulder
        const ledBase = makeMesh('reel_beacon_collar', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0, 0.014 * S]], 10), matSteel);
        ledBase.position.set(regX, regY + 0.056 * S, -0.028 * S);
        const ledDome = markNamedPart(makeMesh('reel_status_beacon', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false));
        ledDome.position.set(regX, regY + 0.072 * S, -0.028 * S);
        animGroup.add(ledBase, ledDome);

        // Side Inlet Port Collar
        const inletCollarGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0.019 * S, 0.034 * S], [0.019 * S, 0.052 * S], [0, 0.052 * S]
        ], 10);
        inletCollarGeo.rotateZ(-Math.PI * 0.5);
        const inletCollar = makeMesh('reel_inlet_port_collar', inletCollarGeo, matBrass);
        inletCollar.position.set(regX + 0.036 * S, regY - 0.018 * S, 0);
        animGroup.add(inletCollar);
        inletCollarGeo.dispose();

        inletPos = [regX + 0.088 * S, regY - 0.018 * S, 0];
    }

    // ---- 6. Standard Pipe Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, inletPos, [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, outletPos, [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlate, { name: 'col_reel_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_reel_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}