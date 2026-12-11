// Asset: fuel_storage_skid_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Horizontal pressurized diesel/fuel storage tank on heavy steel skid with pump manifold, rotary valve & hose reel.

export const meta = {
    id: 'fuel_storage_skid_tank',
    name: 'Fuel Storage Skid Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'fuel_storage'],
    sceneTags: ['fuel', 'tank', 'skid', 'industrial', 'factory', 'machinery', 'diesel', 'pump'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'military_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasHoseReel: { type: 'boolean', group: 'structure', default: true },
        hasBundGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Skid', values: { colorway: 'hazard_yellow', accentColor: '', tankLength: 1.0, hasHoseReel: true, hasBundGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Tank', values: { colorway: 'factory_steel', accentColor: '', tankLength: 0.85, hasHoseReel: false, hasBundGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Field Depot', values: { colorway: 'military_olive', accentColor: '', tankLength: 1.25, hasHoseReel: true, hasBundGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Station', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', tankLength: 1.05, hasHoseReel: true, hasBundGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Dispenser', values: { colorway: 'factory_steel', accentColor: '#00E5FF', tankLength: 1.1, hasHoseReel: true, hasBundGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['diesel_generator_skid', 'industrial_transfer_pump', 'steel_pipe_manifold', 'hazmat_drum_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'military_olive'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 0.85, 1.25, 1.0);
    const hasHoseReel = options.hasHoseReel !== undefined ? Boolean(options.hasHoseReel) : true;
    const hasBundGuard = options.hasBundGuard !== undefined ? Boolean(options.hasBundGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, hasHoseReel, hasBundGuard, nightMode, scale: S });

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
        hazard_yellow: { tank: '#E2A726', skid: '#2C323B', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C', band: '#3A414A', fuel: '#E07A1F' },
        factory_steel: { tank: '#5E6E7E', skid: '#262B34', brass: '#D4A24C', steel: '#C8D3DF', glow: '#00E5FF', band: '#363E4A', fuel: '#D9822B' },
        military_olive: { tank: '#5A6949', skid: '#2B2E28', brass: '#C49A45', steel: '#A6B0BA', glow: '#3FB950', band: '#3A3E36', fuel: '#D47B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTank = 0.45 * S;
    const bodySpan = 1.46 * S * tankLength;
    const domeDepth = 0.19 * S;
    const skidH = 0.14 * S;
    const skidW = bodySpan + 0.50 * S;
    const skidD = 1.18 * S;
    const tankCenterY = skidH + 0.15 * S + rTank;
    const tankTopY = tankCenterY + rTank;
    const L = strictLayout({
        S,
        tankLength,
        hasHoseReel,
        hasBundGuard,
        rTank,
        bodySpan,
        halfBody: bodySpan * 0.5,
        domeDepth,
        skidH,
        skidW,
        halfSkidW: skidW * 0.5,
        skidD,
        halfSkidD: skidD * 0.5,
        tankCenterY,
        tankTopY,
        tankCenterZ: -0.08 * S,
        saddleX: bodySpan * 0.34,
        pumpX: bodySpan * 0.24,
        pumpY: skidH + 0.27 * S,
        pumpZ: 0.43 * S,
        pumpW: 0.42 * S,
        pumpH: 0.50 * S,
        pumpD: 0.26 * S,
        reelX: -bodySpan * 0.26,
        reelY: skidH + 0.31 * S,
        reelZ: 0.45 * S,
        rReel: 0.20 * S,
        rGear: 0.13 * S,
        portY: skidH + 0.20 * S
    });

    const matTank = makeMat('mat_tank_body', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.30,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSkid = makeMat('mat_skid_frame', 'secondary_trim', {
        color: pal.skid, roughness: 0.62, metalness: 0.36, hdrMetalness: 0.68,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBand = makeMat('mat_tank_band', 'secondary_trim', {
        color: pal.band, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matValveBrass = makeMat('mat_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matPumpGear = makeMat('mat_pump_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_hose_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFuel = makeMat('mat_sight_fuel', 'emissive_core', {
        color: pal.fuel, roughness: 0.14, metalness: 0.06,
        emissive: pal.fuel, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: pal.fuel, dayEmissiveIntensity: 0.18, nightEmissive: pal.fuel, nightEmissiveIntensity: 0.85
    });
    const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_status_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.tank);
        if (matByName.mat_skid_frame) matByName.mat_skid_frame.color.set(p.skid);
        if (matByName.mat_tank_band) matByName.mat_tank_band.color.set(p.band);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
        if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
        if (matByName.mat_pump_gear) matByName.mat_pump_gear.color.set(p.brass);
        if (matByName.mat_status_beacon) {
            matByName.mat_status_beacon.color.set(g);
            setDayEmissive(matByName.mat_status_beacon, g, 0.30);
            setNightEmissive(matByName.mat_status_beacon, g, 1.55);
        }
    });

    // ---- 1. Heavy Steel Skid Base, Cross-Bearers & Forklift Pockets ----
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, 0.14 * S, 0.018 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const runner = markNamedPart(makeMesh(`skid_runner_${sz > 0 ? 'f' : 'b'}`, runnerGeo, matSkid));
        runner.position.set(0, L.skidH * 0.5, sz * (L.halfSkidD - 0.09 * S));
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const deckPlate = markNamedPart(makeMesh('skid_deck_plate', makeRoundedBox(L.skidW - 0.08 * S, 0.045 * S, L.skidD - 0.10 * S, 0.012 * S, 1, 2.5), matSkid));
    deckPlate.position.set(0, L.skidH - 0.015 * S, 0);
    animGroup.add(deckPlate);

    const crossGeo = makeRoundedBox(0.11 * S, L.skidH - 0.016 * S, L.skidD - 0.16 * S, 0.014 * S, 1, 2.5);
    for (const [idx, cx] of [-L.halfSkidW + 0.10 * S, -L.saddleX, 0, L.saddleX, L.halfSkidW - 0.10 * S].entries()) {
        const beam = makeMesh(`skid_cross_beam_${idx + 1}`, crossGeo, matBand);
        beam.position.set(cx, L.skidH * 0.5 - 0.004 * S, 0);
        animGroup.add(beam);
    }
    crossGeo.dispose();

    const pocketGeo = makeRecessedPanel(0.24 * S, 0.10 * S, 0.16 * S, 0.028 * S, 0.09 * S, 0.010 * S, { upAxis: '+z' });
    for (const sx of [-1, 1]) {
        const pocket = makeMesh(`skid_fork_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matBand);
        pocket.position.set(sx * 0.36 * S, L.skidH * 0.5, L.halfSkidD - 0.085 * S);
        animGroup.add(pocket);
    }
    pocketGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.05 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`skid_lifting_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(sx * (L.halfSkidW - 0.05 * S), L.skidH + 0.03 * S, sz * (L.halfSkidD - 0.09 * S));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // ---- 2. Primary Horizontal Fuel Tank Drum & Curved Saddle Cradles ----
    const tankProfile = [];
    const domeSteps = 7;
    tankProfile.push([0, -L.halfBody - L.domeDepth]);
    for (let i = 1; i <= domeSteps; i++) {
        const a = (i / domeSteps) * (Math.PI * 0.5);
        tankProfile.push([Math.sin(a) * L.rTank, -L.halfBody - Math.cos(a) * L.domeDepth]);
    }
    tankProfile.push([L.rTank, L.halfBody]);
    for (let i = 1; i <= domeSteps; i++) {
        const a = (i / domeSteps) * (Math.PI * 0.5);
        tankProfile.push([Math.cos(a) * L.rTank, L.halfBody + Math.sin(a) * L.domeDepth]);
    }
    tankProfile.push([0, L.halfBody + L.domeDepth]);

    const tankGeo = makeLatheProfile(tankProfile, lodSeg(26, 16), null, 45);
    tankGeo.rotateZ(-Math.PI * 0.5);
    const tankDrum = markNamedPart(makeMesh('tank_main_drum', tankGeo, matTank));
    tankDrum.position.set(0, L.tankCenterY, L.tankCenterZ);
    animGroup.add(tankDrum);
    tankGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rTank - 0.008 * S, -0.026 * S],
        [L.rTank + 0.018 * S, -0.022 * S],
        [L.rTank + 0.018 * S, 0.022 * S],
        [L.rTank - 0.008 * S, 0.026 * S]
    ], lodSeg(24, 16));
    bandGeo.rotateZ(-Math.PI * 0.5);
    for (const [idx, bx] of [-L.halfBody + 0.06 * S, 0, L.halfBody - 0.06 * S].entries()) {
        const band = makeMesh(`tank_weld_band_${idx + 1}`, bandGeo, matBand);
        band.position.set(bx, L.tankCenterY, L.tankCenterZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const saddlePts = [
        [-L.rTank * 0.96, 0],
        [L.rTank * 0.96, 0],
        [L.rTank * 0.96, 0.34 * S],
        [L.rTank * 0.80, 0.34 * S],
        [L.rTank * 0.52, 0.16 * S],
        [0, 0.11 * S],
        [-L.rTank * 0.52, 0.16 * S],
        [-L.rTank * 0.80, 0.34 * S],
        [-L.rTank * 0.96, 0.34 * S]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.11 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const saddle = markNamedPart(makeMesh(`tank_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matSkid));
        saddle.position.set(sx * L.saddleX, L.skidH - 0.01 * S, L.tankCenterZ);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    // ---- 3. Top Manway Hatch, Breather Vent & Rotary Shutoff Valve (`rotor_pivot`) ----
    const manwayCollar = markNamedPart(makeMesh('tank_manway_collar', makeLatheProfile([
        [0, -0.05 * S], [0.20 * S, -0.05 * S], [0.20 * S, 0.08 * S],
        [0.24 * S, 0.08 * S], [0.24 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(18, 12)), matBand));
    manwayCollar.position.set(-0.26 * S, L.tankTopY - 0.02 * S, L.tankCenterZ);
    animGroup.add(manwayCollar);

    const manwayLid = makeMesh('tank_manway_lid', makeLatheProfile([
        [0, 0], [0.23 * S, 0], [0.23 * S, 0.032 * S], [0.16 * S, 0.062 * S], [0, 0.068 * S]
    ], lodSeg(18, 12)), matSteel);
    manwayLid.position.set(-0.26 * S, L.tankTopY + 0.095 * S, L.tankCenterZ);
    animGroup.add(manwayLid);

    const mBoltGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`manway_bolt_${b + 1}`, mBoltGeo, matValveBrass);
        bolt.position.set(-0.26 * S + Math.cos(ang) * 0.195 * S, L.tankTopY + 0.132 * S, L.tankCenterZ + Math.sin(ang) * 0.195 * S);
        animGroup.add(bolt);
    }
    mBoltGeo.dispose();

    const ventNeck = makeMesh('tank_vent_stack', makeLatheProfile([
        [0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.24 * S],
        [0.095 * S, 0.25 * S], [0.095 * S, 0.29 * S], [0.04 * S, 0.31 * S], [0, 0.31 * S]
    ], 12), matSteel);
    ventNeck.position.set(0.46 * S, L.tankTopY - 0.02 * S, L.tankCenterZ);
    animGroup.add(ventNeck);

    const valveStem = makeMesh('tank_valve_stem', makeLatheProfile([
        [0, -0.04 * S], [0.08 * S, -0.04 * S], [0.08 * S, 0.06 * S],
        [0.045 * S, 0.07 * S], [0.045 * S, 0.21 * S], [0, 0.21 * S]
    ], 12), matBand);
    valveStem.position.set(0.14 * S, L.tankTopY - 0.02 * S, L.tankCenterZ);
    animGroup.add(valveStem);

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.14 * S, L.tankTopY + 0.19 * S, L.tankCenterZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(0.15 * S, 0.022 * S, 8, 16);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', valveRimGeo, matValveBrass)));
    valveRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const vSpoke1 = makeMesh('tank_valve_spoke_1', vSpokeGeo, matSteel);
    const vSpoke2 = makeMesh('tank_valve_spoke_2', vSpokeGeo, matSteel);
    vSpoke2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    vSpokeGeo.dispose();

    // ---- 4. Front Transfer Pump Cabinet, Rotary Drive Gear (`gear_pivot`), Gauge & Sight Glass ----
    const pumpCabinet = markNamedPart(makeMesh('pump_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.026 * S, 2, 2.5)), matBand));
    pumpCabinet.position.set(L.pumpX, L.pumpY, L.pumpZ);
    animGroup.add(pumpCabinet);

    const meterBezel = makeMesh('pump_meter_bezel', makeRecessedPanel(0.24 * S, 0.14 * S, 0.05 * S, 0.022 * S, 0.025 * S, 0.008 * S, { upAxis: '+z' }), matSkid);
    meterBezel.position.set(L.pumpX, L.pumpY + 0.12 * S, L.pumpZ + L.pumpD * 0.5 + 0.018 * S);
    animGroup.add(meterBezel);

    const matMeterLcd = makeCanvasDecal('mat_pump_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('0482.5 L', w * 0.5, h * 0.56, w - 32);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('FLOW RATE OK', w * 0.5, h * 0.84, w - 32);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('pump_lcd_screen', meterBezel, matMeterLcd, [0.19 * S, 0.095 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeCupGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.088 * S, 0.052 * S], [0, 0.052 * S]], 16);
    gaugeCupGeo.rotateX(Math.PI * 0.5);
    const gaugeCup = makeMesh('pump_pressure_gauge_cup', gaugeCupGeo, matSteel);
    gaugeCup.position.set(L.pumpX - 0.11 * S, L.pumpY - 0.10 * S, L.pumpZ + L.pumpD * 0.5 - 0.01 * S);
    animGroup.add(gaugeCup);
    gaugeCupGeo.dispose();

    const matPressureDial = makeCanvasDecal('mat_pressure_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#242A34';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93838';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.35, -0.5, 0.5); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.18); ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.78, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('pump_pressure_dial', gaugeCup, matPressureDial, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX + 0.10 * S, L.pumpY - 0.10 * S, L.pumpZ + L.pumpD * 0.5 + 0.045 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pumpCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.48), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('pump_drive_gear', pumpCogGeo, matPumpGear)));
    pumpCogGeo.dispose();
    const pumpHubGeo = makeLatheProfile([[0, -0.055 * S], [0.055 * S, -0.055 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 12);
    pumpHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('pump_drive_hub', pumpHubGeo, matSteel));
    pumpHubGeo.dispose();

    const beaconBase = makeMesh('pump_beacon_base', makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 10), matSkid);
    beaconBase.position.set(L.pumpX + 0.12 * S, L.pumpY + L.pumpH * 0.5 - 0.008 * S, L.pumpZ);
    const beaconDome = makeMesh('pump_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(L.pumpX + 0.12 * S, L.pumpY + L.pumpH * 0.5 + 0.055 * S, L.pumpZ);
    animGroup.add(beaconBase, beaconDome);

    // Sight Glass Fuel Level Column on Tank Front-Left
    const sightX = L.halfBody - 0.12 * S;
    const sightZ = L.tankCenterZ + L.rTank + 0.05 * S;
    const sightFrame = makeMesh('tank_sight_frame', makeRoundedBox(0.08 * S, 0.56 * S, 0.06 * S, 0.012 * S, 1, 2.5), matSkid);
    sightFrame.position.set(sightX, L.tankCenterY, sightZ - 0.025 * S);
    const sightFuelCore = makeMesh('tank_sight_fuel', makeLatheProfile([[0, -0.18 * S], [0.018 * S, -0.18 * S], [0.018 * S, 0.12 * S], [0, 0.12 * S]], 10), matFuel, false);
    sightFuelCore.position.set(sightX, L.tankCenterY - 0.04 * S, sightZ + 0.015 * S);
    const sightGlassTube = makeMesh('tank_sight_glass', makeLatheProfile([[0, -0.23 * S], [0.028 * S, -0.23 * S], [0.028 * S, 0.23 * S], [0, 0.23 * S]], 12), matGlass, false);
    sightGlassTube.position.set(sightX, L.tankCenterY, sightZ + 0.015 * S);
    animGroup.add(sightFrame, sightFuelCore, sightGlassTube);
    makeStrutBetween('tank_sight_bridge_top', [sightX, L.tankCenterY + 0.22 * S, sightZ - 0.02 * S], [sightX, L.tankCenterY + 0.22 * S, L.tankCenterZ + L.rTank - 0.04 * S], 0.022 * S, matSteel, { parent: animGroup });
    makeStrutBetween('tank_sight_bridge_bot', [sightX, L.tankCenterY - 0.22 * S, sightZ - 0.02 * S], [sightX, L.tankCenterY - 0.22 * S, L.tankCenterZ + L.rTank - 0.04 * S], 0.022 * S, matSteel, { parent: animGroup });

    // ---- 5. Front Hazard Decal & Rear Service Ladder / Inspection Plate ----
    const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 52, 0);
            ctx2d.lineTo(i * 52 + 26, 0);
            ctx2d.lineTo(i * 52 + 8, 34);
            ctx2d.lineTo(i * 52 - 18, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.save();
        ctx2d.translate(105, h * 0.56);
        ctx2d.rotate(Math.PI * 0.25);
        ctx2d.fillStyle = '#D93838';
        ctx2d.fillRect(-52, -52, 104, 104);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(-44, -44, 88, 88);
        ctx2d.restore();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DIESEL FUEL', 188, h * 0.52, w - 210);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('UN 1202 · CLASS 3', 188, h * 0.78, w - 210);
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('tank_front_placard', tankDrum, matHazardDecal, [0.68 * S, 0.34 * S], {
        face: '+z', offsetUV: [-0.06 * S, 0.08 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rearPlate = makeMesh('tank_rear_inspection_plate', makeRoundedBox(0.46 * S, 0.30 * S, 0.045 * S, 0.012 * S, 1, 2.5), matBand);
    rearPlate.position.set(0.26 * S, L.tankCenterY, L.tankCenterZ - L.rTank + 0.005 * S);
    animGroup.add(rearPlate);

    const railZ = L.tankCenterZ - L.rTank - 0.07 * S;
    for (const sx of [-1, 1]) {
        const railX = -0.34 * S + sx * 0.14 * S;
        makeStrutBetween(`rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [railX, L.skidH, railZ], [railX, L.tankTopY - 0.02 * S, railZ], 0.018 * S, matSteel, { parent: animGroup });
        makeStrutBetween(`rear_ladder_tie_top_${sx > 0 ? 'l' : 'r'}`, [railX, L.tankTopY - 0.08 * S, railZ], [railX, L.tankTopY - 0.10 * S, L.tankCenterZ - L.rTank * 0.72], 0.015 * S, matSkid, { parent: animGroup });
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.skidH + 0.20 * S + r * 0.22 * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [-0.48 * S, ry, railZ], [-0.20 * S, ry, railZ], 0.014 * S, matSteel, { parent: animGroup });
    }

    // ---- 6. Side Pipe Coupling Flanges & Supply Manifold ----
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S],
        [0.095 * S, 0.036 * S], [0.095 * S, 0.16 * S], [0.065 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`tank_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.halfSkidW - 0.16 * S), L.portY, L.tankCenterZ);
        animGroup.add(portMesh);
        const feedPipeGeo = makeTaperedTube([
            [sgn * (L.halfSkidW - 0.14 * S), L.portY, L.tankCenterZ],
            [sgn * (L.halfBody - 0.06 * S), L.portY, L.tankCenterZ],
            [sgn * (L.halfBody - 0.06 * S), L.tankCenterY - L.rTank + 0.05 * S, L.tankCenterZ]
        ], 0.052 * S, 12, 10);
        animGroup.add(makeMesh(`tank_manifold_pipe_${sgn > 0 ? 'l' : 'r'}`, feedPipeGeo, matSteel));
        feedPipeGeo.dispose();
    }
    flangeGeo.dispose();

    const pumpPipeGeo = makeTaperedTube([
        [L.pumpX, L.pumpY, L.pumpZ - L.pumpD * 0.45],
        [L.pumpX, L.pumpY, L.tankCenterZ + L.rTank * 0.72],
        [L.pumpX, L.tankCenterY - L.rTank * 0.45, L.tankCenterZ + L.rTank * 0.45]
    ], 0.044 * S, 10, 10);
    animGroup.add(makeMesh('pump_intake_pipe', pumpPipeGeo, matSteel));
    pumpPipeGeo.dispose();

    // ---- 7. Optional Structure Knob 1: Hose Reel & Brass Nozzle Holster ----
    if (L.hasHoseReel) {
        const bracketGeo = makeRoundedBox(0.045 * S, 0.34 * S, 0.24 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const br = makeMesh(`hose_reel_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSkid);
            br.position.set(L.reelX + sx * 0.16 * S, L.skidH + 0.16 * S, L.reelZ);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const flangeDiskGeo = makeLatheProfile([[0, -0.012 * S], [L.rReel, -0.012 * S], [L.rReel, 0.012 * S], [0, 0.012 * S]], 18);
        flangeDiskGeo.rotateZ(-Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const disk = makeMesh(`hose_reel_flange_${sx > 0 ? 'l' : 'r'}`, flangeDiskGeo, matBand);
            disk.position.set(L.reelX + sx * 0.125 * S, L.reelY, L.reelZ);
            animGroup.add(disk);
        }
        flangeDiskGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(L.rReel * 0.72, 0.036 * S, 8, 18);
        coilGeo.rotateY(Math.PI * 0.5);
        for (let c = -2; c <= 2; c++) {
            const coil = makeMesh(`hose_reel_coil_${c + 3}`, coilGeo, matRubber);
            coil.position.set(L.reelX + c * 0.046 * S, L.reelY, L.reelZ);
            animGroup.add(coil);
        }
        coilGeo.dispose();

        const nozzleBody = makeMesh('hose_nozzle_body', makeRoundedBox(0.06 * S, 0.14 * S, 0.11 * S, 0.014 * S, 1, 2.4), matValveBrass);
        nozzleBody.position.set(L.pumpX - L.pumpW * 0.5 - 0.045 * S, L.pumpY + 0.04 * S, L.pumpZ);
        const nozzleSpout = makeMesh('hose_nozzle_spout', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.16 * S], [0, 0.16 * S]], 10), matSteel);
        nozzleSpout.position.set(L.pumpX - L.pumpW * 0.5 - 0.045 * S, L.pumpY + 0.10 * S, L.pumpZ);
        nozzleSpout.rotation.x = 0.25;
        animGroup.add(nozzleBody, nozzleSpout);

        const jumperHoseGeo = makeTaperedTube([
            [L.reelX + 0.14 * S, L.reelY, L.reelZ],
            [(L.reelX + L.pumpX) * 0.5, L.skidH + 0.10 * S, L.reelZ + 0.04 * S],
            [L.pumpX - L.pumpW * 0.48, L.pumpY - 0.06 * S, L.pumpZ]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh('hose_jumper_line', jumperHoseGeo, matRubber));
        jumperHoseGeo.dispose();
    }

    // ---- 8. Optional Structure Knob 2: Containment Bund Lip & Roll-Bar Crash Frame ----
    if (L.hasBundGuard) {
        const lipH = 0.085 * S;
        const lipT = 0.036 * S;
        const lipFrontBackGeo = makeRoundedBox(L.skidW - 0.02 * S, lipH, lipT, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const lipFB = makeMesh(`bund_lip_${sz > 0 ? 'f' : 'b'}`, lipFrontBackGeo, matTank);
            lipFB.position.set(0, L.skidH + lipH * 0.5 - 0.012 * S, sz * (L.halfSkidD - 0.03 * S));
            animGroup.add(lipFB);
        }
        lipFrontBackGeo.dispose();

        const lipSideGeo = makeRoundedBox(lipT, lipH, L.skidD - 0.12 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const lipS = makeMesh(`bund_lip_${sx > 0 ? 'l' : 'r'}`, lipSideGeo, matTank);
            lipS.position.set(sx * (L.halfSkidW - 0.03 * S), L.skidH + lipH * 0.5 - 0.012 * S, 0);
            animGroup.add(lipS);
        }
        lipSideGeo.dispose();

        const cageTopY = L.tankTopY + 0.24 * S;
        const cageX = L.halfSkidW - 0.06 * S;
        const cageZ = L.halfSkidD - 0.08 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `rollcage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * cageX, L.skidH, sz * cageZ],
                    [sx * cageX, cageTopY, sz * cageZ],
                    0.026 * S, matSkid, { parent: animGroup }
                );
            }
            makeStrutBetween(`rollcage_side_rail_${sx > 0 ? 'l' : 'r'}`, [sx * cageX, cageTopY, -cageZ], [sx * cageX, cageTopY, cageZ], 0.024 * S, matSkid, { parent: animGroup });
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`rollcage_top_bar_${sz > 0 ? 'f' : 'b'}`, [-cageX, cageTopY, sz * cageZ], [cageX, cageTopY, sz * cageZ], 0.024 * S, matSkid, { parent: animGroup });
        }
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.halfSkidW, L.portY, L.tankCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSkidW, L.portY, L.tankCenterZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([deckPlate, tankDrum], { name: 'col_tank_skid_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pumpCabinet, { name: 'col_pump_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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