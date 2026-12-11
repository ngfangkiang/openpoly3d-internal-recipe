// Asset: water_recycling_processor | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'water_recycling_processor',
    name: 'Water Recycling Processor',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_display'],
    sceneTags: ['water', 'recycling', 'processor', 'filtration', 'green_energy', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_teal', options: ['eco_teal', 'industrial_steel', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        filterStages: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Eco-Teal Dual Stage',
            values: { colorway: 'eco_teal', accentColor: '', bladeCount: 6, filterStages: 2, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Stage Unit',
            values: { colorway: 'industrial_steel', accentColor: '', bladeCount: 4, filterStages: 1, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Orbital Triple-Stage Plant',
            values: { colorway: 'orbital_white', accentColor: '', bladeCount: 8, filterStages: 3, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night UV Sterilization Active',
            values: { colorway: 'eco_teal', accentColor: '#00E5FF', bladeCount: 6, filterStages: 3, hasValveWheel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial High-Flow Rotor',
            values: { colorway: 'industrial_steel', accentColor: '#3FB950', bladeCount: 8, filterStages: 2, hasValveWheel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'solar_power_capacitor',
        'atmospheric_air_scrubber',
        'hydroponic_nutrient_pump',
        'geothermal_heat_exchanger'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_teal', 'industrial_steel', 'orbital_white'], 'eco_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const filterStages = clampInt(options.filterStages, 1, 3, 2);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, filterStages, hasValveWheel, nightMode, scale: S });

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
        eco_teal: { housing: '#2D7D76', frame: '#363E48', brass: '#D4A24C', steel: '#B8C4D0', base: '#282E36', water: '#1DA7C4', glow: '#00E5FF' },
        industrial_steel: { housing: '#4B5766', frame: '#2E343D', brass: '#D99B38', steel: '#C2CDD8', base: '#23272F', water: '#2494B8', glow: '#3FB950' },
        orbital_white: { housing: '#DCE4EC', frame: '#3A4350', brass: '#CFA052', steel: '#AAB8C8', base: '#2B313B', water: '#28B6D8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.05 * S,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        deckY: 0.20 * S,
        drumX: -0.26 * S,
        drumZ: 0.10 * S,
        rDrum: 0.34 * S,
        rGlass: 0.29 * S,
        rWater: 0.268 * S,
        rRotor: 0.245 * S,
        sumpTopY: 0.54 * S,
        glassTopY: 1.04 * S,
        capTopY: 1.24 * S,
        rotorY: 0.80 * S,
        valveY: 1.38 * S,
        cabX: 0.38 * S,
        cabZ: 0.06 * S,
        cabW: 0.56 * S,
        cabH: 0.88 * S,
        cabD: 0.56 * S,
        cabTopY: 1.065 * S,
        portY: 0.38 * S,
        filterZ: -0.39 * S,
        rFilter: 0.102 * S,
        filterH: 0.62 * S,
        rGauge: 0.095 * S,
        rValve: 0.16 * S,
        bladeCount,
        filterStages,
        hasValveWheel
    });

    const matHousing = makeMat('mat_wrp_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_wrp_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wrp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matImpeller = makeMat('mat_wrp_impeller', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_wrp_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_wrp_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wrp_glass', 'glass_clear', {
        color: '#BCE8FA', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_wrp_water', 'primary_surface', {
        color: pal.water, roughness: 0.12, metalness: 0.06,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.48 : 0.14,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.48
    });
    const matGlow = makeMat('mat_wrp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrp_housing) matByName.mat_wrp_housing.color.set(p.housing);
        if (matByName.mat_wrp_frame) matByName.mat_wrp_frame.color.set(p.frame);
        if (matByName.mat_wrp_brass) matByName.mat_wrp_brass.color.set(p.brass);
        if (matByName.mat_wrp_impeller) matByName.mat_wrp_impeller.color.set(p.steel);
        if (matByName.mat_wrp_valve) matByName.mat_wrp_valve.color.set(p.brass);
        if (matByName.mat_wrp_base) matByName.mat_wrp_base.color.set(p.base);
        if (matByName.mat_wrp_water) {
            matByName.mat_wrp_water.color.set(p.water);
            setDayEmissive(matByName.mat_wrp_water, p.water, 0.14);
            setNightEmissive(matByName.mat_wrp_water, p.water, 0.48);
        }
        if (matByName.mat_wrp_beacon) {
            matByName.mat_wrp_beacon.color.set(g);
            setDayEmissive(matByName.mat_wrp_beacon, g, 0.32);
            setNightEmissive(matByName.mat_wrp_beacon, g, 1.55);
        }
    });

    // 1. Skid Plinth, Isolator Feet & Corner Bolts
    const basePlinth = markNamedPart(makeMesh(
        'wrp_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.footH - 0.01 * S + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footGeo = makeRoundedBox(0.22 * S, L.footH + 0.015 * S, 0.22 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    let footIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            footIdx += 1;
            const foot = makeMesh(`wrp_base_foot_${footIdx}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), (L.footH + 0.015 * S) * 0.5, sz * (L.baseD * 0.38));
            animGroup.add(foot);
            const bolt = makeMesh(`wrp_base_bolt_${footIdx}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.deckY + 0.012 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Central Clarification & Centrifuge Chamber
    const sumpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.04, 0],
        [L.rDrum * 1.04, 0.06 * S],
        [L.rDrum * 0.96, 0.08 * S],
        [L.rDrum * 0.96, 0.28 * S],
        [L.rDrum * 1.06, 0.30 * S],
        [L.rDrum * 1.06, 0.355 * S],
        [0, 0.355 * S]
    ], 22));
    const clarifierSump = markNamedPart(makeMesh('wrp_clarifier_sump', sumpGeo, matHousing));
    clarifierSump.position.set(L.drumX, L.deckY - 0.015 * S, L.drumZ);
    animGroup.add(clarifierSump);

    const waterGeo = makeLatheProfile([
        [0, 0],
        [L.rWater, 0],
        [L.rWater, 0.175 * S],
        [L.rWater * 0.88, 0.19 * S],
        [0, 0.17 * S]
    ], 20);
    const waterCore = markNamedPart(makeMesh('wrp_water_core', waterGeo, matWater));
    waterCore.position.set(L.drumX, L.sumpTopY - 0.015 * S, L.drumZ);
    animGroup.add(waterCore);

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass, 0],
        [L.rGlass, 0.54 * S],
        [0, 0.54 * S]
    ], 24);
    const glassChamber = markNamedPart(makeMesh('wrp_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(L.drumX, L.sumpTopY - 0.02 * S, L.drumZ);
    animGroup.add(glassChamber);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.06, 0.055 * S],
        [L.rDrum * 0.94, 0.08 * S],
        [L.rDrum * 0.80, 0.17 * S],
        [L.rDrum * 0.48, 0.22 * S],
        [0, 0.22 * S]
    ], 22));
    const clarifierCap = markNamedPart(makeMesh('wrp_clarifier_cap', capGeo, matHousing));
    clarifierCap.position.set(L.drumX, L.glassTopY - 0.02 * S, L.drumZ);
    animGroup.add(clarifierCap);

    // 4 External Guard Rods around Glass Chamber
    for (let r = 0; r < 4; r++) {
        const ang = (r * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = L.drumX + Math.cos(ang) * (L.rDrum * 0.99);
        const rz = L.drumZ + Math.sin(ang) * (L.rDrum * 0.99);
        makeStrutBetween(
            `wrp_chamber_rod_${r + 1}`,
            [rx, L.sumpTopY - 0.01 * S, rz],
            [rx, L.glassTopY + 0.015 * S, rz],
            0.016 * S,
            matFrame,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Sump Front Inspection Hatch & Asymmetric Sampling Tap
    const hatchPlate = makeMesh('wrp_hatch_plate', makeRoundedBox(0.22 * S, 0.16 * S, 0.045 * S, 0.012 * S, 1, 2.5), matFrame);
    hatchPlate.position.set(L.drumX, L.deckY + 0.17 * S, L.drumZ + L.rDrum * 0.94);
    animGroup.add(hatchPlate);

    const sampleTapGeo = makeTaperedTube([
        [0, 0, 0],
        [-0.08 * S, 0, 0.08 * S],
        [-0.10 * S, -0.05 * S, 0.10 * S]
    ], [0.022 * S, 0.020 * S, 0.016 * S], 10, 8);
    const sampleTap = makeMesh('wrp_sample_tap', sampleTapGeo, matBrass);
    sampleTap.position.set(L.drumX - L.rDrum * 0.68, L.deckY + 0.14 * S, L.drumZ + L.rDrum * 0.62);
    animGroup.add(sampleTap);

    // Drum Stabilizer Braces
    const braceGeo = makeRoundedBox(0.06 * S, 0.12 * S, 0.14 * S, 0.012 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const brace = makeMesh(`wrp_drum_brace_${sz > 0 ? 'f' : 'b'}`, braceGeo, matFrame);
        brace.position.set(L.drumX, L.deckY + 0.05 * S, L.drumZ + sz * (L.rDrum * 0.98));
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 3. Spinning Centrifuge Impeller (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.drumX, L.rotorY, L.drumZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.036 * S, -0.22 * S],
        [0.036 * S, -0.07 * S],
        [0.072 * S, -0.05 * S],
        [0.072 * S, 0.05 * S],
        [0.036 * S, 0.07 * S],
        [0.036 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('wrp_rotor_hub', hubGeo, matImpeller)));

    const bladeGeo = makeRoundedBox(L.rRotor - 0.05 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`wrp_rotor_blade_${b + 1}`, bladeGeo, matImpeller);
        const rMid = 0.055 * S + (L.rRotor - 0.05 * S) * 0.5;
        blade.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
        blade.rotation.set(0.36, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const vortexRingGeo = new THREE.TorusGeometry(L.rRotor * 0.84, 0.014 * S, 8, 20);
    vortexRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('wrp_rotor_ring', vortexRingGeo, matImpeller));
    vortexRingGeo.dispose();

    // 4. Right-Side Control & Pump Cabinet
    const controlCab = markNamedPart(makeMesh(
        'wrp_control_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, 2.45)),
        matHousing
    ));
    controlCab.position.set(L.cabX, L.deckY - 0.015 * S + L.cabH * 0.5, L.cabZ);
    animGroup.add(controlCab);

    const cabFrontZ = L.cabZ + L.cabD * 0.5;
    const screenBezel = markNamedPart(makeMesh(
        'wrp_screen_bezel',
        makeRecessedPanel(0.42 * S, 0.26 * S, 0.07 * S, 0.032 * S, 0.028 * S, 0.008 * S, { face: '+z' }),
        matFrame
    ));
    screenBezel.position.set(L.cabX, L.deckY + 0.64 * S, cabFrontZ + 0.012 * S);
    animGroup.add(screenBezel);

    const screenBacking = makeMesh('wrp_screen_backing', makeRoundedBox(0.345 * S, 0.185 * S, 0.014 * S, 0.004 * S, 1, 2.6), matFrame);
    screenBacking.position.set(L.cabX, L.deckY + 0.64 * S, cabFrontZ + 0.024 * S);
    animGroup.add(screenBacking);

    const matScreen = makeCanvasDecal('mat_wrp_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4A5C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('H2O RECYCLE', 26, 56, w - 52);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('99.8%', 26, 132, 210);
        ctx2d.fillStyle = '#9BD8E8';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('PURITY OK', 26, 174, 200);
        const barColors = ['#00E5FF', '#00E5FF', '#3FB950', '#3FB950', '#FF9E2C'];
        const barHeights = [52, 84, 110, 128, 96];
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = barColors[i];
            ctx2d.fillRect(265 + i * 42, 210 - barHeights[i], 28, barHeights[i]);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('FLOW L/MIN', 265, 236, 210);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('wrp_status_screen', screenBacking, matScreen, [0.325 * S, 0.168 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Circular Analog Pressure Gauge on Cabinet Lower Front
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.06, 0],
        [L.rGauge * 1.06, 0.048 * S],
        [L.rGauge, 0.056 * S],
        [0, 0.056 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('wrp_gauge_body', gaugeBodyGeo, matFrame));
    gaugeBody.position.set(L.cabX - 0.11 * S, L.deckY + 0.30 * S, cabFrontZ - 0.012 * S);
    animGroup.add(gaugeBody);

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.013 * S, 8, 18);
    const gaugeRim = makeMesh('wrp_gauge_rim', gaugeRimGeo, matBrass);
    gaugeRim.position.set(L.cabX - 0.11 * S, L.deckY + 0.30 * S, cabFrontZ + 0.044 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_wrp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('wrp_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.70, L.rGauge * 1.70], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Cabinet Status Beacon & Top Vent Grille
    const beaconBase = makeMesh('wrp_beacon_base', makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.052 * S, 0.058 * S], [0, 0.058 * S]
    ], 12), matFrame);
    beaconBase.position.set(L.cabX + 0.14 * S, L.cabTopY - 0.01 * S, L.cabZ + 0.12 * S);
    const beaconDome = markNamedPart(makeMesh('wrp_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false));
    beaconDome.position.set(L.cabX + 0.14 * S, L.cabTopY + 0.068 * S, L.cabZ + 0.12 * S);
    animGroup.add(beaconBase, beaconDome);

    const topVent = makeMesh('wrp_top_vent', makeRoundedBox(0.24 * S, 0.045 * S, 0.28 * S, 0.010 * S, 1, 2.5), matFrame);
    topVent.position.set(L.cabX - 0.09 * S, L.cabTopY + 0.012 * S, L.cabZ - 0.04 * S);
    animGroup.add(topVent);

    // Cabinet Rear Cooling Fins (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.42 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`wrp_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(L.cabX, L.deckY + 0.18 * S + f * 0.14 * S, L.cabZ - L.cabD * 0.5 - 0.018 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Overhead Transfer Conduit & Lower Bridge Pipe
    const overheadGeo = makeTaperedTube([
        [L.drumX + 0.14 * S, L.capTopY - 0.06 * S, L.drumZ],
        [L.drumX + 0.24 * S, L.capTopY + 0.12 * S, L.drumZ],
        [L.cabX - 0.10 * S, L.capTopY + 0.10 * S, L.cabZ],
        [L.cabX - 0.10 * S, L.cabTopY - 0.03 * S, L.cabZ]
    ], 0.048 * S, 16, 10);
    animGroup.add(markNamedPart(makeMesh('wrp_overhead_pipe', overheadGeo, matFrame)));

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const colA = makeMesh('wrp_overhead_collar_a', collarGeo, matBrass);
    colA.position.set(L.drumX + 0.14 * S, L.capTopY - 0.05 * S, L.drumZ);
    const colB = makeMesh('wrp_overhead_collar_b', collarGeo, matBrass);
    colB.position.set(L.cabX - 0.10 * S, L.cabTopY - 0.015 * S, L.cabZ);
    animGroup.add(colA, colB);
    collarGeo.dispose();

    makeStrutBetween(
        'wrp_lower_transfer_pipe',
        [L.drumX + L.rDrum * 0.85, L.portY, L.drumZ - 0.02 * S],
        [L.cabX - L.cabW * 0.45, L.portY, L.cabZ],
        0.055 * S,
        matBrass,
        { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );

    // 6. Modular Rear Filtration Cartridges (filterStages: 1..3)
    const stageOffsets = L.filterStages === 1
        ? [0]
        : (L.filterStages === 2 ? [-0.26 * S, 0.26 * S] : [-0.42 * S, 0, 0.42 * S]);

    const manifoldW = L.filterStages === 1 ? 0.44 * S : (L.filterStages === 2 ? 0.78 * S : 1.06 * S);
    const manifoldBar = markNamedPart(makeMesh('wrp_manifold_bar', makeRoundedBox(manifoldW, 0.075 * S, 0.085 * S, 0.016 * S, 1, 2.5), matFrame));
    manifoldBar.position.set(0, L.deckY + L.filterH + 0.07 * S, L.filterZ);
    animGroup.add(manifoldBar);

    makeStrutBetween(
        'wrp_manifold_feed_pipe',
        [L.cabX - 0.10 * S, L.deckY + L.filterH + 0.07 * S, L.cabZ - L.cabD * 0.40],
        [Math.min(L.cabX - 0.10 * S, manifoldW * 0.36), L.deckY + L.filterH + 0.07 * S, L.filterZ],
        0.036 * S,
        matBrass,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFilter * 1.08, 0],
        [L.rFilter * 1.08, 0.045 * S],
        [L.rFilter, 0.06 * S],
        [L.rFilter, L.filterH - 0.06 * S],
        [L.rFilter * 1.08, L.filterH - 0.045 * S],
        [L.rFilter * 1.08, L.filterH],
        [0, L.filterH]
    ], 16));
    const uvRingGeo = new THREE.TorusGeometry(L.rFilter * 1.02, 0.014 * S, 8, 16);
    uvRingGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < stageOffsets.length; i++) {
        const fx = stageOffsets[i];
        const can = markNamedPart(makeMesh(`wrp_filter_can_${i + 1}`, canGeo, matHousing));
        can.position.set(fx, L.deckY - 0.015 * S, L.filterZ);
        animGroup.add(can);

        const uvRing = makeMesh(`wrp_filter_uv_ring_${i + 1}`, uvRingGeo, matGlow, false);
        uvRing.position.set(fx, L.deckY + L.filterH * 0.56, L.filterZ);
        animGroup.add(uvRing);

        makeStrutBetween(
            `wrp_filter_riser_${i + 1}`,
            [fx, L.deckY + L.filterH - 0.02 * S, L.filterZ],
            [fx, L.deckY + L.filterH + 0.07 * S, L.filterZ],
            0.032 * S,
            matBrass,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }
    canGeo.dispose();
    uvRingGeo.dispose();

    // 7. Standard Flanged Intake & Outflow Pipe Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.042 * S],
        [0.112 * S, 0.042 * S],
        [0.112 * S, 0.16 * S],
        [0.145 * S, 0.16 * S],
        [0.145 * S, 0.195 * S],
        [0, 0.195 * S]
    ], 16);

    const portIn = markNamedPart(makeMesh('wrp_pipe_flange_in', flangeGeo, matFrame));
    portIn.rotation.z = Math.PI * 0.5;
    portIn.position.set(L.drumX - L.rDrum * 0.88, L.portY, L.drumZ);
    animGroup.add(portIn);

    const portOut = markNamedPart(makeMesh('wrp_pipe_flange_out', flangeGeo, matFrame));
    portOut.rotation.z = -Math.PI * 0.5;
    portOut.position.set(L.cabX + L.cabW * 0.44, L.portY, L.cabZ);
    animGroup.add(portOut);
    flangeGeo.dispose();

    // 8. Optional Top Bypass Valve Wheel (hasValveWheel)
    if (L.hasValveWheel) {
        const stemGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.048 * S, 0.035 * S], [0.028 * S, 0.045 * S], [0.028 * S, 0.18 * S], [0, 0.18 * S]
        ], 12);
        const valveStem = makeMesh('wrp_valve_stem', stemGeo, matFrame);
        valveStem.position.set(L.drumX, L.capTopY - 0.025 * S, L.drumZ);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.drumX, L.valveY, L.drumZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('wrp_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('wrp_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('wrp_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const nutGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.5);
        valvePivot.add(makeMesh('wrp_valve_nut', nutGeo, matFrame));
        nutGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.drumX - L.rDrum * 0.88 - 0.195 * S, L.portY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabX + L.cabW * 0.44 + 0.195 * S, L.portY, L.cabZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, clarifierSump, glassChamber, clarifierCap], {
        name: 'col_wrp_clarifier', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([controlCab, screenBezel, beaconDome], {
        name: 'col_wrp_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(manifoldBar, {
        name: 'col_wrp_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });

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