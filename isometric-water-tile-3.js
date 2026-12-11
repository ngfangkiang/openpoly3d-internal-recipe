// Asset: isometric_water_tile | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | Grid: 2.0m locked (top-center y=0)

export const meta = {
    id: 'isometric_water_tile',
    name: 'Isometric Water Tile',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_surface', 'isometric_tile'],
    sceneTags: ['water', 'tile', 'isometric', 'river', 'pond', 'modular', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_brook', options: ['azure_brook', 'emerald_lagoon', 'mystic_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.06 },
        bankStyle: { type: 'select', group: 'structure', default: 'corner_bank', options: ['open_water', 'corner_bank', 'dual_banks'] },
        lilyPadCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasSteppingStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Azure Brook Corner',
            values: { colorway: 'azure_brook', accentColor: '', basinDepth: 0.42, bankStyle: 'corner_bank', lilyPadCount: 4, hasSteppingStones: true, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Open Pond',
            values: { colorway: 'azure_brook', accentColor: '', basinDepth: 0.30, bankStyle: 'open_water', lilyPadCount: 2, hasSteppingStones: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Emerald Channel',
            values: { colorway: 'emerald_lagoon', accentColor: '', basinDepth: 0.54, bankStyle: 'dual_banks', lilyPadCount: 6, hasSteppingStones: true, nightMode: false }
        },
        night_or_state: {
            label: 'Twilight Glowing Brook',
            values: { colorway: 'mystic_twilight', accentColor: '#00E5FF', basinDepth: 0.48, bankStyle: 'corner_bank', lilyPadCount: 5, hasSteppingStones: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Clear Twin-Bank Stream',
            values: { colorway: 'emerald_lagoon', accentColor: '#FF9E2C', basinDepth: 0.36, bankStyle: 'dual_banks', lilyPadCount: 0, hasSteppingStones: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_grass_tile', 'wooden_footbridge_2m', 'stone_river_bank_corner', 'cozy_fishing_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_brook', 'emerald_lagoon', 'mystic_twilight'], 'azure_brook');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinDepth = clamp(options.basinDepth, 0.30, 0.54, 0.42);
    const bankStyle = pick(options.bankStyle, ['open_water', 'corner_bank', 'dual_banks'], 'corner_bank');
    const lilyPadCount = clampInt(options.lilyPadCount, 0, 6, 4);
    const hasSteppingStones = options.hasSteppingStones !== undefined ? Boolean(options.hasSteppingStones) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, basinDepth, bankStyle, lilyPadCount, hasSteppingStones, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_brook: {
            bedrock: '#4A525E', soil: '#7A634C', sand: '#C8B08A', stone: '#7A828E',
            grass: '#56A846', lily: '#3B8C5A', lotus: '#FF8A80', wood: '#8B5E34',
            water: '#2CA6DF', waterDeep: '#1B6FA8', foam: '#DDF6FF', metal: '#3A414A', glow: '#FF9E2C'
        },
        emerald_lagoon: {
            bedrock: '#3F4A4C', soil: '#6D5E4A', sand: '#D2BC92', stone: '#6F7B78',
            grass: '#4CA652', lily: '#2E7D5B', lotus: '#FFF6E5', wood: '#7A5230',
            water: '#24B8A8', waterDeep: '#167A78', foam: '#DCFFF8', metal: '#3A4546', glow: '#FF9E2C'
        },
        mystic_twilight: {
            bedrock: '#353848', soil: '#524B5E', sand: '#7D7692', stone: '#646A80',
            grass: '#3E7A6E', lily: '#2E6670', lotus: '#D88CFF', wood: '#5C464E',
            water: '#3388D6', waterDeep: '#1F4B8E', foam: '#CBEBFF', metal: '#323645', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_brook;
    const glowHex = resolveHex(accentColor, pal.glow);

    const waterDepth = clamp(basinDepth * 0.44, 0.14, 0.24, 0.18);
    const soilH = clamp(basinDepth * 0.24, 0.07, 0.14, 0.10);
    const bedrockH = Math.max(0.08, basinDepth - waterDepth - soilH);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        basinDepth,
        waterDepth,
        soilH,
        bedrockH,
        bedTopY: -waterDepth,
        soilBotY: -(waterDepth + soilH),
        bankTopY: 0.085,
        bankGrassH: 0.045,
        smoothness: roleProfile.smoothness || 2.4
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 19,
        colorRamp: [pal.waterDeep, pal.water, pal.foam]
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.basinDepth, 0]
    });
    const matSoil = makeMat('mat_tile_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.basinDepth, 0]
    });
    const matSand = makeMat('mat_tile_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.86, metalness: 0.02, aoYRange: [-L.basinDepth, 0]
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matGrass = makeMat('mat_tile_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02
    });
    const matLily = makeMat('mat_tile_lily', 'primary_surface', {
        color: pal.lily, roughness: 0.46, metalness: 0.04
    });
    const matLotus = makeMat('mat_tile_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.42, metalness: 0.02
    });
    const matWood = makeMat('mat_tile_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_tile_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFoam = makeMat('mat_tile_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.26, metalness: 0.04, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matWaterVol = makeMat('mat_water_volume', 'glass_clear', {
        color: pal.waterDeep, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.56, depthWrite: false, renderOrder: 1, transparentLayer: 'inner'
    });
    const matWaterSurf = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, renderOrder: 2, transparentLayer: 'outer'
    });
    registerMaterialEffect(matWaterSurf, { scrollUV: [0.055, 0.035] });

    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_brook;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_soil) matByName.mat_tile_soil.color.set(p.soil);
        if (matByName.mat_tile_sand) matByName.mat_tile_sand.color.set(p.sand);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_grass) matByName.mat_tile_grass.color.set(p.grass);
        if (matByName.mat_tile_lily) matByName.mat_tile_lily.color.set(p.lily);
        if (matByName.mat_tile_lotus) matByName.mat_tile_lotus.color.set(p.lotus);
        if (matByName.mat_tile_wood) matByName.mat_tile_wood.color.set(p.wood);
        if (matByName.mat_tile_foam) matByName.mat_tile_foam.color.set(p.foam);
        if (matByName.mat_water_volume) matByName.mat_water_volume.color.set(p.waterDeep);
        if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.30);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
    });

    // 1. Primary Strata: Flat-Mating 2.000m x 2.000m Cutaway Base
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.basinDepth + L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const soilGeo = makeRoundedBox(L.tileW, L.soilH, L.tileD, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const soilMesh = markNamedPart(makeMesh('tile_subsoil_stratum', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilBotY + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const bedGeo = makeRoundedBox(L.tileW - 0.008, 0.016, L.tileD - 0.008, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const bedMesh = markNamedPart(makeMesh('tile_riverbed_floor', bedGeo, matSand));
    bedMesh.position.set(0, L.bedTopY + 0.008, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    // 2. Underwater Riverbed Relief: Sandbars, Pebbles & Aquatic Moss
    const barGeo = makeSmoothBlob(0.32, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.45, scaleY: 0.16, scaleZ: 0.92, seed: 11 });
    const barCoords = [[-0.36, 0.28, 0.4], [0.42, -0.34, -0.5], [0.08, 0.48, 0.8]];
    for (let i = 0; i < barCoords.length; i++) {
        const bar = makeMesh(`riverbed_sandbar_${i + 1}`, barGeo, matSand);
        bar.position.set(barCoords[i][0], L.bedTopY + 0.012, barCoords[i][1]);
        bar.rotation.y = barCoords[i][2];
        animGroup.add(bar);
    }
    barGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));
    const pebbleCoords = [
        [-0.58, 0.52, 1.15], [-0.22, -0.46, 0.85], [0.32, 0.62, 1.05], [0.64, 0.18, 0.92],
        [0.14, -0.64, 1.20], [-0.62, -0.14, 0.78], [0.54, -0.52, 0.95], [-0.12, 0.18, 0.82]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, ps] = pebbleCoords[i];
        const peb = makeMesh(`riverbed_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStone : matBedrock);
        peb.position.set(px, L.bedTopY + 0.022 * ps, pz);
        peb.scale.set(ps * 1.12, ps * 0.52, ps * 0.94);
        peb.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.42, scaleZ: 1.05, seed: 31 });
    const mossCoords = [[-0.44, 0.68], [0.52, 0.44], [0.24, -0.26], [-0.30, -0.62]];
    for (let i = 0; i < mossCoords.length; i++) {
        const moss = makeMesh(`riverbed_moss_${i + 1}`, mossGeo, matLily);
        moss.position.set(mossCoords[i][0], L.bedTopY + 0.018, mossCoords[i][1]);
        moss.rotation.y = i * 1.3;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 3. Translucent Cutaway Water Volume & Scrolling Caustic Surface (y = 0)
    const waterVolH = Math.max(0.06, L.waterDepth - 0.024);
    const volGeo = makeRoundedBox(L.tileW - 0.004, waterVolH, L.tileD - 0.004, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const volMesh = markNamedPart(makeMesh('water_volume', volGeo, matWaterVol, false));
    volMesh.position.set(0, L.bedTopY + 0.016 + waterVolH * 0.5, 0);
    volMesh.receiveShadow = false;
    animGroup.add(volMesh);
    volGeo.dispose();

    const surfGeo = makeRoundedBox(L.tileW - 0.004, 0.008, L.tileD - 0.004, 0.002, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const surfMesh = markNamedPart(makeMesh('water_surface', surfGeo, matWaterSurf, false));
    surfMesh.position.set(0, -0.004, 0);
    animGroup.add(surfMesh);
    surfGeo.dispose();

    // Subtle surface foam ripples
    const ripGeo = new THREE.TorusGeometry(0.11, 0.009, 6, 16);
    ripGeo.rotateX(Math.PI * 0.5);
    const ripCoords = [[0.22, 0.34, 1.0], [-0.18, 0.56, 0.78], [0.46, -0.14, 0.88]];
    for (let i = 0; i < ripCoords.length; i++) {
        const rip = makeMesh(`water_ripple_${i + 1}`, ripGeo, matFoam, false);
        rip.position.set(ripCoords[i][0], 0.002, ripCoords[i][1]);
        rip.scale.set(ripCoords[i][2], 1.0, ripCoords[i][2] * 0.86);
        animGroup.add(rip);
    }
    ripGeo.dispose();

    // Helper: Build a reed stalk + cattail head embedded into host
    const buildReedClump = (prefix, baseX, baseZ, baseY) => {
        const offsets = [[0, 0, 0.36, 0.04], [0.055, -0.04, 0.30, -0.05], [-0.045, 0.045, 0.26, 0.03]];
        for (let i = 0; i < offsets.length; i++) {
            const [ox, oz, h, lean] = offsets[i];
            const stalkGeo = makeTaperedTube(
                [[0, -0.03, 0], [lean * 0.4, h * 0.5, -lean * 0.3], [lean, h, -lean * 0.5]],
                [0.012, 0.009, 0.005], 6, 6
            );
            const stalk = makeMesh(`${prefix}_stalk_${i + 1}`, stalkGeo, matGrass);
            stalk.position.set(baseX + ox, baseY, baseZ + oz);
            animGroup.add(stalk);
            stalkGeo.dispose();

            if (i < 2) {
                const headGeo = makeLatheProfile([
                    [0, 0], [0.015, 0.012], [0.018, 0.045], [0.015, 0.078], [0, 0.09]
                ], 8);
                const head = makeMesh(`${prefix}_cattail_${i + 1}`, headGeo, matWood);
                head.position.set(baseX + ox + lean * 0.82, baseY + h * 0.74, baseZ + oz - lean * 0.42);
                animGroup.add(head);
                headGeo.dispose();
            }
        }
    };

    // Helper: Build a miniature riverside stone/wood lantern for night focal accent
    const buildBankLantern = (lx, lz, baseY) => {
        const postGeo = makeRoundedBox(0.064, 0.22, 0.064, 0.010, 1, 2.4);
        const post = markNamedPart(makeMesh('lantern_post', postGeo, matWood));
        post.position.set(lx, baseY + 0.09, lz);
        animGroup.add(post);
        postGeo.dispose();

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042, 0)));
        const core = markNamedPart(makeMesh('lantern_core', coreGeo, matGlow, false));
        core.position.set(lx, baseY + 0.23, lz);
        animGroup.add(core);
        coreGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.068, 0.0], [0.056, 0.024], [0.022, 0.048], [0, 0.058]
        ], 6);
        const cap = makeMesh('lantern_cap', capGeo, matMetal);
        cap.position.set(lx, baseY + 0.265, lz);
        animGroup.add(cap);
        capGeo.dispose();
    };

    // 4. Secondary Structure: Riverbanks (corner_bank | dual_banks) or Open-Water Lantern Buoy
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    if (bankStyle === 'corner_bank') {
        const bankPts = [[-0.985, -0.985], [-0.14, -0.985], [-0.22, -0.64], [-0.46, -0.38], [-0.74, -0.22], [-0.985, -0.14]];
        const bankH = L.waterDepth + L.bankTopY - L.bankGrassH + 0.02;
        const bankStoneGeo = makeBeveledExtrude(bankPts, bankH, 0.014, { axis: 'y', cornerRadius: 0.03, bevelSegments: 1 });
        const bankStone = markNamedPart(makeMesh('corner_bank_stone', bankStoneGeo, matStone));
        bankStone.position.set(0, L.bedTopY - 0.01 + bankH * 0.5, 0);
        animGroup.add(bankStone);
        bankStoneGeo.dispose();

        const grassPts = [[-0.975, -0.975], [-0.18, -0.975], [-0.26, -0.66], [-0.48, -0.41], [-0.75, -0.25], [-0.975, -0.18]];
        const bankGrassGeo = makeBeveledExtrude(grassPts, L.bankGrassH, 0.012, { axis: 'y', cornerRadius: 0.03, bevelSegments: 1 });
        const bankGrass = markNamedPart(makeMesh('corner_bank_grass', bankGrassGeo, matGrass));
        bankGrass.position.set(0, L.bankTopY - L.bankGrassH * 0.5, 0);
        animGroup.add(bankGrass);
        bankGrassGeo.dispose();

        const bCoords = [[-0.78, -0.44, 1.05], [-0.42, -0.78, 0.85], [-0.66, -0.72, 0.72]];
        for (let i = 0; i < bCoords.length; i++) {
            const b = makeMesh(`bank_boulder_${i + 1}`, boulderGeo, matStone);
            b.position.set(bCoords[i][0], L.bankTopY + 0.035 * bCoords[i][2], bCoords[i][1]);
            b.scale.set(bCoords[i][2] * 1.1, bCoords[i][2] * 0.78, bCoords[i][2] * 0.92);
            b.rotation.y = i * 1.1 + 0.3;
            animGroup.add(b);
        }
        buildReedClump('corner_reed', -0.34, -0.58, L.bankTopY - 0.01);
        buildBankLantern(-0.74, -0.76, L.bankTopY - 0.01);
    } else if (bankStyle === 'dual_banks') {
        const bankH = L.waterDepth + L.bankTopY - L.bankGrassH + 0.02;
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const innerX = sgn * 0.52;
            const outerX = sgn * 0.985;
            const pts = sgn < 0
                ? [[outerX, -0.985], [innerX, -0.985], [innerX + 0.06, -0.32], [innerX - 0.04, 0.36], [innerX, 0.985], [outerX, 0.985]]
                : [[innerX, -0.985], [outerX, -0.985], [outerX, 0.985], [innerX, 0.985], [innerX + 0.04, 0.32], [innerX - 0.06, -0.36]];
            const bStoneGeo = makeBeveledExtrude(pts, bankH, 0.014, { axis: 'y', cornerRadius: 0.025, bevelSegments: 1 });
            const bStone = markNamedPart(makeMesh(`bank_stone_${tag}`, bStoneGeo, matStone));
            bStone.position.set(0, L.bedTopY - 0.01 + bankH * 0.5, 0);
            animGroup.add(bStone);
            bStoneGeo.dispose();

            const gInner = sgn * 0.56;
            const gOuter = sgn * 0.975;
            const gPts = sgn < 0
                ? [[gOuter, -0.975], [gInner, -0.975], [gInner + 0.05, -0.32], [gInner - 0.04, 0.36], [gInner, 0.975], [gOuter, 0.975]]
                : [[gInner, -0.975], [gOuter, -0.975], [gOuter, 0.975], [gInner, 0.975], [gInner + 0.04, 0.32], [gInner - 0.05, -0.36]];
            const bGrassGeo = makeBeveledExtrude(gPts, L.bankGrassH, 0.012, { axis: 'y', cornerRadius: 0.025, bevelSegments: 1 });
            const bGrass = markNamedPart(makeMesh(`bank_grass_${tag}`, bGrassGeo, matGrass));
            bGrass.position.set(0, L.bankTopY - L.bankGrassH * 0.5, 0);
            animGroup.add(bGrass);
            bGrassGeo.dispose();

            for (const [bi, bz, bs] of [[1, -0.54, 0.95], [2, 0.46, 0.80]]) {
                const b = makeMesh(`bank_boulder_${tag}_${bi}`, boulderGeo, matStone);
                b.position.set(sgn * 0.78, L.bankTopY + 0.032 * bs, bz);
                b.scale.set(bs * 1.08, bs * 0.74, bs * 0.92);
                b.rotation.y = bi * 1.4 + sgn * 0.4;
                animGroup.add(b);
            }
        }
        buildReedClump('bank_reed_l', -0.68, 0.12, L.bankTopY - 0.01);
        buildReedClump('bank_reed_r', 0.68, -0.18, L.bankTopY - 0.01);
        buildBankLantern(-0.76, -0.66, L.bankTopY - 0.01);
    } else {
        // Open-water anchored stone-and-timber lantern buoy (embedded into riverbed)
        const pillarH = L.waterDepth + 0.06;
        const pillarGeo = makeRoundedBox(0.14, pillarH, 0.14, 0.018, 1, 2.4);
        const pillar = markNamedPart(makeMesh('buoy_stone_plinth', pillarGeo, matStone));
        pillar.position.set(-0.56, L.bedTopY - 0.01 + pillarH * 0.5, -0.56);
        animGroup.add(pillar);
        pillarGeo.dispose();
        buildBankLantern(-0.56, -0.56, 0.04);
    }
    boulderGeo.dispose();

    // 5. Tertiary Surface Features: Mossy Stepping Stones & Water-Line Collars
    if (hasSteppingStones) {
        const stoneSlots = bankStyle === 'dual_banks'
            ? [[-0.24, -0.18, 0.19, 0.036], [0.02, 0.06, 0.21, 0.042], [0.26, 0.24, 0.18, 0.034]]
            : [[-0.24, 0.16, 0.21, 0.040], [0.14, 0.02, 0.22, 0.044], [0.46, -0.24, 0.19, 0.036]];
        for (let i = 0; i < stoneSlots.length; i++) {
            const [sx, sz, sRad, topRise] = stoneSlots[i];
            const pts = [];
            for (let k = 0; k < 7; k++) {
                const a = (k / 7) * Math.PI * 2 + i * 0.6;
                const r = sRad * (0.86 + (k % 2) * 0.18);
                pts.push([Math.cos(a) * r, Math.sin(a) * r]);
            }
            const totalH = L.waterDepth + topRise + 0.02;
            const stGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, totalH, 0.016, { axis: 'y', cornerRadius: 0.028, bevelSegments: 1 }));
            const stMesh = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, stGeo, matStone));
            stMesh.position.set(sx, L.bedTopY - 0.01 + totalH * 0.5, sz);
            animGroup.add(stMesh);
            stGeo.dispose();

            const collarGeo = new THREE.TorusGeometry(sRad * 1.04, 0.012, 6, 16);
            collarGeo.rotateX(Math.PI * 0.5);
            const collar = makeMesh(`stepping_foam_${i + 1}`, collarGeo, matFoam, false);
            collar.position.set(sx, 0.003, sz);
            animGroup.add(collar);
            collarGeo.dispose();
        }
    }

    // 6. Floating Lily Pads & Sculpted Lotus Blossoms
    const makeLilyGeo = (rad) => {
        const pts = [[0, 0]];
        const segs = 12;
        const startA = 0.26;
        const endA = Math.PI * 2 - 0.26;
        for (let k = 0; k <= segs; k++) {
            const a = startA + (k / segs) * (endA - startA);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return makeBeveledExtrude(pts, 0.014, 0.004, { axis: 'y', bevelSegments: 1 });
    };

    const lilyCoords = bankStyle === 'dual_banks'
        ? [[0.14, -0.58, 0.14], [-0.18, 0.54, 0.13], [0.22, 0.68, 0.11], [-0.22, -0.68, 0.12], [0.06, -0.34, 0.10], [-0.08, 0.34, 0.11]]
        : [[0.56, 0.42, 0.15], [0.34, 0.64, 0.13], [-0.52, 0.58, 0.14], [0.64, -0.58, 0.12], [-0.36, 0.72, 0.11], [0.22, -0.62, 0.12]];

    const petalGeo = makeSmoothBlob(0.032, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.68, scaleY: 1.35, scaleZ: 0.52, seed: 47 });
    const stamenGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));

    for (let i = 0; i < lilyPadCount; i++) {
        const [lx, lz, lRad] = lilyCoords[i];
        const padGeo = makeLilyGeo(lRad);
        const pad = makeMesh(`lily_pad_${i + 1}`, padGeo, matLily);
        pad.position.set(lx, 0.004, lz);
        pad.rotation.y = i * 1.18 + 0.4;
        animGroup.add(pad);
        padGeo.dispose();

        if (i < 2) {
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2 + i * 0.5;
                const petal = makeMesh(`lotus_petal_${i + 1}_${p + 1}`, petalGeo, matLotus);
                petal.position.set(lx + Math.cos(pa) * 0.028, 0.026, lz + Math.sin(pa) * 0.028);
                petal.rotation.set(Math.sin(pa) * 0.42, pa, -Math.cos(pa) * 0.42);
                animGroup.add(petal);
            }
            const core = makeMesh(`lotus_core_${i + 1}`, stamenGeo, matGlow, false);
            core.position.set(lx, 0.034, lz);
            animGroup.add(core);
        }
    }
    petalGeo.dispose();
    stamenGeo.dispose();

    // 7. Standard 2m Modular Snap Sockets & Analytical Terrain Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_isometric_water_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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