// Asset: isometric_stone_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m top-center isometric stone tile with dual-strata bedrock skirt, chiseled flagstones, bronze corner hardware, and arcane medallion/bollard variants.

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
    affordances: ['modular_2m_snap', 'isometric_floor_tile', 'walkable_surface'],
    sceneTags: ['isometric', 'stone', 'tile', 'dungeon', 'modular', 'floor', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dungeon_slate', options: ['dungeon_slate', 'sunlit_sandstone', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.56, step: 0.08 },
        stonePattern: { type: 'select', group: 'structure', default: 'courtyard_grid', options: ['courtyard_grid', 'herringbone_ashlar', 'arcane_medallion'] },
        hasCornerBollards: { type: 'boolean', group: 'structure', default: false },
        hasMossAndTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Slate Courtyard Tile',
            values: { colorway: 'dungeon_slate', accentColor: '', tileDepth: 0.36, stonePattern: 'courtyard_grid', hasCornerBollards: false, hasMossAndTrim: true, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Slab',
            values: { colorway: 'dungeon_slate', accentColor: '', tileDepth: 0.24, stonePattern: 'courtyard_grid', hasCornerBollards: false, hasMossAndTrim: false, nightMode: false }
        },
        grand_max: {
            label: 'Sandstone Sanctum Plinth',
            values: { colorway: 'sunlit_sandstone', accentColor: '', tileDepth: 0.56, stonePattern: 'arcane_medallion', hasCornerBollards: true, hasMossAndTrim: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Tile',
            values: { colorway: 'dungeon_slate', accentColor: '#00E5FF', tileDepth: 0.40, stonePattern: 'arcane_medallion', hasCornerBollards: false, hasMossAndTrim: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ashlar Bastion',
            values: { colorway: 'mossy_citadel', accentColor: '#3FB950', tileDepth: 0.48, stonePattern: 'herringbone_ashlar', hasCornerBollards: true, hasMossAndTrim: true, nightMode: false }
        }
    },
    relatedAssets: ['isometric_stone_stair_tile', 'isometric_water_channel_tile', 'dungeon_arch_wall_2m', 'dungeon_brazier_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dungeon_slate', 'sunlit_sandstone', 'mossy_citadel'], 'dungeon_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileDepth = clamp(options.tileDepth, 0.24, 0.56, 0.36);
    const stonePattern = pick(options.stonePattern, ['courtyard_grid', 'herringbone_ashlar', 'arcane_medallion'], 'courtyard_grid');
    const hasCornerBollards = Boolean(options.hasCornerBollards);
    const hasMossAndTrim = options.hasMossAndTrim !== undefined ? Boolean(options.hasMossAndTrim) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileDepth, stonePattern, hasCornerBollards, hasMossAndTrim, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        dungeon_slate: {
            bedrock: '#414854',
            stone: '#7A828E',
            stoneAlt: '#68717E',
            trim: '#525964',
            moss: '#468C48',
            bronze: '#C29248',
            rune: '#00E5FF'
        },
        sunlit_sandstone: {
            bedrock: '#6E5A44',
            stone: '#C9AE84',
            stoneAlt: '#B4966B',
            trim: '#917652',
            moss: '#6A8F4A',
            bronze: '#D4A24C',
            rune: '#FF9E2C'
        },
        mossy_citadel: {
            bedrock: '#3B4540',
            stone: '#6B7870',
            stoneAlt: '#58665E',
            trim: '#46524B',
            moss: '#4E9E44',
            bronze: '#9E8550',
            rune: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dungeon_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        tileDepth,
        collarH: 0.084,
        collarTopY: -0.052,
        lowerW: 1.924,
        lowerH: Math.max(0.11, tileDepth - 0.124),
        mortarW: 1.976,
        mortarH: 0.054,
        mortarTopY: -0.008,
        slabH: 0.036,
        bollardH: 0.24,
        bollardW: 0.16,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.tileDepth, 0.06];
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02, aoYRange: aoRange
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.03, aoYRange: aoRange
    });
    const matStoneAlt = makeMat('mat_tile_stone_alt', 'primary_surface', {
        color: pal.stoneAlt, roughness: 0.85, metalness: 0.03, microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_tile_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matMoss = makeMat('mat_tile_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matBronze = makeMat('mat_tile_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matRune = makeMat('mat_tile_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_tile_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.58)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(235, 226, 208, 0.42)';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r0 = i % 2 === 0 ? rOuter * 0.24 : rOuter * 0.46;
            const r1 = rOuter * 0.78;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.86, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dungeon_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_alt) matByName.mat_tile_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_tile_trim) matByName.mat_tile_trim.color.set(p.trim);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_bronze) matByName.mat_tile_bronze.color.set(p.bronze);
        if (matByName.mat_tile_rune) {
            matByName.mat_tile_rune.color.set(r);
            setDayEmissive(matByName.mat_tile_rune, r, 0.25);
            setNightEmissive(matByName.mat_tile_rune, r, 1.55);
        }
    });

    // Primary Massing: 2.000m flush mating collar + inset lower bedrock plinth + recessed mortar bed
    const collarGeo = makeRoundedBox(L.tileW, L.collarH, L.tileW, 0.012, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z']
    });
    const collarMesh = markNamedPart(makeMesh('tile_mating_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.collarTopY - L.collarH * 0.5, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const lowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerW, 0.018, {
        segments: 1, smoothness: L.smoothness, taper: 1.03, taperAnchor: 'bottom'
    });
    const lowerMesh = markNamedPart(makeMesh('tile_bedrock_base', lowerGeo, matBedrock));
    lowerMesh.position.set(0, -L.tileDepth + L.lowerH * 0.5, 0);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const mortarGeo = makeRoundedBox(L.mortarW, L.mortarH, L.mortarW, 0.008, 1, L.smoothness);
    const mortarMesh = markNamedPart(makeMesh('tile_mortar_bed', mortarGeo, matBedrock));
    mortarMesh.position.set(0, L.mortarTopY - L.mortarH * 0.5, 0);
    animGroup.add(mortarMesh);
    mortarGeo.dispose();

    // 4-sided sculpted bedrock skirt courses (strictly inset within |x|,|z| <= 0.988 for zero inter-tile overlap)
    const bandH = Math.min(0.088, L.lowerH * 0.44);
    const bandY = -L.tileDepth + bandH * 0.5 + 0.024;
    const bandGeoX = bakeConvexEdgeHighlight(makeRoundedBox(1.56, bandH, 0.044, 0.010, 1, 2.5));
    const bandGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.044, bandH, 1.56, 0.010, 1, 2.5));
    for (const [idx, sgn] of [[1, 1], [2, -1]]) {
        const bZ = makeMesh(`tile_skirt_ledge_z${idx}`, bandGeoX, matTrim);
        bZ.position.set(0, bandY, sgn * 0.962);
        animGroup.add(bZ);
        const bX = makeMesh(`tile_skirt_ledge_x${idx}`, bandGeoZ, matTrim);
        bX.position.set(sgn * 0.962, bandY, 0);
        animGroup.add(bX);
    }
    bandGeoX.dispose();
    bandGeoZ.dispose();

    // Secondary Massing: 4 corner curbstones + pattern-driven chiseled flagstones
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, L.slabH + 0.004, 0.44, 0.012, 1, 2.4));
    const cornerSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const curb = makeMesh(`tile_corner_curb_${i + 1}`, curbGeo, matTrim);
        curb.position.set(sx * 0.755, -L.slabH * 0.5 + 0.001, sz * 0.755);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    let centerSlab = null;

    if (stonePattern === 'courtyard_grid') {
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86, L.slabH + 0.004, 0.86, 0.014, 1, 2.4));
        centerSlab = markNamedPart(makeMesh('tile_center_slab', cGeo, matStone));
        centerSlab.position.set(0, -L.slabH * 0.5 + 0.002, 0);
        animGroup.add(centerSlab);
        cGeo.dispose();

        const edgeLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.49, L.slabH, 0.44, 0.011, 1, 2.4));
        const edgeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, L.slabH, 0.49, 0.011, 1, 2.4));
        const edgePositions = [
            [-0.26, -0.755, edgeLongGeo, matStone],
            [0.26, -0.755, edgeLongGeo, matStoneAlt],
            [-0.26, 0.755, edgeLongGeo, matStoneAlt],
            [0.26, 0.755, edgeLongGeo, matStone],
            [-0.755, -0.26, edgeSideGeo, matStoneAlt],
            [-0.755, 0.26, edgeSideGeo, matStone],
            [0.755, -0.26, edgeSideGeo, matStone],
            [0.755, 0.26, edgeSideGeo, matStoneAlt]
        ];
        for (let i = 0; i < edgePositions.length; i++) {
            const [ex, ez, geo, mat] = edgePositions[i];
            const m = makeMesh(`tile_flagstone_${i + 1}`, geo, mat);
            m.position.set(ex, -L.slabH * 0.5 + (rand() - 0.5) * 0.004, ez);
            m.rotation.set((rand() - 0.5) * 0.018, 0, (rand() - 0.5) * 0.018);
            animGroup.add(m);
        }
        edgeLongGeo.dispose();
        edgeSideGeo.dispose();

        const innerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, L.slabH, 0.14, 0.009, 1, 2.5));
        const innerSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.slabH, 0.40, 0.009, 1, 2.5));
        const strips = [
            [0, -0.49, innerStripGeo],
            [0, 0.49, innerStripGeo],
            [-0.49, 0, innerSideGeo],
            [0.49, 0, innerSideGeo]
        ];
        for (let i = 0; i < strips.length; i++) {
            const st = makeMesh(`tile_inner_trim_${i + 1}`, strips[i][2], matStoneAlt);
            st.position.set(strips[i][0], -L.slabH * 0.5 - 0.001, strips[i][1]);
            animGroup.add(st);
        }
        innerStripGeo.dispose();
        innerSideGeo.dispose();
    } else if (stonePattern === 'herringbone_ashlar') {
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, L.slabH + 0.004, 0.64, 0.012, 1, 2.4));
        centerSlab = markNamedPart(makeMesh('tile_center_slab', cGeo, matStone));
        centerSlab.position.set(0, -L.slabH * 0.5 + 0.002, 0);
        animGroup.add(centerSlab);
        cGeo.dispose();

        const brickHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, L.slabH, 0.25, 0.010, 1, 2.4));
        const brickVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25, L.slabH, 0.58, 0.010, 1, 2.4));
        const ashlarLayout = [
            [-0.22, -0.48, brickHGeo, matStoneAlt],
            [0.39, -0.48, brickHGeo, matStone],
            [-0.39, 0.48, brickHGeo, matStone],
            [0.22, 0.48, brickHGeo, matStoneAlt],
            [-0.48, 0.22, brickVGeo, matStoneAlt],
            [-0.48, -0.39, brickVGeo, matStone],
            [0.48, -0.22, brickVGeo, matStoneAlt],
            [0.48, 0.39, brickVGeo, matStone],
            [0, -0.80, brickHGeo, matStone],
            [0, 0.80, brickHGeo, matStoneAlt],
            [-0.80, 0, brickVGeo, matStone],
            [0.80, 0, brickVGeo, matStoneAlt]
        ];
        for (let i = 0; i < ashlarLayout.length; i++) {
            const [ax, az, geo, mat] = ashlarLayout[i];
            const b = makeMesh(`tile_ashlar_brick_${i + 1}`, geo, mat);
            b.position.set(ax, -L.slabH * 0.5 + (rand() - 0.5) * 0.005, az);
            b.rotation.set((rand() - 0.5) * 0.022, 0, (rand() - 0.5) * 0.022);
            animGroup.add(b);
        }
        brickHGeo.dispose();
        brickVGeo.dispose();
    } else {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * 0.54, Math.sin(a) * 0.54]);
        }
        const octGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.slabH + 0.008, 0.010, { axis: 'y', bevelSegments: 1 }));
        centerSlab = markNamedPart(makeMesh('tile_center_slab', octGeo, matStone));
        centerSlab.position.set(0, -L.slabH * 0.5 + 0.003, 0);
        animGroup.add(centerSlab);
        octGeo.dispose();

        const inlayRingGeo = new THREE.TorusGeometry(0.41, 0.016, 8, 24);
        inlayRingGeo.rotateX(Math.PI * 0.5);
        const inlayRing = markNamedPart(makeMesh('tile_medallion_ring', inlayRingGeo, matBronze));
        inlayRing.position.set(0, 0.002, 0);
        animGroup.add(inlayRing);
        inlayRingGeo.dispose();

        const runeShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const rs = makeMesh(`tile_rune_gem_${i + 1}`, runeShardGeo, matRune, false);
            rs.position.set(Math.cos(a) * 0.41, 0.004, Math.sin(a) * 0.41);
            rs.scale.set(1.0, 0.42, 1.0);
            rs.rotation.y = a;
            animGroup.add(rs);
        }
        runeShardGeo.dispose();

        const sideBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, L.slabH, 0.34, 0.010, 1, 2.4));
        const sideBlockZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.slabH, 0.56, 0.010, 1, 2.4));
        const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.slabH, 0.28, 0.010, 1, 2.4));
        const ringBlocks = [
            [0, -0.77, sideBlockGeo, matStoneAlt],
            [0, 0.77, sideBlockGeo, matStoneAlt],
            [-0.77, 0, sideBlockZGeo, matStone],
            [0.77, 0, sideBlockZGeo, matStone],
            [-0.46, -0.46, diagGeo, matStone],
            [0.46, -0.46, diagGeo, matStoneAlt],
            [0.46, 0.46, diagGeo, matStone],
            [-0.46, 0.46, diagGeo, matStoneAlt]
        ];
        for (let i = 0; i < ringBlocks.length; i++) {
            const [bx, bz, geo, mat] = ringBlocks[i];
            const m = makeMesh(`tile_outer_slab_${i + 1}`, geo, mat);
            m.position.set(bx, -L.slabH * 0.5 + (rand() - 0.5) * 0.004, bz);
            animGroup.add(m);
        }
        sideBlockGeo.dispose();
        sideBlockZGeo.dispose();
        diagGeo.dispose();
    }

    // Center carved stone emblem decal mounted cleanly on centerSlab
    mountSurfaceDecal('tile_center_emblem', centerSlab, matEmblem, [0.46, 0.46], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Tertiary Hardware: 4 chunky bronze corner brackets + rivets (gives high-contrast metallic sheen across all presets)
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.14, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.016, 8);
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const br = makeMesh(`tile_corner_bracket_${i + 1}`, bracketGeo, matBronze);
        br.position.set(sx * 0.86, 0.002, sz * 0.86);
        animGroup.add(br);

        const rv = makeMesh(`tile_corner_rivet_${i + 1}`, rivetGeo, matBronze);
        rv.position.set(sx * 0.86, 0.014, sz * 0.86);
        animGroup.add(rv);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Optional Structure: Organic moss cushions, chiseled pebbles & upper skirt ashlar ribs
    if (hasMossAndTrim) {
        const mossGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.05 });
        const mossSpots = [
            [-0.52, -0.52, 0.9], [0.54, -0.49, 0.75], [0.50, 0.54, 1.05],
            [-0.56, 0.50, 0.82], [-0.94, 0.14, 0.65], [0.16, 0.94, 0.70]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const [mx, mz, ms] = mossSpots[i];
            const isEdge = Math.abs(mx) > 0.88 || Math.abs(mz) > 0.88;
            const moss = makeMesh(`tile_moss_tuft_${i + 1}`, mossGeo, matMoss);
            moss.position.set(mx, isEdge ? -0.028 : 0.002, mz);
            moss.scale.setScalar(ms);
            moss.rotation.y = rand() * Math.PI * 2;
            animGroup.add(moss);
        }
        mossGeo.dispose();

        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.042, 0)));
        const pebSpots = [[-0.64, -0.22], [0.68, 0.18], [-0.24, 0.66], [0.32, -0.64]];
        for (let i = 0; i < pebSpots.length; i++) {
            const peb = makeMesh(`tile_scatter_pebble_${i + 1}`, pebGeo, i % 2 === 0 ? matStoneAlt : matTrim);
            peb.position.set(pebSpots[i][0], 0.008, pebSpots[i][1]);
            peb.scale.set(1.15, 0.52, 0.88);
            peb.rotation.y = i * 1.1;
            animGroup.add(peb);
        }
        pebGeo.dispose();
    }

    // Optional Structure: 4 chamfered corner bollards with bronze caps and iron rings (strictly inside [-0.96, +0.96])
    if (hasCornerBollards) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW, L.bollardH, L.bollardW, 0.016, {
            segments: 1, smoothness: 2.5, taper: 0.82, taperAnchor: 'bottom'
        }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW * 0.92, 0.036, L.bollardW * 0.92, 0.010, 1, 2.5));
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        for (let i = 0; i < cornerSigns.length; i++) {
            const [sx, sz] = cornerSigns[i];
            const bx = sx * 0.84;
            const bz = sz * 0.84;
            const post = markNamedPart(makeMesh(`tile_bollard_${i + 1}`, postGeo, matTrim));
            post.position.set(bx, L.bollardH * 0.5 - 0.012, bz);
            animGroup.add(post);

            const cap = makeMesh(`tile_bollard_cap_${i + 1}`, capGeo, matBronze);
            cap.position.set(bx, L.bollardH + 0.002, bz);
            animGroup.add(cap);

            const fin = makeMesh(`tile_bollard_finial_${i + 1}`, finialGeo, matRune, false);
            fin.position.set(bx, L.bollardH + 0.038, bz);
            fin.scale.set(0.85, 1.15, 0.85);
            animGroup.add(fin);
        }
        postGeo.dispose();
        capGeo.dispose();
        finialGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_tile'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_tile'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_stone_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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