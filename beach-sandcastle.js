// Asset: beach_sandcastle | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi coastal sandcastle diorama with turquoise moat, crenelated keep,
// bastion towers, skinned pennant flag, maritime crest decal, and asymmetric beach toys.

export const meta = {
    id: 'beach_sandcastle',
    name: 'Beach Sandcastle',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['beach', 'sandcastle', 'tropical', 'island', 'coastal', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_beach', options: ['golden_beach', 'coral_pink', 'moonlit_cove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        castleWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        towerCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasBeachProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Beach Castle', values: { colorway: 'golden_beach', accentColor: '', castleWidth: 2.2, towerCount: 4, hasBeachProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Twin-Tower Fort', values: { colorway: 'golden_beach', accentColor: '', castleWidth: 1.8, towerCount: 2, hasBeachProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Citadel', values: { colorway: 'coral_pink', accentColor: '', castleWidth: 2.6, towerCount: 4, hasBeachProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Cove Lantern', values: { colorway: 'moonlit_cove', accentColor: '#FF9E2C', castleWidth: 2.4, towerCount: 4, hasBeachProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bay Outpost', values: { colorway: 'coral_pink', accentColor: '#2F8FD6', castleWidth: 2.2, towerCount: 2, hasBeachProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_tree', 'beach_umbrella_lounger', 'wooden_surfboard_rack', 'tiki_torch_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_beach', 'coral_pink', 'moonlit_cove'], 'golden_beach');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const castleWidth = clamp(options.castleWidth, 1.8, 2.6, 2.2);
    const towerCount = clampInt(options.towerCount, 2, 4, 4) >= 3 ? 4 : 2;
    const hasBeachProps = options.hasBeachProps !== undefined ? Boolean(options.hasBeachProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, castleWidth, towerCount, hasBeachProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_beach: {
            sand: '#E6C78E', wetSand: '#C49E65', darkSand: '#8C6A3E',
            water: '#3CC5D8', cloth: '#D9444A', bucket: '#2F8FD6',
            shell: '#F7DDD0', starfish: '#EA6B4A', wood: '#9C7A54',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        coral_pink: {
            sand: '#EFC9B8', wetSand: '#CE9B88', darkSand: '#8E6254',
            water: '#43D0C8', cloth: '#2F7FD6', bucket: '#F2A93B',
            shell: '#FFF2E6', starfish: '#E84A6F', wood: '#9E7858',
            brass: '#D8A852', glow: '#FFAD42'
        },
        moonlit_cove: {
            sand: '#D4CBB8', wetSand: '#9E9788', darkSand: '#686258',
            water: '#2A8FA8', cloth: '#E0565B', bucket: '#48A9C5',
            shell: '#EDE6DC', starfish: '#E07A5F', wood: '#7A644C',
            brass: '#C99A49', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_beach;
    const accentHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        towerCount,
        hasBeachProps,
        apronW: (castleWidth + 1.05) * S,
        apronD: (castleWidth + 0.95) * S,
        apronH: 0.14 * S,
        waterW: (castleWidth + 0.62) * S,
        waterD: (castleWidth + 0.56) * S,
        waterH: 0.06 * S,
        moundW: (castleWidth + 0.18) * S,
        moundD: (castleWidth + 0.12) * S,
        moundH: 0.22 * S,
        wallW: (castleWidth - 0.34) * S,
        wallD: (castleWidth - 0.42) * S,
        wallH: 0.72 * S,
        keepW: (castleWidth * 0.46) * S,
        keepD: (castleWidth * 0.44) * S,
        keepH: 1.24 * S,
        rTower: 0.25 * S,
        towerH: 0.98 * S,
        rSpire: 0.32 * S,
        spireH: 0.56 * S,
        flagLen: 0.48 * S,
        flagH: 0.22 * S,
        rBucket: 0.18 * S,
        bucketH: 0.30 * S
    });

    const matSand = makeMat('mat_sand_dry', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoMode: 'warm'
    });
    const matWetSand = makeMat('mat_sand_wet', 'stone_mineral', {
        color: pal.wetSand, roughness: 0.72, metalness: 0.04, aoMode: 'warm'
    });
    const matDarkSand = makeMat('mat_sand_recess', 'stone_mineral', {
        color: pal.darkSand, roughness: 0.92, metalness: 0.02
    });
    const matWater = makeMat('mat_moat_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.12, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCloth = makeMat('mat_pennant_cloth', 'cloth_accent', {
        color: accentHex, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBucket = makeMat('mat_toy_bucket', 'secondary_trim', {
        color: pal.bucket, roughness: 0.26, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matShell = makeMat('mat_seashell', 'organic_skin', {
        color: pal.shell, roughness: 0.44, metalness: 0.04
    });
    const matStarfish = makeMat('mat_starfish', 'organic_skin', {
        color: pal.starfish, roughness: 0.58, metalness: 0.02
    });
    const matWood = makeMat('mat_driftwood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_beach_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_beach;
        const aHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_dry) matByName.mat_sand_dry.color.set(p.sand);
        if (matByName.mat_sand_wet) matByName.mat_sand_wet.color.set(p.wetSand);
        if (matByName.mat_sand_recess) matByName.mat_sand_recess.color.set(p.darkSand);
        if (matByName.mat_moat_water) matByName.mat_moat_water.color.set(p.water);
        if (matByName.mat_pennant_cloth) matByName.mat_pennant_cloth.color.set(aHex);
        if (matByName.mat_toy_bucket) matByName.mat_toy_bucket.color.set(p.bucket);
        if (matByName.mat_seashell) matByName.mat_seashell.color.set(p.shell);
        if (matByName.mat_starfish) matByName.mat_starfish.color.set(p.starfish);
        if (matByName.mat_driftwood) matByName.mat_driftwood.color.set(p.wood);
        if (matByName.mat_beach_glow) {
            matByName.mat_beach_glow.color.set(gHex);
            setDayEmissive(matByName.mat_beach_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_beach_glow, gHex, 1.55);
        }
    });

    // 1. Coastal Diorama Plinth: Wet Sand Apron -> Turquoise Moat -> Dry Sand Mound
    const apronMesh = markNamedPart(makeMesh(
        'beach_sand_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.06 * S, 2, 2.25, 0.94),
        matWetSand
    ));
    apronMesh.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apronMesh);

    const waterY = L.apronH + L.waterH * 0.5 - 0.015 * S;
    const waterMesh = markNamedPart(makeMesh(
        'moat_water_pool',
        makeRoundedBox(L.waterW, L.waterH, L.waterD, 0.025 * S, 2, 2.3),
        matWater
    ));
    waterMesh.position.set(0, waterY, 0);
    animGroup.add(waterMesh);

    const moundBaseY = L.apronH - 0.02 * S;
    const moundTopY = moundBaseY + L.moundH;
    const moundMesh = markNamedPart(makeMesh(
        'castle_sand_mound',
        makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.08 * S, 2, 2.2, 0.88),
        matSand
    ));
    moundMesh.position.set(0, moundBaseY + L.moundH * 0.5, 0);
    animGroup.add(moundMesh);

    // Front sand causeway crossing the moat
    const causewayLen = (L.apronD - L.moundD) * 0.5 + 0.18 * S;
    const causewayZ = L.moundD * 0.48 + causewayLen * 0.34;
    const causeway = markNamedPart(makeMesh(
        'moat_sand_causeway',
        makeRoundedBox(0.56 * S, L.moundH * 0.68, causewayLen, 0.05 * S, 2, 2.25, 0.88),
        matSand
    ));
    causeway.position.set(0, L.apronH + L.moundH * 0.24, causewayZ);
    animGroup.add(causeway);

    for (const sgn of [-1, 1]) {
        const bollard = makeMesh(
            `causeway_bollard_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, 0], [0.045 * S, 0], [0.040 * S, 0.14 * S], [0.028 * S, 0.18 * S], [0, 0.19 * S]], 10),
            matWood
        );
        bollard.position.set(sgn * 0.24 * S, L.apronH + L.moundH * 0.44, causewayZ + causewayLen * 0.32);
        bollard.rotation.z = sgn * (0.04 + rand() * 0.03);
        animGroup.add(bollard);
    }

    // 2. Primary Castle Curtain Walls & Central Keep
    const wallBaseY = moundTopY - 0.04 * S;
    const wallTopY = wallBaseY + L.wallH;
    const wallMesh = markNamedPart(makeMesh(
        'sandcastle_curtain_wall',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.35, 0.90),
        matSand
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    // Chunky battlement merlons along curtain wall crown
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.13 * S, 0.025 * S, 2, 2.4));
    const wallTopHalfW = L.wallW * 0.5 * 0.90;
    const wallTopHalfD = L.wallD * 0.5 * 0.90;
    for (const sz of [-1, 1]) {
        for (const frac of [-0.42, 0.42]) {
            const m = makeMesh(`wall_merlon_fb_${sz > 0 ? 'f' : 'b'}_${frac > 0 ? 'l' : 'r'}`, merlonGeo, matSand);
            m.position.set(frac * wallTopHalfW, wallTopY + 0.055 * S, sz * (wallTopHalfD - 0.075 * S));
            animGroup.add(m);
        }
    }
    for (const sx of [-1, 1]) {
        for (const frac of [-0.36, 0.36]) {
            const m = makeMesh(`wall_merlon_lr_${sx > 0 ? 'l' : 'r'}_${frac > 0 ? 'f' : 'b'}`, merlonGeo, matSand);
            m.position.set(sx * (wallTopHalfW - 0.075 * S), wallTopY + 0.055 * S, frac * wallTopHalfD);
            m.rotation.y = Math.PI * 0.5;
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // Central Keep + Conical Sand Spire
    const keepBaseY = moundTopY - 0.04 * S;
    const keepTopY = keepBaseY + L.keepH;
    const keepMesh = markNamedPart(makeMesh(
        'sandcastle_central_keep',
        makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.07 * S, 2, 2.35, 0.88),
        matSand
    ));
    keepMesh.position.set(0, keepBaseY + L.keepH * 0.5, -0.04 * S);
    animGroup.add(keepMesh);

    const keepMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.12 * S, 0.12 * S, 0.022 * S, 2, 2.4));
    const kTopHalfW = L.keepW * 0.5 * 0.88 - 0.07 * S;
    const kTopHalfD = L.keepD * 0.5 * 0.88 - 0.07 * S;
    for (const [mi, mx, mz] of [
        [1, -kTopHalfW, kTopHalfD], [2, kTopHalfW, kTopHalfD],
        [3, -kTopHalfW, -kTopHalfD], [4, kTopHalfW, -kTopHalfD]
    ]) {
        const km = makeMesh(`keep_merlon_${mi}`, keepMerlonGeo, matSand);
        km.position.set(mx, keepTopY + 0.048 * S, -0.04 * S + mz);
        animGroup.add(km);
    }
    keepMerlonGeo.dispose();

    const spireBaseY = keepTopY - 0.03 * S;
    const spireTopY = spireBaseY + L.spireH;
    const spireMesh = markNamedPart(makeMesh(
        'central_keep_spire',
        makeLatheProfile([
            [0, 0],
            [L.rSpire * 1.04, 0],
            [L.rSpire * 0.96, L.spireH * 0.14],
            [L.rSpire * 0.72, L.spireH * 0.45],
            [L.rSpire * 0.36, L.spireH * 0.78],
            [L.rSpire * 0.10, L.spireH * 0.95],
            [0, L.spireH]
        ], 18),
        matSand
    ));
    spireMesh.position.set(0, spireBaseY, -0.04 * S);
    animGroup.add(spireMesh);

    // 3. Recessed Front Gatehouse (+Z), Drawbridge Planks, Maritime Crest & Rear Window (-Z)
    const gateH = 0.54 * S;
    const gateW = 0.46 * S;
    const gateD = 0.18 * S;
    const gateBotY = wallBaseY + 0.02 * S;
    const wallFrontAtGateBot = L.wallD * 0.5 * (1 - 0.10 * ((gateBotY - wallBaseY) / L.wallH));
    const gateFrame = markNamedPart(makeMesh(
        'sandcastle_front_gate',
        makeRecessedPanel(gateW, gateH, gateD, 0.075 * S, 0.11 * S, 0.018 * S),
        matSand
    ));
    gateFrame.position.set(0, gateBotY + gateH * 0.5, wallFrontAtGateBot + 0.04 * S);
    animGroup.add(gateFrame);

    const gateDoorway = makeMesh(
        'gate_shadow_doorway',
        makeRoundedBox(gateW - 0.18 * S, gateH - 0.17 * S, 0.04 * S, 0.012 * S, 1, 2.5),
        matDarkSand
    );
    gateDoorway.position.set(0, gateBotY + gateH * 0.48, wallFrontAtGateBot + 0.03 * S);
    animGroup.add(gateDoorway);

    // Popsicle-stick wooden drawbridge planks leading out of front gate
    const plankGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
        const plank = makeMesh(`drawbridge_plank_${pi + 1}`, plankGeo, matWood);
        plank.position.set(0, moundTopY + 0.014 * S, wallFrontAtGateBot + 0.15 * S + pi * 0.095 * S);
        plank.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 512px Maritime Crest Decal on front gatehouse lintel
    const crestMat = makeCanvasDecal('mat_sandcastle_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.wetSand, primaryColor: '#FFF5DC', accentColor: accentHex
        });
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.10, clipCircle: true });
    mountSurfaceDecal('gate_maritime_crest', gateFrame, crestMat, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.21 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Rear postern window (-Z) for rich back_34 & night detail
    const rearWinY = wallBaseY + L.wallH * 0.56;
    const wallBackAtWin = L.wallD * 0.5 * (1 - 0.10 * ((rearWinY - wallBaseY) / L.wallH));
    const rearFrame = markNamedPart(makeMesh(
        'rear_postern_window',
        makeRecessedPanel(0.36 * S, 0.38 * S, 0.14 * S, 0.055 * S, 0.08 * S, 0.015 * S),
        matSand
    ));
    rearFrame.position.set(0, rearWinY, -(wallBackAtWin + 0.03 * S));
    rearFrame.rotation.y = Math.PI;
    animGroup.add(rearFrame);

    const rearGlow = makeMesh(
        'rear_window_seaglass',
        makeRoundedBox(0.22 * S, 0.24 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    rearGlow.position.set(0, rearWinY, -(wallBackAtWin + 0.04 * S));
    animGroup.add(rearGlow);

    // 4. Corner Bastion Towers (2 front twin towers or 4 full corner towers)
    const towerCoords = L.towerCount === 4
        ? [
            ['fl', L.wallW * 0.46, L.wallD * 0.46, 0],
            ['fr', -L.wallW * 0.46, L.wallD * 0.46, 0],
            ['bl', L.wallW * 0.46, -L.wallD * 0.46, Math.PI],
            ['br', -L.wallW * 0.46, -L.wallD * 0.46, Math.PI]
        ]
        : [
            ['fl', L.wallW * 0.46, L.wallD * 0.46, 0],
            ['fr', -L.wallW * 0.46, L.wallD * 0.46, 0]
        ];

    const towerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rTower * 1.12, 0],
        [L.rTower * 1.04, L.towerH * 0.14],
        [L.rTower * 0.90, L.towerH * 0.86],
        [L.rTower * 1.02, L.towerH * 0.94],
        [L.rTower * 1.02, L.towerH],
        [0, L.towerH]
    ], 16);
    const towerCapGeo = makeLatheProfile([
        [0, 0],
        [L.rTower * 1.04, 0],
        [L.rTower * 0.68, 0.20 * S],
        [L.rTower * 0.26, 0.34 * S],
        [0, 0.40 * S]
    ], 16);
    const towerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.09 * S, 0.08 * S, 0.018 * S, 1, 2.4));
    const slitGlowGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.04 * S, 0.015 * S, 1, 2.4);

    for (const [tag, tx, tz, faceYaw] of towerCoords) {
        const isFront = tag.startsWith('f');
        const tMesh = markNamedPart(makeMesh(`bastion_tower_${tag}`, towerShaftGeo, matSand));
        tMesh.position.set(tx, wallBaseY, tz);
        animGroup.add(tMesh);

        if (isFront) {
            const cap = makeMesh(`tower_cone_cap_${tag}`, towerCapGeo, matSand);
            cap.position.set(tx, wallBaseY + L.towerH - 0.02 * S, tz);
            animGroup.add(cap);
        } else {
            for (let k = 0; k < 4; k++) {
                const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
                const tm = makeMesh(`tower_merlon_${tag}_${k + 1}`, towerMerlonGeo, matSand);
                tm.position.set(
                    tx + Math.cos(ang) * (L.rTower * 0.80),
                    wallBaseY + L.towerH + 0.035 * S,
                    tz + Math.sin(ang) * (L.rTower * 0.80)
                );
                tm.rotation.y = -ang;
                animGroup.add(tm);
            }
        }

        const slit = makeMesh(`tower_seaglass_slit_${tag}`, slitGlowGeo, matGlow, false);
        const outZ = isFront ? 1 : -1;
        slit.position.set(tx, wallBaseY + L.towerH * 0.58, tz + outZ * (L.rTower * 0.94));
        slit.rotation.y = faceYaw;
        animGroup.add(slit);
    }
    towerShaftGeo.dispose();
    towerCapGeo.dispose();
    towerMerlonGeo.dispose();
    slitGlowGeo.dispose();

    // 5. Central Keep Flagpole & Skinned Cloth Pennant Flag
    const poleBotY = spireTopY - 0.08 * S;
    const poleTopY = spireTopY + 0.54 * S;
    makeStrutBetween('keep_flagpole', [0, poleBotY, -0.04 * S], [0, poleTopY, -0.04 * S], [0.022 * S, 0.016 * S], matWood, {
        parent: animGroup, embed: 0.02 * S
    });
    const poleFinial = makeMesh(
        'flagpole_finial',
        makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }),
        matBrass
    );
    poleFinial.position.set(0, poleTopY + 0.02 * S, -0.04 * S);
    animGroup.add(poleFinial);

    const flagPivot = makeBonePivot('flag_pivot', animGroup, [0.012 * S, poleTopY - L.flagH * 0.58, -0.04 * S], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-15, 15] }
    });
    const flagGeo = makeSubdividedSheet(L.flagLen, L.flagH, 0.012 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
        curveZ: 0.035 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: true
    });
    flagGeo.translate(L.flagLen * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('castle_pennant_flag', flagGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);

    // 6. Asymmetric Beach Toys, Seashells, Starfish & Coastal Lantern
    if (L.hasBeachProps) {
        // Glossy Toy Sand Bucket (front-left on outer sand apron, clamped inside apron)
        const bucketX = Math.min(L.apronW * 0.5 - L.rBucket - 0.10 * S, L.moundW * 0.5 + 0.14 * S);
        const bucketZ = Math.min(L.apronD * 0.5 - L.rBucket - 0.10 * S, L.moundD * 0.36);
        const bucketY = L.apronH - 0.015 * S;

        const bucketBody = markNamedPart(makeMesh(
            'toy_sand_bucket',
            makeLatheProfile([
                [0, 0],
                [L.rBucket * 0.78, 0],
                [L.rBucket * 0.98, L.bucketH * 0.88],
                [L.rBucket * 1.06, L.bucketH * 0.92],
                [L.rBucket * 1.06, L.bucketH],
                [L.rBucket * 0.90, L.bucketH],
                [L.rBucket * 0.74, L.bucketH * 0.25],
                [0, L.bucketH * 0.22]
            ], 16),
            matBucket
        ));
        bucketBody.position.set(bucketX, bucketY, bucketZ);
        animGroup.add(bucketBody);

        const bucketStripe = makeMesh(
            'toy_bucket_stripe',
            makeLatheProfile([
                [L.rBucket * 0.89, L.bucketH * 0.44],
                [L.rBucket * 0.93, L.bucketH * 0.46],
                [L.rBucket * 0.96, L.bucketH * 0.62],
                [L.rBucket * 0.92, L.bucketH * 0.64]
            ], 16),
            matShell
        );
        bucketStripe.position.set(bucketX, bucketY, bucketZ);
        animGroup.add(bucketStripe);

        const bucketHandle = makeMesh(
            'toy_bucket_handle',
            makeTaperedTube([
                [bucketX - L.rBucket * 1.02, bucketY + L.bucketH * 0.88, bucketZ],
                [bucketX - L.rBucket * 0.75, bucketY + L.bucketH * 1.46, bucketZ + 0.06 * S],
                [bucketX, bucketY + L.bucketH * 1.62, bucketZ + 0.08 * S],
                [bucketX + L.rBucket * 0.75, bucketY + L.bucketH * 1.46, bucketZ + 0.06 * S],
                [bucketX + L.rBucket * 1.02, bucketY + L.bucketH * 0.88, bucketZ]
            ], 0.014 * S, 12, 8),
            matShell
        );
        animGroup.add(bucketHandle);

        // Miniature Beach Shovel planted into the sand mound (front-right)
        const shvX = -(L.moundW * 0.36);
        const shvZ = L.moundD * 0.44;
        const shvY = moundTopY - 0.04 * S;
        const shovelBlade = markNamedPart(makeMesh(
            'beach_shovel_blade',
            makeRoundedBox(0.14 * S, 0.16 * S, 0.032 * S, 0.012 * S, 2, 2.3, 0.86),
            matCloth
        ));
        shovelBlade.position.set(shvX, shvY + 0.04 * S, shvZ);
        shovelBlade.rotation.set(0.18, 0.35, -0.14);
        animGroup.add(shovelBlade);

        makeStrutBetween(
            'beach_shovel_shaft',
            [shvX, shvY + 0.08 * S, shvZ],
            [shvX - 0.07 * S, shvY + 0.46 * S, shvZ + 0.07 * S],
            0.018 * S,
            matWood,
            { parent: animGroup, embed: 0.02 * S }
        );
        const shovelGrip = makeMesh(
            'beach_shovel_grip',
            makeRoundedBox(0.12 * S, 0.035 * S, 0.035 * S, 0.012 * S, 1, 2.4),
            matCloth
        );
        shovelGrip.position.set(shvX - 0.07 * S, shvY + 0.47 * S, shvZ + 0.07 * S);
        shovelGrip.rotation.set(0.18, 0.35, -0.14);
        animGroup.add(shovelGrip);

        // Cozy Coastal Lantern Post (front-right outer apron, clamped inside apron)
        const lanX = -Math.min(L.apronW * 0.5 - 0.18 * S, L.moundW * 0.5 + 0.16 * S);
        const lanZ = Math.min(L.apronD * 0.5 - 0.18 * S, L.moundD * 0.34);
        const lanBaseY = L.apronH - 0.015 * S;
        const lanTopY = lanBaseY + 0.54 * S;

        makeStrutBetween('coastal_lantern_post', [lanX, lanBaseY, lanZ], [lanX, lanTopY, lanZ], [0.032 * S, 0.024 * S], matWood, {
            parent: animGroup, embed: 0.02 * S
        });
        const lanBase = markNamedPart(makeMesh(
            'coastal_lantern_base',
            makeLatheProfile([[0, 0], [0.085 * S, 0], [0.095 * S, 0.035 * S], [0, 0.04 * S]], 10),
            matBrass
        ));
        lanBase.position.set(lanX, lanTopY - 0.01 * S, lanZ);
        animGroup.add(lanBase);

        const lanCore = makeMesh(
            'coastal_lantern_glow',
            makeLatheProfile([[0, 0], [0.062 * S, 0.01 * S], [0.068 * S, 0.07 * S], [0.056 * S, 0.13 * S], [0, 0.14 * S]], 12),
            matGlow,
            false
        );
        lanCore.position.set(lanX, lanTopY + 0.025 * S, lanZ);
        animGroup.add(lanCore);

        const lanCap = makeMesh(
            'coastal_lantern_cap',
            makeLatheProfile([[0, 0], [0.105 * S, 0], [0.065 * S, 0.055 * S], [0.02 * S, 0.085 * S], [0, 0.095 * S]], 10),
            matBrass
        );
        lanCap.position.set(lanX, lanTopY + 0.155 * S, lanZ);
        animGroup.add(lanCap);

        // Sculpted 5-Arm Starfish (front & rear shore accents)
        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            const r = i % 2 === 0 ? 0.12 * S : 0.048 * S;
            starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.028 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.016 * S });
        for (const [si, sx, sy, sz, sry] of [
            [1, 0.42 * S, L.apronH + 0.012 * S, L.apronD * 0.42, 0.45],
            [2, -0.48 * S, L.apronH + 0.012 * S, -L.apronD * 0.42, -0.82]
        ]) {
            const star = makeMesh(`beach_starfish_${si}`, starGeo, matStarfish);
            star.position.set(sx, sy, sz);
            star.rotation.y = sry;
            animGroup.add(star);
        }
        starGeo.dispose();

        // Pearly Seashells scattered on shore and parapet
        const shellGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.05 });
        for (const [ci, cx, cy, cz, cry] of [
            [1, -0.44 * S, L.apronH + 0.018 * S, L.apronD * 0.41, 0.3],
            [2, 0.52 * S, L.apronH + 0.018 * S, -L.apronD * 0.40, 1.8],
            [3, 0.18 * S, wallTopY + 0.018 * S, wallTopHalfD - 0.08 * S, -0.5]
        ]) {
            const shell = makeMesh(`beach_seashell_${ci}`, shellGeo, matShell);
            shell.position.set(cx, cy, cz);
            shell.rotation.y = cry;
            animGroup.add(shell);
        }
        shellGeo.dispose();
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.apronH, L.apronD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.02 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([apronMesh, waterMesh, moundMesh], { name: 'col_sandcastle_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, keepMesh, spireMesh], { name: 'col_sandcastle_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}