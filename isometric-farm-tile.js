// Asset: isometric_farm_tile | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: A beautiful Pointy-Top Isometric Hexagon Farm Tile featuring rich soil furrows, asymmetrical fences, and vibrant stylized crops.

export const meta = {
    id: 'isometric_farm_tile',
    name: 'Isometric Farm Tile',
    pack: 'farm',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'farm_zone', 'resource_generator'],
    sceneTags: ['hex', 'tile', 'strategy', 'farm', 'crops', 'soil', 'stylized', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fertile_plains', options: ['fertile_plains', 'golden_autumn', 'frosty_winter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 1, min: 1, max: 4, step: 1 },
        cropDensity: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lush Fertile Plains', values: { colorway: 'fertile_plains', accentColor: '', elevationLevel: 1, cropDensity: 4, hasFence: true, nightMode: false } },
        compact_min: { label: 'Simple Flat Patch', values: { colorway: 'fertile_plains', accentColor: '', elevationLevel: 1, cropDensity: 2, hasFence: false, nightMode: false } },
        grand_max: { label: 'Grand Terraced Orchard', values: { colorway: 'golden_autumn', accentColor: '', elevationLevel: 3, cropDensity: 6, hasFence: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Crop Night', values: { colorway: 'fertile_plains', accentColor: '#00E5FF', elevationLevel: 2, cropDensity: 5, hasFence: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Autumn Ridge', values: { colorway: 'golden_autumn', accentColor: '#FF9E2C', elevationLevel: 2, cropDensity: 3, hasFence: false, nightMode: false } }
    },
    relatedAssets: ['golden_highland_ore_hex', 'golden_medieval_tavern', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fertile_plains', 'golden_autumn', 'frosty_winter'], 'fertile_plains');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 1);
    const cropDensity = clampInt(options.cropDensity, 2, 6, 4);
    const hasFence = options.hasFence !== undefined ? Boolean(options.hasFence) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, cropDensity, hasFence, nightMode });

    const PALETTES = {
        fertile_plains: { bedrock: '#5A3A22', cap: '#56A846', soil: '#47311e', crops: '#8ED13F', glow: '#00E5FF' },
        golden_autumn: { bedrock: '#4E3A2F', cap: '#E2C285', soil: '#3F2C21', crops: '#FF9E2C', glow: '#FF3B6B' },
        frosty_winter: { bedrock: '#485666', cap: '#EEF5FB', soil: '#2E3540', crops: '#B8C4D0', glow: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.fertile_plains;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.14;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({ R: 1.0, skirtDepth: 0.40, tierH, topY });

    const matBedrock = makeMat('mat_farm_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.92, metalness: 0.02 });
    const matCap = makeMat('mat_farm_cap', 'primary_surface', { color: pal.cap, roughness: 0.88, metalness: 0.02 });
    const matSoil = makeMat('mat_farm_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.01 });
    const matCrops = makeMat('mat_farm_crops', 'primary_surface', { color: pal.crops, roughness: 0.76, metalness: 0.03 });
    const matWood = makeMat('mat_farm_wood', 'wood_natural', { color: '#825B3E', roughness: 0.80, metalness: 0.04 });
    const matIron = makeMat('mat_farm_iron', 'metal_hardware', { color: '#555D69', roughness: 0.32, metalness: 0.55 });
    const matGlow = makeMat('mat_farm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fertile_plains;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_farm_bedrock) matByName.mat_farm_bedrock.color.set(p.bedrock);
        if (matByName.mat_farm_cap) matByName.mat_farm_cap.color.set(p.cap);
        if (matByName.mat_farm_soil) matByName.mat_farm_soil.color.set(p.soil);
        if (matByName.mat_farm_crops) matByName.mat_farm_crops.color.set(p.crops);
        if (matByName.mat_farm_glow) {
            matByName.mat_farm_glow.color.set(g);
            setDayEmissive(matByName.mat_farm_glow, g, 0.30);
            setNightEmissive(matByName.mat_farm_glow, g, 1.50);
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

    // 1. Bedrock Skirt
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('farm_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    // 2. Base Grass/Flora Cap
    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('farm_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 3. Terraces (Elevation Levels)
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.14);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`farm_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matBedrock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 4. Furrowed Farmland Soil (Main Centerpiece)
    const soilWidth = L.R * 0.54;
    const soilLength = L.R * 0.54;
    const soilBox = makeBeveledExtrude([
        [-soilWidth, -soilLength],
        [soilWidth, -soilLength],
        [soilWidth, soilLength],
        [-soilWidth, soilLength]
    ], 0.04, 0.008, { axis: 'y', bevelSegments: 1 });
    
    const soilPatch = makeMesh('farm_soil_patch', soilBox, matSoil);
    soilPatch.position.set(0, L.topY + 0.01, 0);
    animGroup.add(soilPatch);
    soilBox.dispose();

    // Farmland Soil Furrows (Batas Tanaman)
    const furrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.04, -0.48],
        [0.04, -0.48],
        [0.04, 0.48],
        [-0.04, 0.48]
    ], 0.015, 0.004, { axis: 'y', bevelSegments: 1 }));

    for (let f = -2; f <= 2; f++) {
        const furrow = makeMesh(`farm_soil_furrow_${f + 2}`, furrowGeo, matSoil);
        furrow.position.set(f * 0.11, L.topY + 0.03, 0);
        animGroup.add(furrow);
    }
    furrowGeo.dispose();

    // 5. Miniature Crops (Gandum/Tanaman)
    const cropGeo = makeSmoothBlob(0.05, { wSeg: 6, hSeg: 5, amp: 0.015, scaleX: 0.7, scaleY: 2.1, scaleZ: 0.7 });
    for (let c = 0; c < cropDensity; c++) {
        const fx = -0.16 + (c % 3) * 0.16;
        const fz = -0.32 + c * 0.15;
        
        // Letak di dalam apothem batas sahaja
        if (Math.abs(fx) <= 0.45 && Math.abs(fz) <= 0.45) {
            const crop = makeMesh(`farm_crop_stalk_${c + 1}`, cropGeo, matCrops);
            crop.position.set(fx, L.topY + 0.04, fz);
            crop.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
            animGroup.add(crop);

            // Elemen malam bercahaya bioluminescent
            if (nightMode || c % 2 === 0) {
                const glowBud = makeMesh(`farm_crop_glow_${c + 1}`, new THREE.SphereGeometry(0.016, 4, 4), matGlow);
                glowBud.position.set(fx + 0.01, L.topY + 0.13, fz + 0.01);
                animGroup.add(glowBud);
            }
        }
    }
    cropGeo.dispose();

    // 6. Asymmetrical Fences
    if (hasFence) {
        const postGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.02, -0.02],
            [0.02, -0.02],
            [0.02, 0.02],
            [-0.02, 0.02]
        ], 0.22, 0.005, { axis: 'y' }));

        const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.01, -0.22],
            [0.01, -0.22],
            [0.01, 0.22],
            [-0.01, 0.22]
        ], 0.025, 0.004, { axis: 'y' }));

        // Fence Group 1: Kiri Belakang (-X, -Z)
        const fenceGroup = makeMesh('fence_group_1', postGeo, matWood);
        fenceGroup.position.set(-0.46, L.topY + 0.10, -0.34);
        fenceGroup.rotation.y = Math.PI / 6;
        animGroup.add(fenceGroup);

        const post2 = makeMesh('fence_post_2', postGeo, matWood);
        post2.position.set(-0.28, L.topY + 0.10, -0.52);
        post2.rotation.y = -Math.PI / 12;
        animGroup.add(post2);

        const rail = makeMesh('fence_rail_1', railGeo, matWood);
        rail.position.set(-0.37, L.topY + 0.14, -0.43);
        rail.rotation.set(Math.PI / 2, 0, Math.PI / 4 + 0.1);
        animGroup.add(rail);

        postGeo.dispose(); railGeo.dispose();
    }

    // 7. Mini Water Barrel & Farm Details (Asymmetric Focal Points)
    const barrelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 8));
    const barrel = makeMesh('farm_water_barrel', barrelGeo, matWood);
    barrel.position.set(0.44, L.topY + 0.07, 0.28);
    barrel.rotation.set(0, 0.2, 0);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const hoopGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.015, 8);
    const ironHoop1 = makeMesh('barrel_iron_1', hoopGeo, matIron);
    ironHoop1.position.set(0.44, L.topY + 0.11, 0.28);
    const ironHoop2 = makeMesh('barrel_iron_2', hoopGeo, matIron);
    ironHoop2.position.set(0.44, L.topY + 0.03, 0.28);
    animGroup.add(ironHoop1, ironHoop2);

    // Irrigation Pipe (Paip Pengairan Miniatur)
    const pipeGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.22, 6);
    const pipe = makeMesh('farm_irrigation_pipe', pipeGeo, matIron);
    pipe.position.set(0.44, L.topY + 0.02, 0.10);
    pipe.rotation.set(Math.PI / 2, 0.3, 0.2);
    animGroup.add(pipe);
    pipeGeo.dispose();

    // 8. Edge Deco (Little Stones/Flora)
    const stoneGeo = makeFaceted(new THREE.DodecahedronGeometry(0.045, 0));
    for (let s = 0; s < 3; s++) {
        const stone = makeMesh(`farm_pebble_${s + 1}`, stoneGeo, matBedrock);
        stone.position.set(-0.52 + s * 0.12, 0.015, 0.42 - s * 0.05);
        stone.scale.set(1.2, 0.6, 0.9);
        animGroup.add(stone);
    }
    stoneGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_farm_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}