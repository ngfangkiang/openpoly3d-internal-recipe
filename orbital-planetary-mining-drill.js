// Asset: orbital_planetary_mining_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Description: A massive industrial space-pack drill designed for deep-crust planetary resource extraction.
// Featuring concentric rotating drill bits, structural cooling vents, pressure gauges, and flanged pipe ports.

export const meta = {
    id: 'orbital_planetary_mining_drill',
    name: 'Orbital Planetary Mining Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['drill', 'mining', 'planetary', 'space_pack', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_space_steel', options: ['deep_space_steel', 'industrial_orange', 'plasma_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 18, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        drillBladeSegments: { type: 'number', group: 'structure', default: 3, min: 3, max: 6, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heavy Extraction Unit', values: { colorway: 'deep_space_steel', accentColor: '', teethCount: 12, hasValveWheel: true, drillBladeSegments: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Survey Micro-Drill', values: { colorway: 'industrial_orange', accentColor: '', teethCount: 8, hasValveWheel: false, drillBladeSegments: 3, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Deep-Crust Bore', values: { colorway: 'plasma_emerald', accentColor: '', teethCount: 18, hasValveWheel: true, drillBladeSegments: 5, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Active Planetary Laser', values: { colorway: 'deep_space_steel', accentColor: '#00E5FF', teethCount: 12, hasValveWheel: true, drillBladeSegments: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Alloy Rotor', values: { colorway: 'industrial_orange', accentColor: '#FF9E2C', teethCount: 14, hasValveWheel: false, drillBladeSegments: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_harvester_vessel', 'plasma_smelting_forge', 'heavy_cargo_lifter', 'orbital_defense_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options and strict clamp validation
    const colorway = pick(options.colorway, ['deep_space_steel', 'industrial_orange', 'plasma_emerald'], 'deep_space_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 18, 12);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const drillBladeSegments = clampInt(options.drillBladeSegments, 3, 6, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasValveWheel, drillBladeSegments, nightMode, scale: S });

    // Design Master Palette
    const PALETTES = {
        deep_space_steel: { housing: '#3A414A', carbonCore: '#1F242D', metallicDrill: '#B8C4D0', base: '#2E333B', glow: '#FF3B6B' },
        industrial_orange: { housing: '#D4A24C', carbonCore: '#2D2214', metallicDrill: '#EEF5FB', base: '#3E3424', glow: '#FF9E2C' },
        plasma_emerald: { housing: '#2E5E4E', carbonCore: '#15241F', metallicDrill: '#9C6B3F', base: '#242A2E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_space_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Strict Layout Calculations
    const L = strictLayout({
        S,
        baseW: 1.40 * S,
        baseH: 0.20 * S,
        baseD: 1.10 * S,
        housingW: 0.92 * S,
        housingH: 0.80 * S,
        housingD: 0.76 * S,
        axleY: 0.85 * S,
        rGear: 0.46 * S,
        drillLength: 0.70 * S
    });

    // PBR Material Configurations
    const matHousing = makeMat('mat_drill_housing', 'metal_hardware', { color: pal.housing, roughness: 0.35, metalness: 0.55, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matBase = makeMat('mat_drill_base', 'stone_mineral', { color: pal.base, roughness: 0.90, metalness: 0.02 });
    const matRotor = makeMat('mat_drill_rotor', 'metal_hardware', { color: pal.carbonCore, roughness: 0.44, metalness: 0.40 });
    const matBlade = makeMat('mat_drill_blade', 'metal_hardware', { color: pal.metallicDrill, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_drill_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_space_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_housing) matByName.mat_drill_housing.color.set(p.housing);
        if (matByName.mat_drill_blade) matByName.mat_drill_blade.color.set(p.metallicDrill);
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(g);
            setDayEmissive(matByName.mat_drill_beacon, g, 0.25);
            setNightEmissive(matByName.mat_drill_beacon, g, 1.60);
        }
    });

    // Step 1: Base Platform
    const platform = markNamedPart(makeMesh('drill_concrete_platform', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5), matBase));
    platform.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(platform);

    // Base Anchor Bolts
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drill_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBlade);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Side Stabilizers / Braces
    const braceGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const brace = makeMesh(`drill_side_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matHousing);
        brace.position.set(sx * 0.56 * S, L.baseH + 0.02 * S, -0.05 * S);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // Step 2: Main Mechanical Housing
    const housing = markNamedPart(makeMesh('drill_power_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.05 * S, 2, 2.55)), matHousing));
    housing.position.set(0, L.baseH + L.housingH * 0.5, -0.12 * S);
    animGroup.add(housing);

    // Rear Structural Cooling Vents
    const finGeo = makeRoundedBox(0.70 * S, 0.035 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drill_cooling_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.14 * S, -0.46 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Pressure Gauge Telemetry Decal
    const matGauge = makeCanvasDecal('mat_drill_telemetry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        // Inner markings
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, shape: 'circle', dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('drill_pressure_meter', housing, matGauge, [0.24 * S, 0.24 * S], { face: '+z', offsetUV: [-0.25 * S, 0.20 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    const gaugeRimGeo = new THREE.TorusGeometry(0.125 * S, 0.015 * S, 8, 16);
    const gaugeRim = makeMesh('drill_gauge_bezel', gaugeRimGeo, matBlade);
    gaugeRim.position.set(-0.25 * S, L.baseH + L.housingH * 0.5 + 0.20 * S, 0.205 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    // Status Beacon Signal Core
    const beaconBase = makeMesh('drill_beacon_bracket', makeLatheProfile([[0.08 * S, 0], [0.08 * S, 0.04 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 10), matHousing);
    beaconBase.position.set(0.30 * S, L.baseH + L.housingH + 0.01 * S, -0.12 * S);
    const beacon = makeMesh('drill_power_beacon', new THREE.SphereGeometry(0.07 * S, 10, 8), matGlow, false);
    beacon.position.set(0.30 * S, L.baseH + L.housingH + 0.07 * S, -0.12 * S);
    animGroup.add(beaconBase, beacon);

    // Heavy Pipe Flanges for planetary fluid extraction
    const flangeGeo = makeLatheProfile([[0.10 * S, 0], [0.18 * S, 0], [0.18 * S, 0.05 * S], [0.13 * S, 0.05 * S], [0.13 * S, 0.20 * S], [0.10 * S, 0.20 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`drill_flange_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.46 * S, L.axleY, -0.12 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Step 3: Rotary Kinematic Systems (The Drilling Head)
    // Primary Drilling Rotor Pivot
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0.24 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));

    // Solid Shaft Core of the Drill Assembly
    const coreProfile = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.10 * S, L.drillLength * 0.3], [0.08 * S, L.drillLength * 0.7], [0.01 * S, L.drillLength]], 14);
    coreProfile.rotateX(Math.PI * 0.5);
    const coreMesh = makeMesh('drill_bore_core', coreProfile, matRotor);
    rotorPivot.add(coreMesh);
    coreProfile.dispose();

    // Concentric Gear Base Plate on Rotor Base
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.82, 0.45), 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    const baseCog = makeMesh('drill_power_cog', cogGeo, matBlade);
    baseCog.position.set(0, 0, -0.04 * S);
    rotorPivot.add(baseCog);
    cogGeo.dispose();

    // Helical Drilling Blades (Sculpted using lathe profile slices)
    const segmentAngle = (Math.PI * 2) / drillBladeSegments;
    const bladeW = 0.09 * S;
    const bladeGeo = makeRoundedBox(bladeW, 0.12 * S, L.drillLength, 0.015 * S, 2, 2.5);

    for (let b = 0; b < drillBladeSegments; b++) {
        const bladeAngle = b * segmentAngle;
        const bladeHolder = K.makeGroup(`drill_blade_assembly_${b + 1}`);
        bladeHolder.rotation.z = bladeAngle;
        
        const bladeInstance = makeMesh(`drill_blade_segment_${b + 1}`, bladeGeo, matBlade);
        // Tilt the blades forward and inward to form a conical drilling head
        bladeInstance.position.set(0.14 * S, 0, L.drillLength * 0.4);
        bladeInstance.rotation.set(0.12, -0.25, 0.45); // Pitch, Yaw, Roll of helical twist
        
        bladeHolder.add(bladeInstance);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Step 4: Optional Hydraulic Valve System
    if (hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.baseH + L.housingH + 0.04 * S, -0.28 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        
        const rimGeo = new THREE.TorusGeometry(0.20 * S, 0.025 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('drill_valve_rim', rimGeo, matBlade));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.38 * S, 0.025 * S, 0.025 * S, 0.006 * S, 1, 2.6);
        const sp1 = makeMesh('drill_valve_spoke_1', spokeGeo, matHousing);
        const sp2 = makeMesh('drill_valve_spoke_2', spokeGeo, matHousing);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // Step 5: Sockets & S-Tier Collision Boxes
    addSocket('port_a', animGroup, [-0.64 * S, L.axleY, -0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.64 * S, L.axleY, -0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_mining_drill_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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