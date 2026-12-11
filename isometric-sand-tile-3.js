// Asset: isometric_sand_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked isometric desert sand tile with layered strata, sculpted wind dunes, sandstone outcrops, vinyl cactus, and optional hieroglyphic sun obelisk.

export const meta = {
    id: 'isometric_sand_tile',
    name: 'Isometric Sand Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'isometric_grid', 'walkable_surface'],
    sceneTags: ['isometric', 'sand', 'tile', 'desert', 'dune', 'terrain', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        duneHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.18, max: 0.54, step: 0.06 },
        rockCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasDesertRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sunlit Sahara Dune', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 0.34, rockCount: 4, hasDesertRelic: true, nightMode: false } },
        compact_min: { label: 'Flat Desert Floor', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 0.18, rockCount: 2, hasDesertRelic: false, nightMode: false } },
        grand_max: { label: 'High Mesa Relic Dune', values: { colorway: 'red_mesa', accentColor: '', duneHeight: 0.54, rockCount: 6, hasDesertRelic: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Oasis Glow', values: { colorway: 'moonlit_oasis', accentColor: '#00E5FF', duneHeight: 0.36, rockCount: 5, hasDesertRelic: true, nightMode: true } },
        alt_silhouette: { label: 'Barren Red Ridge', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', duneHeight: 0.42, rockCount: 4, hasDesertRelic: false, nightMode: false } }
    },
    relatedAssets: ['isometric_oasis_water_tile', 'isometric_sandstone_cliff_tile', 'isometric_desert_road_tile', 'isometric_ruined_arch_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeTaperedTube, makeLatheProfile,
        makeGroundFoliageClump, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_oasis'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const duneHeight = clamp(options.duneHeight, 0.18, 0.54, 0.34);
    const rockCount = clampInt(options.rockCount, 2, 6, 4);
    const hasDesertRelic = options.hasDesertRelic !== undefined ? Boolean(options.hasDesertRelic) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, duneHeight, rockCount, hasDesertRelic, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            bedrock: '#6E5A49', strata: '#B38456', sand: '#E5C487', duneHi: '#EED29B',
            rock: '#9E744F', flora: '#5B8F4E', clay: '#B85D3B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        red_mesa: {
            bedrock: '#543D37', strata: '#9E563F', sand: '#D99364', duneHi: '#E5A87D',
            rock: '#874836', flora: '#6C7D46', clay: '#A64B32', brass: '#C99646', glow: '#FF7A2F'
        },
        moonlit_oasis: {
            bedrock: '#3F4756', strata: '#6B6E7D', sand: '#C9BFA9', duneHi: '#DCD4C2',
            rock: '#5E6574', flora: '#3E7A66', clay: '#8C6A5B', brass: '#C8B078', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = 0.24;
    const strataH = 0.16;
    const sandCapH = 0.14;
    const deckY = bedrockH + strataH + sandCapH - 0.016;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bedrockH,
        strataH,
        sandCapH,
        deckY,
        duneHeight,
        rockCount,
        hasDesertRelic: hasDesertRelic ? 1 : 0,
        relicBaseY: deckY + duneHeight * 0.28
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_tile_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.88, metalness: 0.02
    });
    const matSand = makeMat('mat_tile_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.86, metalness: 0.01
    });
    const matDune = makeMat('mat_tile_dune', 'primary_surface', {
        color: pal.duneHi, roughness: 0.84, metalness: 0.01
    });
    const matRock = makeMat('mat_tile_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.87, metalness: 0.03
    });
    const matFlora = makeMat('mat_tile_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.76, metalness: 0.02
    });
    const matClay = makeMat('mat_tile_clay', 'secondary_trim', {
        color: pal.clay, roughness: 0.58, metalness: 0.04
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_tile_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_strata) matByName.mat_tile_strata.color.set(p.strata);
        if (matByName.mat_tile_sand) matByName.mat_tile_sand.color.set(p.sand);
        if (matByName.mat_tile_dune) matByName.mat_tile_dune.color.set(p.duneHi);
        if (matByName.mat_tile_rock) matByName.mat_tile_rock.color.set(p.rock);
        if (matByName.mat_tile_flora) matByName.mat_tile_flora.color.set(p.flora);
        if (matByName.mat_tile_clay) matByName.mat_tile_clay.color.set(p.clay);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_crystal) {
            matByName.mat_tile_crystal.color.set(g);
            setDayEmissive(matByName.mat_tile_crystal, g, 0.36);
            setNightEmissive(matByName.mat_tile_crystal, g, 1.55);
        }
    });

    // 1. Grid-locked 2.000m x 2.000m multi-strata isometric earth block
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.016, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const strataGeo = makeRoundedBox(L.tileW - 0.024, L.strataH, L.tileD - 0.024, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const strataMesh = markNamedPart(makeMesh('tile_sandstone_strata', strataGeo, matStrata));
    strataMesh.position.set(0, L.bedrockH + L.strataH * 0.5 - 0.008, 0);
    animGroup.add(strataMesh);
    strataGeo.dispose();

    const strataRibGeo = makeRoundedBox(L.tileW - 0.012, 0.044, L.tileD - 0.012, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const strataRib = makeMesh('tile_strata_ledge', strataRibGeo, matRock);
    strataRib.position.set(0, L.bedrockH + 0.036, 0);
    animGroup.add(strataRib);
    strataRibGeo.dispose();

    const sandCapGeo = makeRoundedBox(L.tileW - 0.006, L.sandCapH, L.tileD - 0.006, 0.024, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const sandCapMesh = markNamedPart(makeMesh('tile_sand_cap', sandCapGeo, matSand));
    sandCapMesh.position.set(0, L.bedrockH + L.strataH + L.sandCapH * 0.5 - 0.016, 0);
    animGroup.add(sandCapMesh);
    sandCapGeo.dispose();

    // 2. Sculpted wind-swept primary & counter sand dunes (strictly within ±0.88m)
    const mainDuneGeo = makeSmoothBlob(0.56, {
        wSeg: 16, hSeg: 10, amp: 0.06, freq: 2.2,
        scaleX: 1.24, scaleY: L.duneHeight / 0.56, scaleZ: 0.96, seed: 11
    });
    const mainDune = markNamedPart(makeMesh('sand_dune_primary', mainDuneGeo, matDune));
    mainDune.position.set(-0.18, L.deckY - 0.05, -0.18);
    mainDune.rotation.y = 0.52;
    animGroup.add(mainDune);
    mainDuneGeo.dispose();

    const subDuneGeo = makeSmoothBlob(0.42, {
        wSeg: 14, hSeg: 8, amp: 0.05, freq: 2.4,
        scaleX: 1.18, scaleY: (L.duneHeight * 0.54) / 0.42, scaleZ: 0.88, seed: 29
    });
    const subDune = markNamedPart(makeMesh('sand_dune_secondary', subDuneGeo, matSand));
    subDune.position.set(0.32, L.deckY - 0.04, 0.34);
    subDune.rotation.y = -0.38;
    animGroup.add(subDune);
    subDuneGeo.dispose();

    // 3. Wind-blown sand ripple ridges across flat sand zones
    const rippleSpecs = [
        [[-0.74, L.deckY + 0.004, 0.52], [-0.36, L.deckY + 0.012, 0.62], [0.06, L.deckY + 0.008, 0.58]],
        [[-0.66, L.deckY + 0.004, 0.24], [-0.28, L.deckY + 0.014, 0.32], [0.12, L.deckY + 0.006, 0.22]],
        [[0.18, L.deckY + 0.004, -0.58], [0.46, L.deckY + 0.012, -0.44], [0.72, L.deckY + 0.004, -0.26]],
        [[-0.58, L.deckY + 0.004, 0.74], [-0.18, L.deckY + 0.010, 0.78], [0.22, L.deckY + 0.004, 0.74]]
    ];
    for (let i = 0; i < rippleSpecs.length; i++) {
        const ripGeo = makeTaperedTube(rippleSpecs[i], [0.012, 0.032, 0.012], 12, 6, {
            profile: 'd_trim', aspect: 0.42, normalHint: [0, 1, 0]
        });
        const rip = makeMesh(`sand_wind_ripple_${i + 1}`, ripGeo, matDune, false);
        animGroup.add(rip);
        ripGeo.dispose();
    }

    // 4. Sandstone boulders & scattered desert pebbles (structure knob: rockCount)
    const boulderCoords = [
        [0.54, L.deckY + 0.03, -0.42, 0.17, 0.78],
        [-0.62, L.deckY + 0.02, 0.14, 0.14, 0.72],
        [0.44, L.deckY + 0.03, 0.56, 0.13, 0.68],
        [-0.54, L.deckY + 0.05, -0.62, 0.15, 0.85],
        [0.68, L.deckY + 0.02, 0.08, 0.11, 0.74],
        [-0.14, L.deckY + 0.02, 0.68, 0.12, 0.66]
    ];
    for (let i = 0; i < rockCount; i++) {
        const [bx, by, bz, rRock, sy] = boulderCoords[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.15, scaleY: sy, scaleZ: 0.95, seed: 41 + i * 7
        })));
        const bMesh = markNamedPart(makeMesh(`sandstone_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matRock : matStrata));
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, i * 1.15 + 0.3, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    const pebbleCoords = [
        [0.36, -0.54], [0.68, -0.24], [-0.46, 0.34],
        [0.16, 0.46], [-0.68, -0.34], [0.58, 0.40]
    ];
    for (let p = 0; p < pebbleCoords.length; p++) {
        const [px, pz] = pebbleCoords[p];
        const peb = makeMesh(`desert_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, L.deckY + 0.012, pz);
        peb.scale.set(1.18, 0.52, 0.92);
        peb.rotation.y = p * 0.95;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 5. Stylized vinyl desert cactus & grounded dry scrub clumps
    const cactusProfile = [
        [0, 0], [0.075, 0.01], [0.092, 0.08], [0.088, 0.24],
        [0.074, 0.34], [0.042, 0.38], [0, 0.39]
    ];
    const cactusGeo = makeLatheProfile(cactusProfile, 12);
    const cactusBody = markNamedPart(makeMesh('desert_cactus_body', cactusGeo, matFlora));
    cactusBody.position.set(0.50, L.deckY - 0.02, -0.14);
    animGroup.add(cactusBody);
    cactusGeo.dispose();

    const armLGeo = makeTaperedTube([[0.50, L.deckY + 0.14, -0.14], [0.60, L.deckY + 0.16, -0.14], [0.62, L.deckY + 0.28, -0.14]], [0.044, 0.042, 0.036], 10, 8);
    const armL = makeMesh('desert_cactus_arm_l', armLGeo, matFlora);
    const armRGeo = makeTaperedTube([[0.50, L.deckY + 0.18, -0.14], [0.40, L.deckY + 0.20, -0.12], [0.39, L.deckY + 0.30, -0.12]], [0.038, 0.036, 0.032], 10, 8);
    const armR = makeMesh('desert_cactus_arm_r', armRGeo, matFlora);
    const blossomGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
    const blossom = makeMesh('desert_cactus_blossom', blossomGeo, matClay);
    blossom.position.set(0.50, L.deckY + 0.37, -0.14);
    animGroup.add(armL, armR, blossom);
    armLGeo.dispose(); armRGeo.dispose(); blossomGeo.dispose();

    for (const [ti, tx, tz, sc] of [[1, -0.48, 0.44, 1.0], [2, 0.64, -0.48, 0.82]]) {
        const tuft = makeGroundFoliageClump(`desert_scrub_tuft_${ti}`, matFlora, { blades: 6, width: 0.055 * sc, height: 0.14 * sc, tiltDeg: 28 });
        tuft.position.set(tx, L.deckY - 0.015, tz);
        animGroup.add(tuft);
    }

    // 6. Hero asymmetric desert relic: weathered sandstone waystone obelisk + hieroglyph decal + terracotta amphora
    if (hasDesertRelic) {
        const ox = -0.34;
        const oz = -0.32;
        const oy = L.relicBaseY;

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.16, 0.38, 0.022, 2, 2.5));
        const obPlinth = markNamedPart(makeMesh('relic_obelisk_plinth', plinthGeo, matStrata));
        obPlinth.position.set(ox, oy, oz);
        obPlinth.rotation.y = 0.22;
        animGroup.add(obPlinth);
        plinthGeo.dispose();

        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.60, 0.24, 0.022, 2, 2.5, 0.78));
        const obShaft = markNamedPart(makeMesh('relic_obelisk_shaft', shaftGeo, matRock));
        obShaft.position.set(ox, oy + 0.36, oz);
        obShaft.rotation.y = 0.22;
        animGroup.add(obShaft);
        shaftGeo.dispose();

        const collarGeo = makeRoundedBox(0.22, 0.055, 0.22, 0.012, 2, 2.5);
        const obCollar = makeMesh('relic_brass_collar', collarGeo, matBrass);
        obCollar.position.set(ox, oy + 0.65, oz);
        obCollar.rotation.y = 0.22;
        animGroup.add(obCollar);
        collarGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.145, 0.16, 4)));
        const obCap = markNamedPart(makeMesh('relic_obelisk_cap', capGeo, matStrata));
        obCap.position.set(ox, oy + 0.74, oz);
        obCap.rotation.y = 0.22 + Math.PI * 0.25;
        animGroup.add(obCap);
        capGeo.dispose();

        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
        const sunCrystal = markNamedPart(makeMesh('relic_sun_crystal', crysGeo, matCrystal, false));
        sunCrystal.position.set(ox, oy + 0.87, oz);
        sunCrystal.scale.set(0.85, 1.35, 0.85);
        sunCrystal.rotation.y = 0.45;
        animGroup.add(sunCrystal);
        crysGeo.dispose();

        const glyphMat = makeCanvasDecal('mat_relic_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.rock, primaryColor: pal.brass, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('relic_glyph_plaque', obShaft, glyphMat, [0.15, 0.34], {
            face: '+z', surfaceOffset: 0.006, conformToSurface: 'auto', parent: animGroup
        });

        const jarProfile = [
            [0, 0], [0.048, 0.008], [0.088, 0.085], [0.082, 0.155],
            [0.042, 0.205], [0.056, 0.235], [0.036, 0.242], [0, 0.235]
        ];
        const jarGeo = makeLatheProfile(jarProfile, 12);
        const jarMesh = markNamedPart(makeMesh('relic_desert_amphora', jarGeo, matClay));
        jarMesh.position.set(ox + 0.26, oy - 0.04, oz + 0.20);
        jarMesh.rotation.set(0.28, 0.4, -0.32);
        animGroup.add(jarMesh);
        jarGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.deckY + L.duneHeight * 0.22, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_sand_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}