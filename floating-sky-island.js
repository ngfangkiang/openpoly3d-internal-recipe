// Asset: floating_sky_island | Pack: sky_backdrop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Floating Sky Island Diorama (Tapered Rock Spire + Branching Cloud-Puff Tree + Optional Shrine/Pier & Waterfall/Crystals)

export const meta = {
    id: 'floating_sky_island',
    name: 'Floating Sky Island',
    pack: 'sky_backdrop',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_platform', 'night_glow', 'equippable_sockets'],
    sceneTags: ['floating_island', 'sky_island', 'fantasy', 'nature', 'waterfall', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_sky', options: ['emerald_sky', 'autumn_citadel', 'crystal_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandRadius: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.1, step: 0.25 },
        hasShrineAndBridge: { type: 'boolean', group: 'structure', default: true },
        hasWaterfallAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Sky Haven',
            values: { colorway: 'emerald_sky', accentColor: '', islandRadius: 2.6, hasShrineAndBridge: true, hasWaterfallAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sky Islet',
            values: { colorway: 'emerald_sky', accentColor: '', islandRadius: 2.1, hasShrineAndBridge: false, hasWaterfallAndCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Autumn Citadel Isle',
            values: { colorway: 'autumn_citadel', accentColor: '', islandRadius: 3.1, hasShrineAndBridge: true, hasWaterfallAndCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Crystal Isle',
            values: { colorway: 'crystal_twilight', accentColor: '#00E5FF', islandRadius: 2.85, hasShrineAndBridge: true, hasWaterfallAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Cascade Isle',
            values: { colorway: 'autumn_citadel', accentColor: '#FF9E2C', islandRadius: 2.6, hasShrineAndBridge: false, hasWaterfallAndCrystals: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sky_island_arch_bridge', 'floating_rune_obelisk', 'cloud_harbor_dock', 'sky_waterfall_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeFlaredRoof, makeBranchingTree,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        inferWorldTerrainRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_sky', 'autumn_citadel', 'crystal_twilight'], 'emerald_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandRadius = clamp(options.islandRadius, 2.1, 3.1, 2.6);
    const hasShrineAndBridge = options.hasShrineAndBridge !== undefined ? Boolean(options.hasShrineAndBridge) : true;
    const hasWaterfallAndCrystals = options.hasWaterfallAndCrystals !== undefined ? Boolean(options.hasWaterfallAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, islandRadius, hasShrineAndBridge, hasWaterfallAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_sky: {
            rock: '#7B818C', rockDark: '#565C66', grass: '#56A846',
            foliage: '#3D8E45', foliageLight: '#73C257', bark: '#6E4726',
            wood: '#9C6B3F', stoneTrim: '#B5BCC4', blossom: '#FF8A80',
            water: '#52C7F2', glow: '#00E5FF', roof: '#3D5D78'
        },
        autumn_citadel: {
            rock: '#867B72', rockDark: '#5E554E', grass: '#8CA344',
            foliage: '#D46B34', foliageLight: '#EDA340', bark: '#5C3B24',
            wood: '#8F5D34', stoneTrim: '#C9BEA8', blossom: '#FFF2B2',
            water: '#62BBD9', glow: '#FF9E2C', roof: '#8E3B3B'
        },
        crystal_twilight: {
            rock: '#63697D', rockDark: '#424759', grass: '#418B7A',
            foliage: '#3A7D8C', foliageLight: '#68B2B8', bark: '#4F3D4B',
            wood: '#7A5B52', stoneTrim: '#A9B2C9', blossom: '#FF70A6',
            water: '#4DA6FF', glow: '#00E5FF', roof: '#4A4E82'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rIsland = islandRadius * S;
    const spireH = 2.85 * S;
    const turfThick = 0.42 * S;
    const plateauY = spireH + turfThick - 0.08 * S;

    const L = strictLayout({
        S,
        rIsland,
        spireH,
        turfThick,
        plateauY,
        treeX: -rIsland * 0.34,
        treeZ: -rIsland * 0.24,
        treeH: 1.95 * S,
        rTrunk: 0.24 * S,
        shrineX: rIsland * 0.26,
        shrineZ: -rIsland * 0.14,
        shrineW: 1.24 * S,
        shrineH: 1.42 * S,
        pondX: rIsland * 0.42,
        pondZ: rIsland * 0.36,
        rPond: 0.62 * S,
        corePivotY: 0.52 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matRock = makeMat('mat_island_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02 });
    const matRockDark = makeMat('mat_island_rock_dark', 'stone_mineral', { color: pal.rockDark, roughness: 0.90, metalness: 0.02 });
    const matStoneTrim = makeMat('mat_island_stone_trim', 'stone_mineral', { color: pal.stoneTrim, roughness: 0.82, metalness: 0.04 });
    const matGrass = makeMat('mat_island_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matFoliage = makeMat('mat_island_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matFoliageLight = makeMat('mat_island_foliage_light', 'secondary_trim', { color: pal.foliageLight, roughness: 0.76, metalness: 0.02 });
    const matBark = makeMat('mat_island_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matWood = makeMat('mat_island_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_island_shrine_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_island_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBlossom = makeMat('mat_island_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.46, metalness: 0.04 });
    const matFoam = makeMat('mat_island_foam', 'secondary_trim', { color: '#EEF7FC', roughness: 0.44, metalness: 0.02 });
    const matWater = makeMat('mat_island_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlow = makeMat('mat_island_mana_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0, -0.45] });
    registerMaterialEffect(matGlow, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_island_rock) matByName.mat_island_rock.color.set(p.rock);
        if (matByName.mat_island_rock_dark) matByName.mat_island_rock_dark.color.set(p.rockDark);
        if (matByName.mat_island_stone_trim) matByName.mat_island_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_island_grass) matByName.mat_island_grass.color.set(p.grass);
        if (matByName.mat_island_foliage) matByName.mat_island_foliage.color.set(p.foliage);
        if (matByName.mat_island_foliage_light) matByName.mat_island_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_island_bark) matByName.mat_island_bark.color.set(p.bark);
        if (matByName.mat_island_wood) matByName.mat_island_wood.color.set(p.wood);
        if (matByName.mat_island_shrine_roof) matByName.mat_island_shrine_roof.color.set(p.roof);
        if (matByName.mat_island_blossom) matByName.mat_island_blossom.color.set(p.blossom);
        if (matByName.mat_island_water) matByName.mat_island_water.color.set(p.water);
        if (matByName.mat_island_mana_glow) {
            matByName.mat_island_mana_glow.color.set(g);
            setDayEmissive(matByName.mat_island_mana_glow, g, 0.30);
            setNightEmissive(matByName.mat_island_mana_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: Tapered Cliff Spire & Overhanging Turf Cap
    const spireProfile = [
        [0, 0],
        [L.rIsland * 0.14, 0.14 * S],
        [L.rIsland * 0.28, L.spireH * 0.24],
        [L.rIsland * 0.44, L.spireH * 0.42],
        [L.rIsland * 0.38, L.spireH * 0.50],
        [L.rIsland * 0.68, L.spireH * 0.68],
        [L.rIsland * 0.86, L.spireH * 0.84],
        [L.rIsland * 0.94, L.spireH * 0.96],
        [L.rIsland * 0.88, L.spireH + 0.04 * S],
        [0, L.spireH + 0.04 * S]
    ];
    const rockSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spireProfile, 11, [1.04, 1.0, 0.94], 38)), 0.14);
    const rockSpire = markNamedPart(makeMesh('island_rock_spire', rockSpireGeo, matRock));
    animGroup.add(rockSpire);

    const grassProfile = [
        [0, L.spireH - 0.12 * S],
        [L.rIsland * 0.90, L.spireH - 0.10 * S],
        [L.rIsland * 1.03, L.spireH + 0.04 * S],
        [L.rIsland * 1.05, L.spireH + 0.18 * S],
        [L.rIsland * 0.98, L.plateauY - 0.04 * S],
        [L.rIsland * 0.84, L.plateauY],
        [0, L.plateauY + 0.03 * S]
    ];
    const grassCap = markNamedPart(makeMesh('island_grass_cap', makeLatheProfile(grassProfile, 16, [1.04, 1.0, 0.94], 42), matGrass));
    animGroup.add(grassCap);

    // Chiseled asymmetric cliff buttresses around underside & rim
    const buttressSpecs = [
        [0.4, 0.72, 0.68, 0.78, 1.05, 0.62],
        [1.55, 0.66, 0.56, 0.68, 0.95, 0.58],
        [2.65, 0.74, 0.64, 0.76, 1.12, 0.66],
        [3.75, 0.62, 0.52, 0.70, 0.92, 0.60],
        [4.85, 0.70, 0.66, 0.74, 1.02, 0.64],
        [5.75, 0.58, 0.46, 0.58, 0.88, 0.52]
    ];
    for (let i = 0; i < buttressSpecs.length; i++) {
        const [ang, rFrac, yFrac, rBlob, sy, sz] = buttressSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBlob * S, {
            wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 0.88, scaleY: sy, scaleZ: sz, seed: 31 + i * 7
        })), 0.12);
        const bMesh = makeMesh(`cliff_buttress_${i + 1}`, bGeo, i % 2 === 0 ? matRockDark : matRock);
        const dist = L.rIsland * rFrac;
        bMesh.position.set(Math.cos(ang) * dist, L.spireH * yFrac, Math.sin(ang) * dist * 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.14, -ang, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    // Hanging underside roots emerging from rock strata
    for (let r = 0; r < 4; r++) {
        const ang = 0.7 + r * 1.52;
        const rStart = L.rIsland * 0.76;
        const x0 = Math.cos(ang) * rStart, z0 = Math.sin(ang) * rStart * 0.92;
        const rootPts = [
            [x0 * 0.86, L.spireH * 0.82, z0 * 0.86],
            [x0 * 0.96, L.spireH * 0.64, z0 * 0.96],
            [x0 * 0.82, L.spireH * 0.44, z0 * 0.82],
            [x0 * 0.74, L.spireH * 0.26, z0 * 0.74]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.09 * S, 0.065 * S, 0.04 * S, 0.014 * S], 10, 6);
        animGroup.add(makeMesh(`hanging_root_${r + 1}`, rootGeo, matBark));
    }

    // Layered turf mounds on plateau for organic diorama relief
    const moundSpecs = [
        [-L.rIsland * 0.34, -L.rIsland * 0.24, 0.92, 0.26, 0.86],
        [L.rIsland * 0.26, -L.rIsland * 0.16, 0.86, 0.20, 0.78],
        [-L.rIsland * 0.14, L.rIsland * 0.38, 0.62, 0.16, 0.56]
    ];
    for (let m = 0; m < moundSpecs.length; m++) {
        const [mx, mz, rx, ry, rz] = moundSpecs[m];
        const mGeo = makeSmoothBlob(1.0 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 53 + m * 5 });
        const mound = makeMesh(`turf_mound_${m + 1}`, mGeo, matGrass);
        mound.position.set(mx, L.plateauY - 0.04 * S, mz);
        animGroup.add(mound);
    }

    // 2. Hero Asymmetric Branching Tree + Plump Vinyl Cloud-Puff Canopies
    const tree = makeBranchingTree('island_hero_tree', matBark, {
        trunkHeight: L.treeH, baseRadius: L.rTrunk, rootFlare: 1.65,
        branchCount: 5, subBranches: 2, lean: 0.12, seed: 17
    });
    tree.group.position.set(L.treeX, L.plateauY - 0.05 * S, L.treeZ);
    markNamedPart(tree.group);
    animGroup.add(tree.group);

    const crownPuff = makeMesh('tree_canopy_crown', makeSmoothBlob(0.84 * S, {
        wSeg: 12, hSeg: 9, amp: 0.10, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12, seed: 71
    }), matFoliageLight);
    crownPuff.position.set(tree.canopyCenter[0], tree.canopyCenter[1] + 0.16 * S, tree.canopyCenter[2]);
    tree.group.add(crownPuff);

    const tipCount = Math.min(4, tree.branchTips.length);
    for (let t = 0; t < tipCount; t++) {
        const tip = tree.branchTips[t];
        const puffR = (0.58 + (t % 2) * 0.10) * S;
        const puffGeo = makeSmoothBlob(puffR, {
            wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.16, scaleY: 0.78, scaleZ: 1.10, seed: 83 + t * 9
        });
        const puff = makeMesh(`tree_canopy_puff_${t + 1}`, puffGeo, t % 2 === 0 ? matFoliage : matFoliageLight);
        puff.position.set(tip.pos[0], tip.pos[1] + 0.08 * S, tip.pos[2]);
        tree.group.add(puff);
    }

    // 3. Stepping Stones, Bushes, Flowers & Rear Boulders (4-View Polish)
    const stepCoords = [
        [-0.08 * S, L.rIsland * 0.62, 0.36, 0.28, 0.12],
        [0.02 * S, L.rIsland * 0.36, 0.34, 0.26, -0.08],
        [0.14 * S, L.rIsland * 0.12, 0.38, 0.30, 0.18],
        [-0.32 * S, L.rIsland * 0.16, 0.30, 0.24, -0.22]
    ];
    for (let s = 0; s < stepCoords.length; s++) {
        const [sx, sz, sw, sd, rotY] = stepCoords[s];
        const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw * S, 0.12 * S, sd * S, 0.035 * S, 2, L.smoothness));
        const st = makeMesh(`stepping_stone_${s + 1}`, stGeo, matStoneTrim);
        st.position.set(sx, L.plateauY + 0.01 * S, sz);
        st.rotation.y = rotY;
        animGroup.add(st);
    }

    const bushCoords = [
        [L.treeX - 0.54 * S, L.treeZ + 0.32 * S, 0.34],
        [L.treeX + 0.44 * S, L.treeZ - 0.48 * S, 0.30],
        [-L.rIsland * 0.52, L.rIsland * 0.24, 0.28],
        [L.rIsland * 0.56, -L.rIsland * 0.34, 0.32]
    ];
    const blossomGeo = makeSmoothBlob(0.065 * S, { wSeg: 6, hSeg: 5, amp: 0.08, seed: 109 });
    for (let b = 0; b < bushCoords.length; b++) {
        const [bx, bz, rB] = bushCoords[b];
        const bush = makeMesh(`island_bush_${b + 1}`, makeSmoothBlob(rB * S, {
            wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12, seed: 97 + b * 7
        }), b % 2 === 0 ? matFoliage : matFoliageLight);
        bush.position.set(bx, L.plateauY + rB * 0.44 * S, bz);
        animGroup.add(bush);
        const bud = makeMesh(`island_blossom_${b + 1}`, blossomGeo, matBlossom);
        bud.position.set(bx + 0.09 * S, L.plateauY + rB * 0.94 * S, bz + 0.07 * S);
        animGroup.add(bud);
    }
    blossomGeo.dispose();

    const boulderCoords = [
        [L.rIsland * 0.46, -L.rIsland * 0.52, 0.34, 0.85],
        [-L.rIsland * 0.06, -L.rIsland * 0.62, 0.28, 0.74],
        [-L.rIsland * 0.64, -L.rIsland * 0.04, 0.24, 0.68]
    ];
    for (let k = 0; k < boulderCoords.length; k++) {
        const [kx, kz, rK, sy] = boulderCoords[k];
        const rkGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rK * S, {
            wSeg: 7, hSeg: 6, amp: 0.15, scaleX: 1.15, scaleY: sy, scaleZ: 0.95, seed: 121 + k * 11
        })), 0.12);
        const rk = makeMesh(`plateau_boulder_${k + 1}`, rkGeo, k === 1 ? matRockDark : matRock);
        rk.position.set(kx, L.plateauY + rK * sy * 0.42 * S, kz);
        rk.rotation.y = k * 1.15;
        animGroup.add(rk);
    }

    // 4. Structure Knob 1: Miniature Sky Shrine Archway & Overlook Wooden Pier
    let shrineTopY = L.plateauY + L.treeH + 0.9 * S;
    if (hasShrineAndBridge) {
        const shrineGroup = markNamedPart(makeMesh('shrine_plinth', bakeConvexEdgeHighlight(
            makeRoundedBox(L.shrineW + 0.34 * S, 0.20 * S, 0.96 * S, 0.04 * S, 2, L.smoothness)
        ), matStoneTrim));
        shrineGroup.position.set(L.shrineX, L.plateauY + 0.08 * S, L.shrineZ);
        animGroup.add(shrineGroup);

        const shrineBaseY = L.plateauY + 0.16 * S;
        const pillarH = L.shrineH - 0.36 * S;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, pillarH, 0.24 * S, 0.035 * S, 2, L.smoothness, 0.90));
        for (const sgn of [-1, 1]) {
            const p = makeMesh(`shrine_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matStoneTrim);
            p.position.set(L.shrineX + sgn * (L.shrineW * 0.38), shrineBaseY + pillarH * 0.5, L.shrineZ);
            animGroup.add(p);
        }
        pillarGeo.dispose();

        const lintelY = shrineBaseY + pillarH + 0.10 * S;
        const shrineLintel = markNamedPart(makeMesh('shrine_lintel', bakeConvexEdgeHighlight(
            makeRoundedBox(L.shrineW + 0.16 * S, 0.24 * S, 0.34 * S, 0.035 * S, 2, L.smoothness)
        ), matStoneTrim));
        shrineLintel.position.set(L.shrineX, lintelY, L.shrineZ);
        animGroup.add(shrineLintel);

        const shrineRoof = markNamedPart(makeMesh('shrine_capstone_roof',
            makeFlaredRoof(L.shrineW + 0.42 * S, 0.40 * S, 0.74 * S, 0.09 * S, 0.06 * S, { ridgeAxis: 'x' }),
            matRoof
        ));
        shrineRoof.position.set(L.shrineX, lintelY + 0.10 * S, L.shrineZ);
        animGroup.add(shrineRoof);
        shrineTopY = lintelY + 0.54 * S;

        const motifMat = makeCanvasDecal('mat_shrine_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.rockDark, primaryColor: '#E6C26E', accentColor: glowHex
            });
        }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('shrine_lintel_motif', shrineLintel, motifMat, [0.64 * S, 0.18 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });

        const altar = makeMesh('shrine_altar_pedestal', makeRecessedPanel(0.46 * S, 0.44 * S, 0.38 * S, 0.06 * S, 0.08 * S, 0.02 * S), matRockDark);
        altar.position.set(L.shrineX, shrineBaseY + 0.22 * S, L.shrineZ);
        animGroup.add(altar);

        const runeOrb = makeMesh('shrine_altar_rune_orb', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false);
        runeOrb.position.set(L.shrineX, shrineBaseY + 0.52 * S, L.shrineZ);
        animGroup.add(runeOrb);

        // Front-Left Cantilevered Timber Overlook Pier + Hanging Sky Lantern
        const pierX = -L.rIsland * 0.44;
        const pierZ = L.rIsland * 0.68;
        const pierW = 0.96 * S, pierD = 0.88 * S;
        const pierBeam = markNamedPart(makeMesh('overlook_pier_deck', bakeConvexEdgeHighlight(
            makeRoundedBox(pierW, 0.11 * S, pierD, 0.025 * S, 2, L.smoothness)
        ), matWood));
        pierBeam.position.set(pierX, L.plateauY + 0.04 * S, pierZ);
        animGroup.add(pierBeam);

        for (const sgn of [-1, 1]) {
            const px = pierX + sgn * (pierW * 0.40);
            makeStrutBetween(
                `pier_support_strut_${sgn > 0 ? 'l' : 'r'}`,
                [px, L.plateauY - 0.56 * S, pierZ - pierD * 0.42],
                [px, L.plateauY + 0.02 * S, pierZ + pierD * 0.36],
                0.055 * S, matBark, { parent: animGroup, embed: 0.06 * S }
            );
            const post = makeMesh(`pier_post_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.62 * S, 0.10 * S, 0.02 * S, 1, 2.5)), matBark);
            post.position.set(px, L.plateauY + 0.34 * S, pierZ + pierD * 0.36);
            animGroup.add(post);
        }

        const lanternPostX = pierX - pierW * 0.40;
        const lanternPostZ = pierZ + pierD * 0.36;
        const lanternMast = makeMesh('pier_lantern_mast',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.68 * S, 0.08 * S, 0.018 * S, 1, 2.5)), matBark);
        lanternMast.position.set(lanternPostX, L.plateauY + 0.92 * S, lanternPostZ);
        animGroup.add(lanternMast);

        makeStrutBetween('pier_lantern_arm',
            [lanternPostX, L.plateauY + 1.20 * S, lanternPostZ],
            [lanternPostX + 0.34 * S, L.plateauY + 1.24 * S, lanternPostZ + 0.08 * S],
            0.026 * S, matBrass, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween('pier_lantern_chain',
            [lanternPostX + 0.32 * S, L.plateauY + 1.22 * S, lanternPostZ + 0.08 * S],
            [lanternPostX + 0.32 * S, L.plateauY + 1.04 * S, lanternPostZ + 0.08 * S],
            0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
        );
        const lanternCap = makeMesh('pier_lantern_cap',
            makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matBrass);
        lanternCap.position.set(lanternPostX + 0.32 * S, L.plateauY + 0.96 * S, lanternPostZ + 0.08 * S);
        const lanternCore = makeMesh('pier_lantern_glow',
            makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.025 * S, 1, 2.4), matGlow, false);
        lanternCore.position.set(lanternPostX + 0.32 * S, L.plateauY + 0.89 * S, lanternPostZ + 0.08 * S);
        animGroup.add(lanternCap, lanternCore);

        addAutoCollider([shrineGroup, shrineLintel, shrineRoof], {
            name: 'col_shrine_arch', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

    // 5. Structure Knob 2: Sky Pond, Cascading Waterfall & Underside Mana Crystals + Floating Shards
    if (hasWaterfallAndCrystals) {
        const pondRim = markNamedPart(makeMesh('sky_pond_rim',
            makeLatheProfile([
                [0, 0], [L.rPond * 1.12, 0], [L.rPond * 1.16, 0.10 * S],
                [L.rPond * 1.02, 0.15 * S], [L.rPond * 0.86, 0.08 * S], [0, 0.06 * S]
            ], 14, [1.08, 1.0, 0.94], 36), matStoneTrim
        ));
        pondRim.position.set(L.pondX, L.plateauY - 0.04 * S, L.pondZ);
        animGroup.add(pondRim);

        const pondSurface = makeMesh('sky_pond_water',
            makeLatheProfile([[0, 0], [L.rPond * 0.92, 0], [L.rPond * 0.92, 0.04 * S], [0, 0.04 * S]], 14, [1.08, 1.0, 0.94]),
            matWater, false
        );
        pondSurface.position.set(L.pondX, L.plateauY + 0.05 * S, L.pondZ);
        animGroup.add(pondSurface);

        // Cascading waterfall ribbon spilling over front-right cliff edge
        const wfStartX = L.pondX + L.rPond * 0.42;
        const wfStartZ = L.pondZ + L.rPond * 0.56;
        const wfPts = [
            [wfStartX, L.plateauY + 0.06 * S, wfStartZ],
            [wfStartX + 0.36 * S, L.plateauY - 0.04 * S, wfStartZ + 0.46 * S],
            [wfStartX + 0.54 * S, L.spireH * 0.72, wfStartZ + 0.72 * S],
            [wfStartX + 0.58 * S, L.spireH * 0.40, wfStartZ + 0.78 * S],
            [wfStartX + 0.56 * S, L.spireH * 0.14, wfStartZ + 0.76 * S]
        ];
        const wfGeo = makeTaperedTube(wfPts, [0.30 * S, 0.36 * S, 0.32 * S, 0.24 * S, 0.14 * S], 14, 8, {
            profile: 'ribbon', aspect: 0.16, normalHint: [0.6, 0, 0.8], capEnds: true
        });
        const waterfall = markNamedPart(makeMesh('sky_waterfall_stream', wfGeo, matWater, false));
        animGroup.add(waterfall);

        const mistSpecs = [
            [wfStartX + 0.52 * S, L.spireH * 0.16, wfStartZ + 0.74 * S, 0.24],
            [wfStartX + 0.70 * S, L.spireH * 0.20, wfStartZ + 0.62 * S, 0.18],
            [wfStartX + 0.38 * S, L.spireH * 0.14, wfStartZ + 0.86 * S, 0.16]
        ];
        for (let f = 0; f < mistSpecs.length; f++) {
            const [fx, fy, fz, rF] = mistSpecs[f];
            const mist = makeMesh(`waterfall_mist_${f + 1}`, makeSmoothBlob(rF * S, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.15, seed: 141 + f * 7
            }), matFoam, false);
            mist.position.set(fx, fy, fz);
            mist.userData.allowFloat = true;
            animGroup.add(mist);
        }

        // Embedded Underside Mana Crystal Cluster
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.16 * S, 0.14 * S], [0.14 * S, 0.54 * S], [0, 0.78 * S]
        ], 6, null, 15)), 0.16);
        const crystalMounts = [
            [-0.46 * S, L.spireH * 0.42, 0.42 * S, 0.85, 0.35, -0.52],
            [0.52 * S, L.spireH * 0.48, -0.38 * S, 0.78, -0.40, 0.48],
            [-0.22 * S, L.spireH * 0.28, -0.44 * S, 0.70, -0.48, -0.25]
        ];
        for (let c = 0; c < crystalMounts.length; c++) {
            const [cx, cy, cz, cs, rx, rz] = crystalMounts[c];
            const crys = makeMesh(`underside_crystal_${c + 1}`, crystalGeo, matGlow, false);
            crys.position.set(cx, cy, cz);
            crys.scale.set(cs, cs, cs);
            crys.rotation.set(Math.PI + rx, c * 1.1, rz);
            animGroup.add(crys);
        }
        crystalGeo.dispose();

        // Levitating Energy Core Pivot & Orbiting Satellite Rock Shards
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.65 }
        });
        const coreCrystal = markNamedPart(makeMesh('floating_mana_core', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.34 * S], [0.18 * S, -0.04 * S], [0.20 * S, 0.08 * S], [0, 0.36 * S]
        ], 6, null, 15)), 0.18), matGlow, false));
        coreCrystal.userData.allowFloat = true;
        corePivot.add(coreCrystal);

        const shardSpecs = [
            [0.95, 1.32, 0.42, 0.26, 0.68],
            [2.85, 1.24, 0.56, 0.30, 0.74],
            [4.55, 1.30, 0.34, 0.22, 0.62]
        ];
        for (let sh = 0; sh < shardSpecs.length; sh++) {
            const [ang, rMult, yFrac, rSh, sy] = shardSpecs[sh];
            const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSh * S, {
                wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: sy, scaleZ: 0.92, seed: 163 + sh * 13
            })), 0.12);
            const shard = makeMesh(`floating_rock_shard_${sh + 1}`, shGeo, sh % 2 === 0 ? matRock : matRockDark);
            shard.position.set(Math.cos(ang) * L.rIsland * rMult, L.spireH * yFrac, Math.sin(ang) * L.rIsland * rMult * 0.92);
            shard.rotation.set(0.18 * sh, ang, -0.14 * sh);
            shard.userData.allowFloat = true;
            animGroup.add(shard);
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-0.08 * S, L.plateauY, L.rIsland * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.plateauY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [hasShrineAndBridge ? L.shrineX : L.treeX, shrineTopY, hasShrineAndBridge ? L.shrineZ : L.treeZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_island_plateau', type: 'box', parentNode: animGroup,
        center: [0, L.spireH + L.turfThick * 0.35, 0],
        halfExtents: [L.rIsland * 0.96, L.turfThick * 0.65, L.rIsland * 0.90],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_island_spire', type: 'capsule', parentNode: animGroup,
        center: [0, L.spireH * 0.5, 0],
        radius: L.rIsland * 0.56, height: L.spireH, axis: 'y',
        layer: 'terrain'
    });
    addCollider({
        name: 'col_hero_tree', type: 'capsule', parentNode: animGroup,
        center: [L.treeX, L.plateauY + L.treeH * 0.55, L.treeZ],
        radius: 0.42 * S, height: L.treeH * 1.15, axis: 'y',
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}