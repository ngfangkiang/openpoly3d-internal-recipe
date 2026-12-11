// Asset: drawbridge_chain_winch | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Horizontal windlass drum, meshing spur/pinion gears, catenary chain fairlead, ratchet pawl, tension gauge & oil-lantern beacon

export const meta = {
    id: 'drawbridge_chain_winch',
    name: 'Drawbridge Chain Winch',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'winch_crank'],
    sceneTags: ['drawbridge', 'winch', 'chain', 'gear', 'castle', 'steampunk', 'machinery', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_iron', options: ['castle_iron', 'royal_brass', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        hasCrankWheel: { type: 'boolean', group: 'structure', default: true },
        hasGearGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Castle Iron Winch', values: { colorway: 'castle_iron', accentColor: '', teethCount: 16, hasCrankWheel: true, hasGearGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Strip Winch', values: { colorway: 'verdigris_bronze', accentColor: '', teethCount: 12, hasCrankWheel: false, hasGearGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Windlass', values: { colorway: 'royal_brass', accentColor: '', teethCount: 20, hasCrankWheel: true, hasGearGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Lantern', values: { colorway: 'castle_iron', accentColor: '#FF9E2C', teethCount: 16, hasCrankWheel: true, hasGearGuard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shielded Gear Drive', values: { colorway: 'royal_brass', accentColor: '#00E5FF', teethCount: 18, hasCrankWheel: false, hasGearGuard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['castle_portcullis_counterweight', 'gatehouse_chain_pulley_tower', 'brass_ratchet_capstan', 'drawbridge_bridge_deck_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_iron', 'royal_brass', 'verdigris_bronze'], 'castle_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 12, 20, 16);
    const hasCrankWheel = options.hasCrankWheel !== undefined ? Boolean(options.hasCrankWheel) : true;
    const hasGearGuard = options.hasGearGuard !== undefined ? Boolean(options.hasGearGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasCrankWheel, hasGearGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_iron: { iron: '#3A414A', brass: '#D4A24C', wood: '#8B5E36', stone: '#68707C', chain: '#4E5662', glow: '#FF9E2C' },
        royal_brass: { iron: '#2F3640', brass: '#E2B45A', wood: '#6E4726', stone: '#78808C', chain: '#5A6370', glow: '#00E5FF' },
        verdigris_bronze: { iron: '#394D4A', brass: '#C48A4E', wood: '#7D5432', stone: '#5F696B', chain: '#4A5756', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBull = 0.35 * S;
    const rPinion = 0.17 * S;
    const meshDist = (rBull * 0.91) + (rPinion * 0.90);
    const pinionAngle = 52 * (Math.PI / 180);
    const axleY = 0.94 * S;

    const L = strictLayout({
        S,
        baseW: 1.62 * S,
        baseH: 0.14 * S,
        baseD: 1.18 * S,
        plinthH: 0.08 * S,
        plinthTopY: 0.22 * S,
        frameHalfX: 0.50 * S,
        frameThickX: 0.11 * S,
        axleY,
        drumLen: 0.78 * S,
        rDrum: 0.19 * S,
        rFlange: 0.30 * S,
        rAxle: 0.055 * S,
        rBull,
        rPinion,
        pinionX: -(0.50 + 0.14) * S,
        pinionY: axleY - Math.sin(pinionAngle) * meshDist,
        pinionZ: Math.cos(pinionAngle) * meshDist,
        rWheel: 0.27 * S,
        rGauge: 0.105 * S,
        rRoller: 0.075 * S,
        fairleadZ: 0.50 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_winch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matIron = makeMat('mat_winch_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal' });
    const matBrass = makeMat('mat_winch_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_winch_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matChainStatic = makeMat('mat_winch_chain_static', 'metal_hardware', { color: pal.chain, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });

    const matDrumIron = makeMat('mat_winch_drum_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matDrumWood = makeMat('mat_winch_drum_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matBullGear = makeMat('mat_winch_gear_brass', 'secondary_trim', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matChainSpin = makeMat('mat_winch_chain_spin', 'metal_hardware', { color: pal.chain, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });

    const matGlow = makeMat('mat_winch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_winch_stone) matByName.mat_winch_stone.color.set(p.stone);
        if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
        if (matByName.mat_winch_brass) matByName.mat_winch_brass.color.set(p.brass);
        if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
        if (matByName.mat_winch_chain_static) matByName.mat_winch_chain_static.color.set(p.chain);
        if (matByName.mat_winch_drum_iron) matByName.mat_winch_drum_iron.color.set(p.iron);
        if (matByName.mat_winch_drum_wood) matByName.mat_winch_drum_wood.color.set(p.wood);
        if (matByName.mat_winch_gear_brass) matByName.mat_winch_gear_brass.color.set(p.brass);
        if (matByName.mat_winch_chain_spin) matByName.mat_winch_chain_spin.color.set(p.chain);
        if (matByName.mat_winch_lantern_glow) {
            matByName.mat_winch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_winch_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_winch_lantern_glow, g, 1.65);
        }
    });

    // 1. Stepped Stone Foundation Plinth & Anchor Hardware
    const baseSlab = markNamedPart(makeMesh('winch_stone_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, smooth), matStone));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperPlinth = markNamedPart(makeMesh('winch_stone_plinth', makeRoundedBox(L.baseW - 0.12 * S, L.plinthH, L.baseD - 0.12 * S, 0.022 * S, 2, smooth), matStone));
    upperPlinth.position.set(0, L.baseH + L.plinthH * 0.5, 0);
    animGroup.add(upperPlinth);

    const soleGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.94 * S, 0.01 * S, 2, smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sole = makeMesh(`winch_soleplate_${tag}`, bakeConvexEdgeHighlight(soleGeo.clone()), matIron);
        sole.position.set(sx * L.frameHalfX, L.plinthTopY + 0.015 * S, 0);
        animGroup.add(sole);
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`winch_anchor_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.frameHalfX + 0.065 * S * sx), L.plinthTopY + 0.028 * S, sz * 0.39 * S);
            animGroup.add(bolt);
        }
    }
    soleGeo.dispose();

    // 2. Twin Sculpted A-Frame Cast-Iron & Oak Stanchions
    const aFramePts = [
        [-0.42 * S, 0],
        [0.42 * S, 0],
        [0.36 * S, 0.10 * S],
        [0.16 * S, 0.70 * S],
        [0.10 * S, 0.78 * S],
        [-0.10 * S, 0.78 * S],
        [-0.16 * S, 0.70 * S],
        [-0.36 * S, 0.10 * S]
    ];
    const aFrameHole = [
        [-0.22 * S, 0.14 * S],
        [0.22 * S, 0.14 * S],
        [0.09 * S, 0.50 * S],
        [-0.09 * S, 0.50 * S]
    ];
    const aFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, L.frameThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [aFrameHole]
    }));
    const pillowGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, smooth);
    const greaseCupGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.020 * S, 0.03 * S], [0.034 * S, 0.055 * S], [0.034 * S, 0.075 * S], [0, 0.078 * S]], 10);
    const timberInsertGeo = makeRoundedBox(0.065 * S, 0.56 * S, 0.10 * S, 0.014 * S, 2, smooth);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`winch_aframe_${tag}`, aFrameGeo, matIron));
        stanchion.position.set(sx * L.frameHalfX, L.plinthTopY + 0.022 * S, 0);
        animGroup.add(stanchion);

        const pillow = makeMesh(`winch_pillow_block_${tag}`, bakeConvexEdgeHighlight(pillowGeo.clone()), matIron);
        pillow.position.set(sx * L.frameHalfX, L.axleY + 0.03 * S, 0);
        animGroup.add(pillow);

        const cup = makeMesh(`winch_grease_cup_${tag}`, greaseCupGeo, matBrass);
        cup.position.set(sx * L.frameHalfX, L.axleY + 0.092 * S, 0);
        animGroup.add(cup);

        for (const sz of [-1, 1]) {
            const pBolt = makeMesh(`winch_pillow_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            pBolt.position.set(sx * L.frameHalfX, L.axleY + 0.092 * S, sz * 0.082 * S);
            animGroup.add(pBolt);

            const oakBeam = makeMesh(`winch_oak_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, timberInsertGeo, matWood);
            oakBeam.position.set(sx * (L.frameHalfX + sx * 0.035 * S), L.plinthTopY + 0.35 * S, sz * 0.24 * S);
            oakBeam.rotation.x = sz * -0.30;
            animGroup.add(oakBeam);
        }
    }
    aFrameGeo.dispose();
    pillowGeo.dispose();
    greaseCupGeo.dispose();
    timberInsertGeo.dispose();
    boltGeo.dispose();

    // Structural Spreader Crossbeams & Rear X-Brace
    const spreaderW = L.frameHalfX * 2 - 0.04 * S;
    const frontBeam = markNamedPart(makeMesh('winch_spreader_front', bakeConvexEdgeHighlight(makeRoundedBox(spreaderW, 0.11 * S, 0.11 * S, 0.018 * S, 2, smooth)), matWood));
    frontBeam.position.set(0, L.plinthTopY + 0.14 * S, 0.33 * S);
    animGroup.add(frontBeam);

    const rearBeam = markNamedPart(makeMesh('winch_spreader_rear', bakeConvexEdgeHighlight(makeRoundedBox(spreaderW, 0.16 * S, 0.12 * S, 0.018 * S, 2, smooth)), matIron));
    rearBeam.position.set(0, L.plinthTopY + 0.36 * S, -0.28 * S);
    animGroup.add(rearBeam);

    const lowerRearTie = makeMesh('winch_tie_rod_rear', makeRoundedBox(spreaderW, 0.065 * S, 0.065 * S, 0.014 * S, 2, smooth), matIron);
    lowerRearTie.position.set(0, L.plinthTopY + 0.10 * S, -0.36 * S);
    animGroup.add(lowerRearTie);

    makeStrutBetween('winch_rear_brace_a', [-L.frameHalfX + 0.04 * S, L.plinthTopY + 0.12 * S, -0.34 * S], [L.frameHalfX - 0.04 * S, L.plinthTopY + 0.64 * S, -0.18 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('winch_rear_brace_b', [L.frameHalfX - 0.04 * S, L.plinthTopY + 0.12 * S, -0.34 * S], [-L.frameHalfX + 0.04 * S, L.plinthTopY + 0.64 * S, -0.18 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // Rear Riveted Load-Rating Nameplate Decal
    const matPlate = makeCanvasDecal('mat_winch_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F3D68A';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GATEHOUSE WINCH', w * 0.5, h * 0.44, w - 60);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MAX LOAD 12 TONS', w * 0.5, h * 0.76, w - 60);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.48 });
    mountSurfaceDecal('winch_rear_nameplate', rearBeam, matPlate, [0.46 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 3. Primary Rotary Assembly 1: Horizontal Windlass Chain Drum (`rotor_pivot`, spinAxis: 'x')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'windlass_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftLen = L.frameHalfX * 2 + 0.42 * S;
    const shaftGeo = makeLatheProfile([
        [0, -shaftLen * 0.5], [L.rAxle, -shaftLen * 0.5],
        [L.rAxle, shaftLen * 0.5], [0, shaftLen * 0.5]
    ], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('winch_main_axle', shaftGeo, matDrumIron)));
    shaftGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5],
        [L.rDrum * 1.04, -L.drumLen * 0.5],
        [L.rDrum * 0.96, -L.drumLen * 0.32],
        [L.rDrum, 0],
        [L.rDrum * 0.96, L.drumLen * 0.32],
        [L.rDrum * 1.04, L.drumLen * 0.5],
        [0, L.drumLen * 0.5]
    ], 16);
    barrelGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('winch_oak_drum', barrelGeo, matDrumWood)));
    barrelGeo.dispose();

    const cheekGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rFlange, -0.025 * S],
        [L.rFlange, 0.025 * S], [L.rFlange * 0.72, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    cheekGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`winch_drum_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDrumIron);
        cheek.position.set(sx * (L.drumLen * 0.5 - 0.02 * S), 0, 0);
        if (sx < 0) cheek.rotation.y = Math.PI;
        rotorPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Wrapped Heavy Forged Iron Chain Coils on Drum
    const coilCount = 7;
    const coilSpan = L.drumLen * 0.76;
    const coilGeo = new THREE.TorusGeometry(L.rDrum + 0.026 * S, 0.028 * S, 8, 18);
    coilGeo.rotateY(Math.PI * 0.5);
    for (let i = 0; i < coilCount; i++) {
        const u = (i / (coilCount - 1)) - 0.5;
        const coil = makeMesh(`winch_chain_coil_${i + 1}`, coilGeo, matChainSpin);
        coil.position.set(u * coilSpan, 0, 0);
        rotorPivot.add(coil);
    }
    coilGeo.dispose();

    // Main Bull Spur Gear on Right (-X) End of Rotor Pivot
    const bullGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rBull, L.rBull * 0.82, 0.48),
        0.075 * S, 0.011 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const bullGear = markNamedPart(makeMesh('winch_bull_gear', bullGearGeo, matBullGear));
    bullGear.position.set(L.pinionX, 0, 0);
    rotorPivot.add(bullGear);
    bullGearGeo.dispose();

    const bullHubGeo = makeLatheProfile([[0, -0.055 * S], [0.11 * S, -0.055 * S], [0.11 * S, 0.055 * S], [0, 0.055 * S]], 12);
    bullHubGeo.rotateZ(-Math.PI * 0.5);
    const bullHub = makeMesh('winch_bull_hub', bullHubGeo, matDrumIron);
    bullHub.position.set(L.pinionX, 0, 0);
    rotorPivot.add(bullHub);
    bullHubGeo.dispose();

    // Left (+X) Asymmetric Counter-Brake Drum on Rotor Pivot
    const brakeDrumGeo = makeLatheProfile([[0, -0.05 * S], [0.18 * S, -0.05 * S], [0.19 * S, 0.05 * S], [0, 0.05 * S]], 14);
    brakeDrumGeo.rotateZ(-Math.PI * 0.5);
    const brakeDrum = markNamedPart(makeMesh('winch_brake_drum', brakeDrumGeo, matDrumIron));
    brakeDrum.position.set(L.frameHalfX + 0.13 * S, 0, 0);
    rotorPivot.add(brakeDrum);
    brakeDrumGeo.dispose();

    // 4. Primary Rotary Assembly 2: Meshing Pinion & Capstan Crank (`gear_pivot`, spinAxis: 'x')
    const pinionBossGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.13 * S], [0, 0.13 * S]], 12);
    pinionBossGeo.rotateZ(Math.PI * 0.5);
    const pinionBoss = makeMesh('winch_pinion_bearing', pinionBossGeo, matIron);
    pinionBoss.position.set(-(L.frameHalfX + 0.02 * S), L.pinionY, L.pinionZ);
    animGroup.add(pinionBoss);
    pinionBossGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pinionX, L.pinionY, L.pinionZ], {
        role: 'drive_pinion', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const pinionTeeth = Math.max(8, Math.round(teethCount * 0.5));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(pinionTeeth, L.rPinion, L.rPinion * 0.78, 0.48),
        0.078 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('winch_drive_pinion', pinionGeo, matBullGear)));
    pinionGeo.dispose();

    const pinionShaftGeo = makeLatheProfile([[0, -0.11 * S], [0.042 * S, -0.11 * S], [0.042 * S, 0.11 * S], [0, 0.11 * S]], 10);
    pinionShaftGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('winch_pinion_shaft', pinionShaftGeo, matDrumIron));
    pinionShaftGeo.dispose();

    if (hasCrankWheel) {
        const wheelOffsetX = -0.095 * S;
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.028 * S, 8, 20);
        rimGeo.rotateY(Math.PI * 0.5);
        const wheelRim = markNamedPart(makeMesh('winch_crank_wheel', rimGeo, matDrumIron));
        wheelRim.position.set(wheelOffsetX, 0, 0);
        gearPivot.add(wheelRim);
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.028 * S, L.rWheel * 1.92, 0.032 * S, 0.008 * S, 1, smooth);
        for (let k = 0; k < 2; k++) {
            const spoke = makeMesh(`winch_crank_spoke_${k + 1}`, spokeGeo, matBullGear);
            spoke.position.set(wheelOffsetX, 0, 0);
            spoke.rotation.x = k * Math.PI * 0.5;
            gearPivot.add(spoke);
        }
        spokeGeo.dispose();

        // Dual Balanced Opposite Oak Crank Handles (0% radial eccentricity)
        const handleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.030 * S, 0.05 * S],
            [0.028 * S, 0.13 * S], [0.020 * S, 0.15 * S], [0, 0.15 * S]
        ], 10);
        handleGeo.rotateZ(Math.PI * 0.5);
        for (const sy of [-1, 1]) {
            const handle = makeMesh(`winch_crank_handle_${sy > 0 ? 'top' : 'bot'}`, handleGeo, matDrumWood);
            handle.position.set(wheelOffsetX - 0.015 * S, sy * (L.rWheel * 0.88), 0);
            gearPivot.add(handle);
        }
        handleGeo.dispose();
    }

    // 5. Right-Side Ratchet Pawl & Optional Curved Gear Guard Hood
    const pawlBase = makeMesh('winch_pawl_bracket', makeRoundedBox(0.11 * S, 0.09 * S, 0.16 * S, 0.014 * S, 1, smooth), matIron);
    pawlBase.position.set(-(L.frameHalfX + 0.06 * S), L.axleY + 0.25 * S, -0.22 * S);
    animGroup.add(pawlBase);

    const pawlArm = markNamedPart(makeMesh('winch_ratchet_pawl', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.048 * S, 0.22 * S, 0.010 * S, 1, smooth)), matBrass));
    pawlArm.position.set(L.pinionX, L.axleY + 0.31 * S, -0.14 * S);
    pawlArm.rotation.x = 0.28;
    animGroup.add(pawlArm);

    if (hasGearGuard) {
        const guardPts = [];
        const rGuard = L.rBull + 0.055 * S;
        const guardSteps = 10;
        for (let i = 0; i <= guardSteps; i++) {
            const ang = (0.15 + (i / guardSteps) * 0.72) * Math.PI;
            guardPts.push([Math.cos(ang) * rGuard, Math.sin(ang) * rGuard]);
        }
        for (let i = guardSteps; i >= 0; i--) {
            const ang = (0.15 + (i / guardSteps) * 0.72) * Math.PI;
            guardPts.push([Math.cos(ang) * (rGuard - 0.028 * S), Math.sin(ang) * (rGuard - 0.028 * S)]);
        }
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.13 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const guardMesh = markNamedPart(makeMesh('winch_gear_guard', guardGeo, matIron));
        guardMesh.position.set(L.pinionX, L.axleY, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const topBar = markNamedPart(makeMesh('winch_top_weather_bar', bakeConvexEdgeHighlight(makeRoundedBox(spreaderW + 0.18 * S, 0.08 * S, 0.12 * S, 0.016 * S, 2, smooth)), matWood));
        topBar.position.set(0, L.axleY + 0.34 * S, -0.02 * S);
        animGroup.add(topBar);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`winch_canopy_post_${sx > 0 ? 'l' : 'r'}`, [sx * L.frameHalfX, L.axleY + 0.05 * S, -0.02 * S], [sx * L.frameHalfX, L.axleY + 0.33 * S, -0.02 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 6. Left-Side Asymmetric Brake Lever, Circular Tension Gauge & Oil-Lantern Beacon
    const brakeShoe = makeMesh('winch_brake_shoe', makeRoundedBox(0.11 * S, 0.05 * S, 0.28 * S, 0.012 * S, 1, smooth), matIron);
    brakeShoe.position.set(L.frameHalfX + 0.13 * S, L.axleY + 0.21 * S, 0);
    animGroup.add(brakeShoe);

    const leverStem = makeStrutBetween('winch_brake_lever_stem', [L.frameHalfX + 0.13 * S, L.axleY + 0.21 * S, -0.10 * S], [L.frameHalfX + 0.22 * S, L.axleY + 0.36 * S, 0.24 * S], 0.020 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    const leverKnob = makeMesh('winch_brake_knob', new THREE.SphereGeometry(0.042 * S, 10, 8), matWood);
    leverKnob.position.set(L.frameHalfX + 0.22 * S, L.axleY + 0.36 * S, 0.24 * S);
    animGroup.add(leverKnob);

    // Circular Brass Tension Gauge on Front-Left A-Frame Cheek
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.85, 0], [L.rGauge * 1.06, 0.025 * S],
        [L.rGauge * 1.06, 0.075 * S], [L.rGauge, 0.088 * S], [0, 0.088 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('winch_tension_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.frameHalfX, L.plinthTopY + 0.44 * S, 0.27 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_winch_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6ECD4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F38';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = (0.75 + (t / 8) * 1.5) * Math.PI;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2A2F38';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * w * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#2A2F38';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    const dialSize = L.rGauge * 1.72;
    mountSurfaceDecal('winch_gauge_dial_face', gaugeBody, matGaugeDial, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Left-Rear Asymmetric Oil-Lantern Beacon Post (Localized Emissive)
    const lanternArmGeo = makeTaperedTube([
        [L.frameHalfX, L.axleY + 0.04 * S, -0.06 * S],
        [L.frameHalfX + 0.06 * S, L.axleY + 0.24 * S, -0.20 * S],
        [L.frameHalfX + 0.14 * S, L.axleY + 0.34 * S, -0.26 * S]
    ], [0.022 * S, 0.018 * S, 0.014 * S], 10, 8);
    animGroup.add(makeMesh('winch_lantern_arm', lanternArmGeo, matIron));
    lanternArmGeo.dispose();

    const lanX = L.frameHalfX + 0.14 * S;
    const lanY = L.axleY + 0.24 * S;
    const lanZ = -0.26 * S;
    const lanCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.055 * S, 0.035 * S], [0.018 * S, 0.075 * S], [0, 0.08 * S]], 10);
    const lanCap = makeMesh('winch_lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanY + 0.055 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.066 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const lanBase = makeMesh('winch_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.082 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCore = markNamedPart(makeMesh('winch_lantern_core', new THREE.CylinderGeometry(0.044 * S, 0.040 * S, 0.105 * S, 10), matGlow, false));
    lanCore.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCore);

    // 7. Front Fairlead Roller Guide & Catenary Drawbridge Chain Run (+Z)
    const fairleadBase = markNamedPart(makeMesh('winch_fairlead_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, smooth)), matIron));
    fairleadBase.position.set(0, L.plinthTopY + 0.075 * S, L.fairleadZ);
    animGroup.add(fairleadBase);

    const rollerGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rRoller * 1.25, -0.14 * S],
        [L.rRoller * 0.92, -0.06 * S], [L.rRoller * 0.92, 0.06 * S],
        [L.rRoller * 1.25, 0.14 * S], [0, 0.14 * S]
    ], 14);
    rollerGeo.rotateZ(-Math.PI * 0.5);
    const roller = makeMesh('winch_fairlead_roller', rollerGeo, matBrass);
    roller.position.set(0, L.plinthTopY + 0.17 * S, L.fairleadZ);
    animGroup.add(roller);
    rollerGeo.dispose();

    for (const sx of [-1, 1]) {
        const ear = makeMesh(`winch_fairlead_ear_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.16 * S, 0.14 * S, 0.012 * S, 1, smooth), matIron);
        ear.position.set(sx * 0.175 * S, L.plinthTopY + 0.17 * S, L.fairleadZ);
        animGroup.add(ear);
    }

    // Interlocking Forged Chain Links from Top of Drum Forward to Fairlead
    const linkGeo = new THREE.TorusGeometry(0.042 * S, 0.015 * S, 7, 14);
    linkGeo.scale(1.0, 1.45, 1.0);
    const chainStartY = L.axleY + L.rDrum + 0.02 * S;
    const chainEndY = L.plinthTopY + 0.24 * S;
    const chainStartZ = 0.08 * S;
    const chainEndZ = L.fairleadZ + 0.08 * S;
    const linkCount = 8;
    for (let i = 0; i < linkCount; i++) {
        const t = i / (linkCount - 1);
        const sag = Math.sin(t * Math.PI) * 0.055 * S;
        const ly = chainStartY * (1 - t) + chainEndY * t - sag;
        const lz = chainStartZ * (1 - t) + chainEndZ * t;
        const link = makeMesh(`winch_lead_link_${i + 1}`, linkGeo, matChainStatic);
        link.position.set(0, ly, lz);
        link.rotation.x = 0.72;
        if (i % 2 === 1) link.rotation.y = Math.PI * 0.5;
        animGroup.add(link);
    }
    linkGeo.dispose();

    // Rear Anchor Tie-Down Lug (-Z)
    const rearLug = makeMesh('winch_rear_anchor_lug', makeRoundedBox(0.24 * S, 0.12 * S, 0.14 * S, 0.018 * S, 1, smooth), matIron);
    rearLug.position.set(0, L.plinthTopY + 0.055 * S, -L.fairleadZ);
    animGroup.add(rearLug);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.plinthTopY + 0.22 * S, L.fairleadZ + 0.12 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.plinthTopY + 0.08 * S, -(L.fairleadZ + 0.09 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, upperPlinth], { name: 'col_winch_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([frontBeam, rearBeam, fairleadBase], { name: 'col_winch_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_winch_drum', type: 'capsule', axis: 'x', parentNode: rotorPivot, layer: 'mechanism' });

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