// Asset: tail_stabilizer_fin | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (gear_pivot, rotor_pivot, rudder_pivot)
// Aerospace vertical tail stabilizer fin with swept airfoil loft, articulated rudder, exposed drive pinion & beacon.

export const meta = {
    id: 'tail_stabilizer_fin',
    name: 'Tail Stabilizer Fin',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'articulated_rudder'],
    sceneTags: ['tail_fin', 'stabilizer', 'aerospace', 'aircraft', 'spacecraft', 'machinery', 'rudder'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'interceptor_slate', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finSweep: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasTrimWinglets: { type: 'boolean', group: 'structure', default: true },
        rudderDeflect: { type: 'number', group: 'state', default: 0, min: -25, max: 25, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Shuttle Fin',
            values: { colorway: 'orbital_white', accentColor: '', finSweep: 1.0, hasTrimWinglets: true, rudderDeflect: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Drone Fin',
            values: { colorway: 'interceptor_slate', accentColor: '', finSweep: 0.75, hasTrimWinglets: false, rudderDeflect: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Stabilizer',
            values: { colorway: 'rescue_amber', accentColor: '', finSweep: 1.25, hasTrimWinglets: true, rudderDeflect: 15, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Strobe Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', finSweep: 1.05, hasTrimWinglets: true, rudderDeflect: -10, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Swept Rudder',
            values: { colorway: 'interceptor_slate', accentColor: '#FF9E2C', finSweep: 1.2, hasTrimWinglets: false, rudderDeflect: 20, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_thruster_nozzle', 'airlock_docking_collar', 'wingtip_sensor_pod', 'hydraulic_landing_strut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'interceptor_slate', 'rescue_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finSweep = clamp(options.finSweep, 0.75, 1.25, 1.0);
    const hasTrimWinglets = options.hasTrimWinglets !== undefined ? Boolean(options.hasTrimWinglets) : true;
    const rudderDeflect = clamp(options.rudderDeflect, -25, 25, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finSweep, hasTrimWinglets, rudderDeflect, nightMode, scale: S });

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
        orbital_white: {
            skin: '#DCE4EC',
            trim: '#2F6FD6',
            fairing: '#3A414A',
            metal: '#B8C4D0',
            gear: '#D4A24C',
            rubber: '#262B33',
            plinth: '#323842',
            glow: '#00E5FF',
            code: 'ORB-07'
        },
        interceptor_slate: {
            skin: '#4B5563',
            trim: '#C93B4B',
            fairing: '#2A303A',
            metal: '#9AA6B4',
            gear: '#D4A24C',
            rubber: '#1F232A',
            plinth: '#262B34',
            glow: '#FF3B6B',
            code: 'VX-19'
        },
        rescue_amber: {
            skin: '#E68A2E',
            trim: '#FFF6E5',
            fairing: '#343C46',
            metal: '#B8C4D0',
            gear: '#D4A24C',
            rubber: '#242930',
            plinth: '#2E343D',
            glow: '#FF9E2C',
            code: 'SAR-42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const deflectRad = THREE.MathUtils.degToRad(rudderDeflect);

    const L = strictLayout({
        S,
        finSweep,
        baseW: 0.72 * S,
        baseH: 0.13 * S,
        baseD: 1.56 * S,
        fairingW: 0.44 * S,
        fairingHalfW: 0.22 * S,
        fairingH: 0.30 * S,
        fairingD: 1.34 * S,
        fairingY: 0.27 * S,
        rudderHingeZ: -0.30 * S,
        finRootY: 0.34 * S,
        finTopY: 1.76 * S,
        finHeight: 1.42 * S,
        finRootChord: (0.92 + 0.14 * (finSweep - 1.0)) * S,
        finTipChord: (0.44 - 0.08 * (finSweep - 1.0)) * S,
        finRootHalfT: 0.095 * S,
        finTipHalfT: 0.048 * S,
        rudderBotY: 0.46 * S,
        rudderTopY: 1.72 * S,
        rudderMidY: 1.09 * S,
        rudderH: 1.26 * S,
        rudderChordRoot: 0.30 * S,
        rudderChordTip: 0.19 * S,
        actuatorY: 0.28 * S,
        actuatorZ: -0.14 * S,
        rGear: 0.082 * S,
        beaconY: 1.805 * S,
        beaconZ: -0.11 * S,
        rBeacon: 0.056 * S,
        wingletSpan: 0.72 * S,
        wingletRootY: 0.26 * S,
        wingletRootZ: -0.16 * S,
        rGauge: 0.068 * S,
        rBolt: 0.024 * S
    });

    const makeAirfoilLoop = (chord, halfT, teRatio = 0.22) => {
        const pts = [];
        const halfC = chord * 0.5;
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const xNorm = 1 - 2 * u;
            const profileY = halfT * (Math.sqrt(Math.max(0, u)) * (1 - u) * 2.15 + u * teRatio);
            pts.push([xNorm * halfC, profileY]);
        }
        for (let i = steps; i >= 1; i--) {
            const u = i / steps;
            const xNorm = 1 - 2 * u;
            const profileY = halfT * (Math.sqrt(Math.max(0, u)) * (1 - u) * 2.15 + u * teRatio);
            pts.push([xNorm * halfC, -profileY]);
        }
        return pts;
    };

    const makeRudderLoop = (chord, halfT) => {
        const pts = [];
        const rNose = halfT * 0.86;
        const noseSteps = 5;
        for (let i = 0; i <= noseSteps; i++) {
            const ang = (i / noseSteps) * Math.PI * 0.5;
            pts.push([Math.cos(ang) * rNose, Math.sin(ang) * halfT]);
        }
        pts.push([-chord * 0.45, halfT * 0.62]);
        pts.push([-chord, halfT * 0.14]);
        pts.push([-chord, -halfT * 0.14]);
        pts.push([-chord * 0.45, -halfT * 0.62]);
        for (let i = noseSteps; i >= 1; i--) {
            const ang = (i / noseSteps) * Math.PI * 0.5;
            pts.push([Math.cos(ang) * rNose, -Math.sin(ang) * halfT]);
        }
        return pts;
    };

    const matSkin = makeMat('mat_fin_skin', 'primary_surface', {
        color: pal.skin, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matFairing = makeMat('mat_fin_fairing', 'metal_hardware', {
        color: pal.fairing, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_fin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGear = makeMat('mat_fin_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fin_rotor', 'metal_hardware', {
        color: pal.gear, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_fin_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_fin_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_fin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_fin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fin_skin) matByName.mat_fin_skin.color.set(p.skin);
        if (matByName.mat_fin_trim) matByName.mat_fin_trim.color.set(p.trim);
        if (matByName.mat_fin_fairing) matByName.mat_fin_fairing.color.set(p.fairing);
        if (matByName.mat_fin_metal) matByName.mat_fin_metal.color.set(p.metal);
        if (matByName.mat_fin_gear) matByName.mat_fin_gear.color.set(p.gear);
        if (matByName.mat_fin_rotor) matByName.mat_fin_rotor.color.set(p.gear);
        if (matByName.mat_fin_glow) {
            matByName.mat_fin_glow.color.set(g);
            setDayEmissive(matByName.mat_fin_glow, g, 0.30);
            setNightEmissive(matByName.mat_fin_glow, g, 1.65);
        }
    });

    // 1. Machined Mounting Plinth & Dorsal Fairing Base
    const basePlinth = markNamedPart(makeMesh(
        'fin_mount_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, 2.55)),
        matPlinth
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const dorsalFairing = markNamedPart(makeMesh(
        'fin_dorsal_fairing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fairingW, L.fairingH, L.fairingD, 0.042 * S, 2, 2.4, 0.88)),
        matFairing
    ));
    dorsalFairing.position.set(0, L.fairingY, -0.02 * S);
    animGroup.add(dorsalFairing);

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.016 * S],
        [L.rBolt * 0.85, 0.028 * S], [0, 0.028 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const zFrac of [-0.42, -0.14, 0.14, 0.42]) {
            const bolt = makeMesh(
                `fin_mount_bolt_${sx > 0 ? 'l' : 'r'}_${Math.round((zFrac + 0.5) * 10)}`,
                boltGeo,
                matMetal
            );
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.004 * S, zFrac * L.baseD);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Front Ram-Air Dorsal Intake & Conduit Ports (port_a / port_b)
    const intakeScoop = markNamedPart(makeMesh(
        'fin_dorsal_intake',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.16 * S, 0.22 * S, 0.026 * S, 0.09 * S, 0.012 * S, { upAxis: '+z' })),
        matMetal
    ));
    intakeScoop.position.set(0, L.fairingY + 0.05 * S, L.fairingD * 0.5 - 0.04 * S);
    animGroup.add(intakeScoop);

    const portFlangeGeo = makeLatheProfile([
        [0.052 * S, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
        [0.072 * S, 0.032 * S], [0.072 * S, 0.11 * S], [0.052 * S, 0.11 * S]
    ], 12);
    const portFront = markNamedPart(makeMesh('fin_conduit_port_a', portFlangeGeo, matMetal));
    portFront.rotation.x = Math.PI * 0.5;
    portFront.position.set(0, L.baseH + 0.065 * S, L.fairingD * 0.5 - 0.04 * S);
    const portRear = markNamedPart(makeMesh('fin_conduit_port_b', portFlangeGeo, matMetal));
    portRear.rotation.x = -Math.PI * 0.5;
    portRear.position.set(0, L.baseH + 0.085 * S, -L.fairingD * 0.5 + 0.01 * S);
    animGroup.add(portFront, portRear);
    portFlangeGeo.dispose();

    // 2. Primary Swept Vertical Stabilizer Airfoil Loft
    const zCenterRoot = L.rudderHingeZ + L.finRootChord * 0.5;
    const zCenterMid = L.rudderHingeZ + (L.finRootChord * 0.56 + L.finTipChord * 0.44) * 0.5;
    const zCenterTip = L.rudderHingeZ + L.finTipChord * 0.5;

    const finPath = [
        [0, L.finRootY, zCenterRoot],
        [0, L.finRootY + L.finHeight * 0.48, zCenterMid],
        [0, L.finTopY, zCenterTip]
    ];
    const finStations = [
        { t: 0.0, profile: makeAirfoilLoop(L.finRootChord, L.finRootHalfT, 0.24), scale: 1.0 },
        { t: 0.5, profile: makeAirfoilLoop(L.finRootChord * 0.56 + L.finTipChord * 0.44, L.finRootHalfT * 0.74, 0.24), scale: 1.0 },
        { t: 1.0, profile: makeAirfoilLoop(L.finTipChord, L.finTipHalfT, 0.24), scale: 1.0 }
    ];
    const finBladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(finPath, finStations, {
        tubularSeg: 14,
        radialSeg: 18,
        normalHint: [0, 0, 1],
        binormalHint: [1, 0, 0],
        smoothCapNormals: true
    }));
    const finBlade = markNamedPart(makeMesh('fin_vertical_stabilizer', finBladeGeo, matSkin));
    animGroup.add(finBlade);

    // Leading-Edge Anti-Ice Boot & Dorsal Root Fillet Collar
    const leStartZ = L.rudderHingeZ + L.finRootChord - 0.01 * S;
    const leEndZ = L.rudderHingeZ + L.finTipChord - 0.01 * S;
    const deiceBoot = markNamedPart(makeStrutBetween(
        'fin_deice_leading_boot',
        [0, L.finRootY + 0.05 * S, leStartZ],
        [0, L.finTopY - 0.03 * S, leEndZ],
        [0.044 * S, 0.024 * S],
        matRubber,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    ));
    animGroup.add(deiceBoot);

    const rootCollar = makeMesh(
        'fin_root_fillet_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.finRootHalfT * 2.45, 0.09 * S, L.finRootChord * 1.04, 0.024 * S, 2, 2.35)),
        matTrim
    );
    rootCollar.position.set(0, L.fairingY + L.fairingH * 0.44, zCenterRoot);
    animGroup.add(rootCollar);

    // Side Livery & Tail-Number Decals (Both Flanks)
    const matLiveryDecal = makeCanvasDecal('mat_fin_livery_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(16, 26, w - 32, 34);
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(16, 74, w - 32, 118);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(22, 80, w - 44, 106);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, 134, w - 72);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('STAB FIN', w * 0.5, 224, w - 64);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

    mountSurfaceDecal('fin_livery_decal_l', finBlade, matLiveryDecal, [0.34 * S, 0.34 * S], {
        face: '+x', offsetUV: [0.02 * S, 0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('fin_livery_decal_r', finBlade, matLiveryDecal, [0.34 * S, 0.34 * S], {
        face: '-x', offsetUV: [-0.02 * S, 0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Formation Emissive Strips on Fin Sides (Localized <= 10% accent)
    const stripGeo = makeRoundedBox(0.016 * S, 0.24 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`fin_formation_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
        strip.position.set(sx * (L.finTipHalfT + 0.012 * S), L.finTopY - 0.24 * S, zCenterTip + 0.03 * S);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // 3. Articulated Rudder Control Surface (Zeroed Pivot + Offset Sink)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.rudderMidY, L.rudderHingeZ], {
        role: 'rudder_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, deflectRad, 0] });

    const rudderPath = [
        [0, -L.rudderH * 0.5, 0],
        [0, 0, 0],
        [0, L.rudderH * 0.5, 0]
    ];
    const rudderStations = [
        { t: 0.0, profile: makeRudderLoop(L.rudderChordRoot, L.finRootHalfT * 0.62), scale: 1.0 },
        { t: 0.5, profile: makeRudderLoop((L.rudderChordRoot + L.rudderChordTip) * 0.5, L.finRootHalfT * 0.48), scale: 1.0 },
        { t: 1.0, profile: makeRudderLoop(L.rudderChordTip, L.finTipHalfT * 0.72), scale: 1.0 }
    ];
    const rudderGeo = bakeConvexEdgeHighlight(makeLoftSurface(rudderPath, rudderStations, {
        tubularSeg: 10,
        radialSeg: 14,
        normalHint: [0, 0, 1],
        binormalHint: [1, 0, 0],
        smoothCapNormals: true
    }));
    const rudderMesh = markNamedPart(makeMesh('fin_rudder_blade', rudderGeo, matTrim));
    rudderOffset.add(rudderMesh);

    const trimTab = markNamedPart(makeMesh(
        'fin_rudder_trim_tab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.36 * S, 0.08 * S, 0.006 * S, 1, 2.5)),
        matMetal
    ));
    trimTab.position.set(0, -0.18 * S, -(L.rudderChordRoot * 0.84));
    rudderOffset.add(trimTab);

    // Static Discharge Wicks on Rudder Trailing Edge
    const wickGeo = makeLatheProfile([[0.009 * S, 0], [0.005 * S, 0.13 * S], [0, 0.14 * S]], 6);
    wickGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const yLocal = -L.rudderH * 0.36 + i * (L.rudderH * 0.36);
        const tFrac = (yLocal + L.rudderH * 0.5) / L.rudderH;
        const chordAtY = L.rudderChordRoot * (1 - tFrac) + L.rudderChordTip * tFrac;
        const wick = makeMesh(`fin_static_wick_${i + 1}`, wickGeo, matRubber);
        wick.position.set(0, yLocal, -chordAtY + 0.015 * S);
        rudderOffset.add(wick);
    }
    wickGeo.dispose();

    // Sculpted Hinge Knuckles Bridging Vertical Fin to Rudder
    const hingeGeo = makeRoundedBox(0.082 * S, 0.048 * S, 0.09 * S, 0.012 * S, 1, 2.45);
    for (let h = 0; h < 3; h++) {
        const hy = L.rudderBotY + 0.14 * S + h * 0.48 * S;
        const knuckle = makeMesh(`fin_hinge_knuckle_${h + 1}`, hingeGeo, matMetal);
        knuckle.position.set(0, hy, L.rudderHingeZ + 0.01 * S);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 4. Tip Fairing Cap & Rotating Anti-Collision Beacon (rotor_pivot)
    const tipCap = markNamedPart(makeMesh(
        'fin_tip_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.finTipHalfT * 2.35, 0.068 * S, L.finTipChord * 1.12, 0.022 * S, 2, 2.3)),
        matFairing
    ));
    tipCap.position.set(0, L.finTopY + 0.018 * S, zCenterTip - 0.02 * S);
    animGroup.add(tipCap);

    const beaconCollar = makeMesh(
        'fin_beacon_collar',
        makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.026 * S], [0.058 * S, 0.036 * S], [0, 0.036 * S]], 12),
        matMetal
    );
    beaconCollar.position.set(0, L.finTopY + 0.046 * S, L.beaconZ);
    animGroup.add(beaconCollar);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beaconY + 0.072 * S, L.beaconZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reflectorGeo = makeBeveledExtrude(makeCogPoints(6, 0.034 * S, 0.022 * S, 0.42), 0.042 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    rotorPivot.add(markNamedPart(makeMesh('fin_beacon_reflector', reflectorGeo, matRotor)));
    reflectorGeo.dispose();

    const beaconCore = makeMesh('fin_beacon_core', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0, L.beaconY + 0.072 * S, L.beaconZ);
    const beaconDome = markNamedPart(makeMesh('fin_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlass, false));
    beaconDome.position.set(0, L.beaconY + 0.074 * S, L.beaconZ);
    animGroup.add(beaconCore, beaconDome);

    // 5. Macro Asymmetry: +X Recessed Rudder-Drive Pinion Gear Bay (gear_pivot)
    const actuatorBay = markNamedPart(makeMesh(
        'fin_actuator_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.075 * S, 0.22 * S, 0.26 * S, 0.024 * S, 0.042 * S, 0.010 * S, { upAxis: '+x' })),
        matMetal
    ));
    actuatorBay.position.set(L.fairingHalfW - 0.015 * S, L.actuatorY, L.actuatorZ);
    animGroup.add(actuatorBay);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.fairingHalfW + 0.026 * S, L.actuatorY, L.actuatorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.45), 0.038 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('fin_actuator_pinion', pinionGeo, matGear)));
    pinionGeo.dispose();
    const pinionHubGeo = makeLatheProfile([[0, -0.028 * S], [0.028 * S, -0.028 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 10);
    pinionHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('fin_actuator_hub', pinionHubGeo, matFairing));
    pinionHubGeo.dispose();

    // 6. Macro Asymmetry: -X Circular Hydraulic Pressure Gauge & Pitot Telemetry Mast
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.038 * S],
        [L.rGauge * 0.96, 0.048 * S], [0, 0.048 * S]
    ], 14);
    gaugeHousingGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('fin_hydraulic_gauge_body', gaugeHousingGeo, matMetal));
    gaugeHousing.position.set(-L.fairingHalfW + 0.01 * S, L.actuatorY, L.actuatorZ + 0.14 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_fin_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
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
        ctx2d.fillText('HYD', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    mountSurfaceDecal('fin_hydraulic_gauge_face', gaugeHousing, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const pitotBase = makeMesh('fin_pitot_base', makeRoundedBox(0.045 * S, 0.055 * S, 0.09 * S, 0.010 * S, 1, 2.5), matMetal);
    pitotBase.position.set(-(L.finRootHalfT + 0.01 * S), L.finRootY + 0.42 * S, zCenterMid + 0.14 * S);
    const pitotProbe = makeStrutBetween(
        'fin_pitot_probe',
        [-(L.finRootHalfT + 0.02 * S), L.finRootY + 0.42 * S, zCenterMid + 0.16 * S],
        [-(L.finRootHalfT + 0.08 * S), L.finRootY + 0.42 * S, zCenterMid + 0.34 * S],
        [0.014 * S, 0.007 * S],
        matMetal,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    animGroup.add(pitotBase, pitotProbe);

    // Aft Cooling Louver Ribs on Dorsal Fairing (Back-3/4 Polish)
    const louverGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.055 * S, 0.005 * S, 1, 2.6);
    for (let k = 0; k < 3; k++) {
        const louver = makeMesh(`fin_aft_louver_${k + 1}`, louverGeo, matRubber);
        louver.position.set(0, L.baseH + 0.16 * S + k * 0.052 * S, -L.fairingD * 0.5 - 0.01 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // 7. Optional Canted Horizontal Trim Stabilizer Winglets (hasTrimWinglets)
    if (hasTrimWinglets) {
        const endplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.15 * S, 0.24 * S, 0.008 * S, 1, 2.4));
        const tipLampGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingPath = [
                [sgn * (L.fairingHalfW - 0.05 * S), L.wingletRootY, L.wingletRootZ],
                [sgn * (L.wingletSpan * 0.58), L.wingletRootY + 0.035 * S, L.wingletRootZ - 0.10 * S],
                [sgn * L.wingletSpan, L.wingletRootY + 0.075 * S, L.wingletRootZ - 0.20 * S]
            ];
            const wingStations = [
                { t: 0.0, profile: makeAirfoilLoop(0.46 * S, 0.044 * S, 0.22), scale: 1.0 },
                { t: 0.5, profile: makeAirfoilLoop(0.34 * S, 0.032 * S, 0.22), scale: 1.0 },
                { t: 1.0, profile: makeAirfoilLoop(0.22 * S, 0.022 * S, 0.22), scale: 1.0 }
            ];
            const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(wingPath, wingStations, {
                tubularSeg: 8,
                radialSeg: 14,
                normalHint: [0, 0, 1],
                binormalHint: [0, 1, 0],
                smoothCapNormals: true
            }));
            animGroup.add(markNamedPart(makeMesh(`fin_trim_winglet_${tag}`, wingGeo, matSkin)));

            const endplate = makeMesh(`fin_winglet_endplate_${tag}`, endplateGeo, matTrim);
            endplate.position.set(sgn * (L.wingletSpan + 0.006 * S), L.wingletRootY + 0.095 * S, L.wingletRootZ - 0.20 * S);
            animGroup.add(endplate);

            const tipLamp = makeMesh(`fin_winglet_lamp_${tag}`, tipLampGeo, matGlow, false);
            tipLamp.position.set(sgn * (L.wingletSpan + 0.018 * S), L.wingletRootY + 0.14 * S, L.wingletRootZ - 0.10 * S);
            animGroup.add(tipLamp);
        }
        endplateGeo.dispose();
        tipLampGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.baseH + 0.065 * S, L.fairingD * 0.5 + 0.07 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.baseH + 0.085 * S, -L.fairingD * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('beacon_fx', animGroup, [0, L.beaconY + 0.13 * S, L.beaconZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, dorsalFairing], { name: 'col_fin_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([finBlade, tipCap], { name: 'col_fin_vertical', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rudderMesh], { name: 'col_fin_rudder', type: 'box', parentNode: rudderOffset, layer: 'mechanism' });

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