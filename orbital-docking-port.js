// Asset: orbital_docking_port | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'orbital_docking_port',
    name: 'Orbital Docking Port',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_interface'],
    sceneTags: ['space', 'docking', 'airlock', 'scifi', 'machinery', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'orbital_slate', 'hazard_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        latchCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUmbilicalClamps: { type: 'boolean', group: 'structure', default: true },
        hasStatusMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Orbital Port',
            values: { colorway: 'nasa_ceramic', accentColor: '', latchCount: 6, hasUmbilicalClamps: true, hasStatusMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Latch Collar',
            values: { colorway: 'orbital_slate', accentColor: '', latchCount: 4, hasUmbilicalClamps: false, hasStatusMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Latch Transfer Hub',
            values: { colorway: 'hazard_gold', accentColor: '', latchCount: 8, hasUmbilicalClamps: true, hasStatusMast: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Guidance Beacon',
            values: { colorway: 'nasa_ceramic', accentColor: '#00E5FF', latchCount: 6, hasUmbilicalClamps: true, hasStatusMast: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Deep-Space Telemetry Port',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', latchCount: 8, hasUmbilicalClamps: false, hasStatusMast: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'space_cargo_shuttle', 'zero_g_airlock_corridor', 'eva_thruster_pack'],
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

    const colorway = pick(options.colorway, ['nasa_ceramic', 'orbital_slate', 'hazard_gold'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const latchCount = clampInt(options.latchCount, 4, 8, 6);
    const hasUmbilicalClamps = options.hasUmbilicalClamps !== undefined ? Boolean(options.hasUmbilicalClamps) : true;
    const hasStatusMast = options.hasStatusMast !== undefined ? Boolean(options.hasStatusMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, latchCount, hasUmbilicalClamps, hasStatusMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_ceramic: { hull: '#DCE4EC', frame: '#3A414A', ring: '#B8C4D0', latch: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        orbital_slate: { hull: '#5A6574', frame: '#2E343E', ring: '#B8C4D0', latch: '#FF9E2C', base: '#1E222A', glow: '#3FB950' },
        hazard_gold: { hull: '#D4A24C', frame: '#343A44', ring: '#DCE4EC', latch: '#4A5260', base: '#22262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        latchCount,
        hasUmbilicalClamps,
        hasStatusMast,
        baseW: 1.64 * S,
        baseH: 0.20 * S,
        baseD: 1.16 * S,
        portY: 0.82 * S,
        bulkHW: 0.68 * S,
        bulkHH: 0.66 * S,
        bulkD: 0.56 * S,
        bulkZ: -0.06 * S,
        rCollarOuter: 0.52 * S,
        rCollarInner: 0.40 * S,
        rRingOuter: 0.55 * S,
        rRingInner: 0.41 * S,
        rHatch: 0.41 * S,
        rWheel: 0.21 * S,
        rGauge: 0.085 * S,
        rTank: 0.115 * S,
        ringZ: 0.42 * S,
        hatchZ: 0.28 * S,
        wheelZ: 0.37 * S,
        collarFrontZ: 0.53 * S,
        pipeX: 0.82 * S
    });

    const matBase = makeMat('mat_dock_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matRing = makeMat('mat_dock_ring', 'metal_hardware', {
        color: pal.ring,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matLatch = makeMat('mat_dock_latch', 'metal_hardware', {
        color: pal.latch,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_ring) matByName.mat_dock_ring.color.set(p.ring);
        if (matByName.mat_dock_latch) matByName.mat_dock_latch.color.set(p.latch);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.30);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    // ---- 1. Deck Plinth & Structural Cradle ----
    const baseSlab = markNamedPart(makeMesh(
        'dock_deck_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const cradle = markNamedPart(makeMesh(
        'dock_lower_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.28 * S, 0.66 * S, 0.026 * S, 2, 2.5)),
        matFrame
    ));
    cradle.position.set(0, L.baseH + 0.11 * S, L.bulkZ);
    animGroup.add(cradle);

    const anchorBoltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dock_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matLatch);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.015 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const gussetGeo = makeBeveledExtrude(
        [[-0.08 * S, 0], [0.08 * S, 0], [0.05 * S, 0.24 * S], [-0.08 * S, 0.24 * S]],
        0.10 * S,
        0.012 * S,
        { axis: 'z', cornerRadius: 0.01 * S }
    );
    for (const sgn of [-1, 1]) {
        const gusset = makeMesh(`dock_side_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sgn * 0.64 * S, L.baseH - 0.01 * S, L.bulkZ);
        if (sgn < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // ---- 2. Main Octagonal Bulkhead & Front Collar Sleeve ----
    const ch = 0.24 * S;
    const octPts = [
        [-L.bulkHW + ch, -L.bulkHH], [L.bulkHW - ch, -L.bulkHH],
        [L.bulkHW, -L.bulkHH + ch], [L.bulkHW, L.bulkHH - ch],
        [L.bulkHW - ch, L.bulkHH], [-L.bulkHW + ch, L.bulkHH],
        [-L.bulkHW, L.bulkHH - ch], [-L.bulkHW, -L.bulkHH + ch]
    ];
    const bulkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.bulkD, 0.026 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    const bulkhead = markNamedPart(makeMesh('dock_main_bulkhead', bulkGeo, matHull));
    bulkhead.position.set(0, L.portY, L.bulkZ);
    animGroup.add(bulkhead);
    bulkGeo.dispose();

    const collarSleeveGeo = makeLatheProfile([
        [L.rCollarInner, 0.0],
        [L.rCollarOuter, 0.0],
        [L.rCollarOuter, 0.16 * S],
        [L.rCollarOuter - 0.03 * S, 0.20 * S],
        [L.rCollarOuter - 0.03 * S, 0.26 * S],
        [L.rCollarInner, 0.26 * S],
        [L.rCollarInner, 0.0]
    ], 28);
    collarSleeveGeo.rotateX(Math.PI * 0.5);
    const collarSleeve = markNamedPart(makeMesh('dock_collar_sleeve', collarSleeveGeo, matFrame));
    collarSleeve.position.set(0, L.portY, 0.18 * S);
    animGroup.add(collarSleeve);
    collarSleeveGeo.dispose();

    // ---- 3. Recessed Airlock Hatch, Porthole & Energy Core ----
    const hatchGeo = makeLatheProfile([
        [0, 0.0],
        [L.rHatch, 0.0],
        [L.rHatch, 0.08 * S],
        [L.rHatch - 0.04 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 24);
    hatchGeo.rotateX(Math.PI * 0.5);
    const hatchDisc = markNamedPart(makeMesh('dock_airlock_hatch', hatchGeo, matHull));
    hatchDisc.position.set(0, L.portY, L.hatchZ - 0.05 * S);
    animGroup.add(hatchDisc);
    hatchGeo.dispose();

    const portholeFrameGeo = new THREE.TorusGeometry(0.115 * S, 0.020 * S, 8, 20);
    const portholeFrame = makeMesh('dock_porthole_bezel', portholeFrameGeo, matFrame);
    portholeFrame.position.set(0, L.portY, L.hatchZ + 0.052 * S);
    animGroup.add(portholeFrame);
    portholeFrameGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0.0], [0.105 * S, 0.0], [0.105 * S, 0.016 * S], [0, 0.022 * S]
    ], 16);
    glassGeo.rotateX(Math.PI * 0.5);
    const portholeGlass = makeMesh('dock_porthole_glass', glassGeo, matGlass, false);
    portholeGlass.position.set(0, L.portY, L.hatchZ + 0.045 * S);
    animGroup.add(portholeGlass);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.portY, L.hatchZ + 0.036 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 6, 16);
    corePivot.add(makeMesh('dock_seal_core_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    // ---- 4. Rotary Airlock Hatch Wheel (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.portY, L.wheelZ], {
        role: 'hatch_lock_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 20);
    rotorPivot.add(markNamedPart(makeMesh('dock_hatch_wheel_rim', wheelRimGeo, matLatch)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    for (let s = 0; s < 2; s++) {
        const spoke = makeMesh(`dock_hatch_wheel_spoke_${s + 1}`, spokeGeo, matRing);
        spoke.rotation.z = s * Math.PI * 0.5;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const wheelHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.058 * S, -0.05 * S], [0.058 * S, 0.03 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('dock_hatch_wheel_hub', wheelHubGeo, matLatch));
    wheelHubGeo.dispose();

    // ---- 5. Rotary Docking Capture Ring (ring_outer_pivot) ----
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portY, L.ringZ], {
        role: 'docking_capture_ring', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = makeLatheProfile([
        [L.rRingInner, -0.045 * S],
        [L.rRingOuter, -0.045 * S],
        [L.rRingOuter, 0.030 * S],
        [L.rRingOuter - 0.025 * S, 0.048 * S],
        [L.rRingInner + 0.015 * S, 0.048 * S],
        [L.rRingInner, 0.032 * S],
        [L.rRingInner, -0.045 * S]
    ], 32);
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(markNamedPart(makeMesh('dock_capture_ring', outerRingGeo, matRing)));
    outerRingGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.065 * S, 0], [0.065 * S, 0], [0.042 * S, 0.11 * S], [-0.042 * S, 0.11 * S]],
        0.044 * S,
        0.008 * S,
        { axis: 'z', cornerRadius: 0.008 * S }
    ));
    const ledPipGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4);

    for (let i = 0; i < L.latchCount; i++) {
        const ang = (i / L.latchCount) * Math.PI * 2;
        const rPetal = L.rRingInner + 0.055 * S;
        const petal = makeMesh(`dock_capture_petal_${i + 1}`, petalGeo, matLatch);
        petal.position.set(Math.cos(ang) * rPetal, Math.sin(ang) * rPetal, 0.052 * S);
        petal.rotation.z = ang - Math.PI * 0.5;
        petal.rotation.x = 0.24;
        ringPivot.add(petal);

        const pipAng = ang + Math.PI / L.latchCount;
        const rPip = L.rRingInner + 0.072 * S;
        const pip = makeMesh(`dock_ring_led_${i + 1}`, ledPipGeo, matGlow, false);
        pip.position.set(Math.cos(pipAng) * rPip, Math.sin(pipAng) * rPip, 0.048 * S);
        pip.rotation.z = pipAng - Math.PI * 0.5;
        ringPivot.add(pip);
    }
    petalGeo.dispose();
    ledPipGeo.dispose();

    // ---- 6. Side Transfer Pipe Ports (port_a / port_b) ----
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.14 * S],
        [0.138 * S, 0.14 * S],
        [0.138 * S, 0.175 * S],
        [0, 0.175 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`dock_pipe_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bulkHW - 0.03 * S), L.portY, L.bulkZ);
        animGroup.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // ---- 7. Top Inspection Hatch & Grab Rails (Top-Down Polish) ----
    const topHatch = markNamedPart(makeMesh(
        'dock_top_service_hatch',
        makeRoundedBox(0.48 * S, 0.06 * S, 0.34 * S, 0.014 * S, 2, 2.5),
        matFrame
    ));
    topHatch.position.set(-0.08 * S, L.portY + L.bulkHH + 0.02 * S, L.bulkZ - 0.02 * S);
    animGroup.add(topHatch);

    const railGeo = makeTaperedTube([
        [-0.22 * S, 0, 0], [-0.22 * S, 0.07 * S, 0],
        [0.22 * S, 0.07 * S, 0], [0.22 * S, 0, 0]
    ], 0.014 * S, 16, 8);
    const topRail = makeMesh('dock_top_grab_rail', railGeo, matLatch);
    topRail.position.set(-0.08 * S, L.portY + L.bulkHH + 0.04 * S, L.bulkZ - 0.02 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    // ---- 8. Rear Pressurized Dome, Coolant Tanks & Radiator Fins (Back-3/4 Polish) ----
    const domeGeo = makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.48 * S, 0.06 * S],
        [0.43 * S, 0.14 * S],
        [0.32 * S, 0.22 * S],
        [0.16 * S, 0.26 * S],
        [0, 0.27 * S]
    ], 22);
    domeGeo.rotateX(-Math.PI * 0.5);
    const rearDome = markNamedPart(makeMesh('dock_rear_pressure_dome', domeGeo, matFrame));
    rearDome.position.set(0, L.portY, L.bulkZ - L.bulkD * 0.5 + 0.02 * S);
    animGroup.add(rearDome);
    domeGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rTank, -0.22 * S], [L.rTank, 0.22 * S], [0, 0.26 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`dock_rear_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matHull);
        tank.position.set(sgn * 0.50 * S, L.portY - 0.10 * S, L.bulkZ - L.bulkD * 0.5 - 0.07 * S);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const finGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dock_rear_radiator_${f + 1}`, finGeo, matRing);
        fin.position.set(0, L.portY - 0.20 * S + f * 0.13 * S, L.bulkZ - L.bulkD * 0.5 - 0.25 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 9. Front Header Stencil & Circular Pressure Gauge Decals ----
    const headerPlate = markNamedPart(makeMesh(
        'dock_header_plate',
        makeRoundedBox(0.52 * S, 0.12 * S, 0.05 * S, 0.012 * S, 1, 2.5),
        matFrame
    ));
    headerPlate.position.set(0, L.portY + L.bulkHH + 0.05 * S, L.bulkZ + L.bulkD * 0.5 - 0.02 * S);
    animGroup.add(headerPlate);

    const matStencil = makeCanvasDecal('mat_dock_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, 26, h);
        ctx2d.fillRect(w - 26, 0, 26, h);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DOCK 04 // SEAL', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('dock_header_stencil', headerPlate, matStencil, [0.46 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge + 0.016 * S, 0], [L.rGauge + 0.016 * S, 0.06 * S],
        [L.rGauge, 0.072 * S], [0, 0.072 * S]
    ], 18);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('dock_pressure_gauge_pod', gaugePodGeo, matFrame);
    gaugePod.position.set(-0.56 * S, L.portY - 0.36 * S, L.bulkZ + L.bulkD * 0.5 - 0.01 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_dock_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.75, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('dock_pressure_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 10. Structure Knob 1: Umbilical Clamp Pods & Flex Conduits ----
    if (L.hasUmbilicalClamps) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.32 * S, 0.26 * S, 0.022 * S, 2, 2.5));
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.06 * S], [0.024 * S, 0.11 * S], [0, 0.11 * S]
        ], 10);
        nozzleGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(`dock_umbilical_pod_${tag}`, podGeo, matFrame));
            pod.position.set(sgn * 0.72 * S, L.baseH + 0.22 * S, 0.06 * S);
            animGroup.add(pod);

            const nozzle = makeMesh(`dock_umbilical_nozzle_${tag}`, nozzleGeo, matLatch);
            nozzle.position.set(sgn * 0.72 * S, L.baseH + 0.26 * S, 0.18 * S);
            animGroup.add(nozzle);

            const hoseGeo = makeTaperedTube([
                [sgn * 0.72 * S, L.baseH + 0.34 * S, 0.04 * S],
                [sgn * 0.78 * S, L.baseH + 0.48 * S, -0.02 * S],
                [sgn * 0.64 * S, L.baseH + 0.54 * S, -0.06 * S]
            ], 0.024 * S, 12, 8);
            animGroup.add(makeMesh(`dock_umbilical_hose_${tag}`, hoseGeo, matBase));
            hoseGeo.dispose();
        }
        podGeo.dispose();
        nozzleGeo.dispose();
    }

    // ---- 11. Structure Knob 2: Asymmetric Telemetry & Guidance Mast ----
    if (L.hasStatusMast) {
        const mastBase = makeMesh(
            'dock_mast_mount',
            makeRoundedBox(0.14 * S, 0.09 * S, 0.14 * S, 0.014 * S, 1, 2.5),
            matFrame
        );
        mastBase.position.set(0.46 * S, L.portY + L.bulkHH + 0.02 * S, L.bulkZ - 0.08 * S);
        animGroup.add(mastBase);

        const poleGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.022 * S, 0.36 * S], [0, 0.36 * S]
        ], 10);
        const mastPole = markNamedPart(makeMesh('dock_telemetry_mast', poleGeo, matRing));
        mastPole.position.set(0.46 * S, L.portY + L.bulkHH + 0.04 * S, L.bulkZ - 0.08 * S);
        animGroup.add(mastPole);
        poleGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.008 * S], [0.11 * S, 0.036 * S],
            [0.11 * S, 0.048 * S], [0.04 * S, 0.022 * S], [0, 0.016 * S]
        ], 14);
        dishGeo.rotateX(Math.PI * 0.42);
        const dish = makeMesh('dock_telemetry_dish', dishGeo, matHull);
        dish.position.set(0.46 * S, L.portY + L.bulkHH + 0.28 * S, L.bulkZ - 0.02 * S);
        animGroup.add(dish);
        dishGeo.dispose();

        const beacon = makeMesh('dock_guidance_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        beacon.position.set(0.46 * S, L.portY + L.bulkHH + 0.42 * S, L.bulkZ - 0.08 * S);
        animGroup.add(beacon);
    }

    // ---- 12. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.pipeX, L.portY, L.bulkZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipeX, L.portY, L.bulkZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_dock_collar', animGroup, [0, L.portY, L.collarFrontZ], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider([baseSlab, bulkhead, rearDome], { name: 'col_dock_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([collarSleeve, ringPivot], { name: 'col_dock_collar', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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