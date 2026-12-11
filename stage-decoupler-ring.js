// Asset: stage_decoupler_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Concentric aerospace stage separator with rotating cam-lock & indexing rings, pyro clamps, avionics bay, and umbilical manifold.

export const meta = {
    id: 'stage_decoupler_ring',
    name: 'Stage Decoupler Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stackable_stage'],
    sceneTags: ['space', 'rocket', 'decoupler', 'interstage', 'aerospace', 'machinery', 'ring'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'agency_amber', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasRetroMotors: { type: 'boolean', group: 'structure', default: true },
        hasAlignmentFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Standard',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasRetroMotors: true, hasAlignmentFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Clamp Adapter',
            values: { colorway: 'stealth_titanium', accentColor: '', clampCount: 4, hasRetroMotors: false, hasAlignmentFins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Interstage',
            values: { colorway: 'agency_amber', accentColor: '', clampCount: 8, hasRetroMotors: true, hasAlignmentFins: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Pyro-Armed State',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasRetroMotors: true, hasAlignmentFins: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Fin-Guided Ring',
            values: { colorway: 'agency_amber', accentColor: '#FF9E2C', clampCount: 8, hasRetroMotors: false, hasAlignmentFins: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rocket_booster_stage', 'payload_fairing_shell', 'orbital_docking_collar', 'launch_clamp_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'agency_amber', 'stealth_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasRetroMotors = options.hasRetroMotors !== undefined ? Boolean(options.hasRetroMotors) : true;
    const hasAlignmentFins = options.hasAlignmentFins !== undefined ? Boolean(options.hasAlignmentFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasRetroMotors, hasAlignmentFins, nightMode, scale: S });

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
        orbital_white: { hull: '#E4E9F0', frame: '#3A414A', machined: '#B8C4D0', brass: '#D4A24C', rubber: '#23272F', glow: '#00E5FF', stripe: '#E07A22' },
        agency_amber: { hull: '#D97B29', frame: '#2E343D', machined: '#C4CFD9', brass: '#E2B45A', rubber: '#20242A', glow: '#FF9E2C', stripe: '#F2F5F8' },
        stealth_titanium: { hull: '#4B5460', frame: '#262C34', machined: '#9AA6B4', brass: '#C8923E', rubber: '#1C2026', glow: '#FF3B6B', stripe: '#E5A93B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clampCount,
        rOuter: 0.96 * S,
        rInner: 0.70 * S,
        rFlange: 1.03 * S,
        totalH: 0.72 * S,
        skirtTopY: 0.25 * S,
        lockRingY: 0.34 * S,
        lockRingH: 0.13 * S,
        rLockInner: 0.89 * S,
        rLockOuter: 0.995 * S,
        rLockLug: 1.035 * S,
        upperDeckBotY: 0.43 * S,
        innerRingY: 0.34 * S,
        rInnerGearOuter: 0.675 * S,
        rInnerGearInner: 0.56 * S,
        rBolt: 0.024 * S,
        rGauge: 0.082 * S,
        rNozzle: 0.068 * S,
        avionicsZ: 1.06 * S,
        umbilicalAng: Math.PI * 0.78
    });

    const matHull = makeMat('mat_decoupler_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.34,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_decoupler_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matMachined = makeMat('mat_decoupler_machined', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_decoupler_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_decoupler_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_decoupler_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decoupler_hull) matByName.mat_decoupler_hull.color.set(p.hull);
        if (matByName.mat_decoupler_frame) matByName.mat_decoupler_frame.color.set(p.frame);
        if (matByName.mat_decoupler_machined) matByName.mat_decoupler_machined.color.set(p.machined);
        if (matByName.mat_decoupler_brass) matByName.mat_decoupler_brass.color.set(p.brass);
        if (matByName.mat_decoupler_rubber) matByName.mat_decoupler_rubber.color.set(p.rubber);
        if (matByName.mat_decoupler_beacon) {
            matByName.mat_decoupler_beacon.color.set(g);
            setDayEmissive(matByName.mat_decoupler_beacon, g, 0.28);
            setNightEmissive(matByName.mat_decoupler_beacon, g, 1.55);
        }
    });

    const ringSegs = lodSeg(32, 18);
    const ringBodyGroup = makeGroup('decoupler_ring_body');
    animGroup.add(ringBodyGroup);

    // 1. Primary Static Lower & Upper Structural Ring Hull (watertight closed ring profiles)
    const lowerProfile = [
        [L.rInner, 0.0],
        [L.rFlange, 0.0],
        [L.rFlange, 0.07 * S],
        [L.rOuter, 0.095 * S],
        [L.rOuter, L.skirtTopY - 0.015 * S],
        [L.rOuter - 0.025 * S, L.skirtTopY],
        [L.rInner + 0.02 * S, L.skirtTopY],
        [L.rInner, L.skirtTopY - 0.02 * S],
        [L.rInner, 0.0]
    ];
    const lowerHullGeo = bakeConvexEdgeHighlight(makeLatheProfile(lowerProfile, ringSegs));
    const lowerHull = markNamedPart(makeMesh('decoupler_lower_hull', lowerHullGeo, matHull));
    ringBodyGroup.add(lowerHull);

    const rubberFootProfile = [
        [L.rInner + 0.02 * S, 0.0],
        [L.rFlange - 0.02 * S, 0.0],
        [L.rFlange - 0.02 * S, 0.026 * S],
        [L.rInner + 0.02 * S, 0.026 * S],
        [L.rInner + 0.02 * S, 0.0]
    ];
    const rubberFoot = makeMesh('decoupler_base_gasket', makeLatheProfile(rubberFootProfile, ringSegs), matRubber);
    rubberFoot.position.y = -0.008 * S;
    ringBodyGroup.add(rubberFoot);

    const coreSleeveProfile = [
        [L.rInner, L.skirtTopY - 0.03 * S],
        [L.rLockInner - 0.015 * S, L.skirtTopY - 0.03 * S],
        [L.rLockInner - 0.015 * S, L.upperDeckBotY + 0.03 * S],
        [L.rInner, L.upperDeckBotY + 0.03 * S],
        [L.rInner, L.skirtTopY - 0.03 * S]
    ];
    const coreSleeve = markNamedPart(makeMesh('decoupler_core_sleeve', makeLatheProfile(coreSleeveProfile, ringSegs), matFrame));
    ringBodyGroup.add(coreSleeve);

    const upperProfile = [
        [L.rInner, L.upperDeckBotY + 0.02 * S],
        [L.rInner + 0.02 * S, L.upperDeckBotY],
        [L.rOuter - 0.02 * S, L.upperDeckBotY],
        [L.rOuter, L.upperDeckBotY + 0.025 * S],
        [L.rOuter, L.totalH - 0.095 * S],
        [L.rFlange - 0.01 * S, L.totalH - 0.065 * S],
        [L.rFlange - 0.01 * S, L.totalH - 0.018 * S],
        [L.rOuter - 0.04 * S, L.totalH],
        [L.rInner + 0.03 * S, L.totalH],
        [L.rInner, L.totalH - 0.03 * S],
        [L.rInner, L.upperDeckBotY + 0.02 * S]
    ];
    const upperHullGeo = bakeConvexEdgeHighlight(makeLatheProfile(upperProfile, ringSegs));
    const upperHull = markNamedPart(makeMesh('decoupler_upper_hull', upperHullGeo, matHull));
    ringBodyGroup.add(upperHull);

    const topSealProfile = [
        [L.rInner + 0.04 * S, L.totalH - 0.01 * S],
        [L.rOuter - 0.05 * S, L.totalH - 0.01 * S],
        [L.rOuter - 0.05 * S, L.totalH + 0.018 * S],
        [L.rInner + 0.04 * S, L.totalH + 0.018 * S],
        [L.rInner + 0.04 * S, L.totalH - 0.01 * S]
    ];
    const topSeal = makeMesh('decoupler_top_seal_ring', makeLatheProfile(topSealProfile, ringSegs), matRubber);
    ringBodyGroup.add(topSeal);

    // Internal structural gusset ribs for rich top-down & bore depth
    const gussetGeo = makeRoundedBox(0.055 * S, 0.16 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rib = makeMesh(`decoupler_inner_gusset_${i + 1}`, gussetGeo, matFrame);
        rib.position.set(Math.sin(ang) * (L.rInner + 0.02 * S), L.totalH - 0.11 * S, Math.cos(ang) * (L.rInner + 0.02 * S));
        rib.rotation.y = ang;
        ringBodyGroup.add(rib);
    }
    gussetGeo.dispose();

    // Rim fastener bolts (lower & upper flanges)
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.022 * S], [L.rBolt * 0.72, 0.032 * S], [0, 0.032 * S]], 6);
    const boltRingCount = 12;
    for (let i = 0; i < boltRingCount; i++) {
        const ang = (i / boltRingCount) * Math.PI * 2;
        const bx = Math.sin(ang) * (L.rFlange - 0.032 * S);
        const bz = Math.cos(ang) * (L.rFlange - 0.032 * S);
        const lowBolt = makeMesh(`decoupler_low_bolt_${i + 1}`, boltGeo, matBrass);
        lowBolt.position.set(bx, 0.068 * S, bz);
        ringBodyGroup.add(lowBolt);

        const topBolt = makeMesh(`decoupler_top_bolt_${i + 1}`, boltGeo, matMachined);
        topBolt.position.set(Math.sin(ang) * (L.rOuter - 0.09 * S), L.totalH + 0.008 * S, Math.cos(ang) * (L.rOuter - 0.09 * S));
        ringBodyGroup.add(topBolt);
    }
    boltGeo.dispose();

    // 2. Rotary Outer Cam-Lock Collar (centered at [0, L.lockRingY, 0], unobstructed 360-deg channel)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.lockRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lockProfile = [
        [L.rLockInner, -L.lockRingH * 0.5],
        [L.rLockOuter, -L.lockRingH * 0.5],
        [L.rLockOuter, -L.lockRingH * 0.25],
        [L.rLockOuter + 0.014 * S, -L.lockRingH * 0.18],
        [L.rLockOuter + 0.014 * S, L.lockRingH * 0.18],
        [L.rLockOuter, L.lockRingH * 0.25],
        [L.rLockOuter, L.lockRingH * 0.5],
        [L.rLockInner, L.lockRingH * 0.5],
        [L.rLockInner, -L.lockRingH * 0.5]
    ];
    const lockCollar = markNamedPart(makeMesh('decoupler_lock_collar', bakeConvexEdgeHighlight(makeLatheProfile(lockProfile, ringSegs)), matMachined));
    ringOuterPivot.add(lockCollar);

    const camLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.lockRingH * 0.72, 0.055 * S, 0.012 * S, 1, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const lug = makeMesh(`decoupler_cam_lug_${i + 1}`, camLugGeo, i % 2 === 0 ? matBrass : matMachined);
        lug.position.set(Math.sin(ang) * (L.rLockOuter + 0.012 * S), 0, Math.cos(ang) * (L.rLockOuter + 0.012 * S));
        lug.rotation.y = ang;
        ringOuterPivot.add(lug);
    }
    camLugGeo.dispose();

    // 3. Counter-Rotating Inner Indexing Gear Ring (inside hollow bore, radial_y AO)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogPts = makeCogPoints(16, L.rInnerGearOuter, L.rInnerGearOuter * 0.88, 0.44);
    const boreHole = [];
    const holeSegs = 20;
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        boreHole.push([Math.cos(a) * L.rInnerGearInner, Math.sin(a) * L.rInnerGearInner]);
    }
    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1, holes: [boreHole] }));
    innerCogGeo.rotateX(Math.PI * 0.5);
    const innerGearMesh = markNamedPart(makeMesh('decoupler_inner_gear', innerCogGeo, matBrass));
    ringInnerPivot.add(innerGearMesh);

    const vaneGeo = makeRoundedBox(0.045 * S, 0.06 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const vane = makeMesh(`decoupler_index_vane_${i + 1}`, vaneGeo, matMachined);
        vane.position.set(Math.sin(ang) * (L.rInnerGearInner - 0.03 * S), 0, Math.cos(ang) * (L.rInnerGearInner - 0.03 * S));
        vane.rotation.y = ang;
        ringInnerPivot.add(vane);
    }
    vaneGeo.dispose();

    // 4. Radial Pyrotechnic Clamp & Separation Pusher Assemblies (Upper Static Deck, clear of rotary channel)
    const clampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.21 * S, 0.12 * S, 0.018 * S, 2, 2.5));
    const pusherRamGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.12 * S], [0.018 * S, 0.12 * S], [0.018 * S, 0.19 * S], [0.03 * S, 0.19 * S], [0.03 * S, 0.215 * S], [0, 0.215 * S]], 10);
    const pyroCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.035 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 8);
    const clampPadGeo = makeRoundedBox(0.12 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.5);

    for (let i = 0; i < L.clampCount; i++) {
        const ang = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
        const clampGrp = makeGroup(`decoupler_clamp_${i + 1}`);
        clampGrp.position.set(Math.sin(ang) * (L.rOuter - 0.01 * S), L.upperDeckBotY + 0.14 * S, Math.cos(ang) * (L.rOuter - 0.01 * S));
        clampGrp.rotation.y = ang;

        const body = makeMesh(`decoupler_clamp_body_${i + 1}`, clampHousingGeo, matFrame);
        body.position.set(0, 0, 0.035 * S);
        clampGrp.add(body);

        for (const sx of [-1, 1]) {
            const ram = makeMesh(`decoupler_pusher_ram_${i + 1}_${sx > 0 ? 'l' : 'r'}`, pusherRamGeo, matMachined);
            ram.position.set(sx * 0.052 * S, 0.03 * S, 0.075 * S);
            clampGrp.add(ram);
        }

        const pyroCap = makeMesh(`decoupler_pyro_cap_${i + 1}`, pyroCapGeo, matBrass);
        pyroCap.rotation.x = Math.PI * 0.5;
        pyroCap.position.set(0, -0.02 * S, 0.085 * S);
        clampGrp.add(pyroCap);

        const pad = makeMesh(`decoupler_clamp_pad_${i + 1}`, clampPadGeo, matRubber);
        pad.position.set(0, 0.105 * S, 0.04 * S);
        clampGrp.add(pad);

        animGroup.add(clampGrp);
    }
    clampHousingGeo.dispose();
    pusherRamGeo.dispose();
    pyroCapGeo.dispose();
    clampPadGeo.dispose();

    // 5. Optional Structure: Canted Solid-Fuel Retro / Ullage Thruster Pods
    if (hasRetroMotors) {
        const podFairingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.08 * S],
            [0.055 * S, -0.08 * S],
            [0.075 * S, 0.0],
            [0.072 * S, 0.16 * S],
            [0.045 * S, 0.24 * S],
            [0, 0.26 * S]
        ], 12));
        const nozzleGeo = makeLatheProfile([
            [0.028 * S, 0.0],
            [0.042 * S, 0.0],
            [L.rNozzle, -0.105 * S],
            [L.rNozzle - 0.012 * S, -0.105 * S],
            [0.026 * S, -0.015 * S],
            [0.028 * S, 0.0]
        ], 12);
        const pylonGeo = makeRoundedBox(0.06 * S, 0.12 * S, 0.12 * S, 0.01 * S, 1, 2.5);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const podGrp = makeGroup(`decoupler_retro_pod_${i + 1}`);
            const rPod = L.rOuter + 0.095 * S;
            podGrp.position.set(Math.sin(ang) * rPod, L.upperDeckBotY + 0.14 * S, Math.cos(ang) * rPod);
            podGrp.rotation.y = ang;

            const pylon = makeMesh(`decoupler_retro_pylon_${i + 1}`, pylonGeo, matFrame);
            pylon.position.set(0, 0, -0.06 * S);
            podGrp.add(pylon);

            const podTilt = makeGroup(`decoupler_retro_tilt_${i + 1}`);
            podTilt.rotation.x = 0.28;
            const fairing = makeMesh(`decoupler_retro_fairing_${i + 1}`, podFairingGeo, matHull);
            fairing.position.set(0, -0.04 * S, 0);
            const nozzle = makeMesh(`decoupler_retro_nozzle_${i + 1}`, nozzleGeo, matFrame);
            nozzle.position.set(0, -0.11 * S, 0);
            podTilt.add(fairing, nozzle);
            podGrp.add(podTilt);
            animGroup.add(podGrp);

            addSocket(`thruster_fx_${i + 1}`, podTilt, [0, -0.215 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
        }
        podFairingGeo.dispose();
        nozzleGeo.dispose();
        pylonGeo.dispose();
    }

    // 6. Optional Structure: Upper Interstage Alignment Guide Fins
    if (hasAlignmentFins) {
        const finPts = [
            [0.0, 0.0],
            [0.14 * S, 0.0],
            [0.11 * S, 0.15 * S],
            [0.03 * S, 0.18 * S],
            [0.0, 0.15 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.038 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const finBumperGeo = makeRoundedBox(0.052 * S, 0.09 * S, 0.032 * S, 0.008 * S, 1, 2.5);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const finGrp = makeGroup(`decoupler_align_fin_${i + 1}`);
            finGrp.position.set(Math.sin(ang) * (L.rInner + 0.02 * S), L.totalH - 0.015 * S, Math.cos(ang) * (L.rInner + 0.02 * S));
            finGrp.rotation.y = ang;

            const finMesh = makeMesh(`decoupler_guide_fin_${i + 1}`, finGeo, matBrass);
            finGrp.add(finMesh);

            const bumper = makeMesh(`decoupler_guide_bumper_${i + 1}`, finBumperGeo, matRubber);
            bumper.position.set(0, 0.09 * S, 0.01 * S);
            finGrp.add(bumper);

            animGroup.add(finGrp);
        }
        finGeo.dispose();
        finBumperGeo.dispose();
    }

    // 7. Hero Asymmetry #1: Front (+Z) Avionics & Pyro Firing Control Bay (strictly outside lock-ring sweep)
    const avionicsGroup = makeGroup('decoupler_avionics_bay');
    animGroup.add(avionicsGroup);

    const avBracket = makeMesh('decoupler_avionics_bracket', makeRoundedBox(0.38 * S, 0.14 * S, 0.18 * S, 0.015 * S, 1, 2.5), matFrame);
    avBracket.position.set(0, 0.12 * S, L.rOuter + 0.02 * S);
    avionicsGroup.add(avBracket);

    const avBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.24 * S, 0.16 * S, 0.028 * S, 0.024 * S, 0.014 * S, { face: '+z' }));
    const avBox = markNamedPart(makeMesh('decoupler_avionics_box', avBoxGeo, matFrame));
    avBox.position.set(0, 0.16 * S, L.avionicsZ + 0.06 * S);
    avionicsGroup.add(avBox);

    const matTelemetry = makeCanvasDecal('mat_decoupler_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        // Top aerospace hazard stripe
        ctx2d.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 4, 28);
            ctx2d.lineTo(x - 14, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 38, w - 20, h - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('STAGE SEP-04', 24, 82, w - 48);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PYRO BUS: ARMED', 24, 122, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(24, 144, 110, 22);
        ctx2d.fillStyle = '#121821';
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText('NOMINAL', 34, 161, 90);
        ctx2d.fillStyle = '#8FA3B8';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('380 BAR', 152, 162, w - 170);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('decoupler_telemetry_screen', avBox, matTelemetry, [0.33 * S, 0.165 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.024 * S,
        surfaceOffset: 0.0045 * S,
        parent: avionicsGroup
    });

    // Circular pressure gauge mounted on the left side of the avionics bay
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.92, 0.072 * S], [0, 0.072 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('decoupler_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0.27 * S, 0.17 * S, L.avionicsZ + 0.04 * S);
    avionicsGroup.add(gaugeBody);

    const matGaugeDial = makeCanvasDecal('mat_decoupler_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#161B24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('decoupler_pressure_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: avionicsGroup
    });

    // Localized Pyro-Armed Status Beacons (<= 10% emissive area)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.028 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const beaconDomeGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const bBase = makeMesh(`decoupler_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
        bBase.position.set(sx * 0.15 * S, 0.28 * S, L.avionicsZ + 0.06 * S);
        const bDome = makeMesh(`decoupler_status_beacon_${sx > 0 ? 'l' : 'r'}`, beaconDomeGeo, matGlow, false);
        bDome.position.set(sx * 0.15 * S, 0.325 * S, L.avionicsZ + 0.06 * S);
        avionicsGroup.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // 8. Hero Asymmetry #2: Rear-Left (-Z, +X) Umbilical Quick-Disconnect Manifold & Braided Conduits
    const umbilicalGroup = makeGroup('decoupler_umbilical_manifold');
    const umbR = L.rOuter + 0.12 * S;
    umbilicalGroup.position.set(Math.sin(L.umbilicalAng) * umbR, 0.14 * S, Math.cos(L.umbilicalAng) * umbR);
    umbilicalGroup.rotation.y = L.umbilicalAng;
    animGroup.add(umbilicalGroup);

    const manifoldBody = markNamedPart(makeMesh('decoupler_umbilical_block', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.18 * S, 0.02 * S, 2, 2.5)), matFrame));
    umbilicalGroup.add(manifoldBody);

    const umbStrutL = makeStrutBetween('decoupler_umb_strut_l', [-0.11 * S, -0.02 * S, -0.05 * S], [-0.11 * S, -0.02 * S, -0.18 * S], 0.024 * S, matMachined, { embed: 0.02 * S, parent: umbilicalGroup });
    const umbStrutR = makeStrutBetween('decoupler_umb_strut_r', [0.11 * S, -0.02 * S, -0.05 * S], [0.11 * S, -0.02 * S, -0.18 * S], 0.024 * S, matMachined, { embed: 0.02 * S, parent: umbilicalGroup });
    void umbStrutL;
    void umbStrutR;

    const pipeFlangeGeo = makeLatheProfile([[0.04 * S, 0], [0.075 * S, 0], [0.075 * S, 0.028 * S], [0.058 * S, 0.028 * S], [0.058 * S, 0.11 * S], [0.04 * S, 0.11 * S]], 12);
    pipeFlangeGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`decoupler_umb_port_${sx > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matBrass);
        portMesh.position.set(sx * 0.085 * S, 0.01 * S, 0.08 * S);
        umbilicalGroup.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // Braided conduits arcing cleanly from lower umbilical block over the rotary channel into the upper deck
    for (const sx of [-1, 1]) {
        const conduitPts = [
            [sx * 0.09 * S, 0.08 * S, -0.02 * S],
            [sx * 0.12 * S, 0.22 * S, 0.03 * S],
            [sx * 0.10 * S, 0.36 * S, -0.04 * S],
            [sx * 0.08 * S, 0.41 * S, -0.16 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 12, 8);
        const conduit = makeMesh(`decoupler_umb_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matRubber);
        umbilicalGroup.add(conduit);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', umbilicalGroup, [-0.085 * S, 0.01 * S, 0.19 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', umbilicalGroup, [0.085 * S, 0.01 * S, 0.19 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.totalH + 0.018 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(ringBodyGroup, { name: 'col_decoupler_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(avionicsGroup, { name: 'col_decoupler_avionics', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(umbilicalGroup, { name: 'col_decoupler_umbilical', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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