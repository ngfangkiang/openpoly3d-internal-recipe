// Asset: rts_oil_pump | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized RTS Crude Oil Pumpjack — Concrete Plinth, Samson A-Frame, Oscillating Walking Beam & Horsehead, Twin Counterweight Crank Gears, Control Kiosk & Optional Storage Silo.

export const meta = {
    id: 'rts_oil_pump',
    name: 'RTS Oil Pump',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_extractor', 'rotary_machinery', 'pipe_ports', 'night_beacon'],
    sceneTags: ['rts', 'oil_pump', 'pumpjack', 'extractor', 'industrial', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_hazard', options: ['desert_hazard', 'allied_cobalt', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.3, max: 3.4, step: 0.1 },
        hasStorageTank: { type: 'boolean', group: 'structure', default: true },
        hasHazardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Hazard Pumpjack', values: { colorway: 'desert_hazard', accentColor: '', towerHeight: 2.8, hasStorageTank: true, hasHazardCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Wellhead', values: { colorway: 'allied_cobalt', accentColor: '', towerHeight: 2.3, hasStorageTank: false, hasHazardCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Syndicate Derrick', values: { colorway: 'crimson_syndicate', accentColor: '', towerHeight: 3.4, hasStorageTank: true, hasHazardCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Extractor', values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', towerHeight: 2.9, hasStorageTank: true, hasHazardCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Caged Stripped Rig', values: { colorway: 'crimson_syndicate', accentColor: '#FF9E2C', towerHeight: 2.6, hasStorageTank: false, hasHazardCage: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_oil_refinery', 'rts_power_generator', 'rts_pipe_junction', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_hazard', 'allied_cobalt', 'crimson_syndicate'], 'desert_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.3, 3.4, 2.8);
    const hasStorageTank = options.hasStorageTank !== undefined ? Boolean(options.hasStorageTank) : true;
    const hasHazardCage = options.hasHazardCage !== undefined ? Boolean(options.hasHazardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasStorageTank, hasHazardCage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        desert_hazard: { faction: '#E09F24', iron: '#383F48', concrete: '#727880', crank: '#C9963B', glow: '#FF9E2C', tank: '#555E68' },
        allied_cobalt: { faction: '#2F6FD6', iron: '#353C46', concrete: '#767E88', crank: '#B8C4D0', glow: '#00E5FF', tank: '#4C5868' },
        crimson_syndicate: { faction: '#C93B4B', iron: '#343840', concrete: '#6A6E76', crank: '#D4A24C', glow: '#FF5A36', tank: '#4A464C' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.50 * S, plinthH: 0.28 * S, plinthD: 4.50 * S,
        curbW: 4.10 * S, curbH: 0.12 * S, curbD: 4.10 * S,
        deckY: 0.38 * S,
        saddleY: (0.38 + towerHeight) * S,
        saddleZ: 0.12 * S,
        wellZ: 1.48 * S,
        crankY: 1.18 * S,
        crankZ: -1.04 * S,
        rCrank: 0.56 * S,
        rWell: 0.22 * S,
        rTank: 0.58 * S,
        tankX: 1.44 * S,
        tankZ: -0.26 * S,
        tankH: 2.15 * S,
        kioskX: -1.44 * S,
        kioskZ: 0.16 * S,
        kioskW: 0.92 * S,
        kioskH: 1.42 * S,
        kioskD: 0.86 * S,
        rPipe: 0.085 * S,
        rGauge: 0.115 * S,
        hasStorageTank,
        hasHazardCage
    });

    const matConcrete = makeMat('mat_pump_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matDarkIron = makeMat('mat_pump_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matFaction = makeMat('mat_pump_faction', 'primary_surface', { color: pal.faction, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines' });
    const matTank = makeMat('mat_pump_tank', 'primary_surface', { color: pal.tank, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matCrank = makeMat('mat_pump_crank', 'metal_hardware', { color: pal.crank, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', { color: '#CFD8E3', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_pump_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_pump_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pump_faction) matByName.mat_pump_faction.color.set(p.faction);
        if (matByName.mat_pump_iron) matByName.mat_pump_iron.color.set(p.iron);
        if (matByName.mat_pump_concrete) matByName.mat_pump_concrete.color.set(p.concrete);
        if (matByName.mat_pump_crank) matByName.mat_pump_crank.color.set(p.crank);
        if (matByName.mat_pump_tank) matByName.mat_pump_tank.color.set(p.tank);
        if (matByName.mat_pump_beacon) {
            matByName.mat_pump_beacon.color.set(g);
            setDayEmissive(matByName.mat_pump_beacon, g, 0.26);
            setNightEmissive(matByName.mat_pump_beacon, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth, Stepped Containment Curb & Corner Bollards
    const plinth = markNamedPart(makeMesh('pump_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbSlab = markNamedPart(makeMesh('pump_containment_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.04 * S, 2, 2.5), matDarkIron));
    curbSlab.position.set(0, L.plinthH + L.curbH * 0.5 - 0.015 * S, 0);
    animGroup.add(curbSlab);

    const bollardGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.085 * S, 0.08 * S], [0.085 * S, 0.34 * S], [0.06 * S, 0.38 * S], [0, 0.38 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bollard = makeMesh(`pump_corner_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matFaction);
            bollard.position.set(sx * (L.curbW * 0.45), L.deckY - 0.015 * S, sz * (L.curbD * 0.45));
            animGroup.add(bollard);
        }
    }
    bollardGeo.dispose();

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 3.16 * S, 0.025 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`pump_base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkIron);
        skid.position.set(sx * 0.48 * S, L.deckY + 0.065 * S, 0.14 * S);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_pump_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.faction;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 28, 0);
            ctx2d.lineTo(i - h + 28, h); ctx2d.lineTo(i - h, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OIL-01', w * 0.5, h * 0.52, w * 0.60);
    }, { width: 512, height: 160, roughness: 0.48, metalness: 0.10 });
    mountSurfaceDecal('pump_front_plinth_plate', plinth, matHazardDecal, [1.45 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. Front Wellhead Assembly, Sump Grate & Prismatic Sucker Rod
    const sumpRecess = makeMesh('pump_well_sump', makeRecessedPanel(0.96 * S, 0.10 * S, 0.96 * S, 0.10 * S, 0.055 * S, 0.015 * S, { upAxis: '+y' }), matRubber);
    sumpRecess.position.set(0, L.deckY + 0.04 * S, L.wellZ);
    animGroup.add(sumpRecess);

    const wellBodyGeo = makeLatheProfile([
        [0, 0], [L.rWell * 1.45, 0], [L.rWell * 1.45, 0.08 * S], [L.rWell * 1.05, 0.10 * S],
        [L.rWell * 1.05, 0.42 * S], [L.rWell * 1.32, 0.44 * S], [L.rWell * 1.32, 0.54 * S],
        [L.rWell * 0.78, 0.56 * S], [L.rWell * 0.78, 0.88 * S], [L.rWell * 0.96, 0.90 * S],
        [L.rWell * 0.96, 0.98 * S], [L.rWell * 0.52, 1.00 * S], [L.rWell * 0.52, 1.12 * S], [0, 1.12 * S]
    ], 16);
    const wellhead = markNamedPart(makeMesh('pump_wellhead', wellBodyGeo, matFaction));
    wellhead.position.set(0, L.deckY + 0.04 * S, L.wellZ);
    animGroup.add(wellhead);
    wellBodyGeo.dispose();

    const rodPivot = markNamedPart(mountPivotAtLocal('rod_pivot', animGroup, [0, L.deckY + 1.14 * S, L.wellZ], {
        role: 'sucker_rod', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.26 * S, 0.26 * S] },
        idleMotion: { bobAmpMeters: 0.22 * S, bobHz: 0.45 }
    }));
    const rodLen = Math.max(0.75 * S, (L.saddleY - (L.deckY + 1.14 * S)) - 0.18 * S);
    const suckerRodGeo = makeLatheProfile([[0, -0.35 * S], [0.048 * S, -0.35 * S], [0.048 * S, rodLen], [0, rodLen]], 10);
    rodPivot.add(markNamedPart(makeMesh('pump_polished_rod', suckerRodGeo, matChrome)));
    suckerRodGeo.dispose();
    const carrierBar = makeMesh('pump_carrier_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5)), matDarkIron);
    carrierBar.position.set(0, rodLen - 0.04 * S, 0);
    rodPivot.add(carrierBar);

    const gaugeDialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.07 * S], [0, 0.07 * S]], 16);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('pump_well_gauge_body', gaugeDialGeo, matDarkIron);
    gaugeHousing.position.set(0, L.deckY + 0.72 * S, L.wellZ + L.rWell * 0.92);
    animGroup.add(gaugeHousing);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pump_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#252B34';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.55); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
    mountSurfaceDecal('pump_well_gauge_face', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Central Samson Post A-Frame & Saddle Bearing
    const legTopY = L.saddleY - 0.14 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`pump_samson_front_${tag}`, [sx * 0.48 * S, L.deckY + 0.10 * S, L.saddleZ + 0.56 * S], [sx * 0.24 * S, legTopY, L.saddleZ + 0.08 * S], [0.095 * S, 0.075 * S], matDarkIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`pump_samson_rear_${tag}`, [sx * 0.48 * S, L.deckY + 0.10 * S, L.saddleZ - 0.56 * S], [sx * 0.24 * S, legTopY, L.saddleZ - 0.08 * S], [0.095 * S, 0.075 * S], matDarkIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`pump_samson_cross_${tag}`, [sx * 0.38 * S, L.deckY + (legTopY - L.deckY) * 0.46, L.saddleZ - 0.34 * S], [sx * 0.38 * S, L.deckY + (legTopY - L.deckY) * 0.46, L.saddleZ + 0.34 * S], 0.055 * S, matFaction, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('pump_samson_tie_mid', [-0.38 * S, L.deckY + (legTopY - L.deckY) * 0.46, L.saddleZ], [0.38 * S, L.deckY + (legTopY - L.deckY) * 0.46, L.saddleZ], 0.06 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });

    const saddleHousing = markNamedPart(makeMesh('pump_saddle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.30 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matFaction));
    saddleHousing.position.set(0, L.saddleY - 0.12 * S, L.saddleZ);
    animGroup.add(saddleHousing);

    const saddlePinGeo = makeLatheProfile([[0, -0.44 * S], [0.095 * S, -0.44 * S], [0.095 * S, 0.44 * S], [0, 0.44 * S]], 12);
    saddlePinGeo.rotateZ(-Math.PI * 0.5);
    const saddlePin = makeMesh('pump_saddle_axle', saddlePinGeo, matChrome);
    saddlePin.position.set(0, L.saddleY, L.saddleZ);
    animGroup.add(saddlePin);
    saddlePinGeo.dispose();

    // 4. Oscillating Walking Beam & Curved Horsehead (rotor_pivot)
    const beamPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.saddleY, L.saddleZ], {
        role: 'walking_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-18, 18] },
        idleMotion: { swayAmpDeg: 14, swayHz: 0.45 }
    }));

    const walkingBeam = markNamedPart(makeMesh('pump_walking_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 2.52 * S, 0.035 * S, 2, 2.55)), matFaction));
    walkingBeam.position.set(0, 0.06 * S, 0.04 * S);
    beamPivot.add(walkingBeam);

    const flangeGeo = makeRoundedBox(0.42 * S, 0.06 * S, 2.46 * S, 0.015 * S, 1, 2.6);
    const topFlange = makeMesh('pump_beam_flange_top', flangeGeo, matDarkIron);
    topFlange.position.set(0, 0.21 * S, 0.04 * S);
    const botFlange = makeMesh('pump_beam_flange_bot', flangeGeo, matDarkIron);
    botFlange.position.set(0, -0.09 * S, 0.04 * S);
    beamPivot.add(topFlange, botFlange);
    flangeGeo.dispose();

    const horsePts = [
        [0, -0.26 * S], [0.18 * S, -0.54 * S], [0.36 * S, -0.48 * S],
        [0.48 * S, -0.24 * S], [0.54 * S, 0.06 * S], [0.46 * S, 0.36 * S],
        [0.24 * S, 0.52 * S], [0, 0.34 * S]
    ];
    const horseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horsePts, 0.38 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const horsehead = markNamedPart(makeMesh('pump_horsehead', horseGeo, matFaction));
    horsehead.position.set(0, 0.04 * S, 1.06 * S);
    beamPivot.add(horsehead);
    horseGeo.dispose();

    const horseRimGeo = makeBeveledExtrude([[0.22 * S, -0.44 * S], [0.42 * S, -0.20 * S], [0.48 * S, 0.06 * S], [0.40 * S, 0.32 * S], [0.26 * S, 0.42 * S], [0.16 * S, 0.26 * S], [0.24 * S, 0.04 * S], [0.16 * S, -0.26 * S]], 0.44 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const horseRim = makeMesh('pump_horsehead_plate', horseRimGeo, matDarkIron);
    horseRim.position.set(0, 0.04 * S, 1.04 * S);
    beamPivot.add(horseRim);
    horseRimGeo.dispose();

    const eqBar = markNamedPart(makeMesh('pump_equalizer_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.16 * S, 0.20 * S, 0.025 * S, 1, 2.55)), matDarkIron));
    eqBar.position.set(0, -0.02 * S, L.crankZ - L.saddleZ);
    beamPivot.add(eqBar);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`pump_bridle_cable_${tag}`, [sx * 0.11 * S, 0.36 * S, 1.38 * S], [sx * 0.11 * S, -0.52 * S, 1.36 * S], 0.022 * S, matChrome, { parent: beamPivot, embed: 0.02 * S });
        buildTelescopingPiston(
            `pump_pitman_${tag}`,
            animGroup, [sx * 0.44 * S, L.crankY + 0.12 * S, L.crankZ],
            beamPivot, [sx * 0.44 * S, -0.06 * S, L.crankZ - L.saddleZ],
            [0.062 * S, 0.040 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { embed: 0.03 * S, maxStrokeRatio: 0.48 }
        );
    }

    // 5. Rear Gearbox Reducer, Motor & Twin Spinning Counterweight Crank Gears (gear_pivot)
    const gearbox = markNamedPart(makeMesh('pump_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.96 * S, 0.86 * S, 0.045 * S, 2, 2.5)), matDarkIron));
    gearbox.position.set(0, L.deckY + 0.50 * S, L.crankZ);
    animGroup.add(gearbox);

    const finGeo = makeRoundedBox(0.54 * S, 0.035 * S, 0.07 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pump_gearbox_fin_${f + 1}`, finGeo, matFaction);
        fin.position.set(0, L.deckY + 0.24 * S + f * 0.18 * S, L.crankZ - 0.45 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const motorBody = markNamedPart(makeMesh('pump_drive_motor', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.26 * S, 0.06 * S], [0.26 * S, 0.62 * S], [0.22 * S, 0.68 * S], [0, 0.68 * S]
    ], 14), matFaction));
    motorBody.rotation.x = Math.PI * 0.5;
    motorBody.position.set(0, L.deckY + 0.34 * S, L.crankZ - 0.88 * S);
    animGroup.add(motorBody);

    const exhaustPipe = makeMesh('pump_motor_exhaust', makeTaperedTube([
        [0.14 * S, L.deckY + 0.46 * S, L.crankZ - 0.68 * S],
        [0.18 * S, L.deckY + 1.15 * S, L.crankZ - 0.74 * S],
        [0.20 * S, L.deckY + 1.56 * S, L.crankZ - 0.84 * S]
    ], [0.052 * S, 0.048 * S, 0.058 * S], 12, 10), matDarkIron);
    animGroup.add(exhaustPipe);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'crank_drive', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crankAxleGeo = makeLatheProfile([[0, -0.58 * S], [0.095 * S, -0.58 * S], [0.095 * S, 0.58 * S], [0, 0.58 * S]], 12);
    crankAxleGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('pump_crank_axle', crankAxleGeo, matChrome));
    crankAxleGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCrank, L.rCrank * 0.84, 0.44), 0.11 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const weightGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.26 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wheel = markNamedPart(makeMesh(`pump_crank_gear_${tag}`, cogGeo, matCrank));
        wheel.position.set(sx * 0.44 * S, 0, 0);
        gearPivot.add(wheel);
        for (const sz of [-1, 1]) {
            const cw = makeMesh(`pump_counterweight_${tag}_${sz > 0 ? 'f' : 'b'}`, weightGeo, matDarkIron);
            cw.position.set(sx * 0.48 * S, 0, sz * 0.28 * S);
            gearPivot.add(cw);
        }
    }
    cogGeo.dispose();
    weightGeo.dispose();

    // 6. Asymmetric Control Kiosk & Status Beacon Mast (-X Side)
    const kiosk = markNamedPart(makeMesh('pump_control_kiosk', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.045 * S, 2, 2.5, 0.94)), matDarkIron));
    kiosk.position.set(L.kioskX, L.deckY + L.kioskH * 0.5 - 0.015 * S, L.kioskZ);
    animGroup.add(kiosk);

    const kioskCap = makeMesh('pump_kiosk_hood', makeRoundedBox(L.kioskW + 0.08 * S, 0.12 * S, L.kioskD + 0.14 * S, 0.03 * S, 2, 2.45), matFaction);
    kioskCap.position.set(L.kioskX, L.deckY + L.kioskH + 0.03 * S, L.kioskZ + 0.04 * S);
    animGroup.add(kioskCap);

    const kioskBezel = makeMesh('pump_kiosk_bezel', makeRecessedPanel(0.68 * S, 0.54 * S, 0.12 * S, 0.055 * S, 0.06 * S, 0.012 * S), matDarkIron);
    kioskBezel.position.set(L.kioskX, L.deckY + 0.92 * S, L.kioskZ + L.kioskD * 0.5 + 0.01 * S);
    animGroup.add(kioskBezel);

    const matTelemetry = makeCanvasDecal('mat_pump_telemetry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#101822', primaryColor: glowHex, accentColor: pal.faction });
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLOW 94%', w * 0.5, h * 0.34, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.14, h * 0.54, w * 0.72, h * 0.12);
        ctx2d.fillStyle = '#B8D4E8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PRESSURE OK', w * 0.5, h * 0.82, w * 0.80);
    }, { width: 512, height: 384, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('pump_kiosk_screen', kioskBezel, matTelemetry, [0.54 * S, 0.40 * S], { face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.0045 * S, parent: animGroup });

    const beaconMast = makeMesh('pump_beacon_mast', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.85 * S], [0.09 * S, 0.88 * S], [0.09 * S, 0.94 * S], [0, 0.94 * S]], 10), matDarkIron);
    beaconMast.position.set(L.kioskX - 0.24 * S, L.deckY + L.kioskH + 0.06 * S, L.kioskZ - 0.18 * S);
    const beaconDome = markNamedPart(makeMesh('pump_status_beacon', new THREE.SphereGeometry(0.11 * S, 12, 10), matGlow, false));
    beaconDome.position.set(L.kioskX - 0.24 * S, L.deckY + L.kioskH + 1.06 * S, L.kioskZ - 0.18 * S);
    animGroup.add(beaconMast, beaconDome);

    // 7. Optional +X Pressurized Crude Oil Storage Tank, Sight Glass & Transfer Pipe (hasStorageTank)
    const tankMeshes = [];
    if (L.hasStorageTank) {
        const tankBodyGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.06, 0], [L.rTank * 1.06, 0.12 * S], [L.rTank, 0.14 * S],
            [L.rTank, L.tankH - 0.26 * S], [L.rTank * 0.92, L.tankH - 0.08 * S],
            [L.rTank * 0.62, L.tankH], [0, L.tankH]
        ], 18);
        const tank = markNamedPart(makeMesh('pump_storage_tank', tankBodyGeo, matTank));
        tank.position.set(L.tankX, L.deckY - 0.015 * S, L.tankZ);
        animGroup.add(tank);
        tankMeshes.push(tank);
        tankBodyGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.018 * S, 0.028 * S, 8, 20);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const frac of [0.24, 0.54, 0.82]) {
            const band = makeMesh(`pump_tank_band_${Math.round(frac * 100)}`, bandGeo, matFaction);
            band.position.set(L.tankX, L.deckY + L.tankH * frac, L.tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const sightCore = makeMesh('pump_tank_sight_level', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 1.05 * S], [0, 1.05 * S]], 10), matGlow, false);
        sightCore.position.set(L.tankX, L.deckY + 0.42 * S, L.tankZ + L.rTank + 0.055 * S);
        const sightGlass = makeMesh('pump_tank_sight_glass', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 1.24 * S], [0, 1.24 * S]], 12), matGlass, false);
        sightGlass.position.set(L.tankX, L.deckY + 0.36 * S, L.tankZ + L.rTank + 0.055 * S);
        animGroup.add(sightCore, sightGlass);

        const transferPipe = markNamedPart(makeMesh('pump_transfer_pipe', makeTaperedTube([
            [0.14 * S, L.deckY + 0.62 * S, L.wellZ],
            [0.88 * S, L.deckY + 0.62 * S, L.wellZ],
            [L.tankX, L.deckY + 0.62 * S, L.tankZ + L.rTank + 0.24 * S],
            [L.tankX, L.deckY + 1.48 * S, L.tankZ + L.rTank - 0.04 * S]
        ], L.rPipe, 18, 10), matChrome));
        animGroup.add(transferPipe);

        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`pump_tank_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [L.tankX + L.rTank + 0.08 * S, L.deckY, L.tankZ + dz], [L.tankX + L.rTank + 0.08 * S, L.deckY + L.tankH - 0.22 * S, L.tankZ + dz], 0.022 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 0; r < 5; r++) {
            const ry = L.deckY + 0.28 * S + r * 0.34 * S;
            makeStrutBetween(`pump_tank_ladder_rung_${r + 1}`, [L.tankX + L.rTank + 0.08 * S, ry, L.tankZ - 0.14 * S], [L.tankX + L.rTank + 0.08 * S, ry, L.tankZ + 0.14 * S], 0.016 * S, matFaction, { parent: animGroup, embed: 0.015 * S });
        }
    } else {
        const stubPipe = markNamedPart(makeMesh('pump_manifold_stub', makeTaperedTube([
            [0.14 * S, L.deckY + 0.62 * S, L.wellZ],
            [1.15 * S, L.deckY + 0.62 * S, L.wellZ],
            [1.82 * S, L.deckY + 0.62 * S, 0.08 * S]
        ], L.rPipe, 14, 10), matChrome));
        animGroup.add(stubPipe);
    }

    // 8. Optional Perimeter Safety Hazard Cage / Railings (hasHazardCage)
    if (L.hasHazardCage) {
        const railY = L.deckY + 0.68 * S;
        const rearZ = -L.curbD * 0.44;
        const railPosts = [[-0.95 * S, rearZ], [0, rearZ], [0.95 * S, rearZ]];
        for (const [idx, [px, pz]] of railPosts.entries()) {
            makeStrutBetween(`pump_cage_post_${idx + 1}`, [px, L.deckY, pz], [px, railY, pz], 0.032 * S, matFaction, { parent: animGroup, embed: 0.03 * S });
        }
        makeStrutBetween('pump_cage_rail_top', [-0.95 * S, railY, rearZ], [0.95 * S, railY, rearZ], 0.028 * S, matFaction, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('pump_cage_rail_mid', [-0.95 * S, L.deckY + 0.36 * S, rearZ], [0.95 * S, L.deckY + 0.36 * S, rearZ], 0.022 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });

        const beaconGuardGeo = new THREE.TorusGeometry(0.15 * S, 0.016 * S, 6, 14);
        beaconGuardGeo.rotateX(Math.PI * 0.5);
        const beaconGuard = makeMesh('pump_beacon_cage', beaconGuardGeo, matDarkIron);
        beaconGuard.position.set(L.kioskX - 0.24 * S, L.deckY + L.kioskH + 1.06 * S, L.kioskZ - 0.18 * S);
        animGroup.add(beaconGuard);
        beaconGuardGeo.dispose();
    }

    // 9. Flanged Side Pipe Ports
    const portGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.05 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]], 14);
    for (const sgn of [-1, 1]) {
        const p = makeMesh(`pump_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matDarkIron);
        p.rotation.z = -sgn * Math.PI * 0.5;
        p.position.set(sgn * (L.curbW * 0.48), L.deckY + 0.26 * S, 0.08 * S);
        animGroup.add(p);
    }
    portGeo.dispose();

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.kioskX, L.deckY + L.kioskH + 0.10 * S, L.kioskZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.curbW * 0.48 + 0.22 * S), L.deckY + 0.26 * S, 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.curbW * 0.48 + 0.22 * S, L.deckY + 0.26 * S, 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, curbSlab], { name: 'col_pump_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([saddleHousing, gearbox, kiosk], { name: 'col_pump_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (tankMeshes.length > 0) {
        addAutoCollider(tankMeshes, { name: 'col_pump_tank', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}