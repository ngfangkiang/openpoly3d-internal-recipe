// Asset: miller_grindstone_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (rotor_pivot Y + gear_pivot Z)
// Proportions: vinyl_chibi artisan grain millstone, timber trestle, brass spur gear & optional hopper/lantern

export const meta = {
    id: 'miller_grindstone_gear',
    name: 'Miller Grindstone Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['miller', 'grindstone', 'millstone', 'gear', 'cogwheel', 'steampunk', 'machinery', 'grain_mill'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_granite', options: ['oak_granite', 'walnut_brass', 'iron_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasGrainHopper: { type: 'boolean', group: 'structure', default: true },
        hasLanternBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Granite Millstone',
            values: { colorway: 'oak_granite', accentColor: '', teethCount: 14, hasGrainHopper: true, hasLanternBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Top Drive',
            values: { colorway: 'iron_slate', accentColor: '', teethCount: 10, hasGrainHopper: false, hasLanternBeacon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Walnut Brass Mill',
            values: { colorway: 'walnut_brass', accentColor: '', teethCount: 18, hasGrainHopper: true, hasLanternBeacon: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Lantern Shift',
            values: { colorway: 'oak_granite', accentColor: '#FF9E2C', teethCount: 16, hasGrainHopper: true, hasLanternBeacon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hopperless Inspection Rig',
            values: { colorway: 'walnut_brass', accentColor: '#00E5FF', teethCount: 12, hasGrainHopper: false, hasLanternBeacon: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['waterwheel_drive_shaft', 'brass_grain_sifter', 'steam_boiler_furnace', 'wooden_flour_sack_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_granite', 'walnut_brass', 'iron_slate'], 'oak_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasGrainHopper = options.hasGrainHopper !== undefined ? Boolean(options.hasGrainHopper) : true;
    const hasLanternBeacon = options.hasLanternBeacon !== undefined ? Boolean(options.hasLanternBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasGrainHopper, hasLanternBeacon, nightMode, scale: S });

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
        oak_granite: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            stone: '#8B929B',
            plinth: '#525964',
            iron: '#3A414A',
            brass: '#D4A24C',
            flour: '#FFF4DF',
            glow: '#FF9E2C'
        },
        walnut_brass: {
            wood: '#6E4726',
            woodDark: '#4B2F18',
            stone: '#9C968C',
            plinth: '#484C54',
            iron: '#2F343D',
            brass: '#E2B45A',
            flour: '#F6E8CC',
            glow: '#FFB347'
        },
        iron_slate: {
            wood: '#7A5B43',
            woodDark: '#4E3A2B',
            stone: '#6D7682',
            plinth: '#3B424C',
            iron: '#2C313A',
            brass: '#B8C4D0',
            flour: '#EDE5D5',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        hasGrainHopper,
        hasLanternBeacon,
        baseW: 1.54 * S,
        baseH: 0.09 * S,
        collarH: 0.05 * S,
        plinthTopY: 0.14 * S,
        baseD: 1.18 * S,
        postX: 0.54 * S,
        postZFront: 0.28 * S,
        postZBack: -0.34 * S,
        postW: 0.11 * S,
        deckY: 0.72 * S,
        deckThick: 0.08 * S,
        stoneZ: 0.02 * S,
        rStone: 0.43 * S,
        bedH: 0.15 * S,
        runnerH: 0.17 * S,
        axleY: 0.44 * S,
        gearZ: 0.40 * S,
        rGear: 0.24 * S,
        rBevel: 0.21 * S,
        rShaft: 0.048 * S,
        gearboxZ: -0.30 * S,
        rLantern: 0.072 * S,
        rGauge: 0.105 * S
    });

    const matPlinth = makeMat('mat_mill_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matBedstone = makeMat('mat_mill_bedstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.02, microKind: 'stone'
    });
    const matRunnerStone = makeMat('mat_mill_runner_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.85, metalness: 0.03, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matWood = makeMat('mat_mill_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_mill_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matIronSpinZ = makeMat('mat_mill_iron_z', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matIronSpinY = makeMat('mat_mill_iron_y', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpinZ = makeMat('mat_mill_brass_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrassSpinY = makeMat('mat_mill_brass_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFlour = makeMat('mat_mill_flour', 'primary_surface', {
        color: pal.flour, roughness: 0.88, metalness: 0.0
    });
    const matGlass = makeMat('mat_mill_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plinth) matByName.mat_mill_plinth.color.set(p.plinth);
        if (matByName.mat_mill_bedstone) matByName.mat_mill_bedstone.color.set(p.stone);
        if (matByName.mat_mill_runner_stone) matByName.mat_mill_runner_stone.color.set(p.stone);
        if (matByName.mat_mill_wood) matByName.mat_mill_wood.color.set(p.wood);
        if (matByName.mat_mill_wood_dark) matByName.mat_mill_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mill_iron) matByName.mat_mill_iron.color.set(p.iron);
        if (matByName.mat_mill_iron_z) matByName.mat_mill_iron_z.color.set(p.iron);
        if (matByName.mat_mill_iron_y) matByName.mat_mill_iron_y.color.set(p.iron);
        if (matByName.mat_mill_brass) matByName.mat_mill_brass.color.set(p.brass);
        if (matByName.mat_mill_brass_z) matByName.mat_mill_brass_z.color.set(p.brass);
        if (matByName.mat_mill_brass_y) matByName.mat_mill_brass_y.color.set(p.brass);
        if (matByName.mat_mill_flour) matByName.mat_mill_flour.color.set(p.flour);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.30);
            setNightEmissive(matByName.mat_mill_glow, g, 1.65);
        }
    });

    // 1. Stepped Flagstone Plinth & Corner Anchor Bolts
    const plinthBase = markNamedPart(makeMesh(
        'mill_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 2, 2.5)),
        matPlinth
    ));
    plinthBase.position.set(0, L.baseH * 0.5, -0.02 * S);
    animGroup.add(plinthBase);

    const plinthCollar = makeMesh(
        'mill_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.collarH, L.baseD - 0.14 * S, 0.02 * S, 2, 2.5)),
        matPlinth
    );
    plinthCollar.position.set(0, L.baseH + L.collarH * 0.5, -0.02 * S);
    animGroup.add(plinthCollar);

    const anchorBoltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mill_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matIron);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH + 0.014 * S, -0.02 * S + sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Heavy Timber Trestle Frame, Knee Braces & Iron Gussets
    const postH = L.deckY - L.plinthTopY + 0.04 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, 2.5));
    const gussetGeo = makeRoundedBox(L.postW + 0.024 * S, 0.075 * S, L.postW + 0.024 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [tagZ, pz] of [['f', L.postZFront], ['b', L.postZBack]]) {
            const post = makeMesh(`mill_trestle_post_${sx > 0 ? 'l' : 'r'}_${tagZ}`, postGeo, matWood);
            post.position.set(sx * L.postX, L.plinthTopY + postH * 0.5 - 0.02 * S, pz);
            post.rotation.z = (rand() - 0.5) * 0.022;
            animGroup.add(post);

            const baseBoot = makeMesh(`mill_post_shoe_${sx > 0 ? 'l' : 'r'}_${tagZ}`, gussetGeo, matIron);
            baseBoot.position.set(sx * L.postX, L.plinthTopY + 0.03 * S, pz);
            animGroup.add(baseBoot);
        }
    }
    postGeo.dispose();
    gussetGeo.dispose();

    const railSpanX = L.postX * 2 - L.postW * 0.7;
    const frontBeam = markNamedPart(makeMesh(
        'mill_front_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(railSpanX, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.5)),
        matWoodDark
    ));
    frontBeam.position.set(0, L.axleY, L.postZFront);
    animGroup.add(frontBeam);

    const rearBeam = makeMesh(
        'mill_rear_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(railSpanX, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.5)),
        matWoodDark
    );
    rearBeam.position.set(0, L.axleY, L.postZBack);
    animGroup.add(rearBeam);

    const sideSpanZ = L.postZFront - L.postZBack - L.postW * 0.7;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.085 * S, sideSpanZ, 0.014 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sRail = makeMesh(`mill_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWoodDark);
        sRail.position.set(sx * L.postX, L.plinthTopY + 0.14 * S, (L.postZFront + L.postZBack) * 0.5);
        animGroup.add(sRail);

        makeStrutBetween(
            `mill_knee_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.postX, L.plinthTopY + 0.22 * S, L.postZBack],
            [sx * L.postX, L.deckY - 0.04 * S, L.postZFront * 0.25],
            0.032 * S,
            matWoodDark,
            { embed: 0.025 * S, parent: animGroup }
        );
    }
    sideRailGeo.dispose();

    const millDeck = markNamedPart(makeMesh(
        'mill_timber_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.22 * S, L.deckThick, 0.94 * S, 0.022 * S, 2, 2.5)),
        matWood
    ));
    millDeck.position.set(0, L.deckY, -0.02 * S);
    animGroup.add(millDeck);

    // 3. Rear Cast-Iron Gearbox Housing, Cooling Ribs & Flanged Pipe Ports
    const gearbox = markNamedPart(makeMesh(
        'mill_rear_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.44 * S, 0.34 * S, 0.032 * S, 2, 2.55)),
        matIron
    ));
    gearbox.position.set(0, L.axleY, L.gearboxZ);
    animGroup.add(gearbox);

    const ribGeo = makeRoundedBox(0.68 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`mill_gearbox_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(0, L.axleY - 0.10 * S + i * 0.10 * S, L.gearboxZ - 0.18 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearPlate = makeMesh(
        'mill_rear_brass_plate',
        makeRoundedBox(0.24 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    rearPlate.position.set(0, L.axleY, L.gearboxZ - 0.21 * S);
    animGroup.add(rearPlate);

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.19 * S],
        [0.135 * S, 0.19 * S],
        [0.135 * S, 0.23 * S],
        [0, 0.23 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mill_drive_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.43 * S, L.axleY, L.gearboxZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Front pillow-block bearing supporting the Z-axis gear shaft
    const bearingBlock = markNamedPart(makeMesh(
        'mill_front_bearing_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.17 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
        matIron
    ));
    bearingBlock.position.set(0, L.axleY, L.postZFront + 0.03 * S);
    animGroup.add(bearingBlock);

    const matGuildBadge = makeCanvasDecal('mat_mill_guild_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2616';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E2B45A';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF4DF';
        ctx2d.lineWidth = 7;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.12, h * 0.5 + Math.sin(a) * h * 0.12);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E2B45A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', w * 0.5, h * 0.51, w * 0.35);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.40 });

    const badgeDisk = makeMesh(
        'mill_guild_plaque_base',
        makeLatheProfile([[0, -0.015 * S], [0.068 * S, -0.015 * S], [0.068 * S, 0.015 * S], [0, 0.015 * S]], 16),
        matBrass
    );
    badgeDisk.rotation.x = Math.PI * 0.5;
    badgeDisk.position.set(-0.34 * S, L.axleY, L.postZFront + 0.044 * S);
    animGroup.add(badgeDisk);
    mountSurfaceDecal('mill_guild_badge_decal', badgeDisk, matGuildBadge, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Stationary Lower Bedstone, Iron Hoop & Front Flour Discharge Chute
    const bedBottomY = L.deckY + L.deckThick * 0.5 - 0.012 * S;
    const bedstoneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStone * 0.97, 0],
        [L.rStone, 0.018 * S],
        [L.rStone, L.bedH - 0.018 * S],
        [L.rStone * 0.97, L.bedH],
        [0, L.bedH]
    ], 24));
    const bedstone = markNamedPart(makeMesh('mill_lower_bedstone', bedstoneGeo, matBedstone));
    bedstone.position.set(0, bedBottomY, L.stoneZ);
    animGroup.add(bedstone);
    bedstoneGeo.dispose();

    const bedHoopGeo = new THREE.TorusGeometry(L.rStone + 0.006 * S, 0.018 * S, 8, 24);
    bedHoopGeo.rotateX(Math.PI * 0.5);
    const bedHoop = makeMesh('mill_bedstone_iron_hoop', bedHoopGeo, matIron);
    bedHoop.position.set(0, bedBottomY + L.bedH * 0.48, L.stoneZ);
    animGroup.add(bedHoop);
    bedHoopGeo.dispose();

    const chute = markNamedPart(makeMesh(
        'mill_flour_chute',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.24 * S, 0.01 * S, 2, 2.5)),
        matWoodDark
    ));
    chute.position.set(0.24 * S, bedBottomY + 0.04 * S, L.stoneZ + L.rStone + 0.03 * S);
    chute.rotation.x = 0.26;
    chute.rotation.y = 0.34;
    animGroup.add(chute);

    const flourMound = makeMesh(
        'mill_flour_mound',
        makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.3, seed: 17 }),
        matFlour
    );
    flourMound.position.set(0.25 * S, bedBottomY + 0.062 * S, L.stoneZ + L.rStone + 0.05 * S);
    flourMound.rotation.y = 0.34;
    animGroup.add(flourMound);

    // 5. Vertical Rotary Assembly: Runner Grindstone + Spindle + Crown Pinion (rotor_pivot around Y)
    const runnerBaseY = bedBottomY + L.bedH + 0.008 * S;
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, runnerBaseY, L.stoneZ], {
        role: 'grindstone_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStone * 0.94, 0],
        [L.rStone * 0.96, 0.02 * S],
        [L.rStone * 0.96, L.runnerH - 0.024 * S],
        [L.rStone * 0.91, L.runnerH],
        [0.14 * S, L.runnerH],
        [0.10 * S, L.runnerH - 0.045 * S],
        [0, L.runnerH - 0.045 * S]
    ], 24));
    rotorPivot.add(markNamedPart(makeMesh('mill_runner_grindstone', runnerGeo, matRunnerStone)));
    runnerGeo.dispose();

    const runnerHoopGeo = new THREE.TorusGeometry(L.rStone * 0.96 + 0.008 * S, 0.02 * S, 8, 24);
    runnerHoopGeo.rotateX(Math.PI * 0.5);
    const runnerHoop = makeMesh('mill_runner_brass_hoop', runnerHoopGeo, matBrassSpinY);
    runnerHoop.position.set(0, L.runnerH * 0.52, 0);
    rotorPivot.add(runnerHoop);
    runnerHoopGeo.dispose();

    // Radial stone dressing ridges on runner crown (visible in top_down & spinning motion)
    const furrowGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.21 * S, 0.005 * S, 1, 2.5);
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const furrow = makeMesh(`mill_runner_rib_${k + 1}`, furrowGeo, matBrassSpinY);
        const rMid = L.rStone * 0.58;
        furrow.position.set(Math.sin(ang) * rMid, L.runnerH + 0.004 * S, Math.cos(ang) * rMid);
        furrow.rotation.y = ang + 0.28;
        rotorPivot.add(furrow);
    }
    furrowGeo.dispose();

    // Vertical main drive spindle & top iron rynd cross-bar
    const spindleYBot = -(runnerBaseY - L.axleY + 0.08 * S);
    const spindleYTop = L.runnerH + 0.035 * S;
    const spindleGeo = makeLatheProfile([
        [0, spindleYBot],
        [L.rShaft, spindleYBot],
        [L.rShaft, spindleYTop],
        [L.rShaft * 0.65, spindleYTop + 0.025 * S],
        [0, spindleYTop + 0.025 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('mill_vertical_spindle', spindleGeo, matIronSpinY)));
    spindleGeo.dispose();

    const ryndBar = makeMesh(
        'mill_spindle_rynd',
        makeRoundedBox(0.24 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5),
        matIronSpinY
    );
    ryndBar.position.set(0, L.runnerH - 0.02 * S, 0);
    rotorPivot.add(ryndBar);

    // Horizontal crown bevel cogwheel under the deck on the same vertical spindle
    const bevelCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(Math.max(8, teethCount - 2), L.rBevel, L.rBevel * 0.78, 0.45),
        0.068 * S,
        0.01 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const bevelCog = markNamedPart(makeMesh('mill_crown_bevel_gear', bevelCogGeo, matBrassSpinY));
    bevelCog.position.set(0, -(runnerBaseY - L.axleY) + 0.05 * S, 0);
    rotorPivot.add(bevelCog);
    bevelCogGeo.dispose();

    // 6. Front Meshing Spur Gear & Flywheel Assembly (gear_pivot around Z)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'drive_spur_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -21, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spurCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46),
        0.088 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 2 }
    ));
    gearPivot.add(markNamedPart(makeMesh('mill_primary_spur_gear', spurCogGeo, matBrassSpinZ)));
    spurCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.15 * S],
        [0.052 * S, -0.15 * S],
        [0.052 * S, -0.055 * S],
        [0.095 * S, -0.055 * S],
        [0.095 * S, 0.072 * S],
        [0.058 * S, 0.092 * S],
        [0, 0.092 * S]
    ], 14);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('mill_spur_gear_hub', gearHubGeo, matIronSpinZ));
    gearHubGeo.dispose();

    const flywheelRimGeo = new THREE.TorusGeometry(L.rGear * 0.64, 0.022 * S, 8, 20);
    const flywheelRim = makeMesh('mill_gear_inner_rim', flywheelRimGeo, matIronSpinZ);
    flywheelRim.position.set(0, 0, 0.048 * S);
    gearPivot.add(flywheelRim);
    flywheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rGear * 1.24, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let s = 0; s < 2; s++) {
        const spoke = makeMesh(`mill_gear_spoke_${s + 1}`, spokeGeo, matBrassSpinZ);
        spoke.position.set(0, 0, 0.048 * S);
        spoke.rotation.z = s * Math.PI * 0.5 + Math.PI * 0.25;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 7. Optional Structure 1: Overhead Wooden Grain Hopper & Feed Shoe
    if (hasGrainHopper) {
        const gallowsH = L.bedH + L.runnerH + 0.34 * S;
        const gallowsZ = -0.22 * S;
        const gallowsX = 0.52 * S;
        const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, gallowsH, 0.078 * S, 0.012 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const gp = makeMesh(`mill_hopper_post_${sx > 0 ? 'l' : 'r'}`, gPostGeo, matWoodDark);
            gp.position.set(sx * gallowsX, L.deckY + gallowsH * 0.5, gallowsZ);
            animGroup.add(gp);

            makeStrutBetween(
                `mill_hopper_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * gallowsX, L.deckY + gallowsH - 0.05 * S, gallowsZ],
                [sx * 0.17 * S, L.deckY + gallowsH - 0.05 * S, L.stoneZ],
                0.03 * S,
                matWoodDark,
                { embed: 0.025 * S, parent: animGroup }
            );
        }
        gPostGeo.dispose();

        const crossTop = makeMesh(
            'mill_hopper_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(gallowsX * 2 + 0.10 * S, 0.068 * S, 0.072 * S, 0.012 * S, 2, 2.5)),
            matWood
        );
        crossTop.position.set(0, L.deckY + gallowsH - 0.02 * S, gallowsZ);
        animGroup.add(crossTop);

        const hopperCenterY = L.deckY + gallowsH + 0.02 * S;
        const hopperBin = markNamedPart(makeMesh(
            'mill_grain_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.32 * S, 0.022 * S, { segments: 2, smoothness: 2.5, taper: 1.52 })),
            matWood
        ));
        hopperBin.position.set(0, hopperCenterY, L.stoneZ);
        animGroup.add(hopperBin);

        const hopperRim = makeMesh(
            'mill_hopper_iron_rim',
            makeRoundedBox(0.51 * S, 0.032 * S, 0.51 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        hopperRim.position.set(0, hopperCenterY + 0.132 * S, L.stoneZ);
        animGroup.add(hopperRim);

        const grainPile = makeMesh(
            'mill_hopper_grain_mound',
            makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 42 }),
            matFlour
        );
        grainPile.position.set(0, hopperCenterY + 0.125 * S, L.stoneZ);
        animGroup.add(grainPile);

        const feedShoe = makeMesh(
            'mill_hopper_feed_shoe',
            makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.012 * S, { segments: 1, smoothness: 2.5, taper: 1.25 }),
            matBrass
        );
        feedShoe.position.set(0, hopperCenterY - 0.19 * S, L.stoneZ);
        animGroup.add(feedShoe);
    }

    // 8. Optional Structure 2: Asymmetric Side Oil Lantern Beacon & Brass RPM Gauge
    if (hasLanternBeacon) {
        const lanX = L.postX + 0.16 * S;
        const lanY = L.deckY + 0.24 * S;
        const lanZ = L.postZFront;

        const lanPost = makeMesh(
            'mill_lantern_bracket_post',
            makeRoundedBox(0.052 * S, 0.34 * S, 0.052 * S, 0.01 * S, 1, 2.5),
            matIron
        );
        lanPost.position.set(L.postX + 0.02 * S, L.deckY + 0.16 * S, lanZ);
        animGroup.add(lanPost);

        makeStrutBetween(
            'mill_lantern_hook_arm',
            [L.postX + 0.02 * S, L.deckY + 0.31 * S, lanZ],
            [lanX, L.deckY + 0.31 * S, lanZ],
            0.018 * S,
            matIron,
            { embed: 0.018 * S, parent: animGroup }
        );

        const lanCap = makeMesh(
            'mill_lantern_cap',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 1.18, 0],
                [L.rLantern * 0.72, 0.048 * S],
                [0.022 * S, 0.072 * S],
                [0, 0.072 * S]
            ], 12),
            matBrass
        );
        lanCap.position.set(lanX, lanY + 0.02 * S, lanZ);
        animGroup.add(lanCap);

        const lanBase = makeMesh(
            'mill_lantern_base',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 1.05, 0],
                [L.rLantern * 1.05, 0.036 * S],
                [0, 0.036 * S]
            ], 12),
            matBrass
        );
        lanBase.position.set(lanX, lanY - 0.115 * S, lanZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh(
            'mill_lantern_glass',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 0.88, 0],
                [L.rLantern * 0.94, 0.055 * S],
                [L.rLantern * 0.86, 0.11 * S],
                [0, 0.11 * S]
            ], 12),
            matGlass,
            false
        );
        lanGlass.position.set(lanX, lanY - 0.085 * S, lanZ);
        animGroup.add(lanGlass);

        const lanFlame = markNamedPart(makeMesh(
            'mill_lantern_flame_core',
            new THREE.SphereGeometry(0.038 * S, 10, 8),
            matGlow,
            false
        ));
        lanFlame.position.set(lanX, lanY - 0.035 * S, lanZ);
        animGroup.add(lanFlame);

        // Opposite side circular brass RPM gauge (asymmetric silhouette balance)
        const gaugePos = [-L.postX - 0.02 * S, L.deckY + 0.14 * S, lanZ];
        const gaugeStem = makeMesh(
            'mill_rpm_gauge_stem',
            makeRoundedBox(0.045 * S, 0.18 * S, 0.045 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        gaugeStem.position.set(gaugePos[0], L.deckY + 0.06 * S, lanZ);
        animGroup.add(gaugeStem);

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.04 * S],
            [L.rGauge, -0.04 * S],
            [L.rGauge, 0.032 * S],
            [L.rGauge * 0.90, 0.042 * S],
            [0, 0.042 * S]
        ], 18);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('mill_rpm_gauge_housing', gaugeBodyGeo, matBrass));
        gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const matRpmDial = makeCanvasDecal('mat_mill_rpm_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B2028';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#E2B45A';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 11;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF4DF';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.45);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('mill_rpm_gauge_dial', gaugeBody, matRpmDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.66 * S, L.axleY, L.gearboxZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.66 * S, L.axleY, L.gearboxZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_miller_grindstone_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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