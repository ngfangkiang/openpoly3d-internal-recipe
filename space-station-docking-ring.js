// Asset: space_station_docking_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Counter-rotating capture & lock collars, APAS docking petals, optional iris bulkhead & guidance pod

export const meta = {
    id: 'space_station_docking_ring',
    name: 'Space Station Docking Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'orbital_docking'],
    sceneTags: ['space', 'station', 'docking', 'ring', 'airlock', 'orbital', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titan_slate', 'vanguard_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasGuidanceArray: { type: 'boolean', group: 'structure', default: true },
        hasIrisBulkhead: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Hero',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasGuidanceArray: true, hasIrisBulkhead: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Tunnel',
            values: { colorway: 'titan_slate', accentColor: '', clampCount: 4, hasGuidanceArray: false, hasIrisBulkhead: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Vanguard',
            values: { colorway: 'vanguard_gold', accentColor: '', clampCount: 8, hasGuidanceArray: true, hasIrisBulkhead: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Docking Approach',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasGuidanceArray: true, hasIrisBulkhead: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Armored Slate Airlock',
            values: { colorway: 'titan_slate', accentColor: '#FF9E2C', clampCount: 8, hasGuidanceArray: false, hasIrisBulkhead: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'space_station_solar_wing',
        'orbital_airlock_corridor',
        'cargo_shuttle_pod',
        'deep_space_comm_array'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titan_slate', 'vanguard_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasGuidanceArray = options.hasGuidanceArray !== undefined ? Boolean(options.hasGuidanceArray) : true;
    const hasIrisBulkhead = options.hasIrisBulkhead !== undefined ? Boolean(options.hasIrisBulkhead) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasGuidanceArray, hasIrisBulkhead, nightMode, scale: S });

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
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', ring: '#B8C4D0', trim: '#D4A24C', rubber: '#22262E', glow: '#00E5FF' },
        titan_slate: { hull: '#4E5866', frame: '#282E38', ring: '#9AA8B8', trim: '#E07A38', rubber: '#1C2026', glow: '#FF9E2C' },
        vanguard_gold: { hull: '#E8E2D5', frame: '#363B44', ring: '#D4A24C', trim: '#2F6FD6', rubber: '#22252C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: 1.42 * S,
        rInner: 0.88 * S,
        rGearOuter: 1.18 * S,
        rGearInner: 0.98 * S,
        rLockRing: 0.94 * S,
        rSeal: 1.06 * S,
        rHatch: 0.86 * S,
        hullD: 0.72 * S,
        zFront: 0.42 * S,
        zRear: -0.40 * S,
        zGear: 0.22 * S,
        zLock: 0.04 * S,
        clampCount,
        hasGuidanceArray,
        hasIrisBulkhead
    });

    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matRubber = makeMat('mat_dock_seal', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRingOuter = makeMat('mat_dock_ring_outer', 'metal_hardware', {
        color: pal.ring, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRingInner = makeMat('mat_dock_ring_inner', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_dock_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_seal) matByName.mat_dock_seal.color.set(p.rubber);
        if (matByName.mat_dock_ring_outer) matByName.mat_dock_ring_outer.color.set(p.ring);
        if (matByName.mat_dock_ring_inner) matByName.mat_dock_ring_inner.color.set(p.trim);
        if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.32);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.65);
        }
    });

    const ringSeg = lodSeg(32, 20);
    const smallSeg = lodSeg(14, 10);

    // 1. Primary Static Pressure Hull Collar (watertight closed lathe loop revolved around Z)
    const hullProfile = [
        [L.rInner, -0.34 * S],
        [L.rOuter - 0.08 * S, -0.34 * S],
        [L.rOuter, -0.24 * S],
        [L.rOuter, 0.10 * S],
        [L.rOuter - 0.12 * S, 0.20 * S],
        [L.rGearOuter + 0.06 * S, 0.20 * S],
        [L.rGearOuter + 0.06 * S, 0.12 * S],
        [L.rInner, 0.12 * S],
        [L.rInner, -0.34 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, ringSeg));
    hullGeo.rotateX(Math.PI * 0.5);
    const outerHull = markNamedPart(makeMesh('dock_outer_hull', hullGeo, matHull));
    animGroup.add(outerHull);
    hullGeo.dispose();

    // Inner Tunnel Liner Sleeve
    const linerProfile = [
        [L.rInner - 0.05 * S, -0.36 * S],
        [L.rInner + 0.02 * S, -0.36 * S],
        [L.rInner + 0.02 * S, 0.14 * S],
        [L.rInner - 0.05 * S, 0.14 * S],
        [L.rInner - 0.05 * S, -0.36 * S]
    ];
    const linerGeo = makeLatheProfile(linerProfile, ringSeg);
    linerGeo.rotateX(Math.PI * 0.5);
    animGroup.add(markNamedPart(makeMesh('dock_tunnel_liner', linerGeo, matFrame)));
    linerGeo.dispose();

    // Aft Station Mating Flange (-Z back detail)
    const aftProfile = [
        [L.rInner - 0.02 * S, -0.40 * S],
        [L.rOuter + 0.06 * S, -0.40 * S],
        [L.rOuter + 0.06 * S, -0.32 * S],
        [L.rOuter - 0.06 * S, -0.32 * S],
        [L.rInner - 0.02 * S, -0.32 * S],
        [L.rInner - 0.02 * S, -0.40 * S]
    ];
    const aftGeo = bakeConvexEdgeHighlight(makeLatheProfile(aftProfile, ringSeg));
    aftGeo.rotateX(Math.PI * 0.5);
    animGroup.add(markNamedPart(makeMesh('dock_aft_flange', aftGeo, matFrame)));
    aftGeo.dispose();

    // Pneumatic Elastomer Compression Seal Gasket (front face)
    const sealGeo = new THREE.TorusGeometry(L.rSeal, 0.042 * S, 10, ringSeg);
    const sealMesh = markNamedPart(makeMesh('dock_pneumatic_seal', sealGeo, matRubber));
    sealMesh.position.set(0, 0, 0.145 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    // 8 Radial Structural Hull Buttresses & Aft Bolting Lugs (outside rotating gear sweep)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.44 * S, 0.024 * S, 2, roleProfile.smoothness));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.024 * S, 0.058 * S], [0, 0.058 * S]], 6);
    boltGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const buttress = makeMesh(`dock_hull_buttress_${i + 1}`, buttressGeo, matFrame);
        buttress.position.set(cosA * (L.rOuter - 0.04 * S), sinA * (L.rOuter - 0.04 * S), -0.09 * S);
        buttress.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(buttress);

        const aftBolt = makeMesh(`dock_aft_bolt_${i + 1}`, boltGeo, matTrim);
        aftBolt.position.set(cosA * (L.rOuter - 0.01 * S), sinA * (L.rOuter - 0.01 * S), -0.39 * S);
        animGroup.add(aftBolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // 4 Quadrant Approach Alignment Strobe Housings on Static Outer Rim
    const strobeBaseGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const strobeLensGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (let q = 0; q < 4; q++) {
        const ang = (q / 4) * Math.PI * 2;
        const rPos = L.rOuter - 0.04 * S;
        const sBase = makeMesh(`dock_strobe_housing_${q + 1}`, strobeBaseGeo, matFrame);
        sBase.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, 0.16 * S);
        sBase.rotation.z = ang;
        const sLens = makeMesh(`dock_strobe_lens_${q + 1}`, strobeLensGeo, matBeacon, false);
        sLens.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, 0.23 * S);
        animGroup.add(sBase, sLens);
    }
    strobeBaseGeo.dispose();
    strobeLensGeo.dispose();

    // 2. Rotating Outer Capture Gear & APAS Docking Petals (`ring_outer_pivot`, Z-axis spin)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, L.zGear], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Outer Toothed Capture Gear Ring (with central bore hole so it's a true hollow ring)
    const cogOuterPts = makeCogPoints(24, L.rGearOuter, L.rGearOuter - 0.075 * S, 0.48);
    const boreHolePts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        boreHolePts.push([Math.cos(a) * L.rGearInner, Math.sin(a) * L.rGearInner]);
    }
    const captureGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogOuterPts, 0.11 * S, 0.015 * S, {
        axis: 'z', bevelSegments: 1, holes: [boreHolePts]
    }));
    ringOuterPivot.add(markNamedPart(makeMesh('dock_capture_gear_ring', captureGearGeo, matRingOuter)));
    captureGearGeo.dispose();

    // Angled APAS-Style Capture Petals & Latch Dogs (driven by clampCount)
    const petalPts = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.095 * S, 0.22 * S],
        [-0.095 * S, 0.22 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.048 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    const latchPinGeo = makeLatheProfile([[0, -0.05 * S], [0.026 * S, -0.05 * S], [0.026 * S, 0.08 * S], [0.014 * S, 0.10 * S], [0, 0.10 * S]], 8);
    latchPinGeo.rotateX(Math.PI * 0.5);
    const chevronGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5);

    for (let c = 0; c < L.clampCount; c++) {
        const ang = (c / L.clampCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rBase = L.rGearInner + 0.055 * S;

        const petalHolder = new THREE.Group();
        petalHolder.name = `dock_petal_mount_${c + 1}`;
        petalHolder.position.set(cosA * rBase, sinA * rBase, 0.04 * S);
        petalHolder.rotation.z = ang - Math.PI * 0.5;

        const petal = makeMesh(`dock_capture_petal_${c + 1}`, petalGeo, matRingOuter);
        petal.rotation.x = 0.58;
        petal.position.set(0, 0, 0.01 * S);
        petalHolder.add(petal);

        const pin = makeMesh(`dock_latch_pin_${c + 1}`, latchPinGeo, matRingInner);
        pin.position.set(0, 0.06 * S, 0.08 * S);
        petalHolder.add(pin);

        const chevron = makeMesh(`dock_petal_glow_${c + 1}`, chevronGeo, matBeacon, false);
        chevron.position.set(0, 0.13 * S, 0.098 * S);
        chevron.rotation.x = 0.58;
        petalHolder.add(chevron);

        ringOuterPivot.add(petalHolder);
    }
    petalGeo.dispose();
    latchPinGeo.dispose();
    chevronGeo.dispose();

    // 3. Counter-Rotating Inner Locking Collar (`ring_inner_pivot`, Z-axis spin)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, L.zLock], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -9, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerCollarProfile = [
        [L.rInner - 0.02 * S, -0.05 * S],
        [L.rLockRing, -0.05 * S],
        [L.rLockRing, 0.05 * S],
        [L.rInner + 0.02 * S, 0.07 * S],
        [L.rInner - 0.02 * S, 0.05 * S],
        [L.rInner - 0.02 * S, -0.05 * S]
    ];
    const innerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(innerCollarProfile, ringSeg));
    innerCollarGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('dock_inner_lock_collar', innerCollarGeo, matRingInner)));
    innerCollarGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.09 * S, 0.01 * S, 1, 2.5);
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const lug = makeMesh(`dock_lock_lug_${k + 1}`, lugGeo, matRingOuter);
        lug.position.set(Math.cos(a) * (L.rInner - 0.025 * S), Math.sin(a) * (L.rInner - 0.025 * S), 0.01 * S);
        lug.rotation.z = a;
        ringInnerPivot.add(lug);
    }
    lugGeo.dispose();

    // 4. Optional Recessed Armored Airlock Iris Bulkhead (`hasIrisBulkhead`)
    if (L.hasIrisBulkhead) {
        const hatchDiscGeo = makeLatheProfile([
            [0, -0.14 * S],
            [L.rHatch, -0.14 * S],
            [L.rHatch, -0.04 * S],
            [L.rHatch * 0.72, -0.02 * S],
            [0, -0.02 * S]
        ], ringSeg);
        hatchDiscGeo.rotateX(Math.PI * 0.5);
        const hatchDisc = markNamedPart(makeMesh('dock_iris_bulkhead', hatchDiscGeo, matHull));
        animGroup.add(hatchDisc);
        hatchDiscGeo.dispose();

        // 6 Iris Seam Ribs on Front & Aft Bulkhead Faces
        const ribGeo = makeRoundedBox(0.055 * S, L.rHatch * 0.72, 0.036 * S, 0.008 * S, 1, 2.5);
        for (let r = 0; r < 6; r++) {
            const a = (r / 6) * Math.PI * 2;
            const fRib = makeMesh(`dock_iris_rib_f_${r + 1}`, ribGeo, matFrame);
            fRib.position.set(Math.cos(a) * L.rHatch * 0.44, Math.sin(a) * L.rHatch * 0.44, -0.022 * S);
            fRib.rotation.z = a + Math.PI * 0.5 + 0.22;
            animGroup.add(fRib);

            const bRib = makeMesh(`dock_iris_rib_b_${r + 1}`, ribGeo, matFrame);
            bRib.position.set(Math.cos(a) * L.rHatch * 0.44, Math.sin(a) * L.rHatch * 0.44, -0.148 * S);
            bRib.rotation.z = a + Math.PI * 0.5 - 0.22;
            animGroup.add(bRib);
        }
        ribGeo.dispose();

        // Central Viewport Porthole Bezel + Glass + Manual Override Wheel
        const portBezelGeo = new THREE.TorusGeometry(0.24 * S, 0.038 * S, 10, smallSeg);
        const portBezel = markNamedPart(makeMesh('dock_hatch_porthole_bezel', portBezelGeo, matTrim));
        portBezel.position.set(0, 0.16 * S, -0.005 * S);
        animGroup.add(portBezel);
        portBezelGeo.dispose();

        const portGlassGeo = makeLatheProfile([[0, -0.015 * S], [0.22 * S, -0.015 * S], [0.22 * S, 0.015 * S], [0, 0.025 * S]], smallSeg);
        portGlassGeo.rotateX(Math.PI * 0.5);
        const portGlass = makeMesh('dock_hatch_porthole_glass', portGlassGeo, matGlass, false);
        portGlass.position.set(0, 0.16 * S, -0.005 * S);
        animGroup.add(portGlass);
        portGlassGeo.dispose();

        // Circular Pressure Gauge Dial on Bulkhead Lower Left (clipCircle + shape: 'circle')
        const dialHousingGeo = makeLatheProfile([[0, -0.03 * S], [0.15 * S, -0.03 * S], [0.15 * S, 0.03 * S], [0.13 * S, 0.045 * S], [0, 0.045 * S]], smallSeg);
        dialHousingGeo.rotateX(Math.PI * 0.5);
        const dialHousing = makeMesh('dock_pressure_dial_housing', dialHousingGeo, matFrame);
        dialHousing.position.set(-0.28 * S, -0.24 * S, -0.01 * S);
        animGroup.add(dialHousing);
        dialHousingGeo.dispose();

        const matPressureDial = makeCanvasDecal('mat_dock_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.85); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('101 kPa', w * 0.5, h * 0.76, w * 0.62);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_pressure_dial_face', dialHousing, matPressureDial, [0.22 * S, 0.22 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Manual Airlock Override Wheel on Lower Right
        const wheelRimGeo = new THREE.TorusGeometry(0.14 * S, 0.022 * S, 8, smallSeg);
        const wheelRim = makeMesh('dock_override_wheel_rim', wheelRimGeo, matTrim);
        wheelRim.position.set(0.24 * S, -0.24 * S, 0.055 * S);
        animGroup.add(wheelRim);
        wheelRimGeo.dispose();

        const wheelSpokeGeo = makeRoundedBox(0.26 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        for (let s = 0; s < 2; s++) {
            const sp = makeMesh(`dock_override_spoke_${s + 1}`, wheelSpokeGeo, matFrame);
            sp.position.set(0.24 * S, -0.24 * S, 0.055 * S);
            sp.rotation.z = s * Math.PI * 0.5;
            animGroup.add(sp);
        }
        wheelSpokeGeo.dispose();
        makeStrutBetween('dock_override_shaft', [0.24 * S, -0.24 * S, -0.04 * S], [0.24 * S, -0.24 * S, 0.055 * S], 0.032 * S, matFrame, { parent: animGroup });
    }

    // 5. Dorsal EVA Handrails, Radiator Fins & Umbilical Conduits (Top & Back 3/4 Polish)
    const finGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.42 * S, 0.008 * S, 1, 2.6);
    for (let f = -2; f <= 2; f++) {
        const fin = makeMesh(`dock_radiator_fin_${f + 3}`, finGeo, matFrame);
        fin.position.set(f * 0.11 * S, L.rOuter + 0.045 * S, -0.10 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Side Umbilical Manifolds (curved pipes wrapping outer hull into aft flange)
    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * (L.rOuter + 0.08 * S), -0.34 * S, -0.02 * S],
            [sgn * (L.rOuter + 0.14 * S), -0.18 * S, -0.12 * S],
            [sgn * (L.rOuter + 0.14 * S), 0.16 * S, -0.16 * S],
            [sgn * (L.rOuter + 0.04 * S), 0.30 * S, -0.34 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.048 * S, 12, 8);
        animGroup.add(makeMesh(`dock_umbilical_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matTrim));
        pipeGeo.dispose();

        // EVA Grab Handrail Loop on Upper Flanks
        const railPts = [
            [sgn * (L.rOuter - 0.04 * S), 0.52 * S, 0.04 * S],
            [sgn * (L.rOuter + 0.09 * S), 0.58 * S, 0.02 * S],
            [sgn * (L.rOuter + 0.09 * S), 0.58 * S, -0.22 * S],
            [sgn * (L.rOuter - 0.04 * S), 0.52 * S, -0.24 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.018 * S, 10, 6);
        animGroup.add(makeMesh(`dock_eva_handrail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTrim));
        railGeo.dispose();
    }

    // Bottom-Left Telemetry Junction Box + Status Screen Decal (Hero Asymmetry)
    const jBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.36 * S, 0.045 * S, 0.035 * S, 0.018 * S, { face: '+z' }));
    const jBox = markNamedPart(makeMesh('dock_telemetry_box', jBoxGeo, matFrame));
    jBox.position.set(0.96 * S, -1.04 * S, -0.06 * S);
    jBox.rotation.z = -Math.PI * 0.25;
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_dock_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PORT 04', 32, 82, w - 64);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SEAL: NOMINAL', 32, 145, w - 64);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ALIGN: 0.00 DEG', 32, 205, w - 64);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dock_telemetry_display', jBox, matScreenDecal, [0.34 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.035 * S, surfaceOffset: 0.0045 * S, parent: jBox
    });

    // 6. Optional Asymmetric Optical Guidance Sensor Pod & Telemetry Mast (`hasGuidanceArray`)
    let guidancePodNode = null;
    if (L.hasGuidanceArray) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.46 * S, 0.04 * S, 2, roleProfile.smoothness));
        guidancePodNode = markNamedPart(makeMesh('dock_guidance_sensor_pod', podGeo, matHull));
        guidancePodNode.position.set(-(L.rOuter + 0.14 * S), 0.28 * S, -0.02 * S);
        animGroup.add(guidancePodNode);
        podGeo.dispose();

        // Mounting Bracket Struts into Outer Hull
        makeStrutBetween('dock_pod_brace_top', [-L.rOuter + 0.04 * S, 0.40 * S, -0.04 * S], [-(L.rOuter + 0.06 * S), 0.38 * S, -0.04 * S], 0.045 * S, matFrame, { parent: animGroup });
        makeStrutBetween('dock_pod_brace_bot', [-L.rOuter + 0.04 * S, 0.16 * S, -0.04 * S], [-(L.rOuter + 0.06 * S), 0.18 * S, -0.04 * S], 0.045 * S, matFrame, { parent: animGroup });

        // Optical Laser Rangefinder Lens Assembly (+Z front of pod)
        const lensBezelGeo = makeLatheProfile([[0.06 * S, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.075 * S, 0.10 * S], [0.06 * S, 0.08 * S]], smallSeg);
        lensBezelGeo.rotateX(Math.PI * 0.5);
        const lensBezel = makeMesh('dock_lidar_bezel', lensBezelGeo, matFrame);
        lensBezel.position.set(-(L.rOuter + 0.14 * S), 0.34 * S, 0.20 * S);
        animGroup.add(lensBezel);
        lensBezelGeo.dispose();

        const lensDomeGeo = new THREE.SphereGeometry(0.068 * S, 12, 8);
        const lensDome = makeMesh('dock_lidar_lens', lensDomeGeo, matGlass, false);
        lensDome.position.set(-(L.rOuter + 0.14 * S), 0.34 * S, 0.26 * S);
        animGroup.add(lensDome);
        lensDomeGeo.dispose();

        const laserEmitterGeo = new THREE.SphereGeometry(0.028 * S, 8, 8);
        const laserEmitter = makeMesh('dock_lidar_emitter', laserEmitterGeo, matBeacon, false);
        laserEmitter.position.set(-(L.rOuter + 0.14 * S), 0.16 * S, 0.21 * S);
        animGroup.add(laserEmitter);
        laserEmitterGeo.dispose();

        // Asymmetric Upper-Left Comm Dish & Telemetry Antenna Mast
        const mastBaseGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.26 * S, 0.025 * S, 1, 2.5);
        const mastBase = makeMesh('dock_comm_mast_base', mastBaseGeo, matFrame);
        mastBase.position.set(0.68 * S, L.rOuter - 0.12 * S, -0.10 * S);
        mastBase.rotation.z = -0.44;
        animGroup.add(mastBase);
        mastBaseGeo.dispose();

        makeStrutBetween('dock_comm_mast_pole', [0.68 * S, L.rOuter - 0.10 * S, -0.10 * S], [0.86 * S, L.rOuter + 0.34 * S, -0.10 * S], [0.032 * S, 0.018 * S], matTrim, { parent: animGroup });

        const dishGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.02 * S], [0.18 * S, 0.075 * S], [0.165 * S, 0.088 * S], [0.085 * S, 0.036 * S], [0, 0.022 * S]], smallSeg);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('dock_comm_dish', dishGeo, matHull));
        dishMesh.position.set(0.84 * S, L.rOuter + 0.26 * S, -0.06 * S);
        dishMesh.rotation.set(-0.22, 0.25, 0);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const mastTipGeo = new THREE.SphereGeometry(0.036 * S, 8, 8);
        const mastTip = makeMesh('dock_comm_beacon', mastTipGeo, matBeacon, false);
        mastTip.position.set(0.87 * S, L.rOuter + 0.36 * S, -0.10 * S);
        animGroup.add(mastTip);
        mastTipGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, 0, L.zFront], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.zRear], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(outerHull, { name: 'col_dock_ring_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (guidancePodNode) {
        addAutoCollider(guidancePodNode, { name: 'col_dock_guidance_pod', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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