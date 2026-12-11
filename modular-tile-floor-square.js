// Asset: modular_tile_floor_square | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m top-center modular square floor tile with flush mating mortar slab,
// sculpted flagstone grid, interchangeable compass medallion or recessed drain grate, and brass corner brackets.

export const meta = {
    id: 'modular_tile_floor_square',
    name: 'Modular Tile Floor Square',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['floor', 'tile', 'square', 'modular', 'courtyard', 'stone', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_flagstone', options: ['slate_flagstone', 'sandstone_courtyard', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.32, step: 0.04 },
        tileRows: { type: 'integer', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        centerFeature: { type: 'select', group: 'structure', default: 'compass_inlay', options: ['compass_inlay', 'drain_grate', 'none'] },
        hasCornerBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Courtyard Compass Tile',
            values: { colorway: 'slate_flagstone', accentColor: '', slabThickness: 0.22, tileRows: 4, centerFeature: 'compass_inlay', hasCornerBrackets: true, nightMode: false }
        },
        compact_min: {
            label: 'Thin Bare Flagstone',
            values: { colorway: 'slate_flagstone', accentColor: '', slabThickness: 0.16, tileRows: 3, centerFeature: 'none', hasCornerBrackets: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Royal Courtyard',
            values: { colorway: 'sandstone_courtyard', accentColor: '', slabThickness: 0.32, tileRows: 5, centerFeature: 'compass_inlay', hasCornerBrackets: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Vault',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', slabThickness: 0.24, tileRows: 4, centerFeature: 'compass_inlay', hasCornerBrackets: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Drain Grate Passage',
            values: { colorway: 'slate_flagstone', accentColor: '#FF9E2C', slabThickness: 0.26, tileRows: 3, centerFeature: 'drain_grate', hasCornerBrackets: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_stone_corridor_wall', 'modular_floor_corner_pillar', 'modular_stone_stair_step'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_flagstone', 'sandstone_courtyard', 'obsidian_vault'], 'slate_flagstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.16, 0.32, 0.22);
    const tileRows = clampInt(options.tileRows, 3, 5, 4);
    const centerFeature = pick(options.centerFeature, ['compass_inlay', 'drain_grate', 'none'], 'compass_inlay');
    const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, tileRows, centerFeature, hasCornerBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        slate_flagstone: { stone: '#76808D', stoneAlt: '#636C79', mortar: '#434A55', metal: '#B89552', iron: '#3A424D', glow: '#FF9E2C', motifBg: '#555E6B' },
        sandstone_courtyard: { stone: '#C9AE82', stoneAlt: '#B6996C', mortar: '#7D6749', metal: '#D4A24C', iron: '#4B443B', glow: '#FF9E2C', motifBg: '#9B815A' },
        obsidian_vault: { stone: '#3E4552', stoneAlt: '#313743', mortar: '#20252E', metal: '#8E9EAD', iron: '#2A303A', glow: '#00E5FF', motifBg: '#2A303C' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_flagstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const centerClearCount = tileRows === 3 ? 1 : (tileRows === 4 ? 2 : 3);
    const L = strictLayout({
        tileSpan: 2.0,
        slabH: slabThickness,
        mortarTopY: -0.018,
        borderInset: 0.008,
        borderW: 0.20,
        groutGap: 0.014,
        innerSpan: 1.56,
        paverH: 0.028,
        cornerTopY: hasCornerBrackets ? -0.008 : -0.002,
        tileRows,
        centerClearCount,
        centerBaySpan: (1.56 / tileRows) * centerClearCount - 0.014,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [-L.slabH, 0], weathering: roleProfile.weatheringPreset, microTexture: true, microKind: 'stone'
    });
    const matStoneAlt = makeMat('mat_floor_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.85, metalness: 0.03,
        aoYRange: [-L.slabH, 0], weathering: roleProfile.weatheringPreset, microTexture: true, microKind: 'stone'
    });
    const matMortar = makeMat('mat_floor_mortar', 'secondary_trim', {
        color: pal.mortar, roughness: 0.91, metalness: 0.01,
        aoYRange: [-L.slabH, 0], microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_floor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_floor_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.motifBg,
            primaryColor: pal.metal,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.52, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_flagstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_stone_alt) matByName.mat_floor_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_floor_mortar) matByName.mat_floor_mortar.color.set(p.mortar);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.metal);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_glow) {
            matByName.mat_floor_glow.color.set(g);
            setDayEmissive(matByName.mat_floor_glow, g, 0.25);
            setNightEmissive(matByName.mat_floor_glow, g, 1.5);
        }
    });

    // 1. Primary 2.000m x 2.000m flush mating mortar slab & recessed underside plinth
    const baseSlabH = L.slabH + L.mortarTopY;
    const mortarSlab = markNamedPart(makeMesh(
        'floor_mortar_slab',
        makeRoundedBox(L.tileSpan, baseSlabH, L.tileSpan, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matMortar
    ));
    mortarSlab.position.set(0, L.mortarTopY - baseSlabH * 0.5, 0);
    animGroup.add(mortarSlab);

    const underPlinthH = 0.036;
    const underPlinth = markNamedPart(makeMesh(
        'floor_under_plinth',
        makeRoundedBox(1.82, underPlinthH, 1.82, 0.012, 1, L.smoothness),
        matStoneAlt
    ));
    underPlinth.position.set(0, -L.slabH + underPlinthH * 0.5 + 0.012, 0);
    animGroup.add(underPlinth);

    // 2. Side alignment keystones on all 4 vertical slab faces (strictly inboard of ±1.000m)
    const sideBossGeoX = makeRoundedBox(0.014, Math.min(0.08, baseSlabH * 0.45), 0.34, 0.004, 1, 2.5);
    const sideBossGeoZ = makeRoundedBox(0.34, Math.min(0.08, baseSlabH * 0.45), 0.014, 0.004, 1, 2.5);
    const bossY = L.mortarTopY - baseSlabH * 0.5;
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const bX = makeMesh(`floor_side_key_${tag}`, sideBossGeoX, matStoneAlt);
        bX.position.set(sgn * 0.991, bossY, 0);
        animGroup.add(bX);
    }
    for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
        const bZ = makeMesh(`floor_side_key_${tag}`, sideBossGeoZ, matStoneAlt);
        bZ.position.set(0, bossY, sgn * 0.991);
        animGroup.add(bZ);
    }
    sideBossGeoX.dispose();
    sideBossGeoZ.dispose();

    // 3. Perimeter border curbs & 4 corner plinth stones (strictly inboard at ±0.992m)
    const borderCenter = L.tileSpan * 0.5 - L.borderInset - L.borderW * 0.5;
    const curbH = 0.026;
    const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan, curbH, L.borderW, 0.010, 2, L.smoothness));
    const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, curbH, L.innerSpan, 0.010, 2, L.smoothness));
    const curbY = -curbH * 0.5 - 0.001;

    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const curb = markNamedPart(makeMesh(`floor_border_curb_${tag}`, curbGeoZ, matStoneAlt));
        curb.position.set(0, curbY, sgn * borderCenter);
        animGroup.add(curb);
    }
    for (const [tag, sgn] of [['left', 1], ['right', -1]]) {
        const curb = markNamedPart(makeMesh(`floor_border_curb_${tag}`, curbGeoX, matStoneAlt));
        curb.position.set(sgn * borderCenter, curbY, 0);
        animGroup.add(curb);
    }
    curbGeoZ.dispose();
    curbGeoX.dispose();

    const cornerH = 0.024;
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, cornerH, L.borderW, 0.010, 2, L.smoothness));
    const bracketPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.012, 0.145, 0.006, 1, 2.6));
    const rRivet = 0.013;
    const rivetGeo = new THREE.CylinderGeometry(rRivet * 0.85, rRivet, 0.008, 8);

    const corners = [
        ['fl', 1, 1],
        ['fr', -1, 1],
        ['bl', 1, -1],
        ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        const cx = sx * borderCenter;
        const cz = sz * borderCenter;
        const cBlock = markNamedPart(makeMesh(`floor_corner_stone_${tag}`, cornerGeo, matStone));
        cBlock.position.set(cx, L.cornerTopY - cornerH * 0.5, cz);
        animGroup.add(cBlock);

        if (hasCornerBrackets) {
            const plate = makeMesh(`floor_corner_bracket_${tag}`, bracketPlateGeo, matBrass);
            plate.position.set(cx, L.cornerTopY + 0.002, cz);
            animGroup.add(plate);

            for (const [ri, rxOff, rzOff] of [[1, -0.044, -0.044], [2, 0.044, 0.044]]) {
                const riv = makeMesh(`floor_corner_rivet_${tag}_${ri}`, rivetGeo, matIron);
                riv.position.set(cx + sx * rxOff, L.cornerTopY + 0.008, cz + sz * rzOff);
                animGroup.add(riv);
            }
        }
    }
    cornerGeo.dispose();
    bracketPlateGeo.dispose();
    rivetGeo.dispose();

    // 4. Sculpted interior flagstone paver grid
    const cellStep = L.innerSpan / L.tileRows;
    const paverW = cellStep - L.groutGap;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverW, L.paverH, paverW, 0.011, 2, L.smoothness));
    const clearMin = Math.floor((L.tileRows - L.centerClearCount) * 0.5);
    const clearMax = clearMin + L.centerClearCount - 1;

    let paverIdx = 0;
    for (let r = 0; r < L.tileRows; r++) {
        for (let c = 0; c < L.tileRows; c++) {
            const inCenter = centerFeature !== 'none' && r >= clearMin && r <= clearMax && c >= clearMin && c <= clearMax;
            if (inCenter) continue;
            paverIdx++;
            const px = -L.innerSpan * 0.5 + (c + 0.5) * cellStep;
            const pz = -L.innerSpan * 0.5 + (r + 0.5) * cellStep;
            const yJitter = (rand() - 0.5) * 0.004;
            const tiltX = (rand() - 0.5) * 0.018;
            const tiltZ = (rand() - 0.5) * 0.018;
            const useAlt = ((r + c) % 2 === 1);
            const paver = makeMesh(`floor_paver_${paverIdx}`, paverGeo, useAlt ? matStoneAlt : matStone);
            paver.position.set(px, -L.paverH * 0.5 + yJitter - 0.002, pz);
            paver.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    // 5. Interchangeable center focal structure
    if (centerFeature === 'compass_inlay') {
        const bayW = L.centerBaySpan;
        const rOuter = bayW * 0.48;
        const rDisc = bayW * 0.37;

        const surround = markNamedPart(makeMesh(
            'center_medallion_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(bayW, 0.024, bayW, 0.012, 2, L.smoothness)),
            matStoneAlt
        ));
        surround.position.set(0, -0.014, 0);
        animGroup.add(surround);

        const bezelGeo = makeLatheProfile([
            [0, 0],
            [rOuter, 0],
            [rOuter, 0.014],
            [rDisc + 0.014, 0.020],
            [rDisc, 0.016],
            [0, 0.016]
        ], 24);
        const bezel = markNamedPart(makeMesh('center_compass_bezel', bezelGeo, matBrass));
        bezel.position.set(0, -0.020, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const discGeo = makeLatheProfile([
            [0, 0],
            [rDisc - 0.006, 0],
            [rDisc - 0.006, 0.018],
            [rDisc - 0.014, 0.022],
            [0, 0.022]
        ], 24);
        const disc = markNamedPart(makeMesh('center_compass_disc', discGeo, matStone));
        disc.position.set(0, -0.023, 0);
        animGroup.add(disc);
        discGeo.dispose();

        const decalD = (rDisc - 0.016) * 1.82;
        mountSurfaceDecal('center_compass_crest', disc, matCompassDecal, [decalD, decalD], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const rGem = Math.min(0.036, bayW * 0.055);
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(rGem, 0));
        const studOffset = bayW * 0.38;
        for (const [tag, gx, gz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
            const stud = makeMesh(`center_rune_stud_${tag}`, gemGeo, matGlow, false);
            stud.scale.set(1, 0.42, 1);
            stud.position.set(gx * studOffset, -0.003, gz * studOffset);
            animGroup.add(stud);
        }
        gemGeo.dispose();
    } else if (centerFeature === 'drain_grate') {
        const bayW = L.centerBaySpan;
        const basinH = 0.088;
        const basin = markNamedPart(makeMesh(
            'center_drain_basin',
            makeRecessedPanel(bayW, basinH, bayW, 0.055, 0.064, 0.008, { upAxis: '+y' }),
            matIron
        ));
        basin.position.set(0, -basinH * 0.5 - 0.002, 0);
        animGroup.add(basin);

        const innerOpen = bayW - 0.10;
        const barCount = Math.max(3, Math.min(5, L.tileRows));
        const barGeoX = bakeConvexEdgeHighlight(makeRoundedBox(innerOpen, 0.014, 0.024, 0.004, 1, 2.5));
        const barGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.012, innerOpen, 0.004, 1, 2.5));
        for (let i = 0; i < barCount; i++) {
            const u = -0.36 + (i / (barCount - 1)) * 0.72;
            const bx = makeMesh(`drain_bar_x_${i + 1}`, barGeoX, matIron);
            bx.position.set(0, -0.013, u * innerOpen);
            animGroup.add(bx);

            const bz = makeMesh(`drain_bar_z_${i + 1}`, barGeoZ, matBrass);
            bz.position.set(u * innerOpen, -0.028, 0);
            animGroup.add(bz);
        }
        barGeoX.dispose();
        barGeoZ.dispose();

        const sumpGlow = makeMesh(
            'drain_sump_glow',
            makeRoundedBox(innerOpen * 0.52, 0.008, innerOpen * 0.52, 0.002, 1, 2.4),
            matGlow,
            false
        );
        sumpGlow.position.set(0, -0.058, 0);
        animGroup.add(sumpGlow);
    }

    // 6. Standard 2.000m modular snap sockets & walkable center anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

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