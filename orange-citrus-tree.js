// Asset: orange_citrus_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Standalone vinyl-chibi orchard citrus tree with branching trunk, layered cloud-puff canopies, glossy oranges, blossoms & asymmetric harvest props.
export const meta = {
    id: 'orange_citrus_tree',
    name: 'Orange Citrus Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'harvestable_fruit', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'orange', 'citrus', 'orchard', 'fruit', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_ripe', options: ['summer_ripe', 'spring_blossom', 'autumn_tangerine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.9, step: 0.1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHarvestBasket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Summer Citrus Grove', values: { season: 'summer_ripe', accentColor: '', trunkHeight: 2.3, foliageSpread: 1.0, canopyTiers: 2, hasHarvestBasket: true, nightMode: false } },
        compact_min: { label: 'Young Sapling', values: { season: 'spring_blossom', accentColor: '', trunkHeight: 1.8, foliageSpread: 0.8, canopyTiers: 1, hasHarvestBasket: false, nightMode: false } },
        grand_max: { label: 'Grand Orchard Tree', values: { season: 'summer_ripe', accentColor: '', trunkHeight: 2.9, foliageSpread: 1.25, canopyTiers: 3, hasHarvestBasket: true, nightMode: false } },
        night_or_state: { label: 'Lantern Harvest Night', values: { season: 'autumn_tangerine', accentColor: '#FF9E2C', trunkHeight: 2.4, foliageSpread: 1.05, canopyTiers: 2, hasHarvestBasket: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Blossom Crown', values: { season: 'spring_blossom', accentColor: '#FFBE42', trunkHeight: 2.6, foliageSpread: 1.15, canopyTiers: 3, hasHarvestBasket: false, nightMode: false } }
    },
    relatedAssets: ['wooden_fruit_crate', 'orchard_stone_well', 'rustic_garden_fence', 'honeybee_hive_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_ripe', 'spring_blossom', 'autumn_tangerine'], 'summer_ripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.8, 2.9, 2.3);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasHarvestBasket = options.hasHarvestBasket !== undefined ? Boolean(options.hasHarvestBasket) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasHarvestBasket, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        summer_ripe: {
            bark: '#7B5133', foliageMain: '#2F7D3E', foliageLight: '#4CA64C',
            fruit: '#F5821F', blossom: '#FFF6E5', grass: '#56A846',
            soil: '#7C5A3E', stone: '#868E96', glow: '#FF9E2C'
        },
        spring_blossom: {
            bark: '#845939', foliageMain: '#3B8F47', foliageLight: '#63BA58',
            fruit: '#FA9B2E', blossom: '#FFFDF5', grass: '#64B84E',
            soil: '#78573B', stone: '#8D959E', glow: '#FFBE42'
        },
        autumn_tangerine: {
            bark: '#6A442A', foliageMain: '#386E34', foliageLight: '#5C8D3E',
            fruit: '#E85D1A', blossom: '#FFEBD2', grass: '#6C9B3E',
            soil: '#6E4F35', stone: '#7C838B', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_ripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rPlinth: 1.58 * (0.9 + foliageSpread * 0.1),
        plinthH: 0.22,
        turfH: 0.16,
        turfTopY: 0.28,
        trunkH: trunkHeight,
        rTrunk: 0.24 * (0.88 + (trunkHeight / 2.3) * 0.12),
        rCanopyBase: 0.88 * foliageSpread,
        rOrange: 0.115,
        rBasket: 0.28,
        basketH: 0.34,
        canopyTiers,
        hasHarvestBasket: hasHarvestBasket ? 1 : 0
    });

    const matSoil = makeMat('mat_citrus_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.52
    });
    const matGrass = makeMat('mat_citrus_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoBottom: 0.56
    });
    const matStone = makeMat('mat_citrus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_citrus_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCanopyMain = makeMat('mat_citrus_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.48, metalness: 0.02, aoBottom: 0.55
    });
    const matCanopyLight = makeMat('mat_citrus_foliage_light', 'primary_surface', {
        color: pal.foliageLight, roughness: 0.44, metalness: 0.02, aoBottom: 0.62
    });
    const matFruit = makeMat('mat_citrus_orange', 'organic_skin', {
        color: pal.fruit, roughness: 0.24, metalness: 0.02, clearcoat: 0.38, clearcoatRoughness: 0.22
    });
    const matCalyx = makeMat('mat_citrus_calyx', 'secondary_trim', {
        color: '#25592E', roughness: 0.62, metalness: 0.02
    });
    const matBlossom = makeMat('mat_citrus_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.02
    });
    const matStamen = makeMat('mat_citrus_stamen', 'secondary_trim', {
        color: '#F4C430', roughness: 0.42, metalness: 0.04
    });
    const matBasket = makeMat('mat_citrus_basket', 'wood_natural', {
        color: '#B8894F', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWoodProp = makeMat('mat_citrus_wood_prop', 'wood_natural', {
        color: '#8D5F36', roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_citrus_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_citrus_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 19, baseColor: '#3B7D34', tipColor: '#76C252'
    });
    const matGrassTuft = makeMat('mat_citrus_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, transparent: false,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_ripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citrus_bark) matByName.mat_citrus_bark.color.set(p.bark);
        if (matByName.mat_citrus_foliage_main) matByName.mat_citrus_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_citrus_foliage_light) matByName.mat_citrus_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_citrus_orange) matByName.mat_citrus_orange.color.set(p.fruit);
        if (matByName.mat_citrus_blossom) matByName.mat_citrus_blossom.color.set(p.blossom);
        if (matByName.mat_citrus_grass) matByName.mat_citrus_grass.color.set(p.grass);
        if (matByName.mat_citrus_soil) matByName.mat_citrus_soil.color.set(p.soil);
        if (matByName.mat_citrus_lantern_glow) {
            matByName.mat_citrus_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_citrus_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_citrus_lantern_glow, g, 1.55);
        }
    });

    // 1. Miniature Toy-Diorama Plinth & Turf Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.05],
        [L.rPlinth * 0.98, L.plinthH - 0.03],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('citrus_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const turfGeo = makeSmoothBlob(L.rPlinth * 0.90, {
        wSeg: 18, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 11
    });
    const turfMesh = markNamedPart(makeMesh('citrus_turf_mound', turfGeo, matGrass));
    turfMesh.position.set(0, L.plinthH - 0.02, 0);
    animGroup.add(turfMesh);

    const stoneConfigs = [
        [1, -0.82, 0.62, 0.18, 0.62, 0.92],
        [2, 0.94, -0.58, 0.21, 0.56, 0.85],
        [3, -0.52, -0.92, 0.16, 0.68, 1.05],
        [4, 0.42, 0.96, 0.14, 0.58, 0.90]
    ];
    for (const [si, sx, sz, rStone, syScale, szScale] of stoneConfigs) {
        const sGeo = makeSmoothBlob(rStone, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: syScale, scaleZ: szScale, seed: 30 + si });
        const stone = makeMesh(`orchard_stone_${si}`, sGeo, matStone);
        stone.position.set(sx * (L.rPlinth / 1.58), L.turfTopY - rStone * syScale * 0.35, sz * (L.rPlinth / 1.58));
        stone.rotation.y = rand() * Math.PI * 2;
        animGroup.add(stone);
    }

    // 2. Branching Bark Trunk with 1.65x Root Flare
    const tree = makeBranchingTree('citrus_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    const trunkBaseY = L.turfTopY - 0.08;
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Grounded Understory Grass Clumps around flared roots
    const clumpPositions = [
        [-0.46, 0.36],
        [0.52, -0.34],
        [-0.38, -0.52],
        [0.18, 0.54]
    ];
    for (let ci = 0; ci < clumpPositions.length; ci++) {
        const [gx, gz] = clumpPositions[ci];
        const clump = makeGroundFoliageClump(`citrus_grass_clump_${ci + 1}`, matGrassTuft, {
            blades: 6, width: 0.24, height: 0.26, tiltDeg: 28, shadow: false
        });
        clump.position.set(gx, L.turfTopY - 0.02, gz);
        clump.rotation.y = ci * 1.4 + 0.3;
        animGroup.add(clump);
    }

    // 3. Layered Cloud-Puff Vinyl Canopies
    const canopyCenterY = trunkBaseY + tree.canopyCenter[1];
    const canopyCenterX = tree.canopyCenter[0];
    const canopyCenterZ = tree.canopyCenter[2];

    const puffSpecs = [
        { name: 'citrus_canopy_core', dx: 0.0, dy: 0.14, dz: 0.0, r: L.rCanopyBase * 1.04, sx: 1.12, sy: 0.84, sz: 1.08, mat: matCanopyMain, tier: 1 },
        { name: 'citrus_canopy_front_l', dx: 0.64 * foliageSpread, dy: -0.08, dz: 0.52 * foliageSpread, r: L.rCanopyBase * 0.78, sx: 1.08, sy: 0.82, sz: 1.04, mat: matCanopyLight, tier: 1 },
        { name: 'citrus_canopy_front_r', dx: -0.62 * foliageSpread, dy: -0.04, dz: 0.54 * foliageSpread, r: L.rCanopyBase * 0.76, sx: 1.06, sy: 0.84, sz: 1.06, mat: matCanopyMain, tier: 1 },
        { name: 'citrus_canopy_back_l', dx: 0.58 * foliageSpread, dy: -0.02, dz: -0.56 * foliageSpread, r: L.rCanopyBase * 0.78, sx: 1.10, sy: 0.82, sz: 1.05, mat: matCanopyMain, tier: 1 },
        { name: 'citrus_canopy_back_r', dx: -0.60 * foliageSpread, dy: -0.06, dz: -0.52 * foliageSpread, r: L.rCanopyBase * 0.74, sx: 1.05, sy: 0.85, sz: 1.08, mat: matCanopyLight, tier: 1 },
        { name: 'citrus_canopy_crown_top', dx: 0.08 * foliageSpread, dy: 0.68 * foliageSpread, dz: 0.04 * foliageSpread, r: L.rCanopyBase * 0.72, sx: 1.10, sy: 0.80, sz: 1.06, mat: matCanopyLight, tier: 2 },
        { name: 'citrus_canopy_side_l', dx: 0.88 * foliageSpread, dy: 0.22 * foliageSpread, dz: -0.06 * foliageSpread, r: L.rCanopyBase * 0.62, sx: 1.04, sy: 0.84, sz: 1.08, mat: matCanopyMain, tier: 2 },
        { name: 'citrus_canopy_side_r', dx: -0.84 * foliageSpread, dy: 0.28 * foliageSpread, dz: 0.08 * foliageSpread, r: L.rCanopyBase * 0.60, sx: 1.06, sy: 0.82, sz: 1.02, mat: matCanopyLight, tier: 3 },
        { name: 'citrus_canopy_peak', dx: -0.10 * foliageSpread, dy: 1.06 * foliageSpread, dz: -0.08 * foliageSpread, r: L.rCanopyBase * 0.52, sx: 1.05, sy: 0.82, sz: 1.05, mat: matCanopyLight, tier: 3 }
    ];

    const activePuffs = [];
    let canopyTopY = canopyCenterY + L.rCanopyBase * 0.84;
    for (let pi = 0; pi < puffSpecs.length; pi++) {
        const ps = puffSpecs[pi];
        if (ps.tier > canopyTiers) continue;
        const pGeo = makeSmoothBlob(ps.r, {
            wSeg: 14, hSeg: 10, amp: 0.085, freq: 2.3,
            scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: 100 + pi * 7
        });
        const puff = makeMesh(ps.name, pGeo, ps.mat);
        const px = canopyCenterX + ps.dx;
        const py = canopyCenterY + ps.dy;
        const pz = canopyCenterZ + ps.dz;
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        if (pi === 0) markNamedPart(puff);
        animGroup.add(puff);
        activePuffs.push({ x: px, y: py, z: pz, rx: ps.r * ps.sx, ry: ps.r * ps.sy, rz: ps.r * ps.sz, tier: ps.tier });
        canopyTopY = Math.max(canopyTopY, py + ps.r * ps.sy);
    }

    // 4. Sculpted Glossy Oranges & Citrus Blossoms across all 360°
    const orangeGeo = makeLatheProfile([
        [0, -L.rOrange * 0.88],
        [L.rOrange * 0.58, -L.rOrange * 0.78],
        [L.rOrange * 0.96, -L.rOrange * 0.34],
        [L.rOrange * 1.02, 0.0],
        [L.rOrange * 0.94, L.rOrange * 0.42],
        [L.rOrange * 0.52, L.rOrange * 0.80],
        [0, L.rOrange * 0.86]
    ], 12);
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [L.rOrange * 0.32, 0.005],
        [L.rOrange * 0.24, 0.028],
        [L.rOrange * 0.08, 0.046],
        [0, 0.052]
    ], 6);

    const fruitAnchors = [
        [1, 0.35, 0.15, 0.88, 1],
        [1, -0.25, -0.35, 0.84, 1],
        [2, -0.45, 0.10, 0.86, 1],
        [2, 0.20, -0.38, 0.82, 1],
        [3, 0.55, 0.08, -0.78, 1],
        [3, -0.15, -0.32, -0.84, 1],
        [4, -0.52, 0.12, -0.80, 1],
        [4, 0.18, -0.34, -0.82, 1],
        [0, 0.05, -0.56, 0.78, 1],
        [0, -0.18, -0.52, -0.76, 1],
        [5, 0.62, 0.38, 0.52, 2],
        [5, -0.58, 0.42, 0.48, 2],
        [5, 0.12, 0.56, -0.68, 2],
        [6, 0.82, 0.12, 0.36, 2],
        [6, 0.76, -0.22, -0.42, 2],
        [7, -0.82, 0.16, 0.38, 3],
        [7, -0.74, -0.18, -0.46, 3],
        [8, 0.32, 0.54, 0.56, 3]
    ];

    let fruitCount = 0;
    for (const [puffIdx, nx, ny, nz, reqTier] of fruitAnchors) {
        if (reqTier > canopyTiers || puffIdx >= activePuffs.length) continue;
        fruitCount++;
        const pf = activePuffs[puffIdx];
        const len = Math.hypot(nx, ny, nz) || 1;
        const ux = nx / len, uy = ny / len, uz = nz / len;
        const fx = pf.x + ux * (pf.rx * 0.90);
        const fy = pf.y + uy * (pf.ry * 0.90);
        const fz = pf.z + uz * (pf.rz * 0.90);
        const fScale = 0.88 + rand() * 0.24;

        const orange = makeMesh(`citrus_orange_${fruitCount}`, orangeGeo, matFruit);
        orange.position.set(fx, fy, fz);
        orange.scale.setScalar(fScale);
        orange.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        if (fruitCount === 1) markNamedPart(orange);
        animGroup.add(orange);

        const calyx = makeMesh(`citrus_calyx_${fruitCount}`, calyxGeo, matCalyx, false);
        calyx.position.set(fx, fy + L.rOrange * 0.82 * fScale, fz);
        calyx.scale.setScalar(fScale);
        animGroup.add(calyx);
    }

    // Citrus Blossoms tucked into outer foliage
    const blossomGeo = makeSmoothBlob(0.065, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 77 });
    const stamenGeo = makeSmoothBlob(0.026, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0, seed: 88 });
    const blossomAnchors = [
        [1, 0.65, 0.42, 0.62, 1],
        [2, -0.68, 0.36, 0.60, 1],
        [3, 0.60, 0.34, -0.68, 1],
        [4, -0.64, 0.32, -0.66, 1],
        [5, 0.42, 0.66, 0.54, 2],
        [5, -0.38, 0.68, -0.52, 2],
        [6, 0.84, 0.44, -0.18, 2],
        [7, -0.84, 0.40, 0.24, 3]
    ];
    let blossomIdx = 0;
    for (const [puffIdx, nx, ny, nz, reqTier] of blossomAnchors) {
        if (reqTier > canopyTiers || puffIdx >= activePuffs.length) continue;
        blossomIdx++;
        const pf = activePuffs[puffIdx];
        const len = Math.hypot(nx, ny, nz) || 1;
        const ux = nx / len, uy = ny / len, uz = nz / len;
        const bx = pf.x + ux * (pf.rx * 0.95);
        const by = pf.y + uy * (pf.ry * 0.95);
        const bz = pf.z + uz * (pf.rz * 0.95);
        const bl = makeMesh(`citrus_blossom_${blossomIdx}`, blossomGeo, matBlossom, false);
        bl.position.set(bx, by, bz);
        bl.lookAt(bx + ux, by + uy, bz + uz);
        bl.rotateX(Math.PI * 0.5);
        animGroup.add(bl);

        const st = makeMesh(`citrus_stamen_${blossomIdx}`, stamenGeo, matStamen, false);
        st.position.set(bx + ux * 0.025, by + uy * 0.025, bz + uz * 0.025);
        animGroup.add(st);
    }
    blossomGeo.dispose();
    stamenGeo.dispose();

    // 5. Hero Asymmetric Orchard Props (Basket, Ladder, Lantern & Signpost)
    if (hasHarvestBasket) {
        // Woven Harvest Basket seated strictly inside plinth footprint
        const basketX = -0.66 * (L.rPlinth / 1.58);
        const basketZ = 0.64 * (L.rPlinth / 1.58);
        const basketY = L.turfTopY - 0.02;
        const basketGeo = makeLatheProfile([
            [0, 0],
            [L.rBasket * 0.78, 0],
            [L.rBasket * 0.96, L.basketH * 0.55],
            [L.rBasket * 1.04, L.basketH * 0.92],
            [L.rBasket * 0.96, L.basketH],
            [L.rBasket * 0.84, L.basketH],
            [L.rBasket * 0.80, L.basketH * 0.72],
            [0, L.basketH * 0.68]
        ], 16);
        const basketMesh = markNamedPart(makeMesh('orchard_harvest_basket', basketGeo, matBasket));
        basketMesh.position.set(basketX, basketY, basketZ);
        animGroup.add(basketMesh);

        const basketFruitOffsets = [
            [0.0, 0.06, 0.0],
            [0.10, 0.01, 0.06],
            [-0.10, 0.01, 0.05],
            [0.04, 0.01, -0.10],
            [-0.08, 0.00, -0.07]
        ];
        for (let bfi = 0; bfi < basketFruitOffsets.length; bfi++) {
            const [ox, oy, oz] = basketFruitOffsets[bfi];
            const bf = makeMesh(`basket_orange_${bfi + 1}`, orangeGeo, matFruit);
            bf.position.set(basketX + ox, basketY + L.basketH * 0.84 + oy, basketZ + oz);
            bf.scale.setScalar(0.84);
            animGroup.add(bf);
        }

        // Wooden Orchard Ladder leaning against trunk/canopy on +X side
        const ladBotX = 0.92 * (L.rPlinth / 1.58);
        const ladBotZ = 0.24;
        const ladTopX = 0.28;
        const ladTopZ = 0.14;
        const ladTopY = Math.min(L.trunkH * 0.92 + trunkBaseY, canopyCenterY - 0.12);
        const ladHalfW = 0.17;
        for (const [ri, dz] of [[-1, -ladHalfW], [1, ladHalfW]]) {
            makeStrutBetween(
                `orchard_ladder_rail_${ri > 0 ? 'f' : 'b'}`,
                [ladBotX, L.turfTopY - 0.02, ladBotZ + dz],
                [ladTopX, ladTopY, ladTopZ + dz],
                0.028, matWoodProp, { parent: animGroup, embed: 0.03 }
            );
        }
        const rungCount = 4;
        for (let rk = 1; rk <= rungCount; rk++) {
            const t = rk / (rungCount + 1);
            const rx = ladBotX + (ladTopX - ladBotX) * t;
            const ry = (L.turfTopY - 0.02) + (ladTopY - (L.turfTopY - 0.02)) * t;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
            makeStrutBetween(
                `orchard_ladder_rung_${rk}`,
                [rx, ry, rz - ladHalfW],
                [rx, ry, rz + ladHalfW],
                0.020, matWoodProp, { parent: animGroup, embed: 0.02 }
            );
        }

        // Hanging Orchard Lantern suspended from lower left branch/canopy
        const lanX = 0.62 * foliageSpread;
        const lanTopY = canopyCenterY - L.rCanopyBase * 0.42;
        const lanZ = 0.56 * foliageSpread;
        makeStrutBetween('lantern_hang_chain', [lanX, lanTopY + 0.16, lanZ], [lanX, lanTopY - 0.16, lanZ], 0.012, matBrass, { parent: animGroup, embed: 0.02 });
        const lanCap = makeMesh('orchard_lantern_cap', makeLatheProfile([
            [0, 0], [0.11, 0], [0.09, 0.05], [0.03, 0.09], [0, 0.10]
        ], 10), matBrass);
        lanCap.position.set(lanX, lanTopY - 0.22, lanZ);
        const lanCore = markNamedPart(makeMesh('orchard_lantern_core', makeLatheProfile([
            [0, -0.09], [0.072, -0.08], [0.086, 0.0], [0.072, 0.08], [0, 0.09]
        ], 10), matLanternGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.30, lanZ);
        const lanBase = makeMesh('orchard_lantern_base', makeLatheProfile([
            [0, 0], [0.06, 0], [0.095, 0.035], [0.085, 0.05], [0, 0.05]
        ], 10), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.42, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        // Wooden Orchard Signpost Plaque (front-left, clamped inside plinth)
        const signX = 0.56 * (L.rPlinth / 1.58);
        const signZ = 0.78 * (L.rPlinth / 1.58);
        const signPost = makeMesh('orchard_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.66, 0.08, 0.015, 1, 2.5)), matWoodProp);
        signPost.position.set(signX, L.turfTopY + 0.29, signZ);
        const signBoard = markNamedPart(makeMesh('orchard_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.34, 0.055, 0.014, 2, 2.5)), matWoodProp));
        signBoard.position.set(signX, L.turfTopY + 0.58, signZ + 0.035);
        signBoard.rotation.y = 0.24;
        animGroup.add(signPost, signBoard);

        const signDecalMat = makeCanvasDecal('mat_orchard_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5E7CE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#F5821F';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.22, h * 0.5, h * 0.26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#2F7D3E';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.27, h * 0.24, 26, 12, -0.5, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2E16';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CITRUS', w * 0.65, h * 0.38, w * 0.54);
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.fillStyle = '#B85314';
            ctx2d.fillText('GROVE', w * 0.65, h * 0.68, w * 0.54);
        }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });
        mountSurfaceDecal('orchard_sign_face', signBoard, signDecalMat, [0.48, 0.26], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    orangeGeo.dispose();
    calyxGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.turfTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('familiar_perch', animGroup, [canopyCenterX, canopyTopY + 0.02, canopyCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_citrus_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.48, 0],
        radius: L.rTrunk * 1.35,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_citrus_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [canopyCenterX, canopyCenterY + 0.12 * foliageSpread, canopyCenterZ],
        radius: L.rCanopyBase * (canopyTiers >= 2 ? 1.38 : 1.18),
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}