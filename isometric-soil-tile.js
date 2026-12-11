// Asset: isometric_soil_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m x 2.0m grid-locked isometric soil diorama tile with 3-tier earth strata,
// sculpted tilled furrows, optional timber bed frame, mossy corner stones, vinyl sprouts, and garden lantern.

export const meta = {
    id: 'isometric_soil_tile',
    name: 'Isometric Soil Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'isometric_terrain', 'farm_plot', 'night_lantern'],
    sceneTags: ['isometric', 'soil', 'tile', 'terrain', 'farm', 'garden', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rich_loam', options: ['rich_loam', 'terracotta_clay', 'peat_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.68, step: 0.04 },
        furrowRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        growthStage: { type: 'select', group: 'structure', default: 'sprouts', options: ['bare', 'sprouts', 'lush'] },
        hasTimberBorder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Rich Loam Sprouts', values: { colorway: 'rich_loam', accentColor: '', tileHeight: 0.50, furrowRows: 4, growthStage: 'sprouts', hasTimberBorder: true, nightMode: false } },
        compact_min: { label: 'Low Bare Earth', values: { colorway: 'rich_loam', accentColor: '', tileHeight: 0.36, furrowRows: 3, growthStage: 'bare', hasTimberBorder: false, nightMode: false } },
        grand_max: { label: 'Deep Lush Peat', values: { colorway: 'peat_moss', accentColor: '', tileHeight: 0.68, furrowRows: 5, growthStage: 'lush', hasTimberBorder: true, nightMode: false } },
        night_or_state: { label: 'Night Garden Plot', values: { colorway: 'rich_loam', accentColor: '#FF9E2C', tileHeight: 0.54, furrowRows: 4, growthStage: 'lush', hasTimberBorder: true, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Ridge Bed', values: { colorway: 'terracotta_clay', accentColor: '#00E5FF', tileHeight: 0.46, furrowRows: 5, growthStage: 'sprouts', hasTimberBorder: false, nightMode: false } }
    },
    relatedAssets: ['isometric_grass_tile', 'isometric_water_canal_tile', 'cozy_farm_scarecrow', 'wooden_watering_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeSmoothBlob, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rich_loam', 'terracotta_clay', 'peat_moss'], 'rich_loam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.36, 0.68, 0.50);
    const furrowRows = clampInt(options.furrowRows, 3, 5, 4);
    const growthStage = pick(options.growthStage, ['bare', 'sprouts', 'lush'], 'sprouts');
    const hasTimberBorder = options.hasTimberBorder !== undefined ? Boolean(options.hasTimberBorder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileHeight, furrowRows, growthStage, hasTimberBorder, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rich_loam: {
            topSoil: '#6B4429', furrow: '#59361F', loam: '#8A5B39', bedrock: '#6C6660',
            stone: '#7E868F', timber: '#9C6B3F', timberDark: '#6E4726',
            leaf: '#56A846', leafTip: '#79C95B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        terracotta_clay: {
            topSoil: '#9E563B', furrow: '#86442C', loam: '#B86E4E', bedrock: '#7A6358',
            stone: '#91877E', timber: '#8A5E38', timberDark: '#5E3D22',
            leaf: '#68A347', leafTip: '#8DC25E', brass: '#D8A652', glow: '#FF9E2C'
        },
        peat_moss: {
            topSoil: '#4B372B', furrow: '#3B2A20', loam: '#644A39', bedrock: '#565D5B',
            stone: '#6D7A74', timber: '#7E5A3B', timberDark: '#523823',
            leaf: '#3B8C5A', leafTip: '#63B87A', brass: '#CCA04E', glow: '#78F5B2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rich_loam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileHeight * 0.30;
    const loamH = tileHeight * 0.44;
    const topsoilH = tileHeight - bedrockH - loamH;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileHeight,
        bedrockH,
        loamH,
        topsoilH,
        loamBaseY: bedrockH,
        topsoilBaseY: bedrockH + loamH,
        topSurfaceY: tileHeight,
        bedSpan: hasTimberBorder ? 1.56 : 1.72,
        furrowSpanZ: hasTimberBorder ? 1.48 : 1.66,
        furrowRows,
        borderOuter: 1.82,
        borderThick: 0.085,
        borderH: 0.105,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.4)
    });

    const matTopSoil = makeMat('mat_soil_top', 'primary_surface', {
        color: pal.topSoil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.tileHeight]
    });
    const matFurrow = makeMat('mat_soil_furrow', 'primary_surface', {
        color: pal.furrow, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.62, aoTop: 1.04
    });
    const matLoam = makeMat('mat_soil_loam', 'stone_mineral', {
        color: pal.loam, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.tileHeight]
    });
    const matBedrock = makeMat('mat_soil_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.tileHeight]
    });
    const matStone = makeMat('mat_soil_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matTimber = makeMat('mat_soil_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_soil_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matLeaf = makeMat('mat_soil_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.44, metalness: 0.02
    });
    const matLeafTip = makeMat('mat_soil_leaf_tip', 'cloth_accent', {
        color: pal.leafTip, roughness: 0.40, metalness: 0.02
    });
    const matBrass = makeMat('mat_soil_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_soil_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_soil_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rich_loam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_soil_top) matByName.mat_soil_top.color.set(p.topSoil);
        if (matByName.mat_soil_furrow) matByName.mat_soil_furrow.color.set(p.furrow);
        if (matByName.mat_soil_loam) matByName.mat_soil_loam.color.set(p.loam);
        if (matByName.mat_soil_bedrock) matByName.mat_soil_bedrock.color.set(p.bedrock);
        if (matByName.mat_soil_stone) matByName.mat_soil_stone.color.set(p.stone);
        if (matByName.mat_soil_timber) matByName.mat_soil_timber.color.set(p.timber);
        if (matByName.mat_soil_timber_dark) matByName.mat_soil_timber_dark.color.set(p.timberDark);
        if (matByName.mat_soil_leaf) matByName.mat_soil_leaf.color.set(p.leaf);
        if (matByName.mat_soil_leaf_tip) matByName.mat_soil_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_soil_glow) {
            matByName.mat_soil_glow.color.set(g);
            setDayEmissive(matByName.mat_soil_glow, g, 0.25);
            setNightEmissive(matByName.mat_soil_glow, g, 1.55);
        }
    });

    // 1. Primary 3-Tier Isometric Geological Strata (strict 2.000m x 2.000m footprint)
    const bedrockMesh = markNamedPart(makeMesh(
        'tile_bedrock_layer',
        makeRoundedBox(1.984, L.bedrockH, 1.984, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const loamMesh = markNamedPart(makeMesh(
        'tile_loam_layer',
        makeRoundedBox(L.tileW, L.loamH, L.tileD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matLoam
    ));
    loamMesh.position.set(0, L.loamBaseY + L.loamH * 0.5, 0);
    animGroup.add(loamMesh);

    const topsoilMesh = markNamedPart(makeMesh(
        'tile_topsoil_crust',
        makeRoundedBox(1.990, L.topsoilH, 1.990, 0.026, { segments: 2, smoothness: L.smoothness }),
        matTopSoil
    ));
    topsoilMesh.position.set(0, L.topsoilBaseY + L.topsoilH * 0.5, 0);
    animGroup.add(topsoilMesh);

    // 2. Sculpted Tilled Soil Furrows (strictly inside +-0.86m)
    const furrowCentersX = [];
    const rFurrow = clamp(0.115 - (L.furrowRows - 3) * 0.014, 0.082, 0.118, 0.10);
    const halfSpanZ = L.furrowSpanZ * 0.5;
    for (let i = 0; i < L.furrowRows; i++) {
        const u = L.furrowRows > 1 ? (i / (L.furrowRows - 1)) - 0.5 : 0;
        const fx = u * (L.bedSpan - rFurrow * 2.2);
        furrowCentersX.push(fx);
        const pts = [];
        const rads = [];
        const steps = 6;
        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const fz = -halfSpanZ + t * L.furrowSpanZ;
            const endTaper = Math.sin(t * Math.PI);
            const wobbleX = (rand() - 0.5) * 0.018;
            const crestY = L.topSurfaceY + 0.014 + endTaper * 0.026 + (rand() - 0.5) * 0.008;
            pts.push([fx + wobbleX, crestY, fz]);
            rads.push(rFurrow * (0.48 + 0.52 * Math.pow(endTaper, 0.55)));
        }
        const furrowGeo = makeTaperedTube(pts, rads, lodSeg(14, 8), lodSeg(8, 6), {
            profile: 'd_trim', aspect: 0.62, dFlat: 0.25, capEnds: true, normalHint: [0, 1, 0]
        });
        const furrowMesh = markNamedPart(makeMesh(`soil_furrow_${i + 1}`, furrowGeo, matFurrow));
        animGroup.add(furrowMesh);
    }

    // 3. Cutaway Cross-Section Side Pebbles (embedded inside |x|,|z| <= 0.995m)
    const sidePebbleGeo = makeFaceted(makeSmoothBlob(0.058, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72, seed: 17 }));
    const sidePebbleSpecs = [
        [0.48, L.bedrockH * 0.55, 0.962, 0.12, 0.0],
        [-0.56, L.loamBaseY + L.loamH * 0.42, 0.968, -0.08, 0.1],
        [0.968, L.loamBaseY + L.loamH * 0.58, -0.34, 0.05, Math.PI * 0.5],
        [0.962, L.bedrockH * 0.62, 0.52, -0.14, Math.PI * 0.5],
        [-0.38, L.loamBaseY + L.loamH * 0.48, -0.968, 0.09, Math.PI],
        [-0.968, L.bedrockH * 0.58, -0.44, -0.11, -Math.PI * 0.5]
    ];
    for (let i = 0; i < sidePebbleSpecs.length; i++) {
        const [px, py, pz, rz, ry] = sidePebbleSpecs[i];
        const peb = makeMesh(`strata_pebble_${i + 1}`, sidePebbleGeo, matStone);
        peb.position.set(px, py, pz);
        peb.rotation.set(0, ry, rz);
        const sc = 0.78 + rand() * 0.38;
        peb.scale.set(sc, sc * 0.92, sc * 0.85);
        animGroup.add(peb);
    }
    sidePebbleGeo.dispose();

    // 4. Scattered Surface Soil Clods & Corner Stepping Stones (within +-0.90m)
    const clodGeo = makeSmoothBlob(0.044, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05, seed: 31 });
    const clodCoords = [
        [-0.64, 0.66], [0.58, -0.64], [-0.24, -0.70],
        [0.26, 0.68], [-0.70, -0.18], [0.68, 0.12]
    ];
    for (let i = 0; i < clodCoords.length; i++) {
        const [cx, cz] = clodCoords[i];
        const clod = makeMesh(`soil_clod_${i + 1}`, clodGeo, i % 2 === 0 ? matFurrow : matTopSoil);
        const sc = 0.72 + rand() * 0.48;
        clod.scale.set(sc, sc * 0.84, sc);
        clod.position.set(cx + (rand() - 0.5) * 0.04, L.topSurfaceY + 0.012 * sc, cz + (rand() - 0.5) * 0.04);
        clod.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(clod);
    }
    clodGeo.dispose();

    const cornerRockGeo = makeFaceted(makeSmoothBlob(0.095, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.28, scaleY: 0.64, scaleZ: 1.08, seed: 53 }));
    const stoneCluster = [
        [0.74, 0.72, 1.05, 0.35],
        [0.60, 0.78, 0.68, 1.42],
        [0.80, 0.58, 0.56, 2.15],
        [-0.76, -0.74, 0.88, -0.62],
        [-0.63, -0.80, 0.54, 0.95]
    ];
    for (let i = 0; i < stoneCluster.length; i++) {
        const [sx, sz, sc, ry] = stoneCluster[i];
        const rock = makeMesh(`surface_stone_${i + 1}`, cornerRockGeo, matStone);
        rock.scale.set(sc, sc * 0.88, sc);
        rock.position.set(sx, L.topSurfaceY + 0.024 * sc, sz);
        rock.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }
    cornerRockGeo.dispose();

    // 5. Optional Timber Raised-Bed Border, Corner Stakes & Garden Marker Lantern
    if (hasTimberBorder) {
        const halfB = L.borderOuter * 0.5;
        const railSpan = L.borderOuter - 0.14;
        const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, L.borderH, L.borderThick, 0.016, 2, 2.4));
        const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick, L.borderH, railSpan, 0.016, 2, 2.4));
        const railY = L.topSurfaceY + L.borderH * 0.5 - 0.016;

        for (const [tag, rx, rz, isX] of [
            ['front', 0, halfB - L.borderThick * 0.5, true],
            ['back', 0, -(halfB - L.borderThick * 0.5), true],
            ['left', halfB - L.borderThick * 0.5, 0, false],
            ['right', -(halfB - L.borderThick * 0.5), 0, false]
        ]) {
            const rail = markNamedPart(makeMesh(`timber_rail_${tag}`, isX ? railGeoX : railGeoZ, matTimber));
            rail.position.set(rx, railY, rz);
            animGroup.add(rail);
        }
        railGeoX.dispose();
        railGeoZ.dispose();

        const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.borderH + 0.055, 0.115, 0.02, 2, 2.4));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.024, 0.132, 0.008, 1, 2.6));
        const postPos = halfB - 0.045;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const stake = makeMesh(`corner_stake_${tag}`, stakeGeo, matTimberDark);
                stake.position.set(sx * postPos, L.topSurfaceY + (L.borderH + 0.055) * 0.5 - 0.022, sz * postPos);
                const cap = makeMesh(`corner_cap_${tag}`, capGeo, matBrass);
                cap.position.set(sx * postPos, L.topSurfaceY + L.borderH + 0.040, sz * postPos);
                animGroup.add(stake, cap);
            }
        }
        stakeGeo.dispose();
        capGeo.dispose();

        // Asymmetric Garden Marker Stake + Mini Brass Lantern + Plot Plaque (-X, +Z corner)
        const postX = -0.78;
        const postZ = 0.78;
        const postH = 0.42;
        const lanternPost = markNamedPart(makeMesh('garden_marker_post', makeRoundedBox(0.068, postH, 0.068, 0.014, 2, 2.4), matTimberDark));
        lanternPost.position.set(postX, L.topSurfaceY + postH * 0.5 - 0.02, postZ);
        animGroup.add(lanternPost);

        const armTopY = L.topSurfaceY + postH - 0.05;
        const armEndX = postX + 0.15;
        makeStrutBetween('lantern_arm_beam', [postX, armTopY, postZ], [armEndX + 0.02, armTopY, postZ], 0.018, matBrass, { parent: animGroup, embed: 0.018 });
        makeStrutBetween('lantern_arm_brace', [postX + 0.01, armTopY - 0.09, postZ], [postX + 0.10, armTopY, postZ], 0.012, matBrass, { parent: animGroup, embed: 0.012 });

        const lanCenterY = armTopY - 0.095;
        makeStrutBetween('lantern_hanger', [armEndX, armTopY, postZ], [armEndX, lanCenterY + 0.055, postZ], 0.008, matBrass, { parent: animGroup, embed: 0.01 });

        const lanCapTop = makeMesh('lantern_cap_top', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.11, 0.008, 1, 2.5)), matBrass);
        lanCapTop.position.set(armEndX, lanCenterY + 0.055, postZ);
        const lanCapBot = makeMesh('lantern_cap_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.024, 0.105, 0.008, 1, 2.5)), matBrass);
        lanCapBot.position.set(armEndX, lanCenterY - 0.055, postZ);
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.030, 0)), matGlow, false));
        lanCore.position.set(armEndX, lanCenterY, postZ);
        const lanGlass = markNamedPart(makeMesh('lantern_glass_housing', makeRoundedBox(0.088, 0.092, 0.088, 0.012, 1, 2.5), matGlass, false));
        lanGlass.position.set(armEndX, lanCenterY, postZ);
        animGroup.add(lanCapTop, lanCapBot, lanCore, lanGlass);

        // Plot Sign Plaque with 256px Canvas Decal
        const plaque = markNamedPart(makeMesh('plot_sign_plaque', makeRoundedBox(0.24, 0.13, 0.028, 0.008, 1, 2.5), matTimber));
        plaque.position.set(postX + 0.03, L.topSurfaceY + 0.20, postZ + 0.044);
        plaque.rotation.y = 0.22;
        animGroup.add(plaque);

        const plaqueDecalMat = makeCanvasDecal('mat_plot_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D5B5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#3B6E38';
            ctx2d.beginPath();
            ctx2d.ellipse(62, h * 0.52, 22, 12, -0.5, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.ellipse(86, h * 0.44, 18, 10, 0.45, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2E17';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PLOT 01', w * 0.62, h * 0.52, w * 0.58);
        }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
        mountSurfaceDecal('plot_sign_label', plaque, plaqueDecalMat, [0.21, 0.105], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 6. Vinyl Sprouts & Lush Foliage Clumps (structure-driven growthStage)
    if (growthStage !== 'bare') {
        const leafPts = [
            [0.0, 0.0], [0.036, 0.028], [0.042, 0.072],
            [0.018, 0.105], [0.0, 0.118], [-0.018, 0.105],
            [-0.042, 0.072], [-0.036, 0.028]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.016, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 });
        const sproutsPerRow = growthStage === 'lush' ? 3 : 2;
        const zSpread = L.furrowSpanZ * (growthStage === 'lush' ? 0.66 : 0.48);

        for (let rIdx = 0; rIdx < furrowCentersX.length; rIdx++) {
            const fx = furrowCentersX[rIdx];
            for (let sIdx = 0; sIdx < sproutsPerRow; sIdx++) {
                const v = sproutsPerRow > 1 ? (sIdx / (sproutsPerRow - 1)) - 0.5 : 0;
                const sz = v * zSpread + (rand() - 0.5) * 0.08;
                const sx = fx + (rand() - 0.5) * 0.03;
                const stemH = (growthStage === 'lush' ? 0.14 : 0.095) + rand() * 0.04;
                const baseY = L.topSurfaceY + 0.022;
                const leanX = (rand() - 0.5) * 0.032;
                const leanZ = (rand() - 0.5) * 0.032;

                const stemGeo = makeTaperedTube(
                    [[sx, baseY, sz], [sx + leanX * 0.5, baseY + stemH * 0.55, sz + leanZ * 0.5], [sx + leanX, baseY + stemH, sz + leanZ]],
                    [0.016, 0.012, 0.008],
                    lodSeg(6, 4), lodSeg(6, 5), { capEnds: true }
                );
                const stem = makeMesh(`sprout_stem_${rIdx + 1}_${sIdx + 1}`, stemGeo, matLeaf);
                animGroup.add(stem);

                const leafCount = growthStage === 'lush' ? 3 : 2;
                const yawBase = rand() * Math.PI * 2;
                const leafScale = growthStage === 'lush' ? 1.12 + rand() * 0.24 : 0.78 + rand() * 0.22;
                for (let lIdx = 0; lIdx < leafCount; lIdx++) {
                    const lYaw = yawBase + (lIdx * Math.PI * 2) / leafCount;
                    const leaf = makeMesh(`sprout_leaf_${rIdx + 1}_${sIdx + 1}_${lIdx + 1}`, leafGeo, lIdx === 0 ? matLeafTip : matLeaf);
                    leaf.position.set(sx + leanX, baseY + stemH - 0.008, sz + leanZ);
                    leaf.rotation.set(0, lYaw, 0);
                    leaf.rotateX(0.72 + (rand() - 0.5) * 0.18);
                    leaf.scale.setScalar(leafScale);
                    animGroup.add(leaf);
                }
            }
        }

        if (growthStage === 'lush') {
            const tuftCoords = [[0.78, -0.68], [-0.78, 0.34], [0.76, 0.24]];
            for (let t = 0; t < tuftCoords.length; t++) {
                const [tx, tz] = tuftCoords[t];
                for (let b = 0; b < 3; b++) {
                    const blade = makeMesh(`edge_grass_${t + 1}_${b + 1}`, leafGeo, b === 1 ? matLeafTip : matLeaf);
                    blade.position.set(tx, L.topSurfaceY + 0.006, tz);
                    blade.rotation.set(0, b * 2.1 + rand() * 0.4, 0);
                    blade.rotateX(0.38 + rand() * 0.18);
                    blade.scale.set(0.72, 1.15, 0.75);
                    animGroup.add(blade);
                }
            }
        }
        leafGeo.dispose();
    }

    // 7. Standard Sockets & Terrain Collider
    addSocket('tile_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.topSurfaceY, 0.92], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([bedrockMesh, loamMesh, topsoilMesh], {
        name: 'col_soil_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}