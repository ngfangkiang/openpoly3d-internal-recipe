// Asset: modular_sand_path_straight | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked straight sand path tile with recessed sandy bed, stepped sandstone pavers,
// border boulders, 512px sand-ripple decal, and asymmetric trail lantern & milepost props.

export const meta = {
    id: 'modular_sand_path_straight',
    name: 'Modular Sand Path Straight',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'walkable_path'],
    sceneTags: ['terrain', 'sand', 'path', 'straight', 'modular', 'desert', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_dune', options: ['coastal_dune', 'oasis_grass', 'red_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.10 },
        vergeHeight: { type: 'number', group: 'proportion', default: 0.08, min: 0.06, max: 0.12, step: 0.02 },
        paverCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasTrailProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Coastal Dune Trail', values: { colorway: 'coastal_dune', accentColor: '', pathWidth: 1.12, vergeHeight: 0.08, paverCount: 4, hasTrailProps: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare Sand Path', values: { colorway: 'coastal_dune', accentColor: '', pathWidth: 0.92, vergeHeight: 0.06, paverCount: 2, hasTrailProps: false, nightMode: false } },
        grand_max: { label: 'Wide Oasis Flagstone', values: { colorway: 'oasis_grass', accentColor: '', pathWidth: 1.32, vergeHeight: 0.12, paverCount: 6, hasTrailProps: true, nightMode: false } },
        night_or_state: { label: 'Lantern Canyon Trail', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', pathWidth: 1.12, vergeHeight: 0.10, paverCount: 4, hasTrailProps: true, nightMode: true } },
        alt_silhouette: { label: 'Open Oasis Walkway', values: { colorway: 'oasis_grass', accentColor: '#00E5FF', pathWidth: 1.22, vergeHeight: 0.08, paverCount: 5, hasTrailProps: false, nightMode: false } }
    },
    relatedAssets: ['modular_sand_path_corner', 'modular_sand_path_tjunction', 'modular_sand_dune_tile', 'desert_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_dune', 'oasis_grass', 'red_canyon'], 'coastal_dune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.92, 1.32, 1.12);
    const vergeHeight = clamp(options.vergeHeight, 0.06, 0.12, 0.08);
    const paverCount = clampInt(options.paverCount, 2, 6, 4);
    const hasTrailProps = options.hasTrailProps !== undefined ? Boolean(options.hasTrailProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, vergeHeight, paverCount, hasTrailProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_dune: {
            subbase: '#B89564', sand: '#E6C98F', verge: '#D7B374',
            stone: '#A89A84', wood: '#8C5E35', foliage: '#5AA44C',
            brass: '#D4A24C', glow: '#FF9E2C', rippleDark: '#C8A464'
        },
        oasis_grass: {
            subbase: '#7D6040', sand: '#E2C285', verge: '#5AA64A',
            stone: '#8B9098', wood: '#7A512D', foliage: '#3B8C5A',
            brass: '#D4A24C', glow: '#00E5FF', rippleDark: '#C5A060'
        },
        red_canyon: {
            subbase: '#8D4F36', sand: '#D99464', verge: '#BA6B46',
            stone: '#9C5C44', wood: '#6E4226', foliage: '#6E8E42',
            brass: '#C99646', glow: '#FF9E2C', rippleDark: '#B87246'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_dune;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileW = 2.0;
    const tileD = 2.0;
    const baseH = 0.16;
    const pathThick = 0.044;
    const pathTopY = baseH + 0.028;
    const vergeW = (tileW - pathWidth) * 0.5;
    const vergeTopY = baseH + vergeHeight;
    const propX = Math.min(pathWidth * 0.5 + Math.min(vergeW * 0.52, 0.22), 0.82);

    const L = strictLayout({
        tileW, tileD, baseH, pathW: pathWidth, pathThick, pathTopY,
        vergeW, vergeH: vergeHeight, vergeTopY, propX,
        paverCount, hasTrailProps, smoothness: roleProfile.smoothness || 2.45
    });

    const matSubbase = makeMat('mat_terrain_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matSand = makeMat('mat_sand_bed', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matVerge = makeMat('mat_terrain_verge', 'primary_surface', {
        color: pal.verge, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matStone = makeMat('mat_path_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.03, microKind: 'stone', aoMode: 'warm'
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliage = makeMat('mat_verge_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_dune;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_terrain_subbase) matByName.mat_terrain_subbase.color.set(p.subbase);
        if (matByName.mat_sand_bed) matByName.mat_sand_bed.color.set(p.sand);
        if (matByName.mat_terrain_verge) matByName.mat_terrain_verge.color.set(p.verge);
        if (matByName.mat_path_stone) matByName.mat_path_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_verge_foliage) matByName.mat_verge_foliage.color.set(p.foliage);
        if (matByName.mat_trail_brass) matByName.mat_trail_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.50);
        }
    });

    // Primary: 2.0m x 2.0m seamless grid-locked subbase & flanking terrain verges
    const subbase = markNamedPart(makeMesh(
        'terrain_subbase',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matSubbase
    ));
    subbase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subbase);

    const pathBed = markNamedPart(makeMesh(
        'sand_path_bed',
        makeRoundedBox(L.pathW + 0.02, L.pathThick, L.tileD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matSand
    ));
    pathBed.position.set(0, L.pathTopY - L.pathThick * 0.5, 0);
    animGroup.add(pathBed);

    const vergeSlabH = L.vergeH + 0.012;
    const vergeGeo = makeRoundedBox(L.vergeW, vergeSlabH, L.tileD, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const verge = markNamedPart(makeMesh(`terrain_verge_${tag}`, vergeGeo, matVerge));
        verge.position.set(sgn * (L.pathW * 0.5 + L.vergeW * 0.5), L.vergeTopY - vergeSlabH * 0.5, 0);
        animGroup.add(verge);
    }
    vergeGeo.dispose();

    // 512px procedural wind-swept sand ripple & trail track decal on the path bed
    const trailDecalMat = makeCanvasDecal('mat_sand_trail_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.rippleDark;
        ctx2d.globalAlpha = 0.28;
        ctx2d.lineWidth = 7;
        for (let i = 0; i < 9; i++) {
            const y = (i + 0.5) * (h / 9);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.08, y);
            ctx2d.bezierCurveTo(w * 0.34, y - 14, w * 0.66, y + 14, w * 0.92, y);
            ctx2d.stroke();
        }
        ctx2d.globalAlpha = 0.22;
        ctx2d.fillStyle = pal.rippleDark;
        for (const rx of [w * 0.28, w * 0.72]) {
            ctx2d.fillRect(rx - 12, h * 0.04, 24, h * 0.92);
        }
        ctx2d.globalAlpha = 0.35;
        for (let d = 0; d < 28; d++) {
            const px = w * (0.12 + ((d * 37) % 76) / 100);
            const py = h * (0.06 + ((d * 53) % 88) / 100);
            ctx2d.beginPath();
            ctx2d.arc(px, py, 3 + (d % 4), 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, polygonOffset: true });
    mountSurfaceDecal('sand_path_trail_decal', pathBed, trailDecalMat, [L.pathW * 0.86, L.tileD * 0.90], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    // Secondary: Sculpted wind-blown sand ripples across the path bed
    const rippleGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 2.2, scaleY: 0.14, scaleZ: 0.42, seed: 11 });
    for (let i = 0; i < 4; i++) {
        const rz = -0.72 + i * 0.48 + (rand() - 0.5) * 0.08;
        const rx = (i % 2 === 0 ? 1 : -1) * (L.pathW * 0.18);
        const ripple = makeMesh(`sand_ripple_${i + 1}`, rippleGeo, matSand);
        ripple.position.set(rx, L.pathTopY - 0.004, rz);
        ripple.rotation.y = (rand() - 0.5) * 0.28;
        animGroup.add(ripple);
    }
    rippleGeo.dispose();

    // Secondary: Stepping sandstone pavers embedded along the sand trail (driven by paverCount)
    const paverSpan = 1.62;
    for (let i = 0; i < L.paverCount; i++) {
        const pz = -paverSpan * 0.5 + (i + 0.5) * (paverSpan / L.paverCount);
        const px = (i % 2 === 0 ? 1 : -1) * Math.min(L.pathW * 0.16, 0.18) + (rand() - 0.5) * 0.04;
        const pw = clamp(0.28 + (rand() - 0.5) * 0.08, 0.22, L.pathW * 0.42, 0.28);
        const pd = clamp(0.22 + (rand() - 0.5) * 0.06, 0.18, 0.26, 0.22);
        const ph = 0.036;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, ph, pd, 0.012, 2, 2.35));
        const paver = markNamedPart(makeMesh(`path_paver_${i + 1}`, pGeo, matStone));
        paver.position.set(px, L.pathTopY + 0.004, pz);
        paver.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.26, (rand() - 0.5) * 0.04);
        animGroup.add(paver);
        pGeo.dispose();
    }

    // Secondary: Chunky vinyl curb boulders lining both edges of the sand trail
    const boulderGeoA = bakeConvexEdgeHighlight(makeSmoothBlob(0.068, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.25, seed: 23 }));
    const boulderGeoB = bakeConvexEdgeHighlight(makeSmoothBlob(0.056, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.05, seed: 37 }));
    const boulderZ = [-0.74, -0.24, 0.26, 0.74];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < boulderZ.length; i++) {
            const bz = boulderZ[i] + (rand() - 0.5) * 0.08;
            const bx = sgn * Math.min(L.pathW * 0.5 + 0.035 + (i % 2) * 0.018, 0.84);
            const geoUse = i % 2 === 0 ? boulderGeoA : boulderGeoB;
            const stone = makeMesh(`edge_boulder_${tag}_${i + 1}`, geoUse, matStone);
            stone.position.set(bx, L.vergeTopY + 0.012, bz);
            stone.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
            animGroup.add(stone);
        }
    }
    boulderGeoA.dispose();
    boulderGeoB.dispose();

    // Tertiary: Small scattered verge pebbles & stylized dune/oasis foliage tufts (strictly inside ±0.90m)
    const pebbleGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.95, seed: 51 });
    const pebbleSlots = [
        [L.propX - 0.06, -0.52], [L.propX + 0.04, 0.54],
        [-L.propX + 0.05, -0.46], [-L.propX - 0.03, 0.48]
    ];
    for (let i = 0; i < pebbleSlots.length; i++) {
        const [px, pz] = pebbleSlots[i];
        const peb = makeMesh(`verge_pebble_${i + 1}`, pebbleGeo, matStone);
        peb.position.set(clamp(px, -0.86, 0.86, px), L.vergeTopY + 0.006, pz);
        peb.rotation.y = rand() * Math.PI * 2;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const tuftLeafGeo = makeSmoothBlob(0.055, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 67 });
    const tuftSpots = [
        { tag: 'l', x: Math.min(L.propX, 0.82), z: -0.62 },
        { tag: 'r', x: -Math.min(L.propX, 0.82), z: 0.60 }
    ];
    for (const spot of tuftSpots) {
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            const leaf = makeMesh(`verge_tuft_${spot.tag}_${k + 1}`, tuftLeafGeo, matFoliage);
            leaf.position.set(spot.x + Math.cos(ang) * 0.036, L.vergeTopY + 0.042, spot.z + Math.sin(ang) * 0.036);
            leaf.rotation.set(Math.sin(ang) * 0.32, ang, -Math.cos(ang) * 0.32);
            animGroup.add(leaf);
        }
    }
    tuftLeafGeo.dispose();

    // Asymmetric Hero Props: Trail lantern post (+X verge) & weathered wooden milepost (-X verge)
    let lanternPropGroup = null;
    if (L.hasTrailProps) {
        lanternPropGroup = makeGroup('trail_lantern_assembly');
        const postX = L.propX;
        const postZ = 0.24;
        const postH = 0.78;
        const rPost = 0.038;

        const postBase = makeMesh(
            'lantern_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.09, 0.15, 0.018, 2, 2.4, 0.88)),
            matStone
        );
        postBase.position.set(postX, L.vergeTopY + 0.025, postZ);
        lanternPropGroup.add(postBase);

        const postMesh = markNamedPart(makeMesh(
            'trail_lantern_post',
            bakeConvexEdgeHighlight(makeRoundedBox(rPost * 2, postH, rPost * 2, 0.010, 2, 2.5, 0.92)),
            matWood
        ));
        postMesh.position.set(postX, L.vergeTopY + postH * 0.5, postZ);
        lanternPropGroup.add(postMesh);

        const postCap = makeMesh(
            'lantern_post_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.036, 0.10, 0.008, 1, 2.5)),
            matBrass
        );
        postCap.position.set(postX, L.vergeTopY + postH + 0.012, postZ);
        lanternPropGroup.add(postCap);

        const armY = L.vergeTopY + postH - 0.07;
        const armTipX = postX - 0.21;
        makeStrutBetween('lantern_cross_arm', [postX + 0.02, armY, postZ], [armTipX, armY, postZ], 0.022, matWood, {
            parent: lanternPropGroup, embed: 0.02
        });
        makeStrutBetween('lantern_arm_brace', [postX, armY - 0.14, postZ], [postX - 0.12, armY, postZ], 0.014, matBrass, {
            parent: lanternPropGroup, embed: 0.018
        });

        const lanternTopY = armY - 0.075;
        makeStrutBetween('lantern_hanger_link', [armTipX + 0.02, armY, postZ], [armTipX + 0.02, lanternTopY + 0.02, postZ], 0.008, matBrass, {
            parent: lanternPropGroup, embed: 0.012
        });

        const lanternX = armTipX + 0.02;
        const capGeo = makeLatheProfile([[0, 0.055], [0.022, 0.048], [0.072, 0.012], [0.068, 0], [0, 0]], 10);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matBrass));
        lanternCap.position.set(lanternX, lanternTopY - 0.02, postZ);
        lanternPropGroup.add(lanternCap);
        capGeo.dispose();

        const lanternGlass = makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.095, 0.115, 0.095, 0.014, 1, 2.5),
            matGlass,
            false
        );
        lanternGlass.position.set(lanternX, lanternTopY - 0.075, postZ);
        lanternPropGroup.add(lanternGlass);

        const lanternCore = makeMesh(
            'lantern_flame_core',
            makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 83 }),
            matGlow,
            false
        );
        lanternCore.position.set(lanternX, lanternTopY - 0.078, postZ);
        lanternPropGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'lantern_bottom_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.11, 0.008, 1, 2.5)),
            matBrass
        );
        lanternBase.position.set(lanternX, lanternTopY - 0.142, postZ);
        lanternPropGroup.add(lanternBase);
        animGroup.add(lanternPropGroup);

        // Opposite verge (-X): chunky wooden milepost bollard with brass collar
        const bollardX = -L.propX;
        const bollardZ = -0.26;
        const bollardH = 0.34;
        const bollard = markNamedPart(makeMesh(
            'trail_milepost_bollard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, bollardH, 0.11, 0.022, 2, 2.4, 0.88)),
            matWood
        ));
        bollard.position.set(bollardX, L.vergeTopY + bollardH * 0.5 - 0.02, bollardZ);
        bollard.rotation.set(0.03, 0.14, -0.04);
        animGroup.add(bollard);

        const bollardBand = makeMesh(
            'milepost_brass_band',
            bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.034, 0.118, 0.010, 1, 2.5)),
            matBrass
        );
        bollardBand.position.set(bollardX, L.vergeTopY + bollardH * 0.68, bollardZ);
        bollardBand.rotation.set(0.03, 0.14, -0.04);
        animGroup.add(bollardBand);
    }

    // Strongly-bound sockets for 2.0m modular terrain & path snapping
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.tileD * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, L.tileD * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('snap_left', animGroup, [-L.tileW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['terrain_edge'] });
    addSocket('snap_right', animGroup, [L.tileW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['terrain_edge'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Low-poly analytical colliders
    addCollider({
        name: 'col_sand_path_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.vergeTopY * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.vergeTopY * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    if (lanternPropGroup) {
        addAutoCollider(lanternPropGroup, { name: 'col_trail_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}