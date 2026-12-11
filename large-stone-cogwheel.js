// Asset: large_stone_cogwheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Monumental carved-stone rotary cogwheel on a stepped masonry & cast-iron cradle.
// Rig: rotary_mechanism (gear_pivot Z-spin, optional pawl_pivot latch) | Zeroed rest pose.

export const meta = {
    id: 'large_stone_cogwheel',
    name: 'Large Stone Cogwheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['cogwheel', 'stone', 'gear', 'ancient', 'steampunk', 'machinery', 'monolith'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_granite', options: ['ancient_granite', 'sandstone_brass', 'basalt_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 6, step: 2 },
        hasRatchetPawl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Granite Cogwheel',
            values: { colorway: 'ancient_granite', accentColor: '', teethCount: 12, spokeCount: 6, hasRatchetPawl: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 8-Tooth Mill Gear',
            values: { colorway: 'basalt_iron', accentColor: '', teethCount: 8, spokeCount: 4, hasRatchetPawl: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 16-Tooth Monolith',
            values: { colorway: 'sandstone_brass', accentColor: '', teethCount: 16, spokeCount: 6, hasRatchetPawl: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Runic Drive',
            values: { colorway: 'ancient_granite', accentColor: '#00E5FF', teethCount: 14, spokeCount: 6, hasRatchetPawl: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Four-Spoke Sandstone Gear',
            values: { colorway: 'sandstone_brass', accentColor: '#FF9E2C', teethCount: 10, spokeCount: 4, hasRatchetPawl: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['stone_gear_pedestal_drive', 'ancient_waterwheel_sluice', 'brass_torque_regulator', 'runic_counterweight_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_granite', 'sandstone_brass', 'basalt_iron'], 'ancient_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 6, 6);
    const hasRatchetPawl = options.hasRatchetPawl !== undefined ? Boolean(options.hasRatchetPawl) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasRatchetPawl, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ancient_granite: {
            stoneMain: '#7E8590',
            stoneTrim: '#636A75',
            stoneBase: '#525964',
            iron: '#3A414A',
            brass: '#D4A24C',
            wood: '#8A5D36',
            glow: '#FF9E2C'
        },
        sandstone_brass: {
            stoneMain: '#C9AE82',
            stoneTrim: '#A88B5E',
            stoneBase: '#876F4B',
            iron: '#453F3A',
            brass: '#DFAF52',
            wood: '#6E4726',
            glow: '#00E5FF'
        },
        basalt_iron: {
            stoneMain: '#505662',
            stoneTrim: '#3C424D',
            stoneBase: '#2F343D',
            iron: '#2A3038',
            brass: '#B8C4D0',
            wood: '#5A3A22',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.16 * S,
        baseH: 0.20 * S,
        baseD: 1.22 * S,
        stepW: 1.94 * S,
        stepH: 0.10 * S,
        stepD: 1.04 * S,
        axleY: 1.28 * S,
        rGear: 0.90 * S,
        rGearRoot: 0.72 * S,
        rInnerRim: 0.56 * S,
        rHub: 0.24 * S,
        rAxle: 0.085 * S,
        wheelThick: 0.24 * S,
        frontPierZ: 0.30 * S,
        rearPierZ: -0.32 * S,
        pawlX: 0.96 * S,
        pawlY: 1.62 * S,
        teethCount,
        spokeCount
    });

    const matStoneGear = makeMat('mat_cog_stone_gear', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.88, metalness: 0.03, microKind: 'stone', aoAxis: 'radial_z'
    });
    const matStoneGearTrim = makeMat('mat_cog_stone_gear_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04, microKind: 'stone', aoAxis: 'radial_z'
    });
    const matStoneBase = makeMat('mat_cog_stone_base', 'stone_mineral', {
        color: pal.stoneBase, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matStonePier = makeMat('mat_cog_stone_pier', 'primary_surface', {
        color: pal.stoneMain, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matIron = makeMat('mat_cog_iron_frame', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matIronSpin = makeMat('mat_cog_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_z'
    });
    const matBrassSpin = makeMat('mat_cog_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal', aoAxis: 'radial_z'
    });
    const matBrassStatic = makeMat('mat_cog_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matWood = makeMat('mat_cog_timber_pad', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlow = makeMat('mat_cog_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cog_stone_gear) matByName.mat_cog_stone_gear.color.set(p.stoneMain);
        if (matByName.mat_cog_stone_gear_trim) matByName.mat_cog_stone_gear_trim.color.set(p.stoneTrim);
        if (matByName.mat_cog_stone_base) matByName.mat_cog_stone_base.color.set(p.stoneBase);
        if (matByName.mat_cog_stone_pier) matByName.mat_cog_stone_pier.color.set(p.stoneMain);
        if (matByName.mat_cog_iron_frame) matByName.mat_cog_iron_frame.color.set(p.iron);
        if (matByName.mat_cog_iron_spin) matByName.mat_cog_iron_spin.color.set(p.iron);
        if (matByName.mat_cog_brass_spin) matByName.mat_cog_brass_spin.color.set(p.brass);
        if (matByName.mat_cog_brass_static) matByName.mat_cog_brass_static.color.set(p.brass);
        if (matByName.mat_cog_timber_pad) matByName.mat_cog_timber_pad.color.set(p.wood);
        if (matByName.mat_cog_rune_glow) {
            matByName.mat_cog_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_cog_rune_glow, g, 0.28);
            setNightEmissive(matByName.mat_cog_rune_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Masonry Foundation Plinth & Iron Anchor Clamps ----
    const basePlinth = markNamedPart(makeMesh(
        'cog_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matStoneBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperStep = markNamedPart(makeMesh(
        'cog_upper_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.024 * S, 2, 2.5)),
        matStonePier
    ));
    upperStep.position.set(0, L.baseH + L.stepH * 0.5 - 0.008 * S, 0);
    animGroup.add(upperStep);

    const pitCurb = makeMesh(
        'cog_wheel_pit_trough',
        makeRecessedPanel(1.36 * S, 0.07 * S, 0.42 * S, 0.08 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' }),
        matStoneBase
    );
    pitCurb.position.set(0, L.baseH + L.stepH + 0.02 * S, 0);
    animGroup.add(pitCurb);

    const clampGeo = makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.038 * S], [0.020 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clampMesh = makeMesh(`cog_anchor_clamp_${tag}`, clampGeo, matIron);
            clampMesh.position.set(sx * (L.stepW * 0.46), L.baseH + 0.042 * S, sz * (L.stepD * 0.44));
            const boltMesh = makeMesh(`cog_anchor_bolt_${tag}`, boltGeo, matBrassStatic);
            boltMesh.position.set(sx * (L.stepW * 0.46), L.baseH + 0.086 * S, sz * (L.stepD * 0.44));
            animGroup.add(clampMesh, boltMesh);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Rear Stone Monolith Buttress & Front Cast-Iron Bearing Stanchion ----
    const rearColH = L.axleY - (L.baseH + L.stepH) + 0.14 * S;
    const rearPier = markNamedPart(makeMesh(
        'cog_rear_stone_pier',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, rearColH, 0.24 * S, 0.032 * S, 2, 2.45, 0.86)),
        matStonePier
    ));
    rearPier.position.set(0, L.baseH + L.stepH + rearColH * 0.5 - 0.02 * S, L.rearPierZ);
    animGroup.add(rearPier);

    const rearKeystone = makeMesh(
        'cog_rear_keystone_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.11 * S, 0.30 * S, 0.022 * S, 2, 2.5)),
        matStoneBase
    );
    rearKeystone.position.set(0, L.axleY + 0.15 * S, L.rearPierZ);
    animGroup.add(rearKeystone);

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.68 * S, 0.28 * S, 0.024 * S, 2, 2.5, 0.72));
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`cog_rear_buttress_${sx > 0 ? 'l' : 'r'}`, wingGeo, matStoneBase);
        wing.position.set(sx * 0.39 * S, L.baseH + L.stepH + 0.32 * S, L.rearPierZ - 0.03 * S);
        wing.rotation.z = sx * 0.18;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const rearPlaque = makeMesh(
        'cog_rear_relief_plaque',
        makeRecessedPanel(0.42 * S, 0.38 * S, 0.06 * S, 0.045 * S, 0.026 * S, 0.010 * S, { upAxis: '-z' }),
        matIron
    );
    rearPlaque.position.set(0, L.baseH + L.stepH + 0.42 * S, L.rearPierZ - 0.135 * S);
    animGroup.add(rearPlaque);

    const frontStanchionH = L.axleY - (L.baseH + L.stepH) - 0.04 * S;
    const frontStanchion = markNamedPart(makeMesh(
        'cog_front_iron_stanchion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, frontStanchionH, 0.16 * S, 0.024 * S, 2, 2.5, 0.76)),
        matIron
    ));
    frontStanchion.position.set(0, L.baseH + L.stepH + frontStanchionH * 0.5 - 0.015 * S, L.frontPierZ);
    animGroup.add(frontStanchion);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `cog_front_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.46 * S, L.baseH + L.stepH + 0.02 * S, L.frontPierZ + 0.04 * S],
            [sx * 0.10 * S, L.axleY - 0.14 * S, L.frontPierZ],
            [0.044 * S, 0.034 * S],
            matIron,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const padGeo = makeRoundedBox(0.38 * S, 0.055 * S, 0.22 * S, 0.012 * S, 2, 2.5);
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const capBoltGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.05 * S, 6);
    for (const [tag, zPos] of [['front', L.frontPierZ], ['rear', L.rearPierZ]]) {
        const pad = makeMesh(`cog_timber_pad_${tag}`, padGeo, matWood);
        pad.position.set(0, L.axleY - 0.12 * S, zPos);
        const pillow = markNamedPart(makeMesh(`cog_pillow_block_${tag}`, pillowGeo, matIron));
        pillow.position.set(0, L.axleY, zPos);
        animGroup.add(pad, pillow);
        for (const sx of [-1, 1]) {
            const cb = makeMesh(`cog_pillow_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, capBoltGeo, matBrassStatic);
            cb.position.set(sx * 0.115 * S, L.axleY + 0.115 * S, zPos);
            animGroup.add(cb);
        }
    }
    padGeo.dispose();
    pillowGeo.dispose();
    capBoltGeo.dispose();

    const couplerGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.045 * S],
        [0.105 * S, 0.045 * S], [0.105 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    for (const [tag, zPos, rotX] of [['front', L.frontPierZ + 0.07 * S, Math.PI * 0.5], ['rear', L.rearPierZ - 0.09 * S, -Math.PI * 0.5]]) {
        const coupler = makeMesh(`cog_axle_coupler_${tag}`, couplerGeo, matBrassStatic);
        coupler.rotation.x = rotX;
        coupler.position.set(0, L.axleY, zPos);
        animGroup.add(coupler);
    }
    couplerGeo.dispose();

    // ---- 3. Spinning Stone Cogwheel Assembly (gear_pivot at [0, axleY, 0]) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const holeSegs = 28;
    const innerHolePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        innerHolePts.push([Math.cos(a) * L.rInnerRim, Math.sin(a) * L.rInnerRim]);
    }
    const cogOuterPts = makeCogPoints(teethCount, L.rGear, L.rGearRoot, 0.44);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogOuterPts, L.wheelThick, 0.022 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [innerHolePts]
    }));
    gearPivot.add(markNamedPart(makeMesh('cog_stone_toothed_rim', cogGeo, matStoneGear)));
    cogGeo.dispose();

    // Brass binding rings & chunky rivets on both front (+Z) and back (-Z) faces
    const bandRadius = (L.rGearRoot + L.rInnerRim) * 0.5;
    const bandGeo = new THREE.TorusGeometry(bandRadius, 0.022 * S, 8, 32);
    const rivetGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.028 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        const band = makeMesh(`cog_brass_band_${faceTag}`, bandGeo, matBrassSpin);
        band.position.set(0, 0, sz * (L.wheelThick * 0.5 + 0.008 * S));
        gearPivot.add(band);

        const rivetCount = spokeCount * 2;
        for (let r = 0; r < rivetCount; r++) {
            const ang = (r / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
            const rv = makeMesh(`cog_rim_rivet_${faceTag}_${r + 1}`, rivetGeo, matIronSpin);
            rv.position.set(
                Math.cos(ang) * bandRadius,
                Math.sin(ang) * bandRadius,
                sz * (L.wheelThick * 0.5 + 0.022 * S)
            );
            gearPivot.add(rv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // Sculpted tapered stone spokes + chamfered relief ribs
    const spokeLen = L.rInnerRim - L.rHub + 0.09 * S;
    const spokeMidR = (L.rInnerRim + L.rHub) * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, spokeLen, 0.16 * S, 0.020 * S, 2, 2.45));
    const ribGeo = makeRoundedBox(0.068 * S, spokeLen * 0.84, 0.20 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const microTilt = (rand() - 0.5) * 0.03;
        const spoke = makeMesh(`cog_stone_spoke_${i + 1}`, spokeGeo, matStoneGear);
        spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5 + microTilt;
        gearPivot.add(spoke);

        const rib = makeMesh(`cog_spoke_rib_${i + 1}`, ribGeo, matStoneGearTrim);
        rib.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(rib);
    }
    spokeGeo.dispose();
    ribGeo.dispose();

    // Central carved stone hub boss, brass collar flanges, rune ring & iron axle shaft
    const hubBossGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rHub * 0.86, -0.15 * S], [L.rHub, -0.11 * S],
        [L.rHub, 0.11 * S], [L.rHub * 0.86, 0.15 * S], [0, 0.15 * S]
    ], 16);
    hubBossGeo.rotateX(Math.PI * 0.5);
    const hubBoss = markNamedPart(makeMesh('cog_stone_hub_boss', hubBossGeo, matStoneGearTrim));
    gearPivot.add(hubBoss);
    hubBossGeo.dispose();

    const flangeRingGeo = new THREE.TorusGeometry(L.rHub * 0.72, 0.020 * S, 8, 20);
    const runeRingGeo = new THREE.TorusGeometry(L.rHub * 0.56, 0.014 * S, 8, 20);
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        const fl = makeMesh(`cog_hub_flange_${faceTag}`, flangeRingGeo, matBrassSpin);
        fl.position.set(0, 0, sz * 0.148 * S);
        const rr = makeMesh(`cog_hub_rune_ring_${faceTag}`, runeRingGeo, matGlow, false);
        rr.position.set(0, 0, sz * 0.154 * S);
        gearPivot.add(fl, rr);
    }
    flangeRingGeo.dispose();
    runeRingGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.37 * S], [L.rAxle, -0.37 * S], [L.rAxle, 0.37 * S], [0, 0.37 * S]
    ], 12);
    shaftGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('cog_iron_axle_shaft', shaftGeo, matIronSpin)));
    shaftGeo.dispose();

    // Circular ancient carved gear-crest medallion decal on front hub face
    const matHubCrest = makeCanvasDecal('mat_cog_hub_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E8DCC4';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII', cx, cy, w * 0.38);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('cog_hub_medallion_decal', hubBoss, matHubCrest, [L.rHub * 0.92, L.rHub * 0.92], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: gearPivot
    });

    // ---- 4. Hero Asymmetric Focal Accents: Ratchet Pawl, Torque Dial & Lantern ----
    if (hasRatchetPawl) {
        // Right-side (-X) cast-iron ratchet stanchion & articulated pawl_pivot
        const pawlPostH = L.pawlY - (L.baseH + L.stepH) + 0.06 * S;
        const pawlPost = markNamedPart(makeMesh(
            'cog_ratchet_stanchion',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, pawlPostH, 0.24 * S, 0.022 * S, 2, 2.5, 0.82)),
            matIron
        ));
        pawlPost.position.set(-L.pawlX, L.baseH + L.stepH + pawlPostH * 0.5 - 0.02 * S, 0);
        animGroup.add(pawlPost);

        const pawlPivot = markNamedPart(mountPivotAtLocal('pawl_pivot', animGroup, [-L.pawlX, L.pawlY, 0], {
            role: 'hinge_latch',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-18, 12] }
        }));
        const pawlOffset = makeOffsetGroup(pawlPivot, 'pawl_arm_offset', { rot: [0, 0, -0.22] });

        const pawlArm = makeMesh(
            'cog_ratchet_pawl_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.11 * S, 0.016 * S, 2, 2.5)),
            matBrassStatic
        );
        pawlArm.position.set(0.11 * S, 0, 0);
        const pawlPin = makeMesh(
            'cog_ratchet_hinge_pin',
            makeLatheProfile([[0, -0.09 * S], [0.048 * S, -0.09 * S], [0.048 * S, 0.09 * S], [0, 0.09 * S]], 10).rotateX(Math.PI * 0.5),
            matIron
        );
        const pawlWeight = makeMesh(
            'cog_ratchet_counterweight',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
            matIron
        );
        pawlWeight.position.set(-0.08 * S, 0.02 * S, 0);
        pawlOffset.add(pawlArm, pawlPin, pawlWeight);

        // Front-facing circular torque gauge mounted on the ratchet stanchion
        const dialHousing = makeMesh(
            'cog_torque_dial_housing',
            makeLatheProfile([[0, 0], [0.125 * S, 0], [0.125 * S, 0.065 * S], [0.11 * S, 0.075 * S], [0, 0.075 * S]], 16).rotateX(Math.PI * 0.5),
            matBrassStatic
        );
        dialHousing.position.set(-L.pawlX, L.baseH + L.stepH + 0.68 * S, 0.11 * S);
        animGroup.add(dialHousing);

        const matTorqueDial = makeCanvasDecal('mat_cog_torque_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#F2E7CE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2B3038';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.28, cy - h * 0.22);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2B3038';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TORQ', cx, cy + h * 0.22, w * 0.50);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.15,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.05
        });
        mountSurfaceDecal('cog_torque_dial_face', dialHousing, matTorqueDial, [0.19 * S, 0.19 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        // Left-side (+X) asymmetric brass maintenance lantern on rear plinth corner
        const lampPost = makeMesh(
            'cog_lantern_post',
            makeLatheProfile([[0, 0], [0.075 * S, 0], [0.055 * S, 0.08 * S], [0.036 * S, 0.82 * S], [0.068 * S, 0.86 * S], [0, 0.86 * S]], 10),
            matIron
        );
        lampPost.position.set(0.84 * S, L.baseH + L.stepH - 0.015 * S, -0.32 * S);
        const lampCore = makeMesh('cog_lantern_glow_core', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
        lampCore.position.set(0.84 * S, L.baseH + L.stepH + 0.92 * S, -0.32 * S);
        const lampCap = makeMesh(
            'cog_lantern_cap',
            makeLatheProfile([[0, 0], [0.105 * S, 0], [0.065 * S, 0.075 * S], [0, 0.11 * S]], 8),
            matBrassStatic
        );
        lampCap.position.set(0.84 * S, L.baseH + L.stepH + 0.98 * S, -0.32 * S);
        animGroup.add(lampPost, lampCore, lampCap);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.axleY, L.frontPierZ + 0.18 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, L.rearPierZ - 0.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, upperStep, rearPier, frontStanchion], {
        name: 'col_cogwheel_frame',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(gearPivot, {
        name: 'col_cogwheel_disc',
        type: 'box',
        parentNode: gearPivot,
        layer: 'mechanism'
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