// Asset: power_plant_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Z-axis turbine flywheel & rear exciter, X-axis brass valve, HV porcelain bushings, analog/digital gauges

export const meta = {
    id: 'power_plant_generator',
    name: 'Power Plant Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generation'],
    sceneTags: ['generator', 'power_plant', 'turbine', 'factory', 'machinery', 'industrial', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'hazard_yellow', 'steel_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilFins: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasTransformerBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Teal Generator',
            values: { colorway: 'industrial_teal', accentColor: '', coilFins: 8, bladeCount: 8, hasTransformerBank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Standby Unit',
            values: { colorway: 'steel_graphite', accentColor: '', coilFins: 6, bladeCount: 6, hasTransformerBank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Megawatt Turbine',
            values: { colorway: 'hazard_yellow', accentColor: '', coilFins: 12, bladeCount: 12, hasTransformerBank: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Grid Core',
            values: { colorway: 'industrial_teal', accentColor: '#00E5FF', coilFins: 8, bladeCount: 10, hasTransformerBank: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Hazard Dynamo',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', coilFins: 10, bladeCount: 8, hasTransformerBank: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_transformer_bank', 'cooling_tower_module', 'high_voltage_switchgear', 'steam_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'hazard_yellow', 'steel_graphite'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilFins = clampInt(options.coilFins, 6, 12, 8);
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasTransformerBank = options.hasTransformerBank !== undefined ? Boolean(options.hasTransformerBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilFins, bladeCount, hasTransformerBank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { casing: '#2E6F73', castIron: '#3A414A', steel: '#B8C4D0', copper: '#D4A24C', base: '#626973', glow: '#00E5FF' },
        hazard_yellow: { casing: '#D99B26', castIron: '#353B44', steel: '#C2CCD6', copper: '#C97A3B', base: '#585F69', glow: '#FF9E2C' },
        steel_graphite: { casing: '#525B68', castIron: '#2F353E', steel: '#CCD6E0', copper: '#D4A24C', base: '#4E545E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilFins,
        bladeCount,
        hasTransformerBank,
        baseW: 1.92 * S,
        baseH: 0.20 * S,
        baseD: 1.38 * S,
        axleY: 0.86 * S,
        statorZ: -0.06 * S,
        rStator: 0.46 * S,
        statorLen: 0.96 * S,
        rotorZ: 0.50 * S,
        rRotor: 0.36 * S,
        rearRotorZ: -0.62 * S,
        rRearFan: 0.25 * S,
        consoleX: 0.70 * S,
        consoleW: 0.40 * S,
        consoleH: 0.72 * S,
        consoleD: 0.56 * S,
        consoleZ: 0.08 * S,
        rDial: 0.068 * S,
        rValve: 0.14 * S,
        hvBoxW: 0.66 * S,
        hvBoxH: 0.22 * S,
        hvBoxD: 0.56 * S
    });

    const matBase = makeMat('mat_gen_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_gen_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.85, metalness: 0.02, microKind: 'rubber'
    });
    const matCasing = makeMat('mat_gen_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matCastIron = makeMat('mat_gen_cast_iron', 'secondary_trim', {
        color: pal.castIron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78
    });
    const matSteel = makeMat('mat_gen_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_gen_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_gen_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matValveBrass = makeMat('mat_gen_valve_brass', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matPorcelain = makeMat('mat_gen_porcelain', 'secondary_trim', {
        color: '#DCE6EE', roughness: 0.14, metalness: 0.06
    });
    const matDanger = makeMat('mat_gen_danger', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.12
    });
    const matBeacon = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_gen_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('14.8 MW', 24, 54, w - 48);
        ctx2d.fillStyle = '#9FE8C8';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('60.0 Hz  ONLINE', 24, 86, w - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 22 + (i / 24) * (w - 44);
            const py = 152 + Math.sin(i * 0.72) * 32;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 206, Math.round((w - 48) * 0.74), 18);
        ctx2d.strokeStyle = '#6C7A89';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 206, w - 48, 18);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDialA = makeCanvasDecal('mat_gen_dial_psi', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#222831';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.55); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.74, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.14 });

    const matDialB = makeCanvasDecal('mat_gen_dial_temp', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#192029';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.75, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.75, w * 0.55);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.28, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 13, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.14 });

    const matHazard = makeCanvasDecal('mat_gen_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6A825';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 22, h); ctx2d.lineTo(i - 44, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(16, h * 0.28, w - 32, h * 0.44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.58, w - 44);
    }, { width: 256, height: 128, transparent: false, roughness: 0.46 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_casing) matByName.mat_gen_casing.color.set(p.casing);
        if (matByName.mat_gen_cast_iron) matByName.mat_gen_cast_iron.color.set(p.castIron);
        if (matByName.mat_gen_steel) matByName.mat_gen_steel.color.set(p.steel);
        if (matByName.mat_gen_rotor) matByName.mat_gen_rotor.color.set(p.steel);
        if (matByName.mat_gen_copper) matByName.mat_gen_copper.color.set(p.copper);
        if (matByName.mat_gen_valve_brass) matByName.mat_gen_valve_brass.color.set(p.copper);
        if (matByName.mat_gen_concrete) matByName.mat_gen_concrete.color.set(p.base);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.60);
        }
        if (matByName.mat_gen_telemetry) {
            setDayEmissive(matByName.mat_gen_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_gen_telemetry, g, 1.35);
        }
    });

    // 1. Concrete Plinth, Rubber Dampers & Steel Skid Rails
    const basePlinth = markNamedPart(makeMesh(
        'gen_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 1.20 * S, 0.016 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`gen_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matCastIron);
        rail.position.set(sx * 0.74 * S, L.baseH + 0.04 * S, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const damperGeo = makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const damper = makeMesh(`gen_damper_${tag}`, damperGeo, matRubber);
            damper.position.set(sx * 0.74 * S, L.baseH + 0.018 * S, sz * 0.50 * S);
            const bolt = makeMesh(`gen_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * 0.86 * S, L.baseH - 0.005 * S, sz * 0.56 * S);
            animGroup.add(damper, bolt);
        }
    }
    damperGeo.dispose();
    boltGeo.dispose();

    // 2. Main Alternator Stator Drum, Saddles & Cooling Fins
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.15 * S, 0.024 * S, 2, 2.5));
    for (const [idx, sz] of [0.24 * S, -0.36 * S].entries()) {
        const saddle = makeMesh(`gen_stator_saddle_${idx + 1}`, saddleGeo, matCastIron);
        saddle.position.set(0, L.baseH + 0.17 * S, sz);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const halfLen = L.statorLen * 0.5;
    const statorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfLen],
        [L.rStator * 0.76, -halfLen],
        [L.rStator * 0.92, -halfLen + 0.05 * S],
        [L.rStator, -halfLen + 0.11 * S],
        [L.rStator, halfLen - 0.11 * S],
        [L.rStator * 0.92, halfLen - 0.05 * S],
        [L.rStator * 0.76, halfLen],
        [0, halfLen]
    ], 24));
    statorGeo.rotateX(Math.PI * 0.5);
    const statorDrum = markNamedPart(makeMesh('gen_stator_drum', statorGeo, matCasing));
    statorDrum.position.set(0, L.axleY, L.statorZ);
    animGroup.add(statorDrum);

    const bellGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rStator * 0.62, -0.05 * S],
        [L.rStator * 0.68, 0],
        [L.rStator * 0.52, 0.06 * S],
        [0, 0.06 * S]
    ], 18);
    bellGeo.rotateX(Math.PI * 0.5);
    const frontBell = makeMesh('gen_front_endbell', bellGeo, matCastIron);
    frontBell.position.set(0, L.axleY, L.statorZ + halfLen - 0.01 * S);
    const rearBell = makeMesh('gen_rear_endbell', bellGeo, matCastIron);
    rearBell.rotation.y = Math.PI;
    rearBell.position.set(0, L.axleY, L.statorZ - halfLen + 0.01 * S);
    animGroup.add(frontBell, rearBell);
    bellGeo.dispose();

    const finGeo = new THREE.TorusGeometry(L.rStator + 0.012 * S, 0.020 * S, 8, 22);
    const finSpan = L.statorLen * 0.64;
    for (let i = 0; i < L.coilFins; i++) {
        const u = L.coilFins > 1 ? i / (L.coilFins - 1) : 0.5;
        const fin = makeMesh(`gen_cooling_fin_${i + 1}`, finGeo, i % 2 === 0 ? matCastIron : matCasing);
        fin.position.set(0, L.axleY, L.statorZ - finSpan * 0.5 + u * finSpan);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.065 * S, 0.018 * S, 8, 14);
    const liftLug = makeMesh('gen_lift_lug_front', lugGeo, matSteel);
    liftLug.position.set(0, L.axleY + L.rStator + 0.03 * S, L.statorZ + 0.34 * S);
    animGroup.add(liftLug);
    lugGeo.dispose();

    // 3. Front Rotary Turbine Flywheel (rotor_pivot, Z-axis) & Stationary Shroud
    const frontShaft = makeStrutBetween(
        'gen_front_drive_shaft',
        [0, L.axleY, L.statorZ + halfLen - 0.06 * S],
        [0, L.axleY, L.rotorZ + 0.04 * S],
        0.075 * S,
        matSteel,
        { embed: 0.02 * S, parent: animGroup }
    );
    markNamedPart(frontShaft);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.bladeCount * 2, L.rRotor, L.rRotor * 0.87, 0.45),
        0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('gen_flywheel_ring', flywheelGeo, matRotor)));
    flywheelGeo.dispose();

    const noseGeo = makeLatheProfile([
        [0, -0.05 * S], [0.115 * S, -0.05 * S], [0.115 * S, 0.04 * S], [0.06 * S, 0.10 * S], [0, 0.11 * S]
    ], 16);
    noseGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('gen_rotor_nose_cone', noseGeo, matCopper));
    noseGeo.dispose();

    const bladeGeo = makeRoundedBox(0.055 * S, L.rRotor * 0.64, 0.024 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`gen_turbine_blade_${b + 1}`, bladeGeo, b % 2 === 0 ? matRotor : matCopper);
        blade.position.set(0, L.rRotor * 0.52, 0.008 * S);
        blade.rotation.y = 0.48;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.055 * S, 0.022 * S, 10, 28);
    const shroudRing = markNamedPart(makeMesh('gen_rotor_shroud_ring', shroudGeo, matCastIron));
    shroudRing.position.set(0, L.axleY, L.rotorZ);
    animGroup.add(shroudRing);
    shroudGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        makeStrutBetween(
            `gen_shroud_brace_${k + 1}`,
            [cx * (L.rStator * 0.88), L.axleY + cy * (L.rStator * 0.88), L.statorZ + halfLen - 0.04 * S],
            [cx * (L.rRotor + 0.055 * S), L.axleY + cy * (L.rRotor + 0.055 * S), L.rotorZ],
            0.018 * S,
            matSteel,
            { embed: 0.018 * S, parent: animGroup }
        );
    }

    // 4. Rear Exciter Fan (gear_pivot, Z-axis) for Back-3/4 Polish
    makeStrutBetween(
        'gen_rear_drive_shaft',
        [0, L.axleY, L.statorZ - halfLen + 0.06 * S],
        [0, L.axleY, L.rearRotorZ - 0.03 * S],
        0.058 * S,
        matSteel,
        { embed: 0.02 * S, parent: animGroup }
    );

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.rearRotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rearHubGeo = makeLatheProfile([[0, -0.05 * S], [0.085 * S, -0.05 * S], [0.085 * S, 0.05 * S], [0, 0.05 * S]], 12);
    rearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gen_rear_exciter_hub', rearHubGeo, matCopper));
    rearHubGeo.dispose();

    const rearBladeGeo = makeRoundedBox(0.046 * S, L.rRearFan * 0.82, 0.018 * S, 0.006 * S, 1, 2.4);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.rotation.z = ang;
        const rb = makeMesh(`gen_rear_fan_blade_${r + 1}`, rearBladeGeo, matRotor);
        rb.position.set(0, L.rRearFan * 0.54, 0);
        rb.rotation.y = -0.45;
        holder.add(rb);
        gearPivot.add(holder);
    }
    rearBladeGeo.dispose();

    const rearCageGeo = new THREE.TorusGeometry(L.rRearFan + 0.045 * S, 0.018 * S, 8, 22);
    const rearCage = makeMesh('gen_rear_fan_cage', rearCageGeo, matCastIron);
    rearCage.position.set(0, L.axleY, L.rearRotorZ);
    animGroup.add(rearCage);
    rearCageGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.16;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        makeStrutBetween(
            `gen_rear_cage_brace_${k + 1}`,
            [cx * (L.rStator * 0.72), L.axleY + cy * (L.rStator * 0.72), L.statorZ - halfLen + 0.04 * S],
            [cx * (L.rRearFan + 0.045 * S), L.axleY + cy * (L.rRearFan + 0.045 * S), L.rearRotorZ],
            0.015 * S,
            matSteel,
            { embed: 0.016 * S, parent: animGroup }
        );
    }

    // 5. Right-Side Operator Control Console (+X Hero Asymmetry)
    const consoleBox = markNamedPart(makeMesh(
        'gen_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 2, 2.5)),
        matCasing
    ));
    consoleBox.position.set(L.consoleX, L.baseH + L.consoleH * 0.5 - 0.008 * S, L.consoleZ);
    animGroup.add(consoleBox);

    const screenBezel = makeMesh(
        'gen_screen_bezel',
        makeRecessedPanel(0.28 * S, 0.24 * S, 0.04 * S, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }),
        matCastIron
    );
    screenBezel.position.set(L.consoleX, L.baseH + 0.36 * S, L.consoleZ + L.consoleD * 0.5 + 0.012 * S);
    animGroup.add(screenBezel);

    mountSurfaceDecal('gen_telemetry_screen', consoleBox, matScreen, [0.22 * S, 0.18 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.016 * S, parent: animGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.036 * S], [L.rDial * 0.94, 0.044 * S], [0, 0.044 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialRimGeo = new THREE.TorusGeometry(L.rDial * 0.96, 0.010 * S, 8, 16);
    for (const [idx, dx] of [-0.095 * S, 0.095 * S].entries()) {
        const dialMesh = makeMesh(`gen_analog_dial_${idx + 1}`, dialGeo, matCastIron);
        dialMesh.position.set(L.consoleX + dx, L.baseH + 0.58 * S, L.consoleZ + L.consoleD * 0.5 - 0.008 * S);
        animGroup.add(dialMesh);

        const dialRim = makeMesh(`gen_dial_bezel_${idx + 1}`, dialRimGeo, matSteel);
        dialRim.position.set(L.consoleX + dx, L.baseH + 0.58 * S, L.consoleZ + L.consoleD * 0.5 + 0.036 * S);
        animGroup.add(dialRim);

        mountSurfaceDecal(`gen_dial_face_${idx + 1}`, dialMesh, idx === 0 ? matDialA : matDialB, [L.rDial * 1.68, L.rDial * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    dialGeo.dispose();
    dialRimGeo.dispose();

    const estopBase = makeMesh('gen_estop_collar', makeRoundedBox(0.08 * S, 0.08 * S, 0.035 * S, 0.010 * S, 1, 2.5), matCastIron);
    estopBase.position.set(L.consoleX + 0.09 * S, L.baseH + 0.15 * S, L.consoleZ + L.consoleD * 0.5 + 0.012 * S);
    const estopCap = makeMesh('gen_estop_button', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.032 * S, 0.025 * S], [0.028 * S, 0.042 * S], [0, 0.046 * S]], 12), matDanger);
    estopCap.rotation.x = Math.PI * 0.5;
    estopCap.position.set(L.consoleX + 0.09 * S, L.baseH + 0.15 * S, L.consoleZ + L.consoleD * 0.5 + 0.024 * S);
    animGroup.add(estopBase, estopCap);

    mountSurfaceDecal('gen_hazard_stencil', consoleBox, matHazard, [0.36 * S, 0.16 * S], {
        face: '+x', offsetUV: [0, -0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    for (const [idx, cy] of [L.baseH + 0.24 * S, L.baseH + 0.52 * S].entries()) {
        makeStrutBetween(
            `gen_console_conduit_${idx + 1}`,
            [L.rStator * 0.88, cy, L.consoleZ],
            [L.consoleX - L.consoleW * 0.45, cy, L.consoleZ],
            0.032 * S,
            matRubber,
            { embed: 0.03 * S, parent: animGroup }
        );
    }

    // 6. Left-Side Pipe Manifold, Flanged Ports & Brass Shutoff Valve (-X Hero Asymmetry)
    const manifoldBlock = markNamedPart(makeMesh(
        'gen_intake_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.56 * S, 0.024 * S, 2, 2.5)),
        matCastIron
    ));
    manifoldBlock.position.set(-0.56 * S, L.axleY - 0.12 * S, L.statorZ);
    animGroup.add(manifoldBlock);

    for (const [idx, mz] of [L.statorZ + 0.16 * S, L.statorZ - 0.16 * S].entries()) {
        makeStrutBetween(
            `gen_manifold_feed_${idx + 1}`,
            [-0.48 * S, L.axleY - 0.12 * S, mz],
            [-0.36 * S, L.axleY - 0.12 * S, mz],
            0.075 * S,
            matCastIron,
            { embed: 0.04 * S, parent: animGroup }
        );
    }

    const flangeGeo = makeLatheProfile([
        [0.07 * S, 0], [0.14 * S, 0], [0.14 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.18 * S], [0.07 * S, 0.18 * S]
    ], 16);
    for (const [idx, pz] of [L.statorZ + 0.18 * S, L.statorZ - 0.18 * S].entries()) {
        const portMesh = makeMesh(`gen_pipe_flange_${idx === 0 ? 'a' : 'b'}`, flangeGeo, matSteel);
        portMesh.rotation.z = Math.PI * 0.5;
        portMesh.position.set(-0.66 * S, L.axleY - 0.12 * S, pz);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    makeStrutBetween(
        'gen_valve_stem',
        [-0.58 * S, L.axleY + 0.04 * S, L.statorZ],
        [-0.78 * S, L.axleY + 0.04 * S, L.statorZ],
        0.026 * S,
        matSteel,
        { embed: 0.02 * S, parent: animGroup }
    );

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.78 * S, L.axleY + 0.04 * S, L.statorZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 18);
    vRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('gen_valve_wheel_rim', vRimGeo, matValveBrass));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(0.020 * S, L.rValve * 1.92, 0.022 * S, 0.006 * S, 1, 2.5);
    const vSpoke1 = makeMesh('gen_valve_spoke_1', vSpokeGeo, matCastIron);
    const vSpoke2 = makeMesh('gen_valve_spoke_2', vSpokeGeo, matCastIron);
    vSpoke2.rotation.x = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    vSpokeGeo.dispose();

    // 7. Conditional High-Voltage Transformer Bank & Exhaust Muffler Stack
    let hvGroup = null;
    if (L.hasTransformerBank) {
        hvGroup = new THREE.Group();
        hvGroup.name = 'gen_hv_bank_group';
        animGroup.add(hvGroup);

        const hvY = L.axleY + L.rStator + 0.07 * S;
        const hvBox = markNamedPart(makeMesh(
            'gen_hv_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hvBoxW, L.hvBoxH, L.hvBoxD, 0.024 * S, 2, 2.5)),
            matCastIron
        ));
        hvBox.position.set(0, hvY, L.statorZ);
        hvGroup.add(hvBox);

        const insGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.03 * S], [0.042 * S, 0.05 * S],
            [0.062 * S, 0.075 * S], [0.040 * S, 0.10 * S], [0.058 * S, 0.125 * S],
            [0.038 * S, 0.15 * S], [0.054 * S, 0.175 * S], [0.034 * S, 0.20 * S],
            [0.048 * S, 0.225 * S], [0.030 * S, 0.25 * S], [0, 0.25 * S]
        ], 14);
        const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.035 * S], [0.018 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const insTopY = hvY + L.hvBoxH * 0.5 - 0.01 * S;
        for (const [idx, ix] of [-0.20 * S, 0, 0.20 * S].entries()) {
            const ins = makeMesh(`gen_hv_insulator_${idx + 1}`, insGeo, matPorcelain);
            ins.position.set(ix, insTopY, L.statorZ - 0.06 * S);
            const cap = makeMesh(`gen_hv_cap_${idx + 1}`, capGeo, matCopper);
            cap.position.set(ix, insTopY + 0.245 * S, L.statorZ - 0.06 * S);
            hvGroup.add(ins, cap);
        }
        insGeo.dispose();
        capGeo.dispose();

        makeStrutBetween(
            'gen_hv_copper_busbar',
            [-0.22 * S, insTopY + 0.275 * S, L.statorZ - 0.06 * S],
            [0.22 * S, insTopY + 0.275 * S, L.statorZ - 0.06 * S],
            0.016 * S,
            matCopper,
            { embed: 0.01 * S, parent: hvGroup }
        );

        // Rear-left vertical exhaust muffler stack (Macro Asymmetry)
        const stackX = -0.58 * S;
        const stackZ = -0.44 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.088 * S, 0.06 * S], [0.064 * S, 0.08 * S],
            [0.064 * S, 0.42 * S], [0.112 * S, 0.46 * S], [0.112 * S, 0.96 * S],
            [0.064 * S, 1.00 * S], [0.064 * S, 1.42 * S], [0.078 * S, 1.44 * S],
            [0.078 * S, 1.48 * S], [0, 1.48 * S]
        ], 16);
        const exhaustStack = markNamedPart(makeMesh('gen_exhaust_muffler_stack', stackGeo, matCastIron));
        exhaustStack.position.set(stackX, L.baseH - 0.01 * S, stackZ);
        hvGroup.add(exhaustStack);
        stackGeo.dispose();

        const rainCap = makeMesh('gen_exhaust_rain_cap', makeRoundedBox(0.16 * S, 0.022 * S, 0.16 * S, 0.008 * S, 1, 2.5), matSteel);
        rainCap.position.set(stackX, L.baseH + 1.49 * S, stackZ);
        rainCap.rotation.z = 0.22;
        hvGroup.add(rainCap);

        makeStrutBetween(
            'gen_exhaust_brace_low',
            [stackX, L.axleY - 0.08 * S, stackZ],
            [-0.36 * S, L.axleY - 0.08 * S, -0.34 * S],
            0.036 * S,
            matSteel,
            { embed: 0.03 * S, parent: hvGroup }
        );
        makeStrutBetween(
            'gen_exhaust_brace_high',
            [stackX, L.axleY + 0.34 * S, stackZ],
            [-0.28 * S, L.axleY + 0.34 * S, -0.32 * S],
            0.022 * S,
            matSteel,
            { embed: 0.02 * S, parent: hvGroup }
        );
    }

    // 8. Localized Status Beacon (<= 10% Emissive Accent)
    const beaconPos = L.hasTransformerBank
        ? [0.22 * S, L.axleY + L.rStator + L.hvBoxH + 0.02 * S, L.statorZ + 0.16 * S]
        : [L.consoleX, L.baseH + L.consoleH - 0.01 * S, L.consoleZ];

    const beaconBase = makeMesh(
        'gen_beacon_collar',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matCastIron
    );
    beaconBase.position.set(beaconPos[0], beaconPos[1], beaconPos[2]);
    const beaconDome = markNamedPart(makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(beaconPos[0], beaconPos[1] + 0.062 * S, beaconPos[2]);
    animGroup.add(beaconBase, beaconDome);

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.84 * S, L.axleY - 0.12 * S, L.statorZ + 0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.84 * S, L.axleY - 0.12 * S, L.statorZ - 0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, statorDrum, shroudRing], { name: 'col_generator_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleBox, { name: 'col_generator_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hvGroup) {
        addAutoCollider(hvGroup, { name: 'col_generator_hv_bank', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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