// Asset: hex_crystal_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy Crystal Deposit Tile (1.732m grid-locked, static_diorama)

export const meta = {
    id: 'hex_crystal_tile',
    name: 'Hex Crystal Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'crystal', 'mineral', 'resource', 'strategy', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_geode', options: ['amethyst_geode', 'aether_cyan', 'solar_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        crystalCount: { type: 'number', group: 'structure', default: 5, min: 2, max: 7, step: 1 },
        hasMiningLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode Ridge', values: { colorway: 'amethyst_geode', accentColor: '', elevationLevel: 2, crystalCount: 5, hasMiningLantern: true, nightMode: false } },
        compact_min: { label: 'Low Crystal Flat', values: { colorway: 'amethyst_geode', accentColor: '', elevationLevel: 1, crystalCount: 2, hasMiningLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Citrine Summit', values: { colorway: 'solar_citrine', accentColor: '', elevationLevel: 4, crystalCount: 7, hasMiningLantern: true, nightMode: false } },
        night_or_state: { label: 'Aether Night Vein', values: { colorway: 'aether_cyan', accentColor: '#00E5FF', elevationLevel: 3, crystalCount: 6, hasMiningLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Aether Crag', values: { colorway: 'aether_cyan', accentColor: '#FF3B6B', elevationLevel: 3, crystalCount: 4, hasMiningLantern: false, nightMode: false } }
    },
    relatedAssets: ['hex_mana_spring_tile', 'hex_ancient_mine_tile', 'hex_obsidian_ridge_tile', 'hex_arcane_monolith_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_geode', 'aether_cyan', 'solar_citrine'], 'amethyst_geode');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const crystalCount = clampInt(options.crystalCount, 2, 7, 5);
    const hasMiningLantern = options.hasMiningLantern !== undefined ? Boolean(options.hasMiningLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, crystalCount, hasMiningLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_geode: { bedrock: '#3B3D4A', cap: '#5A5E72', rock: '#6F7588', matrix: '#2F2442', crystal: '#A64DFF', wood: '#8B5E3C', brass: '#D4A24C', lantern: '#FF9E2C' },
        aether_cyan: { bedrock: '#374454', cap: '#5B7083', rock: '#768B9E', matrix: '#1E3548', crystal: '#00E5FF', wood: '#7A5438', brass: '#C8A85A', lantern: '#00E5FF' },
        solar_citrine: { bedrock: '#453C38', cap: '#7D6A58', rock: '#8C7A68', matrix: '#4A311D', crystal: '#FFAE2B', wood: '#6E4726', brass: '#D4A24C', lantern: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_geode;
    const glowHex = resolveHex(accentColor, pal.crystal);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const tierH = 0.135;
    const terraceTopY = elevationLevel > 1 ? (elevationLevel - 1) * tierH + 0.01 : 0.002;
    const daisH = 0.024;
    const daisProtrude = 0.016;
    const topY = terraceTopY + daisProtrude;

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.06,
        tierH,
        terraceTopY,
        daisH,
        daisProtrude,
        topY,
        rDais: 0.145
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.87, metalness: 0.04
    });
    const matMatrix = makeMat('mat_hex_matrix', 'secondary_trim', {
        color: pal.matrix, roughness: 0.34, metalness: 0.14
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_hex_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.55, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_hex_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.10,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('mat_hex_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.bedrock, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_geode;
        const g = rHex(applied.accentColor, p.crystal);
        const lCol = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_matrix) matByName.mat_hex_matrix.color.set(p.matrix);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_crystal) {
            matByName.mat_hex_crystal.color.set(g);
            setDayEmissive(matByName.mat_hex_crystal, g, 0.38);
            setNightEmissive(matByName.mat_hex_crystal, g, 1.55);
        }
        if (matByName.mat_hex_lantern_glow) {
            matByName.mat_hex_lantern_glow.color.set(lCol);
            setDayEmissive(matByName.mat_hex_lantern_glow, lCol, 0.30);
            setNightEmissive(matByName.mat_hex_lantern_glow, lCol, 1.65);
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

    const getTierRadius = (lv) => L.R * (0.80 - (lv - 1) * 0.12);

    const getSurfaceY = (x, z) => {
        const ap = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            if (ap <= getTierRadius(lv) * 0.8660254 - 0.03) return lv * L.tierH + 0.01;
        }
        return 0.002;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = getTierRadius(lv);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const daisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rDais), L.daisH, 0.006, { axis: 'y', bevelSegments: 1 }));
    const daisMesh = markNamedPart(makeMesh('hex_center_dais', daisGeo, matRock));
    daisMesh.position.set(0, L.topY - L.daisH * 0.5, 0);
    animGroup.add(daisMesh);
    daisGeo.dispose();

    mountSurfaceDecal('hex_rune_decal', daisMesh, decalRuneMat, [L.rDais * 1.48, L.rDais * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const makeCrystalSpireGeo = (rBase, height) => {
        const pairs = [
            [0, 0],
            [rBase * 0.88, 0],
            [rBase, height * 0.16],
            [rBase * 0.92, height * 0.72],
            [0, height]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, 6)));
    };

    const topApothem = elevationLevel > 1 ? getTierRadius(elevationLevel - 1) * 0.8660254 : 0.85;
    const ringBaseDist = Math.min(0.30, Math.max(0.22, topApothem * 0.58));

    const heroSpireGeo = makeCrystalSpireGeo(0.088, 0.44);
    const medSpireGeo = makeCrystalSpireGeo(0.068, 0.30);
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.072, 0.105, 0.065, 6)));

    for (let i = 0; i < crystalCount; i++) {
        const isHero = i === 0;
        const ang = isHero ? -2.35 : -2.35 + (i / crystalCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const dist = isHero ? ringBaseDist * 0.88 : ringBaseDist * (0.78 + (i % 2) * 0.20);
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;
        const baseY = getSurfaceY(cx, cz);

        const cMesh = markNamedPart(makeMesh(`hex_crystal_spire_${i + 1}`, isHero ? heroSpireGeo : medSpireGeo, matCrystal, false));
        cMesh.position.set(cx, baseY - 0.025, cz);
        const sY = isHero ? 1.08 : 0.82 + (i % 3) * 0.16;
        const sXZ = isHero ? 1.05 : 0.85 + (i % 2) * 0.15;
        cMesh.scale.set(sXZ, sY, sXZ);
        cMesh.rotation.set(Math.sin(ang) * (isHero ? 0.14 : 0.24), ang + 0.3, -Math.cos(ang) * (isHero ? 0.14 : 0.24));
        animGroup.add(cMesh);

        const colMesh = makeMesh(`hex_crystal_collar_${i + 1}`, collarGeo, matMatrix);
        colMesh.position.set(cx, baseY + 0.012, cz);
        colMesh.scale.set(sXZ * 1.08, 1.0, sXZ * 1.08);
        colMesh.rotation.y = ang;
        animGroup.add(colMesh);
    }
    heroSpireGeo.dispose();
    medSpireGeo.dispose();
    collarGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115, 0)));
    for (let b = 0; b < 4; b++) {
        const ba = (b / 4) * Math.PI * 2 + 0.55;
        const br = Math.min(0.36, topApothem * 0.66);
        const bx = Math.cos(ba) * br;
        const bz = Math.sin(ba) * br;
        const by = getSurfaceY(bx, bz);
        const bMesh = makeMesh(`hex_boulder_${b + 1}`, boulderGeo, b % 2 === 0 ? matRock : matMatrix);
        bMesh.position.set(bx, by + 0.025, bz);
        bMesh.scale.set(1.12, 0.68 + (b % 2) * 0.18, 0.94);
        bMesh.rotation.set((rand() - 0.5) * 0.22, ba, (rand() - 0.5) * 0.22);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const shardGeo = makeCrystalSpireGeo(0.036, 0.13);
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2 + 1.05;
        const sr = Math.min(0.32, topApothem * 0.56);
        const sx = Math.cos(sa) * sr;
        const sz = Math.sin(sa) * sr;
        const sy = getSurfaceY(sx, sz);
        const sh = makeMesh(`hex_crystal_shard_${s + 1}`, shardGeo, matCrystal, false);
        sh.position.set(sx, sy - 0.018, sz);
        sh.rotation.set(0.28 * Math.sin(sa), sa, -0.28 * Math.cos(sa));
        animGroup.add(sh);
    }
    shardGeo.dispose();

    const veinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.055, 0.012, { smoothness: 2.2 }));
    for (let v = 0; v < 3; v++) {
        const va = (v / 3) * Math.PI * 2 - 0.35;
        const vr = 0.52;
        const vx = Math.cos(va) * vr;
        const vz = Math.sin(va) * vr;
        const vy = getSurfaceY(vx, vz);
        const vMesh = makeMesh(`hex_vein_node_${v + 1}`, veinGeo, matMatrix);
        vMesh.position.set(vx, vy + 0.01, vz);
        vMesh.rotation.y = -va;
        animGroup.add(vMesh);
    }
    veinGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.056, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const pr = 0.62 + (p % 2) * 0.06;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = getSurfaceY(px, pz);
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.18, 0.52, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (hasMiningLantern) {
        const lx = 0.54;
        const lz = 0.28;
        const ly = getSurfaceY(lx, lz);
        const postH = 0.34;

        const postGeo = makeRoundedBox(0.044, postH, 0.044, 0.010, { smoothness: 2.3 });
        const postMesh = markNamedPart(makeMesh('hex_lantern_post', postGeo, matWood));
        postMesh.position.set(lx, ly + postH * 0.5 - 0.025, lz);
        animGroup.add(postMesh);
        postGeo.dispose();

        const armTopY = ly + postH - 0.045;
        const armTipX = lx - 0.11;
        const armMesh = makeStrutBetween('hex_lantern_arm', [lx + 0.01, armTopY, lz], [armTipX, armTopY + 0.015, lz], [0.016, 0.013], matWood, { embed: 0.012, parent: animGroup });
        markNamedPart(armMesh);
        makeStrutBetween('hex_lantern_brace', [lx, armTopY - 0.075, lz], [lx - 0.065, armTopY + 0.005, lz], 0.011, matBrass, { embed: 0.01, parent: animGroup });

        const capLanGeo = makeLatheProfile([[0, 0], [0.046, 0.004], [0.036, 0.024], [0.014, 0.044], [0, 0.048]], 6);
        const capLan = markNamedPart(makeMesh('hex_lantern_cap', capLanGeo, matBrass));
        capLan.position.set(armTipX, armTopY - 0.042, lz);
        animGroup.add(capLan);
        capLanGeo.dispose();

        const coreGeo = makeFaceted(new THREE.CylinderGeometry(0.026, 0.022, 0.056, 6));
        const coreMesh = markNamedPart(makeMesh('hex_lantern_core', coreGeo, matLanternGlow, false));
        coreMesh.position.set(armTipX, armTopY - 0.068, lz);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const baseLanGeo = makeRoundedBox(0.062, 0.018, 0.062, 0.005, { smoothness: 2.2 });
        const baseLan = makeMesh('hex_lantern_base', baseLanGeo, matBrass);
        baseLan.position.set(armTipX, armTopY - 0.100, lz);
        animGroup.add(baseLan);
        baseLanGeo.dispose();

        const kx = -0.50;
        const kz = 0.34;
        const ky = getSurfaceY(kx, kz);
        const crateGeo = makeRecessedPanel(0.14, 0.088, 0.12, 0.018, 0.045, 0.008, { upAxis: '+y' });
        const crateMesh = markNamedPart(makeMesh('hex_ore_crate', crateGeo, matWood));
        crateMesh.position.set(kx, ky + 0.032, kz);
        crateMesh.rotation.y = 0.42;
        animGroup.add(crateMesh);
        crateGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        for (const [gi, gx, gz] of [[1, -0.026, -0.012], [2, 0.024, 0.014], [3, 0.002, -0.022]]) {
            const gMesh = makeMesh(`hex_crate_gem_${gi}`, gemGeo, matCrystal, false);
            gMesh.position.set(kx + gx, ky + 0.064, kz + gz);
            gMesh.scale.set(0.85, 1.35, 0.85);
            gMesh.rotation.set(0.2 * gi, gi * 1.1, -0.15 * gi);
            animGroup.add(gMesh);
        }
        gemGeo.dispose();
    }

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