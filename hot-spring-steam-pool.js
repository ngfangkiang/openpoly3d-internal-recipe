// Asset: hot_spring_steam_pool | Pack: nature | OpenPoly3D V1.0 Recipe
// Diorama geothermal hot spring pool with sculpted volcanic boulders, glossy mineral water,
// curling steam plumes, cedar duckboard deck, bamboo water spout, and carved stone lantern.

export const meta = {
    id: 'hot_spring_steam_pool',
    name: 'Hot Spring Steam Pool',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['geothermal_water', 'steam_vfx', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['nature', 'hot_spring', 'onsen', 'steam', 'pool', 'rock', 'water', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_mineral', options: ['jade_mineral', 'azure_glacier', 'amber_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        steamDensity: { type: 'select', group: 'structure', default: 'medium', options: ['low', 'medium', 'high'] },
        hasBambooSpoutAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Mineral Onsen', values: { colorway: 'jade_mineral', accentColor: '', poolRadius: 1.65, steamDensity: 'medium', hasBambooSpoutAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Rock Spring', values: { colorway: 'jade_mineral', accentColor: '', poolRadius: 1.35, steamDensity: 'low', hasBambooSpoutAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Glacier Bath', values: { colorway: 'azure_glacier', accentColor: '', poolRadius: 1.95, steamDensity: 'high', hasBambooSpoutAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sulfur Lantern Night', values: { colorway: 'amber_sulfur', accentColor: '#FF9E2C', poolRadius: 1.65, steamDensity: 'high', hasBambooSpoutAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Pool', values: { colorway: 'azure_glacier', accentColor: '#00E5FF', poolRadius: 1.80, steamDensity: 'medium', hasBambooSpoutAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_toro_lantern', 'wooden_onsen_bucket_bench', 'mossy_bamboo_fence_2m', 'steaming_geothermal_vent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeRecessedPanel, makeFlaredRoof, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_mineral', 'azure_glacier', 'amber_sulfur'], 'jade_mineral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.35, 1.95, 1.65);
    const steamDensity = pick(options.steamDensity, ['low', 'medium', 'high'], 'medium');
    const hasBambooSpoutAndLantern = options.hasBambooSpoutAndLantern !== undefined ? Boolean(options.hasBambooSpoutAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, steamDensity, hasBambooSpoutAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jade_mineral: {
            earth: '#6B5844', stone: '#737B84', stoneDark: '#4F5761', moss: '#56A846',
            water: '#4CC9C0', bed: '#2B8E8A', foam: '#E8FAF8', steam: '#F2FAF9',
            wood: '#9C6B3F', bamboo: '#6D9E4C', towel: '#FFF6E5', glow: '#FF9E2C'
        },
        azure_glacier: {
            earth: '#6C737E', stone: '#8B96A4', stoneDark: '#5B6574', moss: '#4C9A82',
            water: '#52C8F8', bed: '#247BA8', foam: '#EEF8FF', steam: '#F0F7FF',
            wood: '#7A5438', bamboo: '#5D8A5A', towel: '#F4F8FC', glow: '#00E5FF'
        },
        amber_sulfur: {
            earth: '#5B493E', stone: '#585A62', stoneDark: '#3D4048', moss: '#9C963C',
            water: '#56B8A8', bed: '#3A7A6E', foam: '#F6F2DA', steam: '#FAF5E8',
            wood: '#7D4B2A', bamboo: '#7E8F42', towel: '#F7EAD2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_mineral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPool: poolRadius * S,
        rPlinth: (poolRadius + 0.62) * S,
        plinthH: 0.28 * S,
        waterY: 0.44 * S,
        bedY: 0.26 * S,
        deckW: 1.05 * S,
        deckD: 0.62 * S,
        deckH: 0.07 * S,
        rBucket: 0.16 * S,
        bucketH: 0.22 * S,
        rLanternBase: 0.22 * S,
        lanternH: 1.02 * S,
        rSpout: 0.055 * S,
        steamCount: steamDensity === 'high' ? 6 : steamDensity === 'medium' ? 4 : 2
    });

    const matEarth = makeMat('mat_spring_earth', 'stone_mineral', { color: pal.earth, roughness: 0.91, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_spring_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_spring_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.04 });
    const matMoss = makeMat('mat_spring_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matWood = makeMat('mat_spring_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matBamboo = makeMat('mat_spring_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.54, metalness: 0.04 });
    const matBrass = makeMat('mat_spring_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matTowel = makeMat('mat_spring_towel', 'cloth_accent', { color: pal.towel, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matBed = makeMat('mat_spring_bed', 'secondary_trim', {
        color: pal.bed, roughness: 0.42, metalness: 0.05,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.24 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.24
    });
    const matWater = makeMat('mat_spring_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false, renderOrder: 2
    });
    const matFoam = makeMat('mat_spring_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.45, metalness: 0.02,
        transparent: true, opacity: 0.72, depthWrite: false, renderOrder: 3
    });
    const matSteam = makeMat('mat_spring_steam', 'glass_clear', {
        color: pal.steam, roughness: 0.90, metalness: 0.0,
        transparent: true, opacity: 0.34, depthWrite: false, vfxVertexFade: true, renderOrder: 4
    });
    const matGlow = makeMat('mat_spring_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: '#2E6F40', tipColor: pal.moss });
    const matFern = makeMat('mat_spring_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.84, metalness: 0.02, side: THREE.DoubleSide
    });

    registerMaterialEffect(matWater, { scrollUV: [0.03, 0.05] });
    registerMaterialEffect(matSteam, { scrollUV: [0, 0.16], pulseHz: 0.42, pulseAmpRange: [0.82, 1.0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_mineral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spring_earth) matByName.mat_spring_earth.color.set(p.earth);
        if (matByName.mat_spring_stone) matByName.mat_spring_stone.color.set(p.stone);
        if (matByName.mat_spring_stone_dark) matByName.mat_spring_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_spring_moss) matByName.mat_spring_moss.color.set(p.moss);
        if (matByName.mat_spring_wood) matByName.mat_spring_wood.color.set(p.wood);
        if (matByName.mat_spring_bamboo) matByName.mat_spring_bamboo.color.set(p.bamboo);
        if (matByName.mat_spring_towel) matByName.mat_spring_towel.color.set(p.towel);
        if (matByName.mat_spring_water) matByName.mat_spring_water.color.set(p.water);
        if (matByName.mat_spring_foam) matByName.mat_spring_foam.color.set(p.foam);
        if (matByName.mat_spring_steam) matByName.mat_spring_steam.color.set(p.steam);
        if (matByName.mat_spring_bed) {
            matByName.mat_spring_bed.color.set(p.bed);
            setDayEmissive(matByName.mat_spring_bed, p.water, 0.04);
            setNightEmissive(matByName.mat_spring_bed, p.water, 0.24);
        }
        if (matByName.mat_spring_lantern_glow) {
            matByName.mat_spring_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_spring_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_spring_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Earth Plinth & Inner Mineral Basin
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.96, L.plinthH * 0.68],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('pool_earth_plinth', plinthGeo, matEarth));
    animGroup.add(plinthMesh);

    const apronGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.87, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.84, L.plinthH + 0.045 * S],
        [0, L.plinthH + 0.045 * S]
    ], 24);
    animGroup.add(makeMesh('pool_stone_apron', apronGeo, matStoneDark));

    const bedGeo = makeLatheProfile([
        [0, L.bedY],
        [L.rPool * 0.94, L.bedY],
        [L.rPool * 0.98, L.bedY + 0.08 * S],
        [0, L.bedY + 0.08 * S]
    ], 24);
    const bedMesh = markNamedPart(makeMesh('pool_mineral_bed', bedGeo, matBed));
    animGroup.add(bedMesh);

    // Submerged river pebbles for top-down depth
    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.1 });
    for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2 + 0.35;
        const dist = (0.28 + (i % 3) * 0.22) * L.rPool;
        const peb = makeMesh(`pool_submerged_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStone : matStoneDark);
        peb.position.set(Math.cos(ang) * dist, L.bedY + 0.07 * S, Math.sin(ang) * dist);
        peb.rotation.y = ang * 1.4;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 2. Glossy Translucent Geothermal Water Surface & Rim Foam
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.03 * S],
        [L.rPool * 0.96, L.waterY - 0.03 * S],
        [L.rPool * 0.95, L.waterY],
        [0, L.waterY]
    ], 24);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    const rimPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const r = L.rPool * (0.86 + Math.sin(a * 3) * 0.03);
        rimPts.push([Math.cos(a) * r, L.waterY + 0.008 * S, Math.sin(a) * r]);
    }
    const rimFoam = makeMesh('pool_edge_foam', makeTaperedTube(rimPts, 0.022 * S, 28, 6, { closed: true }), matFoam, false);
    animGroup.add(rimFoam);

    // 3. Sculpted Volcanic Boulder Rim (Amphitheater Rise toward Rear -Z)
    const heroCragGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.42 * S, 0], rx: 0.62 * S, ry: 0.48 * S, rz: 0.52 * S },
        { op: 'add', pos: [0.36 * S, 0.26 * S, 0.12 * S], rx: 0.42 * S, ry: 0.34 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.34 * S, 0.28 * S, 0.10 * S], rx: 0.40 * S, ry: 0.36 * S, rz: 0.36 * S },
        { op: 'add', pos: [0.08 * S, 0.72 * S, -0.06 * S], rx: 0.36 * S, ry: 0.32 * S, rz: 0.30 * S }
    ], { resolution: 18, blend: 0.14, noiseAmp: 0.028, noiseFreq: 2.3, creaseAO: 0.32, seed: 19 }));
    const heroCrag = markNamedPart(makeMesh('pool_rear_crag_boulder', heroCragGeo, matStone));
    heroCrag.position.set(0.18 * S, L.plinthH - 0.02 * S, -(L.rPool + 0.08 * S));
    animGroup.add(heroCrag);

    const boulderAngles = [
        { deg: -145, rMul: 0.44, hMul: 0.88, dark: false, moss: true },
        { deg: -115, rMul: 0.40, hMul: 0.78, dark: true, moss: true },
        { deg: -72, rMul: 0.48, hMul: 0.96, dark: false, moss: true },
        { deg: -36, rMul: 0.42, hMul: 0.76, dark: true, moss: false },
        { deg: -6, rMul: 0.38, hMul: 0.64, dark: false, moss: true },
        { deg: 26, rMul: 0.34, hMul: 0.54, dark: true, moss: false },
        { deg: 52, rMul: 0.30, hMul: 0.44, dark: false, moss: false },
        { deg: 128, rMul: 0.32, hMul: 0.48, dark: true, moss: false },
        { deg: 158, rMul: 0.38, hMul: 0.62, dark: false, moss: true },
        { deg: 186, rMul: 0.42, hMul: 0.74, dark: true, moss: true }
    ];

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.1 });
    for (let i = 0; i < boulderAngles.length; i++) {
        const cfg = boulderAngles[i];
        const rad = (cfg.deg * Math.PI) / 180;
        const rBase = cfg.rMul * S;
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rBase, {
            wSeg: 10, hSeg: 8, amp: 0.14,
            scaleX: 1.18 + (i % 3) * 0.08,
            scaleY: cfg.hMul,
            scaleZ: 1.05 + ((i + 1) % 2) * 0.12,
            seed: 40 + i * 17
        }));
        const bMesh = makeMesh(`pool_rim_boulder_${i + 1}`, bGeo, cfg.dark ? matStoneDark : matStone);
        const orbitR = L.rPool + 0.06 * S;
        const bx = Math.cos(rad) * orbitR;
        const bz = Math.sin(rad) * orbitR;
        const by = L.plinthH + rBase * cfg.hMul * 0.52;
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.08, rad + 0.4, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);

        if (cfg.moss) {
            const mCap = makeMesh(`pool_boulder_moss_${i + 1}`, mossGeo, matMoss);
            mCap.position.set(bx, by + rBase * cfg.hMul * 0.72, bz);
            mCap.scale.setScalar(0.75 + (i % 3) * 0.18);
            mCap.rotation.y = rad;
            animGroup.add(mCap);
        }
    }
    const cragMoss = makeMesh('pool_crag_moss_cap', mossGeo, matMoss);
    cragMoss.position.set(0.22 * S, L.plinthH + 0.96 * S, -(L.rPool + 0.08 * S));
    cragMoss.scale.set(1.35, 1.0, 1.15);
    animGroup.add(cragMoss);
    mossGeo.dispose();

    // Grounded fern clumps tucked between rear & side boulders (clamped inside plinth)
    const fernSpots = [
        [L.rPool * 0.78, -(L.rPool * 0.78)],
        [-(L.rPool * 0.84), -(L.rPool * 0.62)],
        [-(L.rPool * 0.92), L.rPool * 0.24],
        [L.rPool * 0.88, L.rPool * 0.28]
    ];
    for (let fi = 0; fi < fernSpots.length; fi++) {
        const [fx, fz] = fernSpots[fi];
        const fern = makeGroundFoliageClump(`pool_fern_clump_${fi + 1}`, matFern, {
            blades: 6, width: 0.26 * S, height: 0.34 * S, tiltDeg: 34
        });
        fern.position.set(fx, L.plinthH + 0.01 * S, fz);
        fern.rotation.y = fi * 1.3;
        animGroup.add(fern);
    }

    // 4. Front-Entry Cedar Duckboard Deck, Stepping Stones, Wooden Bucket & Towel (+Z)
    const deckZ = L.rPool + 0.14 * S;
    const deckY = L.plinthH + 0.055 * S;
    const sleeperGeo = makeRoundedBox(0.10 * S, 0.05 * S, L.deckD * 0.88, 0.015 * S, 1, 2.4);
    for (const sx of [-0.36 * S, 0.36 * S]) {
        const sl = makeMesh(`deck_sleeper_${sx > 0 ? 'l' : 'r'}`, sleeperGeo, matWood);
        sl.position.set(sx, deckY, deckZ);
        animGroup.add(sl);
    }
    sleeperGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH * 0.62, 0.125 * S, 0.018 * S, 2, 2.5));
    for (let p = 0; p < 4; p++) {
        const pz = deckZ - L.deckD * 0.36 + p * 0.148 * S;
        const plank = makeMesh(`entry_deck_plank_${p + 1}`, plankGeo, matWood);
        plank.position.set(0, deckY + 0.042 * S, pz);
        plank.rotation.z = (p % 2 === 0 ? 1 : -1) * 0.008;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepGeo = makeRoundedBox(0.42 * S, 0.08 * S, 0.30 * S, 0.035 * S, 2, 2.4);
    const stepStone = markNamedPart(makeMesh('entry_stepping_stone', stepGeo, matStone));
    stepStone.position.set(-0.08 * S, L.plinthH + 0.045 * S, L.rPool - 0.32 * S);
    stepStone.rotation.y = 0.14;
    animGroup.add(stepStone);
    stepGeo.dispose();

    // Onsen Cedar Bucket with Brass Hoops + Folded Towel on the Deck
    const bucketX = 0.34 * S, bucketZ = deckZ + 0.05 * S, bucketBaseY = deckY + 0.06 * S;
    const bucketGeo = makeLatheProfile([
        [0, 0],
        [L.rBucket * 0.86, 0],
        [L.rBucket, L.bucketH],
        [L.rBucket * 0.84, L.bucketH],
        [L.rBucket * 0.76, 0.04 * S],
        [0, 0.04 * S]
    ], 18);
    const bucketMesh = markNamedPart(makeMesh('onsen_wooden_bucket', bucketGeo, matWood));
    bucketMesh.position.set(bucketX, bucketBaseY, bucketZ);
    animGroup.add(bucketMesh);

    for (const [hi, hy, hr] of [[1, 0.055 * S, L.rBucket * 0.91], [2, 0.165 * S, L.rBucket * 0.985]]) {
        const hoopGeo = makeLatheProfile([
            [hr - 0.004 * S, hy - 0.012 * S],
            [hr + 0.008 * S, hy - 0.012 * S],
            [hr + 0.008 * S, hy + 0.012 * S],
            [hr - 0.004 * S, hy + 0.012 * S]
        ], 18);
        const hoop = makeMesh(`onsen_bucket_hoop_${hi}`, hoopGeo, matBrass);
        hoop.position.set(bucketX, bucketBaseY, bucketZ);
        animGroup.add(hoop);
    }

    const towelMesh = markNamedPart(makeMesh('onsen_folded_towel', makeRoundedBox(0.28 * S, 0.065 * S, 0.20 * S, 0.025 * S, 2, 2.5), matTowel));
    towelMesh.position.set(-0.28 * S, bucketBaseY + 0.03 * S, deckZ + 0.08 * S);
    towelMesh.rotation.y = -0.22;
    animGroup.add(towelMesh);

    // 5. Hero Asymmetric Features: Bamboo Water Spout + Stone Toro Lantern + Onsen Sign
    if (hasBambooSpoutAndLantern) {
        // 5A. Bamboo Water Spout (Kakehi) on Left-Rear (+X, -Z)
        const spBaseX = 0.64 * S, spBaseZ = -(L.rPool + 0.10 * S);
        const spTipX = 0.36 * S, spTipZ = -(L.rPool - 0.42 * S);
        const spTopY = L.plinthH + 0.92 * S;
        const spTipY = L.plinthH + 0.72 * S;

        makeStrutBetween('bamboo_post_l', [spBaseX - 0.10 * S, L.plinthH, spBaseZ + 0.18 * S], [spBaseX - 0.10 * S, spTopY + 0.06 * S, spBaseZ + 0.18 * S], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('bamboo_post_r', [spBaseX + 0.14 * S, L.plinthH, spBaseZ + 0.04 * S], [spBaseX + 0.14 * S, spTopY + 0.06 * S, spBaseZ + 0.04 * S], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('bamboo_crossbar', [spBaseX - 0.15 * S, spTopY - 0.08 * S, spBaseZ + 0.20 * S], [spBaseX + 0.19 * S, spTopY - 0.08 * S, spBaseZ + 0.01 * S], 0.026 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });

        const spoutPipe = markNamedPart(makeMesh('bamboo_water_spout', makeTaperedTube([
            [spBaseX + 0.12 * S, spTopY + 0.05 * S, spBaseZ - 0.18 * S],
            [spBaseX + 0.02 * S, spTopY - 0.02 * S, spBaseZ + 0.10 * S],
            [spTipX, spTipY, spTipZ]
        ], [L.rSpout * 1.12, L.rSpout * 1.05, L.rSpout * 0.96], 16, 10), matBamboo));
        animGroup.add(spoutPipe);

        // Glossy pouring water arc from bamboo spout into pool
        const streamPts = [
            [spTipX, spTipY - 0.01 * S, spTipZ],
            [spTipX - 0.06 * S, (spTipY + L.waterY) * 0.56, spTipZ + 0.14 * S],
            [spTipX - 0.10 * S, L.waterY - 0.03 * S, spTipZ + 0.24 * S]
        ];
        const streamMesh = markNamedPart(makeMesh('spout_water_stream', makeTaperedTube(streamPts, [0.028 * S, 0.024 * S, 0.036 * S], 12, 8), matWater, false));
        animGroup.add(streamMesh);

        const splashRingGeo = makeLatheProfile([
            [0.04 * S, L.waterY + 0.006 * S],
            [0.18 * S, L.waterY + 0.022 * S],
            [0.24 * S, L.waterY + 0.006 * S],
            [0.04 * S, L.waterY + 0.006 * S]
        ], 16);
        const splashMesh = makeMesh('spout_splash_foam', splashRingGeo, matFoam, false);
        splashMesh.position.set(spTipX - 0.10 * S, 0, spTipZ + 0.24 * S);
        animGroup.add(splashMesh);

        // 5B. Carved Stone Toro Lantern on Right-Front (-X, +Z), clamped strictly inside plinth
        const lanX = -(L.rPool * 0.74), lanZ = L.rPool * 0.72;
        const lanBaseY = L.plinthH + 0.02 * S;
        const lanPedGeo = makeLatheProfile([
            [0, 0],
            [L.rLanternBase, 0],
            [L.rLanternBase * 0.84, 0.12 * S],
            [L.rLanternBase * 0.44, 0.18 * S],
            [L.rLanternBase * 0.36, 0.50 * S],
            [L.rLanternBase * 0.78, 0.56 * S],
            [L.rLanternBase * 0.82, 0.64 * S],
            [0, 0.64 * S]
        ], 6);
        const lanPed = markNamedPart(makeMesh('stone_lantern_pedestal', bakeConvexEdgeHighlight(lanPedGeo), matStone));
        lanPed.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPed);

        const fireboxY = lanBaseY + 0.76 * S;
        const lanCore = markNamedPart(makeMesh('stone_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, fireboxY, lanZ);
        animGroup.add(lanCore);

        const lanPillarGeo = makeRoundedBox(0.042 * S, 0.25 * S, 0.042 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lp = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lanPillarGeo, matStoneDark);
                lp.position.set(lanX + sx * 0.105 * S, fireboxY, lanZ + sz * 0.105 * S);
                animGroup.add(lp);
            }
        }
        lanPillarGeo.dispose();

        const lanRoof = markNamedPart(makeMesh('stone_lantern_roof', makeFlaredRoof(0.54 * S, 0.22 * S, 0.54 * S, 0.055 * S, 0.04 * S, { ridgeAxis: 'x' }), matStone));
        lanRoof.position.set(lanX, fireboxY + 0.11 * S, lanZ);
        animGroup.add(lanRoof);

        const lanFinialGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.02 * S], [0.052 * S, 0.08 * S], [0, 0.14 * S]
        ], 10);
        const lanFinial = makeMesh('stone_lantern_finial', lanFinialGeo, matStoneDark);
        lanFinial.position.set(lanX, fireboxY + 0.31 * S, lanZ);
        animGroup.add(lanFinial);

        // 5C. Onsen Wooden Plaque & 512px Motif Decal on Left-Front (+X, +Z)
        const signX = L.rPool * 0.78, signZ = L.rPool * 0.66;
        const signPost = makeMesh('onsen_sign_post', makeRoundedBox(0.075 * S, 0.72 * S, 0.075 * S, 0.018 * S, 1, 2.5), matWood);
        signPost.position.set(signX, L.plinthH + 0.34 * S, signZ);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('onsen_sign_board', makeRecessedPanel(0.46 * S, 0.36 * S, 0.065 * S, 0.036 * S, 0.02 * S, 0.012 * S), matWood));
        signBoard.position.set(signX, L.plinthH + 0.58 * S, signZ + 0.02 * S);
        signBoard.rotation.y = -0.32;
        animGroup.add(signBoard);

        const onsenSignMat = makeCanvasDecal('mat_onsen_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#4E311C', primaryColor: '#F4DFB6', accentColor: '#C93B4B' });
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = w * 0.045;
            ctx2d.lineCap = 'round';
            // Classic hot spring basin arc + 3 rising steam waves
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5, h * 0.72, w * 0.24, h * 0.09, 0, 0, Math.PI * 2);
            ctx2d.stroke();
            for (const [wx, wh] of [[0.36, 0.36], [0.50, 0.28], [0.64, 0.36]]) {
                ctx2d.beginPath();
                ctx2d.moveTo(w * wx, h * 0.58);
                ctx2d.bezierCurveTo(w * (wx - 0.06), h * 0.48, w * (wx + 0.06), h * 0.40, w * wx, h * wh);
                ctx2d.stroke();
            }
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });
        mountSurfaceDecal('onsen_sign_face', signBoard, onsenSignMat, [0.34 * S, 0.26 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 6. Stylized Curling Steam Plumes & Rising Mist Puffs (Controlled by steamDensity)
    const steamLayouts = [
        { x: 0.0, z: -0.18, h: 1.48, r: 0.14, phase: 0.0 },
        { x: -0.46, z: -0.24, h: 1.26, r: 0.12, phase: 1.2 },
        { x: 0.44, z: -0.06, h: 1.18, r: 0.11, phase: 2.4 },
        { x: -0.18, z: 0.32, h: 1.06, r: 0.10, phase: 3.6 },
        { x: 0.28, z: -0.48, h: 1.38, r: 0.12, phase: 4.8 },
        { x: -0.52, z: 0.18, h: 1.12, r: 0.10, phase: 5.5 }
    ];
    const puffGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.15 });
    for (let si = 0; si < L.steamCount; si++) {
        const st = steamLayouts[si];
        const sx = st.x * L.rPool * 0.65;
        const sz = st.z * L.rPool * 0.65;
        const sh = st.h * S;
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const swayX = Math.sin(t * Math.PI * 2 + st.phase) * 0.14 * S * t;
            const swayZ = Math.cos(t * Math.PI * 1.6 + st.phase) * 0.12 * S * t;
            pts.push([sx + swayX, L.waterY + 0.05 * S + t * sh, sz + swayZ]);
            radii.push(st.r * S * (0.45 + Math.sin(t * Math.PI) * 0.72));
        }
        const plume = makeMesh(`steam_plume_${si + 1}`, makeTaperedTube(pts, radii, 16, 8, { vfxFadeEnds: true }), matSteam, false);
        plume.userData.allowFloat = true;
        animGroup.add(plume);

        const puff = makeMesh(`steam_mist_puff_${si + 1}`, puffGeo, matSteam, false);
        puff.position.set(sx * 0.9, L.waterY + 0.12 * S + (si % 2) * 0.08 * S, sz * 0.9);
        puff.scale.setScalar(0.85 + (si % 3) * 0.22);
        puff.userData.allowFloat = true;
        animGroup.add(puff);
    }
    puffGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, deckY + 0.06 * S, deckZ + 0.10 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.waterY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('steam_fx', animGroup, [0, L.waterY + 0.10 * S, -0.15 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_spring_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroCrag, { name: 'col_spring_rear_crag', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}