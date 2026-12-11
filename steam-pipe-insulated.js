// Asset: steam_pipe_insulated | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Insulated industrial steam pipe assembly with corrugated bellows, rotary shutoff valve,
// circular pressure gauge, condensate trap, floor saddle cradles, and modular pipe_port sockets.

export const meta = {
    id: 'steam_pipe_insulated',
    name: 'Insulated Steam Pipe',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'valve_control'],
    sceneTags: ['pipe', 'steam', 'insulated', 'industrial', 'factory', 'machinery', 'valve'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aluminum_clad', options: ['aluminum_clad', 'factory_brass', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.8, step: 0.2 },
        bandCount: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 1 },
        hasGaugeAndTrap: { type: 'boolean', group: 'structure', default: true },
        hasFloorSaddles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aluminum Clad Mainline',
            values: { colorway: 'aluminum_clad', accentColor: '', pipeLength: 2.0, bandCount: 4, hasGaugeAndTrap: true, hasFloorSaddles: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Overhead Run',
            values: { colorway: 'aluminum_clad', accentColor: '', pipeLength: 1.4, bandCount: 2, hasGaugeAndTrap: false, hasFloorSaddles: false, nightMode: false }
        },
        grand_max: {
            label: 'Long Brass Header',
            values: { colorway: 'factory_brass', accentColor: '', pipeLength: 2.8, bandCount: 6, hasGaugeAndTrap: true, hasFloorSaddles: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'aluminum_clad', accentColor: '#00E5FF', pipeLength: 2.2, bandCount: 4, hasGaugeAndTrap: true, hasFloorSaddles: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Suspended Hazard Line',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', pipeLength: 2.0, bandCount: 4, hasGaugeAndTrap: true, hasFloorSaddles: false, nightMode: false }
        }
    },
    relatedAssets: ['factory_steam_boiler_unit', 'factory_pressure_manifold', 'factory_pipe_elbow_90', 'factory_condensate_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aluminum_clad', 'factory_brass', 'hazard_yellow'], 'aluminum_clad');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 1.4, 2.8, 2.0);
    const bandCount = clampInt(options.bandCount, 2, 6, 4);
    const hasGaugeAndTrap = options.hasGaugeAndTrap !== undefined ? Boolean(options.hasGaugeAndTrap) : true;
    const hasFloorSaddles = options.hasFloorSaddles !== undefined ? Boolean(options.hasFloorSaddles) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pipeLength, bandCount, hasGaugeAndTrap, hasFloorSaddles, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aluminum_clad: { jacket: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', wool: '#D8C7A6', wheel: '#C93B4B', glow: '#FF9E2C' },
        factory_brass: { jacket: '#C8A878', iron: '#363A42', brass: '#E0B45A', wool: '#CFC0A2', wheel: '#2F6FD6', glow: '#FF9E2C' },
        hazard_yellow: { jacket: '#D6A638', iron: '#2E333B', brass: '#C0CAD4', wool: '#DDD0B6', wheel: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aluminum_clad;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfLen = pipeLength * 0.5;
    const bellowsZ = -halfLen * 0.36;
    const valveZ = halfLen * 0.18;
    const rPipe = 0.125;
    const rJacket = 0.195;
    const rFlange = 0.218;
    const bonnetTopY = rJacket + 0.26;
    const wheelY = bonnetTopY + 0.115;
    const plateGapStart = bellowsZ + 0.098;
    const plateGapEnd = valveZ - 0.118;
    const plateLen = Math.min(0.28, Math.max(0.14, (plateGapEnd - plateGapStart) - 0.016));
    const plateZ = (plateGapStart + plateGapEnd) * 0.5;

    const L = strictLayout({
        pipeLength,
        halfLen,
        jacketHalfLen: halfLen - 0.108,
        rPipe,
        rJacket,
        rFlange,
        rBellows: rJacket + 0.024,
        rWheel: 0.205,
        rGauge: 0.095,
        rTrap: 0.086,
        bellowsZ,
        valveZ,
        bonnetTopY,
        wheelY,
        gaugeX: rJacket + 0.195,
        gaugeY: bonnetTopY - 0.055,
        saddleZ: halfLen - 0.22,
        saddleFloorY: -(rJacket + 0.195),
        plateLen,
        plateZ,
        bandCount,
        hasGaugeAndTrap,
        hasFloorSaddles
    });

    const matJacket = makeMat('mat_pipe_jacket', 'primary_surface', {
        color: pal.jacket,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matWool = makeMat('mat_pipe_wool', 'cloth_accent', {
        color: pal.wool,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_pipe_rubber', 'stone_mineral', {
        color: '#252930',
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matWheel = makeMat('mat_pipe_wheel', 'metal_hardware', {
        color: pal.wheel,
        roughness: 0.36,
        metalness: 0.34,
        hdrMetalness: 0.62,
        aoAxis: 'radial_y'
    });
    const matWheelBrass = makeMat('mat_pipe_wheel_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#CFEFFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_pipe_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B838';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8B838';
        ctx2d.fillRect(16, 16, w - 32, 30);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOT STEAM · 12 BAR', w * 0.5, 32, w - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FLOW  >>>', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.12, transparent: false });

    const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F6F1E4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242932';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -0.35, 0.72);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#242932';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#242932';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 56, 90);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 12, cy + 10);
        ctx2d.lineTo(cx + 58, cy - 42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#242932';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aluminum_clad;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_jacket) matByName.mat_pipe_jacket.color.set(p.jacket);
        if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_pipe_wheel_brass) matByName.mat_pipe_wheel_brass.color.set(p.brass);
        if (matByName.mat_pipe_wool) matByName.mat_pipe_wool.color.set(p.wool);
        if (matByName.mat_pipe_wheel) matByName.mat_pipe_wheel.color.set(p.wheel);
        if (matByName.mat_pipe_beacon) {
            matByName.mat_pipe_beacon.color.set(g);
            setDayEmissive(matByName.mat_pipe_beacon, g, 0.25);
            setNightEmissive(matByName.mat_pipe_beacon, g, 1.60);
        }
        if (matByName.mat_pipe_gauge_dial) {
            setDayEmissive(matByName.mat_pipe_gauge_dial, g, 0.14);
            setNightEmissive(matByName.mat_pipe_gauge_dial, g, 1.05);
        }
    });

    // 1. Primary inner steel steam pipe (OD = 0.25m, watertight lathe along Z)
    const corePipeGeo = makeLatheProfile([
        [0, -L.halfLen],
        [L.rPipe * 0.72, -L.halfLen],
        [L.rPipe * 0.72, -L.halfLen + 0.012],
        [L.rPipe, -L.halfLen + 0.012],
        [L.rPipe, L.halfLen - 0.012],
        [L.rPipe * 0.72, L.halfLen - 0.012],
        [L.rPipe * 0.72, L.halfLen],
        [0, L.halfLen]
    ], 18);
    corePipeGeo.rotateX(Math.PI * 0.5);
    animGroup.add(markNamedPart(makeMesh('pipe_core_tube', corePipeGeo, matIron)));

    // 2. End mounting flanges + EPDM gaskets + 6 hex bolts each
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFlange - 0.006, 0],
        [L.rFlange, 0.008],
        [L.rFlange, 0.044],
        [L.rFlange - 0.008, 0.052],
        [L.rPipe + 0.022, 0.056],
        [L.rPipe + 0.018, 0.105],
        [0, 0.105]
    ], 20));
    const gasketGeo = makeLatheProfile([
        [L.rPipe * 0.85, 0],
        [L.rFlange - 0.018, 0],
        [L.rFlange - 0.018, 0.010],
        [L.rPipe * 0.85, 0.010]
    ], 18);
    const fBoltGeo = makeRoundedBox(0.026, 0.026, 0.068, 0.005, 1, 2.5);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'a' : 'b';
        const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matIron));
        flange.rotation.x = sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        flange.position.set(0, 0, sgn * (L.halfLen - 0.008));
        animGroup.add(flange);

        const gasket = makeMesh(`pipe_gasket_${tag}`, gasketGeo, matRubber);
        gasket.rotation.x = sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        gasket.position.set(0, 0, sgn * L.halfLen);
        animGroup.add(gasket);

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`pipe_flange_${tag}_bolt_${b + 1}`, fBoltGeo, matBrass);
            bolt.position.set(Math.cos(ang) * 0.178, Math.sin(ang) * 0.178, sgn * (L.halfLen - 0.032));
            bolt.rotation.z = ang;
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    gasketGeo.dispose();
    fBoltGeo.dispose();

    // 3. Insulated sheet-metal lagging jacket + exposed mineral-wool end collars
    const jLen = L.jacketHalfLen;
    const jacketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -jLen],
        [L.rPipe + 0.014, -jLen],
        [L.rJacket - 0.012, -jLen + 0.016],
        [L.rJacket, -jLen + 0.030],
        [L.rJacket, jLen - 0.030],
        [L.rJacket - 0.012, jLen - 0.016],
        [L.rPipe + 0.014, jLen],
        [0, jLen]
    ], 24));
    jacketGeo.rotateX(Math.PI * 0.5);
    const jacketMesh = markNamedPart(makeMesh('pipe_insulation_jacket', jacketGeo, matJacket));
    animGroup.add(jacketMesh);

    const woolCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe + 0.008, 0],
        [L.rJacket - 0.016, 0.010],
        [L.rJacket - 0.014, 0.028],
        [0, 0.028]
    ], 20);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const wool = makeMesh(`pipe_wool_collar_${idx === 0 ? 'a' : 'b'}`, woolCollarGeo, matWool);
        wool.rotation.x = sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        wool.position.set(0, 0, sgn * (jLen + 0.014));
        animGroup.add(wool);
    }
    woolCollarGeo.dispose();

    // 4. Longitudinal sheet-metal lap seam + domed rivets (back/top-down detail)
    const seamStrip = makeMesh('pipe_jacket_lap_seam', makeRoundedBox(0.024, 0.044, jLen * 1.90, 0.006, 1, 2.5), matJacket);
    seamStrip.position.set(-(L.rJacket - 0.004), 0.055, 0);
    seamStrip.rotation.z = -0.28;
    animGroup.add(seamStrip);

    const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
    for (let r = 0; r < 6; r++) {
        const rz = -jLen * 0.84 + (r / 5) * (jLen * 1.68);
        const rivet = makeMesh(`pipe_seam_rivet_${r + 1}`, rivetGeo, matBrass);
        rivet.position.set(-(L.rJacket + 0.006), 0.058, rz);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 5. Corrugated expansion bellows collar
    const bellowsPairs = [[0, -0.092], [L.rJacket - 0.010, -0.092], [L.rJacket + 0.014, -0.082]];
    const convCount = 4;
    for (let c = 0; c < convCount; c++) {
        const z0 = -0.074 + c * 0.037;
        bellowsPairs.push([L.rJacket - 0.006, z0]);
        bellowsPairs.push([L.rBellows, z0 + 0.0185]);
        bellowsPairs.push([L.rJacket - 0.006, z0 + 0.037]);
    }
    bellowsPairs.push([L.rJacket + 0.014, 0.082], [L.rJacket - 0.010, 0.092], [0, 0.092]);
    const bellowsGeo = makeLatheProfile(bellowsPairs, 24);
    bellowsGeo.rotateX(Math.PI * 0.5);
    const bellowsMesh = markNamedPart(makeMesh('pipe_expansion_bellows', bellowsGeo, matBrass));
    bellowsMesh.position.set(0, 0, L.bellowsZ);
    animGroup.add(bellowsMesh);

    // 6. Circumferential clamping bands + tension latches
    const bandGeo = makeLatheProfile([
        [L.rJacket - 0.005, -0.018],
        [L.rJacket + 0.011, -0.018],
        [L.rJacket + 0.011, 0.018],
        [L.rJacket - 0.005, 0.018]
    ], 24);
    bandGeo.rotateX(Math.PI * 0.5);
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.052, 0.046, 0.006, 1, 2.5));

    const bandZList = [];
    for (let i = 0; i < L.bandCount; i++) {
        const frac = (i + 0.5) / L.bandCount;
        let bz = -jLen * 0.88 + frac * (jLen * 1.76);
        if (Math.abs(bz - L.bellowsZ) < 0.115) bz = bz < L.bellowsZ ? L.bellowsZ - 0.12 : L.bellowsZ + 0.12;
        if (Math.abs(bz - L.valveZ) < 0.135) bz = bz < L.valveZ ? L.valveZ - 0.14 : L.valveZ + 0.14;
        if (Math.abs(bz - L.plateZ) < L.plateLen * 0.5 + 0.025) bz = bz < L.plateZ ? L.plateZ - L.plateLen * 0.5 - 0.03 : L.plateZ + L.plateLen * 0.5 + 0.03;
        bz = clamp(bz, -jLen + 0.048, jLen - 0.048, bz);
        bandZList.push(bz);
    }

    for (let i = 0; i < bandZList.length; i++) {
        const bz = bandZList[i];
        const band = makeMesh(`pipe_clamp_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0, 0, bz);
        animGroup.add(band);

        const latch = makeMesh(`pipe_clamp_latch_${i + 1}`, latchGeo, matIron);
        latch.position.set(L.rJacket + 0.010, 0.042, bz);
        latch.rotation.z = -0.22;
        animGroup.add(latch);
    }
    bandGeo.dispose();
    latchGeo.dispose();

    // 7. Riveted flow-direction nameplate + stencil decal
    const plateHost = markNamedPart(makeMesh('pipe_stencil_plate', makeRoundedBox(0.024, 0.115, L.plateLen, 0.005, 1, 2.5), matIron));
    plateHost.position.set(L.rJacket + 0.004, -0.015, L.plateZ);
    animGroup.add(plateHost);
    mountSurfaceDecal('pipe_steam_stencil', plateHost, matStencil, [L.plateLen * 0.90, 0.098], {
        face: '+x',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // 8. Isolation valve T-collar, bonnet, packing gland, rising stem & rotary handwheel
    const tCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rJacket - 0.008, -0.105],
        [L.rJacket + 0.020, -0.105],
        [L.rJacket + 0.024, -0.088],
        [L.rJacket + 0.024, 0.088],
        [L.rJacket + 0.020, 0.105],
        [L.rJacket - 0.008, 0.105]
    ], 22));
    tCollarGeo.rotateX(Math.PI * 0.5);
    const tCollar = markNamedPart(makeMesh('pipe_valve_collar', tCollarGeo, matIron));
    tCollar.position.set(0, 0, L.valveZ);
    animGroup.add(tCollar);

    const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rJacket - 0.035],
        [0.105, L.rJacket - 0.035],
        [0.105, L.rJacket + 0.055],
        [0.125, L.rJacket + 0.068],
        [0.125, L.rJacket + 0.102],
        [0.082, L.rJacket + 0.118],
        [0.072, L.bonnetTopY - 0.012],
        [0.086, L.bonnetTopY - 0.006],
        [0.086, L.bonnetTopY + 0.016],
        [0, L.bonnetTopY + 0.016]
    ], 18));
    const bonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matIron));
    bonnet.position.set(0, 0, L.valveZ);
    animGroup.add(bonnet);

    const glandGeo = makeLatheProfile([
        [0, 0],
        [0.054, 0],
        [0.054, 0.044],
        [0.032, 0.052],
        [0.022, 0.052],
        [0.022, 0.135],
        [0, 0.135]
    ], 12);
    const gland = makeMesh('pipe_valve_gland', glandGeo, matBrass);
    gland.position.set(0, L.bonnetTopY + 0.010, L.valveZ);
    animGroup.add(gland);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, L.valveZ], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 22);
    rimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pipe_valve_wheel_rim', rimGeo, matWheel)));

    const spokeGeo = makeRoundedBox(L.rWheel * 1.94, 0.022, 0.028, 0.006, 1, 2.5);
    const spokeA = makeMesh('pipe_valve_spoke_1', spokeGeo, matWheel);
    const spokeB = makeMesh('pipe_valve_spoke_2', spokeGeo, matWheel);
    spokeB.rotation.y = Math.PI * 0.5;
    rotorPivot.add(spokeA, spokeB);
    spokeGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.026],
        [0.048, -0.026],
        [0.048, 0.024],
        [0.030, 0.028],
        [0.030, 0.048],
        [0, 0.048]
    ], 10);
    rotorPivot.add(makeMesh('pipe_valve_hub', hubGeo, matWheelBrass));

    // 9. Asymmetric thermal status beacon + armored sensor conduit on -X side of bonnet
    const beaconX = -(L.rJacket + 0.085);
    const beaconY = L.rJacket + 0.145;
    const sensorConduitGeo = makeTaperedTube([
        [-0.04, L.rJacket + 0.06, L.valveZ],
        [beaconX + 0.02, L.rJacket + 0.06, L.valveZ],
        [beaconX, L.rJacket + 0.095, L.valveZ],
        [beaconX, beaconY - 0.01, L.valveZ]
    ], 0.016, 14, 10);
    animGroup.add(makeMesh('pipe_sensor_conduit', sensorConduitGeo, matBrass));

    const beaconBase = makeMesh('pipe_beacon_base', makeLatheProfile([
        [0, 0],
        [0.046, 0],
        [0.046, 0.032],
        [0.036, 0.046],
        [0, 0.046]
    ], 12), matIron);
    beaconBase.position.set(beaconX, beaconY - 0.015, L.valveZ);
    const beaconDome = markNamedPart(makeMesh('pipe_status_beacon', new THREE.SphereGeometry(0.038, 12, 10), matBeacon, false));
    beaconDome.position.set(beaconX, beaconY + 0.042, L.valveZ);
    animGroup.add(beaconBase, beaconDome);

    // 10. Optional pressure gauge (with siphon pigtail) & underside condensate steam trap
    if (L.hasGaugeAndTrap) {
        const siphonGeo = makeTaperedTube([
            [0.055, L.rJacket + 0.095, L.valveZ],
            [L.gaugeX - 0.04, L.rJacket + 0.095, L.valveZ],
            [L.gaugeX, L.rJacket + 0.12, L.valveZ - 0.045],
            [L.gaugeX, L.gaugeY - 0.03, L.valveZ - 0.02],
            [L.gaugeX - 0.012, L.gaugeY, L.valveZ]
        ], 0.014, 18, 10);
        animGroup.add(markNamedPart(makeMesh('pipe_gauge_siphon', siphonGeo, matBrass)));

        const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.038],
            [L.rGauge * 0.94, -0.038],
            [L.rGauge, -0.026],
            [L.rGauge, 0.032],
            [L.rGauge * 0.90, 0.038],
            [0, 0.038]
        ], 20));
        gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('pipe_pressure_gauge', gaugeBodyGeo, matBrass));
        gaugeBody.position.set(L.gaugeX, L.gaugeY, L.valveZ);
        animGroup.add(gaugeBody);

        mountSurfaceDecal('pipe_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.012, 8, 20);
        bezelGeo.rotateY(Math.PI * 0.5);
        const bezel = makeMesh('pipe_gauge_bezel', bezelGeo, matIron);
        bezel.position.set(L.gaugeX + 0.040, L.gaugeY, L.valveZ);
        animGroup.add(bezel);

        const lensGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge * 0.86, 0],
            [L.rGauge * 0.84, 0.008],
            [0, 0.012]
        ], 18);
        lensGeo.rotateZ(-Math.PI * 0.5);
        const lens = makeMesh('pipe_gauge_lens', lensGeo, matGlass, false);
        lens.position.set(L.gaugeX + 0.046, L.gaugeY, L.valveZ);
        animGroup.add(lens);

        const trapDropGeo = makeLatheProfile([
            [0, -(L.rJacket - 0.035)],
            [0.042, -(L.rJacket - 0.035)],
            [0.042, -(L.rJacket + 0.115)],
            [0, -(L.rJacket + 0.115)]
        ], 12);
        const trapDrop = makeMesh('pipe_trap_drop', trapDropGeo, matIron);
        trapDrop.position.set(0, 0, L.valveZ);
        animGroup.add(trapDrop);

        const trapBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -(L.rJacket + 0.315)],
            [L.rTrap * 0.58, -(L.rJacket + 0.315)],
            [L.rTrap * 0.86, -(L.rJacket + 0.285)],
            [L.rTrap, -(L.rJacket + 0.215)],
            [L.rTrap, -(L.rJacket + 0.145)],
            [L.rTrap * 1.12, -(L.rJacket + 0.138)],
            [L.rTrap * 1.12, -(L.rJacket + 0.112)],
            [0, -(L.rJacket + 0.112)]
        ], 18));
        const trapBody = markNamedPart(makeMesh('pipe_condensate_trap', trapBodyGeo, matIron));
        trapBody.position.set(0, 0, L.valveZ);
        animGroup.add(trapBody);

        const drainPlug = makeMesh('pipe_trap_drain_plug', makeLatheProfile([
            [0, 0],
            [0.026, 0],
            [0.026, 0.036],
            [0, 0.036]
        ], 8), matBrass);
        drainPlug.position.set(0, -(L.rJacket + 0.342), L.valveZ);
        animGroup.add(drainPlug);
    }

    // 11. Optional heavy cast-iron floor saddle cradles + rubber liners + U-clamps
    if (L.hasFloorSaddles) {
        const saddleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.042, 0.15, 0.008, 1, 2.5));
        const yokePts = [
            [-0.19, L.saddleFloorY + 0.032],
            [0.19, L.saddleFloorY + 0.032],
            [0.21, -0.02],
            [0.185, -0.02],
            [0.155, -0.115],
            [0.095, -0.172],
            [0, -0.192],
            [-0.095, -0.172],
            [-0.155, -0.115],
            [-0.185, -0.02],
            [-0.21, -0.02]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.095, 0.008, { axis: 'z', bevelSegments: 1 }));
        const uStrapPts = [];
        for (let s = 0; s <= 12; s++) {
            const a = (s / 12) * Math.PI;
            uStrapPts.push([Math.cos(a) * (L.rJacket + 0.012), Math.sin(a) * (L.rJacket + 0.012) - 0.015, 0]);
        }
        const uStrapGeo = makeTaperedTube(uStrapPts, 0.013, 16, 8, { profile: 'strap', aspect: 1.8 });
        const anchorBoltGeo = makeRoundedBox(0.032, 0.032, 0.032, 0.006, 1, 2.5);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'a' : 'b';
            const sz = sgn * L.saddleZ;

            const sBase = markNamedPart(makeMesh(`pipe_saddle_base_${tag}`, saddleBaseGeo, matIron));
            sBase.position.set(0, L.saddleFloorY + 0.021, sz);
            animGroup.add(sBase);

            const sYoke = makeMesh(`pipe_saddle_yoke_${tag}`, yokeGeo, matIron);
            sYoke.position.set(0, 0, sz);
            animGroup.add(sYoke);

            const sPad = makeMesh(`pipe_saddle_pad_${tag}`, makeRoundedBox(0.24, 0.022, 0.112, 0.005, 1, 2.5), matRubber);
            sPad.position.set(0, -(L.rJacket + 0.004), sz);
            animGroup.add(sPad);

            const uStrap = makeMesh(`pipe_saddle_ustrap_${tag}`, uStrapGeo, matBrass);
            uStrap.position.set(0, 0, sz);
            animGroup.add(uStrap);

            for (const sx of [-1, 1]) {
                const aBolt = makeMesh(`pipe_saddle_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, anchorBoltGeo, matBrass);
                aBolt.position.set(sx * 0.195, L.saddleFloorY + 0.048, sz);
                animGroup.add(aBolt);
            }
        }
        saddleBaseGeo.dispose();
        yokeGeo.dispose();
        uStrapGeo.dispose();
        anchorBoltGeo.dispose();
    }

    // Standard modular pipe_port sockets at both flanged ends
    addSocket('port_a', animGroup, [0, 0, -L.halfLen], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfLen], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    // Analytical colliders for physics & layout
    addAutoCollider(jacketMesh, { name: 'col_pipe_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_valve_wheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}