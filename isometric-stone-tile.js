// Asset: isometric_stone_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked isometric stone floor tile with multi-strata skirt, interlocking flagstones & arcane inlay
// Supports 3 stone layouts, adjustable skirt depth, corner hardware trim & localized night rune glow

export const meta = {
    id: 'isometric_stone_tile',
    name: 'Isometric Stone Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'isometric_floor_tile', 'tiling_floor'],
    sceneTags: ['isometric', 'stone', 'tile', 'floor', 'dungeon', 'modular', 'cobble', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dungeon_slate', options: ['dungeon_slate', 'temple_sandstone', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.04 },
        stonePattern: { type: 'select', group: 'structure', default: 'flagstone_grid', options: ['flagstone_grid', 'diamond_inlay', 'cracked_ruin'] },
        hasCornerTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Dungeon Flagstone Tile',
            values: { colorway: 'dungeon_slate', accentColor: '', slabDepth: 0.36, stonePattern: 'flagstone_grid', hasCornerTrim: true, nightMode: false }
        },
        compact_min: {
            label: 'Thin Bare Stone Slab',
            values: { colorway: 'dungeon_slate', accentColor: '', slabDepth: 0.24, stonePattern: 'flagstone_grid', hasCornerTrim: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Temple Inlay Tile',
            values: { colorway: 'temple_sandstone', accentColor: '', slabDepth: 0.48, stonePattern: 'diamond_inlay', hasCornerTrim: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Lit Night Tile',
            values: { colorway: 'dungeon_slate', accentColor: '#00E5FF', slabDepth: 0.36, stonePattern: 'diamond_inlay', hasCornerTrim: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cracked Ruin Tile',
            values: { colorway: 'mossy_basalt', accentColor: '#3FB950', slabDepth: 0.40, stonePattern: 'cracked_ruin', hasCornerTrim: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_mossy_corner_tile', 'isometric_stone_stair_tile', 'isometric_stone_pillar_tile', 'isometric_water_channel_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dungeon_slate', 'temple_sandstone', 'mossy_basalt'], 'dungeon_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.24, 0.48, 0.36);
    const stonePattern = pick(options.stonePattern, ['flagstone_grid', 'diamond_inlay', 'cracked_ruin'], 'flagstone_grid');
    const hasCornerTrim = options.hasCornerTrim !== undefined ? Boolean(options.hasCornerTrim) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, stonePattern, hasCornerTrim, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        dungeon_slate: {
            stone: '#7A828E', stoneAlt: '#68707C', bedrock: '#4B525D', mortar: '#353B45',
            hardware: '#3E4550', brass: '#C99A46', moss: '#4A7C4A', rune: '#00E5FF'
        },
        temple_sandstone: {
            stone: '#C8AF86', stoneAlt: '#B69A70', bedrock: '#826C4E', mortar: '#5D4C37',
            hardware: '#5E4B32', brass: '#D4A24C', moss: '#6C8446', rune: '#FF9E2C'
        },
        mossy_basalt: {
            stone: '#5E6866', stoneAlt: '#4E5857', bedrock: '#384040', mortar: '#2A3030',
            hardware: '#363D42', brass: '#9E8550', moss: '#4E8F4A', rune: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dungeon_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabDepth,
        bedrockH: slabDepth * 0.44,
        skirtH: slabDepth * 0.36,
        mortarH: slabDepth * 0.20,
        flagH: 0.052,
        curbW: 0.125,
        curbH: 0.064,
        innerSpan: 1.71,
        medallionW: 0.56,
        medallionH: 0.056,
        rSeal: 0.21,
        rRivet: 0.017,
        rGem: 0.032,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.slabDepth, 0.02];
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.02, aoYRange: aoRange
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matStoneAlt = makeMat('mat_tile_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.84, metalness: 0.03, aoYRange: aoRange
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.94, metalness: 0.0, aoYRange: aoRange
    });
    const matMoss = makeMat('mat_tile_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'bark'
    });
    const matHardware = makeMat('mat_tile_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_tile_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_tile_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.stoneAlt,
            primaryColor: pal.brass,
            accentColor: runeHex,
            transparentBg: true
        });
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.32,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dungeon_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_alt) matByName.mat_tile_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_hardware) matByName.mat_tile_hardware.color.set(p.hardware);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_rune) {
            matByName.mat_tile_rune.color.set(r);
            setDayEmissive(matByName.mat_tile_rune, r, 0.25);
            setNightEmissive(matByName.mat_tile_rune, r, 1.55);
        }
        if (matByName.mat_tile_seal_decal) {
            setDayEmissive(matByName.mat_tile_seal_decal, r, 0.12);
            setNightEmissive(matByName.mat_tile_seal_decal, r, 1.15);
        }
    });

    // 1. Primary Structural Plinth & Multi-Strata Isometric Skirt (Exact 2.000m x 2.000m locked)
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.slabDepth + L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const skirtBandGeo = makeRoundedBox(L.tileW - 0.016, L.skirtH + 0.012, L.tileD - 0.016, 0.014, {
        segments: 2, smoothness: L.smoothness
    });
    const skirtBand = markNamedPart(makeMesh('tile_skirt_band', skirtBandGeo, matStoneAlt));
    skirtBand.position.set(0, -L.slabDepth + L.bedrockH + L.skirtH * 0.5 - 0.004, 0);
    animGroup.add(skirtBand);
    skirtBandGeo.dispose();

    const mortarGeo = makeRoundedBox(L.tileW - 0.024, L.mortarH + 0.024, L.tileD - 0.024, 0.010, {
        segments: 1, smoothness: 2.6
    });
    const mortarBed = markNamedPart(makeMesh('tile_mortar_bed', mortarGeo, matMortar));
    mortarBed.position.set(0, -L.mortarH * 0.5 - 0.022, 0);
    animGroup.add(mortarBed);
    mortarGeo.dispose();

    // 2. Perimeter Coping Curbs (Inset >= 0.004m from ±1.000m mating planes)
    const curbLenX = L.tileW - 0.010;
    const curbLenZ = L.tileD - L.curbW * 2 - 0.014;
    const curbGeoNS = bakeConvexEdgeHighlight(makeRoundedBox(curbLenX, L.curbH, L.curbW, 0.012, 2, L.smoothness));
    const curbGeoEW = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbLenZ, 0.012, 2, L.smoothness));
    const curbOffset = L.tileW * 0.5 - L.curbW * 0.5 - 0.005;
    const curbY = -L.curbH * 0.5;

    const curbN = markNamedPart(makeMesh('tile_curb_north', curbGeoNS, matStoneAlt));
    curbN.position.set(0, curbY, -curbOffset);
    const curbS = markNamedPart(makeMesh('tile_curb_south', curbGeoNS, matStoneAlt));
    curbS.position.set(0, curbY, curbOffset);
    const curbE = markNamedPart(makeMesh('tile_curb_east', curbGeoEW, matStoneAlt));
    curbE.position.set(curbOffset, curbY, 0);
    const curbW = markNamedPart(makeMesh('tile_curb_west', curbGeoEW, matStoneAlt));
    curbW.position.set(-curbOffset, curbY, 0);
    animGroup.add(curbN, curbS, curbE, curbW);
    curbGeoNS.dispose();
    curbGeoEW.dispose();

    // 3. Four-Sided Skirt Masonry Relief Blocks (Visible on Front 3/4 & Back 3/4, inset inside ±0.996m)
    const skirtMidY = -L.slabDepth + L.bedrockH + L.skirtH * 0.5;
    const sideBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.skirtH * 0.72, 0.026, 0.008, 1, 2.5));
    const sideCoords = [
        { pos: [-0.46, skirtMidY, 0.983], rotY: 0 },
        { pos: [0.42, skirtMidY + 0.006, 0.983], rotY: 0 },
        { pos: [-0.42, skirtMidY + 0.005, -0.983], rotY: 0 },
        { pos: [0.46, skirtMidY - 0.004, -0.983], rotY: 0 },
        { pos: [0.983, skirtMidY + 0.004, -0.44], rotY: Math.PI * 0.5 },
        { pos: [0.983, skirtMidY - 0.005, 0.44], rotY: Math.PI * 0.5 },
        { pos: [-0.983, skirtMidY - 0.004, -0.44], rotY: Math.PI * 0.5 },
        { pos: [-0.983, skirtMidY + 0.005, 0.44], rotY: Math.PI * 0.5 }
    ];
    for (let i = 0; i < sideCoords.length; i++) {
        const blk = makeMesh(`skirt_ashlar_${i + 1}`, sideBlockGeo, i % 2 === 0 ? matStone : matBedrock);
        blk.position.set(sideCoords[i].pos[0], sideCoords[i].pos[1], sideCoords[i].pos[2]);
        blk.rotation.y = sideCoords[i].rotY;
        animGroup.add(blk);
    }
    sideBlockGeo.dispose();

    // 4. Central Recessed Medallion & Arcane Compass Seal Decal
    const medGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.medallionW, L.medallionH, L.medallionW, 0.048, 0.014, 0.008, { upAxis: '+y' }));
    const centerMedallion = markNamedPart(makeMesh('tile_center_medallion', medGeo, matStoneAlt));
    centerMedallion.position.set(0, -L.medallionH * 0.5 + 0.002, 0);
    animGroup.add(centerMedallion);
    medGeo.dispose();

    const sealCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]],
        0.022, 0.006, { axis: 'y', cornerRadius: 0.04, bevelSegments: 2 }
    ));
    const sealCap = markNamedPart(makeMesh('tile_seal_plate', sealCapGeo, matStone));
    sealCap.position.set(0, -0.018, 0);
    animGroup.add(sealCap);
    sealCapGeo.dispose();

    mountSurfaceDecal('tile_seal_decal', sealCap, matSealDecal, [L.rSeal * 1.85, L.rSeal * 1.85], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 5. Top Walkable Flagstone Surface (Driven by stonePattern)
    if (stonePattern === 'flagstone_grid') {
        const gridSlots = [
            { x: -0.57, z: -0.57, w: 0.52, d: 0.52, alt: false },
            { x: 0.00, z: -0.57, w: 0.56, d: 0.50, alt: true },
            { x: 0.57, z: -0.57, w: 0.52, d: 0.52, alt: false },
            { x: -0.57, z: 0.00, w: 0.50, d: 0.56, alt: true },
            { x: 0.57, z: 0.00, w: 0.50, d: 0.56, alt: true },
            { x: -0.57, z: 0.57, w: 0.52, d: 0.52, alt: false },
            { x: 0.00, z: 0.57, w: 0.56, d: 0.50, alt: true },
            { x: 0.57, z: 0.57, w: 0.52, d: 0.52, alt: false }
        ];
        for (let i = 0; i < gridSlots.length; i++) {
            const s = gridSlots[i];
            const hJitter = (rand() - 0.5) * 0.005;
            const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(s.w, L.flagH, s.d, 0.014, 2, L.smoothness));
            const flag = makeMesh(`flagstone_slab_${i + 1}`, flagGeo, s.alt ? matStoneAlt : matStone);
            flag.position.set(s.x, -L.flagH * 0.5 + hJitter, s.z);
            flag.rotation.set((rand() - 0.5) * 0.016, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.016);
            animGroup.add(flag);
            flagGeo.dispose();
        }
    } else if (stonePattern === 'diamond_inlay') {
        const diamondPts = [[0, -0.52], [0.52, 0], [0, 0.52], [-0.52, 0]];
        const diamondFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, L.flagH - 0.004, 0.010, {
            axis: 'y', cornerRadius: 0.025, bevelSegments: 2
        }));
        const diamondFrame = markNamedPart(makeMesh('diamond_inlay_frame', diamondFrameGeo, matBrass));
        diamondFrame.position.set(0, -L.flagH * 0.5 - 0.003, 0);
        animGroup.add(diamondFrame);
        diamondFrameGeo.dispose();

        const cornerTriangles = [
            { x: -0.57, z: -0.57, w: 0.53, d: 0.53 },
            { x: 0.57, z: -0.57, w: 0.53, d: 0.53 },
            { x: -0.57, z: 0.57, w: 0.53, d: 0.53 },
            { x: 0.57, z: 0.57, w: 0.53, d: 0.53 }
        ];
        for (let i = 0; i < cornerTriangles.length; i++) {
            const c = cornerTriangles[i];
            const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(c.w, L.flagH, c.d, 0.014, 2, L.smoothness));
            const slab = makeMesh(`diamond_corner_slab_${i + 1}`, slabGeo, matStone);
            slab.position.set(c.x, -L.flagH * 0.5, c.z);
            animGroup.add(slab);
            slabGeo.dispose();
        }

        const cardinalBars = [
            { x: 0, z: -0.66, w: 0.52, d: 0.34 },
            { x: 0, z: 0.66, w: 0.52, d: 0.34 },
            { x: -0.66, z: 0, w: 0.34, d: 0.52 },
            { x: 0.66, z: 0, w: 0.34, d: 0.52 }
        ];
        for (let i = 0; i < cardinalBars.length; i++) {
            const b = cardinalBars[i];
            const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(b.w, L.flagH, b.d, 0.012, 2, L.smoothness));
            const bar = makeMesh(`diamond_cardinal_slab_${i + 1}`, barGeo, matStoneAlt);
            bar.position.set(b.x, -L.flagH * 0.5 + 0.001, b.z);
            animGroup.add(bar);
            barGeo.dispose();
        }
    } else {
        const ruinSlabs = [
            { x: -0.58, z: -0.56, w: 0.48, d: 0.46, ry: 0.05, tilt: 0.032 },
            { x: 0.02, z: -0.60, w: 0.50, d: 0.42, ry: -0.04, tilt: -0.025 },
            { x: 0.56, z: -0.54, w: 0.46, d: 0.48, ry: 0.06, tilt: 0.028 },
            { x: -0.58, z: 0.02, w: 0.44, d: 0.50, ry: -0.05, tilt: -0.030 },
            { x: 0.58, z: -0.02, w: 0.44, d: 0.48, ry: 0.04, tilt: 0.026 },
            { x: -0.55, z: 0.58, w: 0.50, d: 0.44, ry: -0.06, tilt: 0.035 },
            { x: 0.04, z: 0.58, w: 0.48, d: 0.46, ry: 0.03, tilt: -0.022 },
            { x: 0.56, z: 0.56, w: 0.46, d: 0.46, ry: -0.05, tilt: 0.030 }
        ];
        for (let i = 0; i < ruinSlabs.length; i++) {
            const r = ruinSlabs[i];
            const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(r.w, L.flagH, r.d, 0.012, 1, 2.3));
            const slab = makeMesh(`ruin_slab_${i + 1}`, slabGeo, i % 2 === 0 ? matStone : matStoneAlt);
            slab.position.set(r.x, -L.flagH * 0.5 - 0.004, r.z);
            slab.rotation.set(r.tilt, r.ry, -r.tilt * 0.7);
            animGroup.add(slab);
            slabGeo.dispose();
        }

        const pebbleSpots = [[-0.29, -0.32], [0.33, -0.28], [-0.31, 0.34], [0.28, 0.31], [0.64, -0.28]];
        for (let i = 0; i < pebbleSpots.length; i++) {
            const pebGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 + (i % 2) * 0.010, 0)));
            const peb = makeMesh(`ruin_pebble_${i + 1}`, pebGeo, matBedrock);
            peb.scale.set(1.25, 0.58, 1.05);
            peb.position.set(pebbleSpots[i][0], -0.012, pebbleSpots[i][1]);
            peb.rotation.set(0.15, i * 1.1, 0.1);
            animGroup.add(peb);
            pebGeo.dispose();
        }

        const mossSpots = [[-0.78, -0.78], [0.76, -0.74], [-0.74, 0.76], [0.78, 0.78]];
        for (let i = 0; i < mossSpots.length; i++) {
            const mossGeo = makeSmoothBlob(0.082, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.1, seed: 41 + i * 7 });
            const moss = makeMesh(`ruin_moss_tuft_${i + 1}`, mossGeo, matMoss);
            moss.position.set(mossSpots[i][0], -0.006, mossSpots[i][1]);
            animGroup.add(moss);
            mossGeo.dispose();
        }
    }

    // 6. Optional Corner Hardware Brackets, Rivets & Localized Arcane Inlay Gems (hasCornerTrim)
    if (hasCornerTrim) {
        const bracketArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.026, 0.088, 0.008, 1, 2.6));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

        for (let i = 0; i < corners.length; i++) {
            const [sx, sz] = corners[i];
            const armX = makeMesh(`corner_bracket_x_${i + 1}`, bracketArmGeo, matHardware);
            armX.position.set(sx * 0.865, -0.005, sz * 0.942);
            const armZ = makeMesh(`corner_bracket_z_${i + 1}`, bracketArmGeo, matHardware);
            armZ.rotation.y = Math.PI * 0.5;
            armZ.position.set(sx * 0.942, -0.005, sz * 0.865);
            animGroup.add(armX, armZ);

            const rivet = makeMesh(`corner_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.scale.set(1.0, 0.6, 1.0);
            rivet.position.set(sx * 0.935, 0.007, sz * 0.935);
            animGroup.add(rivet);

            const gem = makeMesh(`corner_rune_gem_${i + 1}`, gemGeo, matRune, false);
            gem.scale.set(1.0, 0.45, 1.0);
            gem.position.set(sx * 0.31, -0.002, sz * 0.31);
            animGroup.add(gem);
        }
        bracketArmGeo.dispose();
        rivetGeo.dispose();
        gemGeo.dispose();
    }

    // 7. Standard Modular 2m Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_tile', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_tile', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider'] });
    addAutoCollider(animGroup, { name: 'col_tile_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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