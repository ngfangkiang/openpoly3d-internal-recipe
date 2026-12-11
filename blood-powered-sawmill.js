// Asset: blood_powered_sawmill | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Crimson-ichor alchemical sawmill with spinning circular blade, brass flywheel, and glass blood reactor.

export const meta = {
    id: 'blood_powered_sawmill',
    name: 'Blood-Powered Sawmill',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'sawmill_workstation'],
    sceneTags: ['sawmill', 'steampunk', 'alchemy', 'blood', 'machinery', 'industrial', 'gothic', 'saw'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'gilded_alchemy', 'obsidian_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 10, max: 22, step: 2 },
        hasBladeGuard: { type: 'boolean', group: 'structure', default: true },
        hasTimberLog: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Iron Mill', values: { colorway: 'crimson_iron', accentColor: '', teethCount: 16, hasBladeGuard: true, hasTimberLog: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Frame Saw', values: { colorway: 'obsidian_forge', accentColor: '', teethCount: 10, hasBladeGuard: false, hasTimberLog: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 22-Tooth Rig', values: { colorway: 'gilded_alchemy', accentColor: '', teethCount: 22, hasBladeGuard: true, hasTimberLog: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Blood Surge', values: { colorway: 'crimson_iron', accentColor: '#FF2A55', teethCount: 16, hasBladeGuard: true, hasTimberLog: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Blade Mill', values: { colorway: 'gilded_alchemy', accentColor: '#FF6A2B', teethCount: 18, hasBladeGuard: false, hasTimberLog: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crimson_ichor_pump', 'brass_log_crane', 'alchemical_boiler_vat', 'gothic_conveyor_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_iron', 'gilded_alchemy', 'obsidian_forge'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 22, 16);
    const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
    const hasTimberLog = options.hasTimberLog !== undefined ? Boolean(options.hasTimberLog) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasBladeGuard, hasTimberLog, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_iron: { iron: '#353A44', brass: '#CFA049', steel: '#B9C4CE', plinth: '#4A4E57', wood: '#7C4F2C', bark: '#52341D', ichor: '#B8142E', glow: '#FF2A55' },
        gilded_alchemy: { iron: '#3F3642', brass: '#E2B456', steel: '#CAD2DA', plinth: '#55505C', wood: '#8B5A32', bark: '#5C3A21', ichor: '#C41E3A', glow: '#FF5E3A' },
        obsidian_forge: { iron: '#272B33', brass: '#A98245', steel: '#9EAAB6', plinth: '#3B3F47', wood: '#694225', bark: '#462C18', ichor: '#9E0F2A', glow: '#E62248' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.92 * S,
        plinthH: 0.16 * S,
        plinthD: 1.56 * S,
        tableW: 1.18 * S,
        tableH: 0.14 * S,
        tableD: 1.32 * S,
        tableY: 0.72 * S,
        tableX: -0.18 * S,
        axleY: 0.74 * S,
        axleZ: -0.06 * S,
        bladeX: -0.18 * S,
        rBlade: 0.44 * S,
        rGear: 0.34 * S,
        gearX: -0.84 * S,
        tankX: 0.56 * S,
        tankZ: -0.22 * S,
        rTank: 0.25 * S,
        tankBotY: 0.34 * S,
        tankH: 0.88 * S,
        rPipe: 0.044 * S,
        rLog: 0.145 * S,
        rValve: 0.15 * S,
        hasBladeGuard,
        hasTimberLog
    });

    const matPlinth = makeMat('mat_saw_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04 });
    const matIron = makeMat('mat_saw_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrassSpin = makeMat('mat_saw_brass_spin', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBrassValve = makeMat('mat_saw_brass_valve', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matWood = makeMat('mat_saw_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matBark = makeMat('mat_saw_bark', 'wood_natural', { color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matGlass = makeMat('mat_saw_glass', 'glass_clear', {
        color: '#D8EBF4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matIchor = makeMat('mat_saw_ichor', 'emissive_core', {
        color: pal.ichor, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_plinth) matByName.mat_saw_plinth.color.set(p.plinth);
        if (matByName.mat_saw_iron) matByName.mat_saw_iron.color.set(p.iron);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_brass_spin) matByName.mat_saw_brass_spin.color.set(p.brass);
        if (matByName.mat_saw_brass_valve) matByName.mat_saw_brass_valve.color.set(p.brass);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.steel);
        if (matByName.mat_saw_wood) matByName.mat_saw_wood.color.set(p.wood);
        if (matByName.mat_saw_bark) matByName.mat_saw_bark.color.set(p.bark);
        if (matByName.mat_saw_ichor) {
            matByName.mat_saw_ichor.color.set(p.ichor);
            setDayEmissive(matByName.mat_saw_ichor, g, 0.28);
            setNightEmissive(matByName.mat_saw_ichor, g, 1.45);
        }
    });

    // 1. Stone Plinth & Cast-Iron Anchor Hardware
    const plinth = markNamedPart(makeMesh('sawmill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const anchorGeo = makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.012 * S, 1, 2.6);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`sawmill_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matIron);
            pad.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.016 * S, sz * (L.plinthD * 0.41));
            const bolt = makeMesh(`sawmill_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.034 * S, sz * (L.plinthD * 0.41));
            animGroup.add(pad, bolt);
        }
    }
    anchorGeo.dispose();
    boltGeo.dispose();

    // 2. Heavy Saw Table Frame, Legs, Cross-Braces & Recessed Saw Bed
    const legH = L.tableY - L.plinthH;
    const legGeo = makeRoundedBox(0.13 * S, legH + 0.04 * S, 0.13 * S, 0.022 * S, 2, 2.5);
    const legOffsetsX = [L.tableX - L.tableW * 0.41, L.tableX + L.tableW * 0.41];
    const legOffsetsZ = [-L.tableD * 0.41, L.tableD * 0.41];
    for (const [ix, lx] of legOffsetsX.entries()) {
        for (const [iz, lz] of legOffsetsZ.entries()) {
            const leg = makeMesh(`sawmill_leg_${ix}_${iz}`, legGeo, matIron);
            leg.position.set(lx, L.plinthH + legH * 0.5, lz);
            animGroup.add(leg);
        }
    }
    legGeo.dispose();

    const lowerBody = markNamedPart(makeMesh('sawmill_gearbox_body', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.78, legH * 0.68, L.tableD * 0.56, 0.035 * S, 2, 2.55)), matIron));
    lowerBody.position.set(L.tableX, L.plinthH + legH * 0.40, L.axleZ);
    animGroup.add(lowerBody);

    const tableDeck = markNamedPart(makeMesh('sawmill_table_deck', bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.tableH, L.tableD, 0.12 * S, 0.032 * S, 0.014 * S, { upAxis: '+y' })), matIron));
    tableDeck.position.set(L.tableX, L.tableY, 0);
    animGroup.add(tableDeck);

    // Raised timber/brass throat cheeks flanking the saw blade slot (non-coplanar with table deck)
    const cheekGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.94 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`sawmill_throat_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(L.bladeX + sgn * 0.105 * S, L.tableY + L.tableH * 0.5 - 0.016 * S, L.axleZ);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Twin steel feed guide rails along Z
    const railGeo = makeRoundedBox(0.044 * S, 0.046 * S, L.tableD * 0.88, 0.010 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`sawmill_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matBrass);
        rail.position.set(L.tableX + sgn * 0.44 * S, L.tableY + L.tableH * 0.5 + 0.014 * S, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 3. Primary Rotary Saw Blade (rotor_pivot, spins around X)
    const axleShaftGeo = makeLatheProfile([[0, -0.78 * S], [0.052 * S, -0.78 * S], [0.052 * S, 0.24 * S], [0, 0.24 * S]], 12);
    axleShaftGeo.rotateZ(-Math.PI * 0.5);
    const axleShaft = makeMesh('sawmill_drive_axle', axleShaftGeo, matIron);
    axleShaft.position.set(L.bladeX, L.axleY, L.axleZ);
    animGroup.add(axleShaft);
    axleShaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.bladeX, L.axleY, L.axleZ], {
        role: 'saw_blade', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rBlade, L.rBlade * 0.83, 0.42), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('sawmill_circular_blade', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const bladeHubGeo = makeLatheProfile([[0, -0.052 * S], [0.125 * S, -0.052 * S], [0.14 * S, -0.032 * S], [0.14 * S, 0.032 * S], [0.125 * S, 0.052 * S], [0, 0.052 * S]], 14);
    bladeHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('sawmill_blade_hub', bladeHubGeo, matBrassSpin));
    bladeHubGeo.dispose();

    // Crimson lubrication studs around the saw blade hub (centered symmetrically on rotor_pivot)
    const studGeo = makeLatheProfile([[0, -0.026 * S], [0.022 * S, -0.026 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 8);
    studGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`sawmill_blade_stud_${i + 1}`, studGeo, matBrassSpin);
        stud.position.set(0, Math.sin(ang) * 0.22 * S, Math.cos(ang) * 0.22 * S);
        rotorPivot.add(stud);
    }
    studGeo.dispose();

    // 4. Side Crimson-Drive Flywheel Gear (gear_pivot on -X side, spins around X)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.axleY, L.axleZ], {
        role: 'drive_flywheel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.48), 0.095 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('sawmill_drive_flywheel', flywheelGeo, matBrassSpin)));
    flywheelGeo.dispose();

    const gearCapGeo = makeLatheProfile([[0, -0.078 * S], [0.11 * S, -0.078 * S], [0.11 * S, 0.078 * S], [0, 0.078 * S]], 12);
    gearCapGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('sawmill_flywheel_cap', gearCapGeo, matIron));
    gearCapGeo.dispose();

    // Bearing pillow block supporting the flywheel shaft
    const bearingBlock = makeMesh('sawmill_bearing_block', makeRoundedBox(0.14 * S, 0.20 * S, 0.22 * S, 0.022 * S, 2, 2.5), matIron);
    bearingBlock.position.set(L.gearX + 0.14 * S, L.axleY - 0.05 * S, L.axleZ);
    animGroup.add(bearingBlock);

    // 5. Blood-Power Glass Containment Reactor (Macro Asymmetric Focal Accent on +X/-Z)
    const tankCradle = markNamedPart(makeMesh('sawmill_tank_cradle', makeLatheProfile([
        [0, 0], [L.rTank * 1.18, 0], [L.rTank * 1.18, 0.07 * S], [L.rTank * 1.04, 0.12 * S], [L.rTank * 1.04, 0.22 * S], [0, 0.22 * S]
    ], 18), matIron));
    tankCradle.position.set(L.tankX, L.plinthH - 0.015 * S, L.tankZ);
    animGroup.add(tankCradle);

    const tankCapGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.12, 0.065 * S], [L.rTank * 0.96, 0.105 * S], [L.rTank * 0.56, 0.145 * S], [0, 0.145 * S]
    ], 18);
    const tankTopCap = markNamedPart(makeMesh('sawmill_tank_dome', tankCapGeo, matBrass));
    tankTopCap.position.set(L.tankX, L.tankBotY + L.tankH - 0.02 * S, L.tankZ);
    animGroup.add(tankTopCap);
    tankCapGeo.dispose();

    // Inner glowing crimson ichor column (opaque glossy emissive core inside glass)
    const ichorCol = markNamedPart(makeMesh('sawmill_ichor_core', makeLatheProfile([
        [0, 0], [L.rTank * 0.80, 0], [L.rTank * 0.82, L.tankH * 0.72], [L.rTank * 0.76, L.tankH * 0.78], [0, L.tankH * 0.78]
    ], 16), matIchor, false));
    ichorCol.position.set(L.tankX, L.tankBotY + 0.02 * S, L.tankZ);
    animGroup.add(ichorCol);

    // Outer clear glass vessel cylinder (FrontSide, depthWrite: false)
    const tankGlass = markNamedPart(makeMesh('sawmill_tank_glass', makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, L.tankH], [0, L.tankH]
    ], 20), matGlass, false));
    tankGlass.position.set(L.tankX, L.tankBotY, L.tankZ);
    animGroup.add(tankGlass);

    // 4 vertical brass guard cages around the blood vessel
    const ribGeo = makeRoundedBox(0.036 * S, L.tankH + 0.06 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`sawmill_tank_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(L.tankX + Math.cos(ang) * (L.rTank + 0.024 * S), L.tankBotY + L.tankH * 0.5, L.tankZ + Math.sin(ang) * (L.rTank + 0.024 * S));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Overhead crimson-ichor siphon pipe feeding from tank dome to drive gearbox & saw trough
    const siphonPipe = markNamedPart(makeMesh('sawmill_siphon_pipe', makeTaperedTube([
        [L.tankX, L.tankBotY + L.tankH + 0.04 * S, L.tankZ],
        [L.tankX - 0.10 * S, L.tankBotY + L.tankH + 0.22 * S, L.tankZ],
        [L.bladeX + 0.28 * S, L.tankBotY + L.tankH + 0.16 * S, L.axleZ - 0.18 * S],
        [L.bladeX + 0.26 * S, L.tableY + 0.02 * S, L.axleZ - 0.18 * S]
    ], L.rPipe, 18, 10), matBrass));
    animGroup.add(siphonPipe);

    // Lower return drain conduit connecting gearbox sump back to the blood reactor base
    const returnPipe = makeMesh('sawmill_return_conduit', makeTaperedTube([
        [L.tableX + 0.34 * S, L.plinthH + 0.18 * S, L.axleZ - 0.16 * S],
        [L.tankX - 0.18 * S, L.plinthH + 0.18 * S, L.tankZ],
        [L.tankX - 0.06 * S, L.tankBotY + 0.06 * S, L.tankZ]
    ], L.rPipe * 0.85, 14, 10), matIron);
    animGroup.add(returnPipe);

    // 6. Front Control Console, Circular Pressure Gauge & Status Beacon (+Z)
    const consoleBox = markNamedPart(makeMesh('sawmill_control_console', bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.42 * S, 0.32 * S, 0.045 * S, 0.03 * S, 0.012 * S, { upAxis: '+z' })), matIron));
    consoleBox.position.set(L.tankX, L.plinthH + 0.20 * S, 0.42 * S);
    animGroup.add(consoleBox);

    const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.125 * S, 0], [0.125 * S, 0.045 * S], [0.112 * S, 0.055 * S], [0, 0.055 * S]], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('sawmill_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.tankX, L.plinthH + 0.24 * S, 0.575 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_saw_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B161C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8D5B7';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF2A55';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.fillStyle = '#F5E6C8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
        ctx2d.strokeStyle = '#FFF2D6';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#CFA049';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('sawmill_pressure_gauge', gaugeBody, matGauge, [0.185 * S, 0.185 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh('sawmill_beacon_base', makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12), matBrass);
    beaconBase.position.set(L.tankX + 0.12 * S, L.plinthH + 0.40 * S, 0.42 * S);
    const beaconDome = makeMesh('sawmill_status_beacon', new THREE.SphereGeometry(0.055 * S, 12, 10), matIchor, false);
    beaconDome.position.set(L.tankX + 0.12 * S, L.plinthH + 0.465 * S, 0.42 * S);
    animGroup.add(beaconBase, beaconDome);

    // 7. Rear Cooling Manifold & Stencil Plate (Back-3/4 Polish on -Z)
    const rearManifold = markNamedPart(makeMesh('sawmill_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.44 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matIron));
    rearManifold.position.set(L.tableX, L.plinthH + 0.25 * S, -L.tableD * 0.40);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sawmill_cooling_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(L.tableX, L.plinthH + 0.12 * S + f * 0.088 * S, -L.tableD * 0.40 - 0.115 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_saw_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#CFA049';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8D5B7';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ICHOR MILL', w * 0.5, h * 0.48, w * 0.82);
        ctx2d.fillStyle = '#FF2A55';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('sawmill_rear_stencil', consoleBox, matStencil, [0.34 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Flanged Side Pipe Ports (-X and +X)
    const flangeGeo = makeLatheProfile([[0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S], [0.11 * S, 0.038 * S], [0.11 * S, 0.16 * S], [0.075 * S, 0.16 * S]], 14);
    const portLeft = makeMesh('sawmill_pipe_port_a', flangeGeo, matIron);
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(L.tableX - L.tableW * 0.44, L.plinthH + 0.24 * S, L.axleZ);
    const portRight = makeMesh('sawmill_pipe_port_b', flangeGeo, matIron);
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.tankX + L.rTank * 0.92, L.plinthH + 0.24 * S, L.tankZ);
    animGroup.add(portLeft, portRight);
    flangeGeo.dispose();

    // 9. Structure Knob A: Overhead Blade Guard Arch & Top Pressure Valve Wheel
    if (hasBladeGuard) {
        const guardArch = markNamedPart(makeMesh('sawmill_blade_guard', makeTaperedTube([
            [L.bladeX, L.axleY + 0.06 * S, L.axleZ - L.rBlade * 1.12],
            [L.bladeX, L.axleY + L.rBlade * 0.96, L.axleZ - L.rBlade * 0.68],
            [L.bladeX, L.axleY + L.rBlade * 1.18, L.axleZ],
            [L.bladeX, L.axleY + L.rBlade * 0.94, L.axleZ + L.rBlade * 0.72]
        ], 0.056 * S, 18, 10, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] }), matIron));
        animGroup.add(guardArch);

        const guardPost = makeStrutBetween('sawmill_guard_stanchion',
            [L.bladeX, L.tableY + 0.04 * S, L.axleZ - L.rBlade * 1.12],
            [L.bladeX, L.axleY + 0.14 * S, L.axleZ - L.rBlade * 1.12],
            0.042 * S, matBrass, { embed: 0.025 * S, parent: animGroup }
        );
        markNamedPart(guardPost);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.tankX, L.tankBotY + L.tankH + 0.175 * S, L.tankZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const valveStem = makeMesh('sawmill_valve_stem', makeLatheProfile([[0, -0.07 * S], [0.032 * S, -0.07 * S], [0.032 * S, 0.025 * S], [0, 0.025 * S]], 10), matIron);
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
        valveRimGeo.rotateX(Math.PI * 0.5);
        const valveRim = makeMesh('sawmill_valve_rim', valveRimGeo, matBrassValve);
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6);
        const sp1 = makeMesh('sawmill_valve_spoke_1', spokeGeo, matIron);
        const sp2 = makeMesh('sawmill_valve_spoke_2', spokeGeo, matIron);
        sp2.rotation.y = Math.PI * 0.5;
        spokeGeo.dispose();
        valvePivot.add(valveStem, valveRim, sp1, sp2);
    }

    // 10. Structure Knob B: Timber Log & Wooden Feed Sled on Rails
    if (hasTimberLog) {
        const sled = markNamedPart(makeMesh('sawmill_feed_sled', makeRoundedBox(0.94 * S, 0.048 * S, 0.36 * S, 0.012 * S, 1, 2.5), matWood));
        sled.position.set(L.tableX, L.tableY + L.tableH * 0.5 + 0.048 * S, 0.44 * S);
        animGroup.add(sled);

        const logGeo = makeLatheProfile([
            [0, -0.26 * S], [L.rLog * 0.94, -0.26 * S], [L.rLog, -0.18 * S],
            [L.rLog * 0.97, 0.0], [L.rLog * 1.02, 0.16 * S], [L.rLog * 0.92, 0.26 * S], [0, 0.26 * S]
        ], 14);
        logGeo.rotateX(Math.PI * 0.5);
        const timberLog = markNamedPart(makeMesh('sawmill_timber_log', logGeo, matBark));
        timberLog.position.set(L.bladeX + 0.02 * S, L.tableY + L.tableH * 0.5 + 0.068 * S + L.rLog * 0.92, 0.44 * S);
        animGroup.add(timberLog);
        logGeo.dispose();

        const cutFaceGeo = makeLatheProfile([[0, 0], [L.rLog * 0.82, 0], [L.rLog * 0.82, 0.018 * S], [0, 0.018 * S]], 14);
        cutFaceGeo.rotateX(Math.PI * 0.5);
        const cutFace = makeMesh('sawmill_log_endgrain', cutFaceGeo, matWood);
        cutFace.position.set(L.bladeX + 0.02 * S, L.tableY + L.tableH * 0.5 + 0.068 * S + L.rLog * 0.92, 0.695 * S);
        animGroup.add(cutFace);
        cutFaceGeo.dispose();

        const clampGeo = makeRoundedBox(0.055 * S, 0.15 * S, 0.075 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const clampJaw = makeMesh(`sawmill_log_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
            clampJaw.position.set(L.bladeX + 0.02 * S + sgn * (L.rLog + 0.022 * S), L.tableY + L.tableH * 0.5 + 0.12 * S, 0.44 * S);
            animGroup.add(clampJaw);
        }
        clampGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.tableX - L.tableW * 0.44 - 0.16 * S, L.plinthH + 0.24 * S, L.axleZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.tankX + L.rTank * 0.92 + 0.16 * S, L.plinthH + 0.24 * S, L.tankZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, lowerBody, tableDeck, consoleBox], { name: 'col_sawmill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([tankCradle, tankGlass, tankTopCap], { name: 'col_sawmill_tank', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_sawmill_blade', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}