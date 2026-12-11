// Asset: hex_desert_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top (+Z) 1.732m Hex Strategy Desert Tile with stepped sandstone terraces, dunes, saguaro cacti, oasis, and sun obelisk ruin.
// Zero-floating analytical terrace placement, dual-strata geological skirt, and night-mode sun crystal glow.

export const meta = {
    id: 'hex_desert_tile',
    name: 'Hex Desert Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'strategy', 'desert', 'dune', 'oasis', 'cactus', 'sandstone', 'ruin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_dunes'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        featureCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasOasis: { type: 'boolean', group: 'structure', default: true },
        hasSunRuin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sahara Oasis Dunes', values: { colorway: 'sahara_gold', accentColor: '', elevationLevel: 2, featureCount: 4, hasOasis: true, hasSunRuin: true, nightMode: false } },
        compact_min: { label: 'Low Sun-Baked Flats', values: { colorway: 'sahara_gold', accentColor: '', elevationLevel: 1, featureCount: 2, hasOasis: false, hasSunRuin: true, nightMode: false } },
        grand_max: { label: 'Grand Red Mesa Summit', values: { colorway: 'red_mesa', accentColor: '', elevationLevel: 4, featureCount: 6, hasOasis: true, hasSunRuin: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Desert Shrine', values: { colorway: 'moonlit_dunes', accentColor: '#00E5FF', elevationLevel: 3, featureCount: 5, hasOasis: true, hasSunRuin: true, nightMode: true } },
        alt_silhouette: { label: 'Barren Red Badlands', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', elevationLevel: 3, featureCount: 4, hasOasis: false, hasSunRuin: false, nightMode: false } }
    },
    relatedAssets: ['hex_oasis_citadel_tile', 'hex_canyon_bridge_tile', 'hex_dune_caravan_tile', 'hex_obsidian_rift_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, seed,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_dunes'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const featureCount = clampInt(options.featureCount, 2, 6, 4);
    const hasOasis = options.hasOasis !== undefined ? Boolean(options.hasOasis) : true;
    const hasSunRuin = options.hasSunRuin !== undefined ? Boolean(options.hasSunRuin) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, featureCount, hasOasis, hasSunRuin, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'hex_tile',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            bedrock: '#6E4B32', sand: '#E2C285', rock: '#B87B4B', ruin: '#D5B27C',
            cactus: '#3B8C5A', palm: '#4B9B4E', trunk: '#7E5434',
            water: '#2BB3C0', brass: '#D4A24C', glow: '#FF9E2C'
        },
        red_mesa: {
            bedrock: '#542D24', sand: '#C97B53', rock: '#9E4B34', ruin: '#C28A68',
            cactus: '#467D4B', palm: '#5E8A44', trunk: '#6B422A',
            water: '#339EA8', brass: '#C99642', glow: '#FF7033'
        },
        moonlit_dunes: {
            bedrock: '#3B3F52', sand: '#9BA4B8', rock: '#646C82', ruin: '#8E97AD',
            cactus: '#356E66', palm: '#3C7A72', trunk: '#53495C',
            water: '#2E86B8', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rOuter: 1.0,
        rBedrock: 0.990,
        skirtDepth: 0.35,
        capDepth: 0.06,
        tierH,
        topY,
        rOasis: 0.165,
        oasisX: 0.18,
        oasisZ: 0.15,
        ruinX: -0.20,
        ruinZ: -0.15
    });

    const weather = roleProfile.weatheringPreset || 'subtle';
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matSand = makeMat('mat_hex_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone', weathering: weather
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matRuin = makeMat('mat_hex_ruin', 'secondary_trim', {
        color: pal.ruin, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matCactus = makeMat('mat_hex_cactus', 'primary_surface', {
        color: pal.cactus, roughness: 0.72, metalness: 0.02
    });
    const matPalm = makeMat('mat_hex_palm', 'primary_surface', {
        color: pal.palm, roughness: 0.76, metalness: 0.02
    });
    const matTrunk = makeMat('mat_hex_trunk', 'wood_natural', {
        color: pal.trunk, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18,
        surfaceFinish: 'glossy', clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_hex_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_hex_sun_glyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.ruin, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { size: 256, roughness: 0.64, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_sand) matByName.mat_hex_sand.color.set(p.sand);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_ruin) matByName.mat_hex_ruin.color.set(p.ruin);
        if (matByName.mat_hex_cactus) matByName.mat_hex_cactus.color.set(p.cactus);
        if (matByName.mat_hex_palm) matByName.mat_hex_palm.color.set(p.palm);
        if (matByName.mat_hex_trunk) matByName.mat_hex_trunk.color.set(p.trunk);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_crystal) {
            matByName.mat_hex_crystal.color.set(g);
            setDayEmissive(matByName.mat_hex_crystal, g, 0.35);
            setNightEmissive(matByName.mat_hex_crystal, g, 1.55);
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

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
    const rTierAt = (lv) => L.rOuter * (0.80 - (lv - 1) * 0.13);
    const surfaceYAt = (x, z, margin = 0.04) => {
        const d = hexApothemDist(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            if (d <= rTierAt(lv) * 0.8660254 - margin) return lv * L.tierH;
        }
        return 0.0;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rBedrock), L.skirtDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rOuter), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_sand_cap', capGeo, matSand));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = rTierAt(lv);
        const hTier = L.tierH + 0.022;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), hTier, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_sandstone_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matSand : matRock));
        tMesh.position.set(0, lv * L.tierH - hTier * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const duneSpecs = [
        { x: -0.04, z: 0.34, sx: 1.55, sy: 0.26, sz: 0.68, ry: 0.28 },
        { x: 0.34, z: -0.22, sx: 1.35, sy: 0.24, sz: 0.62, ry: -0.52 },
        { x: -0.36, z: 0.16, sx: 1.22, sy: 0.22, sz: 0.58, ry: 0.85 }
    ];
    const duneGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 7, amp: 0.07, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: seed + 11 });
    for (let i = 0; i < duneSpecs.length; i++) {
        const ds = duneSpecs[i];
        const dy = surfaceYAt(ds.x, ds.z, 0.10);
        const dMesh = markNamedPart(makeMesh(`hex_sand_dune_${i + 1}`, duneGeo, matSand));
        dMesh.position.set(ds.x, dy + 0.008, ds.z);
        dMesh.scale.set(ds.sx, ds.sy, ds.sz);
        dMesh.rotation.y = ds.ry;
        animGroup.add(dMesh);
    }
    duneGeo.dispose();

    const cactusSpots = [
        [-0.46, 0.26], [0.46, -0.20], [-0.44, -0.28],
        [0.14, -0.48], [-0.14, 0.48], [0.48, 0.22]
    ];
    for (let i = 0; i < featureCount; i++) {
        const [bx, bz] = cactusSpots[i % cactusSpots.length];
        const jx = bx + (rand() - 0.5) * 0.05;
        const jz = bz + (rand() - 0.5) * 0.05;
        const cy = surfaceYAt(jx, jz, 0.06);
        const hCac = 0.18 + (i % 3) * 0.045;
        const rCac = 0.028 + (i % 2) * 0.005;

        const trunkGeo = makeTaperedTube(
            [[0, -0.025, 0], [0, hCac * 0.5, 0], [0, hCac, 0]],
            [rCac * 0.92, rCac * 1.05, rCac * 0.82], 8, 8, { profile: 'round', capEnds: true }
        );
        const trunkMesh = makeMesh(`hex_cactus_trunk_${i + 1}`, trunkGeo, matCactus);
        trunkMesh.position.set(jx, cy, jz);
        trunkMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        const armSide = i % 2 === 0 ? 1 : -1;
        const armY = hCac * 0.44;
        const armGeo = makeTaperedTube(
            [[0, armY, 0], [armSide * 0.055, armY + 0.008, 0], [armSide * 0.062, armY + 0.085, 0]],
            [rCac * 0.68, rCac * 0.65, rCac * 0.55], 8, 7, { profile: 'round', capEnds: true }
        );
        const armMesh = makeMesh(`hex_cactus_arm_${i + 1}`, armGeo, matCactus);
        trunkMesh.add(armMesh);
        armGeo.dispose();

        if (i % 2 === 0) {
            const arm2Y = hCac * 0.58;
            const arm2Geo = makeTaperedTube(
                [[0, arm2Y, 0], [-armSide * 0.048, arm2Y + 0.006, 0], [-armSide * 0.052, arm2Y + 0.065, 0]],
                [rCac * 0.60, rCac * 0.58, rCac * 0.48], 8, 7, { profile: 'round', capEnds: true }
            );
            const arm2Mesh = makeMesh(`hex_cactus_arm_b_${i + 1}`, arm2Geo, matCactus);
            trunkMesh.add(arm2Mesh);
            arm2Geo.dispose();
        }
    }

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.095, 0)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042, 0)));
    for (let i = 0; i < Math.min(featureCount, 4); i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.55;
        const dist = 0.44 + (i % 2) * 0.09;
        const rx = Math.cos(ang) * dist;
        const rz = Math.sin(ang) * dist;
        const ry = surfaceYAt(rx, rz, 0.07);
        const bMesh = makeMesh(`hex_sandstone_boulder_${i + 1}`, boulderGeo, matRock);
        bMesh.position.set(rx, ry + 0.025, rz);
        bMesh.scale.set(1.15, 0.68 + (i % 2) * 0.16, 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.22, ang, (rand() - 0.5) * 0.22);
        animGroup.add(bMesh);

        const sMesh = makeMesh(`hex_desert_quartz_${i + 1}`, shardGeo, matCrystal, false);
        sMesh.position.set(rx * 0.88, ry + 0.048, rz * 0.88);
        sMesh.scale.set(0.68, 1.35, 0.68);
        sMesh.rotation.set(0.24, ang + 0.4, -0.18);
        animGroup.add(sMesh);
    }

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const pr = 0.58 + (p % 2) * 0.06;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = surfaceYAt(px, pz, 0.04);
        const peb = makeMesh(`hex_desert_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.010, pz);
        peb.scale.set(1.18, 0.50, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    boulderGeo.dispose();
    shardGeo.dispose();
    pebbleGeo.dispose();

    if (hasOasis) {
        const oy = surfaceYAt(L.oasisX, L.oasisZ, L.rOasis * 0.85);
        const rimGeo = makeLatheProfile([
            [0, -0.022], [L.rOasis * 1.16, -0.022], [L.rOasis * 1.18, 0.010],
            [L.rOasis * 1.02, 0.024], [L.rOasis * 0.90, 0.012], [0, 0.012]
        ], 14);
        const rimMesh = markNamedPart(makeMesh('hex_oasis_basin', rimGeo, matRock));
        rimMesh.position.set(L.oasisX, oy, L.oasisZ);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const waterGeo = makeLatheProfile([
            [0, 0.0], [L.rOasis * 0.94, 0.0], [L.rOasis * 0.94, 0.018], [0, 0.018]
        ], 14);
        const waterMesh = markNamedPart(makeMesh('hex_oasis_water', waterGeo, matWater, false));
        waterMesh.position.set(L.oasisX, oy + 0.002, L.oasisZ);
        animGroup.add(waterMesh);
        waterGeo.dispose();

        const frondGeo = makeSmoothBlob(0.068, { wSeg: 7, hSeg: 5, amp: 0.08, scaleX: 1.85, scaleY: 0.28, scaleZ: 0.62, seed: seed + 37 });
        const palmOffsets = [[0.14, 0.08, 0.26, 0.4], [-0.04, 0.16, 0.21, 2.2]];
        for (let pi = 0; pi < palmOffsets.length; pi++) {
            const [dx, dz, hPalm, yaw] = palmOffsets[pi];
            const px = L.oasisX + dx;
            const pz = L.oasisZ + dz;
            const py = surfaceYAt(px, pz, 0.04);
            const leanX = Math.cos(yaw) * 0.055;
            const leanZ = Math.sin(yaw) * 0.055;
            const pTrkGeo = makeTaperedTube(
                [[0, -0.022, 0], [leanX * 0.45, hPalm * 0.52, leanZ * 0.45], [leanX, hPalm, leanZ]],
                [0.022, 0.017, 0.012], 8, 7, { profile: 'round', capEnds: true }
            );
            const pTrk = markNamedPart(makeMesh(`hex_oasis_palm_trunk_${pi + 1}`, pTrkGeo, matTrunk));
            pTrk.position.set(px, py, pz);
            animGroup.add(pTrk);
            pTrkGeo.dispose();

            for (let fi = 0; fi < 4; fi++) {
                const fa = (fi / 4) * Math.PI * 2 + yaw;
                const fr = makeMesh(`hex_oasis_palm_frond_${pi + 1}_${fi + 1}`, frondGeo, matPalm);
                fr.position.set(leanX + Math.cos(fa) * 0.055, hPalm - 0.005, leanZ + Math.sin(fa) * 0.055);
                fr.rotation.set(0.28 * Math.sin(fa), -fa, -0.28 * Math.cos(fa));
                pTrk.add(fr);
            }
        }
        frondGeo.dispose();
    }

    if (hasSunRuin) {
        const ry = surfaceYAt(L.ruinX, L.ruinZ, 0.09);
        const plinthGeo = makeRoundedBox(0.18, 0.055, 0.18, 0.012, 2, 2.35, 0.92);
        const plinthMesh = markNamedPart(makeMesh('hex_sun_ruin_plinth', plinthGeo, matRuin));
        plinthMesh.position.set(L.ruinX, ry + 0.012, L.ruinZ);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const obeliskGeo = makeRoundedBox(0.095, 0.28, 0.095, 0.010, 2, 2.25, 0.62);
        const obeliskMesh = markNamedPart(makeMesh('hex_sun_obelisk', obeliskGeo, matRuin));
        obeliskMesh.position.set(L.ruinX, ry + 0.165, L.ruinZ);
        animGroup.add(obeliskMesh);
        obeliskGeo.dispose();

        const capCollarGeo = makeRoundedBox(0.072, 0.024, 0.072, 0.006, 2, 2.40);
        const capCollar = markNamedPart(makeMesh('hex_obelisk_brass_collar', capCollarGeo, matBrass));
        capCollar.position.set(L.ruinX, ry + 0.305, L.ruinZ);
        animGroup.add(capCollar);
        capCollarGeo.dispose();

        const apexGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046, 0)));
        const apexMesh = markNamedPart(makeMesh('hex_obelisk_sun_crystal', apexGeo, matCrystal, false));
        apexMesh.position.set(L.ruinX, ry + 0.352, L.ruinZ);
        apexMesh.scale.set(0.76, 1.38, 0.76);
        animGroup.add(apexMesh);
        apexGeo.dispose();

        mountSurfaceDecal('hex_obelisk_glyph_decal', obeliskMesh, matGlyphDecal, [0.056, 0.056], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_desert_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}