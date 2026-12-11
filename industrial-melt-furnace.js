// Asset: industrial_melt_furnace | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial induction melt furnace with spinning bull-gear drive, copper coils, telemetry console, and optional rotary fume hood & slag ladle.
// Rig: rotary_mechanism (gear_pivot + optional rotor_pivot) | Sockets: port_a, port_b, vfx_exhaust

export const meta = {
    id: 'industrial_melt_furnace',
    name: 'Industrial Melt Furnace',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'smelting_station'],
    sceneTags: ['furnace', 'foundry', 'smelter', 'factory', 'machinery', 'industrial', 'molten'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_iron', options: ['foundry_iron', 'hazard_ochre', 'cobalt_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasExhaustHood: { type: 'boolean', group: 'structure', default: true },
        hasSlagTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Iron Smelter',
            values: { colorway: 'foundry_iron', accentColor: '', coilCount: 4, hasExhaustHood: true, hasSlagTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Crucible',
            values: { colorway: 'cobalt_forge', accentColor: '', coilCount: 3, hasExhaustHood: false, hasSlagTray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Coil Blast Unit',
            values: { colorway: 'hazard_ochre', accentColor: '', coilCount: 6, hasExhaustHood: true, hasSlagTray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Pour',
            values: { colorway: 'foundry_iron', accentColor: '#FF6A00', coilCount: 5, hasExhaustHood: true, hasSlagTray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Hazard Furnace',
            values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', coilCount: 4, hasExhaustHood: false, hasSlagTray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['foundry_slag_ladle_cart', 'industrial_ingot_conveyor', 'factory_quench_cooling_tank', 'overhead_foundry_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_iron', 'hazard_ochre', 'cobalt_forge'], 'foundry_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 3, 6, 4);
    const hasExhaustHood = options.hasExhaustHood !== undefined ? Boolean(options.hasExhaustHood) : true;
    const hasSlagTray = options.hasSlagTray !== undefined ? Boolean(options.hasSlagTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasExhaustHood, hasSlagTray, nightMode, scale: S });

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
        foundry_iron: { vessel: '#3A414A', trim: '#525964', coil: '#C97B42', gear: '#D4A24C', base: '#2B3038', tank: '#4A5564', glow: '#FF7B1C' },
        hazard_ochre: { vessel: '#4A4E54', trim: '#D1932A', coil: '#B86A36', gear: '#B8C4D0', base: '#262A30', tank: '#3B424C', glow: '#FF5500' },
        cobalt_forge: { vessel: '#2E4661', trim: '#5A6B7D', coil: '#D4A24C', gear: '#C5D1DC', base: '#232933', tank: '#3B5673', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasExhaustHood,
        hasSlagTray,
        baseW: 1.96 * S,
        baseH: 0.16 * S,
        baseD: 1.56 * S,
        stepW: 1.62 * S,
        stepH: 0.08 * S,
        stepD: 1.28 * S,
        deckY: 0.24 * S,
        rVessel: 0.50 * S,
        vesselH: 1.18 * S,
        vesselCenterZ: -0.06 * S,
        crownTopY: 1.56 * S,
        rGear: 0.25 * S,
        gearX: 0.78 * S,
        gearY: 0.56 * S,
        gearZ: 0.26 * S,
        portY: 0.66 * S,
        rTank: 0.16 * S,
        rFan: 0.28 * S,
        hoodBaseY: 1.72 * S,
        stackTopY: 2.38 * S
    });

    const matBase = makeMat('mat_furnace_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matVessel = makeMat('mat_furnace_vessel', 'primary_surface', {
        color: pal.vessel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_furnace_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matCoil = makeMat('mat_furnace_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGear = makeMat('mat_furnace_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFan = makeMat('mat_furnace_fan', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matTank = makeMat('mat_furnace_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
    });
    const matMolten = makeMat('mat_furnace_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_furnace_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_furnace_vessel) matByName.mat_furnace_vessel.color.set(p.vessel);
        if (matByName.mat_furnace_trim) matByName.mat_furnace_trim.color.set(p.trim);
        if (matByName.mat_furnace_coil) matByName.mat_furnace_coil.color.set(p.coil);
        if (matByName.mat_furnace_gear) matByName.mat_furnace_gear.color.set(p.gear);
        if (matByName.mat_furnace_fan) matByName.mat_furnace_fan.color.set(p.gear);
        if (matByName.mat_furnace_base) matByName.mat_furnace_base.color.set(p.base);
        if (matByName.mat_furnace_tank) matByName.mat_furnace_tank.color.set(p.tank);
        if (matByName.mat_furnace_molten) {
            matByName.mat_furnace_molten.color.set(g);
            setDayEmissive(matByName.mat_furnace_molten, g, 0.45);
            setNightEmissive(matByName.mat_furnace_molten, g, 1.65);
        }
    });

    // 1. Stepped Refractory Concrete Plinth & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh(
        'furnace_concrete_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const baseStep = markNamedPart(makeMesh(
        'furnace_base_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.024 * S, 2, 2.55)),
        matTrim
    ));
    baseStep.position.set(0, L.baseH + L.stepH * 0.5 - 0.008 * S, -0.02 * S);
    animGroup.add(baseStep);

    const boltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`furnace_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCoil);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.012 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Refractory Melt Vessel & Crown Collar
    const vesselPts = [
        [0, 0],
        [L.rVessel * 1.06, 0],
        [L.rVessel * 1.08, 0.10 * S],
        [L.rVessel * 1.00, 0.16 * S],
        [L.rVessel * 1.00, L.vesselH - 0.14 * S],
        [L.rVessel * 1.05, L.vesselH - 0.08 * S],
        [L.rVessel * 0.94, L.vesselH],
        [0, L.vesselH]
    ];
    const vesselGeo = bakeConvexEdgeHighlight(makeLatheProfile(vesselPts, 20));
    const vessel = markNamedPart(makeMesh('furnace_vessel_shell', vesselGeo, matVessel));
    vessel.position.set(0, L.deckY - 0.02 * S, L.vesselCenterZ);
    animGroup.add(vessel);
    vesselGeo.dispose();

    const crownPts = [
        [0, 0],
        [L.rVessel * 0.88, 0],
        [L.rVessel * 0.92, 0.06 * S],
        [L.rVessel * 0.76, 0.16 * S],
        [L.rVessel * 0.72, 0.19 * S],
        [0, 0.19 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownPts, 18));
    const crownCollar = markNamedPart(makeMesh('furnace_crown_collar', crownGeo, matTrim));
    crownCollar.position.set(0, L.deckY + L.vesselH - 0.04 * S, L.vesselCenterZ);
    animGroup.add(crownCollar);
    crownGeo.dispose();

    const innerGlowRim = makeMesh(
        'furnace_crown_glow_core',
        makeLatheProfile([[0, 0], [L.rVessel * 0.48, 0], [L.rVessel * 0.46, 0.03 * S], [0, 0.03 * S]], 14),
        matMolten,
        false
    );
    innerGlowRim.position.set(0, L.deckY + L.vesselH + 0.135 * S, L.vesselCenterZ);
    animGroup.add(innerGlowRim);

    // 3. Copper Induction Coils & Twin Trunnion Stanchions
    const rCoilTube = 0.034 * S;
    const coilGeo = new THREE.TorusGeometry(L.rVessel * 1.02, rCoilTube, 8, 22);
    coilGeo.rotateX(Math.PI * 0.5);
    const coilStartY = L.deckY + 0.24 * S;
    const coilSpanY = L.vesselH - 0.48 * S;
    for (let i = 0; i < L.coilCount; i++) {
        const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const coil = makeMesh(`furnace_induction_coil_${i + 1}`, coilGeo, matCoil);
        coil.position.set(0, coilStartY + t * coilSpanY, L.vesselCenterZ);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.86 * S, 0.26 * S, 0.025 * S, 2, 2.5));
    const capGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
    capGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`furnace_trunnion_${tag}`, trunnionGeo, matTrim));
        stanchion.position.set(sx * (L.rVessel + 0.04 * S), L.deckY + 0.41 * S, L.vesselCenterZ);
        animGroup.add(stanchion);

        const cap = makeMesh(`furnace_trunnion_cap_${tag}`, capGeo, matCoil);
        cap.position.set(sx * (L.rVessel + 0.12 * S), L.deckY + 0.72 * S, L.vesselCenterZ);
        animGroup.add(cap);
    }
    trunnionGeo.dispose();
    capGeo.dispose();

    // 4. Front Recessed Sight-Port Bay, Molten Core & Pouring Spout
    const pourBayW = 0.42 * S;
    const pourBayH = 0.46 * S;
    const pourBayD = 0.18 * S;
    const pourBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(pourBayW, pourBayH, pourBayD, 0.055 * S, 0.08 * S, 0.015 * S, { face: '+z' }));
    const pourBay = markNamedPart(makeMesh('furnace_pour_bay', pourBayGeo, matTrim));
    pourBay.position.set(0, L.deckY + 0.64 * S, L.vesselCenterZ + L.rVessel + 0.03 * S);
    animGroup.add(pourBay);
    pourBayGeo.dispose();

    const moltenCore = makeMesh(
        'furnace_molten_core',
        makeRoundedBox(pourBayW - 0.13 * S, pourBayH - 0.13 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matMolten,
        false
    );
    moltenCore.position.set(0, L.deckY + 0.64 * S, L.vesselCenterZ + L.rVessel + 0.055 * S);
    animGroup.add(moltenCore);

    const viewportGlass = makeMesh(
        'furnace_viewport_glass',
        makeRoundedBox(pourBayW - 0.12 * S, pourBayH - 0.12 * S, 0.014 * S, 0.006 * S, 1, 2.5),
        matGlass,
        false
    );
    viewportGlass.position.set(0, L.deckY + 0.64 * S, L.vesselCenterZ + L.rVessel + 0.095 * S);
    animGroup.add(viewportGlass);

    const spoutPts = [
        [-0.14 * S, 0.06 * S],
        [0.14 * S, 0.06 * S],
        [0.10 * S, -0.06 * S],
        [-0.10 * S, -0.06 * S]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.28 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    const pourSpout = markNamedPart(makeMesh('furnace_pour_spout', spoutGeo, matVessel));
    pourSpout.position.set(0, L.deckY + 0.34 * S, L.vesselCenterZ + L.rVessel + 0.10 * S);
    pourSpout.rotation.x = 0.24;
    animGroup.add(pourSpout);
    spoutGeo.dispose();

    // 5. Left (+X) Reduction Drive Gearbox, Motor & Spinning Bull Gear (gear_pivot)
    const driveHousing = markNamedPart(makeMesh(
        'furnace_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.62 * S, 0.46 * S, 0.03 * S, 2, 2.55)),
        matVessel
    ));
    driveHousing.position.set(L.gearX, L.deckY + 0.29 * S, -0.02 * S);
    animGroup.add(driveHousing);

    const motorGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.15 * S, 0.04 * S], [0.15 * S, 0.28 * S], [0.12 * S, 0.32 * S], [0, 0.32 * S]
    ], 14);
    motorGeo.rotateX(Math.PI * 0.5);
    const driveMotor = makeMesh('furnace_drive_motor', motorGeo, matTrim);
    driveMotor.position.set(L.gearX, L.gearY, -0.48 * S);
    animGroup.add(driveMotor);
    motorGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.09 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('furnace_primary_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('furnace_gear_hub', gearHubGeo, matTrim));
    gearHubGeo.dispose();

    const gearShaft = makeStrutBetween(
        'furnace_gear_shaft',
        [L.gearX, L.gearY, 0.16 * S],
        [L.gearX, L.gearY, L.gearZ],
        0.042 * S,
        matCoil,
        { embed: 0.02 * S, parent: animGroup }
    );
    gearShaft.userData.aoOccluder = true;

    // 6. Right (-X) Telemetry Console, Circular Temp Gauge, Hazard Stencil & Status Beacon
    const controlBox = markNamedPart(makeMesh(
        'furnace_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.56 * S, 0.38 * S, 0.028 * S, 2, 2.55)),
        matVessel
    ));
    controlBox.position.set(-0.76 * S, L.deckY + 0.26 * S, 0.10 * S);
    animGroup.add(controlBox);

    const matHazard = makeCanvasDecal('mat_furnace_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x + 32 - 36, 48);
            ctx2d.lineTo(x - 36, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MELT 1450C', w * 0.5, h * 0.52, w * 0.88);
        ctx2d.fillStyle = '#FF7B1C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAUTION HIGH TEMP', w * 0.5, h * 0.82, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.45 });

    mountSurfaceDecal('furnace_hazard_decal', controlBox, matHazard, [0.30 * S, 0.15 * S], {
        face: '+z',
        offsetUV: [0, -0.13 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.098 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('furnace_gauge_housing', gaugeHousingGeo, matTrim);
    gaugeHousing.position.set(-0.76 * S, L.deckY + 0.39 * S, 0.285 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_furnace_temp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#EF4444';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    mountSurfaceDecal('furnace_temp_gauge', gaugeHousing, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.102 * S, 0.012 * S, 8, 16);
    const gaugeRim = makeMesh('furnace_gauge_rim', gaugeRimGeo, matCoil);
    gaugeRim.position.set(-0.76 * S, L.deckY + 0.39 * S, 0.342 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const beaconBase = makeMesh(
        'furnace_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.05 * S, 0.054 * S], [0, 0.054 * S]], 10),
        matTrim
    );
    beaconBase.position.set(-0.76 * S, L.deckY + 0.53 * S, 0.10 * S);
    const statusBeacon = makeMesh('furnace_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matMolten, false);
    statusBeacon.position.set(-0.76 * S, L.deckY + 0.595 * S, 0.10 * S);
    animGroup.add(beaconBase, statusBeacon);

    // 7. Flanged Industrial Pipe Ports (port_a & port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.11 * S, 0.04 * S], [0.11 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    const portA = makeMesh('furnace_pipe_flange_a', flangeGeo, matTrim);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-0.78 * S, L.portY, -0.10 * S);
    animGroup.add(portA);

    const portB = makeMesh('furnace_pipe_flange_b', flangeGeo, matTrim);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(0.84 * S, L.portY, -0.10 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 8. Back-3/4 Polish: Coolant Pressure Tank, Plumbing Tubes & Rear Heat-Dissipation Fins
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.72 * S], [L.rTank * 0.78, 0.84 * S], [L.rTank * 0.42, 0.90 * S], [0, 0.90 * S]
    ], 14);
    const coolantTank = markNamedPart(makeMesh('furnace_coolant_tank', tankGeo, matTank));
    coolantTank.position.set(-0.62 * S, L.deckY - 0.02 * S, -0.44 * S);
    animGroup.add(coolantTank);
    tankGeo.dispose();

    const pipeUpperGeo = makeTaperedTube([
        [-0.62 * S, L.deckY + 0.80 * S, -0.44 * S],
        [-0.56 * S, L.deckY + 0.94 * S, -0.40 * S],
        [-0.36 * S, L.deckY + 0.94 * S, -0.26 * S]
    ], 0.032 * S, 12, 8);
    animGroup.add(makeMesh('furnace_coolant_pipe_upper', pipeUpperGeo, matCoil));
    pipeUpperGeo.dispose();

    const pipeLowerGeo = makeTaperedTube([
        [-0.52 * S, L.deckY + 0.28 * S, -0.44 * S],
        [-0.38 * S, L.deckY + 0.28 * S, -0.32 * S]
    ], 0.032 * S, 8, 8);
    animGroup.add(makeMesh('furnace_coolant_pipe_lower', pipeLowerGeo, matCoil));
    pipeLowerGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.56 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`furnace_rear_heat_fin_${f + 1}`, rearFinGeo, matTrim);
        fin.position.set(0.08 * S, L.deckY + 0.32 * S + f * 0.22 * S, L.vesselCenterZ - L.rVessel - 0.02 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // 9. Optional Structure Knob 1: Rotary Fume Extractor Hood & Exhaust Stack (rotor_pivot)
    const hoodNodes = [];
    if (L.hasExhaustHood) {
        const hoodPts = [
            [0, 0],
            [L.rVessel * 0.88, 0],
            [L.rVessel * 0.84, 0.08 * S],
            [L.rVessel * 0.56, 0.34 * S],
            [L.rVessel * 0.42, 0.38 * S],
            [0, 0.38 * S]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodPts, 18));
        const hoodShroud = markNamedPart(makeMesh('furnace_hood_shroud', hoodGeo, matVessel));
        hoodShroud.position.set(0, L.hoodBaseY, L.vesselCenterZ);
        animGroup.add(hoodShroud);
        hoodNodes.push(hoodShroud);
        hoodGeo.dispose();

        const stackGeo = makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.21 * S, 0.28 * S], [0.25 * S, 0.30 * S], [0.25 * S, 0.34 * S], [0, 0.34 * S]
        ], 14);
        const exhaustStack = markNamedPart(makeMesh('furnace_exhaust_stack', stackGeo, matTrim));
        exhaustStack.position.set(0, L.hoodBaseY + 0.34 * S, L.vesselCenterZ);
        animGroup.add(exhaustStack);
        hoodNodes.push(exhaustStack);
        stackGeo.dispose();

        for (const sx of [-1, 1]) {
            const strut = makeStrutBetween(
                `furnace_hood_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.rVessel * 0.72, L.deckY + L.vesselH - 0.02 * S, L.vesselCenterZ],
                [sx * L.rVessel * 0.72, L.hoodBaseY + 0.04 * S, L.vesselCenterZ],
                0.032 * S,
                matCoil,
                { embed: 0.02 * S, parent: animGroup }
            );
            hoodNodes.push(strut);
        }

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hoodBaseY - 0.03 * S, L.vesselCenterZ], {
            role: 'exhaust_fan',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fanHubGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.075 * S, 0.04 * S], [0, 0.04 * S]], 10);
        rotorPivot.add(makeMesh('furnace_fan_hub', fanHubGeo, matTrim));
        fanHubGeo.dispose();

        const bladeGeo = makeRoundedBox(L.rFan * 0.92, 0.018 * S, 0.08 * S, 0.005 * S, 1, 2.6);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`furnace_fan_blade_${b + 1}`, bladeGeo, matFan);
            blade.position.set(Math.cos(ang) * L.rFan * 0.52, 0, Math.sin(ang) * L.rFan * 0.52);
            blade.rotation.set(0.28, -ang, 0);
            rotorPivot.add(blade);
        }
        bladeGeo.dispose();
    }

    // 10. Optional Structure Knob 2: Front Slag Catch-Ladle & Safety Guardrail
    if (L.hasSlagTray) {
        const ladleCradle = makeMesh(
            'furnace_slag_cradle',
            makeRoundedBox(0.54 * S, 0.07 * S, 0.38 * S, 0.016 * S, 1, 2.5),
            matTrim
        );
        ladleCradle.position.set(0, L.baseH + 0.03 * S, 0.58 * S);
        animGroup.add(ladleCradle);

        const ladlePts = [
            [0, 0], [0.17 * S, 0], [0.22 * S, 0.24 * S], [0.24 * S, 0.26 * S], [0.18 * S, 0.26 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]
        ];
        const ladleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ladlePts, 16));
        const slagLadle = markNamedPart(makeMesh('furnace_slag_ladle', ladleGeo, matVessel));
        slagLadle.position.set(0, L.baseH + 0.05 * S, 0.58 * S);
        animGroup.add(slagLadle);
        ladleGeo.dispose();

        const slagPool = makeMesh(
            'furnace_slag_molten_pool',
            makeLatheProfile([[0, 0], [0.175 * S, 0], [0.175 * S, 0.025 * S], [0, 0.025 * S]], 14),
            matMolten,
            false
        );
        slagPool.position.set(0, L.baseH + 0.255 * S, 0.58 * S);
        animGroup.add(slagPool);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `furnace_guard_post_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.34 * S, L.baseH, 0.72 * S],
                [sx * 0.34 * S, L.baseH + 0.30 * S, 0.72 * S],
                0.018 * S,
                matCoil,
                { embed: 0.015 * S, parent: animGroup }
            );
        }
        makeStrutBetween(
            'furnace_guard_rail',
            [-0.34 * S, L.baseH + 0.28 * S, 0.72 * S],
            [0.34 * S, L.baseH + 0.28 * S, 0.72 * S],
            0.018 * S,
            matCoil,
            { embed: 0.01 * S, parent: animGroup }
        );
    }

    // 11. Sockets & Colliders
    addSocket('port_a', animGroup, [-0.98 * S, L.portY, -0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.04 * S, L.portY, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.hasExhaustHood ? L.stackTopY : L.crownTopY, L.vesselCenterZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([baseSlab, baseStep, vessel, driveHousing, controlBox], {
        name: 'col_furnace_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    if (L.hasExhaustHood && hoodNodes.length > 0) {
        addAutoCollider(hoodNodes, {
            name: 'col_furnace_hood',
            type: 'box',
            parentNode: animGroup,
            layer: 'mechanism'
        });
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