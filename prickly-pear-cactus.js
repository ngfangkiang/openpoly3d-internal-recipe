// Asset: prickly_pear_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi branching Opuntia prickly pear on a rounded desert sandstone plinth
// with chunky spine tufts, glossy crimson tuna fruits, and desert sun blossoms.

export const meta = {
    id: 'prickly_pear_cactus',
    name: 'Prickly Pear Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_flora', 'fruit_harvest', 'equippable_sockets'],
    sceneTags: ['cactus', 'prickly_pear', 'opuntia', 'desert', 'flora', 'nature', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_jade', options: ['sonoran_jade', 'sunset_blush', 'blue_agave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBloomsAndFruits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sonoran Prickly Pear', values: { colorway: 'sonoran_jade', accentColor: '', padTiers: 3, hasBloomsAndFruits: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Desert Sprout', values: { colorway: 'sonoran_jade', accentColor: '', padTiers: 2, hasBloomsAndFruits: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Lush Blooming Cluster', values: { colorway: 'sunset_blush', accentColor: '', padTiers: 4, hasBloomsAndFruits: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Desert Bloom', values: { colorway: 'blue_agave', accentColor: '#FF9E2C', padTiers: 3, hasBloomsAndFruits: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sculpted Spiny Shrub', values: { colorway: 'blue_agave', accentColor: '', padTiers: 4, hasBloomsAndFruits: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['saguaro_giant_cactus', 'desert_sandstone_arch', 'arid_agave_cluster', 'desert_terracotta_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, inferWorldTerrainRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_jade', 'sunset_blush', 'blue_agave'], 'sonoran_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padTiers = clampInt(options.padTiers, 2, 4, 3);
    const hasBloomsAndFruits = options.hasBloomsAndFruits !== undefined ? Boolean(options.hasBloomsAndFruits) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, padTiers, hasBloomsAndFruits, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sonoran_jade: {
            pad: '#4C9A52', padTrim: '#35743D', wood: '#8B6847', sand: '#E2C285',
            rock: '#C27D52', spine: '#F5E8C8', areole: '#7B5434',
            fruit: '#C93B4B', petal: '#F7C948', glow: '#FF9E2C'
        },
        sunset_blush: {
            pad: '#5B9E5A', padTrim: '#457848', wood: '#865F42', sand: '#E5BC7D',
            rock: '#BA6D4B', spine: '#F8ECD2', areole: '#7D4E35',
            fruit: '#D93B68', petal: '#FF8552', glow: '#FF9E2C'
        },
        blue_agave: {
            pad: '#468E7E', padTrim: '#2E665C', wood: '#7E644B', sand: '#DEC492',
            rock: '#B27C5E', spine: '#F2E7CF', areole: '#6D523A',
            fruit: '#B83462', petal: '#F4D35E', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_jade;
    const fruitHex = resolveHex(accentColor, pal.fruit);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, padTiers, hasBloomsAndFruits,
        rPlinth: 0.56 * S, plinthH: 0.13 * S,
        rBaseWood: 0.105 * S, baseWoodH: 0.14 * S,
        padBaseW: 0.24 * S, padBaseH: 0.34 * S, padBaseT: 0.088 * S,
        rAreole: 0.015 * S, rSpine: 0.0055 * S, spineLen: 0.048 * S,
        rFruit: 0.044 * S, fruitH: 0.098 * S,
        rBloom: 0.056 * S, bloomH: 0.054 * S
    });

    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_cactus_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matPad = makeMat('mat_cactus_pad', 'organic_skin', {
        color: pal.pad, roughness: 0.46, metalness: 0.03, aoBottom: 0.68, aoTop: 1.04
    });
    const matNode = makeMat('mat_cactus_node', 'secondary_trim', {
        color: pal.padTrim, roughness: 0.62, metalness: 0.02
    });
    const matAreole = makeMat('mat_cactus_areole', 'secondary_trim', {
        color: pal.areole, roughness: 0.78, metalness: 0.02
    });
    const matSpine = makeMat('mat_cactus_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.36, metalness: 0.08
    });
    const matFruit = makeMat('mat_cactus_fruit', 'cloth_accent', {
        color: fruitHex, roughness: 0.24, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.25
    });
    const matPetal = makeMat('mat_cactus_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.34, metalness: 0.04
    });
    const matNectar = makeMat('mat_cactus_nectar', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_jade;
        const fHex = rHex(applied.accentColor, p.fruit);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_cactus_pad) matByName.mat_cactus_pad.color.set(p.pad);
        if (matByName.mat_cactus_node) matByName.mat_cactus_node.color.set(p.padTrim);
        if (matByName.mat_cactus_fruit) matByName.mat_cactus_fruit.color.set(fHex);
        if (matByName.mat_cactus_petal) matByName.mat_cactus_petal.color.set(p.petal);
        if (matByName.mat_cactus_nectar) {
            matByName.mat_cactus_nectar.color.set(gHex);
            setDayEmissive(matByName.mat_cactus_nectar, gHex, 0.18);
            setNightEmissive(matByName.mat_cactus_nectar, gHex, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.84, L.plinthH * 0.96],
        [L.rPlinth * 0.45, L.plinthH * 1.06],
        [0, L.plinthH * 1.08]
    ], lodSeg(20, 12));
    const plinth = markNamedPart(makeMesh('desert_sand_plinth', plinthGeo, matSand));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const moundY = L.plinthH * 0.96;

    const woodBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseWood * 1.38, 0],
        [L.rBaseWood * 1.12, L.baseWoodH * 0.42],
        [L.rBaseWood * 0.88, L.baseWoodH * 0.85],
        [L.rBaseWood * 0.65, L.baseWoodH],
        [0, L.baseWoodH]
    ], lodSeg(12, 8), [1.12, 1.0, 0.82]);
    const woodBase = markNamedPart(makeMesh('cactus_woody_base', woodBaseGeo, matWood));
    woodBase.position.set(0, moundY - 0.025 * S, 0);
    animGroup.add(woodBase);
    woodBaseGeo.dispose();

    const rockDefs = [
        { name: 'sandstone_outcrop_hero', r: 0.135 * S, pos: [0.27 * S, moundY + 0.02 * S, -0.14 * S], sx: 1.35, sy: 0.78, sz: 1.05, ry: 0.42 },
        { name: 'sandstone_boulder_l', r: 0.088 * S, pos: [0.32 * S, moundY + 0.01 * S, 0.12 * S], sx: 1.15, sy: 0.66, sz: 0.95, ry: -0.65 },
        { name: 'sandstone_boulder_r', r: 0.095 * S, pos: [-0.28 * S, moundY + 0.015 * S, -0.16 * S], sx: 1.25, sy: 0.72, sz: 0.90, ry: 1.15 },
        { name: 'sandstone_pebble_f', r: 0.056 * S, pos: [-0.20 * S, moundY + 0.005 * S, 0.24 * S], sx: 1.20, sy: 0.58, sz: 1.0, ry: 0.3 }
    ];
    for (const rk of rockDefs) {
        const rawRock = makeSmoothBlob(rk.r, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.3, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: Math.round(rk.r * 9000) });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock, true));
        const rockMesh = makeMesh(rk.name, rockGeo, matRock);
        rockMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rockMesh.rotation.set((rand() - 0.5) * 0.12, rk.ry, (rand() - 0.5) * 0.12);
        animGroup.add(rockMesh);
        rockGeo.dispose();
    }

    const trailStone = markNamedPart(makeMesh('desert_sun_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.08 * S, 0.022 * S, 2, 2.35, 0.88)), matRock));
    trailStone.position.set(-0.24 * S, moundY + 0.055 * S, 0.20 * S);
    trailStone.rotation.set(-0.14, -0.45, 0.06);
    animGroup.add(trailStone);

    const sunMotifMat = makeCanvasDecal('mat_desert_sun_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.rock, primaryColor: '#F5E8C8', accentColor: pal.fruit });
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('desert_sun_emblem', trailStone, sunMotifMat, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: trailStone
    });

    const unitPadGeo = makeLatheProfile([
        [0, 0],
        [0.18, 0.01],
        [0.34, 0.12],
        [0.46, 0.34],
        [0.52, 0.58],
        [0.48, 0.80],
        [0.34, 0.94],
        [0.16, 0.995],
        [0, 1.0]
    ], lodSeg(16, 10), [1.0, 1.0, 0.36]);

    const unitCollarGeo = makeLatheProfile([
        [0, -0.02],
        [0.24, -0.015],
        [0.28, 0.03],
        [0.22, 0.08],
        [0, 0.09]
    ], lodSeg(10, 6), [1.0, 1.0, 0.56]);

    const areoleGeo = makeSmoothBlob(L.rAreole, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 });
    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rSpine, 0.003 * S],
        [L.rSpine * 0.55, L.spineLen * 0.55],
        [0.0005 * S, L.spineLen],
        [0, L.spineLen]
    ], 5);

    const fruitGeo = makeLatheProfile([
        [0, 0],
        [L.rFruit * 0.45, L.fruitH * 0.04],
        [L.rFruit * 0.82, L.fruitH * 0.28],
        [L.rFruit * 1.02, L.fruitH * 0.62],
        [L.rFruit * 0.88, L.fruitH * 0.88],
        [L.rFruit * 0.56, L.fruitH * 1.0],
        [L.rFruit * 0.28, L.fruitH * 0.90],
        [0, L.fruitH * 0.88]
    ], lodSeg(12, 8));

    const petalGeo = makeLatheProfile([
        [0, 0],
        [L.rBloom * 0.22, L.bloomH * 0.14],
        [L.rBloom * 0.44, L.bloomH * 0.58],
        [L.rBloom * 0.32, L.bloomH * 0.92],
        [0, L.bloomH]
    ], 7, [1.0, 1.0, 0.32]);

    const nectarGeo = makeSmoothBlob(L.rBloom * 0.34, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

    const padNodes = {};
    let highestCrownPos = [0, moundY + L.padBaseH, 0];

    const addSpineCluster = (padGroup, tag, localX, localY, localZ, faceSign) => {
        const tuft = makeGroup(`tuft_${tag}`);
        tuft.position.set(localX, localY, localZ);
        const bump = makeMesh(`areole_${tag}`, areoleGeo, matAreole, false);
        tuft.add(bump);
        const sp1 = makeMesh(`spine_${tag}_a`, spineGeo, matSpine, false);
        sp1.rotation.set(faceSign * 1.18, 0, 0.26);
        const sp2 = makeMesh(`spine_${tag}_b`, spineGeo, matSpine, false);
        sp2.rotation.set(faceSign * 1.32, 0, -0.30);
        tuft.add(sp1, sp2);
        padGroup.add(tuft);
    };

    const spawnPad = (id, parentNode, localAttach, rotXYZ, padW, padH, padT, named) => {
        const g = makeGroup(`pad_grp_${id}`);
        g.position.set(localAttach[0], localAttach[1], localAttach[2]);
        g.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        parentNode.add(g);

        const padGeo = unitPadGeo.clone();
        padGeo.scale(padW / 0.52, padH, padT / 0.187);
        const padMesh = makeMesh(`cladode_${id}`, padGeo, matPad);
        if (named) markNamedPart(padMesh);
        g.add(padMesh);
        padGeo.dispose();

        const collarGeo = unitCollarGeo.clone();
        collarGeo.scale(padW * 0.72, padH * 0.28, padT * 1.02);
        const collarMesh = makeMesh(`collar_${id}`, collarGeo, matNode);
        g.add(collarMesh);
        collarGeo.dispose();

        const halfT = padT * 0.44;
        const spots = [
            [-padW * 0.22, padH * 0.42, 0.92],
            [padW * 0.22, padH * 0.46, 0.92],
            [0, padH * 0.72, 0.95]
        ];
        for (let i = 0; i < spots.length; i++) {
            const [sx, sy, zScale] = spots[i];
            addSpineCluster(g, `${id}_f${i}`, sx, sy, halfT * zScale, 1);
            if (i < 2) {
                addSpineCluster(g, `${id}_b${i}`, -sx * 0.85, sy + padH * 0.06, -halfT * zScale, -1);
            }
        }

        const rimPos = (uX, uY) => [uX * padW * 0.44, uY * padH, 0];
        padNodes[id] = { group: g, padW, padH, padT, rimPos };
        return padNodes[id];
    };

    const spawnFruit = (id, padRef, uX, uY, tiltZ, tiltX) => {
        const p = padRef.rimPos(uX, uY);
        const fMesh = makeMesh(`tuna_fruit_${id}`, fruitGeo, matFruit);
        fMesh.position.set(p[0], p[1] - 0.014 * S, p[2]);
        fMesh.rotation.set(tiltX, (rand() - 0.5) * 0.6, tiltZ);
        padRef.group.add(fMesh);
        return fMesh;
    };

    const spawnBloom = (id, padRef, uX, uY, tiltZ, tiltX) => {
        const p = padRef.rimPos(uX, uY);
        const bg = makeGroup(`desert_bloom_${id}`);
        bg.position.set(p[0], p[1] - 0.012 * S, p[2]);
        bg.rotation.set(tiltX, 0, tiltZ);
        padRef.group.add(bg);

        const calyx = makeMesh(`bloom_calyx_${id}`, unitCollarGeo, matNode, false);
        calyx.scale.set(0.11 * S, 0.24 * S, 0.11 * S);
        bg.add(calyx);

        const petalCount = 6;
        for (let k = 0; k < petalCount; k++) {
            const ang = (k / petalCount) * Math.PI * 2;
            const pm = makeMesh(`bloom_petal_${id}_${k}`, petalGeo, matPetal, false);
            pm.position.set(Math.sin(ang) * 0.012 * S, 0.012 * S, Math.cos(ang) * 0.012 * S);
            pm.rotation.set(0, ang, 0);
            pm.rotateX(0.58);
            bg.add(pm);
        }
        const core = makeMesh(`bloom_core_${id}`, nectarGeo, matNectar, false);
        core.position.set(0, 0.026 * S, 0);
        bg.add(core);
        return bg;
    };

    // Tier 1: Mother cladode + basal offshoot
    const t1Main = spawnPad('t1_main', animGroup, [0, moundY + L.baseWoodH * 0.65, 0], [-0.05, 0.12, 0.07], L.padBaseW * 1.08, L.padBaseH * 1.06, L.padBaseT * 1.12, true);
    const t1Side = spawnPad('t1_side', animGroup, [-0.06 * S, moundY + L.baseWoodH * 0.52, -0.04 * S], [0.18, -1.08, 0.34], L.padBaseW * 0.90, L.padBaseH * 0.88, L.padBaseT * 0.98, true);

    // Tier 2: 3 branching mid pads
    const t2Left = spawnPad('t2_left', t1Main.group, t1Main.rimPos(0.68, 0.84), [0.06, 0.42, -0.44], L.padBaseW * 0.94, L.padBaseH * 0.94, L.padBaseT * 0.94, true);
    const t2Right = spawnPad('t2_right', t1Main.group, t1Main.rimPos(-0.70, 0.80), [-0.08, -0.56, 0.48], L.padBaseW * 0.90, L.padBaseH * 0.90, L.padBaseT * 0.92, true);
    const t2Back = spawnPad('t2_back', t1Side.group, t1Side.rimPos(-0.35, 0.86), [-0.14, 0.68, 0.28], L.padBaseW * 0.84, L.padBaseH * 0.84, L.padBaseT * 0.88, false);

    // Tier 3: Upper crown pads
    let t3Crown = null, t3Fwd = null, t3Back = null;
    if (padTiers >= 3) {
        t3Crown = spawnPad('t3_crown', t2Left.group, t2Left.rimPos(-0.22, 0.90), [0.05, -0.36, 0.26], L.padBaseW * 0.82, L.padBaseH * 0.84, L.padBaseT * 0.84, true);
        t3Fwd = spawnPad('t3_fwd', t2Right.group, t2Right.rimPos(0.42, 0.88), [0.16, 0.52, -0.34], L.padBaseW * 0.78, L.padBaseH * 0.80, L.padBaseT * 0.82, false);
        t3Back = spawnPad('t3_back', t2Back.group, t2Back.rimPos(0.45, 0.86), [0.12, -0.48, -0.30], L.padBaseW * 0.76, L.padBaseH * 0.78, L.padBaseT * 0.80, false);
    }

    // Tier 4: Extra lush flourish pads
    let t4Left = null, t4Right = null;
    if (padTiers >= 4 && t3Crown && t3Fwd) {
        t4Left = spawnPad('t4_left', t3Crown.group, t3Crown.rimPos(0.62, 0.86), [-0.08, 0.44, -0.36], L.padBaseW * 0.70, L.padBaseH * 0.72, L.padBaseT * 0.76, false);
        t4Right = spawnPad('t4_right', t3Fwd.group, t3Fwd.rimPos(-0.56, 0.86), [0.10, -0.38, 0.34], L.padBaseW * 0.68, L.padBaseH * 0.70, L.padBaseT * 0.74, false);
    }

    // Prickly pear tuna fruits & desert blossoms on upper pad rims
    if (hasBloomsAndFruits) {
        if (padTiers === 2) {
            markNamedPart(spawnFruit('a', t2Left, 0.42, 0.94, -0.22, 0.05));
            spawnFruit('b', t2Right, -0.38, 0.94, 0.20, -0.06);
            spawnFruit('c', t2Back, 0.25, 0.94, -0.14, 0.08);
            markNamedPart(spawnBloom('hero', t2Left, -0.20, 0.98, 0.12, 0.04));
            spawnBloom('side', t2Right, 0.24, 0.96, -0.18, 0.08);
        } else {
            markNamedPart(spawnFruit('a', t3Crown, -0.45, 0.93, 0.24, 0.06));
            spawnFruit('b', t3Crown, 0.48, 0.92, -0.26, -0.04);
            spawnFruit('c', t3Fwd, 0.38, 0.93, -0.20, 0.10);
            spawnFruit('d', t3Back, -0.34, 0.93, 0.18, -0.08);
            spawnFruit('e', t2Right, -0.68, 0.82, 0.36, 0.04);
            markNamedPart(spawnBloom('hero', t3Crown, 0.04, 0.98, -0.05, 0.04));
            spawnBloom('fwd', t3Fwd, -0.18, 0.97, 0.14, 0.08);
            spawnBloom('back', t3Back, 0.22, 0.97, -0.16, -0.06);
            if (t4Left && t4Right) {
                spawnFruit('f', t4Left, 0.28, 0.95, -0.16, 0.04);
                spawnBloom('top_r', t4Right, 0.0, 0.98, 0.08, 0.05);
            }
        }
    }

    unitPadGeo.dispose();
    unitCollarGeo.dispose();
    areoleGeo.dispose();
    spineGeo.dispose();
    fruitGeo.dispose();
    petalGeo.dispose();
    nectarGeo.dispose();

    const crownH = moundY + L.baseWoodH + L.padBaseH * (1.0 + (padTiers - 1) * 0.68);
    highestCrownPos = [0, crownH, 0];

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, moundY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, highestCrownPos, [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_prickly_pear_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinth, { name: 'col_desert_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}