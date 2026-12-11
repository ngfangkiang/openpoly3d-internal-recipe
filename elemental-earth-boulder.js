// Asset: elemental_earth_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted elemental earth monolith boulder with recessed rune tablet, crystal veins, moss cushions, and orbiting rock shards.
// Rig: static_diorama + core_pivot (energy_core) & optional orbit_shards_pivot (vfx_spinner) | Bottom-center grounded plinth.

export const meta = {
    id: 'elemental_earth_boulder',
    name: 'Elemental Earth Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['elemental_shrine', 'terrain_cover', 'night_glow', 'orbiting_debris'],
    sceneTags: ['boulder', 'rock', 'earth', 'elemental', 'crystal', 'moss', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_granite', options: ['moss_granite', 'amber_terracotta', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 2.0, step: 0.1 },
        hasOrbitingShards: { type: 'boolean', group: 'structure', default: true },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Granite Monolith',
            values: { colorway: 'moss_granite', accentColor: '', boulderHeight: 1.55, hasOrbitingShards: true, hasCrystalCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Field Boulder',
            values: { colorway: 'moss_granite', accentColor: '', boulderHeight: 1.2, hasOrbitingShards: false, hasCrystalCluster: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Colossal Terracotta Titan',
            values: { colorway: 'amber_terracotta', accentColor: '', boulderHeight: 2.0, hasOrbitingShards: true, hasCrystalCluster: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Awakened Jade Leystone',
            values: { colorway: 'obsidian_jade', accentColor: '#2EE6A6', boulderHeight: 1.65, hasOrbitingShards: true, hasCrystalCluster: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Floating Shard Cairn',
            values: { colorway: 'amber_terracotta', accentColor: '#FF9E2C', boulderHeight: 1.4, hasOrbitingShards: true, hasCrystalCluster: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['elemental_crystal_spire', 'ancient_rune_obelisk', 'mossy_stone_arch', 'glowing_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal,
        mountSurfaceDecal, mountOnBounds, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_granite', 'amber_terracotta', 'obsidian_jade'], 'moss_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 1.2, 2.0, 1.55);
    const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, hasOrbitingShards, hasCrystalCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_granite: {
            stone: '#7A828E', stoneDark: '#525964', soil: '#6B523B', moss: '#56A846',
            grassBase: '#3B7A36', grassTip: '#76C458', bronze: '#C89848',
            crystal: '#48D698', glow: '#3CF2A8', runeBg: '#464D58'
        },
        amber_terracotta: {
            stone: '#9E6E52', stoneDark: '#6D4834', soil: '#5A3A28', moss: '#7BA046',
            grassBase: '#5A7830', grassTip: '#9EC254', bronze: '#D4A24C',
            crystal: '#FFAE42', glow: '#FF9E2C', runeBg: '#5C3D2C'
        },
        obsidian_jade: {
            stone: '#484E5C', stoneDark: '#2E333E', soil: '#3C3634', moss: '#2E7D60',
            grassBase: '#246652', grassTip: '#4AC09A', bronze: '#B89B58',
            crystal: '#30E0B0', glow: '#2EE6A6', runeBg: '#262B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = boulderHeight / 1.55;
    const L = strictLayout({
        S,
        hScale,
        plinthW: 1.92 * S,
        plinthH: 0.22 * S,
        plinthD: 1.78 * S,
        boulderH: boulderHeight * S,
        rBoulder: 0.62 * S,
        coreY: (0.20 + boulderHeight * 0.48) * S,
        orbitY: (0.20 + boulderHeight * 0.72) * S,
        rOrbit: 0.96 * S,
        tabletW: 0.44 * S,
        tabletH: 0.56 * S,
        tabletD: 0.14 * S
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_boulder_strata', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.52
    });
    const matMoss = makeMat('mat_boulder_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.60
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrass = makeMat('mat_boulder_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.80, metalness: 0.0, aoBottom: 0.48
    });
    const matBronze = makeMat('mat_boulder_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_boulder_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22, hdrClearcoat: 0.72,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCore = makeMat('mat_boulder_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.68, 1.32] });

    const matRuneDecal = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.runeBg;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.32, h * 0.58);
        ctx2d.lineTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.68, h * 0.58);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.74);
        ctx2d.lineTo(w * 0.78, h * 0.74);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_strata) matByName.mat_boulder_strata.color.set(p.stoneDark);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
        if (matByName.mat_boulder_bronze) matByName.mat_boulder_bronze.color.set(p.bronze);
        if (matByName.mat_boulder_crystal) {
            matByName.mat_boulder_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_boulder_crystal, g, 0.10);
            setNightEmissive(matByName.mat_boulder_crystal, g, 0.45);
        }
        if (matByName.mat_boulder_core) {
            matByName.mat_boulder_core.color.set(g);
            setDayEmissive(matByName.mat_boulder_core, g, 0.35);
            setNightEmissive(matByName.mat_boulder_core, g, 1.55);
        }
        if (matByName.mat_boulder_rune_decal) {
            setDayEmissive(matByName.mat_boulder_rune_decal, g, 0.24);
            setNightEmissive(matByName.mat_boulder_rune_decal, g, 1.15);
        }
    });

    // 1. Grounded Earth Plinth & Stepped Bedrock Collar (y >= 0)
    const plinthBase = markNamedPart(makeMesh(
        'earth_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.90),
        matSoil
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthRim = markNamedPart(makeMesh(
        'earth_plinth_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.26 * S, 0.14 * S, L.plinthD - 0.24 * S, 0.05 * S, 2, 2.45, 0.92), 0.16),
        matStoneDark
    ));
    plinthRim.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(plinthRim);

    const plinthTopY = L.plinthH + 0.10 * S;

    // 2. Hero Sculpted Elemental Boulder Core (Primary Mass via makeImplicitBlob + makeFaceted)
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.18 * S, -0.02 * S], b: [-0.14 * S, L.boulderH * 0.72, -0.06 * S], r: [0.56 * S, 0.42 * S] },
        { op: 'add', a: [0.24 * S, 0.14 * S, 0.10 * S], b: [0.16 * S, L.boulderH * 0.50, 0.04 * S], r: [0.44 * S, 0.34 * S] },
        { op: 'add', a: [-0.26 * S, 0.16 * S, 0.18 * S], b: [-0.20 * S, L.boulderH * 0.42, 0.14 * S], r: [0.36 * S, 0.28 * S] },
        { op: 'add', a: [0.02 * S, 0.22 * S, -0.26 * S], b: [-0.04 * S, L.boulderH * 0.60, -0.20 * S], r: [0.42 * S, 0.32 * S] },
        { op: 'sub', pos: [0.02 * S, L.boulderH * 0.44, 0.42 * S], r: 0.22 * S, k: 0.08 * S },
        { op: 'sub', pos: [-0.36 * S, L.boulderH * 0.56, -0.10 * S], r: 0.18 * S, k: 0.06 * S }
    ], { resolution: 26, blend: 0.14 * S, noiseAmp: 0.036 * S, noiseFreq: 2.8, creaseAO: 0.26, seed: 107 });
    const heroBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.24, 0.16);
    const heroBoulder = markNamedPart(makeMesh('boulder_hero_core', heroBoulderGeo, matStone));
    heroBoulder.position.set(0, plinthTopY - 0.14 * S, 0);
    animGroup.add(heroBoulder);

    // Secondary Flanking Buttresses & Asymmetric Crown Strata
    const buttressGeoA = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, {
        wSeg: 8, hSeg: 7, amp: 0.16, freq: 2.3, scaleX: 1.15, scaleY: 0.85 * L.hScale, scaleZ: 0.98, seed: 23
    })), 0.20);
    const buttressR = markNamedPart(makeMesh('boulder_flank_buttress_r', buttressGeoA, matStoneDark));
    buttressR.position.set(-0.48 * S, plinthTopY + 0.18 * S * L.hScale, 0.22 * S);
    buttressR.rotation.set(0.08, 0.34, 0.14);
    animGroup.add(buttressR);

    const buttressGeoB = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 8, hSeg: 7, amp: 0.15, freq: 2.5, scaleX: 1.05, scaleY: 1.12 * L.hScale, scaleZ: 0.92, seed: 39
    })), 0.20);
    const buttressL = markNamedPart(makeMesh('boulder_flank_buttress_l', buttressGeoB, matStone));
    buttressL.position.set(0.46 * S, plinthTopY + 0.24 * S * L.hScale, -0.14 * S);
    buttressL.rotation.set(-0.06, -0.42, -0.12);
    animGroup.add(buttressL);

    const rearCounterGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.34 * S, {
        wSeg: 8, hSeg: 7, amp: 0.14, freq: 2.1, scaleX: 1.24, scaleY: 0.92 * L.hScale, scaleZ: 0.88, seed: 55
    })), 0.18);
    const rearCounter = markNamedPart(makeMesh('boulder_rear_counter', rearCounterGeo, matStoneDark));
    rearCounter.position.set(-0.08 * S, plinthTopY + 0.22 * S * L.hScale, -0.44 * S);
    rearCounter.rotation.set(-0.12, 0.18, 0.04);
    animGroup.add(rearCounter);

    const crownCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.28, scaleY: 0.64, scaleZ: 1.08, seed: 71
    })), 0.22);
    const crownCap = markNamedPart(makeMesh('boulder_crown_cap', crownCapGeo, matStone));
    crownCap.position.set(-0.10 * S, plinthTopY + L.boulderH * 0.78, -0.05 * S);
    crownCap.rotation.set(0.06, 0.28, -0.14);
    animGroup.add(crownCap);

    // 3. Energy Core Pivot & Localized Glowing Earth Veins
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, L.coreY, 0.26 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.018, bobHz: 0.7 }
    });
    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.16 * S],
        [0.09 * S, -0.05 * S],
        [0.11 * S, 0.04 * S],
        [0, 0.18 * S]
    ], 6)), 0.18);
    const corePrism = markNamedPart(makeMesh('elemental_core_prism', corePrismGeo, matCore, false));
    corePivot.add(corePrism);

    const veinGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.045 * S, 0.05 * S],
        [0.032 * S, 0.22 * S],
        [0, 0.30 * S]
    ], 5));
    const veinSpecs = [
        { pos: [-0.28 * S, plinthTopY + L.boulderH * 0.48, 0.22 * S], rot: [0.32, 0.2, 0.68], sc: 1.05 },
        { pos: [0.34 * S, plinthTopY + L.boulderH * 0.38, 0.16 * S], rot: [0.24, -0.3, -0.74], sc: 0.92 },
        { pos: [-0.06 * S, plinthTopY + L.boulderH * 0.56, -0.34 * S], rot: [-0.56, 0.12, 0.14], sc: 0.98 }
    ];
    for (const [vi, vs] of veinSpecs.entries()) {
        const vein = makeMesh(`fissure_vein_${vi + 1}`, veinGeo, matCore, false);
        vein.position.set(vs.pos[0], vs.pos[1], vs.pos[2]);
        vein.rotation.set(vs.rot[0], vs.rot[1], vs.rot[2]);
        vein.scale.setScalar(vs.sc);
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // 4. Front Recessed Rune Tablet + 512px Elemental Glyph Decal & Rear Bronze Seal
    const runeTablet = markNamedPart(makeMesh(
        'rune_tablet_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.055 * S, 0.048 * S, 0.016 * S), 0.18),
        matStoneDark
    ));
    mountOnBounds(runeTablet, heroBoulder, '+z', 0.055 * S, [0.02 * S, -0.04 * S, 0], animGroup);
    runeTablet.rotation.x = -0.10;
    mountSurfaceDecal('rune_tablet_decal', runeTablet, matRuneDecal, [L.tabletW * 0.72, L.tabletH * 0.74], {
        face: '+z', insideRecess: true, recessDepth: 0.048 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.08 * S, 0.015 * S, 2, 2.5), 0.20);
    for (const [ci, sx] of [-1, 1].entries()) {
        const clasp = makeMesh(`bronze_clasp_${ci + 1}`, claspGeo, matBronze);
        clasp.position.set(runeTablet.position.x + sx * (L.tabletW * 0.44), runeTablet.position.y + L.tabletH * 0.32, runeTablet.position.z + 0.01 * S);
        clasp.rotation.set(-0.10, sx * 0.14, 0);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const rearSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.15 * S, 0.045 * S],
        [0.09 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 8), 0.22);
    const rearSeal = markNamedPart(makeMesh('rear_seal_medallion', rearSealGeo, matBronze));
    rearSeal.position.set(-0.04 * S, plinthTopY + L.boulderH * 0.46, -0.46 * S);
    rearSeal.rotation.set(-Math.PI * 0.5 + 0.14, 0, 0.12);
    animGroup.add(rearSeal);

    // 5. Plump Vinyl Moss Cushions, Perimeter Pebbles & Ground Foliage Clumps
    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.38, scaleY: 0.52, scaleZ: 1.15, seed: 84 });
    const mossSpots = [
        [-0.14 * S, plinthTopY + L.boulderH * 0.84, -0.02 * S, 1.05, 0.08, 0.25, -0.16],
        [0.34 * S, plinthTopY + L.boulderH * 0.52, 0.08 * S, 0.88, 0.14, -0.45, -0.22],
        [-0.44 * S, plinthTopY + 0.34 * S * L.hScale, 0.20 * S, 0.82, 0.12, 0.52, 0.26],
        [-0.08 * S, plinthTopY + 0.38 * S * L.hScale, -0.42 * S, 0.90, -0.18, 0.16, 0.08]
    ];
    for (const [mi, ms] of mossSpots.entries()) {
        const moss = makeMesh(`moss_cushion_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(ms[0], ms[1], ms[2]);
        moss.scale.setScalar(ms[3]);
        moss.rotation.set(ms[4] + (rand() - 0.5) * 0.06, ms[5], ms[6] + (rand() - 0.5) * 0.06);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 7, hSeg: 6, amp: 0.15, scaleX: 1.25, scaleY: 0.70, scaleZ: 1.05, seed: 91
    })), 0.16);
    const pebbleSpots = [
        [0.64 * S, 0.44 * S, 1.05],
        [-0.66 * S, -0.36 * S, 0.92],
        [0.54 * S, -0.52 * S, 0.86],
        [-0.42 * S, 0.58 * S, 0.96]
    ];
    for (const [pi, ps] of pebbleSpots.entries()) {
        const peb = makeMesh(`pebble_cluster_${pi + 1}`, pebbleGeo, pi % 2 === 0 ? matStone : matStoneDark);
        peb.position.set(ps[0], L.plinthH + 0.02 * S, ps[1]);
        peb.scale.setScalar(ps[2]);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const grassSpots = [
        [0.56 * S, 0.52 * S, 0.24 * S],
        [-0.62 * S, 0.46 * S, 0.22 * S],
        [0.62 * S, -0.38 * S, 0.25 * S],
        [-0.56 * S, -0.48 * S, 0.23 * S]
    ];
    for (const [gi, gs] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`grass_clump_${gi + 1}`, matGrass, {
            blades: 5, width: 0.22 * S, height: gs[2], tiltDeg: 24, shadow: false
        });
        clump.position.set(gs[0], L.plinthH - 0.01 * S, gs[1]);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    // 6. Optional Structure Knob A: Mineral Crystal Outcrop Clusters
    if (hasCrystalCluster) {
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.075 * S, 0.04 * S],
            [0.068 * S, 0.30 * S],
            [0, 0.42 * S]
        ], 6)), 0.22);
        const crystalSpecs = [
            { pos: [0.54 * S, plinthTopY - 0.02 * S, 0.24 * S], rot: [0.18, 0.22, -0.26], sc: 1.15 },
            { pos: [0.64 * S, plinthTopY - 0.02 * S, 0.14 * S], rot: [-0.14, 0.85, -0.42], sc: 0.84 },
            { pos: [0.46 * S, plinthTopY - 0.02 * S, 0.34 * S], rot: [0.34, -0.25, -0.18], sc: 0.72 },
            { pos: [-0.56 * S, plinthTopY - 0.02 * S, -0.20 * S], rot: [-0.22, 0.40, 0.32], sc: 1.02 },
            { pos: [-0.64 * S, plinthTopY - 0.02 * S, -0.10 * S], rot: [0.16, -0.55, 0.46], sc: 0.76 },
            { pos: [0.20 * S, plinthTopY + L.boulderH * 0.64, -0.24 * S], rot: [-0.36, 0.18, -0.28], sc: 0.88 }
        ];
        for (const [ci, cs] of crystalSpecs.entries()) {
            const crys = makeMesh(`crystal_spire_${ci + 1}`, crystalGeo, matCrystal);
            crys.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
            crys.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            crys.scale.setScalar(cs.sc);
            animGroup.add(crys);
        }
        crystalGeo.dispose();
    }

    // 7. Optional Structure Knob B: Orbiting Elemental Rock Shards (vfx_spinner)
    if (hasOrbitingShards) {
        const orbitPivot = mountPivotAtLocal('orbit_shards_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.55 }
        });
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
            wSeg: 7, hSeg: 6, amp: 0.20, freq: 2.8, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.92, seed: 131
        })), 0.24);
        const pipGeo = makeFaceted(makeLatheProfile([
            [0, -0.045 * S],
            [0.032 * S, 0],
            [0, 0.045 * S]
        ], 5));
        const shardAngles = [0.35, 1.92, 3.48, 5.05];
        for (const [si, ang] of shardAngles.entries()) {
            const rad = L.rOrbit * (si % 2 === 0 ? 1.0 : 0.88);
            const dy = (si % 2 === 0 ? 0.10 : -0.12) * S;
            const sx = Math.cos(ang) * rad;
            const sz = Math.sin(ang) * rad;
            const shard = markNamedPart(makeMesh(`orbit_rock_shard_${si + 1}`, shardGeo, si % 2 === 0 ? matStone : matStoneDark));
            shard.position.set(sx, dy, sz);
            shard.rotation.set(0.25 + si * 0.4, ang, -0.18 + si * 0.25);
            shard.scale.setScalar(si % 2 === 0 ? 1.05 : 0.82);
            shard.userData.allowFloat = true;
            orbitPivot.add(shard);

            const pip = makeMesh(`orbit_shard_pip_${si + 1}`, pipGeo, matCore, false);
            pip.position.set(sx * 0.86, dy - 0.04 * S, sz * 0.86);
            pip.userData.allowFloat = true;
            orbitPivot.add(pip);
        }
        shardGeo.dispose();
        pipGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });
    addSocket('top_stack', animGroup, [-0.10 * S, plinthTopY + L.boulderH * 0.92, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, plinthRim], { name: 'col_earth_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroBoulder, buttressR, buttressL, rearCounter, crownCap], { name: 'col_boulder_body', type: 'box', parentNode: animGroup, layer: 'terrain' });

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