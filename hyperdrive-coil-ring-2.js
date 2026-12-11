// Asset: hyperdrive_coil_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Counter-rotating concentric warp-coil rings on a grounded gantry cradle with telemetry & cryogenic ports

export const meta = {
    id: 'hyperdrive_coil_ring',
    name: 'Hyperdrive Coil Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['hyperdrive', 'coil', 'ring', 'space', 'scifi', 'reactor', 'machinery', 'warp'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'quantum_gold', 'deep_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasFieldStabilizers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Drive',
            values: { colorway: 'orbital_titanium', accentColor: '', coilCount: 8, hasFieldStabilizers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Coil Core',
            values: { colorway: 'deep_void', accentColor: '', coilCount: 6, hasFieldStabilizers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Coil Array',
            values: { colorway: 'quantum_gold', accentColor: '', coilCount: 12, hasFieldStabilizers: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Active Warp Ignition',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', coilCount: 10, hasFieldStabilizers: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Quantum Ring',
            values: { colorway: 'quantum_gold', accentColor: '#FF3B6B', coilCount: 8, hasFieldStabilizers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_coolant_manifold', 'quantum_nav_beacon', 'starship_docking_pylon', 'plasma_capacitor_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'quantum_gold', 'deep_void'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 6, 12, 8);
    const hasFieldStabilizers = options.hasFieldStabilizers !== undefined ? Boolean(options.hasFieldStabilizers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasFieldStabilizers, nightMode, scale: S });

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
        orbital_titanium: { housing: '#3B4452', ringOuter: '#BCC7D4', ringInner: '#D4A24C', base: '#242932', glow: '#00E5FF' },
        quantum_gold: { housing: '#343A46', ringOuter: '#D9AE5B', ringInner: '#C4CFD9', base: '#21252D', glow: '#FF9E2C' },
        deep_void: { housing: '#2B313E', ringOuter: '#6D7A8E', ringInner: '#B8C4D0', base: '#1B1F27', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasFieldStabilizers: hasFieldStabilizers ? 1 : 0,
        baseW: 2.10 * S,
        baseH: 0.20 * S,
        baseD: 1.24 * S,
        deckTopY: 0.25 * S,
        ringCenterY: 1.32 * S,
        rOuter: 0.82 * S,
        rOuterTube: 0.105 * S,
        rTrack: 0.68 * S,
        rInner: 0.56 * S,
        rInnerTube: 0.068 * S,
        rCore: 0.14 * S,
        stanchionX: 0.84 * S,
        pylonX: 1.24 * S,
        manifoldZ: -0.44 * S,
        decalRes: roleProfile.decalRes || 256
    });

    const matBase = makeMat('mat_hd_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHousing = makeMat('mat_hd_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matRingOuter = makeMat('mat_hd_ring_outer', 'metal_hardware', {
        color: pal.ringOuter,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matRingInner = makeMat('mat_hd_ring_inner', 'secondary_trim', {
        color: pal.ringInner,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matStaticBrass = makeMat('mat_hd_hardware', 'metal_hardware', {
        color: pal.ringInner,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hd_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_hd_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hd_base) matByName.mat_hd_base.color.set(p.base);
        if (matByName.mat_hd_housing) matByName.mat_hd_housing.color.set(p.housing);
        if (matByName.mat_hd_ring_outer) matByName.mat_hd_ring_outer.color.set(p.ringOuter);
        if (matByName.mat_hd_ring_inner) matByName.mat_hd_ring_inner.color.set(p.ringInner);
        if (matByName.mat_hd_hardware) matByName.mat_hd_hardware.color.set(p.ringInner);
        if (matByName.mat_hd_plasma) {
            matByName.mat_hd_plasma.color.set(g);
            setDayEmissive(matByName.mat_hd_plasma, g, 0.35);
            setNightEmissive(matByName.mat_hd_plasma, g, 1.65);
        }
    });

    // ---- 1. Grounded Gantry Plinth & Support Cradle ----
    const basePlinth = markNamedPart(makeMesh(
        'hd_gantry_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = makeMesh(
        'hd_upper_deck_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.20 * S, 0.06 * S, L.baseD - 0.18 * S, 0.018 * S, 2, 2.5)),
        matHousing
    );
    upperDeck.position.set(0, L.baseH + 0.025 * S, 0);
    animGroup.add(upperDeck);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hd_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matStaticBrass);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH - 0.004 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Lower Stator Cradle Arc (supports outer ring via 4 bearing roller blocks)
    const cradleBase = markNamedPart(makeMesh(
        'hd_stator_cradle_block',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 0.46 * S, 0.03 * S, 2, 2.55)),
        matHousing
    ));
    cradleBase.position.set(0, L.deckTopY + 0.11 * S, 0);
    animGroup.add(cradleBase);

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.66 * S, 0.36 * S, 0.028 * S, 2, 2.5, 0.86));
    const rollerGeo = makeLatheProfile([
        [0, -0.14 * S], [0.075 * S, -0.14 * S], [0.075 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    rollerGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`hd_stanchion_${sideTag}`, stanchionGeo, matHousing));
        stanchion.position.set(sx * L.stanchionX, L.deckTopY + 0.31 * S, 0);
        stanchion.rotation.z = sx * 0.22;
        animGroup.add(stanchion);

        makeStrutBetween(
            `hd_cradle_brace_${sideTag}`,
            [sx * (L.stanchionX - 0.08 * S), L.deckTopY + 0.54 * S, 0],
            [sx * 0.42 * S, L.deckTopY + 0.14 * S, 0],
            [0.042 * S, 0.048 * S],
            matStaticBrass,
            { embed: 0.02 * S, parent: animGroup }
        );

        const rollerAng = Math.PI * 0.5 + sx * 0.64;
        const rx = Math.cos(rollerAng) * (L.rOuter + L.rOuterTube - 0.015 * S);
        const ry = L.ringCenterY - Math.sin(rollerAng) * (L.rOuter + L.rOuterTube - 0.015 * S);
        const roller = makeMesh(`hd_bearing_roller_${sideTag}`, rollerGeo, matStaticBrass);
        roller.position.set(rx, ry, 0);
        animGroup.add(roller);
    }
    stanchionGeo.dispose();
    rollerGeo.dispose();

    // Bottom center magnetic drive shoe contacting lower outer ring rim
    const driveShoe = makeMesh(
        'hd_bottom_drive_shoe',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matHousing
    );
    driveShoe.position.set(0, L.ringCenterY - L.rOuter - L.rOuterTube + 0.01 * S, 0);
    animGroup.add(driveShoe);

    // Rear Cryogenic Manifold & Cooling Fins (back_34 detail)
    const manifold = markNamedPart(makeMesh(
        'hd_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.30 * S, 0.026 * S, 2, 2.55)),
        matHousing
    ));
    manifold.position.set(0, L.deckTopY + 0.16 * S, L.manifoldZ);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(0.76 * S, 0.028 * S, 0.065 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`hd_manifold_fin_${i + 1}`, finGeo, matStaticBrass);
        fin.position.set(0, L.deckTopY + 0.07 * S + i * 0.068 * S, L.manifoldZ - 0.16 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Dual Side Cryogenic Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.112 * S, 0.036 * S], [0.112 * S, 0.16 * S], [0.08 * S, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`hd_cryo_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * 0.45 * S, L.deckTopY + 0.16 * S, L.manifoldZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 2. Asymmetric Focal Accents: Front-Right Telemetry Console & Front-Left Flux Gauge ----
    const consolePedestal = makeMesh(
        'hd_telemetry_pedestal',
        makeRoundedBox(0.14 * S, 0.48 * S, 0.14 * S, 0.018 * S, 2, 2.5),
        matHousing
    );
    consolePedestal.position.set(-0.74 * S, L.deckTopY + 0.23 * S, 0.42 * S);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'hd_telemetry_console',
        makeRecessedPanel(0.32 * S, 0.24 * S, 0.12 * S, 0.028 * S, 0.022 * S, 0.012 * S, { face: '+z' }),
        matHousing
    ));
    consoleHead.position.set(-0.74 * S, L.deckTopY + 0.52 * S, 0.44 * S);
    consoleHead.rotation.x = -0.32;
    consoleHead.rotation.y = 0.28;
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_hd_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.54, h * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('WARP COIL', 24, 48, w - 48);
        for (let b = 0; b < 4; b++) {
            const bh = (0.28 + b * 0.14) * h * 0.6;
            ctx2d.fillRect(w * 0.62 + b * 20, h * 0.80 - bh, 14, bh);
        }
    }, {
        width: L.decalRes,
        height: L.decalRes,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    mountSurfaceDecal('hd_telemetry_display', consoleHead, matScreen, [0.24 * S, 0.17 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.018 * S,
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    // Circular Flux Pressure Gauge on Left-Front Cheek
    const gaugePod = makeMesh(
        'hd_flux_gauge_pod',
        makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.125 * S, 0.04 * S], [0.112 * S, 0.09 * S], [0, 0.09 * S]
        ], 16),
        matStaticBrass
    );
    gaugePod.rotation.x = Math.PI * 0.5;
    gaugePod.position.set(0.46 * S, L.deckTopY + 0.14 * S, 0.22 * S);
    animGroup.add(gaugePod);

    const matDial = makeCanvasDecal('mat_hd_flux_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    mountSurfaceDecal('hd_flux_dial_face', gaugePod, matDial, [0.19 * S, 0.19 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // ---- 3. Optional Structural Knob: Twin Lateral Field Stabilizer Pylons ----
    if (hasFieldStabilizers) {
        const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.88 * S, 0.32 * S, 0.03 * S, 2, 2.5, 0.82));
        const capGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.095 * S, 0.06 * S], [0.055 * S, 0.11 * S], [0, 0.11 * S]
        ], 12);
        const beaconGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const pylonFoot = makeMesh(
                `hd_stabilizer_foot_${sideTag}`,
                makeRoundedBox(0.38 * S, 0.16 * S, 0.48 * S, 0.025 * S, 2, 2.5),
                matBase
            );
            pylonFoot.position.set(sx * L.pylonX, 0.08 * S, 0);
            animGroup.add(pylonFoot);

            const pylon = markNamedPart(makeMesh(`hd_stabilizer_pylon_${sideTag}`, pylonBodyGeo, matHousing));
            pylon.position.set(sx * L.pylonX, 0.14 * S + 0.44 * S, 0);
            animGroup.add(pylon);

            const cap = makeMesh(`hd_stabilizer_cap_${sideTag}`, capGeo, matStaticBrass);
            cap.position.set(sx * L.pylonX, 1.00 * S, 0);
            animGroup.add(cap);

            const emitter = makeMesh(`hd_stabilizer_beacon_${sideTag}`, beaconGeo, matGlow, false);
            emitter.position.set(sx * L.pylonX, 1.12 * S, 0);
            animGroup.add(emitter);

            const conduitPts = [
                [sx * (L.pylonX - 0.08 * S), 0.72 * S, -0.06 * S],
                [sx * (L.pylonX - 0.18 * S), 0.56 * S, -0.26 * S],
                [sx * 0.72 * S, 0.46 * S, L.manifoldZ + 0.02 * S],
                [sx * 0.42 * S, L.deckTopY + 0.18 * S, L.manifoldZ + 0.02 * S]
            ];
            const conduit = makeMesh(
                `hd_stabilizer_conduit_${sideTag}`,
                makeTaperedTube(conduitPts, 0.036 * S, 14, 8),
                matStaticBrass
            );
            animGroup.add(conduit);

            makeStrutBetween(
                `hd_stabilizer_tie_${sideTag}`,
                [sx * (L.pylonX - 0.08 * S), 0.20 * S, 0],
                [sx * (L.baseW * 0.48), 0.16 * S, 0],
                0.045 * S,
                matHousing,
                { embed: 0.025 * S, parent: animGroup }
            );
        }
        pylonBodyGeo.dispose();
        capGeo.dispose();
        beaconGeo.dispose();
    }

    // ---- 4. Outer Rotating Hyperdrive Coil Ring (ring_outer_pivot) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuter, L.rOuterTube, lodSeg(12, 8), lodSeg(32, 20));
    ringOuterPivot.add(markNamedPart(makeMesh('hd_outer_torus', outerTorusGeo, matRingOuter)));
    outerTorusGeo.dispose();

    const trackRingGeo = new THREE.TorusGeometry(L.rTrack, 0.036 * S, lodSeg(10, 8), lodSeg(28, 18));
    ringOuterPivot.add(makeMesh('hd_magnetic_track_race', trackRingGeo, matHousing));
    trackRingGeo.dispose();

    const coilHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.27 * S, 0.024 * S, 2, 2.5));
    const coilCollarGeo = makeRoundedBox(0.17 * S, 0.10 * S, 0.29 * S, 0.016 * S, 1, 2.6);
    const coilSlitGeo = makeRoundedBox(0.055 * S, 0.14 * S, 0.295 * S, 0.010 * S, 1, 2.6);

    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rOuter;
        const cy = Math.sin(ang) * L.rOuter;

        const pod = makeMesh(`hd_outer_coil_pod_${i + 1}`, coilHousingGeo, matHousing);
        pod.position.set(cx, cy, 0);
        pod.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(pod);

        const collar = makeMesh(`hd_outer_coil_winding_${i + 1}`, coilCollarGeo, matRingInner);
        collar.position.set(cx, cy, 0);
        collar.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(collar);

        const slit = makeMesh(`hd_outer_coil_glow_${i + 1}`, coilSlitGeo, matGlow, false);
        slit.position.set(Math.cos(ang) * (L.rOuter - 0.02 * S), Math.sin(ang) * (L.rOuter - 0.02 * S), 0);
        slit.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(slit);
    }
    coilHousingGeo.dispose();
    coilCollarGeo.dispose();
    coilSlitGeo.dispose();

    // ---- 5. Counter-Rotating Inner Accelerator Ring (ring_inner_pivot) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInner, L.rInnerTube, lodSeg(10, 8), lodSeg(28, 18));
    ringInnerPivot.add(markNamedPart(makeMesh('hd_inner_torus', innerTorusGeo, matRingInner)));
    innerTorusGeo.dispose();

    const couplerGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    const vaneGeo = makeRoundedBox(0.048 * S, 0.13 * S, 0.13 * S, 0.010 * S, 1, 2.5, 0.72);
    const emitterTipGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);

    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2 + Math.PI / L.coilCount;
        const vane = makeMesh(`hd_inner_vane_${i + 1}`, vaneGeo, matRingOuter);
        vane.position.set(Math.cos(ang) * (L.rInner - 0.085 * S), Math.sin(ang) * (L.rInner - 0.085 * S), 0);
        vane.rotation.z = ang + Math.PI * 0.5;
        ringInnerPivot.add(vane);

        const tip = makeMesh(`hd_inner_emitter_${i + 1}`, emitterTipGeo, matGlow, false);
        tip.position.set(Math.cos(ang) * (L.rInner - 0.155 * S), Math.sin(ang) * (L.rInner - 0.155 * S), 0);
        ringInnerPivot.add(tip);

        if (i % 2 === 0) {
            const coupler = makeMesh(`hd_mag_coupler_${i / 2 + 1}`, couplerGeo, matHousing);
            coupler.position.set(Math.cos(ang) * (L.rInner + 0.085 * S), Math.sin(ang) * (L.rInner + 0.085 * S), 0);
            coupler.rotation.z = ang - Math.PI * 0.5;
            ringInnerPivot.add(coupler);
        }
    }
    couplerGeo.dispose();
    vaneGeo.dispose();
    emitterTipGeo.dispose();

    // ---- 6. Floating Singularity Energy Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    }));

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePrism = markNamedPart(makeMesh('hd_singularity_core', corePrismGeo, matGlow, false));
    corePrism.userData.allowFloat = true;
    corePivot.add(corePrism);
    corePrismGeo.dispose();

    const coreShellGeo = new THREE.IcosahedronGeometry(L.rCore * 1.42, 1);
    const coreShell = makeMesh('hd_core_containment_shell', coreShellGeo, matGlass, false);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);
    coreShellGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.61 * S, L.deckTopY + 0.16 * S, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.61 * S, L.deckTopY + 0.16 * S, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(basePlinth, { name: 'col_hd_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ringOuterPivot, ringInnerPivot], { name: 'col_hd_coil_rings', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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