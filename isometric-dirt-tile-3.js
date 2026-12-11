// Asset: isometric_dirt_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked isometric stratified dirt tile with vinyl_chibi diorama detail.
// Supports 3 soil biomes, adjustable cutaway depth, surface scatter, and optional corner trail post.

export const meta = {
    id: 'isometric_dirt_tile',
    name: 'Isometric Dirt Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'isometric_tile', 'ground_scatter_base'],
    sceneTags: ['isometric', 'dirt', 'tile', 'terrain', 'modular', 'soil', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_loam', options: ['warm_loam', 'red_clay', 'peat_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        pebbleCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasCornerProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Loam Trail Tile', values: { colorway: 'warm_loam', accentColor: '', tileDepth: 0.48, pebbleCount: 6, hasCornerProps: true, nightMode: false } },
        compact_min: { label: 'Shallow Bare Dirt Tile', values: { colorway: 'warm_loam', accentColor: '', tileDepth: 0.36, pebbleCount: 3, hasCornerProps: false, nightMode: false } },
        grand_max: { label: 'Deep Red Clay Ridge', values: { colorway: 'red_clay', accentColor: '', tileDepth: 0.64, pebbleCount: 9, hasCornerProps: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Peat Trail', values: { colorway: 'peat_moss', accentColor: '#FF9E2C', tileDepth: 0.52, pebbleCount: 7, hasCornerProps: true, nightMode: true } },
        alt_silhouette: { label: 'Open Canyon Dirt Path', values: { colorway: 'red_clay', accentColor: '#FF9E2C', tileDepth: 0.44, pebbleCount: 5, hasCornerProps: false, nightMode: false } }
    },
    relatedAssets: ['isometric_grass_tile', 'isometric_cobble_path_tile', 'isometric_stream_bridge_tile', 'isometric_cliff_corner_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_loam', 'red_clay', 'peat_moss'], 'warm_loam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileDepth = clamp(options.tileDepth, 0.36, 0.64, 0.48);
    const pebbleCount = clampInt(options.pebbleCount, 3, 9, 6);
    const hasCornerProps = options.hasCornerProps !== undefined ? Boolean(options.hasCornerProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileDepth, pebbleCount, hasCornerProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_loam: {
            bedrock: '#4D4540', subsoil: '#7A5236', topDirt: '#9C6B3F', mound: '#8A5D36',
            stone: '#7E858E', wood: '#6E4726', foliage: '#56A846', iron: '#3A414A', glow: '#FF9E2C'
        },
        red_clay: {
            bedrock: '#543D37', subsoil: '#8F4C36', topDirt: '#B86442', mound: '#A15538',
            stone: '#8C7B6E', wood: '#6B482B', foliage: '#7A9A42', iron: '#3E3C42', glow: '#FF9E2C'
        },
        peat_moss: {
            bedrock: '#383B40', subsoil: '#54453B', topDirt: '#695343', mound: '#5B483A',
            stone: '#6B7478', wood: '#523B29', foliage: '#3B8C5A', iron: '#323842', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_loam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileDepth * 0.30;
    const topCapH = 0.09;
    const subsoilH = Math.max(0.10, tileDepth - bedrockH - topCapH);
    const topY = bedrockH + subsoilH + topCapH;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileDepth,
        bedrockH,
        subsoilH,
        topCapH,
        topY,
        keepIn: 0.88,
        postX: -0.62,
        postZ: -0.58,
        postH: 0.62
    });

    const matBedrock = makeMat('mat_dirt_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.02,
        aoYRange: [0, L.topY], weathering: roleProfile.weatheringPreset
    });
    const matSubsoil = makeMat('mat_dirt_subsoil', 'primary_surface', {
        color: pal.subsoil, roughness: 0.88, metalness: 0.02,
        microKind: 'cork', aoYRange: [0, L.topY], weathering: roleProfile.weatheringPreset
    });
    const matTopDirt = makeMat('mat_dirt_top', 'primary_surface', {
        color: pal.topDirt, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.topY]
    });
    const matMound = makeMat('mat_dirt_mound', 'secondary_trim', {
        color: pal.mound, roughness: 0.89, metalness: 0.02, microKind: 'cork'
    });
    const matStone = makeMat('mat_dirt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.04
    });
    const matWood = makeMat('mat_dirt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_dirt_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.66, metalness: 0.02
    });
    const matIron = makeMat('mat_dirt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_dirt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_loam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dirt_bedrock) matByName.mat_dirt_bedrock.color.set(p.bedrock);
        if (matByName.mat_dirt_subsoil) matByName.mat_dirt_subsoil.color.set(p.subsoil);
        if (matByName.mat_dirt_top) matByName.mat_dirt_top.color.set(p.topDirt);
        if (matByName.mat_dirt_mound) matByName.mat_dirt_mound.color.set(p.mound);
        if (matByName.mat_dirt_stone) matByName.mat_dirt_stone.color.set(p.stone);
        if (matByName.mat_dirt_wood) matByName.mat_dirt_wood.color.set(p.wood);
        if (matByName.mat_dirt_foliage) matByName.mat_dirt_foliage.color.set(p.foliage);
        if (matByName.mat_dirt_glow) {
            matByName.mat_dirt_glow.color.set(g);
            setDayEmissive(matByName.mat_dirt_glow, g, 0.28);
            setNightEmissive(matByName.mat_dirt_glow, g, 1.50);
        }
    });

    // Primary stratified 2.0m x 2.0m isometric cutaway block (stepped widths prevent coplanar Z-fighting)
    const bedrockGeo = makeRoundedBox(L.tileW - 0.004, L.bedrockH, L.tileD - 0.004, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('dirt_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const subsoilGeo = makeRoundedBox(L.tileW - 0.018, L.subsoilH, L.tileD - 0.018, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const subsoilMesh = markNamedPart(makeMesh('dirt_subsoil_strata', subsoilGeo, matSubsoil));
    subsoilMesh.position.set(0, L.bedrockH + L.subsoilH * 0.5, 0);
    animGroup.add(subsoilMesh);
    subsoilGeo.dispose();

    const topCapGeo = makeRoundedBox(L.tileW, L.topCapH, L.tileD, 0.014, { segments: 1, smoothness: 2.45, flatAxes: ['x', 'z'] });
    const topCapMesh = markNamedPart(makeMesh('dirt_top_cap', topCapGeo, matTopDirt));
    topCapMesh.position.set(0, L.bedrockH + L.subsoilH + L.topCapH * 0.5, 0);
    animGroup.add(topCapMesh);
    topCapGeo.dispose();

    // Subtle packed-trail dirt-grain decal on unobstructed center-front top cap
    const trackDecalMat = makeCanvasDecal('mat_dirt_track_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(54, 34, 18, 0.28)';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.36, h * 0.22, -0.45, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = 'rgba(38, 22, 10, 0.22)';
        for (let i = 0; i < 8; i++) {
            const dx = w * (0.28 + (i % 4) * 0.14);
            const dy = h * (0.36 + Math.floor(i / 4) * 0.24);
            ctx2d.beginPath();
            ctx2d.arc(dx, dy, 6 + (i % 3) * 3, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, roughness: 0.90, metalness: 0.0, alphaTest: 0.05 });
    mountSurfaceDecal('dirt_track_scuff', topCapMesh, trackDecalMat, [1.05, 1.05], {
        face: '+y', offsetUV: [0.08, -0.06], surfaceOffset: 0.0045, parent: animGroup
    });

    // Embedded geological strata stones on all 4 isometric cutaway sides (strictly within ±0.996m)
    const strataStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));
    const strataSideCoords = [
        [0.42, L.bedrockH + L.subsoilH * 0.48, 0.968, 1.35, 0.72, 0.55],
        [-0.48, L.bedrockH + L.subsoilH * 0.56, -0.968, 1.25, 0.68, 0.55],
        [0.968, L.bedrockH + L.subsoilH * 0.42, -0.34, 0.55, 0.74, 1.30],
        [-0.968, L.bedrockH + L.subsoilH * 0.58, 0.38, 0.55, 0.66, 1.20]
    ];
    for (let s = 0; s < strataSideCoords.length; s++) {
        const [sx, sy, sz, scx, scy, scz] = strataSideCoords[s];
        const st = makeMesh(`dirt_strata_stone_${s + 1}`, strataStoneGeo, s % 2 === 0 ? matStone : matBedrock);
        st.position.set(sx, sy, sz);
        st.scale.set(scx, scy, scz);
        st.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.14);
        animGroup.add(st);
    }
    strataStoneGeo.dispose();

    // Organic sculpted soil berms embedded into top cap (gentle vinyl diorama topography)
    const bermGeo = makeSmoothBlob(0.28, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.45, scaleY: 0.24, scaleZ: 1.15 });
    const bermSpecs = [
        [-0.48, -0.44, 0.95, 0.25],
        [0.50, 0.46, 0.88, -0.62],
        [0.44, -0.52, 0.76, 1.10]
    ];
    for (let b = 0; b < bermSpecs.length; b++) {
        const [bx, bz, bs, bry] = bermSpecs[b];
        const berm = markNamedPart(makeMesh(`dirt_soil_berm_${b + 1}`, bermGeo, matMound));
        berm.position.set(bx, L.topY + 0.008, bz);
        berm.scale.setScalar(bs);
        berm.rotation.y = bry;
        animGroup.add(berm);
    }
    bermGeo.dispose();

    // Diagonal worn stepping stones embedded into the dirt trail
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.068, 0.24, 0.022, 2, 2.35));
    const stepSpecs = [
        [-0.46, 0.44, 0.32, 1.05, 0.96],
        [0.02, 0.04, -0.18, 1.18, 1.08],
        [0.48, -0.36, 0.44, 0.94, 0.90]
    ];
    for (let i = 0; i < stepSpecs.length; i++) {
        const [tx, tz, tryaw, tsx, tsz] = stepSpecs[i];
        const stone = markNamedPart(makeMesh(`dirt_stepping_stone_${i + 1}`, stepGeo, matStone));
        stone.position.set(tx, L.topY + 0.012, tz);
        stone.scale.set(tsx, 1.0, tsz);
        stone.rotation.set((rand() - 0.5) * 0.06, tryaw, (rand() - 0.5) * 0.06);
        animGroup.add(stone);
    }
    stepGeo.dispose();

    // Deterministic surface pebbles & soil clods (kept strictly inside ±0.84m)
    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.058, 0)));
    const pebbleSlots = [
        [-0.72, 0.18, 1.15, 0.58], [0.68, 0.16, 0.92, 0.62], [-0.18, 0.68, 1.08, 0.55],
        [0.24, -0.66, 0.88, 0.64], [-0.74, 0.62, 1.22, 0.54], [0.72, -0.68, 0.96, 0.60],
        [-0.22, -0.34, 0.78, 0.52], [0.34, 0.62, 1.04, 0.56], [-0.64, -0.14, 0.84, 0.58]
    ];
    for (let p = 0; p < pebbleCount; p++) {
        const [px, pz, pScale, pFlat] = pebbleSlots[p % pebbleSlots.length];
        const peb = makeMesh(`dirt_pebble_${p + 1}`, pebbleGeo, p % 3 === 0 ? matMound : matStone);
        peb.position.set(px, L.topY + 0.010, pz);
        peb.scale.set(pScale, pFlat, pScale * 0.88);
        peb.rotation.set((rand() - 0.5) * 0.16, p * 1.15, (rand() - 0.5) * 0.16);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Base grass tufts in opposite corner (always present for diorama readability)
    const bladeCurveA = [[0, -0.015, 0], [0.012, 0.055, 0.008], [0.036, 0.115, 0.018]];
    const bladeCurveB = [[0, -0.015, 0], [-0.014, 0.062, -0.006], [-0.038, 0.128, -0.016]];
    const bladeGeoA = makeTaperedTube(bladeCurveA, [0.024, 0.016, 0.004], 6, 5, { profile: 'ribbon', aspect: 0.42 });
    const bladeGeoB = makeTaperedTube(bladeCurveB, [0.022, 0.015, 0.004], 6, 5, { profile: 'ribbon', aspect: 0.42 });
    const tuftOrigins = [[0.62, 0.58], [0.74, 0.44]];
    for (let t = 0; t < tuftOrigins.length; t++) {
        const [gx, gz] = tuftOrigins[t];
        const b1 = makeMesh(`dirt_grass_blade_${t * 2 + 1}`, bladeGeoA, matFoliage);
        b1.position.set(gx, L.topY, gz);
        b1.rotation.y = t * 1.4 + 0.3;
        const b2 = makeMesh(`dirt_grass_blade_${t * 2 + 2}`, bladeGeoB, matFoliage);
        b2.position.set(gx + 0.02, L.topY, gz - 0.015);
        b2.rotation.y = t * 1.4 + 1.85;
        animGroup.add(b1, b2);
    }
    bladeGeoA.dispose();
    bladeGeoB.dispose();

    // Hero asymmetric corner diorama: timber trail signpost + hanging lantern + corner boulder & clover
    if (hasCornerProps) {
        const postMesh = markNamedPart(makeMesh('trail_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.postH, 0.11, 0.018, 2, 2.4)), matWood));
        postMesh.position.set(L.postX, L.topY + L.postH * 0.5 - 0.025, L.postZ);
        postMesh.rotation.set(0.03, 0.22, -0.04);
        animGroup.add(postMesh);

        const postCollar = makeMesh('trail_post_iron_band', makeRoundedBox(0.124, 0.045, 0.124, 0.008, 1, 2.6), matIron);
        postCollar.position.set(L.postX, L.topY + 0.08, L.postZ);
        postCollar.rotation.y = 0.22;
        animGroup.add(postCollar);

        const plankPts = [[-0.20, -0.055], [0.14, -0.055], [0.23, 0], [0.14, 0.055], [-0.20, 0.055]];
        const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plankPts, 0.038, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const signPlank = markNamedPart(makeMesh('trail_sign_plank', plankGeo, matWood));
        signPlank.position.set(L.postX + 0.08, L.topY + L.postH - 0.14, L.postZ + 0.06);
        signPlank.rotation.set(0, 0.36, -0.05);
        animGroup.add(signPlank);
        plankGeo.dispose();

        const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#F5E7CE';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TRAIL', w * 0.44, h * 0.52, w * 0.68);
        }, { width: 256, height: 128, roughness: 0.65, metalness: 0.0, alphaTest: 0.1 });
        mountSurfaceDecal('trail_sign_label', signPlank, signDecalMat, [0.26, 0.075], {
            face: '+z', offsetUV: [-0.02, 0], surfaceOffset: 0.0045, parent: animGroup
        });

        // Iron lantern arm + hanging lantern
        const armY = L.topY + L.postH - 0.05;
        makeStrutBetween('lantern_bracket_arm', [L.postX, armY, L.postZ], [L.postX + 0.24, armY, L.postZ + 0.05], 0.014, matIron, { parent: animGroup, embed: 0.018 });
        makeStrutBetween('lantern_hang_chain', [L.postX + 0.22, armY, L.postZ + 0.045], [L.postX + 0.22, armY - 0.075, L.postZ + 0.045], 0.009, matIron, { parent: animGroup, embed: 0.012 });

        const capGeo = makeLatheProfile([[0, 0.06], [0.068, 0.02], [0.072, 0], [0, 0]], 8);
        const lanternCap = markNamedPart(makeMesh('trail_lantern_cap', capGeo, matIron));
        lanternCap.position.set(L.postX + 0.22, armY - 0.125, L.postZ + 0.045);
        const lanternBase = makeMesh('trail_lantern_base', capGeo, matIron);
        lanternBase.position.set(L.postX + 0.22, armY - 0.235, L.postZ + 0.045);
        lanternBase.rotation.x = Math.PI;
        const lanternCore = markNamedPart(makeMesh('trail_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matGlow, false));
        lanternCore.position.set(L.postX + 0.22, armY - 0.18, L.postZ + 0.045);
        lanternCore.scale.set(0.85, 1.15, 0.85);
        animGroup.add(lanternCap, lanternBase, lanternCore);
        capGeo.dispose();

        // Mossy corner boulder & plump clover puff beside signpost
        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.145, 0)));
        const cornerBoulder = markNamedPart(makeMesh('trail_corner_boulder', boulderGeo, matStone));
        cornerBoulder.position.set(L.postX - 0.14, L.topY + 0.06, L.postZ + 0.18);
        cornerBoulder.scale.set(1.18, 0.72, 0.96);
        cornerBoulder.rotation.set(0.12, 0.65, -0.08);
        animGroup.add(cornerBoulder);
        boulderGeo.dispose();

        const cloverGeo = makeSmoothBlob(0.10, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.18 });
        const cloverPatch = makeMesh('trail_clover_puff', cloverGeo, matFoliage);
        cloverPatch.position.set(L.postX + 0.14, L.topY + 0.025, L.postZ - 0.14);
        animGroup.add(cloverPatch);
        cloverGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_dirt_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}