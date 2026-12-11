// Asset: modular_sand_path | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked vinyl-chibi desert/coastal modular sand path with flagstones, borders, and wayfarer lantern.
// Strict 2.000x2.000m seamless tile footprint; all proud features clamped within +-0.92m.

export const meta = {
    id: 'modular_sand_path',
    name: 'Modular Sand Path',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_path', 'night_lantern'],
    sceneTags: ['terrain', 'modular', 'sand', 'path', 'desert', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 40, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_dune', options: ['golden_dune', 'coastal_shell', 'red_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.24, step: 0.1 },
        paverRows: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        borderStyle: { type: 'select', group: 'structure', default: 'sandstone_curb', options: ['sandstone_curb', 'timber_sleepers', 'bare_dune'] },
        hasWayfarerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Dune Path',
            values: { colorway: 'golden_dune', accentColor: '', pathWidth: 1.04, paverRows: 4, borderStyle: 'sandstone_curb', hasWayfarerLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Desert Trail',
            values: { colorway: 'golden_dune', accentColor: '', pathWidth: 0.84, paverRows: 3, borderStyle: 'bare_dune', hasWayfarerLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Canyon Causeway',
            values: { colorway: 'red_canyon', accentColor: '', pathWidth: 1.24, paverRows: 5, borderStyle: 'sandstone_curb', hasWayfarerLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Path',
            values: { colorway: 'golden_dune', accentColor: '#FF9E2C', pathWidth: 1.04, paverRows: 4, borderStyle: 'timber_sleepers', hasWayfarerLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Coastal Timber Boardwalk',
            values: { colorway: 'coastal_shell', accentColor: '#00E5FF', pathWidth: 1.14, paverRows: 4, borderStyle: 'timber_sleepers', hasWayfarerLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_sand_corner_path', 'desert_oasis_palm_cluster', 'sandstone_trail_signpost', 'coastal_driftwood_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_dune', 'coastal_shell', 'red_canyon'], 'golden_dune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.84, 1.24, 1.04);
    const paverRows = clampInt(options.paverRows, 3, 5, 4);
    const borderStyle = pick(options.borderStyle, ['sandstone_curb', 'timber_sleepers', 'bare_dune'], 'sandstone_curb');
    const hasWayfarerLantern = options.hasWayfarerLantern !== undefined ? Boolean(options.hasWayfarerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, paverRows, borderStyle, hasWayfarerLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_dune: {
            sand: '#E4C589', pathSand: '#D7B374', stone: '#C99E67', trim: '#A87C4B',
            wood: '#8A5E3B', foliage: '#5A9B50', brass: '#D4A24C', flame: '#FF9E2C'
        },
        coastal_shell: {
            sand: '#EFE0BD', pathSand: '#E2CFA6', stone: '#C9C2B2', trim: '#9EA8AD',
            wood: '#9A846B', foliage: '#4E9E6E', brass: '#C7A65E', flame: '#00E5FF'
        },
        red_canyon: {
            sand: '#D48A5A', pathSand: '#C27447', stone: '#B05D3B', trim: '#8A442C',
            wood: '#6E452B', foliage: '#6B8F4E', brass: '#D49A42', flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_dune;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileSize: 2.0,
        baseH: 0.14,
        pathW: pathWidth,
        pathBedH: 0.044,
        pathTopY: 0.172,
        paverRows,
        shoulderH: 0.078,
        curbH: 0.068,
        curbW: 0.13,
        lanternX: 0.74,
        lanternZ: 0.44,
        postH: 0.96,
        boulderX: -0.72,
        boulderZ: -0.44
    });

    const matSandBase = makeMat('mat_sand_base', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSandPath = makeMat('mat_sand_path', 'primary_surface', {
        color: pal.pathSand, roughness: 0.88, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_sandstone_paver', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matTrim = makeMat('mat_sandstone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'stone'
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matFoliage = makeMat('mat_desert_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.56, metalness: 0.02
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_dune;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_sand_base) matByName.mat_sand_base.color.set(p.sand);
        if (matByName.mat_sand_path) matByName.mat_sand_path.color.set(p.pathSand);
        if (matByName.mat_sandstone_paver) matByName.mat_sandstone_paver.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_desert_foliage) matByName.mat_desert_foliage.color.set(p.foliage);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.25);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'sand_base_slab',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSandBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pathBed = markNamedPart(makeMesh(
        'sand_path_bed',
        makeRoundedBox(L.pathW, L.pathBedH, L.tileSize, 0.016, { segments: 2, smoothness: 2.45, flatAxes: ['z'] }),
        matSandPath
    ));
    pathBed.position.set(0, L.pathTopY - L.pathBedH * 0.5, 0);
    animGroup.add(pathBed);

    const shoulderHalfEdge = 0.91;
    const pathHalfW = L.pathW * 0.5;
    const shoulderW = Math.max(0.24, shoulderHalfEdge - pathHalfW);
    const shoulderGeo = makeRoundedBox(shoulderW, L.shoulderH, 1.78, 0.032, 2, 2.35);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = markNamedPart(makeMesh(`sand_dune_shoulder_${tag}`, shoulderGeo, matSandBase));
        shoulder.position.set(sgn * (pathHalfW + shoulderW * 0.5 - 0.015), L.baseH + L.shoulderH * 0.5 - 0.018, 0);
        animGroup.add(shoulder);
    }
    shoulderGeo.dispose();

    const rippleCoords = [
        [1, 0.72, -0.58, -0.18],
        [1, 0.74, -0.12, 0.14],
        [-1, 0.72, 0.28, -0.16],
        [-1, 0.74, 0.62, 0.12]
    ];
    for (let i = 0; i < rippleCoords.length; i++) {
        const [sgn, rx, rz, yaw] = rippleCoords[i];
        const clampedX = Math.min(0.82, Math.max(pathHalfW + 0.08, rx));
        const rLen = Math.min(0.22, shoulderW * 0.42);
        const rPts = [
            [-rLen, 0, -0.04],
            [0, 0.012, 0.02],
            [rLen, 0, -0.02]
        ];
        const rippleGeo = makeTaperedTube(rPts, [0.014, 0.024, 0.014], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const ripple = makeMesh(`sand_ripple_${i + 1}`, rippleGeo, matSandPath);
        ripple.position.set(sgn * clampedX, L.baseH + L.shoulderH - 0.022, rz);
        ripple.rotation.y = yaw;
        animGroup.add(ripple);
    }

    let heroCenterPaver = null;
    const zSpan = 1.66;
    const rowStep = zSpan / L.paverRows;
    const midRowIdx = Math.floor(L.paverRows * 0.5);
    let paverCount = 0;
    for (let r = 0; r < L.paverRows; r++) {
        const zRow = -zSpan * 0.5 + (r + 0.5) * rowStep;
        const stagger = (r % 2 === 0 ? 1 : -1) * 0.06;
        const leftW = clamp(L.pathW * (0.38 + (r % 2) * 0.05), 0.28, 0.50, 0.38);
        const rightW = clamp(L.pathW * (0.36 + ((r + 1) % 2) * 0.05), 0.26, 0.48, 0.36);
        const paverD = clamp(rowStep * 0.68, 0.20, 0.34, 0.28);
        const paverH = 0.044;

        const rowDefs = [
            { x: -L.pathW * 0.21 + stagger * 0.45, w: leftW, d: paverD, isHero: r === midRowIdx },
            { x: L.pathW * 0.21 + stagger * 0.45, w: rightW, d: paverD * 0.92, isHero: false }
        ];
        for (const def of rowDefs) {
            paverCount += 1;
            const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(def.w, paverH, def.d, 0.016, 2, 2.38));
            const pMat = (paverCount % 3 === 0) ? matTrim : matStone;
            const paver = makeMesh(`path_flagstone_${paverCount}`, pGeo, pMat);
            const px = clamp(def.x, -(pathHalfW - def.w * 0.52), pathHalfW - def.w * 0.52, 0);
            const pz = clamp(zRow + (rand() - 0.5) * 0.03, -0.84, 0.84, zRow);
            paver.position.set(px, L.pathTopY + paverH * 0.5 - 0.016, pz);
            paver.rotation.set((rand() - 0.5) * 0.035, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.035);
            animGroup.add(paver);
            if (def.isHero && !heroCenterPaver) {
                heroCenterPaver = markNamedPart(paver);
            }
        }
    }

    if (heroCenterPaver) {
        const motifMat = makeCanvasDecal('mat_path_sunburst_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.stone, primaryColor: pal.trim, accentColor: pal.brass, transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08, clipCircle: true });
        mountSurfaceDecal('path_keystone_motif', heroCenterPaver, motifMat, [0.20, 0.20], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const pebbleGeo = makeFaceted(makeSmoothBlob(0.042, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.05, seed: 11 }));
    const pebblePos = [
        [-pathHalfW + 0.09, 0.68],
        [pathHalfW - 0.11, -0.64],
        [-pathHalfW + 0.12, -0.14],
        [pathHalfW - 0.08, 0.18]
    ];
    for (let i = 0; i < pebblePos.length; i++) {
        const peb = makeMesh(`path_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matTrim : matStone);
        peb.position.set(pebblePos[i][0], L.pathTopY + 0.008, pebblePos[i][1]);
        peb.rotation.set(0.08 * i, i * 1.15, -0.06 * i);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (borderStyle === 'sandstone_curb') {
        const curbLen = 0.38;
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbLen, 0.016, 2, 2.4));
        const curbZs = [-0.66, -0.22, 0.22, 0.66];
        let cIdx = 0;
        for (const sgn of [-1, 1]) {
            const cx = sgn * Math.min(0.84, pathHalfW + L.curbW * 0.42);
            for (const cz of curbZs) {
                cIdx += 1;
                const curb = makeMesh(`path_curb_${cIdx}`, curbGeo, cIdx % 2 === 0 ? matStone : matTrim);
                curb.position.set(cx, L.pathTopY + L.curbH * 0.5 - 0.022, cz);
                curb.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, sgn * 0.04);
                animGroup.add(curb);
            }
        }
        curbGeo.dispose();
    } else if (borderStyle === 'timber_sleepers') {
        const sleeperW = Math.min(0.11, shoulderW * 0.45);
        const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(sleeperW, 0.062, 0.74, 0.014, 2, 2.45));
        const pegGeo = makeRoundedBox(0.058, 0.14, 0.058, 0.012, 1, 2.5);
        let sIdx = 0;
        for (const sgn of [-1, 1]) {
            const sx = sgn * Math.min(0.84, pathHalfW + sleeperW * 0.45);
            for (const sz of [-0.46, 0.46]) {
                sIdx += 1;
                const sleeper = makeMesh(`path_timber_rail_${sIdx}`, sleeperGeo, matWood);
                sleeper.position.set(sx, L.pathTopY + 0.016, sz);
                sleeper.rotation.y = (rand() - 0.5) * 0.03;
                animGroup.add(sleeper);
            }
            for (const [pi, pz] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
                const peg = makeMesh(`path_timber_peg_${sgn > 0 ? 'l' : 'r'}_${pi}`, pegGeo, matWood);
                peg.position.set(sx + sgn * 0.025, L.pathTopY + 0.048, pz);
                animGroup.add(peg);
            }
        }
        sleeperGeo.dispose();
        pegGeo.dispose();
    }

    const boulderX = Math.max(-0.76, -(pathHalfW + shoulderW * 0.54));
    const mainBoulder = markNamedPart(makeMesh(
        'desert_boulder_main',
        makeFaceted(makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 23 })),
        matStone
    ));
    mainBoulder.position.set(boulderX, L.baseH + L.shoulderH + 0.045, L.boulderZ);
    mainBoulder.rotation.set(0.06, 0.48, -0.05);
    animGroup.add(mainBoulder);

    const subBoulder = makeMesh(
        'desert_boulder_sub',
        makeFaceted(makeSmoothBlob(0.10, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 37 })),
        matTrim
    );
    subBoulder.position.set(boulderX + 0.11, L.baseH + L.shoulderH + 0.015, L.boulderZ + 0.12);
    subBoulder.rotation.set(-0.08, 1.12, 0.04);
    animGroup.add(subBoulder);

    const succX = Math.max(-0.78, boulderX - 0.04);
    const succZ = L.boulderZ - 0.22;
    const succBaseY = L.baseH + L.shoulderH - 0.015;
    const succCore = markNamedPart(makeMesh(
        'desert_succulent_core',
        makeSmoothBlob(0.055, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 5 }),
        matFoliage
    ));
    succCore.position.set(succX, succBaseY + 0.045, succZ);
    animGroup.add(succCore);

    const leafGeo = makeRoundedBox(0.052, 0.14, 0.026, 0.012, 2, 2.35, 0.62);
    for (let li = 0; li < 5; li++) {
        const ang = (li / 5) * Math.PI * 2 + 0.3;
        const leaf = makeMesh(`desert_succulent_leaf_${li + 1}`, leafGeo, matFoliage);
        leaf.position.set(succX + Math.cos(ang) * 0.052, succBaseY + 0.058, succZ + Math.sin(ang) * 0.052);
        leaf.rotation.set(0, -ang + Math.PI * 0.5, 0);
        leaf.rotateX(0.58);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const lanternGroup = makeGroup('wayfarer_lantern_assembly');
    if (hasWayfarerLantern) {
        const lx = Math.min(0.76, Math.max(pathHalfW + 0.15, L.lanternX));
        const lz = L.lanternZ;
        const baseY = L.baseH + L.shoulderH - 0.022;

        const plinth = markNamedPart(makeMesh('lantern_stone_socket', makeRoundedBox(0.22, 0.11, 0.22, 0.024, 2, 2.4, 0.88), matTrim));
        plinth.position.set(lx, baseY + 0.055, lz);
        lanternGroup.add(plinth);

        const post = markNamedPart(makeMesh('lantern_timber_post', bakeConvexEdgeHighlight(makeRoundedBox(0.092, L.postH, 0.092, 0.018, 2, 2.5, 0.90)), matWood));
        post.position.set(lx, baseY + 0.08 + L.postH * 0.5, lz);
        lanternGroup.add(post);

        const postCap = makeMesh('lantern_post_cap', makeRoundedBox(0.125, 0.048, 0.125, 0.016, 2, 2.4), matBrass);
        postCap.position.set(lx, baseY + 0.08 + L.postH + 0.016, lz);
        lanternGroup.add(postCap);

        const armY = baseY + 0.08 + L.postH - 0.11;
        const armLen = 0.28;
        const armEndX = lx - armLen;
        const crossArm = makeMesh('lantern_cross_arm', makeRoundedBox(armLen + 0.08, 0.062, 0.068, 0.014, 2, 2.45), matWood);
        crossArm.position.set(lx - armLen * 0.44, armY, lz);
        lanternGroup.add(crossArm);

        makeStrutBetween('lantern_arm_brace', [lx - 0.02, armY - 0.20, lz], [lx - 0.18, armY - 0.01, lz], 0.018, matBrass, { parent: lanternGroup, embed: 0.018 });

        const chainTopY = armY - 0.02;
        const lanternTopY = armY - 0.11;
        makeStrutBetween('lantern_hang_link', [armEndX, chainTopY, lz], [armEndX, lanternTopY, lz], 0.012, matBrass, { parent: lanternGroup, embed: 0.012 });

        const hoodGeo = makeLatheProfile([
            [0, 0.09], [0.028, 0.082], [0.068, 0.036], [0.096, 0.0], [0.092, -0.012], [0, -0.012]
        ], 10);
        const hood = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
        hood.position.set(armEndX, lanternTopY - 0.075, lz);
        lanternGroup.add(hood);

        const bodyH = 0.14;
        const bodyCenterY = lanternTopY - 0.075 - bodyH * 0.5;
        const glassGeo = makeRoundedBox(0.118, bodyH, 0.118, 0.022, 2, 2.4);
        const glassMesh = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
        glassMesh.position.set(armEndX, bodyCenterY, lz);
        lanternGroup.add(glassMesh);

        const baseTray = makeMesh('lantern_brass_tray', makeRoundedBox(0.148, 0.034, 0.148, 0.014, 2, 2.4), matBrass);
        baseTray.position.set(armEndX, bodyCenterY - bodyH * 0.5 - 0.01, lz);
        lanternGroup.add(baseTray);

        const flameMesh = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matFlame, false));
        flameMesh.position.set(armEndX, bodyCenterY, lz);
        flameMesh.scale.set(0.88, 1.25, 0.88);
        lanternGroup.add(flameMesh);

        animGroup.add(lanternGroup);
    }

    addSocket('entry_port', animGroup, [0, L.pathTopY, 1.0], [0, 0, 0], { accepts: ['modular_terrain', 'prop_small'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, -1.0], [0, Math.PI, 0], { accepts: ['modular_terrain', 'prop_small'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY + 0.025, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_sand_path_ground',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.pathTopY * 0.5, 0],
        halfExtents: [1.0, L.pathTopY * 0.5 + 0.015, 1.0],
        layer: 'terrain'
    });
    if (hasWayfarerLantern) {
        addAutoCollider(lanternGroup, { name: 'col_wayfarer_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}