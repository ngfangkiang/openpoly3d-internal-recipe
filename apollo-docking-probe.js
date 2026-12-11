// Asset: apollo_docking_probe | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Apollo Command Module Probe-and-Drogue Docking Mechanism with Telescoping Capture Head & 120° Shock-Attenuating Tripod Pistons.

export const meta = {
    id: 'apollo_docking_probe',
    name: 'Apollo Docking Probe',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'prismatic_probe'],
    sceneTags: ['apollo', 'docking', 'probe', 'spacecraft', 'aerospace', 'nasa', 'machinery', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_titanium', options: ['apollo_titanium', 'lunar_gold', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendAmount: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasThermalShroud: { type: 'boolean', group: 'structure', default: true },
        hasAlignmentTarget: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Titanium Probe', values: { colorway: 'apollo_titanium', accentColor: '', extendAmount: 0.45, hasThermalShroud: true, hasAlignmentTarget: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Retracted Probe', values: { colorway: 'orbital_white', accentColor: '', extendAmount: 0.0, hasThermalShroud: false, hasAlignmentTarget: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Capture Extension', values: { colorway: 'lunar_gold', accentColor: '', extendAmount: 1.0, hasThermalShroud: true, hasAlignmentTarget: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Orbital Night Docking', values: { colorway: 'apollo_titanium', accentColor: '#00E5FF', extendAmount: 0.65, hasThermalShroud: true, hasAlignmentTarget: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lunar Gold Clean', values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', extendAmount: 0.8, hasThermalShroud: true, hasAlignmentTarget: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['apollo_docking_drogue', 'lunar_module_hatch', 'command_module_console', 'orbital_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_titanium', 'lunar_gold', 'orbital_white'], 'apollo_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.45);
    const hasThermalShroud = options.hasThermalShroud !== undefined ? Boolean(options.hasThermalShroud) : true;
    const hasAlignmentTarget = options.hasAlignmentTarget !== undefined ? Boolean(options.hasAlignmentTarget) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extendAmount, hasThermalShroud, hasAlignmentTarget, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_titanium: { housing: '#3B434F', titanium: '#C4CFD9', ceramic: '#E8EDF2', kapton: '#D4A24C', base: '#252A33', glow: '#00E5FF' },
        lunar_gold: { housing: '#363B44', titanium: '#D6C8A8', ceramic: '#F0E6D2', kapton: '#E0A83A', base: '#23262E', glow: '#FF9E2C' },
        orbital_white: { housing: '#4A5564', titanium: '#DCE4EC', ceramic: '#F4F7FA', kapton: '#C89B4B', base: '#282E38', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.24 * S,
        baseH: 0.14 * S,
        baseD: 1.12 * S,
        axleY: 0.72 * S,
        ringZ: -0.36 * S,
        gearZ: -0.24 * S,
        rRing: 0.50 * S,
        rGear: 0.43 * S,
        rClevis: 0.465 * S,
        rBarrel: 0.115 * S,
        rInnerShaft: 0.082 * S,
        rSpider: 0.145 * S,
        rHead: 0.132 * S,
        probeRestZ: 0.04 * S,
        slideZ: (extendAmount - 0.45) * 0.24 * S,
        probeBodyLen: 0.56 * S,
        rBottle: 0.056 * S,
        rGauge: 0.105 * S,
        hasThermalShroud: hasThermalShroud ? 1 : 0,
        hasAlignmentTarget: hasAlignmentTarget ? 1 : 0
    });

    const matBase = makeMat('mat_probe_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_probe_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matTitanium = makeMat('mat_probe_titanium', 'metal_hardware', {
        color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCeramic = makeMat('mat_probe_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.46, metalness: 0.06, weathering: roleProfile.weatheringPreset
    });
    const matKapton = makeMat('mat_probe_kapton', 'secondary_trim', {
        color: pal.kapton, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'cloth_fold'
    });
    const matLockRing = makeMat('mat_probe_lock_ring', 'metal_hardware', {
        color: pal.kapton, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCaptureHead = makeMat('mat_probe_capture_head', 'metal_hardware', {
        color: pal.titanium, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_probe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_probe_base) matByName.mat_probe_base.color.set(p.base);
        if (matByName.mat_probe_housing) matByName.mat_probe_housing.color.set(p.housing);
        if (matByName.mat_probe_titanium) matByName.mat_probe_titanium.color.set(p.titanium);
        if (matByName.mat_probe_ceramic) matByName.mat_probe_ceramic.color.set(p.ceramic);
        if (matByName.mat_probe_kapton) matByName.mat_probe_kapton.color.set(p.kapton);
        if (matByName.mat_probe_lock_ring) matByName.mat_probe_lock_ring.color.set(p.kapton);
        if (matByName.mat_probe_capture_head) matByName.mat_probe_capture_head.color.set(p.titanium);
        if (matByName.mat_probe_beacon) {
            matByName.mat_probe_beacon.color.set(g);
            setDayEmissive(matByName.mat_probe_beacon, g, 0.30);
            setNightEmissive(matByName.mat_probe_beacon, g, 1.55);
        }
    });

    // 1. Ground Support Cradle Base & Corner Tie-Downs
    const baseSlab = markNamedPart(makeMesh(
        'probe_cradle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.55)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.14 * S);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.baseW * 0.43);
            const fz = -0.14 * S + sz * (L.baseD * 0.42);
            const foot = makeMesh(`probe_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHousing);
            foot.position.set(fx, L.baseH + 0.018 * S, fz);
            const bolt = makeMesh(`probe_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTitanium);
            bolt.position.set(fx, L.baseH + 0.038 * S, fz);
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // Twin vertical cradle stanchions holding the docking tunnel ring
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.22 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const stanchion = markNamedPart(makeMesh(`probe_cradle_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matHousing));
        stanchion.position.set(sx * 0.34 * S, L.baseH + 0.16 * S, L.ringZ);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    // Forward telemetry control console mounted on base front
    const consoleBox = markNamedPart(makeMesh(
        'probe_telemetry_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.20 * S, 0.24 * S, 0.03 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' })),
        matHousing
    ));
    consoleBox.position.set(0, L.baseH + 0.095 * S, 0.24 * S);
    animGroup.add(consoleBox);

    const matStatusScreen = makeCanvasDecal('mat_probe_status_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CSM DOCKING PROBE', w * 0.5, 68, w - 44);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('N2 PRESS: 3000 PSI', w * 0.5, 118, w - 44);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillText('CAPTURE: ARMED', w * 0.5, 162, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(42, 184, w - 84, 16);
    }, {
        width: 512, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('probe_telemetry_decal', consoleBox, matStatusScreen, [0.38 * S, 0.135 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Apollo Forward Docking Tunnel Bulkhead Ring (Static Host)
    const ringProfile = [
        [0, -0.10 * S],
        [L.rRing, -0.10 * S],
        [L.rRing + 0.025 * S, -0.06 * S],
        [L.rRing + 0.025 * S, 0.05 * S],
        [L.rRing - 0.01 * S, 0.085 * S],
        [L.rRing - 0.09 * S, 0.085 * S],
        [L.rRing - 0.11 * S, 0.03 * S],
        [0.14 * S, 0.03 * S],
        [0.14 * S, -0.04 * S],
        [0, -0.04 * S]
    ];
    const tunnelRingGeo = makeLatheProfile(ringProfile, 24);
    tunnelRingGeo.rotateX(Math.PI * 0.5);
    const tunnelRing = markNamedPart(makeMesh('probe_tunnel_ring', tunnelRingGeo, matCeramic));
    tunnelRing.position.set(0, L.axleY, L.ringZ);
    animGroup.add(tunnelRing);

    // 12 Perimeter Apollo Hard-Dock Capture Latches around outer rim
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.14 * S, 0.010 * S, 1, 2.6));
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const latch = makeMesh(`probe_ring_latch_${i + 1}`, latchGeo, i % 3 === 0 ? matKapton : matHousing);
        latch.position.set(Math.cos(ang) * (L.rRing + 0.012 * S), L.axleY + Math.sin(ang) * (L.rRing + 0.012 * S), L.ringZ);
        latch.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(latch);
    }
    latchGeo.dispose();

    // 3 Localized Docking Alignment Index Beacons on Ring Perimeter
    const beaconPodGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 10);
    beaconPodGeo.rotateX(Math.PI * 0.5);
    const beaconLensGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (let b = 0; b < 3; b++) {
        const ang = Math.PI * 0.5 + b * ((Math.PI * 2) / 3) + Math.PI / 3;
        const bx = Math.cos(ang) * (L.rRing - 0.035 * S);
        const by = L.axleY + Math.sin(ang) * (L.rRing - 0.035 * S);
        const pod = makeMesh(`probe_beacon_pod_${b + 1}`, beaconPodGeo, matHousing);
        pod.position.set(bx, by, L.ringZ + 0.08 * S);
        const lens = makeMesh(`probe_beacon_lens_${b + 1}`, beaconLensGeo, matGlow, false);
        lens.position.set(bx, by, L.ringZ + 0.114 * S);
        animGroup.add(pod, lens);
    }
    beaconPodGeo.dispose();
    beaconLensGeo.dispose();

    // 3. Rotating Outer Locking Ring Gear (rotary_mechanism primary Z-axis rotary pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'locking_ring', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogPts = makeCogPoints(18, L.rGear, L.rGear * 0.88, 0.45);
    const holePts = [];
    for (let h = 0; h < 20; h++) {
        const a = (h / 20) * Math.PI * 2;
        holePts.push([Math.cos(a) * (L.rGear * 0.70), Math.sin(a) * (L.rGear * 0.70)]);
    }
    const lockGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.055 * S, 0.010 * S, {
        axis: 'z', bevelSegments: 1, holes: [holePts]
    }));
    ringOuterPivot.add(markNamedPart(makeMesh('probe_locking_ring_gear', lockGearGeo, matLockRing)));
    lockGearGeo.dispose();

    // 4. Central Stationary Guide Barrel & Rear Tunnel Manifold (Back-3/4 Polish)
    const guideBarrelGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rBarrel + 0.035 * S, -0.14 * S],
        [L.rBarrel + 0.035 * S, -0.06 * S],
        [L.rBarrel, -0.04 * S],
        [L.rBarrel, 0.30 * S],
        [L.rBarrel + 0.018 * S, 0.32 * S],
        [L.rBarrel + 0.018 * S, 0.36 * S],
        [0, 0.36 * S]
    ], 18);
    guideBarrelGeo.rotateX(Math.PI * 0.5);
    const guideBarrel = markNamedPart(makeMesh('probe_guide_barrel', guideBarrelGeo, matHousing));
    guideBarrel.position.set(0, L.axleY, L.ringZ + 0.08 * S);
    animGroup.add(guideBarrel);

    // Rear Hatch Manifold & Circular Pressure Gauge (-Z face)
    const rearCapGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.24 * S, -0.09 * S],
        [0.27 * S, -0.05 * S],
        [0.27 * S, 0.02 * S],
        [0, 0.02 * S]
    ], 18);
    rearCapGeo.rotateX(Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('probe_rear_manifold_cap', rearCapGeo, matHousing));
    rearCap.position.set(0, L.axleY, L.ringZ - 0.11 * S);
    animGroup.add(rearCap);

    const gaugePodGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rGauge, -0.055 * S],
        [L.rGauge + 0.014 * S, -0.042 * S],
        [L.rGauge + 0.014 * S, 0.02 * S],
        [0, 0.02 * S]
    ], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('probe_rear_gauge_pod', gaugePodGeo, matTitanium));
    gaugePod.position.set(0, L.axleY, L.ringZ - 0.20 * S);
    animGroup.add(gaugePod);

    const matPressureDial = makeCanvasDecal('mat_probe_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 12; t++) {
            const a = -Math.PI * 0.75 + (t / 11) * Math.PI * 1.5;
            ctx2d.strokeStyle = t > 8 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('N2 BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('probe_rear_pressure_gauge', gaugePod, matPressureDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin Rear Umbilical Braided Conduits (Back-3/4 + Side Detail)
    for (const sx of [-1, 1]) {
        const hoseGeo = makeTaperedTube([
            [sx * 0.22 * S, L.axleY - 0.02 * S, L.ringZ - 0.14 * S],
            [sx * 0.42 * S, L.axleY - 0.08 * S, L.ringZ - 0.18 * S],
            [sx * 0.48 * S, L.axleY - 0.02 * S, L.ringZ - 0.06 * S]
        ], 0.026 * S, 10, 8);
        animGroup.add(makeMesh(`probe_rear_conduit_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matKapton));
        hoseGeo.dispose();
    }

    // Side Umbilical Quick-Disconnect Flange (+X side)
    const sidePortGeo = makeLatheProfile([
        [0.045 * S, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
        [0.072 * S, 0.032 * S], [0.072 * S, 0.11 * S], [0.045 * S, 0.11 * S]
    ], 12);
    const sidePort = markNamedPart(makeMesh('probe_umbilical_port', sidePortGeo, matHousing));
    sidePort.rotation.z = -Math.PI * 0.5;
    sidePort.position.set(L.rRing - 0.02 * S, L.axleY, L.ringZ);
    animGroup.add(sidePort);
    sidePortGeo.dispose();

    // 5. Telescoping Probe Slide Assembly (Prismatic Slide Pivot + Zeroed Offset)
    const probeSlidePivot = markNamedPart(mountPivotAtLocal('probe_slide_pivot', animGroup, [0, L.axleY, L.probeRestZ], {
        role: 'probe_extension', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.14 * S, 0.16 * S] },
        defaultOpenRatio: extendAmount
    }));
    const probeSlideOffset = makeOffsetGroup(probeSlidePivot, 'probe_slide_offset', [0, 0, 0], [0, 0, L.slideZ]);

    const innerShaftGeo = makeLatheProfile([
        [0, -0.30 * S],
        [L.rInnerShaft, -0.30 * S],
        [L.rInnerShaft, L.probeBodyLen],
        [0.056 * S, L.probeBodyLen + 0.06 * S],
        [0, L.probeBodyLen + 0.06 * S]
    ], 16);
    innerShaftGeo.rotateX(Math.PI * 0.5);
    const innerShaft = markNamedPart(makeMesh('probe_telescoping_shaft', innerShaftGeo, matTitanium));
    probeSlideOffset.add(innerShaft);

    // Central Spider Hub Collar (Receives the 3 Tripod Pitch Arms)
    const spiderHubGeo = makeLatheProfile([
        [0, 0.16 * S],
        [L.rSpider, 0.16 * S],
        [L.rSpider + 0.018 * S, 0.21 * S],
        [L.rSpider + 0.018 * S, 0.31 * S],
        [L.rSpider, 0.35 * S],
        [0, 0.35 * S]
    ], 18);
    spiderHubGeo.rotateX(Math.PI * 0.5);
    const spiderHub = markNamedPart(makeMesh('probe_spider_hub', spiderHubGeo, matHousing));
    probeSlideOffset.add(spiderHub);

    // Optional Gold Kapton Thermal Shroud & Twin N2 Retraction Bottles
    if (hasThermalShroud) {
        const shroudGeo = makeLatheProfile([
            [0, -0.02 * S],
            [L.rInnerShaft + 0.032 * S, -0.02 * S],
            [L.rInnerShaft + 0.038 * S, 0.06 * S],
            [L.rInnerShaft + 0.032 * S, 0.16 * S],
            [0, 0.16 * S]
        ], 16);
        shroudGeo.rotateX(Math.PI * 0.5);
        probeSlideOffset.add(markNamedPart(makeMesh('probe_kapton_shroud', shroudGeo, matKapton)));

        const bottleGeo = makeLatheProfile([
            [0, -0.11 * S],
            [L.rBottle * 0.72, -0.10 * S],
            [L.rBottle, -0.07 * S],
            [L.rBottle, 0.07 * S],
            [L.rBottle * 0.68, 0.10 * S],
            [0.022 * S, 0.12 * S],
            [0, 0.12 * S]
        ], 14);
        bottleGeo.rotateX(Math.PI * 0.5);
        const strapGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const bottle = markNamedPart(makeMesh(`probe_n2_bottle_${sx > 0 ? 'l' : 'r'}`, bottleGeo, matCeramic));
            bottle.position.set(sx * (L.rInnerShaft + L.rBottle + 0.022 * S), -0.035 * S, 0.06 * S);
            probeSlideOffset.add(bottle);

            const strap = makeMesh(`probe_n2_bracket_${sx > 0 ? 'l' : 'r'}`, strapGeo, matHousing);
            strap.position.set(sx * (L.rInnerShaft + 0.025 * S), -0.035 * S, 0.06 * S);
            probeSlideOffset.add(strap);
        }
        bottleGeo.dispose();
        strapGeo.dispose();
    }

    // 6. Three Iconic 120° Shock-Attenuating Tripod Pitch Arms (Coupled Telescoping Pistons)
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.085 * S, 0.012 * S, 1, 2.5));
    const lugGeo = makeRoundedBox(0.048 * S, 0.056 * S, 0.064 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const clevisPos = [ca * L.rClevis, L.axleY + sa * L.rClevis, L.ringZ + 0.08 * S];
        const clevis = makeMesh(`probe_tripod_clevis_${i + 1}`, clevisGeo, matHousing);
        clevis.position.set(clevisPos[0], clevisPos[1], clevisPos[2]);
        clevis.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clevis);

        const lugPos = [ca * (L.rSpider + 0.01 * S), sa * (L.rSpider + 0.01 * S), 0.26 * S];
        const lug = makeMesh(`probe_spider_lug_${i + 1}`, lugGeo, matTitanium);
        lug.position.set(lugPos[0], lugPos[1], lugPos[2]);
        lug.rotation.z = ang - Math.PI * 0.5;
        probeSlideOffset.add(lug);

        buildTelescopingPiston(
            `tripod_arm_${i + 1}`,
            animGroup, clevisPos,
            probeSlideOffset, lugPos,
            [0.034 * S, 0.022 * S],
            { cylinder: matHousing, rod: matTitanium },
            { embed: 0.02 * S, maxStrokeRatio: 0.72 }
        );
    }
    clevisGeo.dispose();
    lugGeo.dispose();

    // 7. Rotating 3-Toggle Capture Head (Tulip Tip on rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', probeSlideOffset, [0, 0, L.probeBodyLen + 0.04 * S], {
        role: 'capture_head', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const headTulipGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.072 * S, -0.04 * S],
        [0.095 * S, 0.01 * S],
        [L.rHead, 0.075 * S],
        [L.rHead * 0.88, 0.13 * S],
        [0.068 * S, 0.175 * S],
        [0.032 * S, 0.215 * S],
        [0, 0.225 * S]
    ], 18);
    headTulipGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('probe_capture_head_tulip', headTulipGeo, matCaptureHead)));

    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.062 * S, 0.092 * S, 0.008 * S, 1, 2.5));
    for (let t = 0; t < 3; t++) {
        const ang = Math.PI * 0.5 + t * ((Math.PI * 2) / 3);
        const toggle = makeMesh(`probe_capture_toggle_${t + 1}`, toggleGeo, matLockRing);
        toggle.position.set(Math.cos(ang) * (L.rHead * 0.86), Math.sin(ang) * (L.rHead * 0.86), 0.09 * S);
        toggle.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(toggle);
    }
    toggleGeo.dispose();

    const tipLedRingGeo = new THREE.TorusGeometry(0.076 * S, 0.011 * S, 8, 18);
    const tipLedRing = makeMesh('probe_capture_led_ring', tipLedRingGeo, matGlow, false);
    tipLedRing.position.set(0, 0, 0.165 * S);
    rotorPivot.add(tipLedRing);
    tipLedRingGeo.dispose();

    // 8. Optional Asymmetric COAS Alignment Target Mast (Hero Focal Accent, Strictly Outside Sweep Cylinders)
    if (hasAlignmentTarget) {
        const mastBase = [-0.42 * S, L.axleY + 0.34 * S, L.ringZ];
        const mastTop = [-0.56 * S, L.axleY + 0.52 * S, L.ringZ + 0.06 * S];
        const mastStrut = markNamedPart(makeStrutBetween('probe_coas_mast', mastBase, mastTop, [0.022 * S, 0.018 * S], matHousing, { embed: 0.02 * S }));
        animGroup.add(mastStrut);

        const reticleFrame = markNamedPart(makeMesh(
            'probe_coas_reticle_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.16 * S, 0.16 * S, 0.042 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' })),
            matCeramic
        ));
        reticleFrame.position.set(mastTop[0], mastTop[1], mastTop[2]);
        animGroup.add(reticleFrame);

        const crossGeo = makeRoundedBox(0.10 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
        const crossH = makeMesh('probe_coas_cross_h', crossGeo, matHousing);
        crossH.position.set(mastTop[0], mastTop[1], mastTop[2] + 0.015 * S);
        const crossV = makeMesh('probe_coas_cross_v', crossGeo, matHousing);
        crossV.position.set(mastTop[0], mastTop[1], mastTop[2] + 0.015 * S);
        crossV.rotation.z = Math.PI * 0.5;
        const targetDot = makeMesh('probe_coas_target_led', new THREE.SphereGeometry(0.016 * S, 8, 8), matGlow, false);
        targetDot.position.set(mastTop[0], mastTop[1], mastTop[2] + 0.022 * S);
        animGroup.add(crossH, crossV, targetDot);
        crossGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.axleY, L.ringZ - 0.26 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rRing + 0.10 * S, L.axleY, L.ringZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('dock_tip', rotorPivot, [0, 0, 0.225 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_probe_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(tunnelRing, { name: 'col_probe_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([innerShaft, spiderHub], { name: 'col_probe_shaft', type: 'capsule', axis: 'z', parentNode: probeSlideOffset, layer: 'mechanism' });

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