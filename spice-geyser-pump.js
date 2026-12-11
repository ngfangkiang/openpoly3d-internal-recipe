// Asset: spice_geyser_pump | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'spice_geyser_pump',
    name: 'Spice Geyser Pump',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'resource_extractor'],
    sceneTags: ['spice', 'geyser', 'pump', 'extractor', 'machinery', 'desert', 'scifi', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arrakis_ochre', options: ['arrakis_ochre', 'obsidian_guild', 'cobalt_refinery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasSideTank: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arrakis Ochre Extractor',
            values: { colorway: 'arrakis_ochre', accentColor: '', bladeCount: 8, hasSideTank: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Bore',
            values: { colorway: 'obsidian_guild', accentColor: '', bladeCount: 6, hasSideTank: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Blade Refinery',
            values: { colorway: 'cobalt_refinery', accentColor: '', bladeCount: 12, hasSideTank: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overpressure Surge',
            values: { colorway: 'arrakis_ochre', accentColor: '#FF6B00', bladeCount: 10, hasSideTank: true, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Guild Valve-Only Rig',
            values: { colorway: 'obsidian_guild', accentColor: '#00E5FF', bladeCount: 10, hasSideTank: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['spice_harvester_crawler', 'desert_moisture_vaporator', 'spice_storage_silo', 'sand_seismic_thumper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arrakis_ochre', 'obsidian_guild', 'cobalt_refinery'], 'arrakis_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasSideTank = options.hasSideTank !== undefined ? Boolean(options.hasSideTank) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSideTank, hasValveWheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arrakis_ochre: { housing: '#C68B49', dark: '#393E46', brass: '#D4A24C', base: '#6E6254', spice: '#FF8C1A' },
        obsidian_guild: { housing: '#3B424D', dark: '#232830', brass: '#C8A96E', base: '#343840', spice: '#FF5E2B' },
        cobalt_refinery: { housing: '#35608C', dark: '#2A313C', brass: '#DCE4EC', base: '#464D57', spice: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arrakis_ochre;
    const spiceHex = resolveHex(accentColor, pal.spice);

    const L = strictLayout({
        S,
        bladeCount,
        baseW: 1.52 * S,
        baseH: 0.18 * S,
        baseD: 1.12 * S,
        manW: 0.92 * S,
        manH: 0.66 * S,
        manD: 0.64 * S,
        towerZ: -0.04 * S,
        axleY: 0.50 * S,
        gearZ: 0.35 * S,
        rGear: 0.28 * S,
        glassY0: 0.92 * S,
        glassY1: 1.52 * S,
        rGlass: 0.23 * S,
        rCore: 0.15 * S,
        turbineY: 1.77 * S,
        rTurbine: 0.43 * S,
        ventTopY: 2.24 * S,
        tankX: 0.62 * S,
        rTank: 0.165 * S,
        rValve: 0.14 * S,
        rGauge: 0.088 * S
    });

    const matBase = makeMat('mat_pump_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', { color: '#24282E', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matHousing = makeMat('mat_pump_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_pump_dark_iron', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_pump_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_pump_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matTurbine = makeMat('mat_pump_turbine', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_pump_valve', 'metal_hardware', {
        color: '#C94A38', roughness: 0.28, metalness: 0.46, hdrMetalness: 0.76, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_pump_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matSpice = makeMat('mat_pump_spice_core', 'emissive_core', {
        color: spiceHex, roughness: 0.14, metalness: 0.08,
        emissive: spiceHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: spiceHex, dayEmissiveIntensity: 0.35,
        nightEmissive: spiceHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arrakis_ochre;
        const g = rHex(applied.accentColor, p.spice);
        if (matByName.mat_pump_base) matByName.mat_pump_base.color.set(p.base);
        if (matByName.mat_pump_housing) matByName.mat_pump_housing.color.set(p.housing);
        if (matByName.mat_pump_dark_iron) matByName.mat_pump_dark_iron.color.set(p.dark);
        if (matByName.mat_pump_brass) matByName.mat_pump_brass.color.set(p.brass);
        if (matByName.mat_pump_gear) matByName.mat_pump_gear.color.set(p.brass);
        if (matByName.mat_pump_turbine) matByName.mat_pump_turbine.color.set(p.brass);
        if (matByName.mat_pump_spice_core) {
            matByName.mat_pump_spice_core.color.set(g);
            setDayEmissive(matByName.mat_pump_spice_core, g, 0.35);
            setNightEmissive(matByName.mat_pump_spice_core, g, 1.55);
        }
    });

    // 1. Grounded Anchor Plinth & Corner Outrigger Pads
    const baseSlab = markNamedPart(makeMesh(
        'pump_anchor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.035 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`pump_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.44), 0.03 * S, sz * (L.baseD * 0.42));
            animGroup.add(pad);

            const bolt = makeMesh(`pump_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main Lower Manifold Housing + Rear Cooling Fins & Service Hatch
    const manifold = markNamedPart(makeMesh(
        'pump_manifold_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.manW, L.manH, L.manD, 0.045 * S, 2, 2.5)),
        matHousing
    ));
    manifold.position.set(0, L.baseH + L.manH * 0.5 - 0.012 * S, L.towerZ);
    animGroup.add(manifold);

    const trimBand = makeMesh(
        'pump_manifold_skirt',
        makeRoundedBox(L.manW + 0.04 * S, 0.08 * S, L.manD + 0.04 * S, 0.018 * S, 2, 2.5),
        matDark
    );
    trimBand.position.set(0, L.baseH + 0.032 * S, L.towerZ);
    animGroup.add(trimBand);

    const finGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`pump_cooling_fin_${i + 1}`, finGeo, matDark);
        fin.position.set(0, L.baseH + 0.16 * S + i * 0.125 * S, L.towerZ - L.manD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHatch = makeMesh(
        'pump_rear_service_hatch',
        makeRecessedPanel(0.32 * S, 0.24 * S, 0.045 * S, 0.035 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matBrass
    );
    rearHatch.position.set(-0.24 * S, L.baseH + 0.24 * S, L.towerZ - L.manD * 0.5 - 0.014 * S);
    animGroup.add(rearHatch);

    // 3. Central Vertical Sight-Glass Spice Column & Protective Cage
    const lowerCollarGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.33 * S, 0.05 * S], [0.28 * S, 0.09 * S], [0.27 * S, 0.13 * S], [0, 0.13 * S]
    ], 18);
    const lowerCollar = markNamedPart(makeMesh('pump_wellhead_collar', lowerCollarGeo, matDark));
    lowerCollar.position.set(0, L.glassY0 - 0.11 * S, L.towerZ);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const spiceCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.92, 0],
        [L.rCore * 1.05, 0.12 * S],
        [L.rCore * 0.84, 0.24 * S],
        [L.rCore * 1.06, 0.36 * S],
        [L.rCore * 0.88, 0.48 * S],
        [L.rCore * 0.95, 0.56 * S],
        [0, 0.56 * S]
    ], 16);
    const spiceCore = markNamedPart(makeMesh('pump_spice_core', spiceCoreGeo, matSpice, false));
    spiceCore.position.set(0, L.glassY0 + 0.02 * S, L.towerZ);
    animGroup.add(spiceCore);
    spiceCoreGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass, 0],
        [L.rGlass, L.glassY1 - L.glassY0],
        [0, L.glassY1 - L.glassY0]
    ], 20);
    const sightGlass = markNamedPart(makeMesh('pump_sight_glass', glassGeo, matGlass, false));
    sightGlass.position.set(0, L.glassY0, L.towerZ);
    animGroup.add(sightGlass);
    glassGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.032 * S, (L.glassY1 - L.glassY0) + 0.12 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
        const bar = makeMesh(`pump_cage_bar_${c + 1}`, cageBarGeo, matBrass);
        bar.position.set(
            Math.cos(ang) * (L.rGlass + 0.032 * S),
            (L.glassY0 + L.glassY1) * 0.5,
            L.towerZ + Math.sin(ang) * (L.rGlass + 0.032 * S)
        );
        bar.rotation.y = -ang;
        animGroup.add(bar);
    }
    cageBarGeo.dispose();

    const upperDomeGeo = makeLatheProfile([
        [0, 0],
        [0.31 * S, 0],
        [0.31 * S, 0.06 * S],
        [0.26 * S, 0.15 * S],
        [0.19 * S, 0.24 * S],
        [0.17 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 18);
    const upperDome = markNamedPart(makeMesh('pump_separator_dome', upperDomeGeo, matHousing));
    upperDome.position.set(0, L.glassY1 - 0.02 * S, L.towerZ);
    animGroup.add(upperDome);
    upperDomeGeo.dispose();

    // 4. Rotary Centrifuge Turbine Collar (Y-Axis Spin, Zero Eccentricity)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.turbineY, L.towerZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.21 * S, -0.06 * S],
        [0.22 * S, -0.03 * S],
        [0.22 * S, 0.03 * S],
        [0.21 * S, 0.06 * S],
        [0, 0.06 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('pump_turbine_hub', rotorHubGeo, matDark)));
    rotorHubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.5));
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`pump_turbine_blade_${b + 1}`, bladeGeo, matTurbine);
        const rMid = L.rTurbine - 0.12 * S;
        blade.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Top Geyser Vent Stack & Inner Baffle (Clears Rotor Sweep)
    const ventStackGeo = makeLatheProfile([
        [0, 0],
        [0.15 * S, 0],
        [0.15 * S, 0.18 * S],
        [0.22 * S, 0.34 * S],
        [0.24 * S, 0.42 * S],
        [0.18 * S, 0.42 * S],
        [0.14 * S, 0.32 * S],
        [0, 0.32 * S]
    ], 18);
    const ventStack = markNamedPart(makeMesh('pump_geyser_vent_stack', ventStackGeo, matDark));
    ventStack.position.set(0, L.turbineY + 0.05 * S, L.towerZ);
    animGroup.add(ventStack);
    ventStackGeo.dispose();

    const ventRingGeo = new THREE.TorusGeometry(0.16 * S, 0.018 * S, 8, 18);
    ventRingGeo.rotateX(Math.PI * 0.5);
    const ventRing = makeMesh('pump_vent_glow_ring', ventRingGeo, matSpice, false);
    ventRing.position.set(0, L.ventTopY - 0.07 * S, L.towerZ);
    animGroup.add(ventRing);
    ventRingGeo.dispose();

    // 6. Front Z-Axis Drive Gear (Centered Spin, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.085 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('pump_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.11 * S], [0.095 * S, -0.11 * S], [0.095 * S, 0.065 * S], [0.065 * S, 0.085 * S], [0, 0.085 * S]], 14);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('pump_drive_gear_hub', gearHubGeo, matDark));
    gearHubGeo.dispose();

    const gearBoltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.03 * S, 0.006 * S, 1, 2.5);
    for (let g = 0; g < 4; g++) {
        const ang = g * Math.PI * 0.5 + Math.PI * 0.25;
        const gb = makeMesh(`pump_gear_bolt_${g + 1}`, gearBoltGeo, matDark);
        gb.position.set(Math.cos(ang) * 0.14 * S, Math.sin(ang) * 0.14 * S, 0.045 * S);
        gearPivot.add(gb);
    }
    gearBoltGeo.dispose();

    // 7. Pressure Gauge Dial & Hazard Stencil Decals
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.94, 0.068 * S], [0, 0.068 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pump_pressure_gauge_body', gaugeBodyGeo, matDark));
    gaugeBody.position.set(-0.30 * S, L.baseH + 0.49 * S, L.towerZ + L.manD * 0.5 - 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 18);
    const gaugeRim = makeMesh('pump_pressure_gauge_rim', gaugeRimGeo, matBrass);
    gaugeRim.position.set(-0.30 * S, L.baseH + 0.49 * S, L.towerZ + L.manD * 0.5 + 0.056 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6EEF5';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = spiceHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B30';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.77, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: spiceHex, dayEmissiveIntensity: 0.25,
        nightEmissive: spiceHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pump_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matHazardDecal = makeCanvasDecal('mat_pump_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 22, h);
            ctx2d.lineTo(x + 44, 0);
            ctx2d.lineTo(x + 22, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx2d.fillStyle = '#F5E6C8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPICE-04', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('pump_hazard_stencil', baseSlab, matHazardDecal, [0.46 * S, 0.11 * S], {
        face: '+z', offsetUV: [0.34 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Standard Flanged Pipe Ports (port_a on -X, port_b on -Z rear)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S], [0.115 * S, 0.18 * S], [0.085 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('pump_pipe_flange_a', flangeGeo, matDark));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-L.manW * 0.5 + 0.01 * S, L.baseH + 0.22 * S, L.towerZ - 0.10 * S);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('pump_pipe_flange_b', flangeGeo, matDark));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0.24 * S, L.baseH + 0.22 * S, L.towerZ - L.manD * 0.5 + 0.01 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 9. Optional Asymmetric Side Condenser Tank (Structure Knob 1, strictly below turbine sweep)
    let sideTankRef = null;
    if (hasSideTank) {
        const cradle = makeMesh('pump_tank_cradle', makeRoundedBox(0.32 * S, 0.18 * S, 0.32 * S, 0.02 * S, 1, 2.5), matDark);
        cradle.position.set(L.tankX, L.baseH + 0.08 * S, L.towerZ);
        animGroup.add(cradle);

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, 0.88 * S], [L.rTank * 0.82, 0.99 * S], [0.07 * S, 1.04 * S], [0, 1.04 * S]
        ], 18);
        sideTankRef = markNamedPart(makeMesh('pump_side_condenser_tank', bakeConvexEdgeHighlight(tankGeo), matHousing));
        sideTankRef.position.set(L.tankX, L.baseH + 0.15 * S, L.towerZ);
        animGroup.add(sideTankRef);

        const clampGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 18);
        clampGeo.rotateX(Math.PI * 0.5);
        for (const [idx, cy] of [L.baseH + 0.42 * S, L.baseH + 0.92 * S].entries()) {
            const band = makeMesh(`pump_tank_clamp_${idx + 1}`, clampGeo, matDark);
            band.position.set(L.tankX, cy, L.towerZ);
            animGroup.add(band);
        }
        clampGeo.dispose();

        const pipeBot = makeMesh(
            'pump_transfer_pipe_bot',
            makeTaperedTube([[0.42 * S, L.baseH + 0.42 * S, L.towerZ], [L.tankX - 0.12 * S, L.baseH + 0.42 * S, L.towerZ]], 0.042 * S, 10, 10),
            matBrass
        );
        const pipeTop = makeMesh(
            'pump_transfer_pipe_top',
            makeTaperedTube([
                [0.22 * S, L.glassY1 + 0.04 * S, L.towerZ],
                [0.44 * S, L.glassY1 + 0.02 * S, L.towerZ],
                [L.tankX - 0.04 * S, L.baseH + 1.12 * S, L.towerZ],
                [L.tankX - 0.04 * S, L.baseH + 1.04 * S, L.towerZ]
            ], 0.036 * S, 16, 10),
            matBrass
        );
        animGroup.add(pipeBot, pipeTop);

        const beaconBase = makeMesh(
            'pump_beacon_base',
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]], 10),
            matDark
        );
        beaconBase.position.set(L.tankX, L.baseH + 1.17 * S, L.towerZ);
        const beaconDome = markNamedPart(makeMesh('pump_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matSpice, false));
        beaconDome.position.set(L.tankX, L.baseH + 1.24 * S, L.towerZ);
        animGroup.add(beaconBase, beaconDome);
    }

    // 10. Optional Side Pressure Valve Wheel (Structure Knob 2, X-Axis Spin, radial_x AO)
    if (hasValveWheel) {
        const stemGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.12 * S], [0, 0.12 * S]], 10);
        stemGeo.rotateZ(Math.PI * 0.5);
        const stem = makeMesh('pump_valve_stem', stemGeo, matDark);
        stem.position.set(-L.manW * 0.5 + 0.02 * S, L.baseH + 0.45 * S, L.towerZ + 0.12 * S);
        animGroup.add(stem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-L.manW * 0.5 - 0.09 * S, L.baseH + 0.45 * S, L.towerZ + 0.12 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
        rimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('pump_valve_wheel_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('pump_valve_spoke_1', spokeGeo, matDark);
        const sp2 = makeMesh('pump_valve_spoke_2', spokeGeo, matDark);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.manW * 0.5 - 0.17 * S, L.baseH + 0.22 * S, L.towerZ - 0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.24 * S, L.baseH + 0.22 * S, L.towerZ - L.manD * 0.5 - 0.17 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.ventTopY, L.towerZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([baseSlab, manifold], { name: 'col_pump_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([sightGlass, upperDome, ventStack], { name: 'col_pump_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (sideTankRef) {
        addAutoCollider(sideTankRef, { name: 'col_pump_tank', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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