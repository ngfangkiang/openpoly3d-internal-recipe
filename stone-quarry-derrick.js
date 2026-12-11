// Asset: stone_quarry_derrick | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'stone_quarry_derrick',
    name: 'Stone Quarry Derrick',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'crane_hoist'],
    sceneTags: ['quarry', 'derrick', 'crane', 'stone', 'construction', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_oak', options: ['granite_oak', 'hazard_iron', 'copper_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        hasStoneLoad: { type: 'boolean', group: 'structure', default: true },
        hasOperatorCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite & Oak Derrick',
            values: { colorway: 'granite_oak', accentColor: '', boomLength: 2.2, hasStoneLoad: true, hasOperatorCanopy: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Unloaded Crane',
            values: { colorway: 'hazard_iron', accentColor: '', boomLength: 1.8, hasStoneLoad: false, hasOperatorCanopy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Long-Boom',
            values: { colorway: 'copper_slate', accentColor: '', boomLength: 2.8, hasStoneLoad: true, hasOperatorCanopy: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Quarry',
            values: { colorway: 'granite_oak', accentColor: '#FF9E2C', boomLength: 2.4, hasStoneLoad: true, hasOperatorCanopy: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Iron Rig',
            values: { colorway: 'hazard_iron', accentColor: '#00E5FF', boomLength: 2.6, hasStoneLoad: false, hasOperatorCanopy: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['quarry_stone_crusher', 'quarry_ore_minecart', 'quarry_winch_house', 'cut_granite_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_oak', 'hazard_iron', 'copper_slate'], 'granite_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 1.8, 2.8, 2.2);
    const hasStoneLoad = options.hasStoneLoad !== undefined ? Boolean(options.hasStoneLoad) : true;
    const hasOperatorCanopy = options.hasOperatorCanopy !== undefined ? Boolean(options.hasOperatorCanopy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasStoneLoad, hasOperatorCanopy, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_oak: { stone: '#7A828E', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C8AE82', glow: '#FF9E2C' },
        hazard_iron: { stone: '#68707C', wood: '#D49B2A', woodDark: '#8F6218', iron: '#2E343D', brass: '#B8C4D0', rope: '#A69578', glow: '#00E5FF' },
        copper_slate: { stone: '#5F6975', wood: '#8C583A', woodDark: '#5A3622', iron: '#353E46', brass: '#CE7E46', rope: '#BFA680', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomAngleRad = (36 * Math.PI) / 180;
    const L = strictLayout({
        S,
        plinthBotW: 1.96 * S,
        plinthBotH: 0.24 * S,
        plinthBotD: 1.96 * S,
        plinthTopW: 1.56 * S,
        plinthTopH: 0.22 * S,
        plinthTopD: 1.56 * S,
        pedestalH: 0.26 * S,
        rPedestal: 0.56 * S,
        slewY: 0.70 * S,
        rBullWheel: 0.62 * S,
        deckW: 1.18 * S,
        deckH: 0.11 * S,
        deckD: 1.48 * S,
        mastH: 2.15 * S,
        mastW: 0.24 * S,
        mastD: 0.24 * S,
        trunnionY: 0.34 * S,
        trunnionZ: 0.44 * S,
        boomLen: boomLength * S,
        boomAngleRad,
        rDrum: 0.18 * S,
        winchY: 0.44 * S,
        winchZ: -0.34 * S,
        rSheave: 0.16 * S,
        rGauge: 0.11 * S,
        cableLen: 0.80 * S,
        hasStoneLoad,
        hasOperatorCanopy
    });

    const sm = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_quarry_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle' });
    const matWood = makeMat('mat_derrick_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_derrick_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.04 });
    const matIron = makeMat('mat_derrick_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_derrick_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matGearY = makeMat('mat_derrick_bullwheel', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGearX = makeMat('mat_derrick_sheave_metal', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_derrick_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_derrick_rope', 'cloth_accent', { color: pal.rope, roughness: 0.82, metalness: 0.06, microKind: 'woven_basket', aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_derrick_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_derrick_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quarry_stone) matByName.mat_quarry_stone.color.set(p.stone);
        if (matByName.mat_derrick_wood) matByName.mat_derrick_wood.color.set(p.wood);
        if (matByName.mat_derrick_wood_dark) matByName.mat_derrick_wood_dark.color.set(p.woodDark);
        if (matByName.mat_derrick_iron) matByName.mat_derrick_iron.color.set(p.iron);
        if (matByName.mat_derrick_brass) matByName.mat_derrick_brass.color.set(p.brass);
        if (matByName.mat_derrick_bullwheel) matByName.mat_derrick_bullwheel.color.set(p.brass);
        if (matByName.mat_derrick_sheave_metal) matByName.mat_derrick_sheave_metal.color.set(p.brass);
        if (matByName.mat_derrick_rope) matByName.mat_derrick_rope.color.set(p.rope);
        if (matByName.mat_derrick_beacon) {
            matByName.mat_derrick_beacon.color.set(g);
            setDayEmissive(matByName.mat_derrick_beacon, g, 0.28);
            setNightEmissive(matByName.mat_derrick_beacon, g, 1.55);
        }
    });

    // ---- 1. Stepped Granite Foundation Plinth & Slew Pedestal (Static Base) ----
    const plinthBot = markNamedPart(makeMesh('derrick_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.035 * S, 2, sm)), matStone));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);

    const plinthTop = markNamedPart(makeMesh('derrick_plinth_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.03 * S, 2, sm)), matStone));
    plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthTop);

    const pedestalGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.08, 0], [L.rPedestal * 1.08, 0.06 * S],
        [L.rPedestal * 0.94, 0.08 * S], [L.rPedestal * 0.94, L.pedestalH - 0.05 * S],
        [L.rPedestal * 1.02, L.pedestalH - 0.03 * S], [L.rPedestal * 1.02, L.pedestalH], [0, L.pedestalH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('derrick_slew_pedestal', pedestalGeo, matIron));
    pedestal.position.set(0, L.slewY - L.pedestalH, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const anchorPlateGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.042 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`derrick_anchor_plate_${tag}`, anchorPlateGeo, matIron);
            plate.position.set(sx * 0.80 * S, L.plinthBotH + 0.016 * S, sz * 0.80 * S);
            animGroup.add(plate);
            const bolt = makeMesh(`derrick_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.80 * S, L.plinthBotH + 0.046 * S, sz * 0.80 * S);
            animGroup.add(bolt);
        }
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.07 * S, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S], [0.105 * S, 0.17 * S], [0.07 * S, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`derrick_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthTopW * 0.5 - 0.02 * S), L.plinthBotH + 0.10 * S, -0.22 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric static base accent: timber wedge crate on front-right plinth ledge
    const crate = makeMesh('derrick_wedge_crate', makeRoundedBox(0.32 * S, 0.16 * S, 0.24 * S, 0.016 * S, 1, 2.5), matWoodDark);
    crate.position.set(-0.56 * S, L.plinthBotH + L.plinthTopH + 0.06 * S, 0.56 * S);
    crate.rotation.y = 0.24;
    animGroup.add(crate);

    const matPlaque = makeCanvasDecal('mat_derrick_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 8, 28);
            ctx2d.lineTo(i * 44 - 30, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 34, w - 16, h - 42);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX 12 TON', w * 0.5, 92, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('QUARRY DERRICK #04', w * 0.5, 130, w - 36);
    }, { width: 320, height: 160, transparent: false, roughness: 0.45, metalness: 0.2 });
    mountSurfaceDecal('derrick_capacity_plaque', plinthTop, matPlaque, [0.56 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Rotary Slewing Turntable & Mast (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const bullWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rBullWheel, L.rBullWheel * 0.86, 0.46), 0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const bullWheel = markNamedPart(makeMesh('derrick_bull_wheel', bullWheelGeo, matGearY));
    bullWheel.position.set(0, 0.045 * S, 0);
    turretYaw.add(bullWheel);
    bullWheelGeo.dispose();

    const deck = markNamedPart(makeMesh('derrick_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, sm)), matIron));
    deck.position.set(0, 0.14 * S, -0.10 * S);
    turretYaw.add(deck);

    // King-post timber mast + iron collars & top cap
    const mastPost = markNamedPart(makeMesh('derrick_king_mast', bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastH, L.mastD, 0.028 * S, 2, sm)), matWood));
    mastPost.position.set(0, 0.18 * S + L.mastH * 0.5, 0.04 * S);
    turretYaw.add(mastPost);

    const mastBandGeo = makeRoundedBox(L.mastW + 0.048 * S, 0.08 * S, L.mastD + 0.048 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const band = makeMesh(`derrick_mast_band_${i + 1}`, mastBandGeo, matIron);
        band.position.set(0, 0.48 * S + i * 0.54 * S, 0.04 * S);
        turretYaw.add(band);
    }
    mastBandGeo.dispose();

    const mastCap = makeMesh('derrick_mast_crown', makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.20 * S, 0.07 * S], [0.14 * S, 0.11 * S], [0.06 * S, 0.18 * S], [0, 0.20 * S]
    ], 12), matBrass);
    mastCap.position.set(0, 0.18 * S + L.mastH - 0.01 * S, 0.04 * S);
    turretYaw.add(mastCap);

    // Front trunnion cheek plates
    const cheekPts = [[-0.22 * S, 0], [0.36 * S, 0], [0.36 * S, 0.22 * S], [0.14 * S, 0.36 * S], [-0.22 * S, 0.36 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.055 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`derrick_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * 0.21 * S, 0.18 * S, 0.18 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Twin rear mast stay rods to deck back corners
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `derrick_mast_stay_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.11 * S, 2.18 * S, -0.04 * S],
            [sgn * 0.42 * S, 0.18 * S, -0.76 * S],
            0.032 * S, matIron, { embed: 0.025 * S, parent: turretYaw }
        );
    }

    // Rear hoist winch frame + spinning cable drum (rotor_pivot) + drive pinion (gear_pivot)
    const winchCheekGeo = makeRoundedBox(0.06 * S, 0.36 * S, 0.38 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wCheek = makeMesh(`derrick_winch_frame_${sgn > 0 ? 'l' : 'r'}`, winchCheekGeo, matIron);
        wCheek.position.set(sgn * 0.28 * S, 0.36 * S, L.winchZ);
        turretYaw.add(wCheek);
    }
    winchCheekGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rDrum * 1.18, -0.24 * S], [L.rDrum * 1.18, -0.20 * S],
        [L.rDrum, -0.19 * S], [L.rDrum, 0.19 * S],
        [L.rDrum * 1.18, 0.20 * S], [L.rDrum * 1.18, 0.24 * S], [0, 0.24 * S]
    ], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('derrick_winch_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.34 * S, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const winchCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.22 * S, 0.175 * S, 0.45), 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('derrick_winch_gear', winchCogGeo, matGearX)));
    winchCogGeo.dispose();

    // Rear timber counterweight ballast crib + faceted granite blocks
    const cribBox = markNamedPart(makeMesh('derrick_ballast_crib', makeRoundedBox(0.96 * S, 0.28 * S, 0.34 * S, 0.02 * S, 2, sm), matWoodDark));
    cribBox.position.set(0, 0.32 * S, -0.66 * S);
    turretYaw.add(cribBox);

    const ballastGeo = makeFaceted(makeRoundedBox(0.26 * S, 0.24 * S, 0.24 * S, 0.024 * S, 1, 2.2));
    for (let b = 0; b < 3; b++) {
        const blk = makeMesh(`derrick_ballast_stone_${b + 1}`, ballastGeo, matStone);
        blk.position.set((b - 1) * 0.29 * S, 0.50 * S, -0.66 * S);
        blk.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        turretYaw.add(blk);
    }
    ballastGeo.dispose();

    // ---- 3. Asymmetric Side Operator Winch Console & Optional Weather Canopy ----
    const consoleBox = markNamedPart(makeMesh('derrick_operator_console', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.52 * S, 0.34 * S, 0.022 * S, 2, sm)), matIron));
    consoleBox.position.set(0.44 * S, 0.44 * S, -0.06 * S);
    turretYaw.add(consoleBox);

    const leverGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.20 * S], [0.036 * S, 0.23 * S], [0.036 * S, 0.27 * S], [0, 0.28 * S]], 10);
    for (let lv = 0; lv < 2; lv++) {
        const lever = makeMesh(`derrick_control_lever_${lv + 1}`, leverGeo, matBrass);
        lever.position.set(0.40 * S + lv * 0.08 * S, 0.68 * S, -0.02 * S);
        lever.rotation.x = lv === 0 ? 0.22 : -0.16;
        turretYaw.add(lever);
    }
    leverGeo.dispose();

    const dialGeo = makeLatheProfile([[0, -0.03 * S], [L.rGauge, -0.03 * S], [L.rGauge, 0.03 * S], [0, 0.03 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('derrick_pressure_dial', dialGeo, matBrass);
    dialHousing.position.set(0.44 * S, 0.56 * S, 0.12 * S);
    turretYaw.add(dialHousing);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_derrick_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('derrick_gauge_face', dialHousing, matGauge, [L.rGauge * 1.75, L.rGauge * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    if (L.hasOperatorCanopy) {
        const postGeo = makeRoundedBox(0.046 * S, 1.18 * S, 0.046 * S, 0.01 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const cPost = makeMesh(`derrick_canopy_post_${sz > 0 ? 'f' : 'b'}`, postGeo, matIron);
            cPost.position.set(0.50 * S, 0.78 * S, -0.08 * S + sz * 0.26 * S);
            turretYaw.add(cPost);
        }
        postGeo.dispose();

        const canopyRoof = markNamedPart(makeMesh('derrick_operator_canopy', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.76 * S, 0.014 * S, 2, 2.4)), matIron));
        canopyRoof.position.set(0.42 * S, 1.38 * S, -0.08 * S);
        canopyRoof.rotation.z = -0.16;
        turretYaw.add(canopyRoof);

        const ribGeo = makeRoundedBox(0.52 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
        for (let r = 0; r < 5; r++) {
            const rib = makeMesh(`derrick_canopy_rib_${r + 1}`, ribGeo, matBrass);
            rib.position.set(0.42 * S, 1.412 * S, -0.34 * S + r * 0.13 * S);
            rib.rotation.z = -0.16;
            turretYaw.add(rib);
        }
        ribGeo.dispose();

        const lanternCap = makeMesh('derrick_lantern_cap', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.05 * S, 0.05 * S], [0, 0.06 * S]], 10), matBrass);
        lanternCap.position.set(0.58 * S, 1.28 * S, 0.20 * S);
        const lanternBulb = makeMesh('derrick_lantern_core', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
        lanternBulb.position.set(0.58 * S, 1.23 * S, 0.20 * S);
        const lanternGlass = makeMesh('derrick_lantern_globe', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlass, false);
        lanternGlass.position.set(0.58 * S, 1.23 * S, 0.20 * S);
        turretYaw.add(lanternCap, lanternBulb, lanternGlass);
    } else {
        const beaconBase = makeMesh('derrick_beacon_base', makeLatheProfile([[0.06 * S, 0], [0.06 * S, 0.04 * S], [0.045 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
        beaconBase.position.set(0.44 * S, 0.69 * S, -0.16 * S);
        const beacon = makeMesh('derrick_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beacon.position.set(0.44 * S, 0.76 * S, -0.16 * S);
        turretYaw.add(beaconBase, beacon);
    }

    // ---- 4. Articulated Luffing Boom (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 18] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomAngleRad, 0, 0] });

    const trunnionPinGeo = makeLatheProfile([[0, -0.27 * S], [0.055 * S, -0.27 * S], [0.055 * S, 0.27 * S], [0, 0.27 * S]], 12);
    trunnionPinGeo.rotateZ(-Math.PI * 0.5);
    boomOffset.add(makeMesh('derrick_boom_trunnion_pin', trunnionPinGeo, matBrass));
    trunnionPinGeo.dispose();

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, L.boomLen, 0.018 * S, 2, sm));
    for (const sgn of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`derrick_boom_beam_${sgn > 0 ? 'l' : 'r'}`, beamGeo, matWood));
        beam.position.set(sgn * 0.12 * S, 0, L.boomLen * 0.5);
        boomOffset.add(beam);
    }
    beamGeo.dispose();

    const strapGeo = makeRoundedBox(0.39 * S, 0.20 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const strapCount = 4;
    for (let st = 0; st < strapCount; st++) {
        const frac = 0.14 + (st / (strapCount - 1)) * 0.74;
        const strap = makeMesh(`derrick_boom_strap_${st + 1}`, strapGeo, matIron);
        strap.position.set(0, 0, L.boomLen * frac);
        boomOffset.add(strap);
    }
    strapGeo.dispose();

    // Boom tip crown sheave housing + spinning pulley wheel (sheave_pivot)
    const tipHousing = markNamedPart(makeMesh('derrick_boom_tip_head', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.26 * S, 0.28 * S, 0.02 * S, 2, sm)), matIron));
    tipHousing.position.set(0, 0.02 * S, L.boomLen + 0.04 * S);
    boomOffset.add(tipHousing);

    const sheavePivot = markNamedPart(mountPivotAtLocal('sheave_pivot', boomOffset, [0, 0.02 * S, L.boomLen + 0.12 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rSheave, -0.048 * S], [L.rSheave, -0.026 * S],
        [L.rSheave * 0.78, -0.018 * S], [L.rSheave * 0.78, 0.018 * S],
        [L.rSheave, 0.026 * S], [L.rSheave, 0.048 * S], [0, 0.048 * S]
    ], 16);
    sheaveGeo.rotateZ(-Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('derrick_tip_sheave', sheaveGeo, matGearX)));
    sheaveGeo.dispose();

    // Coupled hydraulic luffing piston bridging mast to boom
    buildTelescopingPiston(
        'derrick_luff_piston',
        turretYaw, [0, 1.82 * S, 0.14 * S],
        boomOffset, [0, 0.10 * S, L.boomLen * 0.52],
        [0.056 * S, 0.032 * S],
        { cylinder: matIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.55 }
    );

    // ---- 5. Vertical Hoist Cable, Pulley Hook & Optional Slung Granite Block ----
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', boomOffset, [0, -0.04 * S, L.boomLen + 0.12 * S], {
        role: 'hook_pendulum', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_offset', { rot: [L.boomAngleRad, 0, 0] });

    const cableGeo = makeTaperedTube([[0, 0, 0], [0, -L.cableLen, 0]], [0.02 * S, 0.02 * S], 6, 8);
    hookOffset.add(makeMesh('derrick_hoist_cable', cableGeo, matRope));
    cableGeo.dispose();

    const hookBlock = markNamedPart(makeMesh('derrick_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.024 * S, 2, sm)), matIron));
    hookBlock.position.set(0, -L.cableLen - 0.08 * S, 0);
    hookOffset.add(hookBlock);

    const hookCurveGeo = makeTaperedTube([
        [0, -L.cableLen - 0.18 * S, 0],
        [0, -L.cableLen - 0.28 * S, 0.04 * S],
        [0, -L.cableLen - 0.34 * S, -0.02 * S],
        [0, -L.cableLen - 0.30 * S, -0.09 * S]
    ], [0.026 * S, 0.028 * S, 0.024 * S, 0.014 * S], 10, 8);
    hookOffset.add(makeMesh('derrick_forged_hook', hookCurveGeo, matBrass));
    hookCurveGeo.dispose();

    if (L.hasStoneLoad) {
        const spreaderY = -L.cableLen - 0.44 * S;
        const spreader = makeMesh('derrick_spreader_bar', makeRoundedBox(0.66 * S, 0.065 * S, 0.08 * S, 0.012 * S, 1, 2.5), matWoodDark);
        spreader.position.set(0, spreaderY, 0);
        hookOffset.add(spreader);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `derrick_top_sling_${sgn > 0 ? 'l' : 'r'}`,
                [0, -L.cableLen - 0.31 * S, 0],
                [sgn * 0.26 * S, spreaderY + 0.02 * S, 0],
                0.015 * S, matIron, { embed: 0.015 * S, parent: hookOffset }
            );
            makeStrutBetween(
                `derrick_load_chain_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.26 * S, spreaderY - 0.02 * S, 0],
                [sgn * 0.30 * S, spreaderY - 0.26 * S, 0],
                0.018 * S, matIron, { embed: 0.02 * S, parent: hookOffset }
            );
        }

        const stoneLoad = markNamedPart(makeMesh('derrick_granite_load', makeFaceted(makeRoundedBox(0.76 * S, 0.46 * S, 0.54 * S, 0.036 * S, 2, 2.2)), matStone));
        stoneLoad.position.set(0, spreaderY - 0.44 * S, 0);
        stoneLoad.rotation.y = 0.08;
        hookOffset.add(stoneLoad);

        const clampGeo = makeRoundedBox(0.08 * S, 0.50 * S, 0.58 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const slingStrap = makeMesh(`derrick_load_strap_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matIron);
            slingStrap.position.set(sgn * 0.28 * S, spreaderY - 0.44 * S, 0);
            slingStrap.rotation.y = 0.08;
            hookOffset.add(slingStrap);
        }
        clampGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.plinthTopW * 0.5 + 0.15 * S), L.plinthBotH + 0.10 * S, -0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthTopW * 0.5 + 0.15 * S, L.plinthBotH + 0.10 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hookOffset, [0, -L.cableLen - 0.34 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthBot, plinthTop, pedestal], { name: 'col_derrick_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, mastPost, cribBox], { name: 'col_derrick_mast', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_derrick_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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