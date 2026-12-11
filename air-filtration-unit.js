// Asset: air_filtration_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'air_filtration_unit',
    name: 'Industrial Air Filtration Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'air_filtration'],
    sceneTags: ['air_filtration', 'hvac', 'hepa', 'scrubber', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'cleanroom_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        hasUpperScrubber: { type: 'boolean', group: 'structure', default: true },
        hasSideConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Teal HEPA', values: { colorway: 'industrial_teal', accentColor: '', bladeCount: 7, hasUpperScrubber: true, hasSideConduit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cleanroom Core', values: { colorway: 'cleanroom_white', accentColor: '', bladeCount: 5, hasUpperScrubber: false, hasSideConduit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Scrubber', values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 9, hasUpperScrubber: true, hasSideConduit: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Ionizer', values: { colorway: 'industrial_teal', accentColor: '#00E5FF', bladeCount: 8, hasUpperScrubber: true, hasSideConduit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cleanroom Twin Cyclone', values: { colorway: 'cleanroom_white', accentColor: '#3FB950', bladeCount: 6, hasUpperScrubber: true, hasSideConduit: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['industrial_exhaust_duct', 'hepa_filter_cartridge_rack', 'factory_control_console', 'coolant_circulation_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'cleanroom_white', 'hazard_amber'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 5, 9, 7);
    const hasUpperScrubber = options.hasUpperScrubber !== undefined ? Boolean(options.hasUpperScrubber) : true;
    const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasUpperScrubber, hasSideConduit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { body: '#2F6F75', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', filter: '#DCE4EC', base: '#252932', glow: '#00E5FF' },
        cleanroom_white: { body: '#E6ECF2', frame: '#4A5260', metal: '#C4D0DC', brass: '#3B8C5A', filter: '#FFF6E5', base: '#2E333B', glow: '#3FB950' },
        hazard_amber: { body: '#D48C28', frame: '#323842', metal: '#B8C4D0', brass: '#D4A24C', filter: '#E2C285', base: '#20242C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.02 * S,
        bodyW: 1.12 * S,
        bodyH: 1.18 * S,
        bodyD: 0.78 * S,
        bodyCenterY: 0.16 * S + 0.59 * S - 0.015 * S,
        bodyTopY: 0.16 * S + 1.18 * S - 0.015 * S,
        fanY: 0.16 * S + 0.54 * S,
        fanZ: 0.39 * S + 0.08 * S,
        rFan: 0.32 * S,
        rShroudIn: 0.345 * S,
        rShroudOut: 0.405 * S,
        rHub: 0.095 * S,
        rFlange: 0.155 * S,
        flangeY: 0.16 * S + 0.60 * S,
        rGauge: 0.095 * S,
        rDrum: 0.21 * S,
        drumH: 0.50 * S,
        rValve: 0.145 * S,
        rTube: 0.072 * S,
        bladeCount,
        hasUpperScrubber,
        hasSideConduit
    });

    const matBase = makeMat('mat_afu_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matHousing = makeMat('mat_afu_housing', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.55,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_afu_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matImpeller = makeMat('mat_afu_impeller', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_afu_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matFilter = makeMat('mat_afu_filter', 'cloth_accent', {
        color: pal.filter, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_afu_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_afu_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_afu_housing) matByName.mat_afu_housing.color.set(p.body);
        if (matByName.mat_afu_frame) matByName.mat_afu_frame.color.set(p.frame);
        if (matByName.mat_afu_impeller) matByName.mat_afu_impeller.color.set(p.metal);
        if (matByName.mat_afu_valve) matByName.mat_afu_valve.color.set(p.brass);
        if (matByName.mat_afu_filter) matByName.mat_afu_filter.color.set(p.filter);
        if (matByName.mat_afu_base) matByName.mat_afu_base.color.set(p.base);
        if (matByName.mat_afu_glow) {
            matByName.mat_afu_glow.color.set(g);
            setDayEmissive(matByName.mat_afu_glow, g, 0.35);
            setNightEmissive(matByName.mat_afu_glow, g, 1.55);
        }
    });

    // 1. Isolation Plinth & Anti-Vibration Mounts
    const baseSlab = markNamedPart(makeMesh('afu_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const dripBezel = makeMesh('afu_sump_bezel', makeRoundedBox(L.bodyW + 0.09 * S, 0.045 * S, L.bodyD + 0.09 * S, 0.014 * S, 2, L.smooth), matFrame);
    dripBezel.position.set(0, L.baseH + 0.012 * S, 0);
    animGroup.add(dripBezel);

    const footGeo = makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`afu_isolator_pad_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.43), L.baseH * 0.35, sz * (L.baseD * 0.40));
            animGroup.add(foot);

            const bolt = makeMesh(`afu_anchor_bolt_${tag}`, boltGeo, matValve);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.004 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Main Filtration Cabinet & Structural Corner Bumpers
    const mainHousing = markNamedPart(makeMesh('afu_main_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 2, L.smooth)), matHousing));
    mainHousing.position.set(0, L.bodyCenterY, 0);
    animGroup.add(mainHousing);

    const topCap = markNamedPart(makeMesh('afu_cabinet_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.03 * S, 0.065 * S, L.bodyD + 0.03 * S, 0.022 * S, 2, L.smooth)), matFrame));
    topCap.position.set(0, L.bodyTopY + 0.02 * S, 0);
    animGroup.add(topCap);

    const bumperGeo = makeRoundedBox(0.065 * S, L.bodyH - 0.08 * S, 0.065 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`afu_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
            bumper.position.set(sx * (L.bodyW * 0.5 - 0.015 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.015 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    // 3. Front Intake Cowling Shroud & Concentric Rotary Impeller
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, 0],
        [L.rShroudOut, 0],
        [L.rShroudOut, 0.14 * S],
        [L.rShroudOut - 0.018 * S, 0.18 * S],
        [L.rShroudIn + 0.012 * S, 0.18 * S],
        [L.rShroudIn, 0.15 * S],
        [L.rShroudIn, 0]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('afu_intake_shroud', bakeConvexEdgeHighlight(shroudGeo), matFrame));
    intakeShroud.position.set(0, L.fanY, L.bodyD * 0.5 - 0.03 * S);
    animGroup.add(intakeShroud);

    const plenumBackGeo = makeLatheProfile([
        [0, 0], [L.rShroudIn + 0.015 * S, 0], [L.rShroudIn + 0.015 * S, 0.035 * S], [0, 0.035 * S]
    ], 20);
    plenumBackGeo.rotateX(Math.PI * 0.5);
    const plenumBack = makeMesh('afu_intake_plenum_back', plenumBackGeo, matBase);
    plenumBack.position.set(0, L.fanY, L.bodyD * 0.5 - 0.01 * S);
    animGroup.add(plenumBack);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub, -0.055 * S],
        [L.rHub, 0.025 * S],
        [L.rHub * 0.62, 0.068 * S],
        [0, 0.078 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('afu_impeller_hub', bakeConvexEdgeHighlight(hubGeo), matImpeller)));

    const bladePts = [
        [-0.036 * S, 0.06 * S],
        [0.044 * S, 0.06 * S],
        [0.058 * S, L.rFan],
        [-0.024 * S, L.rFan]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S }));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`afu_blade_holder_${i + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`afu_impeller_blade_${i + 1}`, bladeGeo, matImpeller);
        blade.rotation.y = 0.44;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Static Safety Wire Guard in Front of Impeller
    const guardZ = L.bodyD * 0.5 + 0.145 * S;
    const guardOuterGeo = new THREE.TorusGeometry(L.rShroudIn * 0.78, 0.011 * S, 8, 22);
    const guardInnerGeo = new THREE.TorusGeometry(L.rShroudIn * 0.42, 0.009 * S, 8, 18);
    const guardOuter = makeMesh('afu_guard_ring_outer', guardOuterGeo, matFrame);
    guardOuter.position.set(0, L.fanY, guardZ);
    const guardInner = makeMesh('afu_guard_ring_inner', guardInnerGeo, matFrame);
    guardInner.position.set(0, L.fanY, guardZ + 0.008 * S);
    animGroup.add(guardOuter, guardInner);

    const strutGeo = makeRoundedBox(0.018 * S, L.rShroudIn * 2.02, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let g = 0; g < 2; g++) {
        const strut = makeMesh(`afu_guard_crossbar_${g + 1}`, strutGeo, matFrame);
        strut.position.set(0, L.fanY, guardZ);
        strut.rotation.z = g * Math.PI * 0.5 + Math.PI * 0.25;
        animGroup.add(strut);
    }
    strutGeo.dispose();

    // 4. Front Gauges, Digital AQI Screen & Status Beacon
    const gaugeX = -0.36 * S;
    const gaugeY = L.bodyTopY - 0.16 * S;
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [L.rGauge, 0.068 * S], [0, 0.068 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('afu_pressure_gauge_housing', gaugeHousingGeo, matValve));
    gaugeHousing.position.set(gaugeX, gaugeY, L.bodyD * 0.5 - 0.015 * S);
    animGroup.add(gaugeHousing);

    const matGaugeDecal = makeCanvasDecal('mat_afu_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.68, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('afu_pressure_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const aqiBezel = markNamedPart(makeMesh('afu_aqi_display_bezel', makeRoundedBox(0.30 * S, 0.16 * S, 0.05 * S, 0.012 * S, 1, 2.5), matFrame));
    aqiBezel.position.set(0.32 * S, L.bodyTopY - 0.15 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(aqiBezel);

    const matAqiScreen = makeCanvasDecal('mat_afu_aqi_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HEPA-H14  AQI', 20, 42, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('012 OK', 20, 102, w - 40);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('afu_aqi_screen_decal', aqiBezel, matAqiScreen, [0.25 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh('afu_beacon_pedestal', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]], 12), matFrame);
    beaconBase.position.set(-0.42 * S, L.bodyTopY + 0.045 * S, 0.22 * S);
    const beaconDome = markNamedPart(makeMesh('afu_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlow, false));
    beaconDome.position.set(-0.42 * S, L.bodyTopY + 0.115 * S, 0.22 * S);
    animGroup.add(beaconBase, beaconDome);

    // 5. Left Recessed HEPA Cartridge Bay (-X) & Flanged Pipe Ports
    const hepaBayGeo = makeRecessedPanel(0.075 * S, 0.56 * S, 0.44 * S, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '-x' });
    const hepaBay = markNamedPart(makeMesh('afu_hepa_service_bay', hepaBayGeo, matFrame));
    hepaBay.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyCenterY - 0.14 * S, -0.04 * S);
    animGroup.add(hepaBay);

    const pleatGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.34 * S, 0.008 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const pleat = makeMesh(`afu_hepa_pleat_${p + 1}`, pleatGeo, matFilter);
        pleat.position.set(-L.bodyW * 0.5 - 0.025 * S, L.bodyCenterY - 0.32 * S + p * 0.115 * S, -0.04 * S);
        animGroup.add(pleat);
    }
    pleatGeo.dispose();

    const latchGeo = makeRoundedBox(0.032 * S, 0.065 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const latch = makeMesh(`afu_hepa_latch_${sz > 0 ? 'f' : 'b'}`, latchGeo, matValve);
        latch.position.set(-L.bodyW * 0.5 - 0.058 * S, L.bodyCenterY - 0.14 * S, -0.04 * S + sz * 0.20 * S);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    // Standard Pipe Flanges (Left -X and Right +X)
    const flangeGeo = makeLatheProfile([
        [L.rFlange * 0.62, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.045 * S],
        [L.rFlange * 0.78, 0.045 * S],
        [L.rFlange * 0.78, 0.17 * S],
        [L.rFlange * 0.62, 0.17 * S],
        [L.rFlange * 0.62, 0]
    ], 16);
    const fBoltGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const port = markNamedPart(makeMesh(`afu_pipe_flange_${sideTag}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bodyW * 0.5 - 0.02 * S), L.flangeY + 0.26 * S, -0.10 * S);
        animGroup.add(port);

        for (let b = 0; b < 4; b++) {
            const bAng = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fb = makeMesh(`afu_flange_bolt_${sideTag}_${b + 1}`, fBoltGeo, matValve);
            fb.position.set(
                sgn * (L.bodyW * 0.5 + 0.015 * S),
                L.flangeY + 0.26 * S + Math.sin(bAng) * (L.rFlange * 0.86),
                -0.10 * S + Math.cos(bAng) * (L.rFlange * 0.86)
            );
            animGroup.add(fb);
        }
    }
    flangeGeo.dispose();
    fBoltGeo.dispose();

    // 6. Back-3/4 Polish: Exhaust Louver Bay, Junction Box & Stencil (-Z)
    const rearBayGeo = makeRecessedPanel(0.76 * S, 0.58 * S, 0.075 * S, 0.048 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('afu_rear_exhaust_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, L.bodyCenterY + 0.08 * S, -L.bodyD * 0.5 - 0.024 * S);
    animGroup.add(rearBay);

    const vaneGeo = makeRoundedBox(0.64 * S, 0.032 * S, 0.045 * S, 0.007 * S, 1, 2.5);
    for (let v = 0; v < 5; v++) {
        const vane = makeMesh(`afu_exhaust_vane_${v + 1}`, vaneGeo, matImpeller);
        vane.position.set(0, L.bodyCenterY - 0.12 * S + v * 0.10 * S, -L.bodyD * 0.5 - 0.032 * S);
        vane.rotation.x = 0.32;
        animGroup.add(vane);
    }
    vaneGeo.dispose();

    const jBox = markNamedPart(makeMesh('afu_rear_junction_box', makeRoundedBox(0.28 * S, 0.22 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame));
    jBox.position.set(-0.28 * S, L.baseH + 0.20 * S, -L.bodyD * 0.5 - 0.045 * S);
    animGroup.add(jBox);

    const rearCableGeo = makeTaperedTube([
        [-0.28 * S, L.baseH + 0.11 * S, -L.bodyD * 0.5 - 0.06 * S],
        [-0.28 * S, L.baseH + 0.02 * S, -L.bodyD * 0.5 - 0.07 * S],
        [-0.14 * S, L.baseH + 0.02 * S, -L.bodyD * 0.5 - 0.04 * S],
        [-0.08 * S, L.baseH + 0.05 * S, -L.bodyD * 0.5 + 0.02 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('afu_power_conduit', rearCableGeo, matBase));

    const matRearStencil = makeCanvasDecal('mat_afu_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('EXHAUST CLEAR', 22, 66, w - 44);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('480V · CLASS H14', 22, 98, w - 44);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('afu_rear_warning_plate', mainHousing, matRearStencil, [0.36 * S, 0.18 * S], {
        face: '-z', offsetUV: [0.24 * S, -0.36 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Structure Knob 1: Upper Twin Cyclone Scrubber Drums + Rotary Purge Valve
    if (L.hasUpperScrubber) {
        const drumGeo = makeLatheProfile([
            [0, 0],
            [L.rDrum * 1.06, 0],
            [L.rDrum * 1.06, 0.04 * S],
            [L.rDrum, 0.06 * S],
            [L.rDrum, L.drumH - 0.08 * S],
            [L.rDrum * 0.78, L.drumH],
            [0, L.drumH]
        ], 18);
        for (const sx of [-1, 1]) {
            const drum = markNamedPart(makeMesh(`afu_cyclone_drum_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(drumGeo), matHousing));
            drum.position.set(sx * 0.28 * S, L.bodyTopY + 0.035 * S, -0.06 * S);
            animGroup.add(drum);

            const band = makeMesh(`afu_drum_collar_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
                [L.rDrum * 0.96, 0], [L.rDrum * 1.08, 0], [L.rDrum * 1.08, 0.045 * S], [L.rDrum * 0.96, 0.045 * S], [L.rDrum * 0.96, 0]
            ], 18), matFrame);
            band.position.set(sx * 0.28 * S, L.bodyTopY + 0.26 * S, -0.06 * S);
            animGroup.add(band);
        }
        drumGeo.dispose();

        const crossoverGeo = makeTaperedTube([
            [-0.28 * S, L.bodyTopY + L.drumH + 0.01 * S, -0.06 * S],
            [-0.28 * S, L.bodyTopY + L.drumH + 0.15 * S, -0.06 * S],
            [0, L.bodyTopY + L.drumH + 0.19 * S, -0.06 * S],
            [0.28 * S, L.bodyTopY + L.drumH + 0.15 * S, -0.06 * S],
            [0.28 * S, L.bodyTopY + L.drumH + 0.01 * S, -0.06 * S]
        ], 0.068 * S, 16, 12);
        animGroup.add(markNamedPart(makeMesh('afu_scrubber_manifold', bakeConvexEdgeHighlight(crossoverGeo), matFrame)));

        const valveStem = makeMesh('afu_purge_valve_stem', makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.045 * S, 0.14 * S], [0, 0.14 * S]
        ], 10), matFrame);
        valveStem.position.set(0, L.bodyTopY + 0.03 * S, 0.16 * S);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.bodyTopY + 0.18 * S, 0.16 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('afu_purge_valve_rim', vRimGeo, matValve)));
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.02 * S, 0.02 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('afu_purge_valve_spoke_1', vSpokeGeo, matValve);
        const sp2 = makeMesh('afu_purge_valve_spoke_2', vSpokeGeo, matValve);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
    }

    // 8. Structure Knob 2: Asymmetric Right-Side Ionizer Sight Tube & Bypass Conduits (+X)
    if (L.hasSideConduit) {
        const tubeX = L.bodyW * 0.5 + 0.125 * S;
        const tubeBotY = L.baseH + 0.16 * S;
        const tubeH = 0.54 * S;

        const capGeo = makeLatheProfile([
            [0, 0], [L.rTube * 1.28, 0], [L.rTube * 1.28, 0.055 * S], [L.rTube * 1.10, 0.07 * S], [0, 0.07 * S]
        ], 14);
        const capBot = makeMesh('afu_ionizer_cap_bot', capGeo, matValve);
        capBot.position.set(tubeX, tubeBotY, 0.14 * S);
        const capTop = makeMesh('afu_ionizer_cap_top', capGeo, matValve);
        capTop.rotation.z = Math.PI;
        capTop.position.set(tubeX, tubeBotY + tubeH, 0.14 * S);
        animGroup.add(capBot, capTop);
        capGeo.dispose();

        const glassTubeGeo = makeLatheProfile([
            [0, 0], [L.rTube, 0], [L.rTube, tubeH - 0.10 * S], [0, tubeH - 0.10 * S]
        ], 16);
        const glassTube = markNamedPart(makeMesh('afu_ionizer_sight_glass', glassTubeGeo, matGlass, false));
        glassTube.position.set(tubeX, tubeBotY + 0.05 * S, 0.14 * S);
        animGroup.add(glassTube);

        const ionCoreGeo = makeLatheProfile([
            [0, 0], [L.rTube * 0.36, 0], [L.rTube * 0.36, tubeH - 0.12 * S], [0, tubeH - 0.12 * S]
        ], 12);
        const ionCore = markNamedPart(makeMesh('afu_ionizer_core_rod', ionCoreGeo, matGlow, false));
        ionCore.position.set(tubeX, tubeBotY + 0.06 * S, 0.14 * S);
        animGroup.add(ionCore);

        const topBypass = makeTaperedTube([
            [tubeX, tubeBotY + tubeH - 0.02 * S, 0.14 * S],
            [tubeX, tubeBotY + tubeH + 0.04 * S, 0.14 * S],
            [L.bodyW * 0.5 - 0.03 * S, tubeBotY + tubeH + 0.04 * S, 0.14 * S]
        ], 0.032 * S, 10, 8);
        const botBypass = makeTaperedTube([
            [tubeX, tubeBotY + 0.02 * S, 0.14 * S],
            [tubeX, tubeBotY - 0.04 * S, 0.14 * S],
            [L.bodyW * 0.5 - 0.03 * S, tubeBotY - 0.04 * S, 0.14 * S]
        ], 0.032 * S, 10, 8);
        animGroup.add(makeMesh('afu_bypass_pipe_top', topBypass, matFrame));
        animGroup.add(makeMesh('afu_bypass_pipe_bot', botBypass, matFrame));
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.bodyW * 0.5 - 0.15 * S, L.flangeY + 0.26 * S, -0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.15 * S, L.flangeY + 0.26 * S, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, mainHousing, topCap], { name: 'col_afu_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(intakeShroud, { name: 'col_afu_shroud', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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