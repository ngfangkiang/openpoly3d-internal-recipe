// Asset: arm_mounted_chainsaw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forearm-mounted chainsaw gauntlet with rotary sprockets,
// serrated guide bar, asymmetric exhaust/fuel pack, and glowing power core.

export const meta = {
    id: 'arm_mounted_chainsaw',
    name: 'Arm-Mounted Chainsaw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'gauntlet_mounted', 'energy_core', 'rotary_blade'],
    sceneTags: ['weapon', 'chainsaw', 'gauntlet', 'melee', 'industrial', 'cyberpunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.80, step: 0.08 },
        guardStyle: { type: 'select', group: 'structure', default: 'armored_cage', options: ['armored_cage', 'heavy_bucker', 'minimal'] },
        hasExhaustPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard MK-IV', values: { rarity: 'legendary', accentColor: '', barLength: 0.64, guardStyle: 'armored_cage', hasExhaustPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Ripper', values: { rarity: 'rare', accentColor: '', barLength: 0.48, guardStyle: 'minimal', hasExhaustPack: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Eviscerator', values: { rarity: 'legendary', accentColor: '', barLength: 0.80, guardStyle: 'heavy_bucker', hasExhaustPack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Overdrive', values: { rarity: 'epic', accentColor: '#00E5FF', barLength: 0.68, guardStyle: 'armored_cage', hasExhaustPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bucker Cleaver', values: { rarity: 'epic', accentColor: '#FF9E2C', barLength: 0.56, guardStyle: 'heavy_bucker', hasExhaustPack: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_scrap_brawler', 'heavy_hydraulic_gauntlet', 'portable_fuel_canister', 'industrial_welding_torch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeCogPoints, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.48, 0.80, 0.64);
    const guardStyle = pick(options.guardStyle, ['armored_cage', 'heavy_bucker', 'minimal'], 'armored_cage');
    const hasExhaustPack = options.hasExhaustPack !== undefined ? Boolean(options.hasExhaustPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, barLength, guardStyle, hasExhaustPack, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { housing: '#56786A', blade: '#C2CDD8', chassis: '#373E48', brass: '#B69A64', leather: '#523622', glow: '#2F81F7' },
        epic: { housing: '#52497A', blade: '#BCC7D6', chassis: '#2D323D', brass: '#C99658', leather: '#3F2B38', glow: '#A371F7' },
        legendary: { housing: '#DF8B24', blade: '#D4DEE8', chassis: '#343B44', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        rGrip: 0.022 * S,
        cuffBotY: -0.25 * S,
        cuffTopY: 0.05 * S,
        rCuffBot: 0.088 * S,
        rCuffTop: 0.074 * S,
        houseW: 0.195 * S,
        houseH: 0.215 * S,
        houseD: 0.235 * S,
        houseY: 0.185 * S,
        barBaseY: 0.245 * S,
        barLen: barLength * S,
        barW: 0.132 * S,
        barThickX: 0.036 * S,
        rDriveSprocket: 0.058 * S,
        rNoseSprocket: 0.056 * S,
        rPipe: 0.018 * S,
        rCanister: 0.038 * S,
        rRivet: 0.010 * S
    });

    const matHousing = makeMat('mat_cs_housing', 'primary_surface', { color: pal.housing, roughness: 0.44, metalness: 0.14, weathering: 'subtle' });
    const matBlade = makeMat('mat_cs_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matChassis = makeMat('mat_cs_chassis', 'metal_hardware', { color: pal.chassis, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_cs_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_cs_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_cs_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matGlass = makeMat('mat_cs_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false });
    const matCore = makeMat('mat_cs_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cs_housing) matByName.mat_cs_housing.color.set(p.housing);
        if (matByName.mat_cs_blade) matByName.mat_cs_blade.color.set(p.blade);
        if (matByName.mat_cs_brass) matByName.mat_cs_brass.color.set(p.brass);
        if (matByName.mat_cs_leather) matByName.mat_cs_leather.color.set(p.leather);
        if (matByName.mat_cs_core) {
            matByName.mat_cs_core.color.set(g);
            setDayEmissive(matByName.mat_cs_core, g, 0.35);
            setNightEmissive(matByName.mat_cs_core, g, 1.45);
        }
    });

    // 1. Internal Fist Grip anchored strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'chainsaw_internal_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Armored Forearm Gauntlet Bracer (-Y below grip)
    const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cuffBotY],
        [L.rCuffBot * 0.96, L.cuffBotY],
        [L.rCuffBot * 1.04, L.cuffBotY + 0.025 * S],
        [L.rCuffBot, L.cuffBotY + 0.055 * S],
        [L.rCuffTop * 1.05, -0.05 * S],
        [L.rCuffTop, L.cuffTopY],
        [0, L.cuffTopY]
    ], 16, [1.06, 1.0, 1.14]), 0.10);
    const cuffMesh = markNamedPart(makeMesh('gauntlet_bracer_shell', cuffGeo, matChassis));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const elbowTrimGeo = makeLatheProfile([
        [0, L.cuffBotY - 0.018 * S],
        [L.rCuffBot * 1.08, L.cuffBotY - 0.014 * S],
        [L.rCuffBot * 1.12, L.cuffBotY + 0.006 * S],
        [L.rCuffBot * 1.04, L.cuffBotY + 0.024 * S],
        [0, L.cuffBotY + 0.024 * S]
    ], 16, [1.08, 1.0, 1.16]);
    animGroup.add(makeMesh('gauntlet_elbow_trim', elbowTrimGeo, matLeather));
    elbowTrimGeo.dispose();

    for (const [idx, sy] of [-0.18 * S, -0.08 * S].entries()) {
        const rBand = idx === 0 ? L.rCuffBot * 1.03 : L.rCuffTop * 1.08;
        const strapGeo = makeLatheProfile([
            [0, sy - 0.016 * S],
            [rBand, sy - 0.016 * S],
            [rBand + 0.009 * S, sy - 0.010 * S],
            [rBand + 0.009 * S, sy + 0.010 * S],
            [rBand, sy + 0.016 * S],
            [0, sy + 0.016 * S]
        ], 16, [1.07, 1.0, 1.15]);
        animGroup.add(makeMesh(`gauntlet_cinch_strap_${idx + 1}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.040 * S, 0.044 * S, 0.006 * S, 2, 2.4));
        const buckle = makeMesh(`gauntlet_buckle_${idx + 1}`, buckleGeo, matBrass);
        buckle.position.set(rBand * 1.06, sy, 0.022 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    const wristCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.03 * S],
        [L.rCuffTop * 1.16, 0.03 * S],
        [L.rCuffTop * 1.24, 0.055 * S],
        [L.rCuffTop * 1.22, 0.095 * S],
        [L.rCuffTop * 1.10, 0.115 * S],
        [0, 0.115 * S]
    ], 16, [1.08, 1.0, 1.14]), 0.12);
    animGroup.add(markNamedPart(makeMesh('gauntlet_wrist_collar', wristCollarGeo, matBrass)));
    wristCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gauntlet_shock_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rCuffBot * 0.92), -0.14 * S, 0.03 * S],
            [sx * (L.houseW * 0.44), L.houseY - 0.04 * S, 0.04 * S],
            [0.013 * S, 0.011 * S],
            matBlade,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Main Chainsaw Motor Housing, Cowling, Recessed Vents & Pull-Start
    const houseGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.032 * S, { segments: 2, smoothness: 2.45, taper: 0.92 }),
        0.12
    );
    const houseMesh = markNamedPart(makeMesh('chainsaw_motor_housing', houseGeo, matHousing));
    houseMesh.position.set(0, L.houseY, 0);
    animGroup.add(houseMesh);
    houseGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.houseW * 0.78, 0.068 * S, L.houseD * 0.78, 0.018 * S, 2, 2.45),
        0.12
    );
    const cowlMesh = markNamedPart(makeMesh('chainsaw_top_cowling', cowlGeo, matChassis));
    cowlMesh.position.set(0, L.houseY + L.houseH * 0.5 + 0.016 * S, -0.012 * S);
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(
            0.024 * S, 0.095 * S, 0.115 * S, 0.016 * S, 0.010 * S, 0.005 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const ventMesh = makeMesh(`motor_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matChassis);
        ventMesh.position.set(sx * (L.houseW * 0.5 + 0.006 * S), L.houseY - 0.008 * S, 0.012 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Rear Pull-Start T-Handle & Bumper Plate (-Z back detail)
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.68, L.houseH * 0.62, 0.036 * S, 0.010 * S, 2, 2.4));
    const rearCap = makeMesh('motor_rear_starter_plate', rearCapGeo, matChassis);
    rearCap.position.set(0, L.houseY - 0.005 * S, -L.houseD * 0.5 - 0.008 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const pullHandleGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.5);
    const pullHandle = makeMesh('motor_pull_start_handle', pullHandleGeo, matRubber);
    pullHandle.position.set(0, L.houseY - 0.035 * S, -L.houseD * 0.5 - 0.048 * S);
    animGroup.add(pullHandle);
    pullHandleGeo.dispose();

    makeStrutBetween(
        'motor_pull_cord_stem',
        [0, L.houseY - 0.035 * S, -L.houseD * 0.5 - 0.010 * S],
        [0, L.houseY - 0.035 * S, -L.houseD * 0.5 - 0.045 * S],
        0.008 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    // 4. Energy Core Capacitor & Sight-Glass Jacket (core_pivot)
    const coreY = L.houseY + 0.048 * S;
    const coreZ = -L.houseD * 0.5 + 0.022 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('chainsaw_energy_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const glassJacketGeo = makeLatheProfile([
        [0, -0.052 * S],
        [0.044 * S, -0.052 * S],
        [0.046 * S, 0],
        [0.044 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 14);
    const glassJacket = makeMesh('chainsaw_core_sightglass', glassJacketGeo, matGlass, false);
    glassJacket.rotation.z = -Math.PI * 0.5;
    glassJacket.position.set(0, coreY, coreZ);
    animGroup.add(glassJacket);
    glassJacketGeo.dispose();

    for (const sx of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.016 * S], [0.048 * S, -0.016 * S], [0.050 * S, 0.012 * S], [0, 0.016 * S]
        ], 12);
        const cap = makeMesh(`core_endcap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * 0.052 * S, coreY, coreZ);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // 5. Structural Guard Variants (armored_cage | heavy_bucker | minimal)
    const guardBaseY = L.houseY + L.houseH * 0.42;
    if (guardStyle === 'armored_cage') {
        const cageGeo = makeTaperedTube([
            [-L.houseW * 0.46, L.houseY - 0.02 * S, 0.06 * S],
            [-L.houseW * 0.52, guardBaseY + 0.075 * S, 0.135 * S],
            [0, guardBaseY + 0.105 * S, 0.155 * S],
            [L.houseW * 0.52, guardBaseY + 0.075 * S, 0.135 * S],
            [L.houseW * 0.46, L.houseY - 0.02 * S, 0.06 * S]
        ], 0.015 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('chainsaw_roll_cage', cageGeo, matChassis)));
        cageGeo.dispose();

        const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.88, 0.042 * S, 0.065 * S, 0.010 * S, 2, 2.4));
        const visor = makeMesh('chainsaw_chain_brake_guard', visorGeo, matHousing);
        visor.position.set(0, guardBaseY + 0.088 * S, 0.128 * S);
        visor.rotation.x = 0.28;
        animGroup.add(visor);
        visorGeo.dispose();
    } else if (guardStyle === 'heavy_bucker') {
        const spikePts = [
            [-0.010 * S, -0.02 * S],
            [0.068 * S, 0.005 * S],
            [0.024 * S, 0.030 * S],
            [0.078 * S, 0.058 * S],
            [0.026 * S, 0.082 * S],
            [0.066 * S, 0.112 * S],
            [-0.010 * S, 0.125 * S]
        ];
        for (const sz of [1, -1]) {
            const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
            const spike = markNamedPart(makeMesh(`bucker_spikes_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matBlade));
            spike.position.set(0, guardBaseY - 0.01 * S, sz * (L.barW * 0.46));
            if (sz < 0) spike.rotation.y = Math.PI;
            animGroup.add(spike);
            spikeGeo.dispose();
        }
    } else {
        const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.62, 0.032 * S, 0.072 * S, 0.008 * S, 2, 2.4));
        const lip = markNamedPart(makeMesh('minimal_chain_catcher', lipGeo, matBrass));
        lip.position.set(0, guardBaseY + 0.020 * S, 0.095 * S);
        animGroup.add(lip);
        lipGeo.dispose();
    }

    // 6. Asymmetric Exhaust Muffler (-X) & Fuel Canister (+X)
    if (hasExhaustPack) {
        for (const [idx, zOff] of [-0.048 * S, 0.008 * S].entries()) {
            const pipeGeo = makeTaperedTube([
                [-L.houseW * 0.40, L.houseY - 0.03 * S, zOff],
                [-L.houseW * 0.58 - 0.016 * S, L.houseY + 0.015 * S, zOff - 0.015 * S],
                [-L.houseW * 0.56 - 0.020 * S, L.houseY + 0.098 * S, zOff - 0.032 * S]
            ], [L.rPipe * 1.15, L.rPipe, L.rPipe * 0.92], 12, 8);
            animGroup.add(markNamedPart(makeMesh(`exhaust_pipe_${idx + 1}`, pipeGeo, matChassis)));
            pipeGeo.dispose();
        }

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.098 * S, 0.006 * S, 2, 2.4));
        const shield = makeMesh('exhaust_heat_shield', shieldGeo, matBrass);
        shield.position.set(-L.houseW * 0.5 - 0.036 * S, L.houseY + 0.038 * S, -0.028 * S);
        animGroup.add(shield);
        shieldGeo.dispose();

        const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.072 * S],
            [L.rCanister * 0.88, -0.072 * S],
            [L.rCanister, -0.056 * S],
            [L.rCanister, 0.056 * S],
            [L.rCanister * 0.86, 0.072 * S],
            [L.rCanister * 0.45, 0.084 * S],
            [0, 0.084 * S]
        ], 14), 0.10);
        const canMesh = markNamedPart(makeMesh('side_fuel_canister', canGeo, matHousing));
        canMesh.position.set(L.houseW * 0.5 + 0.044 * S, L.houseY + 0.012 * S, -0.026 * S);
        canMesh.rotation.z = -0.10;
        animGroup.add(canMesh);
        canGeo.dispose();

        makeStrutBetween(
            'fuel_canister_bracket_top',
            [L.houseW * 0.42, L.houseY + 0.050 * S, -0.026 * S],
            [L.houseW * 0.5 + 0.038 * S, L.houseY + 0.048 * S, -0.026 * S],
            0.012 * S,
            matBrass,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'fuel_canister_bracket_bot',
            [L.houseW * 0.42, L.houseY - 0.028 * S, -0.026 * S],
            [L.houseW * 0.5 + 0.044 * S, L.houseY - 0.030 * S, -0.026 * S],
            0.012 * S,
            matBrass,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 7. Heavy Chainsaw Guide Bar (+Y), Recessed Fullers & Rotary Sprockets
    const halfBarW = L.barW * 0.5;
    const tipR = halfBarW * 0.88;
    const barBodyLen = L.barLen - tipR;
    const barPts = [
        [-halfBarW, 0],
        [halfBarW, 0],
        [halfBarW * 0.94, barBodyLen * 0.65],
        [tipR, barBodyLen]
    ];
    for (let i = 1; i <= 7; i++) {
        const ang = (i / 8) * Math.PI;
        barPts.push([Math.cos(ang) * tipR, barBodyLen + Math.sin(ang) * tipR]);
    }
    barPts.push([-tipR, barBodyLen], [-halfBarW * 0.94, barBodyLen * 0.65]);

    const barGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(barPts, L.barThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
        0.15
    );
    const barMesh = markNamedPart(makeMesh('chainsaw_guide_bar', barGeo, matBlade));
    barMesh.position.set(0, L.barBaseY, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const fullerH = Math.max(0.18 * S, barBodyLen - 0.14 * S);
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(
            0.014 * S, fullerH, L.barW * 0.44, 0.012 * S, 0.005 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const fuller = makeMesh(`guide_bar_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matChassis);
        fuller.position.set(sx * (L.barThickX * 0.5 + 0.003 * S), L.barBaseY + 0.08 * S + fullerH * 0.5, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // Drive Sprocket Pivot (base of guide bar) & Nose Sprocket Pivot (tip of guide bar)
    const drivePivot = markNamedPart(mountPivotAtLocal('drive_sprocket_pivot', animGroup, [0, L.barBaseY + 0.055 * S, 0], {
        role: 'rotary_gear', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 160, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const driveCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(8, L.rDriveSprocket, L.rDriveSprocket * 0.72, 0.48), L.barThickX * 1.48, 0.005 * S, { axis: 'x', bevelSegments: 2 }),
        0.14
    );
    drivePivot.add(makeMesh('drive_sprocket_gear', driveCogGeo, matBrass));
    driveCogGeo.dispose();

    const nosePivot = markNamedPart(mountPivotAtLocal('nose_sprocket_pivot', animGroup, [0, L.barBaseY + barBodyLen, 0], {
        role: 'rotary_gear', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 200, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const noseCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(7, L.rNoseSprocket, L.rNoseSprocket * 0.70, 0.46), L.barThickX * 1.38, 0.005 * S, { axis: 'x', bevelSegments: 2 }),
        0.14
    );
    nosePivot.add(makeMesh('nose_sprocket_gear', noseCogGeo, matBrass));
    noseCogGeo.dispose();

    // 8. Chunky Serrated Chain Teeth Around Guide Bar Perimeter
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.018 * S],
        [0.028 * S, -0.012 * S],
        [0.034 * S, 0.014 * S],
        [0.006 * S, 0.022 * S],
        [-0.012 * S, 0.014 * S]
    ], L.barThickX * 0.92, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);

    const teethPerSide = Math.max(5, Math.round(barBodyLen / (0.072 * S)));
    for (let i = 0; i < teethPerSide; i++) {
        const frac = (i + 0.5) / teethPerSide;
        const ty = L.barBaseY + 0.075 * S + frac * (barBodyLen - 0.095 * S);
        const edgeZ = halfBarW * (1.0 - 0.08 * frac) - 0.004 * S;

        const toothF = makeMesh(`chain_tooth_f_${i + 1}`, toothGeo, matBlade);
        toothF.position.set(0, ty, edgeZ);
        animGroup.add(toothF);

        const toothB = makeMesh(`chain_tooth_b_${i + 1}`, toothGeo, matBlade);
        toothB.position.set(0, ty, -edgeZ);
        toothB.rotation.y = Math.PI;
        animGroup.add(toothB);
    }

    for (let i = 0; i < 5; i++) {
        const ang = ((i + 0.5) / 5) * Math.PI;
        const tz = Math.cos(ang) * (tipR - 0.003 * S);
        const ty = L.barBaseY + barBodyLen + Math.sin(ang) * (tipR - 0.003 * S);
        const toothTip = makeMesh(`chain_tooth_tip_${i + 1}`, toothGeo, matBlade);
        toothTip.position.set(0, ty, tz);
        toothTip.rotation.x = -ang;
        animGroup.add(toothTip);
    }
    toothGeo.dispose();

    // 9. Tertiary Hardware Rivets & High-Res Canvas Decals
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [-0.075 * S, 0.075 * S].entries()) {
            const riv = makeMesh(`housing_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.houseW * 0.49), L.houseY + 0.072 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hazardDecalMat = makeCanvasDecal('mat_cs_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B632';
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 28, 0);
            ctx2d.lineTo(x + 28 - h * 0.45, h * 0.34);
            ctx2d.lineTo(x - h * 0.45, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV SAW', w * 0.5, h * 0.68, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('housing_hazard_plate_l', houseMesh, hazardDecalMat, [0.118 * S, 0.056 * S], {
        face: '+x', offsetUV: [0.010 * S, 0.058 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('housing_hazard_plate_r', houseMesh, hazardDecalMat, [0.118 * S, 0.056 * S], {
        face: '-x', offsetUV: [-0.010 * S, 0.058 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeDecalMat = makeCanvasDecal('mat_cs_rpm_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -0.35, 0.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + h * 0.26, w * 0.52);
    }, { width: 256, height: 256, roughness: 0.18, metalness: 0.14, clipCircle: true });

    mountSurfaceDecal('cowling_rpm_gauge', cowlMesh, gaugeDecalMat, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.barBaseY + L.barLen + 0.015 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    if (hasExhaustPack) {
        addSocket('thruster_fx', animGroup, [-L.houseW * 0.56 - 0.020 * S, L.houseY + 0.105 * S, -0.052 * S], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_thruster'] });
    }

    addAutoCollider(animGroup, { name: 'col_chainsaw_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}