// Asset: yuri_slave_miner_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Tracked mobile mining refinery with concentric helical auger drill, ore crusher hopper & psychic beacon

export const meta = {
    id: 'yuri_slave_miner_drill',
    name: 'Yuri Slave Miner Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mining_drill'],
    sceneTags: ['drill', 'miner', 'harvester', 'refinery', 'factory', 'machinery', 'industrial', 'tracked'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yuri_purple', options: ['yuri_purple', 'iron_foundry', 'hazard_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasPsychicTower: { type: 'boolean', group: 'structure', default: true },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Yuri Psychic Miner',
            values: { colorway: 'yuri_purple', accentColor: '', fluteCount: 3, hasPsychicTower: true, hasSideSkirts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Foundry Auger',
            values: { colorway: 'iron_foundry', accentColor: '', fluteCount: 2, hasPsychicTower: false, hasSideSkirts: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Flute Refinery',
            values: { colorway: 'hazard_ochre', accentColor: '', fluteCount: 4, hasPsychicTower: true, hasSideSkirts: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Drill Rig',
            values: { colorway: 'yuri_purple', accentColor: '#FF3B6B', fluteCount: 3, hasPsychicTower: true, hasSideSkirts: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Tunnel Borer',
            values: { colorway: 'iron_foundry', accentColor: '#00E5FF', fluteCount: 4, hasPsychicTower: false, hasSideSkirts: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ore_crusher_conveyor', 'psychic_refinery_silo', 'heavy_mining_crawler', 'industrial_smelter_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yuri_purple', 'iron_foundry', 'hazard_ochre'], 'yuri_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteCount = clampInt(options.fluteCount, 2, 4, 3);
    const hasPsychicTower = options.hasPsychicTower !== undefined ? Boolean(options.hasPsychicTower) : true;
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteCount, hasPsychicTower, hasSideSkirts, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        yuri_purple: {
            armor: '#5C3A6E',
            trim: '#D4A24C',
            iron: '#323842',
            drill: '#B8C4D0',
            track: '#23272E',
            ore: '#C98A32',
            glow: '#FF3B6B',
            glass: '#8FD3F4'
        },
        iron_foundry: {
            armor: '#4A5260',
            trim: '#C49A45',
            iron: '#2A3038',
            drill: '#CFD9E3',
            track: '#20242A',
            ore: '#B8762C',
            glow: '#FF9E2C',
            glass: '#7CC6E8'
        },
        hazard_ochre: {
            armor: '#C48B2B',
            trim: '#3A414A',
            iron: '#2E343C',
            drill: '#C2CDD8',
            track: '#22262C',
            ore: '#9E58B8',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.yuri_purple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fluteCount,
        hasPsychicTower,
        hasSideSkirts,
        rTrackWheel: 0.24 * S,
        trackBeltW: 0.34 * S,
        trackBeltThick: 0.045 * S,
        trackY: 0.285 * S,
        trackZFront: 0.72 * S,
        trackZRear: -0.92 * S,
        trackOffsetX: 0.86 * S,
        hullW: 1.38 * S,
        hullH: 0.68 * S,
        hullD: 1.88 * S,
        hullY: 0.62 * S,
        hullZ: -0.10 * S,
        upperW: 1.18 * S,
        upperH: 0.48 * S,
        upperD: 1.44 * S,
        upperY: 1.14 * S,
        upperZ: -0.24 * S,
        drillAxisY: 0.72 * S,
        drillMountZ: 0.86 * S,
        drillLen: 1.24 * S,
        rDrillBase: 0.38 * S,
        rDrillTip: 0.045 * S,
        rGear: 0.44 * S,
        portX: 0.82 * S,
        portY: 0.82 * S,
        portZ: -0.58 * S,
        rFlange: 0.14 * S,
        rGaugeCap: 0.115 * S
    });

    const matArmor = makeMat('mat_miner_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.34,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_miner_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matIron = makeMat('mat_miner_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.48,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matDrill = makeMat('mat_miner_drill', 'metal_hardware', {
        color: pal.drill,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGear = makeMat('mat_miner_gear', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matTrack = makeMat('mat_miner_track', 'secondary_trim', {
        color: pal.track,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matOre = makeMat('mat_miner_ore', 'stone_mineral', {
        color: pal.ore,
        roughness: 0.84,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_miner_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.68,
        depthWrite: false
    });
    const matGlow = makeMat('mat_miner_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yuri_purple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_miner_armor) matByName.mat_miner_armor.color.set(p.armor);
        if (matByName.mat_miner_trim) matByName.mat_miner_trim.color.set(p.trim);
        if (matByName.mat_miner_iron) matByName.mat_miner_iron.color.set(p.iron);
        if (matByName.mat_miner_drill) matByName.mat_miner_drill.color.set(p.drill);
        if (matByName.mat_miner_gear) matByName.mat_miner_gear.color.set(p.trim);
        if (matByName.mat_miner_ore) matByName.mat_miner_ore.color.set(p.ore);
        if (matByName.mat_miner_glow) {
            matByName.mat_miner_glow.color.set(g);
            setDayEmissive(matByName.mat_miner_glow, g, 0.34);
            setNightEmissive(matByName.mat_miner_glow, g, 1.55);
        }
    });

    // 1. Tracked Undercarriage & Axle Bridges
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trackAsm = buildTrackAssembly(
            `miner_track_${tag}`,
            animGroup,
            L.trackZFront,
            L.trackZRear,
            L.trackY,
            L.rTrackWheel,
            L.trackBeltW,
            L.trackBeltThick,
            18,
            matTrack,
            matIron
        );
        trackAsm.position.x = sgn * L.trackOffsetX;
        markNamedPart(trackAsm);

        const bogieGeo = makeRoundedBox(L.trackBeltW * 0.72, L.rTrackWheel * 1.15, (L.trackZFront - L.trackZRear) * 0.88, 0.03 * S, 2, 2.5);
        const bogie = makeMesh(`miner_bogie_beam_${tag}`, bogieGeo, matIron);
        bogie.position.set(sgn * L.trackOffsetX, L.trackY, (L.trackZFront + L.trackZRear) * 0.5);
        animGroup.add(bogie);
        bogieGeo.dispose();

        for (const zAx of [L.trackZFront * 0.72, -0.10 * S, L.trackZRear * 0.76]) {
            makeStrutBetween(
                `miner_axle_${tag}_${zAx > 0 ? 'f' : (zAx < -0.3 * S ? 'r' : 'm')}`,
                [sgn * (L.hullW * 0.42), L.trackY + 0.08 * S, zAx],
                [sgn * L.trackOffsetX, L.trackY, zAx],
                [0.075 * S, 0.075 * S],
                matIron,
                { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
            );
        }

        if (L.hasSideSkirts) {
            const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, (L.trackZFront - L.trackZRear) + 0.28 * S, 0.025 * S, 2, 2.5));
            const skirt = markNamedPart(makeMesh(`miner_armor_skirt_${tag}`, skirtGeo, matArmor));
            skirt.position.set(sgn * (L.trackOffsetX + L.trackBeltW * 0.52), L.trackY + 0.22 * S, (L.trackZFront + L.trackZRear) * 0.5);
            animGroup.add(skirt);
            skirtGeo.dispose();

            const outriggerGeo = makeRoundedBox(0.16 * S, 0.44 * S, 0.20 * S, 0.025 * S, 2, 2.5);
            const outrigger = makeMesh(`miner_outrigger_jack_${tag}`, outriggerGeo, matTrim);
            outrigger.position.set(sgn * (L.trackOffsetX + L.trackBeltW * 0.56), L.trackY + 0.02 * S, -0.74 * S);
            animGroup.add(outrigger);
            outriggerGeo.dispose();

            const padGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.26 * S, 0.015 * S, 1, 2.5);
            const pad = makeMesh(`miner_outrigger_pad_${tag}`, padGeo, matIron);
            pad.position.set(sgn * (L.trackOffsetX + L.trackBeltW * 0.56), 0.04 * S, -0.74 * S);
            animGroup.add(pad);
            padGeo.dispose();
        }
    }

    // 2. Main Armored Hull & Front Glacis
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, 2, 2.55, 0.94));
    const hullMesh = markNamedPart(makeMesh('miner_main_hull', hullGeo, matArmor));
    hullMesh.position.set(0, L.hullY, L.hullZ);
    animGroup.add(hullMesh);

    const chassisPlateGeo = makeRoundedBox(L.hullW * 0.92, 0.14 * S, L.hullD * 0.94, 0.03 * S, 2, 2.5);
    const chassisPlate = makeMesh('miner_belly_plate', chassisPlateGeo, matIron);
    chassisPlate.position.set(0, L.hullY - L.hullH * 0.5 + 0.04 * S, L.hullZ);
    animGroup.add(chassisPlate);
    chassisPlateGeo.dispose();

    const frontBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.64 * S, 0.26 * S, 0.045 * S, 2, 2.5));
    const frontBulkhead = markNamedPart(makeMesh('miner_front_shroud', frontBulkheadGeo, matIron));
    frontBulkhead.position.set(0, L.drillAxisY, L.drillMountZ - 0.14 * S);
    animGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    // Armored Drill Collar Housing
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rGear * 1.12, 0],
        [L.rGear * 1.14, 0.16 * S],
        [L.rGear * 0.96, 0.28 * S],
        [L.rDrillBase * 0.86, 0.28 * S],
        [0, 0.22 * S]
    ], 18);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('miner_drill_collar', bakeConvexEdgeHighlight(collarGeo), matIron));
    collarMesh.position.set(0, L.drillAxisY, L.drillMountZ - 0.18 * S);
    animGroup.add(collarMesh);

    // 3. Concentric Drive Gear Pivot (Counter-Rotating Ring Gear)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.drillAxisY, L.drillMountZ + 0.06 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogTeeth = 10 + L.fluteCount * 2;
    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(cogTeeth, L.rGear, L.rGear * 0.82, 0.45), 0.11 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 })
    );
    gearPivot.add(markNamedPart(makeMesh('miner_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    // 4. Concentric Front Helical Auger Drill Pivot (Primary Rotary Mechanism)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillAxisY, L.drillMountZ + 0.10 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Watertight stepped conical drill core rotated +90 deg X so +Y -> +Z
    const drillCoreGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rDrillBase * 0.96, -0.06 * S],
        [L.rDrillBase, 0.10 * S],
        [L.rDrillBase * 0.78, L.drillLen * 0.36],
        [L.rDrillBase * 0.50, L.drillLen * 0.68],
        [L.rDrillBase * 0.22, L.drillLen * 0.92],
        [L.rDrillTip, L.drillLen],
        [0, L.drillLen + 0.05 * S]
    ], 18);
    drillCoreGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('miner_auger_core', bakeConvexEdgeHighlight(drillCoreGeo), matDrill)));
    drillCoreGeo.dispose();

    // Helical Auger Flights via wrapRibbonOnSurface
    const evalDrillRad = (_y, t) => L.rDrillBase * (1 - 0.86 * t) + 0.012 * S;
    for (let f = 0; f < L.fluteCount; f++) {
        const startDeg = (f * 360) / L.fluteCount;
        const fluteGeo = wrapRibbonOnSurface(evalDrillRad, 0.04 * S, L.drillLen * 0.92, {
            turns: 1.65,
            samples: 28,
            thickness: 0.042 * S,
            width: 0.095 * S,
            embed: 0.018 * S,
            startDeg,
            profile: 'strap'
        });
        fluteGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh(`miner_auger_flute_${f + 1}`, bakeConvexEdgeHighlight(fluteGeo), matDrill));
        fluteGeo.dispose();
    }

    // Radial Carbide Cutter Studs on Drill Base & Mid Ring
    const studGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.055 * S, 0.012 * S, 1, 2.4);
    for (let ring = 0; ring < 2; ring++) {
        const count = ring === 0 ? 8 : 6;
        const zRing = ring === 0 ? 0.24 * S : 0.64 * S;
        const rRing = ring === 0 ? L.rDrillBase * 0.84 : L.rDrillBase * 0.52;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2 + ring * 0.4;
            const stud = makeMesh(`miner_carbide_tooth_${ring + 1}_${i + 1}`, studGeo, matGear);
            stud.position.set(Math.cos(ang) * rRing, Math.sin(ang) * rRing, zRing);
            stud.rotation.z = ang - Math.PI * 0.5;
            rotorPivot.add(stud);
        }
    }
    studGeo.dispose();

    // Glowing Drill Core Ring (Localized Emissive)
    const drillRingGeo = new THREE.TorusGeometry(L.rDrillBase * 0.94, 0.022 * S, 8, 20);
    const drillRing = makeMesh('miner_drill_glow_ring', drillRingGeo, matGlow, false);
    drillRing.position.set(0, 0, 0.06 * S);
    rotorPivot.add(drillRing);
    drillRingGeo.dispose();

    // 5. Dorsal Ore Crusher Hopper & Raw Mineral Chunks (Top-Down Focal Detail)
    const hopperGeo = makeRecessedPanel(L.upperW, L.upperH, L.upperD, 0.14 * S, 0.24 * S, 0.035 * S, { upAxis: '+y' });
    const hopperMesh = markNamedPart(makeMesh('miner_ore_hopper', bakeConvexEdgeHighlight(hopperGeo), matArmor));
    hopperMesh.position.set(0, L.upperY, L.upperZ);
    animGroup.add(hopperMesh);

    const hopperTrimGeo = makeRoundedBox(L.upperW + 0.08 * S, 0.07 * S, L.upperD + 0.08 * S, 0.02 * S, 2, 2.5);
    const hopperTrim = makeMesh('miner_hopper_collar', hopperTrimGeo, matTrim);
    hopperTrim.position.set(0, L.upperY - L.upperH * 0.5 + 0.04 * S, L.upperZ);
    animGroup.add(hopperTrim);
    hopperTrimGeo.dispose();

    // Faceted Raw Ore Chunks inside Hopper Recess
    const orePositions = [
        [-0.24, 0.05, 0.24, 0.16],
        [0.18, 0.07, 0.14, 0.18],
        [-0.08, 0.09, -0.18, 0.20],
        [0.28, 0.04, -0.32, 0.15],
        [-0.30, 0.04, -0.38, 0.14],
        [0.02, 0.06, 0.36, 0.14]
    ];
    for (let i = 0; i < orePositions.length; i++) {
        const [ox, oy, oz, rad] = orePositions[i];
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * S, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.2, scaleY: 0.78, seed: 41 + i * 17 })));
        const oreMesh = makeMesh(`miner_ore_chunk_${i + 1}`, oreGeo, matOre);
        oreMesh.position.set(ox * S, L.upperY + oy * S, L.upperZ + oz * S);
        oreMesh.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI * 2, (rand() - 0.5) * 0.5);
        animGroup.add(oreMesh);
        oreGeo.dispose();
    }

    // 6. Front Armored Command Cab Slit (Left-Offset Hero Asymmetry)
    const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.44 * S, 0.04 * S, 2, 2.5));
    const cabMesh = markNamedPart(makeMesh('miner_command_cab', cabGeo, matArmor));
    cabMesh.position.set(0.32 * S, L.upperY + 0.10 * S, 0.46 * S);
    animGroup.add(cabMesh);
    cabGeo.dispose();

    const visorGeo = makeRoundedBox(0.42 * S, 0.11 * S, 0.06 * S, 0.015 * S, 1, 2.4);
    const visorMesh = makeMesh('miner_cab_visor', visorGeo, matGlass);
    visorMesh.position.set(0.32 * S, L.upperY + 0.14 * S, 0.67 * S);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    // 7. Rear Smelter Exhaust Stacks, Blast Gate & Cooling Fins (Back-3/4 Polish)
    const rearBayGeo = makeRecessedPanel(0.86 * S, 0.48 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.02 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('miner_rear_refinery_bay', rearBayGeo, matIron));
    rearBay.position.set(0, L.hullY + 0.02 * S, L.hullZ - L.hullD * 0.5 - 0.03 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const furnaceGlowGeo = makeRoundedBox(0.56 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const furnaceGlow = makeMesh('miner_furnace_slit', furnaceGlowGeo, matGlow, false);
    furnaceGlow.position.set(0, L.hullY + 0.02 * S, L.hullZ - L.hullD * 0.5 - 0.04 * S);
    animGroup.add(furnaceGlow);
    furnaceGlowGeo.dispose();

    const finGeo = makeRoundedBox(0.62 * S, 0.028 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`miner_furnace_grate_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.hullY - 0.05 * S + f * 0.07 * S, L.hullZ - L.hullD * 0.5 - 0.08 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stackGeo = makeTaperedTube([
            [sgn * 0.46 * S, L.upperY - 0.08 * S, -0.78 * S],
            [sgn * 0.52 * S, L.upperY + 0.34 * S, -0.92 * S],
            [sgn * 0.56 * S, L.upperY + 0.62 * S, -1.04 * S]
        ], [0.085 * S, 0.072 * S, 0.062 * S], 12, 10);
        animGroup.add(markNamedPart(makeMesh(`miner_exhaust_stack_${tag}`, stackGeo, matIron)));
        stackGeo.dispose();
    }

    // 8. Left & Right Flanged Refinery Pipe Ports (Sockets port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.15, 0],
        [L.rFlange * 1.15, 0.045 * S],
        [L.rFlange * 0.85, 0.045 * S],
        [L.rFlange * 0.85, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`miner_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.hullW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 9. Optional Yuri Psychic Beacon Tower & Sensor Mast (Structure Knob)
    if (L.hasPsychicTower) {
        const towerBaseGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.20 * S, 0.24 * S],
            [0.14 * S, 0.46 * S],
            [0.18 * S, 0.52 * S],
            [0, 0.52 * S]
        ], 14);
        const towerBase = markNamedPart(makeMesh('miner_psychic_pylon', bakeConvexEdgeHighlight(towerBaseGeo), matIron));
        towerBase.position.set(-0.36 * S, L.upperY + L.upperH * 0.5 - 0.04 * S, -0.64 * S);
        animGroup.add(towerBase);
        towerBaseGeo.dispose();

        const orbY = L.upperY + L.upperH * 0.5 + 0.58 * S;
        const orbMesh = markNamedPart(makeMesh('miner_psychic_orb', new THREE.SphereGeometry(0.14 * S, 14, 10), matGlow, false));
        orbMesh.position.set(-0.36 * S, orbY, -0.64 * S);
        animGroup.add(orbMesh);

        const ringGeo = new THREE.TorusGeometry(0.21 * S, 0.024 * S, 8, 18);
        const ringA = makeMesh('miner_psychic_ring_a', ringGeo, matTrim);
        ringA.position.set(-0.36 * S, orbY, -0.64 * S);
        ringA.rotation.set(Math.PI * 0.28, 0.3, 0);
        const ringB = makeMesh('miner_psychic_ring_b', ringGeo, matTrim);
        ringB.position.set(-0.36 * S, orbY, -0.64 * S);
        ringB.rotation.set(-Math.PI * 0.28, -0.3, 0);
        animGroup.add(ringA, ringB);
        ringGeo.dispose();

        const mastGeo = makeTaperedTube([
            [0.44 * S, L.upperY + 0.20 * S, 0.34 * S],
            [0.46 * S, L.upperY + 0.72 * S, 0.30 * S]
        ], [0.024 * S, 0.012 * S], 6, 8);
        animGroup.add(makeMesh('miner_telemetry_mast', mastGeo, matTrim));
        mastGeo.dispose();
    }

    // 10. Pressure Gauge Bezel & Industrial Decals
    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [L.rGaugeCap * 1.12, 0],
        [L.rGaugeCap * 1.12, 0.06 * S],
        [L.rGaugeCap, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    gaugePodGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = makeMesh('miner_pressure_bezel', gaugePodGeo, matTrim);
    gaugePod.position.set(L.hullW * 0.5 - 0.01 * S, L.hullY + 0.14 * S, 0.42 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_miner_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.52);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const gaugeDiam = L.rGaugeCap * 1.78;
    mountSurfaceDecal('miner_pressure_gauge', gaugePod, matGaugeDecal, [gaugeDiam, gaugeDiam], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const matStencilDecal = makeCanvasDecal('mat_miner_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(16, h - 56, w - 32, 36);
        ctx2d.fillStyle = '#1E222A';
        for (let sx = 0; sx < w; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 20);
            ctx2d.lineTo(sx + 26, h - 20);
            ctx2d.lineTo(sx + 44, h - 56);
            ctx2d.lineTo(sx + 18, h - 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Y-MINER 04', w * 0.5, 118, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HEAVY AUGER RIG', w * 0.5, 166, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.52 });

    mountSurfaceDecal('miner_stencil_l', hopperMesh, matStencilDecal, [0.76 * S, 0.34 * S], {
        face: '+x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('miner_stencil_r', hopperMesh, matStencilDecal, [0.76 * S, 0.34 * S], {
        face: '-x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('drill_fx', rotorPivot, [0, 0, L.drillLen], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_muzzle'] });

    addAutoCollider([hullMesh, hopperMesh], { name: 'col_miner_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_miner_drill', type: 'capsule', axis: 'z', parentNode: rotorPivot, layer: 'mechanism' });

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