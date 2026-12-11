// Asset: conveyor_ore_sorter | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Industrial conveyor ore sorter with rotary head drum, side sprocket drive, overhead optical scanner, and asymmetric reject chute.

export const meta = {
    id: 'conveyor_ore_sorter',
    name: 'Conveyor Ore Sorter',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_processing'],
    sceneTags: ['conveyor', 'ore', 'sorter', 'mining', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'steel_foundry', 'copper_mine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollerCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasOverheadScanner: { type: 'boolean', group: 'structure', default: true },
        hasSideChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber Sorter',
            values: { colorway: 'industrial_amber', accentColor: '', rollerCount: 6, hasOverheadScanner: true, hasSideChute: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Short Belt',
            values: { colorway: 'steel_foundry', accentColor: '', rollerCount: 4, hasOverheadScanner: false, hasSideChute: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Roller Line',
            values: { colorway: 'copper_mine', accentColor: '', rollerCount: 8, hasOverheadScanner: true, hasSideChute: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Scanner',
            values: { colorway: 'industrial_amber', accentColor: '#00E5FF', rollerCount: 6, hasOverheadScanner: true, hasSideChute: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Chute Conveyor',
            values: { colorway: 'steel_foundry', accentColor: '#FF9E2C', rollerCount: 6, hasOverheadScanner: false, hasSideChute: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_ore_crusher', 'overhead_gantry_crane', 'smelter_furnace_unit', 'modular_conveyor_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'steel_foundry', 'copper_mine'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollerCount = clampInt(options.rollerCount, 4, 8, 6);
    const hasOverheadScanner = options.hasOverheadScanner !== undefined ? Boolean(options.hasOverheadScanner) : true;
    const hasSideChute = options.hasSideChute !== undefined ? Boolean(options.hasSideChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rollerCount, hasOverheadScanner, hasSideChute, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: {
            frame: '#D99429', iron: '#3A414A', gear: '#D4A24C',
            base: '#282D35', belt: '#23272E', oreRock: '#5C626E', oreRich: '#E5B24C', glow: '#00E5FF'
        },
        steel_foundry: {
            frame: '#47647D', iron: '#343A44', gear: '#B8C4D0',
            base: '#242830', belt: '#1F2329', oreRock: '#545B66', oreRich: '#52D1DC', glow: '#FF9E2C'
        },
        copper_mine: {
            frame: '#3B7366', iron: '#3E3836', gear: '#C87D4B',
            base: '#2A2726', belt: '#22201F', oreRock: '#635A55', oreRich: '#E08A48', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = (1.15 + rollerCount * 0.16) * S;
    const L = strictLayout({
        S,
        rollerCount,
        bedL,
        bedW: 0.86 * S,
        railW: 0.11 * S,
        railH: 0.22 * S,
        beltW: 0.66 * S,
        baseW: 1.08 * S,
        baseH: 0.14 * S,
        baseD: bedL * 0.86,
        beltY: 0.74 * S,
        beltTopY: 0.835 * S,
        frontRollerZ: bedL * 0.44,
        rearRollerZ: -bedL * 0.44,
        scanZ: 0.04 * S,
        chuteZ: 0.30 * S,
        gantryTopY: 1.50 * S,
        rDrum: 0.115 * S,
        rIdler: 0.062 * S,
        rGear: 0.24 * S,
        rGauge: 0.078 * S
    });

    const matFrame = makeMat('mat_sorter_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_sorter_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matGear = makeMat('mat_sorter_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matDrum = makeMat('mat_sorter_drum', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_sorter_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matBelt = makeMat('mat_sorter_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matOreRock = makeMat('mat_sorter_ore_rock', 'stone_mineral', {
        color: pal.oreRock, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matOreRich = makeMat('mat_sorter_ore_rich', 'metal_hardware', {
        color: pal.oreRich, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_sorter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_sorter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sorter_frame) matByName.mat_sorter_frame.color.set(p.frame);
        if (matByName.mat_sorter_iron) matByName.mat_sorter_iron.color.set(p.iron);
        if (matByName.mat_sorter_gear) matByName.mat_sorter_gear.color.set(p.gear);
        if (matByName.mat_sorter_base) matByName.mat_sorter_base.color.set(p.base);
        if (matByName.mat_sorter_ore_rich) matByName.mat_sorter_ore_rich.color.set(p.oreRich);
        if (matByName.mat_sorter_glow) {
            matByName.mat_sorter_glow.color.set(g);
            setDayEmissive(matByName.mat_sorter_glow, g, 0.35);
            setNightEmissive(matByName.mat_sorter_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('sorter_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`sorter_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const legH = L.beltY - L.baseH;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, legH + 0.04 * S, 0.13 * S, 0.018 * S, 2, 2.5));
    const legZPos = [L.rearRollerZ + 0.18 * S, L.frontRollerZ - 0.18 * S];
    const legX = L.bedW * 0.5 - L.railW * 0.5;
    for (const [zi, lz] of legZPos.entries()) {
        for (const sx of [-1, 1]) {
            const leg = makeMesh(`sorter_leg_${zi}_${sx > 0 ? 'l' : 'r'}`, legGeo, matIron);
            leg.position.set(sx * legX, L.baseH + legH * 0.5, lz);
            animGroup.add(leg);
        }
        makeStrutBetween(
            `sorter_cross_brace_${zi}`,
            [-legX, L.baseH + 0.18 * S, lz],
            [legX, L.beltY - 0.14 * S, lz],
            0.028 * S, matIron, { embed: 0.025 * S, parent: animGroup }
        );
    }
    legGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.bedL, 0.022 * S, 2, 2.5));
    const railL = markNamedPart(makeMesh('sorter_rail_l', railGeo, matFrame));
    railL.position.set(legX, L.beltY, 0);
    const railR = markNamedPart(makeMesh('sorter_rail_r', railGeo, matFrame));
    railR.position.set(-legX, L.beltY, 0);
    animGroup.add(railL, railR);
    railGeo.dispose();

    const sidePocketGeoL = makeRecessedPanel(0.036 * S, 0.12 * S, L.bedL * 0.56, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
    const pocketL = makeMesh('sorter_rail_recess_l', sidePocketGeoL, matIron);
    pocketL.position.set(L.bedW * 0.5 + 0.008 * S, L.beltY, 0);
    const sidePocketGeoR = makeRecessedPanel(0.036 * S, 0.12 * S, L.bedL * 0.56, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });
    const pocketR = makeMesh('sorter_rail_recess_r', sidePocketGeoR, matIron);
    pocketR.position.set(-(L.bedW * 0.5 + 0.008 * S), L.beltY, 0);
    animGroup.add(pocketL, pocketR);
    sidePocketGeoL.dispose();
    sidePocketGeoR.dispose();

    const beltDeck = markNamedPart(makeMesh('sorter_belt_deck', makeRoundedBox(L.beltW, 0.15 * S, L.bedL * 0.90, 0.02 * S, 2, 2.5), matBelt));
    beltDeck.position.set(0, L.beltY + 0.02 * S, 0);
    animGroup.add(beltDeck);

    const cleatGeo = makeRoundedBox(L.beltW * 0.88, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.6);
    const cleatCount = rollerCount + 2;
    for (let i = 0; i < cleatCount; i++) {
        const u = (i + 0.5) / cleatCount;
        const cz = L.rearRollerZ + 0.14 * S + u * (L.bedL * 0.74);
        const cleat = makeMesh(`sorter_belt_cleat_${i + 1}`, cleatGeo, matIron);
        cleat.position.set(0, L.beltTopY + 0.008 * S, cz);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const idlerGeo = makeLatheProfile([
        [0, -L.beltW * 0.52], [L.rIdler, -L.beltW * 0.52],
        [L.rIdler, L.beltW * 0.52], [0, L.beltW * 0.52]
    ], 12);
    idlerGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < rollerCount; i++) {
        const u = rollerCount > 1 ? i / (rollerCount - 1) : 0.5;
        const rz = L.rearRollerZ + u * (L.frontRollerZ - L.rearRollerZ - 0.18 * S);
        const idler = makeMesh(`sorter_idler_roller_${i + 1}`, idlerGeo, matDrum);
        idler.position.set(0, L.beltY - 0.055 * S, rz);
        animGroup.add(idler);
    }
    idlerGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beltY, L.frontRollerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -L.beltW * 0.51], [L.rDrum * 0.86, -L.beltW * 0.51], [L.rDrum, -L.beltW * 0.46],
        [L.rDrum, L.beltW * 0.46], [L.rDrum * 0.86, L.beltW * 0.51], [0, L.beltW * 0.51]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('sorter_head_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-(L.bedW * 0.5 + 0.095 * S), L.beltY, L.frontRollerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('sorter_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.065 * S], [0.08 * S, -0.065 * S], [0.08 * S, 0.065 * S], [0, 0.065 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('sorter_gear_hub', hubGeo, matIron));
    hubGeo.dispose();

    makeStrutBetween(
        'sorter_drive_axle',
        [-(L.bedW * 0.5 - 0.04 * S), L.beltY, L.frontRollerZ],
        [-(L.bedW * 0.5 + 0.11 * S), L.beltY, L.frontRollerZ],
        0.042 * S, matIron, { embed: 0.02 * S, parent: animGroup }
    );

    const motorGeo = makeLatheProfile([
        [0, -0.18 * S], [0.11 * S, -0.18 * S], [0.135 * S, -0.14 * S],
        [0.135 * S, 0.14 * S], [0.105 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    motorGeo.rotateX(Math.PI * 0.5);
    const motor = markNamedPart(makeMesh('sorter_drive_motor', motorGeo, matIron));
    motor.position.set(-(L.bedW * 0.5 + 0.14 * S), L.beltY - 0.02 * S, L.frontRollerZ - 0.36 * S);
    animGroup.add(motor);
    motorGeo.dispose();

    makeStrutBetween(
        'sorter_motor_mount',
        [-(L.bedW * 0.5 - 0.02 * S), L.beltY - 0.02 * S, L.frontRollerZ - 0.36 * S],
        [-(L.bedW * 0.5 + 0.12 * S), L.beltY - 0.02 * S, L.frontRollerZ - 0.36 * S],
        0.055 * S, matIron, { embed: 0.02 * S, parent: animGroup }
    );

    const dischargeApron = makeMesh('sorter_discharge_apron', makeRoundedBox(L.beltW * 0.96, 0.036 * S, 0.24 * S, 0.01 * S, 1, 2.5), matFrame);
    dischargeApron.position.set(0, L.beltY - 0.06 * S, L.bedL * 0.5 + 0.08 * S);
    dischargeApron.rotation.x = 0.34;
    animGroup.add(dischargeApron);

    const frontBumper = markNamedPart(makeMesh('sorter_front_bumper', makeRoundedBox(L.bedW + 0.06 * S, 0.14 * S, 0.09 * S, 0.016 * S, 2, 2.5), matIron));
    frontBumper.position.set(0, L.beltY - 0.14 * S, L.bedL * 0.5 - 0.03 * S);
    animGroup.add(frontBumper);

    const matHazard = makeCanvasDecal('mat_sorter_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6A817';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 32, h);
            ctx2d.lineTo(x + 32 + h * 0.7, 0);
            ctx2d.lineTo(x + h * 0.7, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128, transparent: false, roughness: 0.48 });
    mountSurfaceDecal('sorter_hazard_stripe', frontBumper, matHazard, [L.bedW * 0.88, 0.085 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hopperZ = L.rearRollerZ + 0.16 * S;
    const hopperBody = markNamedPart(makeMesh(
        'sorter_feed_hopper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.44 * S, 0.54 * S, 0.032 * S, 2, 2.4, 1.32)),
        matFrame
    ));
    hopperBody.position.set(0, L.beltTopY + 0.25 * S, hopperZ);
    animGroup.add(hopperBody);

    const hopperRim = makeMesh('sorter_hopper_rim', makeRoundedBox(1.02 * S, 0.065 * S, 0.76 * S, 0.018 * S, 2, 2.5), matIron);
    hopperRim.position.set(0, L.beltTopY + 0.48 * S, hopperZ);
    animGroup.add(hopperRim);

    const hopperThroat = makeMesh('sorter_hopper_throat', makeRoundedBox(0.84 * S, 0.04 * S, 0.58 * S, 0.012 * S, 1, 2.6), matBase);
    hopperThroat.position.set(0, L.beltTopY + 0.505 * S, hopperZ);
    animGroup.add(hopperThroat);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `sorter_hopper_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.beltY + 0.04 * S, hopperZ],
            [sx * 0.34 * S, L.beltTopY + 0.18 * S, hopperZ],
            0.036 * S, matIron, { embed: 0.025 * S, parent: animGroup }
        );
    }

    const oreCount = rollerCount + 1;
    for (let i = 0; i < oreCount; i++) {
        const isRich = i % 2 === 0;
        const rOre = (0.052 + rand() * 0.026) * S;
        const oreGeo = makeFaceted(makeSmoothBlob(rOre, {
            wSeg: 8, hSeg: 6, amp: 0.26, freq: 2.2,
            scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 101 + i * 17
        }));
        const ore = makeMesh(`sorter_ore_chunk_${i + 1}`, oreGeo, isRich ? matOreRich : matOreRock);
        if (i < 2) {
            ore.position.set((i === 0 ? -0.18 : 0.16) * S, L.beltTopY + 0.53 * S, hopperZ + (i === 0 ? -0.06 : 0.08) * S);
        } else {
            const u = (i - 1.5) / (oreCount - 1.5);
            const oz = hopperZ + 0.36 * S + u * (L.frontRollerZ - hopperZ - 0.50 * S);
            const ox = (rand() - 0.5) * L.beltW * 0.56;
            ore.position.set(ox, L.beltTopY + rOre * 0.55, oz);
        }
        ore.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(ore);
        oreGeo.dispose();
    }

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S],
        [0.105 * S, 0.035 * S], [0.105 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`sorter_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bedW * 0.5 - 0.02 * S), L.beltY - 0.02 * S, hopperZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasOverheadScanner) {
        const pillarH = L.gantryTopY - L.baseH;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, pillarH, 0.18 * S, 0.02 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const pillar = markNamedPart(makeMesh(`sorter_gantry_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matIron));
            pillar.position.set(sx * (L.bedW * 0.5 + 0.055 * S), L.baseH + pillarH * 0.5, L.scanZ);
            animGroup.add(pillar);
        }
        pillarGeo.dispose();

        const bridge = markNamedPart(makeMesh(
            'sorter_scanner_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.28 * S, 0.25 * S, 0.42 * S, 0.032 * S, 2, 2.5)),
            matFrame
        ));
        bridge.position.set(0, L.gantryTopY + 0.05 * S, L.scanZ);
        animGroup.add(bridge);

        const emitterBay = makeMesh(
            'sorter_emitter_bay',
            makeRecessedPanel(0.58 * S, 0.075 * S, 0.22 * S, 0.04 * S, 0.04 * S, 0.008 * S, { upAxis: '-y' }),
            matIron
        );
        emitterBay.position.set(0, L.gantryTopY - 0.095 * S, L.scanZ);
        animGroup.add(emitterBay);

        const scanBar = makeMesh('sorter_laser_bar', makeRoundedBox(0.46 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5), matGlow, false);
        scanBar.position.set(0, L.gantryTopY - 0.115 * S, L.scanZ);
        const scanLens = makeMesh('sorter_scanner_lens', makeRoundedBox(0.50 * S, 0.016 * S, 0.14 * S, 0.004 * S, 1, 2.5), matGlass, false);
        scanLens.position.set(0, L.gantryTopY - 0.132 * S, L.scanZ);
        animGroup.add(scanBar, scanLens);

        const beaconBase = makeMesh(
            'sorter_beacon_base',
            makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12),
            matIron
        );
        beaconBase.position.set(0.36 * S, L.gantryTopY + 0.165 * S, L.scanZ);
        const beaconDome = makeMesh(
            'sorter_status_beacon',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.054 * S, 0.055 * S], [0.036 * S, 0.095 * S], [0, 0.11 * S]], 12),
            matGlow, false
        );
        beaconDome.position.set(0.36 * S, L.gantryTopY + 0.215 * S, L.scanZ);
        animGroup.add(beaconBase, beaconDome);

        const ventCap = makeMesh('sorter_roof_vent', makeRoundedBox(0.28 * S, 0.08 * S, 0.24 * S, 0.016 * S, 2, 2.5), matIron);
        ventCap.position.set(-0.26 * S, L.gantryTopY + 0.20 * S, L.scanZ);
        animGroup.add(ventCap);

        const ctrlBox = markNamedPart(makeMesh(
            'sorter_control_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.42 * S, 0.30 * S, 0.022 * S, 2, 2.5)),
            matIron
        ));
        ctrlBox.position.set(-(L.bedW * 0.5 + 0.20 * S), L.beltY + 0.34 * S, L.scanZ);
        animGroup.add(ctrlBox);

        const matScreen = makeCanvasDecal('mat_sorter_telemetry', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('ORE SCAN', 28, 56, w - 56);
            for (let b = 0; b < 5; b++) {
                const bh = 38 + ((b * 37) % 86);
                ctx2d.fillStyle = b % 2 === 0 ? glowHex : '#FF9E2C';
                ctx2d.fillRect(28 + b * 40, h - 34 - bh, 26, bh);
            }
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('sorter_telemetry_screen', ctrlBox, matScreen, [0.16 * S, 0.18 * S], {
            face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.025 * S], [L.rGauge, -0.025 * S], [L.rGauge, 0.025 * S], [0, 0.025 * S]
        ], 16);
        gaugeBodyGeo.rotateZ(Math.PI * 0.5);
        const gaugeHousing = makeMesh('sorter_pressure_gauge_body', gaugeBodyGeo, matGear);
        gaugeHousing.position.set(-(L.bedW * 0.5 + 0.31 * S), L.beltY + 0.42 * S, L.scanZ);
        animGroup.add(gaugeHousing);
        gaugeBodyGeo.dispose();

        const matGauge = makeCanvasDecal('mat_sorter_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.0 });
        mountSurfaceDecal('sorter_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const diverterPivot = markNamedPart(mountPivotAtLocal('diverter_pivot', animGroup, [-(L.beltW * 0.46), L.beltTopY + 0.09 * S, L.scanZ + 0.16 * S], {
            role: 'diverter_gate', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const diverterArm = makeMesh('sorter_diverter_paddle', makeRoundedBox(0.46 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGear);
        diverterArm.position.set(0.22 * S, 0, 0);
        diverterPivot.add(diverterArm);
    }

    if (hasSideChute) {
        const chuteX = L.bedW * 0.5 + 0.20 * S;
        const chuteBase = markNamedPart(makeMesh('sorter_side_chute', makeRoundedBox(0.46 * S, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.5), matFrame));
        chuteBase.position.set(chuteX, L.beltY - 0.05 * S, L.chuteZ);
        chuteBase.rotation.z = -0.44;
        animGroup.add(chuteBase);

        const wallGeo = makeRoundedBox(0.46 * S, 0.11 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const wall = makeMesh(`sorter_chute_wall_${sz > 0 ? 'f' : 'b'}`, wallGeo, matIron);
            wall.position.set(chuteX, L.beltY + 0.01 * S, L.chuteZ + sz * 0.155 * S);
            wall.rotation.z = -0.44;
            animGroup.add(wall);
        }
        wallGeo.dispose();

        makeStrutBetween(
            'sorter_chute_brace',
            [legX, L.baseH + 0.16 * S, L.chuteZ],
            [chuteX + 0.10 * S, L.beltY - 0.12 * S, L.chuteZ],
            0.032 * S, matIron, { embed: 0.025 * S, parent: animGroup }
        );

        const binX = L.bedW * 0.5 + 0.44 * S;
        const binBody = markNamedPart(makeMesh(
            'sorter_collect_bin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.42 * S, 0.48 * S, 0.028 * S, 2, 2.4, 1.12)),
            matIron
        ));
        binBody.position.set(binX, 0.21 * S, L.chuteZ);
        animGroup.add(binBody);

        const binOreGeo = makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.0, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.1, seed: 303 }));
        for (let k = 0; k < 2; k++) {
            const sortedOre = makeMesh(`sorter_bin_ore_${k + 1}`, binOreGeo, matOreRich);
            sortedOre.position.set(binX + (k === 0 ? -0.07 : 0.08) * S, 0.42 * S, L.chuteZ + (k === 0 ? -0.06 : 0.07) * S);
            sortedOre.rotation.set(0.2, k * 1.4, -0.15);
            animGroup.add(sortedOre);
        }
        binOreGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.bedW * 0.5 + 0.13 * S), L.beltY - 0.02 * S, hopperZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bedW * 0.5 + 0.13 * S, L.beltY - 0.02 * S, hopperZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, railL, railR, beltDeck, hopperBody], {
        name: 'col_conveyor_main', type: 'box', parentNode: animGroup, layer: 'mechanism'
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