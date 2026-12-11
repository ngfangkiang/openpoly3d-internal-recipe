// Asset: prickly_pear_cluster | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi multi-tier Opuntia prickly pear cluster on sculpted desert mound with sandstone nurse rocks, areole spines, ripe tuna fruits, desert blossoms & arid sunburst trail stone.

export const meta = {
    id: 'prickly_pear_cluster',
    name: 'Prickly Pear Cluster',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_flora', 'collectible_fruit', 'desert_scatter'],
    sceneTags: ['cactus', 'prickly_pear', 'desert', 'flora', 'nature', 'scatter', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_jade', options: ['sonoran_jade', 'mojave_sage', 'sunset_agave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        padTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBloomsAndFruit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sonoran Bloom Cluster',
            values: { colorway: 'sonoran_jade', accentColor: '', clusterSpread: 1.0, padTiers: 3, hasBloomsAndFruit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Mojave Sprout',
            values: { colorway: 'mojave_sage', accentColor: '', clusterSpread: 0.8, padTiers: 2, hasBloomsAndFruit: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Sunset Thicket',
            values: { colorway: 'sunset_agave', accentColor: '', clusterSpread: 1.25, padTiers: 4, hasBloomsAndFruit: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Glow',
            values: { colorway: 'sonoran_jade', accentColor: '#FF4F8B', clusterSpread: 1.05, padTiers: 3, hasBloomsAndFruit: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Dry-Season Clump',
            values: { colorway: 'mojave_sage', accentColor: '#FFB830', clusterSpread: 1.15, padTiers: 4, hasBloomsAndFruit: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['saguaro_cactus_giant', 'desert_sandstone_arch', 'arid_oasis_palm', 'adobe_trading_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeImplicitBlob,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_jade', 'mojave_sage', 'sunset_agave'], 'sonoran_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
    const padTiers = clampInt(options.padTiers, 2, 4, 3);
    const hasBloomsAndFruit = options.hasBloomsAndFruit !== undefined ? Boolean(options.hasBloomsAndFruit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, padTiers, hasBloomsAndFruit, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sonoran_jade: {
            pad: '#4C9A52',
            padYoung: '#68B45E',
            woody: '#8B7352',
            sand: '#DEC08A',
            rock: '#C27D52',
            spine: '#F4E5B8',
            fruit: '#C92A4C',
            petal: '#FFB938',
            glow: '#FFAE2B',
            grass: '#94A656'
        },
        mojave_sage: {
            pad: '#5E8E72',
            padYoung: '#7BA888',
            woody: '#7F6B50',
            sand: '#D9BE94',
            rock: '#A8795E',
            spine: '#EFE4C8',
            fruit: '#B5385A',
            petal: '#F29F3D',
            glow: '#FFD15C',
            grass: '#8C9B62'
        },
        sunset_agave: {
            pad: '#448B6E',
            padYoung: '#67A87D',
            woody: '#7E5E44',
            sand: '#D8A97C',
            rock: '#B86246',
            spine: '#F8DFAA',
            fruit: '#D42E58',
            petal: '#FF5C7A',
            glow: '#FF6B9A',
            grass: '#9E9650'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_jade;
    const accentHex = resolveHex(accentColor, pal.petal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clusterSpread,
        padTiers,
        rMound: 0.56 * clusterSpread * S,
        moundH: 0.14 * S,
        padBaseH: 0.30 * S,
        padBaseW: 0.21 * S,
        padThickRatio: 0.34,
        rFruit: 0.042 * S,
        fruitH: 0.098 * S,
        rSpineBase: 0.011 * S,
        spineLen: 0.036 * S
    });

    const matSand = makeMat('mat_pp_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.0
    });
    const matRock = makeMat('mat_pp_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
    });
    const matWoody = makeMat('mat_pp_woody', 'wood_natural', {
        color: pal.woody, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matPad = makeMat('mat_pp_pad', 'organic_skin', {
        color: pal.pad, roughness: 0.46, metalness: 0.03, microKind: 'hide_wrinkle',
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.04, weathering: roleProfile.weatheringPreset
    });
    const matPadYoung = makeMat('mat_pp_pad_young', 'organic_skin', {
        color: pal.padYoung, roughness: 0.42, metalness: 0.03, microKind: 'hide_wrinkle',
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.05
    });
    const matSpine = makeMat('mat_pp_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matFruit = makeMat('mat_pp_fruit', 'primary_surface', {
        color: pal.fruit, roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.20,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matPetal = makeMat('mat_pp_petal', 'cloth_accent', {
        color: accentHex, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matNectar = makeMat('mat_pp_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGrass = makeMat('mat_pp_grass', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.woody, tipColor: pal.grass }),
        alphaTest: 0.35, roughness: 0.82, metalness: 0.01, side: THREE.DoubleSide,
        aoMode: 'warm', aoBottom: 0.48, aoTop: 1.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_jade;
        const acc = rHex(applied.accentColor, p.petal);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pp_sand) matByName.mat_pp_sand.color.set(p.sand);
        if (matByName.mat_pp_rock) matByName.mat_pp_rock.color.set(p.rock);
        if (matByName.mat_pp_woody) matByName.mat_pp_woody.color.set(p.woody);
        if (matByName.mat_pp_pad) matByName.mat_pp_pad.color.set(p.pad);
        if (matByName.mat_pp_pad_young) matByName.mat_pp_pad_young.color.set(p.padYoung);
        if (matByName.mat_pp_spine) matByName.mat_pp_spine.color.set(p.spine);
        if (matByName.mat_pp_fruit) matByName.mat_pp_fruit.color.set(p.fruit);
        if (matByName.mat_pp_petal) matByName.mat_pp_petal.color.set(acc);
        if (matByName.mat_pp_nectar_glow) {
            matByName.mat_pp_nectar_glow.color.set(glw);
            setDayEmissive(matByName.mat_pp_nectar_glow, glw, 0.18);
            setNightEmissive(matByName.mat_pp_nectar_glow, glw, 1.55);
        }
    });

    // 1. Grounded desert diorama mound (flat bottom at y = 0, domed sandy top)
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound * 1.0, L.moundH * 0.28],
        [L.rMound * 0.90, L.moundH * 0.72],
        [L.rMound * 0.54, L.moundH * 0.96],
        [0, L.moundH]
    ], lodSeg(18, 12), [1.06, 1.0, 0.94]);
    const moundMesh = markNamedPart(makeMesh('desert_sand_mound', moundGeo, matSand));
    animGroup.add(moundMesh);

    const innerDuneGeo = makeSmoothBlob(L.rMound * 0.52, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.2, scaleX: 1.2, scaleY: 0.22, scaleZ: 1.05
    });
    const innerDune = makeMesh('desert_sand_drift', innerDuneGeo, matSand);
    innerDune.position.set(-0.08 * L.clusterSpread * S, L.moundH * 0.68, 0.06 * L.clusterSpread * S);
    animGroup.add(innerDune);

    // 2. Chiseled sandstone nurse rocks & front-right desert trail marker stone
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.07 * S, 0], r: 0.14 * S },
        { op: 'add', pos: [0.09 * S, 0.05 * S, 0.04 * S], r: 0.10 * S },
        { op: 'add', pos: [-0.07 * S, 0.06 * S, -0.04 * S], r: 0.095 * S }
    ], { resolution: lodSeg(14, 10), blend: 0.05 * S, noiseAmp: 0.015 * S, seed: 17 })));
    const heroRock = markNamedPart(makeMesh('sandstone_rock_main', heroRockGeo, matRock));
    heroRock.position.set(-0.32 * L.clusterSpread * S, 0.02 * S, -0.24 * L.clusterSpread * S);
    heroRock.rotation.y = 0.65;
    animGroup.add(heroRock);

    const rockBGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.11 * S, {
        wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.08, seed: 31
    }));
    const rockB = makeMesh('sandstone_rock_rear', rockBGeo, matRock);
    rockB.position.set(0.30 * L.clusterSpread * S, 0.055 * S, -0.22 * L.clusterSpread * S);
    rockB.rotation.set(0.06, -0.52, -0.05);
    animGroup.add(rockB);

    const trailStone = markNamedPart(makeMesh(
        'desert_trail_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.11 * S, 0.028 * S, 2, 2.35, 0.88)),
        matRock
    ));
    trailStone.position.set(0.30 * L.clusterSpread * S, 0.075 * S, 0.25 * L.clusterSpread * S);
    trailStone.rotation.set(-0.10, -0.46, 0.04);
    animGroup.add(trailStone);

    const motifMat = makeCanvasDecal('mat_pp_sunburst_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.rock, primaryColor: '#F5DCA0', accentColor: pal.fruit, transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.04 });
    mountSurfaceDecal('trail_stone_sunburst', trailStone, motifMat, [0.11 * S, 0.08 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const pebbleGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.05, seed: 44 });
    for (const [pi, px, pz, ps, ry] of [
        [1, -0.34 * L.clusterSpread * S, 0.22 * L.clusterSpread * S, 1.0, 0.4],
        [2, 0.14 * L.clusterSpread * S, 0.36 * L.clusterSpread * S, 0.78, 1.3],
        [3, -0.04 * L.clusterSpread * S, -0.36 * L.clusterSpread * S, 0.92, -0.8]
    ]) {
        const peb = makeMesh(`desert_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, 0.045 * S, pz);
        peb.scale.setScalar(ps);
        peb.rotation.y = ry;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Asymmetric weathered desert driftwood twig tucked along front-left flank
    const twigGeo = makeTaperedTube([
        [-0.38 * L.clusterSpread * S, 0.04 * S, 0.06 * L.clusterSpread * S],
        [-0.24 * L.clusterSpread * S, 0.075 * S, 0.18 * L.clusterSpread * S],
        [-0.12 * L.clusterSpread * S, 0.068 * S, 0.29 * L.clusterSpread * S],
        [-0.02 * L.clusterSpread * S, 0.045 * S, 0.34 * L.clusterSpread * S]
    ], [0.026 * S, 0.022 * S, 0.017 * S, 0.010 * S], lodSeg(10, 6), lodSeg(7, 5));
    const twigMesh = markNamedPart(makeMesh('desert_driftwood_twig', twigGeo, matWoody));
    animGroup.add(twigMesh);

    // 3. Shared reusable geometries for Opuntia pads, areole spines, tuna fruits & blossoms
    const padUnitGeo = makeLatheProfile([
        [0, 0],
        [0.19, 0.04],
        [0.37, 0.18],
        [0.49, 0.44],
        [0.50, 0.66],
        [0.41, 0.85],
        [0.24, 0.96],
        [0, 1.0]
    ], lodSeg(16, 10), [1.0, 1.0, L.padThickRatio]);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [0.056 * S, 0.045 * S],
        [0.042 * S, 0.095 * S],
        [0, 0.105 * S]
    ], lodSeg(10, 7));

    const areoleBudGeo = makeLatheProfile([
        [0, 0],
        [L.rSpineBase * 1.15, 0.004 * S],
        [L.rSpineBase * 0.55, 0.012 * S],
        [0, 0.015 * S]
    ], 6);

    const spineNeedleGeo = makeLatheProfile([
        [0, 0],
        [L.rSpineBase * 0.46, 0.003 * S],
        [L.rSpineBase * 0.24, L.spineLen * 0.58],
        [0, L.spineLen]
    ], 6);

    const fruitGeo = makeLatheProfile([
        [0, 0],
        [L.rFruit * 0.52, L.fruitH * 0.08],
        [L.rFruit * 0.95, L.fruitH * 0.42],
        [L.rFruit * 1.0, L.fruitH * 0.72],
        [L.rFruit * 0.78, L.fruitH * 0.94],
        [L.rFruit * 0.44, L.fruitH * 1.0],
        [L.rFruit * 0.24, L.fruitH * 0.88],
        [0, L.fruitH * 0.84]
    ], lodSeg(12, 8));

    const petalGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0.010 * S],
        [0.025 * S, 0.036 * S],
        [0.021 * S, 0.062 * S],
        [0, 0.074 * S]
    ], 8, [1.0, 1.0, 0.28]);

    const stamenGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0 });

    const padNodes = [];
    let padIndex = 0;

    const addAreolesToPad = (padGroup, padW, padH, thickZ, dense) => {
        const spots = dense
            ? [[-0.24, 0.34], [0.22, 0.38], [0.0, 0.56], [-0.26, 0.68], [0.25, 0.72]]
            : [[-0.22, 0.42], [0.22, 0.48], [0.0, 0.70]];
        for (const [si, [uX, uY]] of spots.entries()) {
            const halfWAtY = padW * 0.5 * Math.sin(Math.min(0.95, uY) * Math.PI * 0.88 + 0.25);
            const lx = uX * padW;
            const ly = uY * padH;
            const edgeFactor = Math.max(0.25, 1 - Math.pow(lx / Math.max(0.01, halfWAtY), 2));
            const surfZ = thickZ * 0.5 * Math.sqrt(edgeFactor) - 0.005 * S;
            for (const fz of [-1, 1]) {
                const bud = makeMesh(`areole_${padIndex}_${si}_${fz > 0 ? 'f' : 'b'}`, areoleBudGeo, matSpine, false);
                bud.position.set(lx, ly, fz * surfZ);
                bud.rotation.x = fz * Math.PI * 0.5;
                padGroup.add(bud);

                const sp = makeMesh(`spine_${padIndex}_${si}_${fz > 0 ? 'f' : 'b'}`, spineNeedleGeo, matSpine, false);
                sp.position.set(lx, ly, fz * (surfZ + 0.003 * S));
                sp.rotation.set(fz * (Math.PI * 0.44 + (rand() - 0.5) * 0.14), 0, (uX > 0 ? -0.22 : 0.22));
                padGroup.add(sp);
            }
        }
    };

    const spawnPad = (parentObj, spec) => {
        padIndex += 1;
        const g = new THREE.Group();
        g.name = `cactus_pad_grp_${padIndex}`;
        g.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        g.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        parentObj.add(g);

        const pW = spec.w;
        const pH = spec.h;
        const pThick = pW * L.padThickRatio;
        const mat = spec.tier >= 3 ? matPadYoung : matPad;
        const m = makeMesh(`cactus_pad_${padIndex}`, padUnitGeo, mat);
        m.scale.set(pW, pH, pW);
        if (spec.tier === 1) markNamedPart(m);
        g.add(m);

        addAreolesToPad(g, pW, pH, pThick, spec.tier <= 2);

        const node = { group: g, w: pW, h: pH, tier: spec.tier, hasChildAtRim: false };
        padNodes.push(node);
        return node;
    };

    // Tier 1: 3 sturdy basal pads emerging from corky woody collars seated in the sand mound
    const baseClumps = [
        { x: 0.0, z: 0.0, w: L.padBaseW * 1.12, h: L.padBaseH * 1.08, rot: [0.06, 0.18, -0.05] },
        { x: -0.20 * L.clusterSpread * S, z: 0.14 * L.clusterSpread * S, w: L.padBaseW * 0.96, h: L.padBaseH * 0.92, rot: [0.16, 0.88, 0.14] },
        { x: 0.21 * L.clusterSpread * S, z: -0.08 * L.clusterSpread * S, w: L.padBaseW * 0.98, h: L.padBaseH * 0.96, rot: [-0.14, -0.74, -0.16] }
    ];

    const tier1Nodes = [];
    for (const [ci, bc] of baseClumps.entries()) {
        const collar = makeMesh(`cactus_woody_collar_${ci + 1}`, collarGeo, matWoody);
        collar.position.set(bc.x, L.moundH * 0.56, bc.z);
        animGroup.add(collar);
        tier1Nodes.push(spawnPad(animGroup, {
            pos: [bc.x, L.moundH * 0.72, bc.z],
            rot: bc.rot,
            w: bc.w,
            h: bc.h,
            tier: 1
        }));
    }

    // Tier 2: 6 secondary pads branching from Tier 1 rims (embedded 0.032 * S into parent rim)
    const tier2Specs = [
        { parent: tier1Nodes[0], uX: -0.28, uY: 0.82, wMul: 0.88, hMul: 0.88, rot: [0.10, 0.36, 0.42] },
        { parent: tier1Nodes[0], uX: 0.26, uY: 0.84, wMul: 0.86, hMul: 0.90, rot: [-0.08, -0.44, -0.36] },
        { parent: tier1Nodes[1], uX: -0.24, uY: 0.82, wMul: 0.84, hMul: 0.84, rot: [0.14, 0.52, 0.38] },
        { parent: tier1Nodes[1], uX: 0.22, uY: 0.85, wMul: 0.82, hMul: 0.86, rot: [-0.12, -0.32, -0.28] },
        { parent: tier1Nodes[2], uX: -0.22, uY: 0.84, wMul: 0.85, hMul: 0.85, rot: [0.08, 0.40, 0.34] },
        { parent: tier1Nodes[2], uX: 0.26, uY: 0.80, wMul: 0.82, hMul: 0.82, rot: [-0.15, -0.48, -0.42] }
    ];

    const tier2Nodes = [];
    for (const sp of tier2Specs) {
        sp.parent.hasChildAtRim = true;
        tier2Nodes.push(spawnPad(sp.parent.group, {
            pos: [sp.uX * sp.parent.w, sp.uY * sp.parent.h - 0.025 * S, 0],
            rot: sp.rot,
            w: sp.parent.w * sp.wMul,
            h: sp.parent.h * sp.hMul,
            tier: 2
        }));
    }

    // Tier 3 (when padTiers >= 3): 6 tertiary pads for full hero desert cluster silhouette
    const tier3Nodes = [];
    if (L.padTiers >= 3) {
        const tier3Specs = [
            { parent: tier2Nodes[0], uX: -0.18, uY: 0.86, wMul: 0.82, hMul: 0.84, rot: [0.12, 0.42, 0.28] },
            { parent: tier2Nodes[0], uX: 0.24, uY: 0.82, wMul: 0.78, hMul: 0.80, rot: [-0.10, -0.50, -0.35] },
            { parent: tier2Nodes[1], uX: 0.14, uY: 0.88, wMul: 0.84, hMul: 0.86, rot: [0.08, -0.28, -0.22] },
            { parent: tier2Nodes[2], uX: -0.16, uY: 0.84, wMul: 0.80, hMul: 0.82, rot: [0.14, 0.48, 0.32] },
            { parent: tier2Nodes[4], uX: -0.10, uY: 0.86, wMul: 0.82, hMul: 0.84, rot: [-0.12, 0.34, 0.20] },
            { parent: tier2Nodes[5], uX: 0.20, uY: 0.82, wMul: 0.78, hMul: 0.78, rot: [0.10, -0.40, -0.34] }
        ];
        for (const sp of tier3Specs) {
            sp.parent.hasChildAtRim = true;
            tier3Nodes.push(spawnPad(sp.parent.group, {
                pos: [sp.uX * sp.parent.w, sp.uY * sp.parent.h - 0.022 * S, 0],
                rot: sp.rot,
                w: sp.parent.w * sp.wMul,
                h: sp.parent.h * sp.hMul,
                tier: 3
            }));
        }
    }

    // Tier 4 (when padTiers >= 4): 4 lively young crown pads
    const tier4Nodes = [];
    if (L.padTiers >= 4 && tier3Nodes.length > 0) {
        const tier4Specs = [
            { parent: tier3Nodes[0], uX: 0.08, uY: 0.86, wMul: 0.76, hMul: 0.78, rot: [0.06, -0.36, -0.18] },
            { parent: tier3Nodes[2], uX: -0.12, uY: 0.86, wMul: 0.78, hMul: 0.80, rot: [-0.08, 0.44, 0.24] },
            { parent: tier3Nodes[3], uX: 0.14, uY: 0.84, wMul: 0.74, hMul: 0.76, rot: [0.12, -0.30, -0.26] },
            { parent: tier3Nodes[4], uX: -0.10, uY: 0.86, wMul: 0.76, hMul: 0.78, rot: [-0.10, 0.38, 0.20] }
        ];
        for (const sp of tier4Specs) {
            sp.parent.hasChildAtRim = true;
            tier4Nodes.push(spawnPad(sp.parent.group, {
                pos: [sp.uX * sp.parent.w, sp.uY * sp.parent.h - 0.018 * S, 0],
                rot: sp.rot,
                w: sp.parent.w * sp.wMul,
                h: sp.parent.h * sp.hMul,
                tier: 4
            }));
        }
    }

    // 4. Sculpted Prickly Pear "Tuna" Fruits & Multi-Petal Desert Blossoms
    if (hasBloomsAndFruit) {
        const crownNodes = padNodes.filter((n) => n.tier === L.padTiers || (n.tier === L.padTiers - 1 && !n.hasChildAtRim));
        let fruitIdx = 0;
        let flowerIdx = 0;

        for (const [ni, node] of crownNodes.entries()) {
            // Place 1–2 glossy prickly pear fruits along the upper pad rim
            const fruitOffsets = ni % 2 === 0 ? [-0.22, 0.24] : [0.18];
            for (const uX of fruitOffsets) {
                fruitIdx += 1;
                const fr = makeMesh(`prickly_pear_fruit_${fruitIdx}`, fruitGeo, matFruit);
                const yRim = node.h * (0.95 - Math.abs(uX) * 0.35) - 0.018 * S;
                fr.position.set(uX * node.w, yRim, 0);
                fr.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, -uX * 1.15);
                if (fruitIdx === 1) markNamedPart(fr);
                node.group.add(fr);
            }

            // Place sculpted desert blossom on alternating crown pads
            if (ni % 2 === 0 || ni === 1) {
                flowerIdx += 1;
                const flGrp = new THREE.Group();
                flGrp.name = `desert_blossom_${flowerIdx}`;
                flGrp.position.set(0, node.h * 0.96 - 0.014 * S, 0);
                flGrp.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
                node.group.add(flGrp);

                const core = makeMesh(`blossom_core_${flowerIdx}`, stamenGeo, matNectar, false);
                core.position.set(0, 0.022 * S, 0);
                if (flowerIdx === 1) markNamedPart(core);
                flGrp.add(core);

                const petalCount = 6;
                for (let p = 0; p < petalCount; p++) {
                    const ang = (p / petalCount) * Math.PI * 2;
                    const pet = makeMesh(`blossom_petal_${flowerIdx}_${p + 1}`, petalGeo, matPetal, false);
                    pet.position.set(Math.cos(ang) * 0.012 * S, 0.008 * S, Math.sin(ang) * 0.012 * S);
                    pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
                    pet.rotateX(0.76);
                    flGrp.add(pet);
                }
            }
        }
    }

    // 5. Grounded arid scrub grass tufts tucked into rock crevices
    const grassSpots = [
        [-0.22 * L.clusterSpread * S, L.moundH * 0.62, -0.26 * L.clusterSpread * S, 0.18 * S, 0.16 * S],
        [0.34 * L.clusterSpread * S, L.moundH * 0.54, -0.06 * L.clusterSpread * S, 0.16 * S, 0.14 * S],
        [-0.36 * L.clusterSpread * S, L.moundH * 0.52, 0.12 * L.clusterSpread * S, 0.15 * S, 0.13 * S]
    ];
    for (const [gi, [gx, gy, gz, gw, gh]] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`arid_scrub_tuft_${gi + 1}`, matGrass, {
            blades: 5, width: gw, height: gh, tiltDeg: 28, shadow: false
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = gi * 1.15;
        animGroup.add(clump);
    }

    padUnitGeo.dispose();
    collarGeo.dispose();
    areoleBudGeo.dispose();
    spineNeedleGeo.dispose();
    fruitGeo.dispose();
    petalGeo.dispose();
    stamenGeo.dispose();

    // 6. Standard static_diorama sockets & analytical colliders
    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_prickly_pear_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_prickly_pear_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });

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