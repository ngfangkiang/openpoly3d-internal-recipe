// Asset: jade_crystal_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot + focusing rings)
// Style: vinyl_chibi East-Asian jade sanctum defense turret with stepped stone plinth and faceted crystal emitter

export const meta = {
    id: 'jade_crystal_turret',
    name: 'Jade Crystal Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_turret', 'crystal_emitter', 'night_glow'],
    sceneTags: ['turret', 'tower_defense', 'jade', 'crystal', 'arcane', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_jade', options: ['imperial_jade', 'celadon_gold', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.7, max: 2.8, step: 0.2 },
        crystalTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRunicBastion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Jade Sentinel',
            values: { colorway: 'imperial_jade', accentColor: '', towerHeight: 2.2, crystalTier: 2, hasRunicBastion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Emitter',
            values: { colorway: 'celadon_gold', accentColor: '', towerHeight: 1.7, crystalTier: 1, hasRunicBastion: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lotus Citadel Turret',
            values: { colorway: 'imperial_jade', accentColor: '#00E5FF', towerHeight: 2.8, crystalTier: 3, hasRunicBastion: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Obsidian Surge',
            values: { colorway: 'obsidian_jade', accentColor: '#00FFAA', towerHeight: 2.2, crystalTier: 3, hasRunicBastion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Celadon Spire Pedestal',
            values: { colorway: 'celadon_gold', accentColor: '#FF9E2C', towerHeight: 2.4, crystalTier: 2, hasRunicBastion: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['jade_crystal_wall_segment', 'arcane_frost_obelisk', 'gilded_arrow_ballista', 'dragon_gate_bastion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_jade', 'celadon_gold', 'obsidian_jade'], 'imperial_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.7, 2.8, 2.2);
    const crystalTier = clampInt(options.crystalTier, 1, 3, 2);
    const hasRunicBastion = options.hasRunicBastion !== undefined ? Boolean(options.hasRunicBastion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, crystalTier, hasRunicBastion, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_jade: {
            stone: '#6B747E', trim: '#D6DDD8', jade: '#248F68', crystal: '#32C78E',
            brass: '#D4A24C', bronze: '#353C45', glow: '#38FFB8'
        },
        celadon_gold: {
            stone: '#83918B', trim: '#EAE4D4', jade: '#43AD84', crystal: '#64DFB0',
            brass: '#E2B458', bronze: '#42494F', glow: '#64FFDA'
        },
        obsidian_jade: {
            stone: '#333942', trim: '#6D7884', jade: '#197555', crystal: '#28B884',
            brass: '#C6933E', bronze: '#232830', glow: '#00FFAA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.22 * S;
    const plinthH2 = 0.16 * S;
    const shaftBotY = plinthH1 + plinthH2 - 0.02 * S;
    const shaftH = towerHeight * 0.56 * S;
    const deckH = 0.16 * S;
    const deckY = shaftBotY + shaftH;
    const slewH = 0.11 * S;
    const yawPivotY = deckY + deckH + slewH;
    const trunnionLocalY = 0.36 * S;
    const barrelLen = (0.94 + (crystalTier - 1) * 0.14) * S;

    const L = strictLayout({
        S, towerHeight, crystalTier, hasRunicBastion,
        rPlinth1: 1.24 * S, plinthH1,
        rPlinth2: 1.02 * S, plinthH2,
        shaftBotY, shaftW: 0.98 * S, shaftH, shaftD: 0.98 * S, shaftTaper: 0.86,
        deckW: 1.12 * S, deckH, deckD: 1.12 * S, deckY,
        rSlew: 0.44 * S, slewH, yawPivotY,
        trunnionLocalY, cradleInnerHalfW: 0.24 * S,
        rBarrel: 0.145 * S, barrelLen,
        rRingOuter: 0.33 * S, rRingInner: 0.23 * S,
        recoilStroke: 0.20 * S
    });

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, weathering: 'subtle'
    });
    const matJade = makeMat('mat_turret_jade', 'primary_surface', {
        color: pal.jade, roughness: 0.28, metalness: 0.10, clearcoat: 0.40, clearcoatRoughness: 0.18
    });
    const matCrystal = makeMat('mat_turret_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16, clearcoat: 0.72, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.24
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_turret_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matSlewBrass = makeMat('mat_turret_slew_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingBrass = makeMat('mat_turret_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRingJade = makeMat('mat_turret_ring_jade', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.14, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_turret_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    const matWadangDecal = makeCanvasDecal('mat_turret_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.bronze, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });

    const matCrestDecal = makeCanvasDecal('mat_turret_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.jade, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.24, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_jade) matByName.mat_turret_jade.color.set(p.jade);
        if (matByName.mat_turret_crystal) {
            matByName.mat_turret_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_turret_crystal, g, 0.06);
            setNightEmissive(matByName.mat_turret_crystal, g, 0.24);
        }
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_slew_brass) matByName.mat_turret_slew_brass.color.set(p.brass);
        if (matByName.mat_turret_ring_brass) matByName.mat_turret_ring_brass.color.set(p.brass);
        if (matByName.mat_turret_ring_jade) matByName.mat_turret_ring_jade.color.set(p.crystal);
        if (matByName.mat_turret_bronze) matByName.mat_turret_bronze.color.set(p.bronze);
        if (matByName.mat_turret_core_glow) {
            matByName.mat_turret_core_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_turret_core_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Octagonal Miniature Plinth ----
    const plinth1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth1, 0], [L.rPlinth1, L.plinthH1 * 0.78],
        [L.rPlinth1 - 0.06 * S, L.plinthH1], [0, L.plinthH1]
    ], 8));
    const plinth1 = markNamedPart(makeMesh('plinth_tier_1', plinth1Geo, matStone));
    plinth1.rotation.y = Math.PI / 8;
    animGroup.add(plinth1);

    const plinth2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth2, 0], [L.rPlinth2, L.plinthH2 * 0.76],
        [L.rPlinth2 - 0.05 * S, L.plinthH2], [0, L.plinthH2]
    ], 8));
    const plinth2 = markNamedPart(makeMesh('plinth_tier_2', plinth2Geo, matTrim));
    plinth2.position.y = L.plinthH1 - 0.012 * S;
    plinth2.rotation.y = Math.PI / 8;
    animGroup.add(plinth2);

    const plinthRingGeo = makeLatheProfile([
        [L.rPlinth2 - 0.04 * S, 0], [L.rPlinth2 + 0.025 * S, 0],
        [L.rPlinth2 + 0.025 * S, 0.036 * S], [L.rPlinth2 - 0.04 * S, 0.036 * S]
    ], 8);
    const plinthRing = makeMesh('plinth_brass_ring', plinthRingGeo, matBrass);
    plinthRing.position.y = L.plinthH1 + L.plinthH2 * 0.42;
    plinthRing.rotation.y = Math.PI / 8;
    animGroup.add(plinthRing);

    // ---- 2. Tapered Stone & Jade Tower Shaft ----
    const towerShaft = markNamedPart(makeMesh(
        'tower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.12 * S, 2, 2.45, L.shaftTaper)),
        matStone
    ));
    towerShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    const waistScale = 1 - (1 - L.shaftTaper) * 0.5;
    const waistCollar = makeMesh(
        'shaft_waist_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * waistScale + 0.12 * S, 0.11 * S, L.shaftD * waistScale + 0.12 * S, 0.03 * S, 2, 2.5)),
        matBrass
    );
    waistCollar.position.set(0, L.shaftBotY + L.shaftH * 0.50, 0);
    animGroup.add(waistCollar);

    const capitalDeck = markNamedPart(makeMesh(
        'shaft_capital_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45, 1.06)),
        matTrim
    ));
    capitalDeck.position.set(0, L.deckY + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(capitalDeck);

    const cornerSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const inlayGeo = makeRoundedBox(0.11 * S, L.shaftH * 0.86, 0.11 * S, 0.025 * S, 1, 2.5);
    let inlayIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            inlayIdx++;
            const inlay = makeMesh(`shaft_jade_inlay_${inlayIdx}`, inlayGeo, matJade);
            const midHalf = L.shaftW * 0.5 * waistScale;
            inlay.position.set(sx * (midHalf - 0.04 * S), L.shaftBotY + L.shaftH * 0.50, sz * (midHalf - 0.04 * S));
            inlay.rotation.set(sz * cornerSlope, 0, -sx * cornerSlope);
            animGroup.add(inlay);
        }
    }
    inlayGeo.dispose();

    // Rear (-Z) inspection plate + cooling vents for back_34 richness
    const rearWallZ = -(L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * 0.42));
    const rearPlate = makeMesh('shaft_rear_plate', makeRoundedBox(0.46 * S, 0.52 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBronze);
    rearPlate.position.set(0, L.shaftBotY + L.shaftH * 0.42, rearWallZ - 0.015 * S);
    rearPlate.rotation.x = cornerSlope;
    animGroup.add(rearPlate);

    const ventGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (let v = 0; v < 2; v++) {
        const vent = makeMesh(`shaft_rear_vent_${v + 1}`, ventGeo, matBrass);
        vent.position.set(0, L.shaftBotY + L.shaftH * (0.34 + v * 0.15), rearWallZ - 0.048 * S);
        vent.rotation.x = cornerSlope;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // ---- 3. Optional Runic Bastion (Buttresses, Front Recessed Hatch + Wadang Seal, Asymmetric Lantern & Conduit) ----
    if (L.hasRunicBastion) {
        const buttressPts = [
            [0, 0], [0.28 * S, 0], [0.18 * S, L.shaftH * 0.62], [0, L.shaftH * 0.72]
        ];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.16 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let b = 0; b < buttressAngles.length; b++) {
            const ang = buttressAngles[b];
            const buttress = makeMesh(`bastion_buttress_${b + 1}`, buttressGeo, matStone);
            const rAnchor = L.shaftW * 0.44;
            buttress.position.set(Math.cos(ang) * rAnchor, L.shaftBotY - 0.01 * S, Math.sin(ang) * rAnchor);
            buttress.rotation.y = -ang;
            animGroup.add(buttress);
        }
        buttressGeo.dispose();

        // Recessed front hatch mounted proud of tapered shaft via mountOnBounds
        const hatchMesh = markNamedPart(makeMesh(
            'bastion_front_hatch',
            makeRecessedPanel(0.46 * S, 0.50 * S, 0.12 * S, 0.06 * S, 0.055 * S, 0.014 * S),
            matBronze
        ));
        mountOnBounds(hatchMesh, towerShaft, '+z', 0.015 * S, [0, -L.shaftH * 0.08, 0], animGroup);
        mountSurfaceDecal('turret_front_wadang', hatchMesh, matWadangDecal, [0.30 * S, 0.30 * S], {
            face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Hero Asymmetry 1: Plinth-clamped jade lantern bollard (+X, +Z), strictly below yawPivotY
        const lx = 0.66 * S, lz = 0.56 * S;
        const lanternBaseY = L.plinthH1 + L.plinthH2 - 0.015 * S;
        const lanternPost = markNamedPart(makeMesh(
            'bastion_lantern_post',
            makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.08 * S], [0.065 * S, 0.42 * S], [0.10 * S, 0.46 * S], [0, 0.46 * S]], 8),
            matStone
        ));
        lanternPost.position.set(lx, lanternBaseY, lz);
        const lanternCore = makeMesh('bastion_lantern_core', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lx, lanternBaseY + 0.52 * S, lz);
        const lanternCap = makeMesh(
            'bastion_lantern_cap',
            makeLatheProfile([[0, 0], [0.15 * S, 0], [0.09 * S, 0.08 * S], [0.025 * S, 0.13 * S], [0, 0.14 * S]], 8),
            matBrass
        );
        lanternCap.position.set(lx, lanternBaseY + 0.58 * S, lz);
        animGroup.add(lanternPost, lanternCore, lanternCap);

        // Hero Asymmetry 2: Side energy condenser box + curved bronze conduit (-X, -Z), strictly below yawPivotY
        const cx = -0.62 * S, cz = -0.34 * S;
        const condenserBox = markNamedPart(makeMesh(
            'bastion_condenser_box',
            makeRoundedBox(0.28 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5),
            matBronze
        ));
        condenserBox.position.set(cx, lanternBaseY + 0.16 * S, cz);
        const condenserPipeGeo = makeTaperedTube([
            [cx + 0.06 * S, lanternBaseY + 0.30 * S, cz],
            [cx + 0.06 * S, lanternBaseY + 0.54 * S, cz],
            [-L.shaftW * 0.42, lanternBaseY + 0.60 * S, cz * 0.55]
        ], [0.034 * S, 0.032 * S, 0.034 * S], 12, 8);
        const condenserPipe = makeMesh('bastion_condenser_pipe', condenserPipeGeo, matBrass);
        animGroup.add(condenserBox, condenserPipe);
    }

    // ---- 4. Slew Ring & Articulated Turret Yaw Carriage ----
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rSlew, L.rSlew * 0.86, 0.46), L.slewH, 0.014 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('slew_ring_gear', slewGeo, matSlewBrass));
    slewRing.position.set(0, L.deckY + L.deckH + L.slewH * 0.5 - 0.015 * S, 0);
    animGroup.add(slewRing);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const carriageGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S], [0.54 * S, -0.02 * S], [0.56 * S, 0.08 * S],
        [0.48 * S, 0.16 * S], [0, 0.16 * S]
    ], 8));
    const carriage = markNamedPart(makeMesh('turret_carriage', carriageGeo, matJade));
    carriage.rotation.y = Math.PI / 8;
    turretYaw.add(carriage);

    const rimGeo = makeLatheProfile([
        [0.52 * S, 0.02 * S], [0.58 * S, 0.02 * S], [0.58 * S, 0.075 * S], [0.52 * S, 0.075 * S]
    ], 8);
    const turretRim = makeMesh('turret_brass_rim', rimGeo, matBrass);
    turretRim.rotation.y = Math.PI / 8;
    turretYaw.add(turretRim);

    // Twin U-shaped trunnion cheeks supporting barrel_pitch_pivot clear above carriage
    const cheekPts = [
        [-0.24 * S, 0], [0.22 * S, 0], [0.16 * S, L.trunnionLocalY + 0.08 * S],
        [-0.14 * S, L.trunnionLocalY + 0.08 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.085 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBronze));
        cheek.position.set(sgn * (L.cradleInnerHalfW + 0.048 * S), 0.10 * S, 0);
        turretYaw.add(cheek);

        const capGeo = makeLatheProfile([[0, -0.02 * S], [0.075 * S, -0.02 * S], [0.075 * S, 0.025 * S], [0.045 * S, 0.04 * S], [0, 0.04 * S]], 10);
        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleInnerHalfW + 0.09 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();

    // Rear counterweight shrine housing + circular wadang crest + dual angled jade fins
    const counterWeight = markNamedPart(makeMesh(
        'turret_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.32 * S, 0.045 * S, 2, 2.45, 0.90)),
        matJade
    ));
    counterWeight.position.set(0, 0.28 * S, -0.36 * S);
    turretYaw.add(counterWeight);

    mountSurfaceDecal('turret_rear_crest_decal', counterWeight, matCrestDecal, [0.22 * S, 0.22 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const finPts = [[0, 0], [0.24 * S, 0.04 * S], [0.30 * S, 0.22 * S], [0.06 * S, 0.26 * S]];
    const tailFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.042 * S, 0.01 * S, { axis: 'x', cornerRadius: 0.015 * S }));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`turret_tail_fin_${sgn > 0 ? 'l' : 'r'}`, tailFinGeo, matBrass);
        fin.position.set(sgn * 0.22 * S, 0.34 * S, -0.34 * S);
        fin.rotation.set(0, Math.PI, -sgn * 0.26);
        turretYaw.add(fin);
    }
    tailFinGeo.dispose();

    // ---- 5. Pitch Cradle, Energy Core & Concentric Spinning Arcane Rings ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breech = markNamedPart(makeMesh(
        'barrel_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cradleInnerHalfW * 1.72, 0.28 * S, 0.44 * S, 0.045 * S, 2, 2.45)),
        matBronze
    ));
    breech.position.set(0, 0, -0.02 * S);
    barrelPitch.add(breech);

    const sidePlateGeo = makeRoundedBox(0.045 * S, 0.18 * S, 0.34 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sp = makeMesh(`breech_side_plate_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
        sp.position.set(sgn * (L.cradleInnerHalfW * 0.86), 0, -0.02 * S);
        barrelPitch.add(sp);
    }
    sidePlateGeo.dispose();

    // Standard Energy Core Node (core_pivot) mounted on top of breech
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, 0.20 * S, -0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.10 * S], [0.09 * S, 0], [0, 0.14 * S]
    ], 6)), 0.12);
    const coreHeart = markNamedPart(makeMesh('core_crystal_heart', heartGeo, matGlow, false));
    corePivot.add(coreHeart);

    const cageRingGeo = new THREE.TorusGeometry(0.115 * S, 0.014 * S, 6, 12);
    const cageRing1 = makeMesh('core_cage_ring_1', cageRingGeo, matBrass);
    cageRing1.position.set(0, 0.20 * S, -0.04 * S);
    const cageRing2 = makeMesh('core_cage_ring_2', cageRingGeo, matBrass);
    cageRing2.position.set(0, 0.20 * S, -0.04 * S);
    cageRing2.rotation.y = Math.PI * 0.5;
    barrelPitch.add(cageRing1, cageRing2);
    cageRingGeo.dispose();

    // Concentric spinning arcane focusing rings (crystalTier >= 2)
    if (L.crystalTier >= 2) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', barrelPitch, [0, 0, 0.36 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.024 * S, 8, 24);
        ringOuterPivot.add(markNamedPart(makeMesh('focus_ring_outer', outerTorusGeo, matRingBrass)));
        outerTorusGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.055 * S], [0.042 * S, 0], [0, 0.055 * S]
        ], 6)), 0.10);
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5;
            const pip = makeMesh(`focus_ring_pip_${k + 1}`, pipGeo, matRingJade);
            pip.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
            pip.rotation.z = ang - Math.PI * 0.5;
            ringOuterPivot.add(pip);
        }
        pipGeo.dispose();
    }

    if (L.crystalTier >= 3) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', barrelPitch, [0, 0, 0.62 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.018 * S, 8, 18);
        ringInnerPivot.add(markNamedPart(makeMesh('focus_ring_inner', innerTorusGeo, matRingBrass)));
        innerTorusGeo.dispose();

        const orbPrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.05 * S], [0.036 * S, 0], [0, 0.075 * S]
        ], 6)), 0.12);
        for (let k = 0; k < 3; k++) {
            const ang = Math.PI * 0.5 + k * (Math.PI * 2 / 3);
            const px = Math.cos(ang) * (L.rRingInner + 0.055 * S);
            const py = Math.sin(ang) * (L.rRingInner + 0.055 * S);
            makeStrutBetween(`inner_ring_spoke_${k + 1}`, [Math.cos(ang) * L.rRingInner, Math.sin(ang) * L.rRingInner, 0], [px, py, 0], 0.012 * S, matRingBrass, { parent: ringInnerPivot, embed: 0.01 * S });
            const prism = makeMesh(`inner_ring_prism_${k + 1}`, orbPrismGeo, matRingJade);
            prism.position.set(px, py, 0);
            prism.rotation.z = ang - Math.PI * 0.5;
            ringInnerPivot.add(prism);
        }
        orbPrismGeo.dispose();
    }

    // ---- 6. Recoil Slide & Faceted Jade Crystal Emitter Assembly ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const mainCrystalProfile = makeLatheProfile([
        [0, 0.04 * S], [L.rBarrel * 0.92, 0.04 * S], [L.rBarrel, 0.18 * S],
        [L.rBarrel * 0.86, L.barrelLen * 0.72], [L.rBarrel * 0.36, L.barrelLen * 0.92], [0, L.barrelLen]
    ], 6);
    mainCrystalProfile.rotateX(Math.PI * 0.5);
    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(mainCrystalProfile), 0.14);
    const mainCrystal = markNamedPart(makeMesh('turret_main_crystal', mainCrystalGeo, matCrystal));
    recoilPivot.add(mainCrystal);

    const coreSpireProfile = makeLatheProfile([
        [0, 0.12 * S], [L.rBarrel * 0.44, 0.16 * S],
        [L.rBarrel * 0.34, L.barrelLen * 0.88], [0, L.barrelLen + 0.03 * S]
    ], 6);
    coreSpireProfile.rotateX(Math.PI * 0.5);
    const coreSpireGeo = makeFaceted(coreSpireProfile);
    const coreSpire = makeMesh('turret_core_spire', coreSpireGeo, matGlow, false);
    recoilPivot.add(coreSpire);

    // Sculpted brass clamping collars around the main jade crystal
    const collarGeo = makeLatheProfile([
        [L.rBarrel * 0.86, -0.045 * S], [L.rBarrel * 1.18, -0.045 * S],
        [L.rBarrel * 1.18, 0.045 * S], [L.rBarrel * 0.86, 0.045 * S]
    ], 6);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar1 = makeMesh('barrel_collar_1', collarGeo, matBrass);
    collar1.position.z = 0.24 * S;
    const collar2 = makeMesh('barrel_collar_2', collarGeo, matBrass);
    collar2.position.z = L.barrelLen * 0.52;
    collar2.scale.set(0.90, 0.90, 0.85);
    recoilPivot.add(collar1, collar2);
    collarGeo.dispose();

    // Twin bronze muzzle petals cradling the crystal emitter
    const petalPts = [[0, 0], [0.22 * S, 0.02 * S], [0.28 * S, 0.06 * S], [0.04 * S, 0.08 * S]];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.01 * S }));
    for (const sgn of [-1, 1]) {
        const petal = makeMesh(`barrel_muzzle_petal_${sgn > 0 ? 'l' : 'r'}`, petalGeo, matBronze);
        petal.position.set(sgn * (L.rBarrel * 0.92), -0.03 * S, 0.22 * S);
        petal.rotation.z = sgn * 0.16;
        recoilPivot.add(petal);
    }
    petalGeo.dispose();

    // Flanking Resonator Shards (crystalTier >= 2) & Dorsal Apex Spire (crystalTier === 3)
    if (L.crystalTier >= 2) {
        const shardProfile = makeLatheProfile([
            [0, 0], [0.062 * S, 0.04 * S], [0.056 * S, 0.42 * S], [0, 0.58 * S]
        ], 6);
        shardProfile.rotateX(Math.PI * 0.5);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardProfile), 0.12);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`prong_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.rBarrel * 0.85, 0, 0.24 * S], [sgn * 0.24 * S, -0.02 * S, 0.24 * S], 0.022 * S, matBronze, { parent: recoilPivot, embed: 0.015 * S });
            const shard = markNamedPart(makeMesh(`crystal_prong_${sgn > 0 ? 'l' : 'r'}`, shardGeo, matCrystal));
            shard.position.set(sgn * 0.24 * S, -0.02 * S, 0.20 * S);
            shard.rotation.y = -sgn * 0.08;
            recoilPivot.add(shard);
        }
        shardGeo.dispose();
    }

    if (L.crystalTier >= 3) {
        const topShardProfile = makeLatheProfile([
            [0, 0], [0.066 * S, 0.05 * S], [0.058 * S, 0.44 * S], [0, 0.62 * S]
        ], 6);
        topShardProfile.rotateX(Math.PI * 0.5);
        const topShardGeo = bakeConvexEdgeHighlight(makeFaceted(topShardProfile), 0.12);
        makeStrutBetween('prong_bracket_top', [0, L.rBarrel * 0.85, 0.24 * S], [0, 0.24 * S, 0.24 * S], 0.022 * S, matBrass, { parent: recoilPivot, embed: 0.015 * S });
        const topShard = markNamedPart(makeMesh('crystal_prong_top', topShardGeo, matCrystal));
        topShard.position.set(0, 0.24 * S, 0.20 * S);
        topShard.rotation.x = 0.07;
        recoilPivot.add(topShard);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth1, plinth2, towerShaft, capitalDeck], {
        name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(turretYaw, {
        name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}