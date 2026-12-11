// Asset: oil_derrick_pumpjack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial nodding-donkey oil derrick pumpjack with rotary counterweight cranks,
// articulated walking beam + sculpted horsehead, telescoping pitman linkages, and optional workover derrick mast.

export const meta = {
    id: 'oil_derrick_pumpjack',
    name: 'Oil Derrick Pumpjack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'oil_extraction'],
    sceneTags: ['oil', 'pumpjack', 'derrick', 'nodding_donkey', 'petroleum', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'desert_rust_iron', 'offshore_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamPitchDeg: { type: 'number', group: 'proportion', default: 10, min: -16, max: 16, step: 2 },
        hasDerrickMast: { type: 'boolean', group: 'structure', default: true },
        hasGuardFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Yellow Rig', values: { colorway: 'industrial_yellow', accentColor: '', beamPitchDeg: 10, hasDerrickMast: true, hasGuardFence: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Pump', values: { colorway: 'desert_rust_iron', accentColor: '', beamPitchDeg: -12, hasDerrickMast: false, hasGuardFence: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Offshore Heavy Derrick', values: { colorway: 'offshore_navy', accentColor: '', beamPitchDeg: 14, hasDerrickMast: true, hasGuardFence: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', beamPitchDeg: -8, hasDerrickMast: true, hasGuardFence: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Crank Desert Unit', values: { colorway: 'desert_rust_iron', accentColor: '#00E5FF', beamPitchDeg: 0, hasDerrickMast: true, hasGuardFence: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crude_oil_storage_tank', 'industrial_pipe_manifold', 'refinery_flare_stack', 'heavy_diesel_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'desert_rust_iron', 'offshore_navy'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamPitchDeg = clamp(options.beamPitchDeg, -16, 16, 10);
    const hasDerrickMast = options.hasDerrickMast !== undefined ? Boolean(options.hasDerrickMast) : true;
    const hasGuardFence = options.hasGuardFence !== undefined ? Boolean(options.hasGuardFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beamPitchDeg, hasDerrickMast, hasGuardFence, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_yellow: { paint: '#D99B26', iron: '#343B44', crank: '#4C5664', safety: '#E8B931', concrete: '#767D87', glow: '#FF9E2C' },
        desert_rust_iron: { paint: '#B85D3B', iron: '#3A3533', crank: '#6A5B52', safety: '#D4A24C', concrete: '#8A8074', glow: '#FF6B35' },
        offshore_navy: { paint: '#2E6299', iron: '#2A333E', crank: '#9AA8B8', safety: '#E6A82E', concrete: '#6A737D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 1.95 * S,
        padH: 0.16 * S,
        padD: 3.45 * S,
        skidX: 0.44 * S,
        skidH: 0.14 * S,
        skidTopY: 0.30 * S,
        wellZ: 1.32 * S,
        rWell: 0.13 * S,
        samsonZ: 0.14 * S,
        saddleY: 1.98 * S,
        beamFwdZ: 1.02 * S,
        beamRearZ: -1.16 * S,
        crankZ: -0.78 * S,
        crankY: 0.84 * S,
        crankX: 0.44 * S,
        rCrank: 0.44 * S,
        pitmanX: 0.42 * S,
        motorZ: -1.36 * S,
        rPulley: 0.17 * S,
        derrickZ: -1.16 * S,
        derrickBaseW: 0.72 * S,
        derrickTopW: 0.28 * S,
        derrickTopY: 3.15 * S,
        fenceX: 0.86 * S,
        fenceH: 0.76 * S,
        beamPitchRad: (beamPitchDeg * Math.PI) / 180,
        hasDerrickMast,
        hasGuardFence
    });

    const matConcrete = makeMat('mat_pj_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matPaint = makeMat('mat_pj_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_pj_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matCrank = makeMat('mat_pj_crank', 'metal_hardware', {
        color: pal.crank, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_pj_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSafety = makeMat('mat_pj_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.42, metalness: 0.24
    });
    const matGlow = makeMat('mat_pj_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pj_concrete) matByName.mat_pj_concrete.color.set(p.concrete);
        if (matByName.mat_pj_paint) matByName.mat_pj_paint.color.set(p.paint);
        if (matByName.mat_pj_iron) matByName.mat_pj_iron.color.set(p.iron);
        if (matByName.mat_pj_crank) matByName.mat_pj_crank.color.set(p.crank);
        if (matByName.mat_pj_safety) matByName.mat_pj_safety.color.set(p.safety);
        if (matByName.mat_pj_beacon) {
            matByName.mat_pj_beacon.color.set(g);
            setDayEmissive(matByName.mat_pj_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pj_beacon, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Steel Skid Base
    const baseGroup = animGroup;
    const padSlab = markNamedPart(makeMesh(
        'pj_concrete_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.035 * S, 2, roleProfile.smoothness || 2.45),
        matConcrete
    ));
    padSlab.position.set(0, L.padH * 0.5, 0);
    baseGroup.add(padSlab);

    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pj_pad_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.padW * 0.44), L.padH + 0.014 * S, sz * (L.padD * 0.45));
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, 2.55 * S, 0.016 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const skid = markNamedPart(makeMesh(`pj_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron));
        skid.position.set(sx * L.skidX, L.padH + L.skidH * 0.5 - 0.008 * S, -0.32 * S);
        baseGroup.add(skid);
    }
    skidGeo.dispose();

    const tieGeo = makeRoundedBox(L.skidX * 2 - 0.06 * S, L.skidH * 0.82, 0.12 * S, 0.012 * S, 1, 2.5);
    for (const [idx, zPos] of [0.84 * S, 0.14 * S, -0.78 * S, -1.48 * S].entries()) {
        const tie = makeMesh(`pj_skid_tie_${idx + 1}`, tieGeo, matIron);
        tie.position.set(0, L.padH + L.skidH * 0.44, zPos);
        baseGroup.add(tie);
    }
    tieGeo.dispose();

    // 2. Front Wellhead / Christmas Tree Assembly & Polished Rod
    const wellGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.05 * S],
        [L.rWell, 0.06 * S],
        [L.rWell, 0.24 * S],
        [0.19 * S, 0.25 * S],
        [0.19 * S, 0.30 * S],
        [0.105 * S, 0.31 * S],
        [0.105 * S, 0.54 * S],
        [0.14 * S, 0.55 * S],
        [0.14 * S, 0.61 * S],
        [0.065 * S, 0.62 * S],
        [0.065 * S, 0.78 * S],
        [0, 0.78 * S]
    ], 16);
    const wellhead = markNamedPart(makeMesh('pj_wellhead_tree', wellGeo, matIron));
    wellhead.position.set(0, L.padH - 0.01 * S, L.wellZ);
    baseGroup.add(wellhead);
    wellGeo.dispose();

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.24 * S],
        [0.115 * S, 0.24 * S],
        [0.115 * S, 0.29 * S],
        [0, 0.29 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const portPipe = makeMesh(`pj_flow_flange_${sx > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matPaint);
        portPipe.rotation.z = -sx * Math.PI * 0.5;
        portPipe.position.set(sx * 0.09 * S, L.padH + 0.42 * S, L.wellZ);
        baseGroup.add(portPipe);
    }
    pipeFlangeGeo.dispose();

    const valveWheelRim = makeMesh('pj_well_valve_rim', new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 16), matSafety);
    valveWheelRim.position.set(0, L.padH + 0.42 * S, L.wellZ + 0.20 * S);
    const valveStem = makeStrutBetween('pj_well_valve_stem', [0, L.padH + 0.42 * S, L.wellZ + 0.08 * S], [0, L.padH + 0.42 * S, L.wellZ + 0.20 * S], 0.022 * S, matChrome, { parent: baseGroup });
    baseGroup.add(valveWheelRim, valveStem);

    const dialHousingGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.085 * S, 0.055 * S],
        [0.072 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('pj_well_gauge_housing', dialHousingGeo, matChrome);
    gaugeHousing.position.set(0.15 * S, L.padH + 0.60 * S, L.wellZ + 0.05 * S);
    baseGroup.add(gaugeHousing);
    dialHousingGeo.dispose();

    makeStrutBetween('pj_well_gauge_neck', [0.06 * S, L.padH + 0.54 * S, L.wellZ + 0.02 * S], [0.15 * S, L.padH + 0.56 * S, L.wellZ + 0.05 * S], 0.018 * S, matIron, { parent: baseGroup });

    const matGaugeDecal = makeCanvasDecal('mat_pj_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pj_well_gauge_face', gaugeHousing, matGaugeDecal, [0.13 * S, 0.13 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const polishedRodTopY = L.saddleY - 0.58 * S - Math.sin(L.beamPitchRad) * (L.wellZ - L.samsonZ);
    makeStrutBetween('pj_polished_rod', [0, L.padH + 0.74 * S, L.wellZ], [0, polishedRodTopY, L.wellZ], 0.024 * S, matChrome, { embed: 0.02 * S, parent: baseGroup });

    const carrierBar = makeMesh('pj_bridle_carrier', makeRoundedBox(0.24 * S, 0.065 * S, 0.08 * S, 0.014 * S, 1, 2.5), matIron);
    carrierBar.position.set(0, polishedRodTopY, L.wellZ);
    baseGroup.add(carrierBar);

    // 3. Samson Post A-Frame & Saddle Bearing Block
    const samsonBotY = L.skidTopY - 0.02 * S;
    const samsonLegs = [
        [L.skidX, samsonBotY, L.samsonZ + 0.56 * S, 0.15 * S, L.saddleY - 0.06 * S, L.samsonZ + 0.06 * S],
        [-L.skidX, samsonBotY, L.samsonZ + 0.56 * S, -0.15 * S, L.saddleY - 0.06 * S, L.samsonZ + 0.06 * S],
        [L.skidX, samsonBotY, L.samsonZ - 0.52 * S, 0.15 * S, L.saddleY - 0.06 * S, L.samsonZ - 0.06 * S],
        [-L.skidX, samsonBotY, L.samsonZ - 0.52 * S, -0.15 * S, L.saddleY - 0.06 * S, L.samsonZ - 0.06 * S]
    ];
    for (const [idx, seg] of samsonLegs.entries()) {
        makeStrutBetween(`pj_samson_leg_${idx + 1}`, [seg[0], seg[1], seg[2]], [seg[3], seg[4], seg[5]], [0.056 * S, 0.046 * S], matPaint, { embed: 0.03 * S, parent: baseGroup });
    }

    const midY = samsonBotY + (L.saddleY - samsonBotY) * 0.46;
    const midX = L.skidX * 0.54 + 0.15 * S * 0.46;
    makeStrutBetween('pj_samson_brace_f', [-midX, midY, L.samsonZ + 0.33 * S], [midX, midY, L.samsonZ + 0.33 * S], 0.032 * S, matIron, { embed: 0.02 * S, parent: baseGroup });
    makeStrutBetween('pj_samson_brace_b', [-midX, midY, L.samsonZ - 0.30 * S], [midX, midY, L.samsonZ - 0.30 * S], 0.032 * S, matIron, { embed: 0.02 * S, parent: baseGroup });
    makeStrutBetween('pj_samson_brace_l', [midX, midY, L.samsonZ - 0.30 * S], [midX, midY, L.samsonZ + 0.33 * S], 0.030 * S, matIron, { embed: 0.02 * S, parent: baseGroup });
    makeStrutBetween('pj_samson_brace_r', [-midX, midY, L.samsonZ - 0.30 * S], [-midX, midY, L.samsonZ + 0.33 * S], 0.030 * S, matIron, { embed: 0.02 * S, parent: baseGroup });

    // Asymmetric Maintenance Ladder on +X Side of Samson Post
    const ladX = L.skidX + 0.07 * S;
    makeStrutBetween('pj_ladder_rail_f', [ladX, samsonBotY, L.samsonZ + 0.20 * S], [0.23 * S, L.saddleY - 0.14 * S, L.samsonZ + 0.16 * S], 0.016 * S, matSafety, { embed: 0.02 * S, parent: baseGroup });
    makeStrutBetween('pj_ladder_rail_b', [ladX, samsonBotY, L.samsonZ - 0.06 * S], [0.23 * S, L.saddleY - 0.14 * S, L.samsonZ - 0.06 * S], 0.016 * S, matSafety, { embed: 0.02 * S, parent: baseGroup });
    for (let r = 0; r < 5; r++) {
        const t = (r + 0.7) / 5.4;
        const rx = ladX + (0.23 * S - ladX) * t;
        const ry = samsonBotY + (L.saddleY - 0.14 * S - samsonBotY) * t;
        const zf = (L.samsonZ + 0.20 * S) + ((L.samsonZ + 0.16 * S) - (L.samsonZ + 0.20 * S)) * t;
        makeStrutBetween(`pj_ladder_rung_${r + 1}`, [rx, ry, zf], [rx, ry, L.samsonZ - 0.06 * S], 0.012 * S, matChrome, { embed: 0.012 * S, parent: baseGroup });
    }

    const saddleBlock = markNamedPart(makeMesh('pj_saddle_bearing', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.32 * S, 0.025 * S, 2, 2.5)), matIron));
    saddleBlock.position.set(0, L.saddleY - 0.05 * S, L.samsonZ);
    baseGroup.add(saddleBlock);

    const trunnionCapGeo = makeLatheProfile([[0, -0.25 * S], [0.065 * S, -0.25 * S], [0.065 * S, 0.25 * S], [0, 0.25 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('pj_saddle_pin', trunnionCapGeo, matChrome);
    trunnionPin.position.set(0, L.saddleY, L.samsonZ);
    baseGroup.add(trunnionPin);
    trunnionCapGeo.dispose();

    // 4. Articulated Walking Beam & Sculpted Horsehead (Zeroed Pivot + Offset Sink)
    const beamPivot = markNamedPart(mountPivotAtLocal('beam_pivot', animGroup, [0, L.saddleY, L.samsonZ], {
        role: 'walking_beam', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
    }));
    const beamOffset = makeOffsetGroup(beamPivot, 'beam_offset', { rot: [L.beamPitchRad, 0, 0] });

    const beamLen = L.beamFwdZ - L.beamRearZ;
    const beamMidZ = (L.beamFwdZ + L.beamRearZ) * 0.5;
    const beamWeb = markNamedPart(makeMesh('pj_walking_beam_web', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, beamLen, 0.018 * S, 2, 2.5)), matPaint));
    beamWeb.position.set(0, 0.14 * S, beamMidZ);
    beamOffset.add(beamWeb);

    const flangeTop = makeMesh('pj_beam_flange_top', makeRoundedBox(0.24 * S, 0.048 * S, beamLen + 0.04 * S, 0.012 * S, 1, 2.5), matIron);
    flangeTop.position.set(0, 0.27 * S, beamMidZ);
    const flangeBot = makeMesh('pj_beam_flange_bot', makeRoundedBox(0.24 * S, 0.048 * S, beamLen + 0.04 * S, 0.012 * S, 1, 2.5), matIron);
    flangeBot.position.set(0, 0.01 * S, beamMidZ);
    beamOffset.add(flangeTop, flangeBot);

    const horseheadPts = [
        [0.0, 0.42 * S],
        [0.24 * S, 0.40 * S],
        [0.34 * S, 0.22 * S],
        [0.38 * S, 0.0],
        [0.35 * S, -0.26 * S],
        [0.27 * S, -0.46 * S],
        [0.10 * S, -0.48 * S],
        [0.04 * S, -0.22 * S],
        [0.0, -0.02 * S]
    ];
    const horseheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horseheadPts, 0.22 * S, 0.022 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.02 * S }));
    const horsehead = markNamedPart(makeMesh('pj_horsehead_arc', horseheadGeo, matPaint));
    horsehead.position.set(0, 0.10 * S, L.beamFwdZ - 0.08 * S);
    beamOffset.add(horsehead);
    horseheadGeo.dispose();

    const horseTrimGeo = makeBeveledExtrude([
        [0.22 * S, 0.38 * S],
        [0.33 * S, 0.22 * S],
        [0.37 * S, 0.0],
        [0.34 * S, -0.26 * S],
        [0.26 * S, -0.44 * S],
        [0.19 * S, -0.42 * S],
        [0.27 * S, -0.24 * S],
        [0.30 * S, 0.0],
        [0.26 * S, 0.19 * S],
        [0.17 * S, 0.34 * S]
    ], 0.25 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 });
    const horseTrim = makeMesh('pj_horsehead_rim', horseTrimGeo, matSafety);
    horseTrim.position.set(0, 0.10 * S, L.beamFwdZ - 0.06 * S);
    beamOffset.add(horseTrim);
    horseTrimGeo.dispose();

    // Bridle Steel Cables Connecting Horsehead Crown to Wellhead Carrier Bar
    const horseCrownWorldY = L.saddleY + 0.44 * S * Math.cos(L.beamPitchRad) - (L.beamFwdZ + 0.14 * S) * Math.sin(L.beamPitchRad);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pj_bridle_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.075 * S, polishedRodTopY, L.wellZ],
            [sx * 0.075 * S, horseCrownWorldY, L.wellZ],
            0.011 * S, matChrome, { embed: 0.02 * S, parent: baseGroup }
        );
    }

    const eqBar = markNamedPart(makeMesh('pj_equalizer_bar', makeRoundedBox(L.pitmanX * 2 + 0.12 * S, 0.11 * S, 0.13 * S, 0.018 * S, 1, 2.5), matIron));
    eqBar.position.set(0, -0.04 * S, L.beamRearZ + 0.05 * S);
    beamOffset.add(eqBar);

    // 5. Speed Reducer Gearbox, Rotary Counterweight Cranks (radial_x) & Prime Mover Motor
    const gearbox = markNamedPart(makeMesh(
        'pj_speed_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.62 * S, 0.66 * S, 0.036 * S, 2, 2.5)),
        matIron
    ));
    gearbox.position.set(0, L.skidTopY + 0.30 * S, L.crankZ);
    baseGroup.add(gearbox);

    const gbFinGeo = makeRoundedBox(0.66 * S, 0.03 * S, 0.54 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`pj_gearbox_fin_${f + 1}`, gbFinGeo, matPaint);
        fin.position.set(0, L.skidTopY + 0.18 * S + f * 0.14 * S, L.crankZ);
        baseGroup.add(fin);
    }
    gbFinGeo.dispose();

    const matHazardPlate = makeCanvasDecal('mat_pj_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B931';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - h + 22, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.60, w * 0.68);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('pj_gearbox_hazard_stencil', gearbox, matHazardPlate, [0.42 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Core Rotary Pivot: gear_pivot (Concentric Counterweight Cranks, aoAxis: 'radial_x')
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'crank_counterweight', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crankShaftGeo = makeLatheProfile([[0, -L.crankX - 0.10 * S], [0.068 * S, -L.crankX - 0.10 * S], [0.068 * S, L.crankX + 0.10 * S], [0, L.crankX + 0.10 * S]], 14);
    crankShaftGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('pj_crank_axle', crankShaftGeo, matChrome));
    crankShaftGeo.dispose();

    const crankArmPts = [
        [-0.14 * S, -L.rCrank],
        [0.14 * S, -L.rCrank],
        [0.24 * S, -L.rCrank * 0.55],
        [0.11 * S, 0.0],
        [0.24 * S, L.rCrank * 0.55],
        [0.14 * S, L.rCrank],
        [-0.14 * S, L.rCrank],
        [-0.24 * S, L.rCrank * 0.55],
        [-0.11 * S, 0.0],
        [-0.24 * S, -L.rCrank * 0.55]
    ];
    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankArmPts, 0.095 * S, 0.016 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.02 * S }));
    const weightCapGeo = makeRoundedBox(0.115 * S, 0.16 * S, 0.24 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`pj_counterweight_crank_${tag}`, crankArmGeo, matCrank));
        arm.position.set(sx * L.crankX, 0, 0);
        gearPivot.add(arm);
        for (const sy of [-1, 1]) {
            const wPlate = makeMesh(`pj_counterweight_block_${tag}_${sy > 0 ? 't' : 'b'}`, weightCapGeo, matSafety);
            wPlate.position.set(sx * (L.crankX + 0.012 * S), sy * (L.rCrank * 0.72), 0);
            gearPivot.add(wPlate);
        }
    }
    crankArmGeo.dispose();
    weightCapGeo.dispose();

    // Coupled Telescoping Pitman Connecting Rods (Gearbox Trunnion -> Walking Beam Equalizer)
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `pj_pitman_${sx > 0 ? 'l' : 'r'}`,
            animGroup, [sx * L.pitmanX, L.crankY + 0.18 * S, L.crankZ - 0.14 * S],
            beamOffset, [sx * L.pitmanX, -0.04 * S, L.beamRearZ + 0.05 * S],
            [0.042 * S, 0.026 * S],
            { cylinder: matIron, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 0.45 }
        );
    }

    // Rear Prime Mover Electric Motor & Secondary Spinning Drive Pulley (rotor_pivot)
    const motorGeo = makeLatheProfile([
        [0, -0.26 * S],
        [0.19 * S, -0.26 * S],
        [0.21 * S, -0.22 * S],
        [0.21 * S, 0.22 * S],
        [0.19 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 16);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('pj_drive_motor', motorGeo, matPaint));
    motorBody.position.set(0, L.skidTopY + 0.23 * S, L.motorZ);
    baseGroup.add(motorBody);
    motorGeo.dispose();

    const motorFoot = makeMesh('pj_motor_pedestal', makeRoundedBox(0.38 * S, 0.10 * S, 0.34 * S, 0.015 * S, 1, 2.5), matIron);
    motorFoot.position.set(0, L.skidTopY + 0.04 * S, L.motorZ);
    baseGroup.add(motorFoot);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.32 * S, L.skidTopY + 0.23 * S, L.motorZ], {
        role: 'drive_pulley', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulleyGeo = makeLatheProfile([
        [0, -0.045 * S],
        [L.rPulley, -0.045 * S],
        [L.rPulley, -0.022 * S],
        [L.rPulley * 0.84, -0.018 * S],
        [L.rPulley * 0.84, 0.018 * S],
        [L.rPulley, 0.022 * S],
        [L.rPulley, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    pulleyGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('pj_drive_pulley', pulleyGeo, matCrank));
    pulleyGeo.dispose();

    // 6. Asymmetric Control Cabinet (+X Pad) & Sample Oil Drum (-X Wellhead)
    const cabX = L.padW * 0.37;
    const cabZ = 0.62 * S;
    const controlCab = markNamedPart(makeMesh(
        'pj_control_cabinet',
        makeRecessedPanel(0.34 * S, 0.58 * S, 0.26 * S, 0.04 * S, 0.03 * S, 0.012 * S, { face: '+z' }),
        matIron
    ));
    controlCab.position.set(cabX, L.padH + 0.29 * S, cabZ);
    baseGroup.add(controlCab);

    const matScreen = makeCanvasDecal('mat_pj_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PUMP OK', w * 0.5, h * 0.34, w * 0.80);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.16, h * 0.54, w * 0.68, h * 0.16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('12 RPM', w * 0.5, h * 0.86, w * 0.80);
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('pj_control_screen', controlCab, matScreen, [0.22 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, offsetUV: [0, 0.06 * S], surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const beaconCollar = makeMesh('pj_cab_beacon_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.045 * S], [0, 0.045 * S]], 10), matIron);
    beaconCollar.position.set(cabX, L.padH + 0.575 * S, cabZ);
    const beaconBulb = makeMesh('pj_cab_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(cabX, L.padH + 0.64 * S, cabZ);
    baseGroup.add(beaconCollar, beaconBulb);

    makeStrutBetween('pj_power_conduit', [cabX, L.padH + 0.14 * S, cabZ - 0.12 * S], [0.20 * S, L.skidTopY + 0.18 * S, L.motorZ + 0.14 * S], 0.022 * S, matIron, { embed: 0.02 * S, parent: baseGroup });

    const drumGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.19 * S, 0.16 * S],
        [0.205 * S, 0.18 * S],
        [0.19 * S, 0.20 * S],
        [0.19 * S, 0.36 * S],
        [0.205 * S, 0.38 * S],
        [0.19 * S, 0.40 * S],
        [0.19 * S, 0.54 * S],
        [0, 0.54 * S]
    ], 16);
    const oilDrum = markNamedPart(makeMesh('pj_oil_sample_drum', drumGeo, matSafety));
    oilDrum.position.set(-L.padW * 0.34, L.padH - 0.008 * S, L.wellZ - 0.18 * S);
    baseGroup.add(oilDrum);
    drumGeo.dispose();

    // 7. Optional Rear Workover Derrick Lattice Mast (hasDerrickMast)
    let derrickGroup = null;
    if (L.hasDerrickMast) {
        derrickGroup = markNamedPart(new THREE.Group());
        derrickGroup.name = 'pj_workover_derrick';
        baseGroup.add(derrickGroup);
        const bw = L.derrickBaseW * 0.5;
        const tw = L.derrickTopW * 0.5;
        const dBotY = L.padH - 0.01 * S;
        const corners = [
            [-1, -1], [1, -1], [1, 1], [-1, 1]
        ];
        for (const [idx, [sx, sz]] of corners.entries()) {
            makeStrutBetween(
                `pj_derrick_leg_${idx + 1}`,
                [sx * bw, dBotY, L.derrickZ + sz * bw * 0.65],
                [sx * tw, L.derrickTopY, L.derrickZ + sz * tw * 0.65],
                [0.036 * S, 0.028 * S], matIron, { embed: 0.025 * S, parent: derrickGroup }
            );
        }
        for (let tier = 1; tier <= 3; tier++) {
            const t = tier / 3.4;
            const yT = dBotY + (L.derrickTopY - dBotY) * t;
            const wT = bw + (tw - bw) * t;
            const dT = wT * 0.65;
            makeStrutBetween(`pj_derrick_rung_f_${tier}`, [-wT, yT, L.derrickZ + dT], [wT, yT, L.derrickZ + dT], 0.018 * S, matPaint, { embed: 0.015 * S, parent: derrickGroup });
            makeStrutBetween(`pj_derrick_rung_b_${tier}`, [-wT, yT, L.derrickZ - dT], [wT, yT, L.derrickZ - dT], 0.018 * S, matPaint, { embed: 0.015 * S, parent: derrickGroup });
            makeStrutBetween(`pj_derrick_rung_l_${tier}`, [wT, yT, L.derrickZ - dT], [wT, yT, L.derrickZ + dT], 0.018 * S, matPaint, { embed: 0.015 * S, parent: derrickGroup });
            makeStrutBetween(`pj_derrick_rung_r_${tier}`, [-wT, yT, L.derrickZ - dT], [-wT, yT, L.derrickZ + dT], 0.018 * S, matPaint, { embed: 0.015 * S, parent: derrickGroup });
        }
        const crownDeck = makeMesh('pj_derrick_crown_block', makeRoundedBox(L.derrickTopW + 0.14 * S, 0.10 * S, L.derrickTopW * 0.85 + 0.10 * S, 0.016 * S, 1, 2.5), matPaint);
        crownDeck.position.set(0, L.derrickTopY + 0.02 * S, L.derrickZ);
        derrickGroup.add(crownDeck);

        const crownSheaveGeo = makeLatheProfile([[0, -0.03 * S], [0.11 * S, -0.03 * S], [0.11 * S, 0.03 * S], [0, 0.03 * S]], 14);
        crownSheaveGeo.rotateZ(Math.PI * 0.5);
        const crownSheave = makeMesh('pj_crown_sheave', crownSheaveGeo, matChrome);
        crownSheave.position.set(0, L.derrickTopY + 0.14 * S, L.derrickZ);
        derrickGroup.add(crownSheave);
        crownSheaveGeo.dispose();

        const mastBeacon = makeMesh('pj_mast_aviation_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
        mastBeacon.position.set(0, L.derrickTopY + 0.27 * S, L.derrickZ);
        derrickGroup.add(mastBeacon);
    }

    // 8. Optional Crank Sweep Safety Guardrails (Strictly Outside Counterweight Sweep Envelope)
    if (L.hasGuardFence) {
        const zFront = L.crankZ + L.rCrank + 0.16 * S;
        const zBack = L.crankZ - L.rCrank - 0.16 * S;
        for (const sx of [-1, 1]) {
            const fx = sx * L.fenceX;
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`pj_fence_post_${tag}_f`, [fx, L.padH - 0.01 * S, zFront], [fx, L.padH + L.fenceH, zFront], 0.022 * S, matSafety, { embed: 0.02 * S, parent: baseGroup });
            makeStrutBetween(`pj_fence_post_${tag}_b`, [fx, L.padH - 0.01 * S, zBack], [fx, L.padH + L.fenceH, zBack], 0.022 * S, matSafety, { embed: 0.02 * S, parent: baseGroup });
            makeStrutBetween(`pj_fence_rail_${tag}_top`, [fx, L.padH + L.fenceH - 0.04 * S, zFront], [fx, L.padH + L.fenceH - 0.04 * S, zBack], 0.020 * S, matSafety, { embed: 0.015 * S, parent: baseGroup });
            makeStrutBetween(`pj_fence_rail_${tag}_mid`, [fx, L.padH + L.fenceH * 0.52, zFront], [fx, L.padH + L.fenceH * 0.52, zBack], 0.018 * S, matIron, { embed: 0.015 * S, parent: baseGroup });
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.38 * S, L.padH + 0.42 * S, L.wellZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.38 * S, L.padH + 0.42 * S, L.wellZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_status_top', animGroup, [cabX, L.padH + 0.69 * S, cabZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(padSlab, { name: 'col_pumpjack_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearbox, saddleBlock], { name: 'col_pumpjack_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(beamOffset, { name: 'col_walking_beam', type: 'box', parentNode: beamOffset, layer: 'mechanism' });
    if (derrickGroup) {
        addAutoCollider(derrickGroup, { name: 'col_workover_derrick', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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