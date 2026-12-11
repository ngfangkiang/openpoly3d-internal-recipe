// Asset: modular_snow_path | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2.0m Grid-Locked Modular Terrain) | Rig: static_diorama
// Vinyl Chibi Diorama: Flush 2x2m snow path, stepping flagstones, timber edging, pine sapling & asymmetric trail lantern

export const meta = {
    id: 'modular_snow_path',
    name: 'Modular Snow Path',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'snow_path'],
    sceneTags: ['snow', 'path', 'modular', 'terrain', 'winter', 'arctic', 'trail', 'cobble'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'aurora_glacier', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.10, max: 0.28, step: 0.02 },
        stoneCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Trail Hero', values: { colorway: 'alpine_frost', accentColor: '', bankHeight: 0.18, stoneCount: 6, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Open Low-Drift Path', values: { colorway: 'alpine_frost', accentColor: '', bankHeight: 0.10, stoneCount: 4, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Deep Nordic Trail', values: { colorway: 'nordic_pine', accentColor: '', bankHeight: 0.28, stoneCount: 8, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Aurora Night Path', values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', bankHeight: 0.20, stoneCount: 6, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Pine Crossing', values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', bankHeight: 0.24, stoneCount: 5, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['modular_snow_corner', 'modular_snow_crossroad', 'modular_ice_bridge', 'arctic_pine_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'aurora_glacier', 'nordic_pine'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankHeight = clamp(options.bankHeight, 0.10, 0.28, 0.18);
    const stoneCount = clampInt(options.stoneCount, 4, 8, 6);
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankHeight, stoneCount, hasLanternPost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_frost: {
            snow: '#EEF5FB', pathSnow: '#D6E7F5', rock: '#5A6370', stone: '#7A8594',
            wood: '#8E623B', darkWood: '#5D3D22', pine: '#2E6F40', iron: '#3A414A',
            ice: '#8FD3F4', glow: '#FF9E2C'
        },
        aurora_glacier: {
            snow: '#E6F4FF', pathSnow: '#C5E2F8', rock: '#48566A', stone: '#687990',
            wood: '#6D5447', darkWood: '#46352E', pine: '#28665E', iron: '#35404E',
            ice: '#70E4FF', glow: '#00E5FF'
        },
        nordic_pine: {
            snow: '#F2F6FA', pathSnow: '#DCE4EC', rock: '#585E66', stone: '#7F848C',
            wood: '#9C6B3F', darkWood: '#6E4726', pine: '#255E36', iron: '#434A54',
            ice: '#9CCCE8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        snap: 2.0,
        baseH: 0.16,
        pathW: 1.04,
        pathH: 0.055,
        shoulderW: 0.48,
        bankH: bankHeight,
        pathTopY: 0.16 + 0.055,
        bankTopY: 0.16 + bankHeight,
        rLog: 0.048,
        postX: 0.72,
        postZ: -0.26,
        postH: 0.94,
        stoneCount,
        hasLanternPost
    });

    const matSnow = makeMat('mat_snow_fluffy', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool', aoBottom: 0.78
    });
    const matPath = makeMat('mat_snow_packed', 'secondary_trim', {
        color: pal.pathSnow, roughness: 0.44, metalness: 0.04, aoMode: 'cool', aoBottom: 0.76
    });
    const matRock = makeMat('mat_base_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matStone = makeMat('mat_flagstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_wood_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matDarkWood = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matPine = makeMat('mat_pine_foliage', 'cloth_accent', {
        color: pal.pine, roughness: 0.68, metalness: 0.02, aoBottom: 0.60
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.05,
        dayEmissive: pal.ice, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5B3A21';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        const cx = w * 0.24;
        const cy = h * 0.5;
        const rStar = h * 0.24;
        for (let a = 0; a < 3; a++) {
            const ang = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(ang) * rStar, cy - Math.sin(ang) * rStar);
            ctx.lineTo(cx + Math.cos(ang) * rStar, cy + Math.sin(ang) * rStar);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NORTH', w * 0.42, h * 0.42, w * 0.50);

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.72);
        ctx.lineTo(w * 0.78, h * 0.72);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.lineTo(w * 0.90, h * 0.75);
        ctx.lineTo(w * 0.78, h * 0.88);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.lineTo(w * 0.44, h * 0.78);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_fluffy) matByName.mat_snow_fluffy.color.set(p.snow);
        if (matByName.mat_snow_packed) matByName.mat_snow_packed.color.set(p.pathSnow);
        if (matByName.mat_base_rock) matByName.mat_base_rock.color.set(p.rock);
        if (matByName.mat_flagstone) matByName.mat_flagstone.color.set(p.stone);
        if (matByName.mat_wood_timber) matByName.mat_wood_timber.color.set(p.wood);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.darkWood);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.pine);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_ice_crystal) {
            matByName.mat_ice_crystal.color.set(p.ice);
            setDayEmissive(matByName.mat_ice_crystal, p.ice, 0.05);
            setNightEmissive(matByName.mat_ice_crystal, g, 0.42);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // Primary 2.000 x 2.000m grid-locked terrain base & flush modular snow layers
    const baseSlab = markNamedPart(makeMesh(
        'terrain_permafrost_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matRock
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pathBed = markNamedPart(makeMesh(
        'snow_path_bed',
        makeRoundedBox(L.pathW, L.pathH, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matPath
    ));
    pathBed.position.set(0, L.baseH + L.pathH * 0.5, 0);
    animGroup.add(pathBed);

    const bankMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bank = markNamedPart(makeMesh(
            `snow_bank_${tag}`,
            makeRoundedBox(L.shoulderW, L.bankH, L.snap, 0.022, { segments: 2, smoothness: smooth, flatAxes: ['x', 'z'] }),
            matSnow
        ));
        bank.position.set(sgn * (L.pathW * 0.5 + L.shoulderW * 0.5), L.baseH + L.bankH * 0.5, 0);
        animGroup.add(bank);
        bankMeshes.push(bank);
    }

    // Soft sculpted snowdrift pillows along both shoulders (clamped inside +/-0.90m)
    const driftSpecs = [
        { name: 'snow_drift_l_front', pos: [0.70, L.bankTopY - 0.015, 0.42], r: 0.17, sx: 1.05, sy: 0.55, sz: 1.55 },
        { name: 'snow_drift_l_rear', pos: [0.72, L.bankTopY - 0.015, -0.58], r: 0.16, sx: 1.00, sy: 0.52, sz: 1.35 },
        { name: 'snow_drift_r_front', pos: [-0.71, L.bankTopY - 0.015, 0.18], r: 0.17, sx: 1.02, sy: 0.54, sz: 1.48 },
        { name: 'snow_drift_r_rear', pos: [-0.72, L.bankTopY - 0.015, -0.52], r: 0.16, sx: 0.98, sy: 0.50, sz: 1.40 }
    ];
    for (let i = 0; i < driftSpecs.length; i++) {
        const ds = driftSpecs[i];
        const drift = makeMesh(ds.name, makeSmoothBlob(ds.r, {
            wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.4,
            scaleX: ds.sx, scaleY: ds.sy, scaleZ: ds.sz, seed: 11 + i * 7
        }), matSnow);
        drift.position.set(ds.pos[0], ds.pos[1], ds.pos[2]);
        animGroup.add(drift);
    }

    // Flagstone stepping stones embedded cleanly into the packed snow trail
    const stoneStepZ = 1.64 / L.stoneCount;
    for (let i = 0; i < L.stoneCount; i++) {
        const zPos = -0.82 + (i + 0.5) * stoneStepZ;
        const sideSign = i % 2 === 0 ? 1 : -1;
        const xPos = sideSign * (0.13 + rand() * 0.07);
        const wStone = 0.28 + rand() * 0.09;
        const dStone = Math.min(0.24, stoneStepZ * 0.72) + rand() * 0.03;
        const hStone = 0.048;
        const stone = makeMesh(
            `path_flagstone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(wStone, hStone, dStone, 0.014, 2, 2.35)),
            matStone
        );
        stone.position.set(xPos, L.pathTopY + hStone * 0.5 - 0.016, zPos);
        stone.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.28, (rand() - 0.5) * 0.05);
        animGroup.add(stone);
    }

    // Timber trail edging logs + forged iron stakes framing the inner snowbank edges
    const logLen = 0.76;
    const logProfile = [
        [0, -logLen * 0.5],
        [L.rLog * 0.86, -logLen * 0.5],
        [L.rLog, -logLen * 0.44],
        [L.rLog * 0.96, 0],
        [L.rLog, logLen * 0.44],
        [L.rLog * 0.86, logLen * 0.5],
        [0, logLen * 0.5]
    ];
    const logGeo = makeLatheProfile(logProfile, 10, null, 45);
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.14, 0.036, 0.006, 1, 2.5));
    const capRivetGeo = makeRoundedBox(0.048, 0.018, 0.048, 0.005, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const logX = sgn * (L.pathW * 0.5 + 0.018);
        for (const [idx, lz] of [-0.46, 0.46].entries()) {
            const logMesh = markNamedPart(makeMesh(`trail_curb_log_${tag}_${idx + 1}`, logGeo, matWood));
            logMesh.position.set(logX, L.pathTopY + L.rLog * 0.62, lz);
            logMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.04, 0);
            animGroup.add(logMesh);

            const stake = makeMesh(`trail_curb_stake_${tag}_${idx + 1}`, stakeGeo, matIron);
            stake.position.set(logX - sgn * 0.048, L.pathTopY + 0.05, lz + (idx === 0 ? -0.22 : 0.22));
            animGroup.add(stake);

            const cap = makeMesh(`trail_stake_cap_${tag}_${idx + 1}`, capRivetGeo, matIron);
            cap.position.set(stake.position.x, stake.position.y + 0.072, stake.position.z);
            animGroup.add(cap);
        }
    }
    logGeo.dispose();
    stakeGeo.dispose();
    capRivetGeo.dispose();

    // Right-bank tundra boulders + snow caps + translucent frost crystal cluster (back-3/4 visual anchor)
    const boulderMain = markNamedPart(makeMesh(
        'tundra_boulder_main',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16, { wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: 1.08, scaleY: 0.85, scaleZ: 1.15, seed: 31 }))),
        matRock
    ));
    boulderMain.position.set(-0.72, L.bankTopY + 0.065, -0.44);
    animGroup.add(boulderMain);

    const boulderCapMain = makeMesh(
        'tundra_boulder_cap_main',
        makeSmoothBlob(0.125, { wSeg: 10, hSeg: 7, amp: 0.07, freq: 2.3, scaleX: 1.12, scaleY: 0.42, scaleZ: 1.12, seed: 37 }),
        matSnow
    );
    boulderCapMain.position.set(-0.72, L.bankTopY + 0.175, -0.44);
    animGroup.add(boulderCapMain);

    const boulderSide = makeMesh(
        'tundra_boulder_side',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.105, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.0, scaleY: 0.78, scaleZ: 0.95, seed: 43 }))),
        matStone
    );
    boulderSide.position.set(-0.66, L.bankTopY + 0.04, -0.22);
    animGroup.add(boulderSide);

    const shardSpecs = [
        { name: 'frost_crystal_1', pos: [-0.74, L.bankTopY + 0.08, -0.10], rot: [0.18, 0.4, -0.22], r: 0.042, h: 0.22 },
        { name: 'frost_crystal_2', pos: [-0.67, L.bankTopY + 0.06, -0.04], rot: [-0.20, 1.1, 0.24], r: 0.032, h: 0.16 }
    ];
    for (const sh of shardSpecs) {
        const shardGeo = makeFaceted(makeLatheProfile([
            [0, -sh.h * 0.4], [sh.r * 0.85, -sh.h * 0.35], [sh.r, 0.02], [sh.r * 0.45, sh.h * 0.35], [0, sh.h * 0.6]
        ], 6, null, 20));
        const shard = markNamedPart(makeMesh(sh.name, shardGeo, matIce));
        shard.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
        shard.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        animGroup.add(shard);
    }

    // Miniature vinyl-chibi snow-dusted pine sapling on right-front bank
    const saplingX = -0.71;
    const saplingZ = 0.56;
    const saplingTrunk = markNamedPart(makeMesh(
        'pine_sapling_trunk',
        makeLatheProfile([[0, 0], [0.065, 0], [0.048, 0.06], [0.034, 0.24], [0, 0.26]], 8, null, 40),
        matDarkWood
    ));
    saplingTrunk.position.set(saplingX, L.bankTopY - 0.02, saplingZ);
    animGroup.add(saplingTrunk);

    const saplingLow = makeMesh(
        'pine_sapling_canopy_low',
        makeSmoothBlob(0.17, { wSeg: 11, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 53 }),
        matPine
    );
    saplingLow.position.set(saplingX, L.bankTopY + 0.19, saplingZ);
    animGroup.add(saplingLow);

    const saplingTop = makeMesh(
        'pine_sapling_canopy_top',
        makeSmoothBlob(0.125, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0, seed: 59 }),
        matPine
    );
    saplingTop.position.set(saplingX, L.bankTopY + 0.33, saplingZ);
    animGroup.add(saplingTop);

    const saplingSnowCap = makeMesh(
        'pine_sapling_snow_cap',
        makeSmoothBlob(0.095, { wSeg: 10, hSeg: 7, amp: 0.07, freq: 2.6, scaleX: 1.10, scaleY: 0.44, scaleZ: 1.10, seed: 61 }),
        matSnow
    );
    saplingSnowCap.position.set(saplingX, L.bankTopY + 0.415, saplingZ);
    animGroup.add(saplingSnowCap);

    // Left-front small snow-topped cairn marker (keeps top-down & front-3/4 rich even when lantern is toggled off)
    const cairnBase = markNamedPart(makeMesh(
        'trail_cairn_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.12, 0.16, 0.032, 2, 2.35, 0.86)),
        matStone
    ));
    cairnBase.position.set(0.72, L.bankTopY + 0.042, 0.62);
    cairnBase.rotation.y = 0.24;
    animGroup.add(cairnBase);

    const cairnCap = makeMesh(
        'trail_cairn_snow_cap',
        makeSmoothBlob(0.082, { wSeg: 9, hSeg: 7, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.46, scaleZ: 1.15, seed: 71 }),
        matSnow
    );
    cairnCap.position.set(0.72, L.bankTopY + 0.115, 0.62);
    animGroup.add(cairnCap);

    // Hero Asymmetric Focal Accent: Nordic Trail Lantern Post + Directional Sign + Hanging Lantern
    let postGroup = null;
    if (L.hasLanternPost) {
        postGroup = makeGroup('trail_lantern_post_group');
        animGroup.add(postGroup);

        const postBaseY = L.bankTopY - 0.04;
        const postTopY = postBaseY + L.postH;

        const postShaft = markNamedPart(makeMesh(
            'lantern_post_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.postH, 0.115, 0.018, 2, 2.4, 0.90)),
            matWood
        ));
        postShaft.position.set(L.postX, postBaseY + L.postH * 0.5, L.postZ);
        postGroup.add(postShaft);

        const postCollar = makeMesh(
            'lantern_post_iron_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.142, 0.09, 0.142, 0.014, 1, 2.5)),
            matIron
        );
        postCollar.position.set(L.postX, L.bankTopY + 0.025, L.postZ);
        postGroup.add(postCollar);

        const armLen = 0.34;
        const armY = postTopY - 0.10;
        const armTipX = L.postX - armLen + 0.04;
        const crossArm = markNamedPart(makeMesh(
            'lantern_post_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.068, 0.068, 0.012, 1, 2.4)),
            matDarkWood
        ));
        crossArm.position.set(L.postX - armLen * 0.5 + 0.04, armY, L.postZ);
        postGroup.add(crossArm);

        const armBrace = makeStrutBetween(
            'lantern_post_brace',
            [L.postX - 0.03, armY - 0.18, L.postZ],
            [L.postX - 0.20, armY - 0.02, L.postZ],
            0.018,
            matIron,
            { embed: 0.018, parent: postGroup }
        );
        markNamedPart(armBrace);

        const postSnowCap = makeMesh(
            'lantern_post_snow_cap',
            makeSmoothBlob(0.082, { wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.6, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 83 }),
            matSnow
        );
        postSnowCap.position.set(L.postX, postTopY + 0.02, L.postZ);
        postGroup.add(postSnowCap);

        // Directional Trail Sign Plaque + 512px Canvas Decal
        const signBoard = markNamedPart(makeMesh(
            'trail_sign_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.15, 0.032, 0.008, 1, 2.5)),
            matDarkWood
        ));
        signBoard.position.set(L.postX - 0.04, postBaseY + L.postH * 0.56, L.postZ + 0.068);
        signBoard.rotation.z = 0.04;
        postGroup.add(signBoard);

        mountSurfaceDecal('trail_sign_graphic', signBoard, matSignDecal, [0.28, 0.125], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: postGroup
        });

        // Hanging Lantern physically bridged to cross-arm via solid iron link
        const lanternX = armTipX + 0.05;
        const lanternTopY = armY - 0.085;
        makeStrutBetween(
            'lantern_hanger_link',
            [lanternX, armY - 0.02, L.postZ],
            [lanternX, lanternTopY - 0.02, L.postZ],
            0.011,
            matIron,
            { embed: 0.014, parent: postGroup }
        );

        const lanternCap = markNamedPart(makeMesh(
            'lantern_iron_cap',
            makeLatheProfile([[0, 0], [0.085, 0], [0.065, 0.035], [0.026, 0.068], [0, 0.075]], 8, null, 35),
            matIron
        ));
        lanternCap.position.set(lanternX, lanternTopY - 0.055, L.postZ);
        postGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_emissive_core',
            makeSmoothBlob(0.036, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 91 }),
            matGlow,
            false
        ));
        lanternCore.position.set(lanternX, lanternTopY - 0.125, L.postZ);
        postGroup.add(lanternCore);

        const lanternGlass = makeMesh(
            'lantern_glass_housing',
            makeLatheProfile([[0, -0.072], [0.056, -0.072], [0.064, 0], [0.058, 0.072], [0, 0.072]], 8, null, 35),
            matGlass,
            false
        );
        lanternGlass.position.set(lanternX, lanternTopY - 0.125, L.postZ);
        postGroup.add(lanternGlass);

        const lanternBase = makeMesh(
            'lantern_iron_base',
            makeLatheProfile([[0, -0.032], [0.042, -0.028], [0.072, 0.008], [0.066, 0.022], [0, 0.022]], 8, null, 35),
            matIron
        );
        lanternBase.position.set(lanternX, lanternTopY - 0.212, L.postZ);
        postGroup.add(lanternBase);
    }

    // Standard static_diorama modular sockets & analytical terrain/prop colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseSlab, pathBed, ...bankMeshes], { name: 'col_snow_path_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (postGroup) {
        addAutoCollider(postGroup, { name: 'col_lantern_post', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}