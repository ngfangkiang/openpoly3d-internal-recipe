// Asset: rooftop_exhaust_fan | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Y-axis impeller)
// Features: Rubberized curb, recessed louvers, spun venturi shroud, pitched rotor, optional mushroom hood & disconnect box

export const meta = {
    id: 'rooftop_exhaust_fan',
    name: 'Rooftop Exhaust Fan',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hvac_exhaust'],
    sceneTags: ['rooftop', 'exhaust', 'fan', 'hvac', 'ventilation', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_industrial', options: ['galvanized_industrial', 'hazard_amber', 'teal_hvac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasRainHood: { type: 'boolean', group: 'structure', default: true },
        hasJunctionBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Mushroom Unit',
            values: { colorway: 'galvanized_industrial', accentColor: '', bladeCount: 6, hasRainHood: true, hasJunctionBox: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Upblast Stack',
            values: { colorway: 'teal_hvac', accentColor: '', bladeCount: 4, hasRainHood: false, hasJunctionBox: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Hazard Unit',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 8, hasRainHood: true, hasJunctionBox: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Exhaust',
            values: { colorway: 'galvanized_industrial', accentColor: '#00E5FF', bladeCount: 6, hasRainHood: true, hasJunctionBox: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Guard Industrial Fan',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bladeCount: 7, hasRainHood: false, hasJunctionBox: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_chiller_unit', 'rooftop_duct_manifold', 'factory_air_compressor', 'roof_access_hatch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_industrial', 'hazard_amber', 'teal_hvac'], 'galvanized_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
    const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasRainHood, hasJunctionBox, nightMode, scale: S });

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
        galvanized_industrial: { plenum: '#98A4B0', hood: '#B8C4D0', dark: '#3A414A', curb: '#2A2F37', rotor: '#D4A24C', glow: '#FF9E2C' },
        hazard_amber: { plenum: '#D99B2B', hood: '#4A5260', dark: '#30363F', curb: '#252932', rotor: '#B8C4D0', glow: '#FF3B6B' },
        teal_hvac: { plenum: '#3E7A78', hood: '#DCE4EC', dark: '#333C44', curb: '#262C33', rotor: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const curbH = 0.20 * S;
    const flangeH = 0.055 * S;
    const plenumH = 0.44 * S;
    const plenumTopY = curbH + flangeH + plenumH;
    const shroudH = 0.30 * S;
    const shroudTopY = plenumTopY + shroudH;
    const hoodGapH = 0.22 * S;
    const hoodBotY = shroudTopY + hoodGapH;

    const L = strictLayout({
        S,
        curbW: 1.16 * S,
        curbH,
        curbD: 1.16 * S,
        flangeW: 1.02 * S,
        flangeH,
        plenumW: 0.84 * S,
        plenumH,
        plenumD: 0.84 * S,
        plenumCenterY: curbH + flangeH + plenumH * 0.5,
        plenumTopY,
        rShroudBase: 0.39 * S,
        rThroat: 0.35 * S,
        rShroudLip: 0.41 * S,
        shroudH,
        shroudTopY,
        rotorY: shroudTopY - 0.04 * S,
        rHub: 0.11 * S,
        rBladeTip: 0.315 * S,
        hoodGapH,
        hoodBotY,
        rHood: 0.62 * S,
        hoodH: 0.24 * S,
        rGauge: 0.095 * S,
        rPort: 0.095 * S,
        bladeCount,
        hasRainHood,
        hasJunctionBox
    });

    const matCurb = makeMat('mat_fan_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matPlenum = makeMat('mat_fan_plenum', 'primary_surface', {
        color: pal.plenum, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matHood = makeMat('mat_fan_hood', 'secondary_trim', {
        color: pal.hood, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
    });
    const matDarkMetal = makeMat('mat_fan_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
    });
    const matRotor = makeMat('mat_fan_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_fan_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSafetyRed = makeMat('mat_fan_safety_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.46, metalness: 0.06
    });
    const matBeacon = makeMat('mat_fan_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_plenum) matByName.mat_fan_plenum.color.set(p.plenum);
        if (matByName.mat_fan_hood) matByName.mat_fan_hood.color.set(p.hood);
        if (matByName.mat_fan_dark_metal) matByName.mat_fan_dark_metal.color.set(p.dark);
        if (matByName.mat_fan_curb) matByName.mat_fan_curb.color.set(p.curb);
        if (matByName.mat_fan_rotor) matByName.mat_fan_rotor.color.set(p.rotor);
        if (matByName.mat_fan_beacon) {
            matByName.mat_fan_beacon.color.set(g);
            setDayEmissive(matByName.mat_fan_beacon, g, 0.30);
            setNightEmissive(matByName.mat_fan_beacon, g, 1.55);
        }
    });

    // 1. Rooftop Rubberized Curb & Bolted Flashing Collar
    const curbMesh = markNamedPart(makeMesh(
        'fan_roof_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.032 * S, 2, roleProfile.smoothness, 0.96)),
        matCurb
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const flangeMesh = markNamedPart(makeMesh(
        'fan_curb_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH + 0.016 * S, L.flangeW, 0.018 * S, 2, 2.5)),
        matDarkMetal
    ));
    flangeMesh.position.set(0, L.curbH + L.flangeH * 0.5 - 0.008 * S, 0);
    animGroup.add(flangeMesh);

    const boltGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    const boltOffsets = [
        [-0.44 * S, -0.44 * S], [0, -0.44 * S], [0.44 * S, -0.44 * S],
        [-0.44 * S, 0.44 * S], [0, 0.44 * S], [0.44 * S, 0.44 * S],
        [-0.44 * S, 0], [0.44 * S, 0]
    ];
    for (let i = 0; i < boltOffsets.length; i++) {
        const [bx, bz] = boltOffsets[i];
        const bolt = makeMesh(`fan_curb_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(bx, L.curbH + L.flangeH + 0.012 * S, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Main Plenum Housing + Recessed Louvers (Front +Z & Back -Z)
    const plenumMesh = markNamedPart(makeMesh(
        'fan_plenum_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plenumW, L.plenumH + 0.02 * S, L.plenumD, 0.036 * S, 2, 2.45)),
        matPlenum
    ));
    plenumMesh.position.set(0, L.plenumCenterY - 0.01 * S, 0);
    animGroup.add(plenumMesh);

    // Front (+Z) recessed intake louver bay (offset right to make room for pressure gauge on left)
    const frontLouverW = 0.44 * S;
    const frontLouverH = 0.28 * S;
    const frontLouverD = 0.048 * S;
    const frontLouverFrame = markNamedPart(makeMesh(
        'fan_front_louver_frame',
        makeRecessedPanel(frontLouverW, frontLouverH, frontLouverD, 0.032 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }),
        matDarkMetal
    ));
    frontLouverFrame.position.set(0.11 * S, L.plenumCenterY - 0.02 * S, L.plenumD * 0.5 + 0.014 * S);
    animGroup.add(frontLouverFrame);

    const slatGeo = makeRoundedBox(frontLouverW - 0.075 * S, 0.018 * S, 0.034 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`fan_front_louver_slat_${i + 1}`, slatGeo, matHood);
        slat.position.set(0.11 * S, L.plenumCenterY - 0.085 * S + i * 0.065 * S, L.plenumD * 0.5 + 0.026 * S);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Front (+Z) circular pressure gauge drum & decal on left side (-X)
    const gaugeX = -0.25 * S;
    const gaugeY = L.plenumCenterY + 0.04 * S;
    const gaugeZ = L.plenumD * 0.5;
    const gaugeDrumGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGauge, -0.018 * S], [L.rGauge, 0.036 * S],
        [L.rGauge * 0.88, 0.046 * S], [0, 0.046 * S]
    ], lodSeg(18, 12));
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('fan_pressure_gauge_body', gaugeDrumGeo, matDarkMetal));
    gaugeDrum.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.012 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('fan_pressure_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(gaugeX, gaugeY, gaugeZ + 0.042 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_fan_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CFM', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const gaugeFaceDia = L.rGauge * 2 * 0.84;
    mountSurfaceDecal('fan_pressure_gauge_face', gaugeDrum, matGaugeDecal, [gaugeFaceDia, gaugeFaceDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front (+Z) industrial nameplate stencil above louver
    const matNameplate = makeCanvasDecal('mat_fan_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXHAUST HV-04', w * 0.5, h * 0.48, w * 0.84);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('480V · 3-PHASE', w * 0.5, h * 0.78, w * 0.80);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('fan_front_nameplate', plenumMesh, matNameplate, [0.34 * S, 0.105 * S], {
        face: '+z', offsetUV: [0.11 * S, 0.145 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Back (-Z) detail: motor belt-guard housing, cooling fins, inspection cap & rear port
    const motorHousing = markNamedPart(makeMesh(
        'fan_motor_belt_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.18 * S, 0.032 * S, 2, 2.5)),
        matDarkMetal
    ));
    motorHousing.position.set(-0.08 * S, L.plenumCenterY - 0.02 * S, -(L.plenumD * 0.5 + 0.075 * S));
    animGroup.add(motorHousing);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`fan_motor_fin_${f + 1}`, finGeo, matHood);
        fin.position.set(-0.08 * S, L.plenumCenterY - 0.08 * S + f * 0.06 * S, -(L.plenumD * 0.5 + 0.168 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPortGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.15, 0], [L.rPort * 1.15, 0.035 * S],
        [L.rPort * 0.82, 0.035 * S], [L.rPort * 0.82, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(14, 10));
    rearPortGeo.rotateX(-Math.PI * 0.5);
    const rearPort = markNamedPart(makeMesh('fan_rear_drain_port', rearPortGeo, matHood));
    rearPort.position.set(0.26 * S, L.plenumCenterY - 0.06 * S, -(L.plenumD * 0.5 - 0.015 * S));
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    // Left (-X) detail: bolted service access hatch + latches + side duct port
    const hatchPanel = markNamedPart(makeMesh(
        'fan_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.28 * S, 0.34 * S, 0.014 * S, 2, 2.5)),
        matHood
    ));
    hatchPanel.position.set(-(L.plenumW * 0.5 + 0.012 * S), L.plenumCenterY + 0.01 * S, 0.08 * S);
    animGroup.add(hatchPanel);

    const latchGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-0.11 * S, 0.11 * S]) {
        const latch = makeMesh(`fan_hatch_latch_${sz > 0 ? 'f' : 'b'}`, latchGeo, matBrass);
        latch.position.set(-(L.plenumW * 0.5 + 0.036 * S), L.plenumCenterY + 0.01 * S, 0.08 * S + sz);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    const sidePortGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.18, 0], [L.rPort * 1.18, 0.036 * S],
        [L.rPort * 0.85, 0.036 * S], [L.rPort * 0.85, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(14, 10));
    sidePortGeo.rotateZ(Math.PI * 0.5);
    const sidePort = markNamedPart(makeMesh('fan_side_sensor_port', sidePortGeo, matDarkMetal));
    sidePort.position.set(-(L.plenumW * 0.5 - 0.015 * S), L.plenumCenterY - 0.05 * S, -0.24 * S);
    animGroup.add(sidePort);
    sidePortGeo.dispose();

    // 3. Status Beacon on Plenum Front-Left Shoulder (-X, +Z) outside rotor sweep
    const beaconX = -0.33 * S;
    const beaconZ = 0.33 * S;
    const beaconPedGeo = makeLatheProfile([
        [0, -0.015 * S], [0.058 * S, -0.015 * S], [0.058 * S, 0.035 * S],
        [0.042 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    const beaconPed = makeMesh('fan_beacon_pedestal', beaconPedGeo, matDarkMetal);
    beaconPed.position.set(beaconX, L.plenumTopY, beaconZ);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('fan_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(beaconX, L.plenumTopY + 0.075 * S, beaconZ);
    animGroup.add(beaconDome);

    const beaconRingGeo = new THREE.TorusGeometry(0.054 * S, 0.008 * S, 6, 14);
    beaconRingGeo.rotateX(Math.PI * 0.5);
    const beaconRing = makeMesh('fan_beacon_collar', beaconRingGeo, matBrass);
    beaconRing.position.set(beaconX, L.plenumTopY + 0.055 * S, beaconZ);
    animGroup.add(beaconRing);
    beaconRingGeo.dispose();

    // 4. Venturi Exhaust Shroud (Thick-Walled Double-Sided Lathe Profile)
    const shroudGeo = makeLatheProfile([
        [L.rThroat - 0.03 * S, -0.02 * S],
        [L.rShroudBase + 0.035 * S, -0.02 * S],
        [L.rShroudBase + 0.035 * S, 0.035 * S],
        [L.rShroudBase, 0.055 * S],
        [L.rThroat + 0.028 * S, L.shroudH * 0.55],
        [L.rShroudLip, L.shroudH - 0.018 * S],
        [L.rShroudLip - 0.018 * S, L.shroudH],
        [L.rThroat + 0.012 * S, L.shroudH],
        [L.rThroat - 0.005 * S, L.shroudH * 0.58],
        [L.rThroat - 0.03 * S, -0.02 * S]
    ], lodSeg(28, 18));
    const shroudMesh = markNamedPart(makeMesh('fan_venturi_shroud', bakeConvexEdgeHighlight(shroudGeo), matPlenum));
    shroudMesh.position.set(0, L.plenumTopY, 0);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // 5. Rotary Mechanism: Y-Axis Impeller Rotor (Radial Y AO Iron Law)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rHub * 0.65, -0.14 * S], [L.rHub * 0.65, -0.05 * S],
        [L.rHub, -0.04 * S], [L.rHub, 0.045 * S], [L.rHub * 0.72, 0.085 * S],
        [0, 0.105 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('fan_impeller_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladePts = [
        [0, -0.042 * S],
        [L.rBladeTip - L.rHub * 0.65, -0.068 * S],
        [L.rBladeTip - L.rHub * 0.52, 0.052 * S],
        [0, 0.038 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `fan_blade_arm_${b + 1}`;
        bladeHolder.rotation.y = ang;
        const bladeMesh = makeMesh(`fan_impeller_blade_${b + 1}`, bladeGeo, matRotor);
        bladeMesh.position.set(L.rHub * 0.68, 0, 0);
        bladeMesh.rotation.x = 0.46;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 6. Structure Knob A: Mushroom Rain Hood vs. Open Upblast Safety Guard
    if (L.hasRainHood) {
        const hoodProfile = [
            [0, L.hoodH],
            [L.rHood * 0.24, L.hoodH * 0.96],
            [L.rHood * 0.68, L.hoodH * 0.62],
            [L.rHood, 0.025 * S],
            [L.rHood, -0.018 * S],
            [L.rHood - 0.032 * S, -0.024 * S],
            [L.rHood - 0.046 * S, 0.014 * S],
            [L.rHood * 0.62, L.hoodH * 0.48],
            [L.rHood * 0.22, L.hoodH * 0.78],
            [0, L.hoodH * 0.82]
        ];
        const hoodGeo = makeLatheProfile(hoodProfile, lodSeg(30, 20));
        const hoodMesh = markNamedPart(makeMesh('fan_rain_hood', bakeConvexEdgeHighlight(hoodGeo), matHood));
        hoodMesh.position.set(0, L.hoodBotY, 0);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.028 * S], [0.095 * S, 0.048 * S], [0, 0.052 * S]
        ], lodSeg(16, 10));
        const topCap = makeMesh('fan_hood_crown_cap', capGeo, matDarkMetal);
        topCap.position.set(0, L.hoodBotY + L.hoodH - 0.012 * S, 0);
        animGroup.add(topCap);
        capGeo.dispose();

        // 4 structural support struts outside impeller sweep cylinder
        const strutBaseR = L.rShroudLip - 0.028 * S;
        const strutTopR = L.rHood * 0.76;
        for (let s = 0; s < 4; s++) {
            const ang = (s * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang);
            const sn = Math.sin(ang);
            const pA = [c * strutBaseR, L.shroudTopY - 0.025 * S, sn * strutBaseR];
            const pB = [c * strutTopR, L.hoodBotY + 0.07 * S, sn * strutTopR];
            makeStrutBetween(`fan_hood_strut_${s + 1}`, pA, pB, 0.022 * S, matDarkMetal, { embed: 0.022 * S, parent: animGroup });
        }

        // 2 top lifting eye lugs for crane rigging (top-down polish)
        const lugGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 14, Math.PI);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`fan_lifting_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
            lug.position.set(sx * 0.20 * S, L.hoodBotY + L.hoodH - 0.025 * S, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        // Top warning circular decal on hood crown cap
        const matTopDecal = makeCanvasDecal('mat_fan_top_warning', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#D99B2B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1D232B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#1D232B';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('EXHAUST', w * 0.5, h * 0.46, w * 0.72);
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.68, w * 0.72);
        }, { width: 256, height: 256, clipCircle: true });
        mountSurfaceDecal('fan_hood_top_stencil', topCap, matTopDecal, [0.16 * S, 0.16 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        // Open Upblast Exhaust Mode: Protective Bird-Screen Guard Rings & Crossbars
        const guardY = L.shroudTopY + 0.032 * S;
        const outerRingGeo = new THREE.TorusGeometry(L.rThroat * 0.96, 0.014 * S, 8, lodSeg(24, 16));
        outerRingGeo.rotateX(Math.PI * 0.5);
        const outerRing = markNamedPart(makeMesh('fan_guard_ring_outer', outerRingGeo, matDarkMetal));
        outerRing.position.set(0, guardY, 0);
        animGroup.add(outerRing);
        outerRingGeo.dispose();

        const midRingGeo = new THREE.TorusGeometry(L.rThroat * 0.54, 0.010 * S, 6, lodSeg(20, 12));
        midRingGeo.rotateX(Math.PI * 0.5);
        const midRing = makeMesh('fan_guard_ring_mid', midRingGeo, matDarkMetal);
        midRing.position.set(0, guardY + 0.012 * S, 0);
        animGroup.add(midRing);
        midRingGeo.dispose();

        for (let g = 0; g < 4; g++) {
            const ang = g * Math.PI * 0.5;
            const c = Math.cos(ang);
            const sn = Math.sin(ang);
            makeStrutBetween(
                `fan_guard_bar_${g + 1}`,
                [c * (L.rShroudLip - 0.025 * S), L.shroudTopY - 0.012 * S, sn * (L.rShroudLip - 0.025 * S)],
                [c * 0.02 * S, guardY + 0.022 * S, sn * 0.02 * S],
                0.011 * S,
                matDarkMetal,
                { embed: 0.015 * S, parent: animGroup }
            );
        }

        const guardCap = makeMesh('fan_guard_center_cap', makeRoundedBox(0.08 * S, 0.028 * S, 0.08 * S, 0.010 * S, 1, 2.5), matBrass);
        guardCap.position.set(0, guardY + 0.022 * S, 0);
        animGroup.add(guardCap);
    }

    // 7. Structure Knob B: Asymmetric Side Electrical Disconnect Box & Armored Conduit (+X)
    if (L.hasJunctionBox) {
        const jBoxW = 0.16 * S;
        const jBoxH = 0.28 * S;
        const jBoxD = 0.22 * S;
        const jBoxX = L.plenumW * 0.5 + jBoxW * 0.5 - 0.016 * S;
        const jBoxY = L.plenumCenterY + 0.03 * S;
        const jBoxZ = 0.06 * S;

        const jBox = markNamedPart(makeMesh(
            'fan_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.022 * S, 2, 2.5)),
            matDarkMetal
        ));
        jBox.position.set(jBoxX, jBoxY, jBoxZ);
        animGroup.add(jBox);

        const switchPlate = makeMesh(
            'fan_disconnect_plate',
            makeRoundedBox(0.024 * S, 0.09 * S, 0.09 * S, 0.008 * S, 1, 2.5),
            matHood
        );
        switchPlate.position.set(jBoxX + jBoxW * 0.5 + 0.006 * S, jBoxY + 0.04 * S, jBoxZ);
        animGroup.add(switchPlate);

        const switchLever = markNamedPart(makeMesh(
            'fan_disconnect_lever',
            makeRoundedBox(0.046 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.5),
            matSafetyRed
        ));
        switchLever.position.set(jBoxX + jBoxW * 0.5 + 0.028 * S, jBoxY + 0.055 * S, jBoxZ);
        switchLever.rotation.x = 0.32;
        animGroup.add(switchLever);

        const conduitPts = [
            [jBoxX, jBoxY - jBoxH * 0.44, jBoxZ],
            [jBoxX + 0.01 * S, jBoxY - jBoxH * 0.72, jBoxZ - 0.05 * S],
            [jBoxX - 0.03 * S, L.curbH + L.flangeH + 0.05 * S, jBoxZ - 0.14 * S],
            [L.flangeW * 0.42, L.curbH - 0.02 * S, jBoxZ - 0.16 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, lodSeg(14, 10), lodSeg(10, 6));
        animGroup.add(markNamedPart(makeMesh('fan_armored_conduit', conduitGeo, matBrass)));
        conduitGeo.dispose();

        const matWarnDecal = makeCanvasDecal('mat_fan_voltage_warn', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2C12E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1A1E24';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#1A1E24';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.56, h * 0.16);
            ctx2d.lineTo(w * 0.34, h * 0.52);
            ctx2d.lineTo(w * 0.50, h * 0.52);
            ctx2d.lineTo(w * 0.42, h * 0.84);
            ctx2d.lineTo(w * 0.68, h * 0.44);
            ctx2d.lineTo(w * 0.52, h * 0.44);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256 });
        mountSurfaceDecal('fan_voltage_decal', jBox, matWarnDecal, [0.095 * S, 0.095 * S], {
            face: '+x', offsetUV: [0, -0.068 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 8. Standard Machinery Pipe Ports & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.plenumW * 0.5 + 0.125 * S), L.plenumCenterY - 0.05 * S, -0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.26 * S, L.plenumCenterY - 0.06 * S, -(L.plenumD * 0.5 + 0.125 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([curbMesh, plenumMesh], { name: 'col_fan_base_plenum', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(shroudMesh, { name: 'col_fan_upper_shroud', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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