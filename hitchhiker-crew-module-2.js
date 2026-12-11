// Asset: hitchhiker_crew_module | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hitchhiker_crew_module',
    name: 'Hitchhiker Crew Module',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'airlock_hatch'],
    sceneTags: ['space', 'space_station', 'crew_module', 'habitat', 'aerospace', 'orbital', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'agency_cobalt', 'mars_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moduleHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.5, step: 0.1 },
        hasEvaRails: { type: 'boolean', group: 'structure', default: true },
        hasSolarComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Habitat', values: { colorway: 'orbital_white', accentColor: '', moduleHeight: 2.0, hasEvaRails: true, hasSolarComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transfer Can', values: { colorway: 'agency_cobalt', accentColor: '', moduleHeight: 1.6, hasEvaRails: false, hasSolarComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Long-Stay', values: { colorway: 'mars_ochre', accentColor: '', moduleHeight: 2.5, hasEvaRails: true, hasSolarComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Orbital Night Eclipse', values: { colorway: 'orbital_white', accentColor: '#00E5FF', moduleHeight: 2.1, hasEvaRails: true, hasSolarComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Station Core Module', values: { colorway: 'agency_cobalt', accentColor: '#FF9E2C', moduleHeight: 2.2, hasEvaRails: true, hasSolarComms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_docking_collar', 'solar_truss_array', 'eva_airlock_pod', 'lunar_lander_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'agency_cobalt', 'mars_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moduleHeight = clamp(options.moduleHeight, 1.6, 2.5, 2.0);
    const hasEvaRails = options.hasEvaRails !== undefined ? Boolean(options.hasEvaRails) : true;
    const hasSolarComms = options.hasSolarComms !== undefined ? Boolean(options.hasSolarComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, moduleHeight, hasEvaRails, hasSolarComms, nightMode, scale: S });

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
        orbital_white: { hull: '#E6ECF2', trim: '#3A414A', metal: '#B8C4D0', rail: '#E5A93B', cabin: '#FFBE6B', glow: '#00E5FF' },
        agency_cobalt: { hull: '#D8E3EE', trim: '#284B7A', metal: '#C2CDD8', rail: '#F29F3D', cabin: '#FFD08A', glow: '#38D9FF' },
        mars_ochre: { hull: '#DFCEB8', trim: '#4A3B34', metal: '#B8B0A4', rail: '#D4763B', cabin: '#FFAE52', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const botCollarH = 0.20 * S;
    const topCollarH = 0.24 * S;
    const bodyH = moduleHeight * S;
    const totalH = botCollarH + bodyH + topCollarH;
    const rHull = 1.18 * S;
    const rCollar = 0.94 * S;

    const L = strictLayout({
        S,
        botCollarH,
        topCollarH,
        bodyH,
        totalH,
        rHull,
        rCollar,
        bodyBaseY: botCollarH,
        bodyMidY: botCollarH + bodyH * 0.50,
        bodyTopY: botCollarH + bodyH,
        topCollarY: botCollarH + bodyH + topCollarH * 0.48,
        hatchY: botCollarH + bodyH * 0.46,
        hatchW: 0.62 * S,
        hatchH: 0.88 * S,
        airlockFrontZ: rHull + 0.11 * S,
        rPorthole: 0.22 * S,
        rTank: 0.16 * S,
        rGauge: 0.115 * S,
        rDish: 0.34 * S,
        hasEvaRails,
        hasSolarComms
    });

    const matHull = makeMat('mat_hab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_hab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRail = makeMat('mat_hab_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_hab_rubber', 'secondary_trim', {
        color: '#232830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCabin = makeMat('mat_hab_cabin', 'emissive_core', {
        color: pal.cabin, roughness: 0.22, metalness: 0.04,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.35
    });
    const matGlow = makeMat('mat_hab_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_trim) matByName.mat_hab_trim.color.set(p.trim);
        if (matByName.mat_hab_metal) matByName.mat_hab_metal.color.set(p.metal);
        if (matByName.mat_hab_rail) matByName.mat_hab_rail.color.set(p.rail);
        if (matByName.mat_hab_cabin) {
            matByName.mat_hab_cabin.color.set(p.cabin);
            setDayEmissive(matByName.mat_hab_cabin, p.cabin, 0.24);
            setNightEmissive(matByName.mat_hab_cabin, p.cabin, 1.35);
        }
        if (matByName.mat_hab_beacon) {
            matByName.mat_hab_beacon.color.set(g);
            setDayEmissive(matByName.mat_hab_beacon, g, 0.32);
            setNightEmissive(matByName.mat_hab_beacon, g, 1.55);
        }
    });

    const segC = lodSeg(28, 16);

    // 1. Primary Massing: Bottom Docking Bulkhead + Pressurized Crew Hull + Girth Bands
    const botCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.96, 0],
        [L.rCollar * 1.02, 0.04 * S],
        [L.rCollar * 1.02, 0.11 * S],
        [L.rHull * 0.94, 0.16 * S],
        [L.rHull * 0.96, L.botCollarH + 0.02 * S],
        [0, L.botCollarH + 0.02 * S]
    ], segC));
    const botCollar = markNamedPart(makeMesh('hab_bottom_collar', botCollarGeo, matTrim));
    animGroup.add(botCollar);

    const botGasketGeo = makeLatheProfile([
        [L.rCollar * 0.92, 0.015 * S],
        [L.rCollar * 1.035, 0.015 * S],
        [L.rCollar * 1.035, 0.055 * S],
        [L.rCollar * 0.92, 0.055 * S]
    ], segC);
    animGroup.add(makeMesh('hab_bottom_gasket', botGasketGeo, matRubber));

    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyBaseY],
        [L.rHull * 0.93, L.bodyBaseY],
        [L.rHull, L.bodyBaseY + 0.11 * S],
        [L.rHull, L.bodyMidY - 0.06 * S],
        [L.rHull * 0.985, L.bodyMidY - 0.03 * S],
        [L.rHull * 0.985, L.bodyMidY + 0.03 * S],
        [L.rHull, L.bodyMidY + 0.06 * S],
        [L.rHull, L.bodyTopY - 0.11 * S],
        [L.rHull * 0.93, L.bodyTopY],
        [0, L.bodyTopY]
    ], segC));
    const hullMain = markNamedPart(makeMesh('hab_main_hull', hullGeo, matHull));
    animGroup.add(hullMain);

    const bandGeo = makeLatheProfile([
        [L.rHull * 0.985, -0.045 * S],
        [L.rHull + 0.022 * S, -0.035 * S],
        [L.rHull + 0.022 * S, 0.035 * S],
        [L.rHull * 0.985, 0.045 * S]
    ], segC);
    const lowerBand = markNamedPart(makeMesh('hab_lower_band', bandGeo, matTrim));
    lowerBand.position.y = L.bodyBaseY + 0.16 * S;
    const upperBand = markNamedPart(makeMesh('hab_upper_band', bandGeo, matTrim));
    upperBand.position.y = L.bodyTopY - 0.16 * S;
    animGroup.add(lowerBand, upperBand);
    bandGeo.dispose();

    const waistGeo = makeLatheProfile([
        [L.rHull * 0.978, -0.024 * S],
        [L.rHull + 0.014 * S, -0.018 * S],
        [L.rHull + 0.014 * S, 0.018 * S],
        [L.rHull * 0.978, 0.024 * S]
    ], segC);
    const waistBelt = markNamedPart(makeMesh('hab_waist_belt', waistGeo, matMetal));
    waistBelt.position.y = L.bodyMidY;
    animGroup.add(waistBelt);

    // 2. Top Docking Collar + Rotating Capture Ring (Mandatory rotary_mechanism rotor_pivot)
    const topBaseGeo = makeLatheProfile([
        [0, L.bodyTopY - 0.02 * S],
        [L.rHull * 0.91, L.bodyTopY - 0.02 * S],
        [L.rCollar * 1.03, L.bodyTopY + 0.07 * S],
        [L.rCollar * 1.03, L.bodyTopY + 0.12 * S],
        [0, L.bodyTopY + 0.12 * S]
    ], segC);
    const topBaseMesh = markNamedPart(makeMesh('hab_top_collar_base', topBaseGeo, matTrim));
    animGroup.add(topBaseMesh);

    const topGasketGeo = makeLatheProfile([
        [L.rCollar * 0.94, L.bodyTopY + 0.085 * S],
        [L.rCollar * 1.045, L.bodyTopY + 0.085 * S],
        [L.rCollar * 1.045, L.bodyTopY + 0.125 * S],
        [L.rCollar * 0.94, L.bodyTopY + 0.125 * S]
    ], segC);
    animGroup.add(makeMesh('hab_top_gasket', topGasketGeo, matRubber));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topCollarY, 0], {
        role: 'docking_capture_ring',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const captureRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [L.rCollar * 0.96, -0.02 * S],
        [L.rCollar * 0.98, 0.04 * S],
        [L.rCollar * 0.94, 0.10 * S],
        [L.rCollar * 0.72, 0.10 * S],
        [L.rCollar * 0.68, 0.05 * S],
        [0, 0.05 * S]
    ], segC));
    const topCaptureRing = markNamedPart(makeMesh('hab_top_capture_ring', captureRingGeo, matMetal));
    rotorPivot.add(topCaptureRing);

    const topHatchCapGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rCollar * 0.56, 0.04 * S],
        [L.rCollar * 0.52, 0.085 * S],
        [0, 0.095 * S]
    ], lodSeg(20, 12));
    rotorPivot.add(markNamedPart(makeMesh('hab_top_hatch_cap', topHatchCapGeo, matHull)));

    const petalGeo = makeRoundedBox(0.18 * S, 0.075 * S, 0.09 * S, 0.016 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const petal = makeMesh(`hab_dock_petal_${i + 1}`, petalGeo, matRail);
        petal.position.set(Math.sin(ang) * L.rCollar * 0.81, 0.115 * S, Math.cos(ang) * L.rCollar * 0.81);
        petal.rotation.y = ang;
        rotorPivot.add(petal);
    }
    petalGeo.dispose();

    // 3. Front (+Z) Recessed EVA Crew Airlock & Hinged Hatch
    const airlockFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.08 * S, 0.30 * S, 0.05 * S, 2, 2.5));
    const airlockFrame = markNamedPart(makeMesh('hab_airlock_frame', airlockFrameGeo, matTrim));
    airlockFrame.position.set(0, L.hatchY, L.rHull - 0.04 * S);
    animGroup.add(airlockFrame);

    const airlockRecessGeo = makeRecessedPanel(0.72 * S, 0.96 * S, 0.12 * S, 0.065 * S, 0.075 * S, 0.014 * S, { upAxis: '+z' });
    const airlockRecess = markNamedPart(makeMesh('hab_airlock_vestibule', airlockRecessGeo, matRubber));
    airlockRecess.position.set(0, L.hatchY, L.rHull + 0.065 * S);
    animGroup.add(airlockRecess);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [-L.hatchW * 0.48, L.hatchY, L.airlockFrontZ], {
        role: 'airlock_hatch',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] }
    }));

    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.07 * S, 0.025 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('hab_hatch_door', hatchDoorGeo, matHull));
    hatchDoor.position.set(L.hatchW * 0.48, 0, 0.025 * S);
    hatchPivot.add(hatchDoor);

    const hatchRimGeo = makeRoundedBox(0.28 * S, 0.22 * S, 0.036 * S, 0.012 * S, 2, 2.5);
    const hatchWinRim = makeMesh('hab_hatch_win_rim', hatchRimGeo, matTrim);
    hatchWinRim.position.set(L.hatchW * 0.48, 0.20 * S, 0.058 * S);
    const hatchWinBack = makeMesh('hab_hatch_win_back', makeRoundedBox(0.20 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.5), matCabin, false);
    hatchWinBack.position.set(L.hatchW * 0.48, 0.20 * S, 0.068 * S);
    const hatchWinGlass = makeMesh('hab_hatch_win_glass', makeRoundedBox(0.21 * S, 0.15 * S, 0.014 * S, 0.005 * S, 1, 2.5), matGlass, false);
    hatchWinGlass.position.set(L.hatchW * 0.48, 0.20 * S, 0.080 * S);
    hatchPivot.add(hatchWinRim, hatchWinBack, hatchWinGlass);

    const wheelRimGeo = new THREE.TorusGeometry(0.105 * S, 0.016 * S, 8, 16);
    const hatchWheel = markNamedPart(makeMesh('hab_hatch_wheel', wheelRimGeo, matRail));
    hatchWheel.position.set(L.hatchW * 0.48, -0.10 * S, 0.095 * S);
    const wheelHubGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.055 * S], [0, 0.06 * S]], 10);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = makeMesh('hab_hatch_wheel_hub', wheelHubGeo, matMetal);
    wheelHub.position.set(L.hatchW * 0.48, -0.10 * S, 0.052 * S);
    const spokeGeo = makeRoundedBox(0.19 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const spA = makeMesh('hab_hatch_spoke_a', spokeGeo, matMetal);
    spA.position.set(L.hatchW * 0.48, -0.10 * S, 0.095 * S);
    const spB = makeMesh('hab_hatch_spoke_b', spokeGeo, matMetal);
    spB.position.set(L.hatchW * 0.48, -0.10 * S, 0.095 * S);
    spB.rotation.z = Math.PI * 0.5;
    hatchPivot.add(hatchWheel, wheelHub, spA, spB);
    wheelRimGeo.dispose();
    spokeGeo.dispose();

    const hingeGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sy of [-0.26, 0.26]) {
        const hinge = makeMesh(`hab_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hinge.position.set(0.01 * S, sy * S, 0.015 * S);
        hatchPivot.add(hinge);
    }
    hingeGeo.dispose();

    // 4. Four Recessed Crew Portholes (Sides + Back-3/4)
    const portAngles = [Math.PI * 0.5, -Math.PI * 0.5, Math.PI * 0.78, -Math.PI * 0.78];
    const bezelGeo = makeLatheProfile([
        [L.rPorthole * 0.72, -0.06 * S],
        [L.rPorthole * 1.12, -0.06 * S],
        [L.rPorthole * 1.10, 0.045 * S],
        [L.rPorthole * 0.92, 0.07 * S],
        [L.rPorthole * 0.76, 0.07 * S],
        [L.rPorthole * 0.72, 0.02 * S]
    ], lodSeg(18, 12));
    bezelGeo.rotateX(Math.PI * 0.5);
    const portBackGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.74, 0], [L.rPorthole * 0.74, 0.02 * S], [0, 0.02 * S]], 14);
    portBackGeo.rotateX(Math.PI * 0.5);
    const portGlassGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.78, 0], [L.rPorthole * 0.76, 0.028 * S], [0, 0.038 * S]], 14);
    portGlassGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < portAngles.length; i++) {
        const ang = portAngles[i];
        const portGrp = makeGroup(`hab_porthole_${i + 1}`);
        portGrp.position.set(Math.sin(ang) * L.rHull, L.bodyMidY + 0.14 * S, Math.cos(ang) * L.rHull);
        portGrp.rotation.y = ang;
        portGrp.add(makeMesh(`hab_port_bezel_${i + 1}`, bezelGeo, matTrim));
        const backM = makeMesh(`hab_port_cabin_${i + 1}`, portBackGeo, matCabin, false);
        backM.position.z = 0.012 * S;
        const glassM = makeMesh(`hab_port_glass_${i + 1}`, portGlassGeo, matGlass, false);
        glassM.position.z = 0.036 * S;
        portGrp.add(backM, glassM);
        animGroup.add(portGrp);
    }
    bezelGeo.dispose();
    portBackGeo.dispose();
    portGlassGeo.dispose();

    // 5. Structural Vertical Stringers
    const stringerAngles = [0.52, -0.52, 1.15, -1.15, 2.02, -2.02];
    const stringerGeo = makeRoundedBox(0.075 * S, L.bodyH - 0.36 * S, 0.065 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < stringerAngles.length; i++) {
        const ang = stringerAngles[i];
        const rib = makeMesh(`hab_stringer_${i + 1}`, stringerGeo, matTrim);
        rib.position.set(Math.sin(ang) * (L.rHull - 0.006 * S), L.bodyMidY, Math.cos(ang) * (L.rHull - 0.006 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    stringerGeo.dispose();

    // 6. Aft (-Z) ECLSS Umbilical Bay, Cryogenic O2/N2 Tanks & Radiator Fins
    const aftBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.92 * S, 0.24 * S, 0.04 * S, 2, 2.5));
    const aftBay = markNamedPart(makeMesh('hab_aft_eclss_bay', aftBayGeo, matTrim));
    aftBay.position.set(0, L.bodyMidY - 0.06 * S, -(L.rHull - 0.03 * S));
    animGroup.add(aftBay);

    const tankGeo = makeLatheProfile([
        [0, -0.34 * S],
        [L.rTank * 0.72, -0.31 * S],
        [L.rTank, -0.22 * S],
        [L.rTank, 0.22 * S],
        [L.rTank * 0.72, 0.31 * S],
        [0, 0.34 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`hab_cryo_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matMetal);
        tank.position.set(sx * 0.21 * S, L.bodyMidY + 0.04 * S, -(L.rHull + 0.14 * S));
        animGroup.add(tank);
        makeStrutBetween(`hab_tank_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.21 * S, L.bodyMidY + 0.24 * S, -(L.rHull + 0.02 * S)], [sx * 0.21 * S, L.bodyMidY + 0.24 * S, -(L.rHull + 0.15 * S)], 0.026 * S, matTrim, { embed: 0.02 * S, parent: animGroup });
    }
    tankGeo.dispose();

    const finGeo = makeRoundedBox(0.62 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`hab_radiator_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, L.bodyBaseY + 0.26 * S + f * 0.10 * S, -(L.rHull + 0.11 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 7. Pressure Gauge Housing + 256/512px Surface Decals
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.065 * S],
        [L.rGauge * 1.04, 0.08 * S],
        [0, 0.08 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('hab_pressure_gauge_body', gaugeBodyGeo, matMetal));
    gaugeHousing.position.set(0.49 * S, L.hatchY + 0.22 * S, L.rHull - 0.04 * S);
    gaugeHousing.rotation.y = 0.38;
    animGroup.add(gaugeHousing);

    const matGaugeDial = makeCanvasDecal('mat_hab_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('101 kPa', w * 0.5, h * 0.78, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('hab_pressure_gauge_dial', gaugeHousing, matGaugeDial, [L.rGauge * 1.75, L.rGauge * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: gaugeHousing
    });

    const plaquePlate = makeMesh('hab_plaque_plate', makeRoundedBox(0.56 * S, 0.20 * S, 0.035 * S, 0.008 * S, 1, 2.5), matTrim);
    plaquePlate.position.set(0, L.hatchY + 0.60 * S, L.rHull + 0.02 * S);
    animGroup.add(plaquePlate);

    const matPlaque = makeCanvasDecal('mat_hab_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C232E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.rail;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PPD-10 CREW HAB', w * 0.5, h * 0.56, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PRESSURIZED AIRLOCK · 4 CREW', w * 0.5, h * 0.79, w * 0.88);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('hab_mission_plaque', plaquePlate, matPlaque, [0.50 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaquePlate
    });

    // 8. Four Docking Alignment Status Beacons
    const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const bx = Math.sin(ang) * (L.rHull * 0.86);
        const bz = Math.cos(ang) * (L.rHull * 0.86);
        const bBase = makeMesh(`hab_beacon_base_${i + 1}`, beaconBaseGeo, matTrim);
        bBase.position.set(bx, L.bodyTopY - 0.02 * S, bz);
        const bBulb = makeMesh(`hab_beacon_light_${i + 1}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(bx, L.bodyTopY + 0.045 * S, bz);
        animGroup.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // 9. Structure Knob A: External EVA Handrails, Side Tool Locker & RCS Quads
    if (L.hasEvaRails) {
        const railAngles = [0.40, -0.40, 1.92, -1.92];
        const railGeo = makeTaperedTube([
            [0, -0.34 * S, -0.03 * S],
            [0, -0.32 * S, 0.095 * S],
            [0, 0.32 * S, 0.095 * S],
            [0, 0.34 * S, -0.03 * S]
        ], 0.018 * S, 14, 8);
        for (let i = 0; i < railAngles.length; i++) {
            const ang = railAngles[i];
            const rail = makeMesh(`hab_eva_rail_${i + 1}`, railGeo, matRail);
            rail.position.set(Math.sin(ang) * L.rHull, L.bodyMidY - 0.04 * S, Math.cos(ang) * L.rHull);
            rail.rotation.y = ang;
            animGroup.add(rail);
        }
        railGeo.dispose();

        const locker = markNamedPart(makeMesh('hab_eva_tool_locker', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matTrim));
        locker.position.set(L.rHull + 0.04 * S, L.bodyBaseY + 0.44 * S, 0.24 * S);
        locker.rotation.y = 0.20;
        animGroup.add(locker);

        const rcsPodGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.14 * S, 0.022 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const pod = makeMesh(`hab_rcs_quad_${i + 1}`, rcsPodGeo, matMetal);
            pod.position.set(Math.sin(ang) * (L.rHull + 0.01 * S), L.bodyBaseY + 0.26 * S, Math.cos(ang) * (L.rHull + 0.01 * S));
            pod.rotation.y = ang;
            animGroup.add(pod);
        }
        rcsPodGeo.dispose();
    }

    // 10. Structure Knob B: Asymmetric High-Gain Comms Dish Assembly (turret_yaw_pivot)
    if (L.hasSolarComms) {
        const mastBaseX = -(L.rHull * 0.90);
        const mastBaseY = L.bodyTopY - 0.24 * S;
        const mastTopX = -(L.rHull + 0.26 * S);
        const mastTopY = L.bodyTopY + 0.22 * S;

        makeStrutBetween('hab_comms_mast_main', [mastBaseX, mastBaseY, -0.14 * S], [mastTopX, mastTopY, -0.14 * S], 0.036 * S, matTrim, { embed: 0.03 * S, parent: animGroup });
        makeStrutBetween('hab_comms_mast_brace', [mastBaseX - 0.04 * S, mastBaseY - 0.26 * S, -0.14 * S], [mastTopX + 0.04 * S, mastTopY - 0.10 * S, -0.14 * S], 0.022 * S, matMetal, { embed: 0.025 * S, parent: animGroup });

        const dishPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [mastTopX, mastTopY + 0.04 * S, -0.14 * S], {
            role: 'comms_dish_yaw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-180, 180] },
            idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishOffset = makeOffsetGroup(dishPivot, 'hab_dish_tilt_offset', { rot: [0.45, 0, 0.22] });
        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.08 * S, 0.01 * S],
            [L.rDish * 0.65, 0.055 * S],
            [L.rDish, 0.14 * S],
            [L.rDish * 0.96, 0.155 * S],
            [L.rDish * 0.62, 0.072 * S],
            [0, 0.028 * S]
        ], 18);
        dishOffset.add(markNamedPart(makeMesh('hab_comms_dish', dishGeo, matMetal)));
        const feedHorn = makeMesh('hab_comms_feed', makeLatheProfile([[0, 0.02 * S], [0.024 * S, 0.02 * S], [0.018 * S, 0.22 * S], [0.042 * S, 0.25 * S], [0, 0.26 * S]], 10), matRail);
        dishOffset.add(feedHorn);
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, 0.01 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.totalH, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('eva_entry', animGroup, [0, L.hatchY, L.airlockFrontZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(hullMain, { name: 'col_hab_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(topBaseMesh, { name: 'col_hab_top_collar', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(airlockFrame, { name: 'col_hab_airlock', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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