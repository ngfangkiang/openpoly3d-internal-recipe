// Asset: modular_tile_floor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m top-center locked modular floor tile with 3 paver patterns & interchangeable center bay.
export const meta = {
    id: 'modular_tile_floor',
    name: 'Modular Tile Floor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['floor', 'tile', 'modular', 'courtyard', 'stone', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_citadel', options: ['slate_citadel', 'limestone_plaza', 'terracotta_courtyard', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.36, step: 0.04 },
        tilePattern: { type: 'select', group: 'structure', default: 'courtyard_border', options: ['courtyard_border', 'grid_4x4', 'herringbone_inset'] },
        centerFeature: { type: 'select', group: 'structure', default: 'drain_grate', options: ['drain_grate', 'compass_medallion', 'flush_tiles'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Citadel Grate Floor', values: { colorway: 'slate_citadel', accentColor: '', slabThickness: 0.24, tilePattern: 'courtyard_border', centerFeature: 'drain_grate', nightMode: false } },
        compact_min: { label: 'Slim Flush Pavers', values: { colorway: 'limestone_plaza', accentColor: '', slabThickness: 0.16, tilePattern: 'grid_4x4', centerFeature: 'flush_tiles', nightMode: false } },
        grand_max: { label: 'Sanctum Medallion Slab', values: { colorway: 'obsidian_sanctum', accentColor: '#D4A24C', slabThickness: 0.36, tilePattern: 'courtyard_border', centerFeature: 'compass_medallion', nightMode: false } },
        night_or_state: { label: 'Lit Night Sanctum', values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', slabThickness: 0.28, tilePattern: 'herringbone_inset', centerFeature: 'compass_medallion', nightMode: true } },
        alt_silhouette: { label: 'Terracotta Courtyard', values: { colorway: 'terracotta_courtyard', accentColor: '', slabThickness: 0.20, tilePattern: 'herringbone_inset', centerFeature: 'drain_grate', nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_stone_staircase', 'modular_balustrade_rail', 'modular_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_citadel', 'limestone_plaza', 'terracotta_courtyard', 'obsidian_sanctum'], 'slate_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.16, 0.36, 0.24);
    const tilePattern = pick(options.tilePattern, ['courtyard_border', 'grid_4x4', 'herringbone_inset'], 'courtyard_border');
    const centerFeature = pick(options.centerFeature, ['drain_grate', 'compass_medallion', 'flush_tiles'], 'drain_grate');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, tilePattern, centerFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_citadel: { stone: '#6E7785', stoneAlt: '#5D6674', trim: '#4A525E', mortar: '#393F48', metal: '#3B424D', brass: '#D4A24C', glow: '#FF9E2C' },
        limestone_plaza: { stone: '#C6B79B', stoneAlt: '#B6A587', trim: '#92836B', mortar: '#6A5F4D', metal: '#4B525C', brass: '#CFA052', glow: '#FF9E2C' },
        terracotta_courtyard: { stone: '#B86A4B', stoneAlt: '#A45A3E', trim: '#7D4E3B', mortar: '#56433A', metal: '#3D3A38', brass: '#D6A44E', glow: '#FF9E2C' },
        obsidian_sanctum: { stone: '#3F4552', stoneAlt: '#333945', trim: '#282D37', mortar: '#1D2129', metal: '#4E5766', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        paverH: 0.036,
        upperBandH: 0.056,
        lowerPlinthH: slabThickness - 0.036 - 0.056 + 0.012,
        cellSize: 0.5,
        paverW: 0.484,
        baySize: 0.92,
        rMedallion: 0.43,
        rBezel: 0.39,
        rDisc: 0.355,
        rBolt: 0.014,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matStoneAlt = makeMat('mat_floor_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.84, metalness: 0.03, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matTrim = makeMat('mat_floor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matMortar = makeMat('mat_floor_mortar', 'secondary_trim', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0, aoYRange: [-L.slabH, 0]
    });
    const matMetal = makeMat('mat_floor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_floor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_floor_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, {
        size: 512, roughness: 0.34, metalness: 0.42, clipCircle: true,
        dayEmissive: pal.brass, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_stone_alt) matByName.mat_floor_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_floor_trim) matByName.mat_floor_trim.color.set(p.trim);
        if (matByName.mat_floor_mortar) matByName.mat_floor_mortar.color.set(p.mortar);
        if (matByName.mat_floor_metal) matByName.mat_floor_metal.color.set(p.metal);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.brass);
        if (matByName.mat_floor_glow) {
            matByName.mat_floor_glow.color.set(g);
            setDayEmissive(matByName.mat_floor_glow, g, 0.16);
            setNightEmissive(matByName.mat_floor_glow, g, 1.45);
        }
        if (matByName.mat_floor_compass_decal) {
            setDayEmissive(matByName.mat_floor_compass_decal, p.brass, 0.05);
            setNightEmissive(matByName.mat_floor_compass_decal, g, 0.32);
        }
    });

    const upperSlab = markNamedPart(makeMesh(
        'floor_upper_slab',
        makeRoundedBox(L.tileW, L.upperBandH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    upperSlab.position.set(0, -L.paverH - L.upperBandH * 0.5, 0);
    animGroup.add(upperSlab);

    const lowerPlinth = markNamedPart(makeMesh(
        'floor_lower_plinth',
        makeRoundedBox(L.tileW - 0.06, L.lowerPlinthH, L.tileD - 0.06, 0.012, { segments: 1, smoothness: L.smoothness }),
        matMortar
    ));
    lowerPlinth.position.set(0, -L.slabH + L.lowerPlinthH * 0.5, 0);
    animGroup.add(lowerPlinth);

    const mortarBed = markNamedPart(makeMesh(
        'floor_mortar_bed',
        makeRoundedBox(L.tileW - 0.016, L.paverH, L.tileD - 0.016, 0.006, { segments: 1, smoothness: 2.5 }),
        matMortar
    ));
    mortarBed.position.set(0, -0.009 - L.paverH * 0.5, 0);
    animGroup.add(mortarBed);

    const keywayGeoX = makeRoundedBox(0.024, Math.min(0.052, L.lowerPlinthH * 0.62), 0.36, 0.006, 1, 2.5);
    const keywayGeoZ = makeRoundedBox(0.36, Math.min(0.052, L.lowerPlinthH * 0.62), 0.024, 0.006, 1, 2.5);
    const keyY = -L.slabH + L.lowerPlinthH * 0.45;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const kx = makeMesh(`slab_keyway_x_${idx + 1}`, keywayGeoX, matTrim);
        kx.position.set(sgn * 0.976, keyY, 0);
        const kz = makeMesh(`slab_keyway_z_${idx + 1}`, keywayGeoZ, matTrim);
        kz.position.set(0, keyY, sgn * 0.976);
        animGroup.add(kx, kz);
    }
    keywayGeoX.dispose();
    keywayGeoZ.dispose();

    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paverW, L.paverH, L.paverW, 0.008, 1, L.smoothness));
    let paverIdx = 0;
    for (let ix = 0; ix < 4; ix++) {
        for (let iz = 0; iz < 4; iz++) {
            const isInner = (ix === 1 || ix === 2) && (iz === 1 || iz === 2);
            if (isInner && (centerFeature !== 'flush_tiles' || tilePattern === 'herringbone_inset')) continue;
            paverIdx++;
            const cx = -0.75 + ix * L.cellSize;
            const cz = -0.75 + iz * L.cellSize;
            const useAlt = (ix + iz) % 2 === 1;
            const matChoice = (tilePattern === 'courtyard_border' && !isInner) ? matTrim : (useAlt ? matStoneAlt : matStone);
            const tile = makeMesh(`floor_paver_${paverIdx}`, paverGeo, matChoice);
            const yJitter = isInner ? (rand() - 0.5) * 0.003 : 0;
            tile.position.set(cx, -L.paverH * 0.5 + yJitter, cz);
            if (isInner) {
                tile.rotation.set((rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.012);
            }
            animGroup.add(tile);
        }
    }
    paverGeo.dispose();

    if (tilePattern === 'courtyard_border') {
        const curbLen = 0.96;
        const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, 0.022, 0.036, 0.006, 1, 2.5));
        const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.022, curbLen, 0.006, 1, 2.5));
        for (const [i, sgn] of [-1, 1].entries()) {
            const cxMesh = makeMesh(`courtyard_curb_z_${i + 1}`, curbGeoX, matStoneAlt);
            cxMesh.position.set(0, -0.009, sgn * 0.49);
            const czMesh = makeMesh(`courtyard_curb_x_${i + 1}`, curbGeoZ, matStoneAlt);
            czMesh.position.set(sgn * 0.49, -0.009, 0);
            animGroup.add(cxMesh, czMesh);
        }
        curbGeoX.dispose();
        curbGeoZ.dispose();
    }

    if (tilePattern === 'herringbone_inset' && centerFeature === 'flush_tiles') {
        const brickLong = 0.458;
        const brickShort = 0.222;
        const brickGeoH = bakeConvexEdgeHighlight(makeRoundedBox(brickLong, L.paverH, brickShort, 0.007, 1, L.smoothness));
        const brickGeoV = bakeConvexEdgeHighlight(makeRoundedBox(brickShort, L.paverH, brickLong, 0.007, 1, L.smoothness));
        const specs = [
            [-0.24, -0.36, true, 0], [-0.24, -0.12, true, 1],
            [0.24, 0.12, true, 0], [0.24, 0.36, true, 1],
            [0.12, -0.24, false, 1], [0.36, -0.24, false, 0],
            [-0.36, 0.24, false, 1], [-0.12, 0.24, false, 0]
        ];
        for (let i = 0; i < specs.length; i++) {
            const [bx, bz, isHoriz, altFlag] = specs[i];
            const b = makeMesh(`floor_parquet_${i + 1}`, isHoriz ? brickGeoH : brickGeoV, altFlag ? matStoneAlt : matStone);
            b.position.set(bx, -L.paverH * 0.5 + (rand() - 0.5) * 0.0025, bz);
            animGroup.add(b);
        }
        brickGeoH.dispose();
        brickGeoV.dispose();
    } else if (tilePattern === 'herringbone_inset' && centerFeature !== 'flush_tiles') {
        const insetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08, -0.08], [0.08, -0.08], [-0.08, 0.08]], 0.022, 0.005, { axis: 'y', cornerRadius: 0.006 }
        ));
        const corners = [
            [-0.45, -0.45, 0], [0.45, -0.45, -Math.PI * 0.5],
            [0.45, 0.45, Math.PI], [-0.45, 0.45, Math.PI * 0.5]
        ];
        for (let i = 0; i < corners.length; i++) {
            const c = makeMesh(`herringbone_miter_${i + 1}`, insetGeo, matBrass);
            c.position.set(corners[i][0], -0.010, corners[i][1]);
            c.rotation.y = corners[i][2];
            animGroup.add(c);
        }
        insetGeo.dispose();
    }

    if (centerFeature === 'drain_grate') {
        const grateFrame = markNamedPart(makeMesh(
            'center_grate_frame',
            makeRecessedPanel(L.baySize, 0.044, L.baySize, 0.075, 0.028, 0.008, { upAxis: '+y' }),
            matMetal
        ));
        grateFrame.position.set(0, -0.022, 0);
        animGroup.add(grateFrame);

        const sumpPlate = makeMesh('center_grate_sump', makeRoundedBox(0.75, 0.008, 0.75, 0.002, 1, 2.4), matMortar);
        sumpPlate.position.set(0, -0.027, 0);
        animGroup.add(sumpPlate);

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.016, 0.78, 0.005, 1, 2.6));
        for (let i = 0; i < 5; i++) {
            const bx = -0.26 + i * 0.13;
            const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matMetal);
            bar.position.set(bx, -0.009, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(0.78, 0.012, 0.024, 0.004, 1, 2.5);
        for (const [i, cz] of [-0.20, 0.20].entries()) {
            const cb = makeMesh(`grate_crossbar_${i + 1}`, crossGeo, matMetal);
            cb.position.set(0, -0.016, cz);
            animGroup.add(cb);
        }
        crossGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.1, 0.012, 6);
        for (let i = 0; i < 4; i++) {
            const sx = i % 2 === 0 ? -1 : 1;
            const sz = i < 2 ? -1 : 1;
            const bolt = makeMesh(`grate_bolt_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.415, 0.001, sz * 0.415);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    } else if (centerFeature === 'compass_medallion') {
        const plinthGeo = makeLatheProfile([
            [0, -0.036], [L.rMedallion + 0.02, -0.036], [L.rMedallion + 0.01, -0.006],
            [L.rMedallion - 0.01, -0.002], [0, -0.002]
        ], 16);
        const plinth = markNamedPart(makeMesh('center_medallion_plinth', plinthGeo, matTrim));
        animGroup.add(plinth);
        plinthGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.016, 8, 24);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = markNamedPart(makeMesh('center_medallion_bezel', bezelGeo, matBrass));
        bezel.position.set(0, -0.002, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const discGeo = makeLatheProfile([
            [0, -0.030], [L.rDisc + 0.01, -0.030], [L.rDisc, -0.003], [0, -0.003]
        ], 24);
        const disc = markNamedPart(makeMesh('center_medallion_disc', discGeo, matStoneAlt));
        animGroup.add(disc);
        discGeo.dispose();

        mountSurfaceDecal('center_compass_decal', disc, matCompassDecal, [L.rDisc * 1.78, L.rDisc * 1.78], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const ptrGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.055], [0.028, -0.028], [-0.028, -0.028]], 0.014, 0.004, { axis: 'y', cornerRadius: 0.004 }
        ));
        const dirs = [[0, -1, 0], [1, 0, -Math.PI * 0.5], [0, 1, Math.PI], [-1, 0, Math.PI * 0.5]];
        for (let i = 0; i < dirs.length; i++) {
            const ptr = makeMesh(`medallion_pointer_${i + 1}`, ptrGeo, matBrass);
            ptr.position.set(dirs[i][0] * 0.425, -0.001, dirs[i][1] * 0.425);
            ptr.rotation.y = dirs[i][2];
            animGroup.add(ptr);
        }
        ptrGeo.dispose();
    } else {
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.014, 0.14, 0.005, 1, 2.6));
        const boss = markNamedPart(makeMesh('center_flush_boss', bossGeo, matBrass));
        boss.position.set(0, -0.005, 0);
        animGroup.add(boss);
        bossGeo.dispose();
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.016, 0.115, 0.006, 1, 2.6));
    const glowGeo = makeRoundedBox(0.044, 0.010, 0.044, 0.003, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? -1 : 1;
        const sz = i < 2 ? -1 : 1;
        const br = makeMesh(`corner_bracket_${i + 1}`, bracketGeo, matMetal);
        br.position.set(sx * 0.87, -0.005, sz * 0.87);
        const gl = makeMesh(`corner_marker_${i + 1}`, glowGeo, matGlow, false);
        gl.position.set(sx * 0.87, -0.0005, sz * 0.87);
        animGroup.add(br, gl);
    }
    bracketGeo.dispose();
    glowGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}