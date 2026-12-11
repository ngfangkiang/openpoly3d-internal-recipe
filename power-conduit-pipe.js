// Asset: power_conduit_pipe | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Flanged Z-axis power conduit pipe with sight-glass turbine rotor, gauge, junction box & optional valve.

export const meta = {
    id: 'power_conduit_pipe',
    name: 'Power Conduit Pipe',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pipe_ports', 'rotary_machinery', 'energy_conduit'],
    sceneTags: ['pipe', 'conduit', 'power', 'factory', 'industrial', 'machinery', 'flange'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'reactor_cobalt', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        flangeBolts: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Amber Conduit', values: { colorway: 'industrial_amber', accentColor: '', pipeLength: 1.6, flangeBolts: 6, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cobalt Segment', values: { colorway: 'reactor_cobalt', accentColor: '', pipeLength: 1.2, flangeBolts: 4, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Crimson Mainline', values: { colorway: 'hazard_crimson', accentColor: '', pipeLength: 2.0, flangeBolts: 8, hasValveWheel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Energized Core', values: { colorway: 'reactor_cobalt', accentColor: '#00E5FF', pipeLength: 1.6, flangeBolts: 8, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Inline Bypass', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', pipeLength: 1.8, flangeBolts: 6, hasValveWheel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['power_junction_manifold', 'industrial_pressure_valve', 'factory_coolant_pump', 'overhead_cable_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'reactor_cobalt', 'hazard_crimson'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 1.2, 2.0, 1.6);
    const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeLength, flangeBolts, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: { casing: '#46505C', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', valve: '#C93B4B' },
        reactor_cobalt: { casing: '#2E4668', steel: '#C2CEDB', brass: '#CFA45A', rubber: '#22262E', glow: '#00E5FF', valve: '#2F6FD6' },
        hazard_crimson: { casing: '#7C3238', steel: '#B2BECB', brass: '#D4A24C', rubber: '#24272D', glow: '#FF3B6B', valve: '#E0A82E' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfLen = pipeLength * 0.5 * S;
    const chamberHalfL = clamp(pipeLength * 0.19, 0.22, 0.34, 0.28) * S;
    const barrelSpan = halfLen - chamberHalfL;
    const L = strictLayout({
        S,
        halfLen,
        chamberHalfL,
        barrelSpan,
        rPipe: 0.125 * S,
        rFlange: 0.205 * S,
        flangeThick: 0.044 * S,
        rBoltRing: 0.168 * S,
        rCollar: 0.162 * S,
        rGlass: 0.114 * S,
        rCage: 0.146 * S,
        rCore: 0.036 * S,
        rRotorHub: 0.052 * S,
        rRotorTip: 0.094 * S,
        rGauge: 0.074 * S,
        rValve: 0.145 * S,
        frontNodeZ: chamberHalfL + barrelSpan * 0.48,
        rearNodeZ: -(chamberHalfL + barrelSpan * 0.52),
        valveY: 0.125 * S + 0.155 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matCasing = makeMat('mat_pipe_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_pipe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_pipe_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_pipe_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_pipe_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#9EE0FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer'
    });
    const matEnergy = makeMat('mat_pipe_energy', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_casing) matByName.mat_pipe_casing.color.set(p.casing);
        if (matByName.mat_pipe_steel) matByName.mat_pipe_steel.color.set(p.steel);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_pipe_rotor) matByName.mat_pipe_rotor.color.set(p.brass);
        if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
        if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
        if (matByName.mat_pipe_energy) {
            matByName.mat_pipe_energy.color.set(g);
            setDayEmissive(matByName.mat_pipe_energy, g, 0.35);
            setNightEmissive(matByName.mat_pipe_energy, g, 1.55);
        }
    });

    const segRadial = lodSeg(18, 12);
    const buildBarrelGeo = () => {
        const z0 = L.chamberHalfL;
        const z1 = L.halfLen;
        const pts = [
            [0, z0],
            [L.rCore * 1.15, z0],
            [L.rCollar, z0],
            [L.rCollar, z0 + 0.048 * S],
            [L.rPipe * 1.08, z0 + 0.068 * S],
            [L.rPipe, z0 + 0.082 * S],
            [L.rPipe, z1 - L.flangeThick - 0.032 * S],
            [L.rPipe * 1.14, z1 - L.flangeThick - 0.010 * S],
            [L.rFlange, z1 - L.flangeThick],
            [L.rFlange, z1 - 0.008 * S],
            [L.rFlange - 0.008 * S, z1],
            [L.rPipe * 0.72, z1],
            [L.rPipe * 0.72, z1 - 0.028 * S],
            [0, z1 - 0.028 * S]
        ];
        const geo = makeLatheProfile(pts, segRadial);
        geo.rotateX(Math.PI * 0.5);
        return geo;
    };

    const barrelFrontGeo = buildBarrelGeo();
    const barrelFront = markNamedPart(makeMesh('pipe_barrel_front', barrelFrontGeo, matCasing));
    animGroup.add(barrelFront);

    const barrelRearGeo = buildBarrelGeo();
    barrelRearGeo.rotateY(Math.PI);
    const barrelRear = markNamedPart(makeMesh('pipe_barrel_rear', barrelRearGeo, matCasing));
    animGroup.add(barrelRear);

    const gasketGeo = new THREE.TorusGeometry(L.rPipe * 1.07, 0.014 * S, 8, segRadial);
    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const gasket = makeMesh(`pipe_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(0, 0, sgn * (L.halfLen - L.flangeThick - 0.012 * S));
        animGroup.add(gasket);
    }
    gasketGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.018 * S, -0.022 * S],
        [0.018 * S, 0.016 * S],
        [0.014 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [endTag, sgn] of [['f', 1], ['r', -1]]) {
        const zBolt = sgn * (L.halfLen - L.flangeThick * 0.52);
        for (let i = 0; i < flangeBolts; i++) {
            const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
            const bolt = makeMesh(`flange_bolt_${endTag}_${i + 1}`, boltGeo, matSteel);
            bolt.position.set(Math.cos(ang) * L.rBoltRing, Math.sin(ang) * L.rBoltRing, zBolt);
            if (sgn < 0) bolt.rotation.y = Math.PI;
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rPipe + 0.014 * S, 0.016 * S, 8, segRadial);
    for (const [tag, sgn] of [['f', 1], ['r', -1]]) {
        for (let c = 0; c < 2; c++) {
            const zCoil = sgn * (L.chamberHalfL + 0.115 * S + c * 0.072 * S);
            const coil = makeMesh(`coil_ring_${tag}_${c + 1}`, coilGeo, matBrass);
            coil.position.set(0, 0, zCoil);
            animGroup.add(coil);
        }
    }
    coilGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, -L.chamberHalfL - 0.014 * S],
        [L.rGlass, -L.chamberHalfL - 0.014 * S],
        [L.rGlass, L.chamberHalfL + 0.014 * S],
        [0, L.chamberHalfL + 0.014 * S]
    ], segRadial);
    glassGeo.rotateX(Math.PI * 0.5);
    const sightGlass = markNamedPart(makeMesh('pipe_sight_glass', glassGeo, matGlass, false));
    animGroup.add(sightGlass);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.cos(ang) * L.rCage;
        const by = Math.sin(ang) * L.rCage;
        const zEnd = L.chamberHalfL + 0.022 * S;
        const bar = makeStrutBetween(
            `cage_bar_${i + 1}`,
            [bx, by, -zEnd],
            [bx, by, zEnd],
            0.014 * S,
            matSteel,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
        if (i === 0) markNamedPart(bar);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreGeo = makeLatheProfile([
        [0, -L.chamberHalfL - 0.015 * S],
        [L.rCore, -L.chamberHalfL - 0.015 * S],
        [L.rCore * 1.12, 0],
        [L.rCore, L.chamberHalfL + 0.015 * S],
        [0, L.chamberHalfL + 0.015 * S]
    ], 12);
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('pipe_energy_core', coreGeo, matEnergy, false)));

    const emitRingGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.011 * S, 8, 14);
    for (const [tag, sgn] of [['f', 1], ['r', -1]]) {
        const er = makeMesh(`core_emitter_ring_${tag}`, emitRingGeo, matBrass);
        er.position.set(0, 0, sgn * (L.chamberHalfL - 0.025 * S));
        corePivot.add(er);
    }
    emitRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rRotorHub * 0.86, -0.048 * S],
        [L.rRotorHub, -0.032 * S],
        [L.rRotorHub, 0.032 * S],
        [L.rRotorHub * 0.86, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rotor_hub', hubGeo, matRotor)));

    const bladeLen = L.rRotorTip - L.rRotorHub * 0.72;
    const bladeGeo = makeRoundedBox(bladeLen, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const ang = b * Math.PI * 0.5;
        const rMid = L.rRotorHub * 0.72 + bladeLen * 0.5;
        const blade = makeMesh(`rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        blade.rotation.z = ang;
        blade.rotation.x = 0.42;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const jBoxW = 0.125 * S;
    const jBoxH = 0.185 * S;
    const jBoxD = 0.22 * S;
    const jBoxX = L.rPipe + jBoxW * 0.5 + 0.018 * S;
    const jNeck = makeMesh('junction_mount_neck', makeRoundedBox(0.06 * S, 0.11 * S, 0.14 * S, 0.01 * S, 1, 2.5), matSteel);
    jNeck.position.set(L.rPipe + 0.005 * S, 0, L.rearNodeZ);
    const jBox = markNamedPart(makeMesh('junction_box', bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.016 * S, 2, L.smoothness)), matCasing));
    jBox.position.set(jBoxX, 0, L.rearNodeZ);
    const jLedBase = makeMesh('junction_led_collar', makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5), matSteel);
    jLedBase.position.set(jBoxX, jBoxH * 0.5 + 0.006 * S, L.rearNodeZ + 0.045 * S);
    const jLed = makeMesh('junction_status_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matEnergy, false);
    jLed.position.set(jBoxX, jBoxH * 0.5 + 0.022 * S, L.rearNodeZ + 0.045 * S);
    animGroup.add(jNeck, jBox, jLedBase, jLed);

    const matHazard = makeCanvasDecal('mat_pipe_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(10, 10, w - 20, 42);
        ctx2d.fillRect(10, h - 52, w - 20, 42);
        ctx2d.fillStyle = '#181C22';
        for (let sx = -40; sx < w + 40; sx += 38) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 10); ctx2d.lineTo(sx + 18, 10);
            ctx2d.lineTo(sx + 2, 52); ctx2d.lineTo(sx - 16, 52);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 52); ctx2d.lineTo(sx + 18, h - 52);
            ctx2d.lineTo(sx + 2, h - 10); ctx2d.lineTo(sx - 16, h - 10);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-440V', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('junction_hazard_decal', jBox, matHazard, [jBoxD * 0.78, jBoxH * 0.74], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bypassPts = [
        [jBoxX, -jBoxH * 0.25, L.rearNodeZ + jBoxD * 0.42],
        [L.rPipe + 0.068 * S, -0.065 * S, -L.chamberHalfL * 0.45],
        [L.rPipe + 0.068 * S, -0.065 * S, L.chamberHalfL * 0.45],
        [L.rPipe * 0.88, -0.042 * S, L.frontNodeZ - 0.04 * S]
    ];
    const bypassCable = markNamedPart(makeMesh('aux_bypass_cable', makeTaperedTube(bypassPts, 0.017 * S, 14, 8), matRubber));
    animGroup.add(bypassCable);

    const gX = -(L.rPipe + 0.068 * S);
    const gStem = makeMesh('gauge_stem', makeStrutBetween(
        'gauge_stem_geo',
        [-L.rPipe * 0.82, 0.025 * S, L.frontNodeZ],
        [gX, 0.045 * S, L.frontNodeZ],
        0.022 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 10 }
    ).geometry, matSteel);
    animGroup.add(gStem);

    const gaugeGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 0.85, 0],
        [L.rGauge, 0.012 * S],
        [L.rGauge, 0.044 * S],
        [L.rGauge * 0.94, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    gaugeGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('gauge_housing', gaugeGeo, matSteel));
    gaugeHousing.position.set(gX, 0.045 * S, L.frontNodeZ);
    animGroup.add(gaugeHousing);

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.93, 0.009 * S, 8, 16);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(gX - 0.050 * S, 0.045 * S, L.frontNodeZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pipe_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PSI', w * 0.5, h * 0.74, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const dialDia = L.rGauge * 1.66;
    mountSurfaceDecal('gauge_dial_decal', gaugeHousing, matGauge, [dialDia, dialDia], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPipe * 2.18, 0.056 * S, 0.11 * S, 0.012 * S, 1, 2.5));
    for (const [tag, zPos] of [['f', L.frontNodeZ], ['r', L.rearNodeZ]]) {
        const saddle = makeMesh(`saddle_clamp_${tag}`, clampGeo, matRubber);
        saddle.position.set(0, -(L.rPipe + 0.014 * S), zPos);
        animGroup.add(saddle);
    }
    clampGeo.dispose();

    if (hasValveWheel) {
        const bonnetGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.064 * S, 0.045 * S],
            [0.036 * S, 0.075 * S],
            [0.022 * S, 0.155 * S],
            [0, 0.155 * S]
        ], 12);
        const bonnet = markNamedPart(makeMesh('valve_bonnet', bonnetGeo, matSteel));
        bonnet.position.set(0, L.rPipe - 0.015 * S, L.frontNodeZ);
        animGroup.add(bonnet);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.valveY, L.frontNodeZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.019 * S, 8, 18);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('valve_wheel_rim', vRimGeo, matValve)));
        vRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const capNut = makeMesh('valve_cap_nut', makeLatheProfile([[0, -0.016 * S], [0.030 * S, -0.016 * S], [0.028 * S, 0.020 * S], [0, 0.024 * S]], 6), matBrass);
        valvePivot.add(capNut);
    }

    addSocket('port_a', animGroup, [0, 0, -L.halfLen], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfLen], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addAutoCollider(animGroup, { name: 'col_conduit_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}