// Asset: modular_dirt_path_straight | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Straight Dirt Path Tile (Vinyl Chibi Diorama · Seamless Z-Tiling)
// Includes compacted dirt crown, stepping stones, log curbs, boulders, grass clumps & optional trail lantern

export const meta = {
    id: 'modular_dirt_path_straight',
    name: 'Modular Dirt Path Straight',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'walkable_path'],
    sceneTags: ['terrain', 'dirt', 'path', 'trail', 'modular', 'nature', 'straight'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_trail', 'arid_canyon', 'frost_pass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.28, step: 0.06 },
        steppingStoneCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasTrailLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Trail',
            values: { season: 'spring_meadow', accentColor: '', pathWidth: 1.08, steppingStoneCount: 5, hasTrailLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Footpath',
            values: { season: 'spring_meadow', accentColor: '', pathWidth: 0.86, steppingStoneCount: 3, hasTrailLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Autumn Road',
            values: { season: 'autumn_trail', accentColor: '', pathWidth: 1.28, steppingStoneCount: 7, hasTrailLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Frost Trail',
            values: { season: 'frost_pass', accentColor: '#FF9E2C', pathWidth: 1.02, steppingStoneCount: 4, hasTrailLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arid Canyon Track',
            values: { season: 'arid_canyon', accentColor: '#E89B3C', pathWidth: 1.14, steppingStoneCount: 6, hasTrailLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_dirt_path_corner',
        'modular_dirt_path_t_junction',
        'modular_dirt_path_crossroads',
        'modular_meadow_grass_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeLatheProfile, makeStrutBetween, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_trail', 'arid_canyon', 'frost_pass'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.86, 1.28, 1.08);
    const steppingStoneCount = clampInt(options.steppingStoneCount, 3, 7, 5);
    const hasTrailLantern = options.hasTrailLantern !== undefined ? Boolean(options.hasTrailLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, pathWidth, steppingStoneCount, hasTrailLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_meadow: {
            subsoil: '#5E422B',
            dirt: '#9B7249',
            dirtCrown: '#B4885B',
            dirtRut: '#7D5A38',
            turf: '#56A846',
            turfTip: '#79C75B',
            stone: '#8B929E',
            wood: '#8A5B36',
            woodDark: '#5E3C21',
            iron: '#3E454F',
            flower: '#FF8A80',
            glow: '#FF9E2C'
        },
        autumn_trail: {
            subsoil: '#523826',
            dirt: '#8F633D',
            dirtCrown: '#A9794E',
            dirtRut: '#704B2D',
            turf: '#B87B35',
            turfTip: '#D99B42',
            stone: '#837E78',
            wood: '#7A4D2B',
            woodDark: '#4F3019',
            iron: '#3A4049',
            flower: '#E85D4A',
            glow: '#FFB142'
        },
        arid_canyon: {
            subsoil: '#784830',
            dirt: '#C48A5A',
            dirtCrown: '#D8A373',
            dirtRut: '#A36D42',
            turf: '#A69353',
            turfTip: '#C9B46B',
            stone: '#B28C6E',
            wood: '#946B47',
            woodDark: '#66462C',
            iron: '#484340',
            flower: '#F2C94C',
            glow: '#FF9E2C'
        },
        frost_pass: {
            subsoil: '#4B4F5A',
            dirt: '#7D746B',
            dirtCrown: '#999086',
            dirtRut: '#635C55',
            turf: '#DCE8F2',
            turfTip: '#F2F8FC',
            stone: '#7A8696',
            wood: '#6E523B',
            woodDark: '#4A3626',
            iron: '#38424F',
            flower: '#8FD3F4',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 2.0,
        halfSnap: 1.0,
        subsoilW: 1.984,
        subsoilH: 0.145,
        pathW: pathWidth,
        pathHalfW: pathWidth * 0.5,
        pathH: 0.060,
        pathTopY: 0.190,
        turfH: 0.092,
        turfTopY: 0.227,
        vergeW: (2.0 - pathWidth) * 0.5,
        safeMax: 0.92,
        stoneCount: steppingStoneCount,
        hasLantern: hasTrailLantern
    });

    const matSubsoil = makeMat('mat_terrain_subsoil', 'stone_mineral', {
        color: pal.subsoil, roughness: 0.92, metalness: 0.02, aoBottom: 0.52, weathering: roleProfile.weatheringPreset
    });
    const matDirt = makeMat('mat_path_dirt', 'stone_mineral', {
        color: pal.dirt, roughness: 0.90, metalness: 0.02, aoBottom: 0.62, weathering: 'subtle'
    });
    const matDirtCrown = makeMat('mat_path_crown', 'primary_surface', {
        color: pal.dirtCrown, roughness: 0.88, metalness: 0.02, aoBottom: 0.68
    });
    const matDirtRut = makeMat('mat_path_rut', 'secondary_trim', {
        color: pal.dirtRut, roughness: 0.91, metalness: 0.02, aoBottom: 0.58
    });
    const matTurf = makeMat('mat_turf_grass', 'primary_surface', {
        color: pal.turf, roughness: 0.86, metalness: 0.0, aoBottom: 0.60, weathering: 'subtle'
    });
    const matStone = makeMat('mat_path_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.04, aoBottom: 0.56, weathering: 'subtle'
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark', aoBottom: 0.56
    });
    const matWoodDark = makeMat('mat_trail_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'bark', aoBottom: 0.50
    });
    const matIron = makeMat('mat_trail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matFlower = makeMat('mat_wildflower', 'cloth_accent', {
        color: pal.flower, roughness: 0.48, metalness: 0.02
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 31, baseColor: pal.turf, tipColor: pal.turfTip
    });
    const matGrassClump = makeMat('mat_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.80, metalness: 0.0, aoBottom: 0.48
    });

    const signDecalMat = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8D5B5';
        ctx.strokeStyle = '#4A311B';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.5);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.58, h * 0.24);
        ctx.lineTo(w * 0.84, h * 0.5);
        ctx.lineTo(w * 0.58, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4A311B';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('NORTH', w * 0.42, h * 0.36, w * 0.52);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02, polygonOffset: true });

    const milestoneDecalMat = makeCanvasDecal('mat_milestone_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3E4652';
        ctx.lineWidth = Math.max(5, w * 0.04);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3E4652';
        ctx.font = `bold ${Math.round(h * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('II', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, clipCircle: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_terrain_subsoil) matByName.mat_terrain_subsoil.color.set(p.subsoil);
        if (matByName.mat_path_dirt) matByName.mat_path_dirt.color.set(p.dirt);
        if (matByName.mat_path_crown) matByName.mat_path_crown.color.set(p.dirtCrown);
        if (matByName.mat_path_rut) matByName.mat_path_rut.color.set(p.dirtRut);
        if (matByName.mat_turf_grass) matByName.mat_turf_grass.color.set(p.turf);
        if (matByName.mat_path_stone) matByName.mat_path_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_trail_wood_dark) matByName.mat_trail_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wildflower) matByName.mat_wildflower.color.set(p.flower);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    const subsoil = markNamedPart(makeMesh(
        'terrain_subsoil_base',
        makeRoundedBox(L.subsoilW, L.subsoilH, L.subsoilW, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSubsoil
    ));
    subsoil.position.set(0, L.subsoilH * 0.5, 0);
    animGroup.add(subsoil);

    const dirtBed = markNamedPart(makeMesh(
        'dirt_path_bed',
        makeRoundedBox(L.pathW, L.pathH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDirt
    ));
    dirtBed.position.set(0, L.pathTopY - L.pathH * 0.5, 0);
    animGroup.add(dirtBed);

    const crownW = L.pathW * 0.44;
    const dirtCrown = markNamedPart(makeMesh(
        'dirt_crown_center',
        makeRoundedBox(crownW, 0.022, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDirtCrown
    ));
    dirtCrown.position.set(0, L.pathTopY + 0.003, 0);
    animGroup.add(dirtCrown);

    const rutW = L.pathW * 0.16;
    const rutGeo = makeRoundedBox(rutW, 0.016, L.snap - 0.016, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rut = makeMesh(`dirt_wheel_rut_${tag}`, rutGeo, matDirtRut);
        rut.position.set(sgn * (L.pathW * 0.29), L.pathTopY - 0.002, 0);
        animGroup.add(rut);

        const verge = markNamedPart(makeMesh(
            `turf_verge_${tag}`,
            makeRoundedBox(L.vergeW, L.turfH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
            matTurf
        ));
        verge.position.set(sgn * (L.pathHalfW + L.vergeW * 0.5), L.turfTopY - L.turfH * 0.5, 0);
        animGroup.add(verge);
    }
    rutGeo.dispose();

    const stepZSpan = 1.54;
    for (let i = 0; i < L.stoneCount; i++) {
        const t = L.stoneCount === 1 ? 0.5 : i / (L.stoneCount - 1);
        const sz = -stepZSpan * 0.5 + t * stepZSpan + (rand() - 0.5) * 0.06;
        const sideOsc = (i % 2 === 0 ? 1 : -1) * (L.pathHalfW * 0.24 + rand() * 0.05);
        const rStone = 0.105 + rand() * 0.032;
        const stoneGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rStone, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4,
            scaleX: 1.15 + rand() * 0.20, scaleY: 0.32, scaleZ: 0.92 + rand() * 0.22,
            seed: 100 + i * 17
        }));
        const stone = makeMesh(`stepping_stone_${i + 1}`, stoneGeo, matStone);
        stone.position.set(sideOsc, L.pathTopY + 0.006, sz);
        stone.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
        animGroup.add(stone);
    }

    const rLog = 0.044;
    const logLen = 0.72;
    const logGeo = makeLatheProfile([
        [0, -logLen * 0.5], [rLog * 0.86, -logLen * 0.5], [rLog, -logLen * 0.44],
        [rLog * 0.95, 0], [rLog, logLen * 0.44], [rLog * 0.86, logLen * 0.5], [0, logLen * 0.5]
    ], 8);
    const stakeGeo = makeRoundedBox(0.042, 0.14, 0.042, 0.008, { segments: 1, smoothness: 2.5, taper: 0.82 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.pathHalfW + 0.025);
        for (const [idx, cz] of [-0.46, 0.46].entries()) {
            const log = makeMesh(`curb_log_${tag}_${idx + 1}`, logGeo, matWood);
            log.rotation.x = Math.PI * 0.5;
            log.rotation.z = (rand() - 0.5) * 0.05;
            log.position.set(curbX, L.turfTopY - 0.012, cz);
            animGroup.add(log);

            for (const szOff of [-0.26, 0.26]) {
                const stake = makeMesh(`curb_stake_${tag}_${idx + 1}_${szOff > 0 ? 'f' : 'b'}`, stakeGeo, matWoodDark);
                stake.position.set(curbX + sgn * 0.045, L.turfTopY - 0.015, cz + szOff);
                stake.rotation.z = -sgn * 0.06;
                animGroup.add(stake);
            }
        }
    }
    logGeo.dispose();
    stakeGeo.dispose();

    const boulderLeftX = Math.min(L.safeMax - 0.14, L.pathHalfW + L.vergeW * 0.58);
    const boulderRightX = -Math.min(L.safeMax - 0.16, L.pathHalfW + L.vergeW * 0.54);

    const boulderMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.05, 0], rx: 0.14, ry: 0.10, rz: 0.13 },
        { op: 'add', pos: [0.07, 0.03, -0.05], rx: 0.09, ry: 0.07, rz: 0.08 }
    ], { resolution: 14, blend: 0.05, noiseAmp: 0.018, seed: 42 })));
    const boulderMain = markNamedPart(makeMesh('trail_boulder_r', boulderMainGeo, matStone));
    boulderMain.position.set(boulderRightX, L.turfTopY - 0.018, -0.44);
    boulderMain.rotation.y = 0.52;
    animGroup.add(boulderMain);

    const boulderSmallGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.04, 0], rx: 0.11, ry: 0.08, rz: 0.10 }
    ], { resolution: 12, blend: 0.04, noiseAmp: 0.016, seed: 73 })));
    const boulderSmall = markNamedPart(makeMesh('trail_boulder_l', boulderSmallGeo, matStone));
    boulderSmall.position.set(boulderLeftX, L.turfTopY - 0.016, 0.54);
    boulderSmall.rotation.y = -0.38;
    animGroup.add(boulderSmall);

    const milestoneX = -Math.min(L.safeMax - 0.12, L.pathHalfW + L.vergeW * 0.52);
    const milestoneMesh = markNamedPart(makeMesh(
        'trail_milestone_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.12, 0.024, { segments: 2, smoothness: 2.5, taper: 0.84 })),
        matStone
    ));
    milestoneMesh.position.set(milestoneX, L.turfTopY + 0.15, 0.42);
    milestoneMesh.rotation.y = 0.14;
    animGroup.add(milestoneMesh);
    mountSurfaceDecal('milestone_rune_decal', milestoneMesh, milestoneDecalMat, [0.10, 0.10], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
    });

    const clumpSpecs = [
        [boulderLeftX - 0.02, 0.24, 0.18, 0.20],
        [boulderLeftX + 0.03, 0.72, 0.16, 0.18],
        [boulderLeftX - 0.04, -0.68, 0.17, 0.19],
        [boulderRightX + 0.02, -0.18, 0.18, 0.21],
        [boulderRightX - 0.02, 0.70, 0.16, 0.18],
        [boulderRightX + 0.03, -0.72, 0.15, 0.17]
    ];
    const flowerBudGeo = makeSmoothBlob(0.022, { wSeg: 6, hSeg: 5, amp: 0.08, scaleY: 0.75, seed: 9 });
    for (const [idx, [cx, cz, cw, ch]] of clumpSpecs.entries()) {
        const clampedX = Math.max(-L.safeMax + 0.08, Math.min(L.safeMax - 0.08, cx));
        const clump = makeGroundFoliageClump(`grass_tuft_${idx + 1}`, matGrassClump, {
            blades: 4, width: cw, height: ch, tiltDeg: 22
        });
        clump.position.set(clampedX, L.turfTopY - 0.012, cz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);

        if (idx % 2 === 0) {
            const bud = makeMesh(`wildflower_bud_${idx + 1}`, flowerBudGeo, matFlower, false);
            bud.position.set(clampedX + (rand() - 0.5) * 0.05, L.turfTopY + 0.065, cz + (rand() - 0.5) * 0.05);
            animGroup.add(bud);
        }
    }
    flowerBudGeo.dispose();

    if (L.hasLantern) {
        const lanternGroup = makeGroup('trail_lantern_assembly');
        const postX = Math.min(L.safeMax - 0.12, L.pathHalfW + L.vergeW * 0.52);
        const postZ = -0.32;
        const postH = 1.16;

        const plinth = markNamedPart(makeMesh(
            'lantern_post_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, 0.18, 0.018, { segments: 1, smoothness: 2.5, taper: 0.88 })),
            matStone
        ));
        plinth.position.set(postX, L.turfTopY + 0.035, postZ);
        lanternGroup.add(plinth);

        const post = markNamedPart(makeMesh(
            'lantern_timber_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.095, postH, 0.095, 0.016, { segments: 1, smoothness: 2.5, taper: 0.86 })),
            matWood
        ));
        post.position.set(postX, L.turfTopY + postH * 0.5 - 0.02, postZ);
        lanternGroup.add(post);

        const postTopY = L.turfTopY + postH - 0.02;
        const postCap = makeMesh(
            'lantern_post_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.045, 0.125, 0.010, { segments: 1, smoothness: 2.5, taper: 0.78 })),
            matWoodDark
        );
        postCap.position.set(postX, postTopY + 0.015, postZ);
        lanternGroup.add(postCap);

        const armEndX = postX - 0.24;
        const armY = postTopY - 0.10;
        const armBeam = markNamedPart(makeMesh(
            'lantern_arm_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.048, 0.048, 0.008, 1, 2.5)),
            matWoodDark
        ));
        armBeam.position.set((postX + armEndX) * 0.5, armY, postZ);
        lanternGroup.add(armBeam);

        makeStrutBetween(
            'lantern_arm_brace',
            [postX - 0.02, armY - 0.22, postZ],
            [armEndX + 0.06, armY - 0.01, postZ],
            0.014, matIron, { embed: 0.016, parent: lanternGroup }
        );

        makeStrutBetween(
            'lantern_hang_chain',
            [armEndX + 0.02, armY - 0.01, postZ],
            [armEndX + 0.02, armY - 0.12, postZ],
            0.010, matIron, { embed: 0.014, parent: lanternGroup }
        );

        const lx = armEndX + 0.02;
        const ly = armY - 0.21;
        const lanternHood = markNamedPart(makeMesh(
            'lantern_iron_hood',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0.075], [0.028, 0.068], [0.088, 0.008], [0.088, -0.006], [0, -0.006]
            ], 6)),
            matIron
        ));
        lanternHood.position.set(lx, ly + 0.068, postZ);
        lanternGroup.add(lanternHood);

        const lanternBase = makeMesh(
            'lantern_iron_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.032, 0.13, 0.006, 1, 2.5)),
            matIron
        );
        lanternBase.position.set(lx, ly - 0.078, postZ);
        lanternGroup.add(lanternBase);

        const lanternGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.105, 0.135, 0.105, 0.010, 1, 2.5),
            matGlass, false
        ));
        lanternGlass.position.set(lx, ly, postZ);
        lanternGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.35, seed: 5 }),
            matGlow, false
        ));
        lanternCore.position.set(lx, ly - 0.01, postZ);
        lanternGroup.add(lanternCore);

        for (const [cx, cz] of [[-0.056, -0.056], [0.056, -0.056], [-0.056, 0.056], [0.056, 0.056]]) {
            makeStrutBetween(
                `lantern_cage_rib_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                [lx + cx, ly - 0.075, postZ + cz],
                [lx + cx, ly + 0.068, postZ + cz],
                0.007, matIron, { embed: 0.010, parent: lanternGroup }
            );
        }

        const signPlank = markNamedPart(makeMesh(
            'trail_direction_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.11, 0.026, 0.006, 1, 2.5)),
            matWood
        ));
        signPlank.position.set(postX - 0.04, L.turfTopY + 0.72, postZ + 0.052);
        signPlank.rotation.z = -0.04;
        lanternGroup.add(signPlank);
        mountSurfaceDecal('trail_sign_arrow_decal', signPlank, signDecalMat, [0.24, 0.09], {
            face: '+z', surfaceOffset: 0.0045
        });

        animGroup.add(lanternGroup);
        addAutoCollider(lanternGroup, { name: 'col_lantern_post', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, L.halfSnap], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_terrain_tile',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.turfTopY * 0.5, 0],
        halfExtents: [L.halfSnap, L.turfTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });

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