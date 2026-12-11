// Asset: hex_coast_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: hex_tile (#14) | Rig: static_diorama | Pivot: top-center (1.732m locked)

export const meta = {
    id: 'hex_coast_tile',
    name: 'Hex Coast Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_shoreline'],
    sceneTags: ['hex', 'tile', 'strategy', 'coast', 'beach', 'water', 'pier', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tropical_cove', options: ['tropical_cove', 'nordic_fjord', 'mediterranean_bay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        featureCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasPierAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tropical Harbor Cove', values: { colorway: 'tropical_cove', accentColor: '', elevationLevel: 2, featureCount: 4, hasPierAndBeacon: true, nightMode: false } },
        compact_min: { label: 'Low Sandy Shoal', values: { colorway: 'tropical_cove', accentColor: '', elevationLevel: 1, featureCount: 2, hasPierAndBeacon: false, nightMode: false } },
        grand_max: { label: 'Grand Cliffside Bay', values: { colorway: 'mediterranean_bay', accentColor: '', elevationLevel: 4, featureCount: 6, hasPierAndBeacon: true, nightMode: false } },
        night_or_state: { label: 'Nordic Night Beacon', values: { colorway: 'nordic_fjord', accentColor: '#FF9E2C', elevationLevel: 3, featureCount: 5, hasPierAndBeacon: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Fjord Headland', values: { colorway: 'nordic_fjord', accentColor: '#00E5FF', elevationLevel: 3, featureCount: 4, hasPierAndBeacon: false, nightMode: false } }
    },
    relatedAssets: ['hex_open_ocean_tile', 'hex_harbor_citadel_tile', 'hex_river_delta_tile', 'hex_lighthouse_reef_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tropical_cove', 'nordic_fjord', 'mediterranean_bay'], 'tropical_cove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const featureCount = clampInt(options.featureCount, 2, 6, 4);
    const hasPierAndBeacon = options.hasPierAndBeacon !== undefined ? Boolean(options.hasPierAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, featureCount, hasPierAndBeacon, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'hex_tile',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tropical_cove: {
            bedrock: '#4A515C',
            water: '#22A8B8',
            foam: '#EAF9FC',
            sand: '#E4C589',
            cliff: '#8A8072',
            grass: '#52A84B',
            foliage: '#2D7D46',
            wood: '#9C6B3F',
            woodDark: '#6B4626',
            beaconBody: '#F4EFE4',
            beaconTrim: '#C9444B',
            iron: '#3A414A',
            glow: '#FF9E2C'
        },
        nordic_fjord: {
            bedrock: '#3E4652',
            water: '#2B6C94',
            foam: '#DDECF5',
            sand: '#B8B2A6',
            cliff: '#6B7582',
            grass: '#5C8A58',
            foliage: '#2B5B4A',
            wood: '#7A5B42',
            woodDark: '#4F3A2A',
            beaconBody: '#E5EBF0',
            beaconTrim: '#2F6FD6',
            iron: '#333A44',
            glow: '#FF9E2C'
        },
        mediterranean_bay: {
            bedrock: '#54535A',
            water: '#1F7FB8',
            foam: '#F0F8FC',
            sand: '#E8CFA0',
            cliff: '#B6A38C',
            grass: '#6BA34E',
            foliage: '#3D7844',
            wood: '#A67549',
            woodDark: '#734D2C',
            beaconBody: '#FFF6E5',
            beaconTrim: '#D46A3C',
            iron: '#42474F',
            glow: '#FFB347'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.tropical_cove;
    const glowHex = resolveHex(accentColor, pal.glow);

    const beachTopY = 0.030;
    const tierH = 0.115;
    const grassCapH = 0.022;
    const cliffTopY = beachTopY + (elevationLevel - 1) * tierH;
    const topY = cliffTopY + grassCapH;

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        waterDepth: 0.056,
        beachTopY,
        tierH,
        grassCapH,
        cliffTopY,
        topY,
        landCenterZ: -0.14,
        pierX: 0.22,
        pierY: 0.072,
        pierZStart: 0.12,
        pierZEnd: 0.56,
        beaconX: -0.26,
        beaconZ: -0.22
    });

    const matBedrock = makeMat('mat_coast_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWater = makeMat('mat_coast_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        clearcoat: 0.55, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
    });
    const matFoam = makeMat('mat_coast_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.42, metalness: 0.02
    });
    const matSand = makeMat('mat_coast_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'stone', normalScale: 0.25
    });
    const matCliff = makeMat('mat_coast_cliff', 'stone_mineral', {
        color: pal.cliff, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matGrass = makeMat('mat_coast_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matFoliage = makeMat('mat_coast_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matWood = makeMat('mat_coast_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_coast_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matBeaconBody = makeMat('mat_coast_beacon_body', 'secondary_trim', {
        color: pal.beaconBody, roughness: 0.62, metalness: 0.04
    });
    const matBeaconTrim = makeMat('mat_coast_beacon_trim', 'cloth_accent', {
        color: pal.beaconTrim, roughness: 0.48, metalness: 0.06
    });
    const matIron = makeMat('mat_coast_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_coast_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matWaterDecal = makeCanvasDecal('mat_coast_water_caustics', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 252, 255, 0.55)';
        ctx.lineCap = 'round';
        ctx.lineWidth = 6;
        for (let row = 0; row < 4; row++) {
            const cy = h * (0.22 + row * 0.20);
            const span = w * (0.34 - row * 0.04);
            ctx.beginPath();
            ctx.moveTo(w * 0.5 - span, cy);
            ctx.quadraticCurveTo(w * 0.5 - span * 0.35, cy - 14, w * 0.5, cy + 2);
            ctx.quadraticCurveTo(w * 0.5 + span * 0.35, cy + 16, w * 0.5 + span, cy - 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.lineWidth = 4;
        for (const [rx, ry, rr] of [[0.28, 0.46, 20], [0.72, 0.52, 18], [0.52, 0.72, 22]]) {
            ctx.beginPath();
            ctx.ellipse(w * rx, h * ry, rr * 1.4, rr * 0.65, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tropical_cove;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coast_bedrock) matByName.mat_coast_bedrock.color.set(p.bedrock);
        if (matByName.mat_coast_water) matByName.mat_coast_water.color.set(p.water);
        if (matByName.mat_coast_foam) matByName.mat_coast_foam.color.set(p.foam);
        if (matByName.mat_coast_sand) matByName.mat_coast_sand.color.set(p.sand);
        if (matByName.mat_coast_cliff) matByName.mat_coast_cliff.color.set(p.cliff);
        if (matByName.mat_coast_grass) matByName.mat_coast_grass.color.set(p.grass);
        if (matByName.mat_coast_foliage) matByName.mat_coast_foliage.color.set(p.foliage);
        if (matByName.mat_coast_wood) matByName.mat_coast_wood.color.set(p.wood);
        if (matByName.mat_coast_wood_dark) matByName.mat_coast_wood_dark.color.set(p.woodDark);
        if (matByName.mat_coast_beacon_body) matByName.mat_coast_beacon_body.color.set(p.beaconBody);
        if (matByName.mat_coast_beacon_trim) matByName.mat_coast_beacon_trim.color.set(p.beaconTrim);
        if (matByName.mat_coast_iron) matByName.mat_coast_iron.color.set(p.iron);
        if (matByName.mat_coast_beacon_glow) {
            matByName.mat_coast_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_coast_beacon_glow, g, 0.35);
            setNightEmissive(matByName.mat_coast_beacon_glow, g, 1.60);
        }
    });

    const makeHexPts = (rad, sx = 1.0, sz = 1.0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad * sx, Math.sin(ang) * rad * sz]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const waterGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.waterDepth, 0.010, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('hex_water_surface', waterGeo, matWater));
    waterMesh.position.set(0, -L.waterDepth * 0.5, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    mountSurfaceDecal('hex_water_caustic_decal', waterMesh, matWaterDecal, [0.96, 0.40], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.42],
        conformToSurface: false
    });

    const beachDepth = 0.044;
    const beachGeo = makeBeveledExtrude(makeHexPts(0.68, 1.04, 0.80), beachDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const beachMesh = markNamedPart(makeMesh('hex_beach_shelf', beachGeo, matSand));
    beachMesh.position.set(0, L.beachTopY - beachDepth * 0.5, L.landCenterZ);
    animGroup.add(beachMesh);
    beachGeo.dispose();

    const foamPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = -Math.PI * 0.14 + t * Math.PI * 1.28;
        const fx = Math.cos(ang) * 0.64;
        const fz = L.landCenterZ + Math.sin(ang) * 0.55;
        if (fz > -0.18) foamPts.push([fx, 0.007, fz]);
    }
    const foamGeo = makeTaperedTube(foamPts, 0.016, 18, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    const foamMesh = markNamedPart(makeMesh('hex_shore_foam', foamGeo, matFoam, false));
    animGroup.add(foamMesh);
    foamGeo.dispose();

    let topTierR = 0.58;
    let topTierZ = L.landCenterZ - 0.02;
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = 0.60 - (lv - 1) * 0.095;
        const zTier = L.landCenterZ - 0.02 - (lv - 1) * 0.02;
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier, 1.02, 0.78), L.tierH + 0.018, 0.014, { axis: 'y', bevelSegments: 1 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_cliff_terrace_${lv}`, tGeo, matCliff));
        tMesh.position.set(0, L.beachTopY + (lv - 0.5) * L.tierH - 0.008, zTier);
        animGroup.add(tMesh);
        tGeo.dispose();
        topTierR = rTier;
        topTierZ = zTier;
    }

    const grassGeo = makeBeveledExtrude(makeHexPts(topTierR * 0.92, 1.00, 0.76), L.grassCapH + 0.010, 0.008, { axis: 'y', bevelSegments: 1 });
    const grassMesh = markNamedPart(makeMesh('hex_headland_grass', grassGeo, matGrass));
    grassMesh.position.set(0, L.cliffTopY + L.grassCapH * 0.5 - 0.004, topTierZ);
    animGroup.add(grassMesh);
    grassGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const stackGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));

    const cliffSpots = [
        [-0.36, -0.34, L.topY],
        [0.34, -0.32, L.topY],
        [0.06, -0.52, elevationLevel > 1 ? L.beachTopY + L.tierH : L.beachTopY],
        [-0.48, -0.08, L.beachTopY],
        [0.46, -0.10, L.beachTopY],
        [-0.14, -0.56, L.beachTopY]
    ];
    for (let i = 0; i < featureCount; i++) {
        const [bx, bz, by] = cliffSpots[i % cliffSpots.length];
        const bMesh = makeMesh(`hex_coast_boulder_${i + 1}`, boulderGeo, i % 2 === 0 ? matCliff : matBedrock);
        bMesh.position.set(bx, by + 0.032, bz);
        bMesh.scale.set(1.15 - (i % 2) * 0.18, 0.68 + (i % 3) * 0.14, 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.22, i * 1.15, (rand() - 0.5) * 0.22);
        animGroup.add(bMesh);
    }

    const seaStacks = [[-0.42, 0.38, 1.05], [-0.26, 0.54, 0.82], [0.50, 0.28, 0.76]];
    const stackCount = Math.min(seaStacks.length, Math.max(2, Math.floor(featureCount * 0.6)));
    for (let s = 0; s < stackCount; s++) {
        const [sx, sz, sc] = seaStacks[s];
        const stMesh = makeMesh(`hex_sea_stack_${s + 1}`, stackGeo, matBedrock);
        stMesh.position.set(sx, 0.038 * sc, sz);
        stMesh.scale.set(0.95 * sc, 1.35 * sc, 0.88 * sc);
        stMesh.rotation.set((rand() - 0.5) * 0.18, s * 1.4, (rand() - 0.5) * 0.18);
        animGroup.add(stMesh);
    }

    const pebbles = [[-0.50, 0.16], [-0.18, 0.28], [0.42, 0.12], [0.02, 0.34], [-0.34, 0.46], [0.36, -0.44]];
    for (let p = 0; p < pebbles.length; p++) {
        const [px, pz] = pebbles[p];
        const py = pz > 0.24 ? 0.004 : L.beachTopY - 0.004;
        const peb = makeMesh(`hex_shore_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matCliff : matBedrock);
        peb.position.set(px, py, pz);
        peb.scale.set(1.20, 0.48, 0.92);
        peb.rotation.y = p * 0.95;
        animGroup.add(peb);
    }

    const puffGeo = makeSmoothBlob(0.105, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: 17 });
    const bushGeo = makeSmoothBlob(0.068, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.08, seed: 31 });

    const treeSpots = [
        [0.26, -0.22, L.topY, 1.0],
        [-0.38, -0.18, elevationLevel > 2 ? L.beachTopY + L.tierH : L.topY, 0.86],
        [0.14, -0.38, L.topY, 0.78]
    ];
    const treeCount = featureCount >= 5 ? 3 : 2;
    for (let t = 0; t < treeCount; t++) {
        const [tx, tz, ty, tsc] = treeSpots[t];
        const leanX = t % 2 === 0 ? 0.045 : -0.04;
        const trkPts = [
            [0, -0.02, 0],
            [leanX * 0.45, 0.09 * tsc, 0.015],
            [leanX, 0.18 * tsc, 0.03]
        ];
        const trkGeo = makeTaperedTube(trkPts, [0.026 * tsc, 0.020 * tsc, 0.014 * tsc], 8, 6);
        const trkMesh = makeMesh(`hex_coast_tree_trunk_${t + 1}`, trkGeo, matWoodDark);
        trkMesh.position.set(tx, ty, tz);
        animGroup.add(trkMesh);
        trkGeo.dispose();

        const canMesh = makeMesh(`hex_coast_tree_canopy_${t + 1}`, puffGeo, matFoliage);
        canMesh.position.set(tx + leanX, ty + 0.21 * tsc, tz + 0.03);
        canMesh.scale.setScalar(tsc);
        canMesh.rotation.y = t * 1.3;
        animGroup.add(canMesh);
    }

    for (const [bi, bx, bz, by] of [[1, 0.38, -0.18, L.beachTopY], [2, -0.10, -0.44, L.topY]]) {
        const bsh = makeMesh(`hex_coast_shrub_${bi}`, bushGeo, matFoliage);
        bsh.position.set(bx, by + 0.028, bz);
        bsh.rotation.y = bi * 1.1;
        animGroup.add(bsh);
    }

    if (hasPierAndBeacon) {
        const pierGroup = markNamedPart(makeGroup('hex_timber_pier'));
        const pileGeo = new THREE.CylinderGeometry(0.020, 0.024, 0.14, 7);
        for (const [pi, px, pz] of [
            [1, L.pierX - 0.085, L.pierZStart + 0.06],
            [2, L.pierX + 0.085, L.pierZStart + 0.06],
            [3, L.pierX - 0.085, L.pierZEnd - 0.05],
            [4, L.pierX + 0.085, L.pierZEnd - 0.05]
        ]) {
            const pile = makeMesh(`hex_pier_piling_${pi}`, pileGeo, matWoodDark);
            pile.position.set(px, L.pierY - 0.032, pz);
            pierGroup.add(pile);
        }
        pileGeo.dispose();

        const pierLen = L.pierZEnd - L.pierZStart;
        const beamGeo = makeRoundedBox(0.026, 0.024, pierLen, 0.005, { segments: 1, smoothness: 2.2 });
        for (const [si, sx] of [[1, L.pierX - 0.072], [2, L.pierX + 0.072]]) {
            const beam = makeMesh(`hex_pier_stringer_${si}`, beamGeo, matWoodDark);
            beam.position.set(sx, L.pierY - 0.008, (L.pierZStart + L.pierZEnd) * 0.5);
            pierGroup.add(beam);
        }
        beamGeo.dispose();

        const plankCount = 5;
        const plankGeo = makeRoundedBox(0.21, 0.018, 0.070, 0.004, { segments: 1, smoothness: 2.2 });
        for (let k = 0; k < plankCount; k++) {
            const pz = L.pierZStart + 0.045 + k * ((pierLen - 0.09) / (plankCount - 1));
            const plank = makeMesh(`hex_pier_plank_${k + 1}`, plankGeo, k % 2 === 0 ? matWood : matWoodDark);
            plank.position.set(L.pierX, L.pierY + 0.010, pz);
            plank.rotation.set(0, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.025);
            pierGroup.add(plank);
        }
        plankGeo.dispose();

        const bollardGeo = makeLatheProfile([
            [0, 0], [0.020, 0], [0.018, 0.042], [0.024, 0.048], [0.024, 0.058], [0, 0.062]
        ], 10);
        const bollard = makeMesh('hex_pier_bollard', bollardGeo, matIron);
        bollard.position.set(L.pierX + 0.075, L.pierY + 0.016, L.pierZEnd - 0.045);
        pierGroup.add(bollard);
        bollardGeo.dispose();

        const crateGeo = makeRoundedBox(0.088, 0.072, 0.088, 0.010, { segments: 2, smoothness: 2.3 });
        const crate = makeMesh('hex_pier_crate', crateGeo, matWood);
        crate.position.set(L.pierX - 0.16, L.beachTopY + 0.032, L.pierZStart - 0.02);
        crate.rotation.y = 0.32;
        pierGroup.add(crate);
        crateGeo.dispose();

        animGroup.add(pierGroup);

        const beaconGroup = markNamedPart(makeGroup('hex_harbor_beacon'));
        beaconGroup.position.set(L.beaconX, L.topY - 0.012, L.beaconZ);

        const plinthGeo = makeLatheProfile([
            [0, 0], [0.115, 0], [0.105, 0.042], [0.092, 0.054], [0, 0.054]
        ], 10);
        const plinth = makeMesh('hex_beacon_plinth', plinthGeo, matCliff);
        beaconGroup.add(plinth);
        plinthGeo.dispose();

        const towerGeo = makeLatheProfile([
            [0, 0.044], [0.082, 0.044], [0.064, 0.24], [0.074, 0.252], [0, 0.252]
        ], 12);
        const tower = makeMesh('hex_beacon_tower', towerGeo, matBeaconBody);
        beaconGroup.add(tower);
        towerGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.12], [0.078, 0.12], [0.072, 0.175], [0, 0.175]
        ], 12);
        const band = makeMesh('hex_beacon_stripe', bandGeo, matBeaconTrim);
        beaconGroup.add(band);
        bandGeo.dispose();

        const galleryGeo = makeLatheProfile([
            [0, 0.244], [0.088, 0.244], [0.088, 0.264], [0, 0.264]
        ], 12);
        const gallery = makeMesh('hex_beacon_gallery', galleryGeo, matIron);
        beaconGroup.add(gallery);
        galleryGeo.dispose();

        const lanternGeo = makeLatheProfile([
            [0, 0.258], [0.054, 0.258], [0.054, 0.328], [0, 0.328]
        ], 10);
        const lantern = makeMesh('hex_beacon_lantern_core', lanternGeo, matGlow, false);
        beaconGroup.add(lantern);
        lanternGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0.320], [0.078, 0.320], [0.048, 0.365], [0.014, 0.398], [0, 0.412]
        ], 12);
        const roof = makeMesh('hex_beacon_roof', roofGeo, matBeaconTrim);
        beaconGroup.add(roof);
        roofGeo.dispose();

        animGroup.add(beaconGroup);
    }

    boulderGeo.dispose();
    stackGeo.dispose();
    pebbleGeo.dispose();
    puffGeo.dispose();
    bushGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_coast', type: 'box', parentNode: animGroup, layer: 'terrain' });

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