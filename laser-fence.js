// Asset: laser_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m sci-fi laser barrier segment with twin armored emitter pylons, recessed bays, and configurable top hardware.

export const meta = {
    id: 'laser_fence',
    name: 'Sci-Fi Laser Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'energy_barrier', 'perimeter_security'],
    sceneTags: ['scifi', 'laser', 'fence', 'barrier', 'security', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_hazard', options: ['industrial_hazard', 'cyber_sec', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        beamCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        topCapStyle: { type: 'select', group: 'structure', default: 'beacon_cap', options: ['beacon_cap', 'angled_shroud', 'overhead_gantry'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Hazard Laser Barrier',
            values: { colorway: 'industrial_hazard', accentColor: '', fenceHeight: 2.2, beamCount: 4, topCapStyle: 'beacon_cap', nightMode: false }
        },
        compact_min: {
            label: 'Low Cleanroom Guard',
            values: { colorway: 'cleanroom_white', accentColor: '', fenceHeight: 1.6, beamCount: 2, topCapStyle: 'angled_shroud', nightMode: false }
        },
        grand_max: {
            label: 'Heavy Security Gantry',
            values: { colorway: 'cyber_sec', accentColor: '', fenceHeight: 2.8, beamCount: 6, topCapStyle: 'overhead_gantry', nightMode: false }
        },
        night_or_state: {
            label: 'Red Alert Night Fence',
            values: { colorway: 'cyber_sec', accentColor: '#FF2A55', fenceHeight: 2.2, beamCount: 5, topCapStyle: 'beacon_cap', nightMode: true }
        },
        alt_silhouette: {
            label: 'Cyan Portal Barrier',
            values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', fenceHeight: 2.4, beamCount: 3, topCapStyle: 'overhead_gantry', nightMode: false }
        }
    },
    relatedAssets: ['security_laser_gate', 'perimeter_cctv_pylon', 'hazard_concrete_bollard', 'scifi_power_junction_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_hazard', 'cyber_sec', 'cleanroom_white'], 'industrial_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.6, 2.8, 2.2);
    const beamCount = clampInt(options.beamCount, 2, 6, 4);
    const topCapStyle = pick(options.topCapStyle, ['beacon_cap', 'angled_shroud', 'overhead_gantry'], 'beacon_cap');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, beamCount, topCapStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_hazard: {
            plinth: '#69727E',
            armor: '#D69A2D',
            trim: '#353C46',
            metal: '#A6B3C2',
            glass: '#9BDDF5',
            laser: '#FF3B4E',
            beacon: '#FF9E2C'
        },
        cyber_sec: {
            plinth: '#4C5462',
            armor: '#2D3648',
            trim: '#1E2430',
            metal: '#9BA9BC',
            glass: '#8FD3F4',
            laser: '#00E5FF',
            beacon: '#00E5FF'
        },
        cleanroom_white: {
            plinth: '#8C95A2',
            armor: '#E6ECF2',
            trim: '#4D5868',
            metal: '#BCC7D4',
            glass: '#A8E2F8',
            laser: '#00D8A8',
            beacon: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
    const laserHex = resolveHex(accentColor, pal.laser);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.24,
        plinthD: 0.34,
        pylonX: 0.83,
        pylonW: 0.26,
        pylonD: 0.24,
        bootW: 0.31,
        bootH: 0.22,
        bootD: 0.30,
        pylonH: fenceHeight - 0.34,
        beamSpanMinY: 0.52,
        beamSpanMaxY: fenceHeight - 0.32,
        rBeam: 0.014,
        rNozzle: 0.036,
        rPipe: 0.022,
        rBolt: 0.016,
        rBeacon: 0.056,
        smoothness: roleProfile.smoothness || 2.4,
        bevelSeg: roleProfile.bevelSegments || 2
    });

    const matPlinth = makeMat('mat_fence_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.fenceH]
    });
    const matArmor = makeMat('mat_fence_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.fenceH]
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.62,
        metalness: 0.08,
        aoYRange: [0, L.fenceH]
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matLaser = makeMat('mat_fence_laser', 'emissive_core', {
        color: laserHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: laserHex,
        emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: laserHex,
        dayEmissiveIntensity: 0.85,
        nightEmissive: laserHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matLaser, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matBeacon, { pulseHz: 1.1, pulseAmpRange: [0.65, 1.25] });

    const decalHazard = makeCanvasDecal('decal_fence_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#252B34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A922';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.72, 0);
            ctx.lineTo(sx + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
        ctx.strokeStyle = '#E5A922';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.24 + 3, h * 0.16 + 3, w * 0.52 - 6, h * 0.68 - 6);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LASER BARRIER', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.06, transparent: false });

    const decalControl = makeCanvasDecal('decal_fence_control', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0D2936';
        ctx.fillRect(16, 16, w - 32, h * 0.40);
        ctx.strokeStyle = laserHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h * 0.40 - 4);
        ctx.fillStyle = laserHex;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACTIVE', w * 0.5, 16 + h * 0.20, w - 48);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r === 2 && c === 2) ? '#E5A922' : '#3C4A5E';
                ctx.fillRect(28 + c * 68, h * 0.52 + r * 36, 54, 26);
            }
        }
    }, {
        width: 256,
        height: 256,
        roughness: 0.22,
        metalness: 0.08,
        transparent: false,
        emissive: laserHex,
        emissiveIntensity: nightMode ? 0.85 : 0.28,
        dayEmissive: laserHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: laserHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
        const lHex = rHex(applied.accentColor, p.laser);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_plinth) matByName.mat_fence_plinth.color.set(p.plinth);
        if (matByName.mat_fence_armor) matByName.mat_fence_armor.color.set(p.armor);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_laser) {
            matByName.mat_fence_laser.color.set(lHex);
            setDayEmissive(matByName.mat_fence_laser, lHex, 0.85);
            setNightEmissive(matByName.mat_fence_laser, lHex, 1.75);
        }
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon, bHex, 0.55);
            setNightEmissive(matByName.mat_fence_beacon, bHex, 1.65);
        }
        if (matByName.decal_fence_control) {
            setDayEmissive(matByName.decal_fence_control, lHex, 0.28);
            setNightEmissive(matByName.decal_fence_control, lHex, 0.85);
        }
    });

    const baseCurbGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, {
        segments: L.bevelSeg,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const baseCurb = markNamedPart(makeMesh('fence_base_curb', baseCurbGeo, matPlinth));
    baseCurb.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(baseCurb);
    baseCurbGeo.dispose();

    const troughGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42, 0.064, 0.16, 0.010, L.bevelSeg, L.smoothness));
    const baseTrough = markNamedPart(makeMesh('base_cable_trough', troughGeo, matTrim));
    baseTrough.position.set(0, L.plinthH + 0.018, 0);
    animGroup.add(baseTrough);
    troughGeo.dispose();

    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, 1.56, 10);
    pipeGeo.rotateZ(Math.PI * 0.5);
    for (const [pi, pz] of [-0.044, 0.044].entries()) {
        const pipe = makeMesh(`base_conduit_pipe_${pi + 1}`, pipeGeo, matMetal);
        pipe.position.set(0, L.plinthH + 0.056, pz);
        animGroup.add(pipe);
    }
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.048, 0.18, 0.008, 1, 2.5));
    for (const [ci, cx] of [-0.42, 0.0, 0.42].entries()) {
        const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matTrim);
        clampMesh.position.set(cx, L.plinthH + 0.058, 0);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.014, L.bevelSeg, L.smoothness));
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.018, {
        segments: L.bevelSeg,
        smoothness: L.smoothness,
        taper: 0.90,
        taperAnchor: 'bottom'
    }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.036, 0.072, L.pylonD + 0.036, 0.012, L.bevelSeg, L.smoothness));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.14, L.pylonD * 0.72, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    const emitterBayH = Math.max(0.55, L.beamSpanMaxY - L.beamSpanMinY + 0.20);
    const emitterBayY = (L.beamSpanMinY + L.beamSpanMaxY) * 0.5;
    const nozzleGeo = makeLatheProfile([
        [0, 0.0],
        [L.rNozzle * 1.15, 0.0],
        [L.rNozzle * 1.15, 0.026],
        [L.rNozzle * 0.88, 0.038],
        [L.rNozzle * 0.88, 0.072],
        [L.rNozzle * 0.64, 0.088],
        [0, 0.088]
    ], 12);
    const lensGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBeam * 1.45, 0.0],
        [L.rBeam * 1.45, 0.018],
        [0, 0.024]
    ], 10);

    const pylonBaseY = L.plinthH - 0.02;
    const pylonTopY = pylonBaseY + L.pylonH;
    const ventH = Math.min(0.46, L.pylonH * 0.28);

    let rightPylonMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;

        const boot = markNamedPart(makeMesh(`pylon_boot_${tag}`, bootGeo, matTrim));
        boot.position.set(px, L.plinthH + L.bootH * 0.5 - 0.02, 0);
        animGroup.add(boot);

        for (const bz of [-0.11, 0.11]) {
            const bolt = makeMesh(`pylon_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(px - sgn * 0.11, L.plinthH + L.bootH - 0.014, bz);
            animGroup.add(bolt);
        }

        const pylon = markNamedPart(makeMesh(`pylon_body_${tag}`, pylonGeo, matArmor));
        pylon.position.set(px, pylonBaseY + L.pylonH * 0.5, 0);
        animGroup.add(pylon);
        if (sgn < 0) rightPylonMesh = pylon;

        const topCollar = makeMesh(`pylon_top_collar_${tag}`, collarGeo, matTrim);
        topCollar.position.set(px, pylonTopY - 0.036, 0);
        animGroup.add(topCollar);

        for (const [ri, frac] of [0.34, 0.68].entries()) {
            const rib = makeMesh(`pylon_outer_rib_${tag}_${ri + 1}`, ribGeo, matTrim);
            rib.position.set(px + sgn * (L.pylonW * 0.5 + 0.008), pylonBaseY + L.pylonH * frac, 0);
            animGroup.add(rib);
        }

        const bayGeo = makeRecessedPanel(0.056, emitterBayH, 0.145, 0.024, 0.022, 0.008, {
            upAxis: sgn > 0 ? '-x' : '+x'
        });
        const bay = markNamedPart(makeMesh(`pylon_emitter_bay_${tag}`, bayGeo, matTrim));
        bay.position.set(px - sgn * (L.pylonW * 0.5 - 0.008), emitterBayY, 0);
        animGroup.add(bay);
        bayGeo.dispose();

        const ventGeo = makeRecessedPanel(0.16, ventH, 0.052, 0.022, 0.020, 0.008, { upAxis: '-z' });
        const vent = markNamedPart(makeMesh(`pylon_rear_vent_${tag}`, ventGeo, matTrim));
        vent.position.set(px, pylonBaseY + L.pylonH * 0.56, -(L.pylonD * 0.5 + 0.010));
        animGroup.add(vent);
        ventGeo.dispose();

        for (let lv = 0; lv < 3; lv++) {
            const louver = makeMesh(`pylon_louver_${tag}_${lv + 1}`, makeRoundedBox(0.11, 0.018, 0.022, 0.004, 1, 2.5), matMetal);
            louver.position.set(px, pylonBaseY + L.pylonH * 0.56 + (lv - 1) * (ventH * 0.24), -(L.pylonD * 0.5 + 0.022));
            animGroup.add(louver);
        }
    }

    const ctrlH = 0.30;
    const ctrlW = 0.19;
    const ctrlD = 0.068;
    const ctrlY = Math.min(1.22, pylonBaseY + L.pylonH * 0.54);
    const ctrlBoxGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.022, 0.022, 0.008, { upAxis: '+z' });
    const ctrlBox = markNamedPart(makeMesh('security_control_box', ctrlBoxGeo, matTrim));
    ctrlBox.position.set(-L.pylonX, ctrlY, L.pylonD * 0.5 + ctrlD * 0.5 - 0.015);
    animGroup.add(ctrlBox);
    ctrlBoxGeo.dispose();

    mountSurfaceDecal('decal_control_screen', ctrlBox, decalControl, [ctrlW - 0.052, ctrlH - 0.052], {
        face: '+z',
        surfaceOffset: 0.004,
        insideRecess: true,
        recessDepth: 0.022
    });

    const juncBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.072, 0.012, L.bevelSeg, L.smoothness));
    const juncBox = markNamedPart(makeMesh('rear_power_junction', juncBoxGeo, matArmor));
    juncBox.position.set(L.pylonX, pylonBaseY + 0.34, -(L.pylonD * 0.5 + 0.024));
    animGroup.add(juncBox);
    juncBoxGeo.dispose();

    const cableGeo = makeTaperedTube([
        [L.pylonX, pylonBaseY + 0.22, -(L.pylonD * 0.5 + 0.03)],
        [L.pylonX - 0.05, pylonBaseY + 0.10, -(L.pylonD * 0.5 + 0.05)],
        [L.pylonX - 0.14, L.plinthH + 0.04, -0.05]
    ], 0.016, 10, 8);
    const rearCable = makeMesh('rear_power_cable', cableGeo, matMetal);
    animGroup.add(rearCable);
    cableGeo.dispose();

    const nozzleBaseX = L.pylonX - L.pylonW * 0.5 + 0.012;
    const beamSpanLen = (nozzleBaseX - 0.068) * 2.0;
    const beamGeo = new THREE.CylinderGeometry(L.rBeam, L.rBeam, beamSpanLen, 10);
    beamGeo.rotateZ(Math.PI * 0.5);

    for (let i = 0; i < beamCount; i++) {
        const frac = beamCount === 1 ? 0.5 : i / (beamCount - 1);
        const by = L.beamSpanMinY + frac * (L.beamSpanMaxY - L.beamSpanMinY);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nozzle = makeMesh(`emitter_nozzle_${tag}_${i + 1}`, nozzleGeo, matMetal);
            nozzle.position.set(sgn * nozzleBaseX, by, 0);
            nozzle.rotation.z = sgn * Math.PI * 0.5;
            animGroup.add(nozzle);

            const lens = makeMesh(`emitter_lens_${tag}_${i + 1}`, lensGeo, matLaser, false);
            lens.position.set(sgn * (nozzleBaseX - 0.082), by, 0);
            lens.rotation.z = sgn * Math.PI * 0.5;
            animGroup.add(lens);
        }

        const beam = markNamedPart(makeMesh(`laser_beam_${i + 1}`, beamGeo, matLaser, false));
        beam.position.set(0, by, 0);
        animGroup.add(beam);
    }

    bootGeo.dispose();
    pylonGeo.dispose();
    collarGeo.dispose();
    ribGeo.dispose();
    boltGeo.dispose();
    nozzleGeo.dispose();
    lensGeo.dispose();
    beamGeo.dispose();

    let corePivotPos = [-L.pylonX, pylonTopY + 0.12, 0];

    if (topCapStyle === 'beacon_cap') {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.075, 0.26, 0.014, L.bevelSeg, L.smoothness));
        const domeGeo = makeLatheProfile([
            [0, 0.0],
            [L.rBeacon, 0.0],
            [L.rBeacon, 0.055],
            [L.rBeacon * 0.78, 0.095],
            [L.rBeacon * 0.35, 0.115],
            [0, 0.120]
        ], 14);
        const guardGeo = makeTaperedTube([
            [-0.085, -0.01, 0],
            [-0.085, 0.10, 0],
            [0, 0.145, 0],
            [0.085, 0.10, 0],
            [0.085, -0.01, 0]
        ], 0.010, 12, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`pylon_cap_${tag}`, capGeo, matTrim));
            cap.position.set(sgn * L.pylonX, pylonTopY + 0.025, 0);
            animGroup.add(cap);

            const dome = makeMesh(`beacon_dome_${tag}`, domeGeo, matGlass, false);
            dome.position.set(sgn * L.pylonX, pylonTopY + 0.058, 0);
            animGroup.add(dome);

            const guard = makeMesh(`beacon_guard_${tag}`, guardGeo, matMetal);
            guard.position.set(sgn * L.pylonX, pylonTopY + 0.055, 0);
            animGroup.add(guard);

            if (sgn > 0) {
                const leftCore = makeMesh('beacon_core_l', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matBeacon, false);
                leftCore.position.set(L.pylonX, pylonTopY + 0.115, 0);
                animGroup.add(leftCore);
            }
        }
        corePivotPos = [-L.pylonX, pylonTopY + 0.115, 0];
        capGeo.dispose();
        domeGeo.dispose();
        guardGeo.dispose();
    } else if (topCapStyle === 'angled_shroud') {
        const shroudPts = [
            [-0.14, 0.0],
            [0.14, 0.0],
            [0.10, 0.17],
            [-0.18, 0.11]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.24, 0.012, {
            axis: 'z',
            cornerRadius: 0.014
        }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shroud = markNamedPart(makeMesh(`pylon_shroud_${tag}`, shroudGeo, matArmor));
            shroud.position.set(sgn * L.pylonX, pylonTopY - 0.012, 0);
            if (sgn < 0) shroud.rotation.y = Math.PI;
            animGroup.add(shroud);

            const strip = makeMesh(`shroud_status_strip_${tag}`, makeRoundedBox(0.14, 0.026, 0.034, 0.006, 1, 2.5), matBeacon, false);
            strip.position.set(sgn * (L.pylonX - 0.02), pylonTopY + 0.068, 0.12);
            animGroup.add(strip);
        }
        corePivotPos = [-L.pylonX, pylonTopY + 0.095, 0];
        shroudGeo.dispose();
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.27, 0.08, 0.25, 0.012, L.bevelSeg, L.smoothness));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`gantry_cap_${tag}`, capGeo, matTrim));
            cap.position.set(sgn * L.pylonX, pylonTopY + 0.028, 0);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const gantryBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.14, 0.21, 0.016, L.bevelSeg, L.smoothness));
        const gantryBeam = markNamedPart(makeMesh('overhead_gantry_beam', gantryBeamGeo, matArmor));
        gantryBeam.position.set(0, pylonTopY + 0.115, 0);
        animGroup.add(gantryBeam);
        gantryBeamGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.11, 0.25, 0.014, L.bevelSeg, L.smoothness));
        const pod = markNamedPart(makeMesh('gantry_emitter_pod', podGeo, matTrim));
        pod.position.set(0, pylonTopY + 0.125, 0);
        animGroup.add(pod);
        podGeo.dispose();

        const lensRing = makeMesh('gantry_lens_housing', makeRoundedBox(0.16, 0.036, 0.16, 0.008, 1, 2.5), matMetal);
        lensRing.position.set(0, pylonTopY + 0.056, 0);
        animGroup.add(lensRing);

        corePivotPos = [0, pylonTopY + 0.125, 0];
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePivotPos, {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const coreCrystal = markNamedPart(makeMesh('energy_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.038, 0)), matBeacon, false));
    corePivot.add(coreCrystal);

    mountSurfaceDecal('decal_curb_hazard_front', baseCurb, decalHazard, [1.26, 0.15], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_curb_hazard_back', baseCurb, decalHazard, [1.26, 0.15], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    if (rightPylonMesh) {
        addAutoCollider(baseCurb, { name: 'col_fence_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    addAutoCollider(animGroup, { name: 'col_fence_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_emitter', animGroup, [0, (L.beamSpanMinY + L.beamSpanMaxY) * 0.5, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}