// Asset: overgrown_runic_mossy_boulder_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Vinyl-Chibi Diorama
// Features: Chiseled implicit monolith, recessed glowing rune tablet, moss pillows, ferns, crystals & shrine lantern

export const meta = {
    id: 'overgrown_runic_mossy_boulder_cluster',
    name: 'Overgrown Runic Mossy Boulder Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_scatter', 'night_runes', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'moss', 'runestone', 'overgrown', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_granite', options: ['emerald_granite', 'autumn_basalt', 'frost_lichen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.75, max: 3.05, step: 0.15 },
        boulderSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        overgrowthLevel: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'ancient_shrine'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Runestone',
            values: { colorway: 'emerald_granite', accentColor: '', monolithHeight: 2.35, boulderSpread: 1.0, overgrowthLevel: 'lush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Cairn',
            values: { colorway: 'emerald_granite', accentColor: '', monolithHeight: 1.75, boulderSpread: 0.85, overgrowthLevel: 'sparse', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ancient Shrine',
            values: { colorway: 'autumn_basalt', accentColor: '', monolithHeight: 3.05, boulderSpread: 1.2, overgrowthLevel: 'ancient_shrine', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Frost Shrine',
            values: { colorway: 'frost_lichen', accentColor: '#00E5FF', monolithHeight: 2.5, boulderSpread: 1.05, overgrowthLevel: 'ancient_shrine', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Autumn Outcrop',
            values: { colorway: 'autumn_basalt', accentColor: '#FF9E2C', monolithHeight: 2.05, boulderSpread: 1.25, overgrowthLevel: 'lush', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['ancient_mossy_stone_arch', 'glowing_forest_mushroom_ring', 'weathered_woodland_waystone', 'overgrown_druid_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeFoliageAlphaTexture, makeGroundFoliageClump, mountOnBounds,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_granite', 'autumn_basalt', 'frost_lichen'], 'emerald_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 1.75, 3.05, 2.35);
    const boulderSpread = clamp(options.boulderSpread, 0.8, 1.25, 1.0);
    const overgrowthLevel = pick(options.overgrowthLevel, ['sparse', 'lush', 'ancient_shrine'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, boulderSpread, overgrowthLevel, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_granite: {
            stoneMain: '#76808C',
            stoneDark: '#565F6A',
            soil: '#6A4E37',
            mossMain: '#4F9E45',
            mossLight: '#73BC54',
            fernBase: '#3A7D3B',
            fernTip: '#7EC458',
            vine: '#3D6E36',
            shroomCap: '#C94B3B',
            shroomStem: '#EFE2C9',
            bronze: '#C2944B',
            glow: '#00E5FF'
        },
        autumn_basalt: {
            stoneMain: '#5C616B',
            stoneDark: '#42464F',
            soil: '#5E4230',
            mossMain: '#7C8A38',
            mossLight: '#C78A3B',
            fernBase: '#6C7332',
            fernTip: '#D69A42',
            vine: '#5A5B2C',
            shroomCap: '#D97B2B',
            shroomStem: '#F2E5CE',
            bronze: '#B8843E',
            glow: '#FF9E2C'
        },
        frost_lichen: {
            stoneMain: '#8190A2',
            stoneDark: '#5B697A',
            soil: '#535B66',
            mossMain: '#5B9A8B',
            mossLight: '#A8D2C8',
            fernBase: '#457D73',
            fernTip: '#97CCC2',
            vine: '#3E6B64',
            shroomCap: '#5482C7',
            shroomStem: '#E6EFF5',
            bronze: '#9FB0BE',
            glow: '#3DF2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_granite;
    const glowHex = resolveHex(accentColor, pal.glow);
    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const L = strictLayout({
        S,
        rMound: 1.68 * boulderSpread * S,
        moundH: 0.24 * S,
        monolithH: monolithHeight * S,
        monolithX: -0.14 * boulderSpread * S,
        monolithZ: -0.10 * boulderSpread * S,
        spread: boulderSpread * S,
        tabletW: 0.54 * S,
        tabletH: Math.min(0.92, monolithHeight * 0.36) * S,
        tabletD: 0.13 * S,
        recessD: 0.042 * S,
        hasLush: overgrowthLevel !== 'sparse' ? 1 : 0,
        hasShrine: overgrowthLevel === 'ancient_shrine' ? 1 : 0
    });

    const matStoneMain = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: weatherMode
    });
    const matStoneDark = makeMat('mat_stone_secondary', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: weatherMode
    });
    const matSoil = makeMat('mat_earth_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', aoBottom: 0.52
    });
    const matMossMain = makeMat('mat_moss_primary', 'primary_surface', {
        color: pal.mossMain, roughness: 0.80, metalness: 0.01, microKind: 'cloth'
    });
    const matMossLight = makeMat('mat_moss_highlight', 'primary_surface', {
        color: pal.mossLight, roughness: 0.76, metalness: 0.01
    });
    const matVine = makeMat('mat_vine_wood', 'wood_natural', {
        color: pal.vine, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matShroomCap = makeMat('mat_mushroom_cap', 'organic_skin', {
        color: pal.shroomCap, roughness: 0.38, metalness: 0.04
    });
    const matShroomStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: pal.shroomStem, roughness: 0.56, metalness: 0.02
    });
    const matBronze = makeMat('mat_bronze_hardware', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_crystal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.42, pulseAmpRange: [0.78, 1.28] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 41, baseColor: pal.fernBase, tipColor: pal.fernTip });
    const matFern = makeMat('mat_fern_clump', 'primary_surface', {
        map: fernTex, alphaTest: 0.35, roughness: 0.74, metalness: 0.01, side: THREE.DoubleSide, aoBottom: 0.48
    });

    const matRuneFront = makeCanvasDecal('mat_rune_tablet_front', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#2E343D', primaryColor: '#5B6775', accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.50, h * 0.84);
        ctx2d.moveTo(w * 0.30, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.70, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.30, h * 0.34);
        ctx2d.moveTo(w * 0.34, h * 0.64);
        ctx2d.lineTo(w * 0.66, h * 0.64);
        ctx2d.moveTo(w * 0.38, h * 0.76);
        ctx2d.lineTo(w * 0.50, h * 0.64);
        ctx2d.lineTo(w * 0.62, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.35, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matRuneBack = makeCanvasDecal('mat_rune_medallion_back', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#363E47', primaryColor: pal.bronze, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stoneMain);
        if (matByName.mat_stone_secondary) matByName.mat_stone_secondary.color.set(p.stoneDark);
        if (matByName.mat_earth_soil) matByName.mat_earth_soil.color.set(p.soil);
        if (matByName.mat_moss_primary) matByName.mat_moss_primary.color.set(p.mossMain);
        if (matByName.mat_moss_highlight) matByName.mat_moss_highlight.color.set(p.mossLight);
        if (matByName.mat_vine_wood) matByName.mat_vine_wood.color.set(p.vine);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.shroomCap);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.shroomStem);
        if (matByName.mat_bronze_hardware) matByName.mat_bronze_hardware.color.set(p.bronze);
        if (matByName.mat_crystal_glow) {
            matByName.mat_crystal_glow.color.set(g);
            setDayEmissive(matByName.mat_crystal_glow, g, 0.28);
            setNightEmissive(matByName.mat_crystal_glow, g, 1.55);
        }
        if (matByName.mat_rune_tablet_front) {
            setDayEmissive(matByName.mat_rune_tablet_front, g, 0.24);
            setNightEmissive(matByName.mat_rune_tablet_front, g, 1.35);
        }
        if (matByName.mat_rune_medallion_back) {
            setDayEmissive(matByName.mat_rune_medallion_back, g, 0.18);
            setNightEmissive(matByName.mat_rune_medallion_back, g, 1.15);
        }
    });

    // 1. Stepped Ground Earth Mound & Mossy Turf Collar (bottom strictly at y = 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.98, 0],
        [L.rMound, L.moundH * 0.32],
        [L.rMound * 0.92, L.moundH * 0.78],
        [L.rMound * 0.78, L.moundH],
        [0, L.moundH * 1.05]
    ];
    const earthMound = markNamedPart(makeMesh('earth_mound_base', makeLatheProfile(moundProfile, 22, [1.04, 1.0, 0.94]), matSoil));
    animGroup.add(earthMound);

    const turfProfile = [
        [0, L.moundH * 0.65],
        [L.rMound * 0.84, L.moundH * 0.72],
        [L.rMound * 0.80, L.moundH * 1.06],
        [L.rMound * 0.64, L.moundH * 1.18],
        [0, L.moundH * 1.22]
    ];
    const mossTurf = markNamedPart(makeMesh('moss_turf_cap', makeLatheProfile(turfProfile, 20, [1.02, 1.0, 0.93]), matMossMain));
    animGroup.add(mossTurf);

    // 2. Primary Hero Runic Monolith (Chiseled Implicit Blob, bottom strictly >= 0.04 * S)
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', a: [0, 0.34 * S, 0], b: [0.06 * S, L.monolithH * 0.56, -0.02 * S], r: [0.56 * S, 0.46 * S] },
        { op: 'add', a: [0.04 * S, L.monolithH * 0.52, -0.02 * S], b: [-0.05 * S, L.monolithH * 0.92, -0.04 * S], r: [0.44 * S, 0.24 * S] },
        { op: 'add', pos: [-0.28 * S, 0.46 * S, 0.08 * S], r: 0.34 * S },
        { op: 'add', pos: [0.26 * S, 0.54 * S, -0.10 * S], r: 0.30 * S },
        { op: 'sub', pos: [0.36 * S, L.monolithH * 0.72, 0.20 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.34 * S, L.monolithH * 0.62, -0.22 * S], r: 0.18 * S }
    ], { resolution: 18, blend: 0.18 * S, noiseAmp: 0.026 * S, noiseFreq: 2.2, seed: 101 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.09);
    const heroMonolith = markNamedPart(makeMesh('hero_runic_monolith', heroGeo, matStoneMain));
    heroMonolith.position.set(L.monolithX, 0.06 * S, L.monolithZ);
    heroMonolith.rotation.set(0.03, 0.06, -0.04);
    animGroup.add(heroMonolith);

    // 3. Recessed Front Rune Tablet & Back Rune Medallion (Strictly proud of monolith outer face)
    const tabletFrame = markNamedPart(makeMesh(
        'runic_tablet_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.065 * S, L.recessD, 0.016 * S), 0.08),
        matStoneDark
    ));
    mountOnBounds(tabletFrame, heroMonolith, '+z', 0.045 * S, [0, -0.06 * S, 0], animGroup);

    mountSurfaceDecal('runic_glyph_front', tabletFrame, matRuneFront, [L.tabletW * 0.72, L.tabletH * 0.78], {
        face: '+z', insideRecess: true, recessDepth: L.recessD, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const pinGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.4);
    for (const [pi, px, py] of [
        [1, -L.tabletW * 0.39, L.tabletH * 0.40],
        [2, L.tabletW * 0.39, L.tabletH * 0.40],
        [3, -L.tabletW * 0.39, -L.tabletH * 0.40],
        [4, L.tabletW * 0.39, -L.tabletH * 0.40]
    ]) {
        const pin = makeMesh(`tablet_bronze_pin_${pi}`, pinGeo, matBronze);
        mountOnBounds(pin, tabletFrame, '+z', 0.016 * S, [px, py, 0], animGroup);
    }
    pinGeo.dispose();

    const backPlaque = markNamedPart(makeMesh(
        'runic_plaque_back',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.42 * S, 0.09 * S, 0.035 * S, 2, 2.4), 0.07),
        matStoneDark
    ));
    mountOnBounds(backPlaque, heroMonolith, '-z', 0.035 * S, [0.05 * S, -0.10 * S, 0], animGroup);
    mountSurfaceDecal('runic_medallion_back', backPlaque, matRuneBack, [0.30 * S, 0.30 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Secondary Flanking Boulders (Big-Medium-Small Cluster, all bottoms >= 0.04 * S)
    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [0, 0.24 * S, 0], b: [0.08 * S, 0.86 * S, -0.04 * S], r: [0.42 * S, 0.30 * S] },
        { op: 'add', pos: [-0.22 * S, 0.36 * S, 0.14 * S], r: 0.28 * S },
        { op: 'sub', pos: [-0.28 * S, 0.72 * S, 0.22 * S], r: 0.16 * S }
    ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 2.4, seed: 202 })), 0.08);
    const boulderFlankR = markNamedPart(makeMesh('boulder_flank_r', flankRGeo, matStoneDark));
    boulderFlankR.position.set(-0.76 * L.spread, 0.05 * S, 0.26 * L.spread);
    boulderFlankR.rotation.set(0.05, 0.42, -0.10);
    animGroup.add(boulderFlankR);

    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.32 * S, 0], r: [0.48 * S, 0.30 * S, 0.44 * S] },
        { op: 'add', pos: [0.22 * S, 0.26 * S, 0.16 * S], r: 0.26 * S },
        { op: 'add', pos: [-0.14 * S, 0.42 * S, -0.12 * S], r: 0.24 * S }
    ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.018 * S, noiseFreq: 2.3, seed: 303 })), 0.08);
    const boulderFlankL = markNamedPart(makeMesh('boulder_flank_l', flankLGeo, matStoneMain));
    boulderFlankL.position.set(0.74 * L.spread, 0.06 * S, 0.20 * L.spread);
    boulderFlankL.rotation.set(-0.04, -0.35, 0.06);
    animGroup.add(boulderFlankL);

    const rearGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [0, 0.22 * S, 0], b: [-0.06 * S, 0.74 * S, 0.06 * S], r: [0.38 * S, 0.26 * S] },
        { op: 'add', pos: [0.22 * S, 0.30 * S, -0.08 * S], r: 0.24 * S }
    ], { resolution: 13, blend: 0.13 * S, noiseAmp: 0.020 * S, noiseFreq: 2.5, seed: 404 })), 0.08);
    const boulderRear = markNamedPart(makeMesh('boulder_rear_anchor', rearGeo, matStoneDark));
    boulderRear.position.set(0.36 * L.spread, 0.06 * S, -0.74 * L.spread);
    boulderRear.rotation.set(-0.06, 0.65, 0.05);
    animGroup.add(boulderRear);

    // 5. Perimeter Accent Pebbles (Explicit non-overlapping slots clamped inside mound)
    const pebbleSpecs = [
        [1, -0.96 * L.spread, -0.44 * L.spread, 0.20 * S, 0.72, 1.15],
        [2, 0.92 * L.spread, -0.48 * L.spread, 0.18 * S, 0.68, 1.10],
        [3, -0.58 * L.spread, 0.92 * L.spread, 0.17 * S, 0.64, 1.22]
    ];
    for (const [pi, px, pz, rPeb, sy, sx] of pebbleSpecs) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: 0.95, seed: 500 + pi })), 0.06);
        const peb = makeMesh(`perimeter_pebble_${pi}`, pGeo, pi % 2 === 0 ? matStoneMain : matStoneDark);
        peb.position.set(px, L.moundH * 0.86 + rPeb * sy * 0.35, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 6. Chunky Vinyl Moss Pillows draped on Boulder Crowns
    const mossCrown = markNamedPart(makeMesh(
        'moss_pillow_crown',
        makeSmoothBlob(0.30 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.54, scaleZ: 1.08, seed: 601 }),
        matMossLight
    ));
    mountOnBounds(mossCrown, heroMonolith, '+y', 0.07 * S, [-0.04 * S, 0, -0.02 * S], animGroup);

    const mossFlankR = makeMesh(
        'moss_pillow_flank_r',
        makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.52, scaleZ: 1.05, seed: 602 }),
        matMossMain
    );
    mountOnBounds(mossFlankR, boulderFlankR, '+y', 0.06 * S, [0.02 * S, 0, 0.02 * S], animGroup);

    const mossRear = makeMesh(
        'moss_pillow_rear',
        makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 7, amp: 0.13, scaleX: 1.24, scaleY: 0.50, scaleZ: 1.06, seed: 603 }),
        matMossLight
    );
    mountOnBounds(mossRear, boulderRear, '+y', 0.06 * S, [-0.02 * S, 0, 0.02 * S], animGroup);

    // 7. Glowing Runic Crystal Spires (Explicit clear footprints, scaled by overgrowthLevel)
    const makeCrystalGeo = (rCrys, hCrys) => {
        const g = makeLatheProfile([
            [0, 0],
            [rCrys * 0.85, hCrys * 0.04],
            [rCrys, hCrys * 0.68],
            [rCrys * 0.42, hCrys * 0.90],
            [0, hCrys]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(g), 0.10);
    };

    const crystalSlots = [
        { id: 'crys_1', x: -0.52 * L.spread, z: 0.66 * L.spread, r: 0.085 * S, h: 0.44 * S, rx: 0.18, rz: 0.22 },
        { id: 'crys_2', x: 0.52 * L.spread, z: 0.68 * L.spread, r: 0.078 * S, h: 0.38 * S, rx: 0.15, rz: -0.20 },
        ...(L.hasLush ? [
            { id: 'crys_3', x: -0.62 * L.spread, z: 0.74 * L.spread, r: 0.056 * S, h: 0.28 * S, rx: 0.28, rz: 0.34 },
            { id: 'crys_4', x: -0.22 * L.spread, z: -0.78 * L.spread, r: 0.072 * S, h: 0.36 * S, rx: -0.22, rz: 0.14 }
        ] : []),
        ...(L.hasShrine ? [
            { id: 'crys_5', x: 0.62 * L.spread, z: 0.76 * L.spread, r: 0.055 * S, h: 0.27 * S, rx: 0.25, rz: -0.32 },
            { id: 'crys_6', x: -0.32 * L.spread, z: -0.84 * L.spread, r: 0.052 * S, h: 0.25 * S, rx: -0.30, rz: 0.26 }
        ] : [])
    ];
    for (const cs of crystalSlots) {
        const crys = makeMesh(`runic_crystal_${cs.id}`, makeCrystalGeo(cs.r, cs.h), matCrystal);
        crys.position.set(cs.x, L.moundH * 0.85, cs.z);
        crys.rotation.set(cs.rx, rand() * Math.PI * 2, cs.rz);
        animGroup.add(crys);
    }

    // 8. Grounded Understory Fern Clumps (Alpha-cutout MASK foliage, explicit non-overlapping footprints)
    const fernSlots = [
        [1, -1.04 * L.spread, 0.06 * L.spread, 0.52 * S, 0.42 * S],
        [2, 1.02 * L.spread, 0.66 * L.spread, 0.48 * S, 0.38 * S],
        ...(L.hasLush ? [
            [3, -0.58 * L.spread, -0.82 * L.spread, 0.50 * S, 0.40 * S],
            [4, 0.82 * L.spread, -0.76 * L.spread, 0.46 * S, 0.36 * S]
        ] : [])
    ];
    for (const [fi, fx, fz, fw, fh] of fernSlots) {
        const fern = makeGroundFoliageClump(`fern_clump_${fi}`, matFern, { blades: 6, width: fw, height: fh, tiltDeg: 34 });
        fern.position.set(fx, L.moundH * 0.90, fz);
        fern.rotation.y = fi * 1.1;
        animGroup.add(fern);
    }

    // 9. Lush Overgrowth: Creeping Vines & Stylized Toadstool Mushrooms
    if (L.hasLush) {
        const vinePtsA = [
            [L.monolithX - 0.42 * S, L.moundH * 0.95, L.monolithZ + 0.16 * S],
            [L.monolithX - 0.50 * S, L.monolithH * 0.36, L.monolithZ + 0.06 * S],
            [L.monolithX - 0.44 * S, L.monolithH * 0.62, L.monolithZ - 0.16 * S],
            [L.monolithX - 0.18 * S, L.monolithH * 0.84, L.monolithZ - 0.24 * S],
            [L.monolithX + 0.10 * S, L.monolithH * 0.92, L.monolithZ - 0.06 * S]
        ];
        const vineA = markNamedPart(makeMesh('creeping_vine_primary', makeTaperedTube(vinePtsA, [0.042 * S, 0.036 * S, 0.030 * S, 0.024 * S, 0.014 * S], 18, 7), matVine));
        animGroup.add(vineA);

        const vinePtsB = [
            [0.34 * L.spread, L.moundH * 0.95, -0.44 * L.spread],
            [0.44 * L.spread, 0.52 * S, -0.56 * L.spread],
            [0.26 * L.spread, 0.72 * S, -0.68 * L.spread],
            [0.06 * L.spread, 0.88 * S, -0.48 * L.spread]
        ];
        const vineB = makeMesh('creeping_vine_rear', makeTaperedTube(vinePtsB, [0.034 * S, 0.028 * S, 0.022 * S, 0.012 * S], 14, 6), matVine);
        animGroup.add(vineB);

        const leafPodGeo = makeSmoothBlob(0.065 * S, { wSeg: 7, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.92, seed: 701 });
        for (const [li, pt] of vinePtsA.slice(1, 4).entries()) {
            const pod = makeMesh(`vine_leaf_bud_${li + 1}`, leafPodGeo, matMossLight);
            pod.position.set(pt[0] - 0.04 * S, pt[1] + 0.03 * S, pt[2]);
            pod.rotation.set(0.3, li * 1.4, -0.35);
            animGroup.add(pod);
        }
        leafPodGeo.dispose();

        const buildMushroom = (tag, x, z, rStem, hStem, rCap, hCap, tiltZ) => {
            const stemGeo = makeLatheProfile([
                [0, 0],
                [rStem * 1.25, 0],
                [rStem * 1.05, hStem * 0.35],
                [rStem * 0.82, hStem * 0.88],
                [0, hStem]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, hStem * 0.78],
                [rCap * 0.72, hStem * 0.76],
                [rCap, hStem * 0.86],
                [rCap * 0.84, hStem + hCap * 0.62],
                [rCap * 0.42, hStem + hCap * 0.94],
                [0, hStem + hCap]
            ], 12);
            const stem = makeMesh(`mushroom_stem_${tag}`, stemGeo, matShroomStem);
            const cap = makeMesh(`mushroom_cap_${tag}`, capGeo, matShroomCap);
            stem.position.set(x, L.moundH * 0.92, z);
            cap.position.set(x, L.moundH * 0.92, z);
            stem.rotation.z = tiltZ;
            cap.rotation.z = tiltZ;
            animGroup.add(stem, cap);
        };
        buildMushroom('1', 0.26 * L.spread, 0.86 * L.spread, 0.042 * S, 0.18 * S, 0.13 * S, 0.11 * S, -0.08);
        buildMushroom('2', 0.40 * L.spread, 0.94 * L.spread, 0.030 * S, 0.13 * S, 0.095 * S, 0.085 * S, 0.12);
        buildMushroom('3', -0.78 * L.spread, -0.20 * L.spread, 0.036 * S, 0.16 * S, 0.11 * S, 0.095 * S, -0.10);
    }

    // 10. Ancient Shrine Tier: Stone Lantern on Left Shelf Boulder, Bronze Collar & Stepping Stone
    if (L.hasShrine) {
        const lanternPed = markNamedPart(makeMesh(
            'shrine_lantern_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.4), 0.07),
            matStoneDark
        ));
        mountOnBounds(lanternPed, boulderFlankL, '+y', 0.04 * S, [0.02 * S, 0, 0.02 * S], animGroup);

        const lanternChamber = makeMesh(
            'shrine_lantern_chamber',
            makeRoundedBox(0.20 * S, 0.22 * S, 0.20 * S, 0.024 * S, 2, 2.5),
            matBronze
        );
        mountOnBounds(lanternChamber, lanternPed, '+y', 0.015 * S, [0, 0, 0], animGroup);

        const lanternCore = makeMesh(
            'shrine_lantern_core',
            makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.4),
            matCrystal,
            false
        );
        mountOnBounds(lanternCore, lanternPed, '+y', -0.025 * S, [0, 0, 0], animGroup);

        const lanternRoofGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.26 * S, 0.04 * S],
            [0.14 * S, 0.14 * S],
            [0.05 * S, 0.20 * S],
            [0, 0.23 * S]
        ], 6);
        const lanternRoof = markNamedPart(makeMesh('shrine_lantern_roof', bakeConvexEdgeHighlight(makeFaceted(lanternRoofGeo), 0.08), matStoneMain));
        mountOnBounds(lanternRoof, lanternChamber, '+y', 0.02 * S, [0, 0, 0], animGroup);

        const stepStone = markNamedPart(makeMesh(
            'front_stepping_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.11 * S, 0.44 * S, 0.035 * S, 2, 2.4), 0.07),
            matStoneMain
        ));
        stepStone.position.set(0.02 * S, L.moundH * 0.96, L.rMound * 0.68);
        stepStone.rotation.y = 0.08;
        animGroup.add(stepStone);

        const bandCollar = makeMesh(
            'monolith_bronze_band',
            makeRoundedBox(0.62 * S, 0.08 * S, 0.56 * S, 0.025 * S, 2, 2.4),
            matBronze
        );
        bandCollar.position.set(L.monolithX, L.monolithH * 0.78, L.monolithZ - 0.02 * S);
        bandCollar.rotation.set(0.03, 0.06, -0.04);
        animGroup.add(bandCollar);
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH, L.rMound * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.monolithX, L.monolithH + 0.18 * S, L.monolithZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.74 * L.spread, 0.66 * S, 0.20 * L.spread], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([heroMonolith, boulderFlankR, boulderFlankL, boulderRear], {
        name: 'col_boulder_cluster_main', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(earthMound, {
        name: 'col_earth_mound_base', type: 'box', parentNode: animGroup, layer: 'terrain'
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