// Asset: isometric_waterfall_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z isometric waterfall hex tile (1.732m flat-to-flat, -0.40m dual-strata skirt)
// Stepped mossy cliff terraces, cascading water curtain, plunge pool, miniature pines & optional shrine lantern

export const meta = {
    id: 'isometric_waterfall_tile',
    name: 'Isometric Waterfall Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'waterfall', 'river', 'cliff', 'diorama', 'strategy', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_cascade', options: ['emerald_cascade', 'autumn_maple', 'arctic_glacier', 'bioluminescent_grotto'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 3, min: 1, max: 4, step: 1 },
        treeCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasShrineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Cascade', values: { colorway: 'emerald_cascade', accentColor: '', elevationLevel: 3, treeCount: 3, hasShrineLantern: true, nightMode: false } },
        compact_min: { label: 'Low Brook Spill', values: { colorway: 'emerald_cascade', accentColor: '', elevationLevel: 1, treeCount: 1, hasShrineLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Autumn Falls', values: { colorway: 'autumn_maple', accentColor: '', elevationLevel: 4, treeCount: 4, hasShrineLantern: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Grotto Falls', values: { colorway: 'bioluminescent_grotto', accentColor: '#00E5FF', elevationLevel: 3, treeCount: 2, hasShrineLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Glacial Melt Ridge', values: { colorway: 'arctic_glacier', accentColor: '#7CE8FF', elevationLevel: 2, treeCount: 3, hasShrineLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_river_bend_tile', 'isometric_mountain_pass_tile', 'isometric_bamboo_shrine_tile', 'isometric_coastal_harbor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFaceted,
        makeSmoothBlob, makeTaperedTube, makeFlaredRoof, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_cascade', 'autumn_maple', 'arctic_glacier', 'bioluminescent_grotto'], 'emerald_cascade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 3);
    const treeCount = clampInt(options.treeCount, 1, 4, 3);
    const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, treeCount, hasShrineLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_cascade: {
            bedrock: '#444B54', cliff: '#737D89', grass: '#56A846', foliage: '#2E6F40', foliageAlt: '#438E4C',
            wood: '#8F6038', water: '#38BFE8', poolBed: '#1D5E78', foam: '#EDF8FC', glow: '#FF9E2C'
        },
        autumn_maple: {
            bedrock: '#4A4346', cliff: '#7A7276', grass: '#8DA347', foliage: '#C94A38', foliageAlt: '#DF8B32',
            wood: '#7A4D2B', water: '#40B4D9', poolBed: '#20556D', foam: '#FBF4EA', glow: '#FF9E2C'
        },
        arctic_glacier: {
            bedrock: '#485666', cliff: '#7A8C9E', grass: '#E8F2FA', foliage: '#356664', foliageAlt: '#4E827E',
            wood: '#6E5A4B', water: '#5CD6F5', poolBed: '#255D7A', foam: '#F6FCFF', glow: '#7CE8FF'
        },
        bioluminescent_grotto: {
            bedrock: '#2B3140', cliff: '#485266', grass: '#3A7D6C', foliage: '#2A635C', foliageAlt: '#3F8E7F',
            wood: '#5E4738', water: '#27C6D6', poolBed: '#143C54', foam: '#D8FBF8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_cascade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.15;
    const topY = elevationLevel * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.34,
        capDepth: 0.064,
        tierH,
        topY,
        elevationLevel,
        treeCount,
        hasShrineLantern,
        poolCenterZ: 0.36,
        poolY: 0.022,
        lipZ: 0.05,
        maxApothem: 0.72
    });

    const matBedrock = makeMat('mat_wf_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matCliff = makeMat('mat_wf_cliff', 'stone_mineral', {
        color: pal.cliff, roughness: 0.86, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matGrass = makeMat('mat_wf_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02,
        aoMode: 'warm'
    });
    const matFoliage = makeMat('mat_wf_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02,
        aoMode: 'warm'
    });
    const matFoliageAlt = makeMat('mat_wf_foliage_alt', 'secondary_trim', {
        color: pal.foliageAlt, roughness: 0.78, metalness: 0.02,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_wf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'bark'
    });
    const matPoolBed = makeMat('mat_wf_pool_bed', 'stone_mineral', {
        color: pal.poolBed, roughness: 0.86, metalness: 0.03
    });
    const matWater = makeMat('mat_wf_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
        emissive: nightMode ? glowHex : pal.water,
        emissiveIntensity: nightMode ? 0.28 : 0.08
    });
    const matFoam = makeMat('mat_wf_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.44, metalness: 0.02,
        dayEmissive: pal.foam, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.foam, nightEmissiveIntensity: 0.18,
        emissive: pal.foam, emissiveIntensity: nightMode ? 0.18 : 0.04
    });
    const matGlow = makeMat('mat_wf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0, -0.45], pulseHz: 0.55, pulseAmpRange: [0.12, 0.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_cascade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_bedrock) matByName.mat_wf_bedrock.color.set(p.bedrock);
        if (matByName.mat_wf_cliff) matByName.mat_wf_cliff.color.set(p.cliff);
        if (matByName.mat_wf_grass) matByName.mat_wf_grass.color.set(p.grass);
        if (matByName.mat_wf_foliage) matByName.mat_wf_foliage.color.set(p.foliage);
        if (matByName.mat_wf_foliage_alt) matByName.mat_wf_foliage_alt.color.set(p.foliageAlt);
        if (matByName.mat_wf_wood) matByName.mat_wf_wood.color.set(p.wood);
        if (matByName.mat_wf_pool_bed) matByName.mat_wf_pool_bed.color.set(p.poolBed);
        if (matByName.mat_wf_foam) {
            matByName.mat_wf_foam.color.set(p.foam);
            setDayEmissive(matByName.mat_wf_foam, p.foam, 0.04);
            setNightEmissive(matByName.mat_wf_foam, p.foam, 0.18);
        }
        if (matByName.mat_wf_water) {
            matByName.mat_wf_water.color.set(p.water);
            setDayEmissive(matByName.mat_wf_water, p.water, 0.08);
            setNightEmissive(matByName.mat_wf_water, g, 0.28);
        }
        if (matByName.mat_wf_glow) {
            matByName.mat_wf_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_glow, g, 0.36);
            setNightEmissive(matByName.mat_wf_glow, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const clampHexPos = (x, z, limit = L.maxApothem) => {
        const ax = Math.abs(x);
        const az = Math.abs(z);
        const ap = Math.max(ax, ax * 0.5 + az * 0.8660254);
        if (ap <= limit || ap < 1e-6) return [x, z];
        const s = limit / ap;
        return [x * s, z * s];
    };

    const makeCliffContour = (scaleW, zRear, zFront) => [
        [-0.58 * scaleW, zRear + 0.08],
        [-0.28 * scaleW, zRear],
        [0.26 * scaleW, zRear + 0.02],
        [0.58 * scaleW, zRear + 0.10],
        [0.64 * scaleW, (zRear + zFront) * 0.5],
        [0.44 * scaleW, zFront - 0.02],
        [0.14 * scaleW, zFront],
        [-0.16 * scaleW, zFront],
        [-0.46 * scaleW, zFront - 0.03],
        [-0.64 * scaleW, (zRear + zFront) * 0.48]
    ];

    // 1. Primary Dual-Strata Hex Plinth (Exact 1.732m Pointy-Top +Z, y = 0 mating plane, -0.40m skirt)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matGrass));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Mossy Cliff Terraces (Primary Massing)
    for (let lv = 0; lv < elevationLevel; lv++) {
        const t = lv / Math.max(1, elevationLevel);
        const wScale = 1.0 - lv * 0.075;
        const zRear = -0.66 + lv * 0.035;
        const zFront = 0.12 - lv * 0.018;
        const rockH = L.tierH - 0.022;
        const yBot = lv * L.tierH;

        const cliffGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeCliffContour(wScale, zRear, zFront), rockH + 0.014, 0.014, {
                axis: 'y', cornerRadius: 0.05, bevelSegments: 2
            })
        );
        const cliffMesh = markNamedPart(makeMesh(`cliff_tier_${lv + 1}`, cliffGeo, matCliff));
        cliffMesh.position.set(0, yBot + rockH * 0.5 - 0.006, 0);
        animGroup.add(cliffMesh);
        cliffGeo.dispose();

        const capScale = wScale * 0.94;
        const mossGeo = makeBeveledExtrude(
            makeCliffContour(capScale, zRear + 0.022, zFront - 0.022),
            0.030, 0.010, { axis: 'y', cornerRadius: 0.045, bevelSegments: 2 }
        );
        const mossMesh = markNamedPart(makeMesh(`cliff_moss_cap_${lv + 1}`, mossGeo, matGrass));
        mossMesh.position.set(0, yBot + L.tierH - 0.015, 0);
        animGroup.add(mossMesh);
        mossGeo.dispose();
    }

    // 3. Upper Headwater Stream & Cascading Waterfall Curtain
    const upperStreamPts = [
        [-0.14, -0.44], [0.14, -0.44], [0.18, -0.18], [0.15, L.lipZ + 0.01],
        [-0.15, L.lipZ + 0.01], [-0.18, -0.18]
    ];
    const upperStreamGeo = makeBeveledExtrude(upperStreamPts, 0.024, 0.006, { axis: 'y', cornerRadius: 0.03, bevelSegments: 1 });
    const upperStreamMesh = markNamedPart(makeMesh('upper_headwater_stream', upperStreamGeo, matWater, false));
    upperStreamMesh.position.set(0, L.topY + 0.006, 0);
    animGroup.add(upperStreamMesh);
    upperStreamGeo.dispose();

    const dropH = L.topY - L.poolY;
    const fallRibbons = [
        { name: 'waterfall_curtain_main', x: 0.0, rTop: 0.095, rBot: 0.115, zEnd: 0.24 },
        { name: 'waterfall_curtain_l', x: -0.095, rTop: 0.036, rBot: 0.048, zEnd: 0.22 },
        { name: 'waterfall_curtain_r', x: 0.095, rTop: 0.036, rBot: 0.048, zEnd: 0.22 }
    ];
    for (const rb of fallRibbons) {
        const pts = [
            [rb.x, L.topY + 0.010, L.lipZ - 0.03],
            [rb.x, L.topY - dropH * 0.08, L.lipZ + 0.08],
            [rb.x * 1.05, L.topY - dropH * 0.52, L.lipZ + 0.15],
            [rb.x * 1.08, L.poolY - 0.008, rb.zEnd]
        ];
        const fallGeo = makeTaperedTube(pts, [rb.rTop, rb.rTop * 0.96, rb.rBot * 0.98, rb.rBot], {
            tubularSeg: 14, radialSeg: 8, profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
        });
        const fallMesh = markNamedPart(makeMesh(rb.name, fallGeo, matWater, false));
        animGroup.add(fallMesh);
        fallGeo.dispose();
    }

    // 4. Plunge Pool Basin, Water Surface, Ripple Decal & Whitewater Foam
    const poolContour = [
        [-0.32, 0.12], [0.32, 0.12], [0.44, 0.34], [0.28, 0.58],
        [0.0, 0.64], [-0.28, 0.58], [-0.44, 0.34]
    ];
    const poolBedGeo = makeBeveledExtrude(poolContour, 0.022, 0.006, { axis: 'y', cornerRadius: 0.06, bevelSegments: 1 });
    const poolBedMesh = markNamedPart(makeMesh('plunge_pool_bed', poolBedGeo, matPoolBed));
    poolBedMesh.position.set(0, 0.004, 0);
    animGroup.add(poolBedMesh);
    poolBedGeo.dispose();

    const poolWaterContour = poolContour.map(([px, pz]) => [px * 0.92, 0.14 + (pz - 0.12) * 0.92]);
    const poolWaterGeo = makeBeveledExtrude(poolWaterContour, 0.022, 0.005, { axis: 'y', cornerRadius: 0.05, bevelSegments: 1 });
    const poolWaterMesh = markNamedPart(makeMesh('plunge_pool_water', poolWaterGeo, matWater, false));
    poolWaterMesh.position.set(0, L.poolY, 0);
    animGroup.add(poolWaterMesh);
    poolWaterGeo.dispose();

    const rippleDecalMat = makeCanvasDecal('decal_pool_ripples', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (const [rr, lw, alpha] of [[0.42, 6, 0.55], [0.30, 8, 0.72], [0.18, 10, 0.88]]) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * rr, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(240, 252, 255, ${alpha})`;
            ctx.lineWidth = lw;
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 254, 255, 0.82)';
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.04, renderOrder: 3 });

    mountSurfaceDecal('pool_ripple_decal', poolWaterMesh, rippleDecalMat, [0.34, 0.34], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.06]
    });

    const foamGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05 });
    const foamCoords = [
        [0.0, L.poolY + 0.018, 0.24, 1.15],
        [-0.11, L.poolY + 0.014, 0.22, 0.92],
        [0.11, L.poolY + 0.014, 0.22, 0.90],
        [-0.05, L.poolY + 0.012, 0.29, 0.78],
        [0.06, L.poolY + 0.012, 0.28, 0.74],
        [0.0, L.topY + 0.014, L.lipZ + 0.03, 0.70]
    ];
    for (let i = 0; i < foamCoords.length; i++) {
        const [fx, fy, fz, fs] = foamCoords[i];
        const fMesh = makeMesh(`waterfall_foam_${i + 1}`, foamGeo, matFoam, false);
        fMesh.position.set(fx, fy, fz);
        fMesh.scale.setScalar(fs);
        fMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(fMesh);
    }
    foamGeo.dispose();

    // 5. Secondary Sculpted River Boulders, Rear Spring Rocks, Stepping Stones & Lily Pads
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const boulderSpecs = [
        [-0.36, 0.03, 0.18, 1.15, 0.85, 1.05],
        [0.38, 0.03, 0.20, 1.08, 0.78, 0.96],
        [-0.24, L.topY + 0.02, -0.06, 0.92, 0.75, 0.88],
        [0.24, L.topY + 0.02, -0.08, 0.86, 0.70, 0.84],
        [-0.18, L.topY + 0.03, -0.44, 1.10, 0.92, 0.95],
        [0.16, L.topY + 0.03, -0.46, 0.96, 0.82, 0.90],
        [-0.46, 0.02, -0.22, 1.02, 0.76, 0.92],
        [0.48, 0.02, -0.20, 0.94, 0.72, 0.88]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, by, bz, sx, sy, sz] = boulderSpecs[i];
        const [cx, cz] = clampHexPos(bx, bz, 0.66);
        const bMesh = makeMesh(`waterfall_boulder_${i + 1}`, boulderGeo, i % 3 === 0 ? matBedrock : matCliff);
        bMesh.position.set(cx, by, cz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    }

    const stepStoneGeo = makeRoundedBox(0.11, 0.032, 0.085, 0.012, 2, 2.2);
    for (const [idx, sx, sz, ry] of [[1, -0.18, 0.44, 0.3], [2, 0.16, 0.48, -0.4], [3, -0.02, 0.54, 0.1]]) {
        const st = makeMesh(`pool_stepping_stone_${idx}`, stepStoneGeo, matCliff);
        st.position.set(sx, L.poolY + 0.008, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const lilyPts = [];
    for (let i = 0; i < 10; i++) {
        const a = 0.28 + (i / 9) * (Math.PI * 2 - 0.56);
        lilyPts.push([Math.cos(a) * 0.055, Math.sin(a) * 0.055]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyPts, 0.010, 0.003, { axis: 'y', bevelSegments: 1 });
    for (const [li, lx, lz, lry] of [[1, 0.22, 0.36, 0.8], [2, -0.24, 0.34, 2.4]]) {
        const lp = makeMesh(`pool_lily_pad_${li}`, lilyGeo, matFoliageAlt, false);
        lp.position.set(lx, L.poolY + 0.014, lz);
        lp.rotation.y = lry;
        animGroup.add(lp);
    }
    lilyGeo.dispose();

    // 6. Miniature Stylized Trees & Fern Tufts (Asymmetric Diorama Massing)
    const treeSlots = [
        { x: -0.34, y: L.topY, z: -0.28, h: 0.24, s: 1.05 },
        { x: 0.42, y: 0.0, z: 0.08, h: 0.20, s: 0.92 },
        { x: -0.46, y: 0.0, z: 0.30, h: 0.18, s: 0.85 },
        { x: 0.30, y: L.topY, z: -0.36, h: 0.22, s: 0.96 }
    ];
    const puffGeoA = makeSmoothBlob(0.115, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });
    const puffGeoB = makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0 });

    for (let i = 0; i < treeCount; i++) {
        const slot = treeSlots[i];
        const [tx, tz] = clampHexPos(slot.x, slot.z, 0.64);
        const leanX = (rand() - 0.5) * 0.025;
        const trunkGeo = makeTaperedTube(
            [[0, -0.015, 0], [leanX * 0.5, slot.h * 0.48, 0], [leanX, slot.h, 0]],
            [0.030 * slot.s, 0.022 * slot.s, 0.014 * slot.s],
            { tubularSeg: 6, radialSeg: 7 }
        );
        const trunkMesh = makeMesh(`diorama_tree_trunk_${i + 1}`, trunkGeo, matWood);
        trunkMesh.position.set(tx, slot.y, tz);
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        const can1 = makeMesh(`diorama_tree_canopy_low_${i + 1}`, puffGeoA, i % 2 === 0 ? matFoliage : matFoliageAlt);
        can1.position.set(tx + leanX, slot.y + slot.h * 0.88, tz);
        can1.scale.setScalar(slot.s);
        can1.rotation.y = rand() * Math.PI * 2;
        animGroup.add(can1);

        const can2 = makeMesh(`diorama_tree_canopy_top_${i + 1}`, puffGeoB, i % 2 === 0 ? matFoliageAlt : matFoliage);
        can2.position.set(tx + leanX * 1.15, slot.y + slot.h * 1.24, tz);
        can2.scale.setScalar(slot.s);
        can2.rotation.y = rand() * Math.PI * 2;
        animGroup.add(can2);
    }
    puffGeoA.dispose();
    puffGeoB.dispose();

    for (const [fi, fx, fy, fz] of [[1, -0.26, 0.0, 0.52], [2, 0.34, 0.0, 0.44], [3, -0.06, L.topY, -0.52]]) {
        const [cx, cz] = clampHexPos(fx, fz, 0.66);
        const tuft = makeGroundFoliageClump(`diorama_fern_${fi}`, matFoliageAlt, { blades: 5, width: 0.032, height: 0.075, tiltDeg: 32, shadow: false });
        tuft.position.set(cx, fy - 0.008, cz);
        animGroup.add(tuft);
    }

    // 7. Localized Glowing Creek Crystals (<= 5% surface area accent for Day & Night)
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const [ci, cx0, cy0, cz0] of [[1, -0.30, 0.04, 0.24], [2, 0.31, 0.04, 0.26], [3, -0.20, L.topY + 0.035, -0.20]]) {
        const cMesh = makeMesh(`grotto_glow_crystal_${ci}`, crystalGeo, matGlow, false);
        cMesh.position.set(cx0, cy0, cz0);
        cMesh.scale.set(0.65, 1.55, 0.65);
        cMesh.rotation.set(0.18, ci * 1.4, -0.15);
        animGroup.add(cMesh);
    }
    crystalGeo.dispose();

    // 8. Structure Toggle: Miniature Stone Shrine Lantern & Arched Footbridge
    if (hasShrineLantern) {
        const [lx, lz] = clampHexPos(0.32, -0.14, 0.62);
        const baseGeo = makeRoundedBox(0.11, 0.036, 0.11, 0.008, 2, 2.2);
        const lBase = markNamedPart(makeMesh('shrine_lantern_base', baseGeo, matCliff));
        lBase.position.set(lx, L.topY + 0.012, lz);
        animGroup.add(lBase);
        baseGeo.dispose();

        const postGeo = makeRoundedBox(0.052, 0.10, 0.052, 0.008, 2, 2.2);
        const lPost = makeMesh('shrine_lantern_post', postGeo, matCliff);
        lPost.position.set(lx, L.topY + 0.070, lz);
        animGroup.add(lPost);
        postGeo.dispose();

        const coreGeo = makeRoundedBox(0.068, 0.066, 0.068, 0.008, 2, 2.2);
        const lCore = markNamedPart(makeMesh('shrine_lantern_core', coreGeo, matGlow, false));
        lCore.position.set(lx, L.topY + 0.145, lz);
        animGroup.add(lCore);
        coreGeo.dispose();

        const roofGeo = makeFlaredRoof(0.15, 0.065, 0.15, 0.018, 0.012, { ridgeAxis: 'x' });
        const lRoof = markNamedPart(makeMesh('shrine_lantern_roof', roofGeo, matBedrock));
        lRoof.position.set(lx, L.topY + 0.182, lz);
        animGroup.add(lRoof);
        roofGeo.dispose();

        // Miniature Arched Wooden Footbridge across the lower pool outlet
        for (const [bi, bz] of [[1, 0.42], [2, 0.54]]) {
            const archGeo = makeTaperedTube(
                [[-0.32, 0.015, bz], [-0.14, 0.072, bz], [0.0, 0.092, bz], [0.14, 0.072, bz], [0.32, 0.015, bz]],
                0.016, { tubularSeg: 10, radialSeg: 6 }
            );
            const archMesh = makeMesh(`bridge_arch_beam_${bi}`, archGeo, matWood);
            animGroup.add(archMesh);
            archGeo.dispose();
        }
        const plankGeo = makeRoundedBox(0.048, 0.014, 0.155, 0.003, 1, 2.0);
        for (let p = 0; p < 7; p++) {
            const u = (p / 6) * 2 - 1;
            const px = u * 0.24;
            const py = 0.096 - u * u * 0.056;
            const plank = makeMesh(`bridge_plank_${p + 1}`, plankGeo, matWood);
            plank.position.set(px, py, 0.48);
            plank.rotation.z = -u * 0.24;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const postBGeo = makeRoundedBox(0.022, 0.078, 0.022, 0.004, 1, 2.0);
        for (const [pi, px, pz] of [[1, -0.22, 0.42], [2, 0.22, 0.42], [3, -0.22, 0.54], [4, 0.22, 0.54]]) {
            const bp = makeMesh(`bridge_post_${pi}`, postBGeo, matWood);
            bp.position.set(px, 0.088, pz);
            animGroup.add(bp);
        }
        postBGeo.dispose();
    } else {
        // Wild-nature fallback boulders when shrine lantern & bridge are toggled off
        for (const [wi, wx, wy, wz] of [[1, 0.30, L.topY + 0.03, -0.14], [2, 0.0, 0.03, 0.58]]) {
            const wb = makeMesh(`wild_river_boulder_${wi}`, boulderGeo, matCliff);
            wb.position.set(wx, wy, wz);
            wb.scale.set(1.05, 0.78, 0.92);
            animGroup.add(wb);
        }
    }
    boulderGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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