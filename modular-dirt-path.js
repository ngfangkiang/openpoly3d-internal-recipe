// Asset: modular_dirt_path | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Stylized Vinyl-Chibi Modular Dirt Path Tile (Static Diorama)
// Features: Flush ±1.0m seams, cart-rut relief, stepping stones, log/stone borders, trail lantern

export const meta = {
    id: 'modular_dirt_path',
    name: 'Modular Dirt Path',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'night_lantern'],
    sceneTags: ['dirt', 'path', 'trail', 'road', 'modular', 'terrain', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_earth', options: ['meadow_earth', 'autumn_woodland', 'desert_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.30, step: 0.10 },
        stoneCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        edgeBorderStyle: { type: 'select', group: 'structure', default: 'log_edging', options: ['log_edging', 'border_stones', 'none'] },
        hasTrailLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Log Trail', values: { colorway: 'meadow_earth', accentColor: '', pathWidth: 1.10, stoneCount: 4, edgeBorderStyle: 'log_edging', hasTrailLantern: true, nightMode: false } },
        compact_min: { label: 'Narrow Open Footpath', values: { colorway: 'meadow_earth', accentColor: '', pathWidth: 0.90, stoneCount: 3, edgeBorderStyle: 'none', hasTrailLantern: false, nightMode: false } },
        grand_max: { label: 'Wide Stone-Curbed Trail', values: { colorway: 'autumn_woodland', accentColor: '', pathWidth: 1.30, stoneCount: 6, edgeBorderStyle: 'border_stones', hasTrailLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Dusk Path', values: { colorway: 'meadow_earth', accentColor: '#FF9E2C', pathWidth: 1.10, stoneCount: 5, edgeBorderStyle: 'log_edging', hasTrailLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Arid Ochre Canyon Path', values: { colorway: 'desert_ochre', accentColor: '#00E5FF', pathWidth: 1.20, stoneCount: 4, edgeBorderStyle: 'border_stones', hasTrailLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_dirt_path_corner', 'modular_dirt_path_fork', 'modular_wooden_footbridge', 'modular_grass_clearing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_earth', 'autumn_woodland', 'desert_ochre'], 'meadow_earth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.90, 1.30, 1.10);
    const stoneCount = clampInt(options.stoneCount, 3, 6, 4);
    const edgeBorderStyle = pick(options.edgeBorderStyle, ['log_edging', 'border_stones', 'none'], 'log_edging');
    const hasTrailLantern = options.hasTrailLantern !== undefined ? Boolean(options.hasTrailLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, stoneCount, edgeBorderStyle, hasTrailLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_earth: {
            subsoil: '#6A4A32', dirt: '#A67A52', crown: '#B88D64', grass: '#56A846',
            tuft: '#6BC056', stone: '#8B929E', wood: '#7D522D', flower: '#FF8A80', glow: '#FF9E2C'
        },
        autumn_woodland: {
            subsoil: '#5E3E29', dirt: '#986944', crown: '#AB7B54', grass: '#8C7A32',
            tuft: '#C47B2B', stone: '#7C7A76', wood: '#664022', flower: '#E05A47', glow: '#FFAE38'
        },
        desert_ochre: {
            subsoil: '#8A5A36', dirt: '#CFA06A', crown: '#E0B782', grass: '#8E9B56',
            tuft: '#A5AE64', stone: '#B89B7A', wood: '#8C6239', flower: '#E86A58', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_earth;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flowerHex = resolveHex(accentColor, pal.flower);

    const snap = 2.0;
    const baseH = 0.16;
    const pathBedH = 0.045;
    const vergeH = 0.105;
    const shoulderW = (snap - pathWidth) * 0.5;
    const L = strictLayout({
        snap,
        halfSnap: snap * 0.5,
        baseH,
        pathW: pathWidth,
        pathHalfW: pathWidth * 0.5,
        pathBedH,
        pathTopY: baseH + pathBedH,
        vergeH,
        vergeTopY: baseH + vergeH,
        shoulderW,
        crownW: pathWidth * 0.34,
        crownH: 0.026,
        stoneCount,
        hasTrailLantern,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSubsoil = makeMat('mat_dirt_subsoil', 'stone_mineral', { color: pal.subsoil, roughness: 0.92, metalness: 0.01, microKind: 'stone' });
    const matDirt = makeMat('mat_dirt_surface', 'stone_mineral', { color: pal.dirt, roughness: 0.90, metalness: 0.01, microKind: 'stone' });
    const matCrown = makeMat('mat_dirt_crown', 'stone_mineral', { color: pal.crown, roughness: 0.88, metalness: 0.01, microKind: 'stone' });
    const matGrass = makeMat('mat_verge_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matTuft = makeMat('mat_verge_tuft', 'primary_surface', { color: pal.tuft, roughness: 0.78, metalness: 0.02 });
    const matStone = makeMat('mat_path_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_trail_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_trail_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFlower = makeMat('mat_flower_accent', 'cloth_accent', { color: flowerHex, roughness: 0.42, metalness: 0.04 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_earth;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flower);
        if (matByName.mat_dirt_subsoil) matByName.mat_dirt_subsoil.color.set(p.subsoil);
        if (matByName.mat_dirt_surface) matByName.mat_dirt_surface.color.set(p.dirt);
        if (matByName.mat_dirt_crown) matByName.mat_dirt_crown.color.set(p.crown);
        if (matByName.mat_verge_grass) matByName.mat_verge_grass.color.set(p.grass);
        if (matByName.mat_verge_tuft) matByName.mat_verge_tuft.color.set(p.tuft);
        if (matByName.mat_path_stone) matByName.mat_path_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_flower_accent) matByName.mat_flower_accent.color.set(f);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Grid-Locked Subsoil, Dirt Bed, Crown & Grass Verges
    const subsoil = markNamedPart(makeMesh(
        'dirt_path_subsoil',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matSubsoil
    ));
    subsoil.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subsoil);

    const pathBed = markNamedPart(makeMesh(
        'dirt_path_bed',
        makeRoundedBox(L.pathW, L.pathBedH, L.snap, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matDirt
    ));
    pathBed.position.set(0, L.baseH + L.pathBedH * 0.5, 0);
    animGroup.add(pathBed);

    const crownStrip = markNamedPart(makeMesh(
        'dirt_path_crown',
        makeRoundedBox(L.crownW, L.crownH, L.snap, 0.010, { segments: 1, smoothness: 2.35, flatAxes: ['z'] }),
        matCrown
    ));
    crownStrip.position.set(0, L.pathTopY + L.crownH * 0.5, 0);
    animGroup.add(crownStrip);

    const vergeL = markNamedPart(makeMesh(
        'verge_turf_l',
        makeRoundedBox(L.shoulderW, L.vergeH, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matGrass
    ));
    vergeL.position.set(L.pathHalfW + L.shoulderW * 0.5, L.baseH + L.vergeH * 0.5, 0);
    animGroup.add(vergeL);

    const vergeR = markNamedPart(makeMesh(
        'verge_turf_r',
        makeRoundedBox(L.shoulderW, L.vergeH, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matGrass
    ));
    vergeR.position.set(-(L.pathHalfW + L.shoulderW * 0.5), L.baseH + L.vergeH * 0.5, 0);
    animGroup.add(vergeR);

    // 2. Sculpted Stepping Stones Along the Dirt Trail (Embedded >= 0.014m, strictly within ±0.88m)
    const rStoneBase = 0.145;
    for (let i = 0; i < L.stoneCount; i++) {
        const t = L.stoneCount === 1 ? 0.5 : i / (L.stoneCount - 1);
        const sz = -0.74 + t * 1.48;
        const sx = Math.sin(t * Math.PI * 1.65 + 0.4) * (L.pathHalfW * 0.34);
        const scX = 0.92 + rand() * 0.32;
        const scZ = 0.85 + rand() * 0.30;
        const stoneGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rStoneBase, {
            wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.2,
            scaleX: scX, scaleY: 0.30, scaleZ: scZ, seed: 101 + i * 17
        }));
        const stone = makeMesh(`stepping_stone_${i + 1}`, stoneGeo, matStone);
        stone.position.set(sx, L.pathTopY + 0.016, sz);
        stone.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.85, (rand() - 0.5) * 0.05);
        animGroup.add(stone);
    }

    // 3. Configurable Path Edge Borders (Log Edging / Border Stones / Natural Pebbles)
    if (edgeBorderStyle === 'log_edging') {
        const logLen = 0.80;
        const rLog = 0.052;
        const logGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -logLen * 0.5],
            [rLog * 0.86, -logLen * 0.5],
            [rLog, -logLen * 0.44],
            [rLog * 0.96, 0],
            [rLog, logLen * 0.44],
            [rLog * 0.86, logLen * 0.5],
            [0, logLen * 0.5]
        ], 10));
        const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.135, 0.036, 0.008, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.pathHalfW + 0.012);
            for (const [li, lz] of [[1, -0.45], [2, 0.45]]) {
                const logMesh = markNamedPart(makeMesh(`edge_log_${tag}_${li}`, logGeo, matWood));
                logMesh.position.set(lx, L.pathTopY + rLog * 0.72, lz);
                logMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.04, 0);
                animGroup.add(logMesh);
            }
            for (const [pi, pz] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
                const peg = makeMesh(`edge_peg_${tag}_${pi}`, pegGeo, matWood);
                peg.position.set(lx - sgn * 0.056, L.pathTopY + 0.052, pz);
                peg.rotation.z = sgn * 0.06;
                animGroup.add(peg);
            }
        }
        logGeo.dispose();
        pegGeo.dispose();
    } else if (edgeBorderStyle === 'border_stones') {
        const rCurb = 0.072;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let bi = 0; bi < 6; bi++) {
                const bz = -0.76 + bi * 0.304;
                const bx = sgn * (L.pathHalfW + 0.014 + (rand() - 0.5) * 0.018);
                const cGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rCurb, {
                    wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.3,
                    scaleX: 0.85, scaleY: 0.74, scaleZ: 1.32, seed: 210 + bi * 13 + (sgn > 0 ? 5 : 0)
                }));
                const curbStone = makeMesh(`border_stone_${tag}_${bi + 1}`, cGeo, matStone);
                curbStone.position.set(bx, L.pathTopY + 0.036, bz);
                curbStone.rotation.y = (rand() - 0.5) * 0.25;
                animGroup.add(curbStone);
            }
        }
    }

    // 4. Left-Verge Carved Mile-Marker Stone with Unobstructed 512px Decal (Always Present)
    const mileX = Math.min(0.84, L.pathHalfW + L.shoulderW * 0.52);
    const mileZ = -0.34;
    const mileStone = markNamedPart(makeMesh(
        'trail_mile_marker',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.14, 0.036, 2, 2.35, 0.88)),
        matStone
    ));
    mileStone.position.set(mileX, L.vergeTopY + 0.145, mileZ);
    animGroup.add(mileStone);

    const mileDecalMat = makeCanvasDecal('mat_mile_marker_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4A505A';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.roundRect(42, 42, w - 84, h - 84, 48);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3E4652';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 108);
        ctx2d.lineTo(w * 0.72, 224);
        ctx2d.lineTo(w * 0.58, 224);
        ctx2d.lineTo(w * 0.58, 326);
        ctx2d.lineTo(w * 0.42, 326);
        ctx2d.lineTo(w * 0.42, 224);
        ctx2d.lineTo(w * 0.28, 224);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('2M', w * 0.5, 404, w - 120);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('mile_marker_glyph', mileStone, mileDecalMat, [0.14, 0.19], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 5. Right-Verge Hero Asymmetric Trail Lantern Post (Clamped strictly inside |x| <= 0.88, |z| <= 0.82)
    let lanternGroup = null;
    if (L.hasTrailLantern) {
        lanternGroup = makeGroup('trail_lantern_assembly');
        const postX = -Math.min(0.82, L.pathHalfW + L.shoulderW * 0.50);
        const postZ = 0.28;
        const postH = 0.92;

        const postBase = makeMesh(
            'trail_post_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.12, 0.18, 0.026, 2, 2.4, 0.90)),
            matStone
        );
        postBase.position.set(postX, L.vergeTopY + 0.042, postZ);
        lanternGroup.add(postBase);

        const postShaft = markNamedPart(makeMesh(
            'trail_post_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(0.105, postH, 0.105, 0.020, 2, 2.5, 0.92)),
            matWood
        ));
        postShaft.position.set(postX, L.vergeTopY + 0.06 + postH * 0.5, postZ);
        lanternGroup.add(postShaft);

        const postCap = makeMesh(
            'trail_post_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.055, 0.145, 0.014, 1, 2.5)),
            matIron
        );
        postCap.position.set(postX, L.vergeTopY + 0.06 + postH + 0.022, postZ);
        lanternGroup.add(postCap);

        const armY = L.vergeTopY + 0.06 + postH - 0.10;
        const armTipX = postX + 0.30;
        makeStrutBetween(
            'trail_bracket_arm',
            [postX + 0.02, armY, postZ],
            [armTipX, armY, postZ],
            0.018, matIron, { parent: lanternGroup, embed: 0.02 }
        );
        makeStrutBetween(
            'trail_bracket_brace',
            [postX + 0.03, armY - 0.16, postZ],
            [postX + 0.18, armY - 0.01, postZ],
            0.013, matIron, { parent: lanternGroup, embed: 0.02 }
        );

        const hookY = armY - 0.09;
        makeStrutBetween(
            'trail_lantern_chain',
            [armTipX - 0.03, armY, postZ],
            [armTipX - 0.03, hookY, postZ],
            0.009, matIron, { parent: lanternGroup, embed: 0.015 }
        );

        const lx = armTipX - 0.03;
        const lanternMidY = hookY - 0.125;
        const lanternRoof = markNamedPart(makeMesh(
            'trail_lantern_roof',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.095, 0], [0.072, 0.048], [0.028, 0.082], [0, 0.092]
            ], 8)),
            matIron
        ));
        lanternRoof.position.set(lx, lanternMidY + 0.062, postZ);
        lanternGroup.add(lanternRoof);

        const lanternFinial = makeMesh(
            'trail_lantern_finial',
            makeSmoothBlob(0.022, { wSeg: 8, hSeg: 6, amp: 0.02 }),
            matBrass
        );
        lanternFinial.position.set(lx, lanternMidY + 0.152, postZ);
        lanternGroup.add(lanternFinial);

        const lanternBase = makeMesh(
            'trail_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.036, 0.135, 0.010, 1, 2.5)),
            matIron
        );
        lanternBase.position.set(lx, lanternMidY - 0.076, postZ);
        lanternGroup.add(lanternBase);

        const lanternGlass = makeMesh(
            'trail_lantern_glass',
            makeRoundedBox(0.112, 0.132, 0.112, 0.016, 1, 2.4),
            matGlass, false
        );
        lanternGlass.position.set(lx, lanternMidY, postZ);
        lanternGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'trail_lantern_core',
            makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 }),
            matGlow, false
        ));
        lanternCore.position.set(lx, lanternMidY - 0.006, postZ);
        lanternGroup.add(lanternCore);

        const barGeo = makeRoundedBox(0.014, 0.136, 0.014, 0.003, 1, 2.5);
        for (const [bx, bz] of [[-0.056, -0.056], [0.056, -0.056], [-0.056, 0.056], [0.056, 0.056]]) {
            const bar = makeMesh(`lantern_cage_bar_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, barGeo, matIron);
            bar.position.set(lx + bx, lanternMidY, postZ + bz);
            lanternGroup.add(bar);
        }
        barGeo.dispose();

        const signBoard = markNamedPart(makeMesh(
            'trail_direction_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.11, 0.032, 0.008, 1, 2.5)),
            matWood
        ));
        signBoard.position.set(postX + 0.05, L.vergeTopY + 0.62, postZ + 0.062);
        lanternGroup.add(signBoard);

        const brassStudGeo = makeSmoothBlob(0.011, { wSeg: 6, hSeg: 5, amp: 0.02 });
        for (const [si, sx] of [[1, -0.08], [2, 0.08]]) {
            const stud = makeMesh(`sign_brass_stud_${si}`, brassStudGeo, matBrass);
            stud.position.set(postX + 0.05 + sx, L.vergeTopY + 0.62, postZ + 0.078);
            lanternGroup.add(stud);
        }
        brassStudGeo.dispose();

        animGroup.add(lanternGroup);
    }

    // 6. Tertiary Vinyl Grass Tufts, Wildflower Buds & Rut-Edge Pebbles (All 4 Views)
    const tuftSpecs = [
        [Math.min(0.84, L.pathHalfW + L.shoulderW * 0.46), 0.42, 0.11],
        [Math.min(0.82, L.pathHalfW + L.shoulderW * 0.56), 0.58, 0.085],
        [Math.min(0.84, L.pathHalfW + L.shoulderW * 0.48), -0.68, 0.105],
        [-Math.min(0.84, L.pathHalfW + L.shoulderW * 0.48), -0.56, 0.115],
        [-Math.min(0.82, L.pathHalfW + L.shoulderW * 0.56), -0.36, 0.09],
        [-Math.min(0.84, L.pathHalfW + L.shoulderW * 0.46), 0.72, 0.10]
    ];
    for (let ti = 0; ti < tuftSpecs.length; ti++) {
        const [tx, tz, rTuft] = tuftSpecs[ti];
        const tGeo = makeSmoothBlob(rTuft, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6,
            scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 300 + ti * 19
        });
        const tuft = makeMesh(`verge_grass_tuft_${ti + 1}`, tGeo, matTuft);
        tuft.position.set(tx, L.vergeTopY + rTuft * 0.42, tz);
        tuft.rotation.y = rand() * Math.PI;
        animGroup.add(tuft);
    }

    const flowerBudGeo = makeSmoothBlob(0.032, { wSeg: 7, hSeg: 5, amp: 0.08, scaleY: 0.75 });
    const flowerPositions = [
        [Math.min(0.80, L.pathHalfW + L.shoulderW * 0.42), 0.46],
        [Math.min(0.84, L.pathHalfW + L.shoulderW * 0.58), 0.36],
        [-Math.min(0.80, L.pathHalfW + L.shoulderW * 0.44), -0.52],
        [-Math.min(0.84, L.pathHalfW + L.shoulderW * 0.56), 0.68]
    ];
    for (let fi = 0; fi < flowerPositions.length; fi++) {
        const [fx, fz] = flowerPositions[fi];
        const bud = makeMesh(`verge_flower_bud_${fi + 1}`, flowerBudGeo, matFlower);
        bud.position.set(fx, L.vergeTopY + 0.088, fz);
        animGroup.add(bud);
    }
    flowerBudGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.036, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95 });
    const pebbleCoords = [
        [-L.pathHalfW * 0.62, -0.62],
        [L.pathHalfW * 0.58, -0.18],
        [-L.pathHalfW * 0.54, 0.14],
        [L.pathHalfW * 0.64, 0.60],
        [-L.pathHalfW * 0.60, 0.78]
    ];
    for (let pi = 0; pi < pebbleCoords.length; pi++) {
        const [px, pz] = pebbleCoords[pi];
        const pebble = makeMesh(`path_pebble_${pi + 1}`, pebbleGeo, matStone);
        pebble.position.set(px, L.pathTopY + 0.008, pz);
        pebble.rotation.y = rand() * Math.PI;
        animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    // 7. Standard Modular Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, L.halfSnap], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.halfSnap, L.vergeTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.halfSnap, L.vergeTopY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY + L.crownH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([subsoil, pathBed, vergeL, vergeR], { name: 'col_dirt_path_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_trail_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}