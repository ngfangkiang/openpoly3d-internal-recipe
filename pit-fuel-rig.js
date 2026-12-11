// Asset: pit_fuel_rig | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Motorsport Pit-Lane Overhead Pressurized Fuel Rig with Rotary Flow Impeller & Swing Boom
export const meta = {
    id: 'pit_fuel_rig',
    name: 'Motorsport Pit Fuel Rig',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'refueling_boom'],
    sceneTags: ['racing', 'motorsport', 'pit_lane', 'fuel_rig', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'endurance_cobalt', 'hazard_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.05 },
        hasNitrogenBottle: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson Pit Rig', values: { colorway: 'apex_crimson', accentColor: '', boomReach: 1.05, hasNitrogenBottle: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprint Rig', values: { colorway: 'hazard_carbon', accentColor: '', boomReach: 0.85, hasNitrogenBottle: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Endurance Long-Reach Rig', values: { colorway: 'endurance_cobalt', accentColor: '', boomReach: 1.35, hasNitrogenBottle: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Endurance Pit Active', values: { colorway: 'apex_crimson', accentColor: '#00E5FF', boomReach: 1.1, hasNitrogenBottle: true, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carbon Spec Solo Rig', values: { colorway: 'hazard_carbon', accentColor: '#FF9E2C', boomReach: 1.2, hasNitrogenBottle: false, hasValveWheel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pit_tire_rack_warmer', 'pit_wall_telemetry_stand', 'formula_pit_lollipop_rig', 'motorsport_air_jack_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'endurance_cobalt', 'hazard_carbon'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.35, 1.05);
    const hasNitrogenBottle = options.hasNitrogenBottle !== undefined ? Boolean(options.hasNitrogenBottle) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasNitrogenBottle, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { paint: '#C93B4B', frame: '#323842', steel: '#BCC8D4', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', n2: '#3B8C5A', stripe: '#FFF6E5' },
        endurance_cobalt: { paint: '#2F6FD6', frame: '#2B323D', steel: '#C4D0DC', brass: '#D8A94E', rubber: '#23272D', glow: '#00E5FF', n2: '#E07A2F', stripe: '#FFF6E5' },
        hazard_carbon: { paint: '#3D4450', frame: '#262B33', steel: '#B4C0CC', brass: '#E2A83B', rubber: '#1F2328', glow: '#FF3B6B', n2: '#D4A24C', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const towerTopY = baseH + 1.62 * S;
    const L = strictLayout({
        S,
        baseW: 1.24 * S,
        baseH,
        baseD: 1.12 * S,
        drumZ: -0.06 * S,
        rTank: 0.34 * S,
        tankH: 1.42 * S,
        postX: 0.44 * S,
        postFrontZ: 0.30 * S,
        postRearZ: -0.42 * S,
        towerTopY,
        slewY: towerTopY + 0.08 * S,
        boomLen: 1.06 * boomReach * S,
        rImpeller: 0.145 * S,
        rGauge: 0.095 * S,
        rValve: 0.135 * S,
        rN2: 0.105 * S,
        rNozzle: 0.052 * S,
        pumpX: -0.46 * S,
        pumpY: baseH + 0.42 * S,
        hasNitrogenBottle,
        hasValveWheel
    });

    const matPaint = makeMat('mat_rig_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.34, metalness: 0.14, clearcoat: 0.45, clearcoatRoughness: 0.18,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rig_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rig_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteelSpin = makeMat('mat_rig_steel_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteelYaw = makeMat('mat_rig_steel_yaw', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_rig_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrassSpin = makeMat('mat_rig_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_rig_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matN2 = makeMat('mat_rig_n2', 'cloth_accent', {
        color: pal.n2, roughness: 0.36, metalness: 0.18, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matGlass = makeMat('mat_rig_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
        depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_rig_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matFuelCore = makeMat('mat_rig_fuel_core', 'emissive_core', {
        color: '#FFAE33', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.85
    });

    const matTelemetry = makeCanvasDecal('mat_rig_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.paint;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('PIT FUEL RIG // SPEC-01', 16, 24, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('12.0 L/S', 18, 108, w - 36);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PRESS: 3.2 BAR   TEMP: 18C', 18, 152, w - 36);
        for (let i = 0; i < 10; i++) {
            ctx2d.fillStyle = i < 8 ? glowHex : '#2E3642';
            ctx2d.fillRect(18 + i * 46, 178, 36, 46);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_rig_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F4EC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242932';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#242932';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#242932';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#242932';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    const matRearStencil = makeCanvasDecal('mat_rig_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E2A83B';
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH PRESSURE FUEL', w * 0.5, 72, w - 24);
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('GROUND BEFORE FLOW', w * 0.5, 100, w - 24);
    }, { width: 384, height: 128, transparent: false, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_paint) matByName.mat_rig_paint.color.set(p.paint);
        if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
        if (matByName.mat_rig_steel_yaw) matByName.mat_rig_steel_yaw.color.set(p.frame);
        if (matByName.mat_rig_steel) matByName.mat_rig_steel.color.set(p.steel);
        if (matByName.mat_rig_steel_spin) matByName.mat_rig_steel_spin.color.set(p.steel);
        if (matByName.mat_rig_brass) matByName.mat_rig_brass.color.set(p.brass);
        if (matByName.mat_rig_brass_spin) matByName.mat_rig_brass_spin.color.set(p.brass);
        if (matByName.mat_rig_rubber) matByName.mat_rig_rubber.color.set(p.rubber);
        if (matByName.mat_rig_n2) matByName.mat_rig_n2.color.set(p.n2);
        if (matByName.mat_rig_beacon) {
            matByName.mat_rig_beacon.color.set(g);
            setDayEmissive(matByName.mat_rig_beacon, g, 0.35);
            setNightEmissive(matByName.mat_rig_beacon, g, 1.60);
        }
        if (matByName.mat_rig_telemetry) {
            setDayEmissive(matByName.mat_rig_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_rig_telemetry, g, 1.15);
        }
    });

    // ---- 1. Stabilized Base Plinth, Outriggers, Bumpers & Drip Tray ----
    const baseDeck = markNamedPart(makeMesh('rig_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)), matFrame));
    baseDeck.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseDeck);

    const padGeo = makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.018 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`rig_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.45), 0.035 * S, sz * (L.baseD * 0.43));
            animGroup.add(pad);
            const bolt = makeMesh(`rig_base_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const frontBumper = makeMesh('rig_bumper_front', makeRoundedBox(L.baseW * 0.88, 0.075 * S, 0.08 * S, 0.022 * S, 2, 2.4), matRubber);
    frontBumper.position.set(0, L.baseH * 0.54, L.baseD * 0.5 + 0.022 * S);
    animGroup.add(frontBumper);
    const sideRailGeo = makeRoundedBox(0.065 * S, 0.07 * S, L.baseD * 0.78, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`rig_bumper_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matRubber);
        rail.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.baseH * 0.54, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const dripTray = markNamedPart(makeMesh('rig_drip_tray', makeRecessedPanel(0.56 * S, 0.05 * S, 0.26 * S, 0.032 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
    dripTray.position.set(0, L.baseH + 0.018 * S, 0.39 * S);
    animGroup.add(dripTray);

    // ---- 2. Primary Pressurized Fuel Drum & Roll-Cage Gantry ----
    const drumProfile = [
        [0, 0], [0.27 * S, 0], [L.rTank, 0.07 * S], [L.rTank, L.tankH - 0.14 * S],
        [0.29 * S, L.tankH - 0.05 * S], [0.16 * S, L.tankH], [0, L.tankH]
    ];
    const fuelDrum = markNamedPart(makeMesh('rig_fuel_drum', makeLatheProfile(drumProfile, 22), matPaint));
    fuelDrum.position.set(0, L.baseH - 0.02 * S, L.drumZ);
    animGroup.add(fuelDrum);

    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.009 * S, 0.020 * S, 8, 22);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 3; b++) {
        const band = makeMesh(`rig_drum_band_${b + 1}`, bandGeo, matSteel);
        band.position.set(0, L.baseH + (0.28 + b * 0.42) * S, L.drumZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const postH = L.towerTopY - L.baseH + 0.04 * S;
    const postGeo = makeRoundedBox(0.085 * S, postH, 0.085 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const [tagZ, zVal] of [['f', L.postFrontZ], ['b', L.postRearZ]]) {
            const post = makeMesh(`rig_gantry_post_${sx > 0 ? 'l' : 'r'}_${tagZ}`, postGeo, matFrame);
            post.position.set(sx * L.postX, L.baseH - 0.02 * S + postH * 0.5, zVal);
            animGroup.add(post);
        }
        makeStrutBetween(`rig_gantry_cross_${sx > 0 ? 'l' : 'r'}`, [sx * L.postX, L.baseH + 0.86 * S, L.postRearZ], [sx * L.postX, L.baseH + 0.86 * S, L.postFrontZ], 0.028 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween(`rig_gantry_diag_${sx > 0 ? 'l' : 'r'}`, [sx * L.postX, L.baseH + 0.16 * S, L.postRearZ], [sx * L.postX, L.baseH + 0.86 * S, L.postFrontZ], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    }
    postGeo.dispose();

    const crownPlate = markNamedPart(makeMesh('rig_tower_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.10 * S, 0.84 * S, 0.025 * S, 2, 2.5)), matFrame));
    crownPlate.position.set(0, L.towerTopY - 0.02 * S, L.drumZ);
    animGroup.add(crownPlate);

    // ---- 3. Front Sight-Glass, Digital Telemetry Console & Analog Pressure Gauge ----
    const sightBezel = markNamedPart(makeMesh('rig_sight_bezel', makeRecessedPanel(0.14 * S, 0.58 * S, 0.075 * S, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }), matSteel));
    sightBezel.position.set(0, L.baseH + 0.62 * S, L.drumZ + L.rTank - 0.004 * S);
    animGroup.add(sightBezel);
    const sightLiquid = makeMesh('rig_sight_liquid', makeRoundedBox(0.08 * S, 0.44 * S, 0.032 * S, 0.012 * S, 1, 2.5), matFuelCore, false);
    sightLiquid.position.set(0, L.baseH + 0.59 * S, L.drumZ + L.rTank + 0.008 * S);
    const sightGlass = makeMesh('rig_sight_glass', makeRoundedBox(0.092 * S, 0.52 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlass, false);
    sightGlass.position.set(0, L.baseH + 0.62 * S, L.drumZ + L.rTank + 0.028 * S);
    animGroup.add(sightLiquid, sightGlass);

    const telemetryBox = markNamedPart(makeMesh('rig_telemetry_box', bakeConvexEdgeHighlight(makeRecessedPanel(0.62 * S, 0.34 * S, 0.14 * S, 0.030 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' })), matFrame));
    telemetryBox.position.set(0, L.baseH + 1.26 * S, L.postFrontZ + 0.02 * S);
    animGroup.add(telemetryBox);
    mountSurfaceDecal('rig_telemetry_screen', telemetryBox, matTelemetry, [0.54 * S, 0.27 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
    makeStrutBetween('rig_telemetry_brace_l', [L.postX, L.baseH + 1.26 * S, L.postFrontZ], [0.28 * S, L.baseH + 1.26 * S, L.postFrontZ + 0.01 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('rig_telemetry_brace_r', [-L.postX, L.baseH + 1.26 * S, L.postFrontZ], [-0.28 * S, L.baseH + 1.26 * S, L.postFrontZ + 0.01 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

    const gaugeGeo = makeLatheProfile([[0, -0.045 * S], [L.rGauge * 0.92, -0.045 * S], [L.rGauge, -0.025 * S], [L.rGauge, 0.035 * S], [0, 0.035 * S]], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('rig_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.position.set(0.28 * S, L.baseH + 0.84 * S, L.postFrontZ + 0.04 * S);
    animGroup.add(gaugeBody);
    const gaugeRim = makeMesh('rig_gauge_rim', new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 18), matSteel);
    gaugeRim.position.set(0.28 * S, L.baseH + 0.84 * S, L.postFrontZ + 0.078 * S);
    animGroup.add(gaugeRim);
    mountSurfaceDecal('rig_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    makeStrutBetween('rig_gauge_pipe', [0.28 * S, L.baseH + 0.84 * S, L.postFrontZ + 0.01 * S], [0.20 * S, L.baseH + 0.84 * S, L.drumZ + L.rTank - 0.04 * S], 0.022 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

    // ---- 4. Right-Side Rotary Fuel Pump (`rotor_pivot`) & Flanged Pipe Ports ----
    const pumpHousing = markNamedPart(makeMesh('rig_pump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.44 * S, 0.032 * S, 2, 2.5)), matFrame));
    pumpHousing.position.set(L.pumpX, L.pumpY, L.drumZ);
    animGroup.add(pumpHousing);
    makeStrutBetween('rig_pump_manifold_bridge', [L.pumpX + 0.08 * S, L.pumpY, L.drumZ], [-L.rTank + 0.04 * S, L.pumpY, L.drumZ], 0.055 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

    const flangeGeo = makeLatheProfile([[0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.065 * S, 0.14 * S]], 14);
    for (const [idx, yOff] of [[0, -0.10 * S], [1, 0.10 * S]]) {
        const port = makeMesh(`rig_pipe_port_${idx === 0 ? 'a' : 'b'}`, flangeGeo, matSteel);
        port.rotation.z = Math.PI * 0.5;
        port.position.set(L.pumpX - 0.13 * S, L.pumpY + yOff, L.drumZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pumpX, L.pumpY, L.drumZ + 0.255 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rImpeller, L.rImpeller * 0.76, 0.46), 0.065 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('rig_impeller_gear', impGeo, matSteelSpin)));
    impGeo.dispose();
    const impHubGeo = makeLatheProfile([[0, -0.048 * S], [0.06 * S, -0.048 * S], [0.06 * S, 0.048 * S], [0, 0.048 * S]], 12);
    impHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rig_impeller_hub', impHubGeo, matBrassSpin));
    impHubGeo.dispose();

    // ---- 5. Rear Cooling Louver Cabinet & Caution Stencil ----
    const rearCabinet = markNamedPart(makeMesh('rig_rear_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.86 * S, 0.18 * S, 0.025 * S, 2, 2.5)), matFrame));
    rearCabinet.position.set(0, L.baseH + 0.52 * S, L.postRearZ - 0.02 * S);
    animGroup.add(rearCabinet);
    const louverGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rig_rear_louver_${f + 1}`, louverGeo, matSteel);
        fin.position.set(0, L.baseH + 0.22 * S + f * 0.105 * S, L.postRearZ - 0.115 * S);
        animGroup.add(fin);
    }
    louverGeo.dispose();
    mountSurfaceDecal('rig_rear_stencil', rearCabinet, matRearStencil, [0.54 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 6. Optional Structure Knobs: Valve Wheel + Extinguisher & Nitrogen Bottle ----
    if (L.hasValveWheel) {
        makeStrutBetween('rig_valve_stem', [-0.26 * S, L.baseH + 0.84 * S, L.drumZ + L.rTank - 0.04 * S], [-0.26 * S, L.baseH + 0.84 * S, L.postFrontZ + 0.08 * S], 0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.26 * S, L.baseH + 0.84 * S, L.postFrontZ + 0.095 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        valvePivot.add(makeMesh('rig_valve_rim', vRimGeo, matBrassSpin));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('rig_valve_spoke_1', vSpokeGeo, matSteelSpin);
        const sp2 = makeMesh('rig_valve_spoke_2', vSpokeGeo, matSteelSpin);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();

        const extProfile = [[0, 0], [0.085 * S, 0], [0.09 * S, 0.04 * S], [0.09 * S, 0.44 * S], [0.055 * S, 0.50 * S], [0.032 * S, 0.55 * S], [0, 0.55 * S]];
        const extMesh = markNamedPart(makeMesh('rig_safety_extinguisher', makeLatheProfile(extProfile, 14), matPaint));
        extMesh.position.set(-0.44 * S, L.baseH + 0.02 * S, L.postRearZ - 0.14 * S);
        animGroup.add(extMesh);
        makeStrutBetween('rig_ext_bracket', [-0.44 * S, L.baseH + 0.28 * S, L.postRearZ - 0.12 * S], [-0.36 * S, L.baseH + 0.28 * S, L.postRearZ - 0.02 * S], 0.022 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
    }

    if (L.hasNitrogenBottle) {
        const n2Profile = [[0, 0], [L.rN2 * 0.9, 0], [L.rN2, 0.05 * S], [L.rN2, 0.84 * S], [0.065 * S, 0.94 * S], [0.038 * S, 1.00 * S], [0, 1.00 * S]];
        const n2Tank = markNamedPart(makeMesh('rig_nitrogen_bottle', makeLatheProfile(n2Profile, 16), matN2));
        n2Tank.position.set(0.54 * S, L.baseH + 0.02 * S, L.drumZ);
        animGroup.add(n2Tank);
        const n2Cap = makeMesh('rig_nitrogen_regulator', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.014 * S, 1, 2.5), matBrass);
        n2Cap.position.set(0.54 * S, L.baseH + 1.04 * S, L.drumZ);
        animGroup.add(n2Cap);
        for (const [idx, yStrap] of [[1, 0.28 * S], [2, 0.70 * S]]) {
            makeStrutBetween(`rig_n2_strap_${idx}`, [L.postX, L.baseH + yStrap, L.drumZ], [0.54 * S, L.baseH + yStrap, L.drumZ], 0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
        }
        const n2LineGeo = makeTaperedTube([
            [0.54 * S, L.baseH + 1.06 * S, L.drumZ],
            [0.50 * S, L.baseH + 1.28 * S, L.drumZ],
            [0.32 * S, L.baseH + 1.38 * S, L.drumZ],
            [0.14 * S, L.baseH + 1.32 * S, L.drumZ]
        ], 0.018 * S, 12, 8);
        animGroup.add(makeMesh('rig_nitrogen_feed_line', n2LineGeo, matRubber));
    }

    // ---- 7. Overhead Slew Turret & Swing Boom (`turret_yaw_pivot`) ----
    const slewPedestal = makeMesh('rig_slew_pedestal', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.06 * S], [0.20 * S, 0.09 * S], [0, 0.09 * S]], 18), matSteel);
    slewPedestal.position.set(0, L.towerTopY + 0.01 * S, L.drumZ);
    animGroup.add(slewPedestal);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.drumZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewHead = markNamedPart(makeMesh('rig_slew_turret_head', makeLatheProfile([[0, -0.02 * S], [0.22 * S, -0.02 * S], [0.22 * S, 0.16 * S], [0.16 * S, 0.21 * S], [0, 0.21 * S]], 18), matSteelYaw));
    turretYawPivot.add(slewHead);

    const beaconBase = makeMesh('rig_beacon_base', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.072 * S, 0.045 * S], [0, 0.045 * S]], 12), matSteel);
    beaconBase.position.set(0, 0.20 * S, 0);
    const beaconDome = markNamedPart(makeMesh('rig_beacon_dome', new THREE.SphereGeometry(0.068 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(0, 0.275 * S, 0);
    turretYawPivot.add(beaconBase, beaconDome);

    const boomMain = markNamedPart(makeMesh('rig_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.boomLen + 0.28 * S, 0.020 * S, 2, 2.5)), matPaint));
    boomMain.position.set(0, 0.08 * S, (L.boomLen - 0.28 * S) * 0.5);
    turretYawPivot.add(boomMain);

    const counterweight = markNamedPart(makeMesh('rig_boom_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matFrame));
    counterweight.position.set(0, 0.08 * S, -0.32 * S);
    turretYawPivot.add(counterweight);

    makeStrutBetween('rig_boom_top_chord', [0, 0.18 * S, -0.04 * S], [0, 0.12 * S, L.boomLen * 0.82], 0.022 * S, matSteel, { embed: 0.02 * S, parent: turretYawPivot });
    makeStrutBetween('rig_boom_under_strut', [0, 0.01 * S, 0.12 * S], [0, 0.07 * S, L.boomLen * 0.56], 0.022 * S, matFrame, { embed: 0.02 * S, parent: turretYawPivot });

    const rollerGeo = makeLatheProfile([[0, -0.07 * S], [0.075 * S, -0.07 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.04 * S], [0.075 * S, 0.07 * S], [0, 0.07 * S]], 14);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const hoseRoller = makeMesh('rig_hose_roller', rollerGeo, matBrass);
    hoseRoller.position.set(0, 0.04 * S, L.boomLen);
    turretYawPivot.add(hoseRoller);

    const nozzleY = -0.78 * S;
    const nozzleZ = L.boomLen + 0.08 * S;
    const hoseGeo = makeTaperedTube([
        [0, 0.12 * S, 0.14 * S],
        [0, 0.16 * S, L.boomLen * 0.52],
        [0, 0.09 * S, L.boomLen + 0.02 * S],
        [0, -0.22 * S, L.boomLen + 0.12 * S],
        [0, -0.54 * S, L.boomLen + 0.11 * S],
        [0, nozzleY + 0.06 * S, nozzleZ]
    ], 0.036 * S, 20, 10);
    turretYawPivot.add(markNamedPart(makeMesh('rig_fuel_hose', hoseGeo, matRubber)));

    const nozzleGroup = makeLatheProfile([
        [0, -0.24 * S], [L.rNozzle * 0.72, -0.24 * S], [L.rNozzle * 0.78, -0.16 * S],
        [L.rNozzle * 1.18, -0.14 * S], [L.rNozzle * 1.18, -0.06 * S], [L.rNozzle, -0.04 * S],
        [L.rNozzle, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const nozzleBody = markNamedPart(makeMesh('rig_drybreak_nozzle', nozzleGroup, matSteel));
    nozzleBody.position.set(0, nozzleY, nozzleZ);
    turretYawPivot.add(nozzleBody);

    const nozzleCollar = makeMesh('rig_nozzle_collar', new THREE.TorusGeometry(L.rNozzle * 1.24, 0.015 * S, 8, 16), matPaint);
    nozzleCollar.rotation.x = Math.PI * 0.5;
    nozzleCollar.position.set(0, nozzleY - 0.10 * S, nozzleZ);
    turretYawPivot.add(nozzleCollar);

    for (const sx of [-1, 1]) {
        const handleGeo = makeTaperedTube([
            [sx * L.rNozzle * 0.85, nozzleY + 0.02 * S, nozzleZ],
            [sx * (L.rNozzle + 0.065 * S), nozzleY - 0.02 * S, nozzleZ],
            [sx * (L.rNozzle + 0.065 * S), nozzleY - 0.12 * S, nozzleZ],
            [sx * L.rNozzle * 0.85, nozzleY - 0.14 * S, nozzleZ]
        ], 0.013 * S, 10, 8);
        turretYawPivot.add(makeMesh(`rig_nozzle_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    }

    // ---- 8. Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.pumpX - 0.27 * S, L.pumpY - 0.10 * S, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pumpX - 0.27 * S, L.pumpY + 0.10 * S, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', turretYawPivot, [0, nozzleY - 0.24 * S, nozzleZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseDeck, { name: 'col_rig_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([fuelDrum, crownPlate, rearCabinet], { name: 'col_rig_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_rig_boom', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}