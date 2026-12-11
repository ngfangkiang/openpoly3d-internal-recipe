// Asset: rocket_structural_tube | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Hollow Interstage Structural Tube

export const meta = {
    id: 'rocket_structural_tube',
    name: 'Rocket Structural Tube',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stackable_module'],
    sceneTags: ['rocket', 'structural_tube', 'interstage', 'space', 'aerospace', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titan_graphite', 'hazard_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        stringerCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasExternalRaceway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Interstage',
            values: { colorway: 'orbital_white', accentColor: '', tubeHeightRatio: 1.0, stringerCount: 8, hasExternalRaceway: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Graphite Adapter',
            values: { colorway: 'titan_graphite', accentColor: '', tubeHeightRatio: 0.75, stringerCount: 6, hasExternalRaceway: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Gold Boost Stage',
            values: { colorway: 'hazard_gold', accentColor: '', tubeHeightRatio: 1.35, stringerCount: 12, hasExternalRaceway: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Launch Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', tubeHeightRatio: 1.0, stringerCount: 10, hasExternalRaceway: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Graphite Cylinder',
            values: { colorway: 'titan_graphite', accentColor: '#FF9E2C', tubeHeightRatio: 1.15, stringerCount: 8, hasExternalRaceway: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rocket_fuel_tank', 'rocket_engine_bell', 'rocket_payload_fairing', 'orbital_docking_collar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titan_graphite', 'hazard_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeHeightRatio = clamp(options.tubeHeightRatio, 0.75, 1.35, 1.0);
    const stringerCount = clampInt(options.stringerCount, 6, 12, 8);
    const hasExternalRaceway = options.hasExternalRaceway !== undefined ? Boolean(options.hasExternalRaceway) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeHeightRatio, stringerCount, hasExternalRaceway, nightMode, scale: S });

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
        orbital_white: { hull: '#E6ECF2', trim: '#38414C', hardware: '#B8C4D0', rotor: '#D4A24C', rubber: '#262B33', glow: '#00E5FF', stripe: '#1E242C' },
        titan_graphite: { hull: '#464F5B', trim: '#2B313A', hardware: '#C4CFD9', rotor: '#D97B2B', rubber: '#1F2329', glow: '#FF9E2C', stripe: '#D97B2B' },
        hazard_gold: { hull: '#D4A24C', trim: '#343B44', hardware: '#C8D2DC', rotor: '#DCE4EC', rubber: '#22262E', glow: '#3FB950', stripe: '#22262E' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeH = 1.68 * tubeHeightRatio * S;
    const flangeH = 0.13 * S;
    const L = strictLayout({
        S,
        tubeH,
        midY: tubeH * 0.5,
        flangeH,
        rOuter: 0.62 * S,
        rInner: 0.52 * S,
        rFlange: 0.71 * S,
        rBand: 0.652 * S,
        rRingOuter: 0.675 * S,
        rRingInner: 0.575 * S,
        ringY: tubeH + 0.032 * S,
        bayW: 0.34 * S,
        bayH: 0.42 * S,
        bayD: 0.14 * S,
        bayZ: 0.615 * S,
        rearZ: -0.615 * S,
        racewayAz: 1.18,
        rPipe: 0.024 * S,
        rGauge: 0.088 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_tube_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tube_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_tube_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_tube_lock_ring', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_tube_gasket', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_tube_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTelemetryScreen = makeCanvasDecal('mat_tube_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('STG-02 BUS', 28, 56, w - 56);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('LOAD: NOMINAL', 28, 96, w - 56);
        ctx2d.fillText('RING: LOCKED', 28, 126, w - 56);
        for (let i = 0; i < 4; i++) {
            const barW = (0.38 + i * 0.14) * (w - 64);
            ctx2d.fillStyle = i === 3 ? glowHex : '#2D4A68';
            ctx2d.fillRect(28, 152 + i * 22, barW, 13);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_tube_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(8, 18, w - 16, 42);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('STRUCTURAL // STG-02', 22, 49, w - 44);
        ctx2d.fillStyle = pal.rotor;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(16 + i * 44, 74, 24, 18);
        }
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('MAX AXIAL 4200 kN', 22, 118, w - 44);
    }, { width: 320, height: 140, roughness: 0.55, metalness: 0.05 });

    const matGauge = makeCanvasDecal('mat_tube_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('PSI', w * 0.38, h * 0.76, w * 0.28);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tube_hull) matByName.mat_tube_hull.color.set(p.hull);
        if (matByName.mat_tube_trim) matByName.mat_tube_trim.color.set(p.trim);
        if (matByName.mat_tube_hardware) matByName.mat_tube_hardware.color.set(p.hardware);
        if (matByName.mat_tube_lock_ring) matByName.mat_tube_lock_ring.color.set(p.rotor);
        if (matByName.mat_tube_gasket) matByName.mat_tube_gasket.color.set(p.rubber);
        if (matByName.mat_tube_beacon) {
            matByName.mat_tube_beacon.color.set(g);
            setDayEmissive(matByName.mat_tube_beacon, g, 0.28);
            setNightEmissive(matByName.mat_tube_beacon, g, 1.55);
        }
        if (matByName.mat_tube_telemetry_ui) {
            setDayEmissive(matByName.mat_tube_telemetry_ui, g, 0.22);
            setNightEmissive(matByName.mat_tube_telemetry_ui, g, 1.25);
        }
        if (matByName.mat_tube_pressure_gauge) {
            setDayEmissive(matByName.mat_tube_pressure_gauge, g, 0.20);
            setNightEmissive(matByName.mat_tube_pressure_gauge, g, 1.10);
        }
    });

    const segCirc = lodSeg(28, 18);

    // 1. Primary Massing: Watertight Hollow Double-Walled Structural Cylinder + Flanges
    const hullProfile = [
        [L.rInner, 0.008 * S],
        [L.rFlange - 0.018 * S, 0.008 * S],
        [L.rFlange, 0.026 * S],
        [L.rFlange, L.flangeH - 0.018 * S],
        [L.rFlange - 0.022 * S, L.flangeH],
        [L.rOuter + 0.024 * S, L.flangeH + 0.018 * S],
        [L.rOuter, L.flangeH + 0.048 * S],
        [L.rOuter, L.tubeH - L.flangeH - 0.048 * S],
        [L.rOuter + 0.024 * S, L.tubeH - L.flangeH - 0.018 * S],
        [L.rFlange - 0.022 * S, L.tubeH - L.flangeH],
        [L.rFlange, L.tubeH - L.flangeH + 0.018 * S],
        [L.rFlange, L.tubeH - 0.018 * S],
        [L.rFlange - 0.018 * S, L.tubeH],
        [L.rInner, L.tubeH],
        [L.rInner, L.tubeH - L.flangeH],
        [L.rInner + 0.018 * S, L.tubeH - L.flangeH - 0.03 * S],
        [L.rInner + 0.018 * S, L.flangeH + 0.03 * S],
        [L.rInner, L.flangeH],
        [L.rInner, 0.008 * S]
    ];
    const hullShell = markNamedPart(makeMesh('tube_shell_main', bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, segCirc, null, 38)), matHull));
    animGroup.add(hullShell);

    // Lower rubber isolation gasket seated at y = 0 (cleanly steps below flange bottom)
    const gasketProfile = [
        [L.rInner + 0.01 * S, 0],
        [L.rFlange - 0.024 * S, 0],
        [L.rFlange - 0.024 * S, 0.016 * S],
        [L.rInner + 0.01 * S, 0.016 * S],
        [L.rInner + 0.01 * S, 0]
    ];
    const lowerGasket = markNamedPart(makeMesh('tube_lower_gasket', makeLatheProfile(gasketProfile, segCirc, null, 35), matRubber));
    animGroup.add(lowerGasket);

    // Internal stiffening bulkhead ring + 4 radial gussets (visible from top-down view)
    const innerRingProfile = [
        [L.rInner - 0.068 * S, L.midY - 0.042 * S],
        [L.rInner + 0.024 * S, L.midY - 0.042 * S],
        [L.rInner + 0.024 * S, L.midY + 0.042 * S],
        [L.rInner - 0.068 * S, L.midY + 0.042 * S],
        [L.rInner - 0.068 * S, L.midY - 0.042 * S]
    ];
    const innerRing = markNamedPart(makeMesh('tube_inner_bulkhead_ring', makeLatheProfile(innerRingProfile, segCirc, null, 35), matTrim));
    animGroup.add(innerRing);

    const gussetGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.10 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gusset = makeMesh(`tube_inner_gusset_${i + 1}`, gussetGeo, matHardware);
        const rPos = L.rInner - 0.022 * S;
        gusset.position.set(Math.sin(ang) * rPos, L.midY, Math.cos(ang) * rPos);
        gusset.rotation.y = ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 2. Secondary Massing: Central Girth Stiffener Band + Longitudinal Stringers
    const girthProfile = [
        [L.rOuter - 0.01 * S, L.midY - 0.065 * S],
        [L.rBand, L.midY - 0.055 * S],
        [L.rBand, L.midY + 0.055 * S],
        [L.rOuter - 0.01 * S, L.midY + 0.065 * S],
        [L.rOuter - 0.01 * S, L.midY - 0.065 * S]
    ];
    const girthBand = markNamedPart(makeMesh('tube_girth_stiffener', bakeConvexEdgeHighlight(makeLatheProfile(girthProfile, segCirc, null, 36)), matTrim));
    animGroup.add(girthBand);

    const stringerSpan = L.tubeH - L.flangeH * 2 - 0.03 * S;
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, stringerSpan, 0.044 * S, 0.010 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);

    for (let i = 0; i < stringerCount; i++) {
        const ang = (i / stringerCount) * Math.PI * 2 + (Math.PI / stringerCount);
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const rib = makeMesh(`tube_stringer_${i + 1}`, stringerGeo, matTrim);
        rib.position.set(sinA * (L.rOuter + 0.008 * S), L.midY, cosA * (L.rOuter + 0.008 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);

        const rBolt = L.rFlange - 0.048 * S;
        const topBolt = makeMesh(`tube_top_bolt_${i + 1}`, boltGeo, matHardware);
        topBolt.position.set(sinA * rBolt, L.tubeH - 0.006 * S, cosA * rBolt);
        animGroup.add(topBolt);

        const botBolt = makeMesh(`tube_bot_bolt_${i + 1}`, boltGeo, matHardware);
        botBolt.position.set(sinA * rBolt, L.flangeH - 0.006 * S, cosA * rBolt);
        animGroup.add(botBolt);
    }
    stringerGeo.dispose();
    boltGeo.dispose();

    // 4 Hoist Lugs on Lower Flange
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`tube_hoist_lug_${i + 1}`, lugGeo, matHardware);
        lug.position.set(Math.sin(ang) * (L.rFlange - 0.01 * S), L.flangeH * 0.52, Math.cos(ang) * (L.rFlange - 0.01 * S));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Front (+Z) Recessed Avionics Inspection Bay + Hinged Hatch
    const bayHousing = markNamedPart(makeMesh(
        'tube_front_bay_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, 0.055 * S, 0.012 * S, { upAxis: '+z' })),
        matTrim
    ));
    bayHousing.position.set(0, L.midY, L.bayZ);
    animGroup.add(bayHousing);

    mountSurfaceDecal('tube_telemetry_screen', bayHousing, matTelemetryScreen, [L.bayW - 0.09 * S, L.bayH - 0.11 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [-L.bayW * 0.44, L.midY, L.bayZ + L.bayD * 0.5 + 0.004 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-115, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_preview_offset', { rot: [0, -0.42, 0] });
    const hatchDoor = markNamedPart(makeMesh(
        'tube_inspect_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.86, L.bayH * 0.86, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matHull
    ));
    hatchDoor.position.set(L.bayW * 0.43, 0, 0.013 * S);
    const hatchLatch = makeMesh('tube_hatch_latch', makeRoundedBox(0.026 * S, 0.088 * S, 0.028 * S, 0.006 * S, 1, 2.5), matRotor);
    hatchLatch.position.set(L.bayW * 0.78, 0, 0.028 * S);
    hatchOffset.add(hatchDoor, hatchLatch);

    // Front-Upper Stage Stencil Plaque
    const stencilPlate = markNamedPart(makeMesh(
        'tube_stencil_plaque',
        makeRoundedBox(0.36 * S, 0.15 * S, 0.045 * S, 0.008 * S, 1, 2.5),
        matHull
    ));
    stencilPlate.position.set(0, L.tubeH - L.flangeH - 0.17 * S, L.rOuter - 0.005 * S);
    animGroup.add(stencilPlate);
    mountSurfaceDecal('tube_stage_stencil', stencilPlate, matStencil, [0.32 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Back (-Z) RCS / Purge Manifold + Twin Flanged Umbilical Ports
    const rearManifold = markNamedPart(makeMesh(
        'tube_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.14 * S, 0.024 * S, 2, L.smooth)),
        matTrim
    ));
    rearManifold.position.set(0, L.midY, L.rearZ);
    animGroup.add(rearManifold);

    const louverGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const louver = makeMesh(`tube_rear_louver_${f + 1}`, louverGeo, matHardware);
        louver.position.set(0, L.midY - 0.08 * S + f * 0.08 * S, L.rearZ - 0.072 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.028 * S],
        [0.082 * S, 0.028 * S], [0.082 * S, 0.125 * S], [0.055 * S, 0.125 * S], [0.055 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`tube_umbilical_port_${sgn > 0 ? 'a' : 'b'}`, portFlangeGeo, matHardware));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.22 * S, L.midY, L.rearZ - 0.01 * S);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // 5. Top Concentric Rotary Separation-Lock Ring (`ring_outer_pivot`, aoAxis: 'radial_y')
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringTeeth = 20;
    const ringPts = makeCogPoints(ringTeeth, L.rRingOuter, L.rRingOuter - 0.038 * S, 0.45);
    const holePts = [];
    const holeSegs = 24;
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner]);
    }
    const lockRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, 0.052 * S, 0.008 * S, {
        axis: 'y', bevelSegments: 1, holes: [holePts]
    }));
    ringPivot.add(markNamedPart(makeMesh('tube_lock_ring_gear', lockRingGeo, matRotor)));
    lockRingGeo.dispose();

    const latchDogGeo = makeRoundedBox(0.075 * S, 0.068 * S, 0.092 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const dog = makeMesh(`tube_capture_latch_${i + 1}`, latchDogGeo, matHardware);
        const rDog = (L.rRingOuter + L.rRingInner) * 0.5;
        dog.position.set(Math.sin(ang) * rDog, 0.022 * S, Math.cos(ang) * rDog);
        dog.rotation.y = ang;
        ringPivot.add(dog);
    }
    latchDogGeo.dispose();

    // 6. Hero Asymmetric Accent: External Avionics & Cryo Raceway (strictly below top rotary ring)
    if (hasExternalRaceway) {
        const sinR = Math.sin(L.racewayAz);
        const cosR = Math.cos(L.racewayAz);
        const tanX = cosR;
        const tanZ = -sinR;
        const rRace = L.rOuter + 0.052 * S;
        const yBot = L.flangeH + 0.06 * S;
        const yTop = L.tubeH - L.flangeH - 0.08 * S;

        for (const sgn of [-1, 1]) {
            const px = sinR * rRace + tanX * sgn * 0.042 * S;
            const pz = cosR * rRace + tanZ * sgn * 0.042 * S;
            const pipeGeo = makeTaperedTube(
                [[px, yBot, pz], [px, L.midY, pz], [px, yTop, pz]],
                L.rPipe, 8, 10, { capEnds: true }
            );
            animGroup.add(markNamedPart(makeMesh(`tube_raceway_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matHardware)));
        }

        const clampGeo = makeRoundedBox(0.16 * S, 0.052 * S, 0.11 * S, 0.010 * S, 1, 2.5);
        for (let c = 0; c < 3; c++) {
            const cy = yBot + (c + 0.5) * ((yTop - yBot) / 3);
            const clampMesh = makeMesh(`tube_raceway_clamp_${c + 1}`, clampGeo, matTrim);
            clampMesh.position.set(sinR * (L.rOuter + 0.032 * S), cy, cosR * (L.rOuter + 0.032 * S));
            clampMesh.rotation.y = L.racewayAz;
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'tube_umbilical_junction',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.14 * S, 0.020 * S, 2, L.smooth)),
            matTrim
        ));
        const jY = L.flangeH + 0.18 * S;
        jBox.position.set(sinR * (L.rOuter + 0.045 * S), jY, cosR * (L.rOuter + 0.045 * S));
        jBox.rotation.y = L.racewayAz;
        animGroup.add(jBox);

        // Circular Pressure Gauge Dial on Junction Box
        const dialBaseGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.024 * S], [L.rGauge * 0.88, 0.034 * S], [0, 0.034 * S]
        ], 16);
        dialBaseGeo.rotateX(Math.PI * 0.5);
        const dialMesh = makeMesh('tube_pressure_dial', dialBaseGeo, matHardware);
        dialMesh.position.set(sinR * (L.rOuter + 0.115 * S), jY + 0.01 * S, cosR * (L.rOuter + 0.115 * S));
        dialMesh.rotation.y = L.racewayAz;
        animGroup.add(dialMesh);
        dialBaseGeo.dispose();

        mountSurfaceDecal('tube_gauge_face', dialMesh, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialMesh
        });

        // Compact Status Beacon atop Upper Raceway Clamp (strictly <= 5% emissive area)
        const beaconHostY = yTop - 0.02 * S;
        const beaconBase = makeMesh(
            'tube_beacon_base',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.036 * S, 0.048 * S], [0, 0.048 * S]], 10),
            matTrim
        );
        beaconBase.position.set(sinR * (L.rOuter + 0.068 * S), beaconHostY, cosR * (L.rOuter + 0.068 * S));
        const beaconBulb = markNamedPart(makeMesh('tube_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false));
        beaconBulb.position.set(sinR * (L.rOuter + 0.068 * S), beaconHostY + 0.068 * S, cosR * (L.rOuter + 0.068 * S));
        animGroup.add(beaconBase, beaconBulb);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.345 * S, L.midY, L.rearZ - 0.01 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [-0.345 * S, L.midY, L.rearZ - 0.01 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.tubeH + 0.064 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'], provides: 'pipe_port' });

    addAutoCollider(hullShell, { name: 'col_tube_cylinder', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bayHousing, { name: 'col_tube_bay', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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