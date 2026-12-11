// Asset: snow_dusted_boulder | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted glacial boulder cluster with plump vinyl snow caps, ice glaze, frost crystals & dwarf alpine pine.

export const meta = {
    id: 'snow_dusted_boulder',
    name: 'Snow Dusted Boulder',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_prop', 'night_frost_glow'],
    sceneTags: ['boulder', 'rock', 'snow', 'arctic', 'tundra', 'winter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_granite', options: ['alpine_granite', 'glacial_slate', 'obsidian_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        snowDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.4, max: 1.5, step: 0.1 },
        boulderWidth: { type: 'number', group: 'proportion', default: 1.65, min: 1.2, max: 2.1, step: 0.15 },
        hasFrostCrystalsAndPine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Granite Boulder',
            values: { colorway: 'alpine_granite', accentColor: '', snowDepth: 1.0, boulderWidth: 1.65, hasFrostCrystalsAndPine: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lightly Dusted Rock',
            values: { colorway: 'alpine_granite', accentColor: '', snowDepth: 0.5, boulderWidth: 1.2, hasFrostCrystalsAndPine: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Glacial Monolith Drift',
            values: { colorway: 'glacial_slate', accentColor: '', snowDepth: 1.4, boulderWidth: 2.1, hasFrostCrystalsAndPine: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Aurora Frost Boulder',
            values: { colorway: 'obsidian_frost', accentColor: '#00E5FF', snowDepth: 1.1, boulderWidth: 1.65, hasFrostCrystalsAndPine: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Broad Tundra Outcrop',
            values: { colorway: 'glacial_slate', accentColor: '#7CE8FF', snowDepth: 0.7, boulderWidth: 1.95, hasFrostCrystalsAndPine: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['frozen_pine_tree', 'glacial_ice_arch', 'tundra_campfire_ring', 'arctic_trail_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_granite', 'glacial_slate', 'obsidian_frost'], 'alpine_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const snowDepth = clamp(options.snowDepth, 0.4, 1.5, 1.0);
    const boulderWidth = clamp(options.boulderWidth, 1.2, 2.1, 1.65);
    const hasFrostCrystalsAndPine = options.hasFrostCrystalsAndPine !== undefined ? Boolean(options.hasFrostCrystalsAndPine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, snowDepth, boulderWidth, hasFrostCrystalsAndPine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway, season: 'winter'
    });

    const PALETTES = {
        alpine_granite: {
            stone: '#7A838E', stoneDark: '#565E68', snow: '#EEF5FB',
            ice: '#9AD9F5', crystal: '#4BE3FF', pine: '#2E6F48', bark: '#654630', lichen: '#8DA482'
        },
        glacial_slate: {
            stone: '#66768A', stoneDark: '#475566', snow: '#F2F8FD',
            ice: '#86CCF0', crystal: '#6AE8FF', pine: '#2B6447', bark: '#584031', lichen: '#7D9B93'
        },
        obsidian_frost: {
            stone: '#48505C', stoneDark: '#313742', snow: '#E6F0FA',
            ice: '#7EC8EE', crystal: '#00E5FF', pine: '#285B45', bark: '#4B392E', lichen: '#6C8A88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const wRatio = boulderWidth / 1.65;
    const L = strictLayout({
        S,
        wRatio,
        snowDepth,
        hasFrostCrystalsAndPine,
        moundR: (boulderWidth * 0.68 + 0.16) * S,
        moundH: 0.16 * S,
        heroW: boulderWidth * S,
        heroH: (1.06 + 0.12 * wRatio) * S,
        heroD: (boulderWidth * 0.84) * S,
        shoulderX: -(boulderWidth * 0.42) * S,
        shoulderZ: -(boulderWidth * 0.16) * S,
        shoulderH: (0.72 + 0.06 * wRatio) * S,
        buttressX: (boulderWidth * 0.38) * S,
        buttressZ: (boulderWidth * 0.24) * S,
        buttressH: 0.48 * S,
        snowThick: (0.15 + 0.11 * snowDepth) * S
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder?.primary ?? 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matStoneDark = makeMat('mat_boulder_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.91,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matSnow = makeMat('mat_snow_cap', 'primary_surface', {
        color: pal.snow,
        roughness: 0.56,
        metalness: 0.02,
        aoMode: 'cool',
        aoBottom: 0.78,
        aoTop: 1.0
    });
    const matIce = makeMat('mat_ice_glaze', 'glass_clear', {
        color: pal.ice,
        roughness: 0.14,
        metalness: 0.12,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_frost_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.18,
        hdrMetalness: 0.36,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matPine = makeMat('mat_tundra_pine', 'cloth_accent', {
        color: pal.pine,
        roughness: 0.78,
        metalness: 0.02,
        aoMode: 'cool'
    });
    const matBark = makeMat('mat_tundra_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matLichen = makeMat('mat_alpine_lichen', 'secondary_trim', {
        color: pal.lichen,
        roughness: 0.86,
        metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_dark) matByName.mat_boulder_dark.color.set(p.stoneDark);
        if (matByName.mat_snow_cap) matByName.mat_snow_cap.color.set(p.snow);
        if (matByName.mat_ice_glaze) matByName.mat_ice_glaze.color.set(p.ice);
        if (matByName.mat_tundra_pine) matByName.mat_tundra_pine.color.set(p.pine);
        if (matByName.mat_tundra_bark) matByName.mat_tundra_bark.color.set(p.bark);
        if (matByName.mat_alpine_lichen) matByName.mat_alpine_lichen.color.set(p.lichen);
        if (matByName.mat_frost_crystal) {
            matByName.mat_frost_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_frost_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_frost_crystal, cHex, 1.35);
        }
    });

    // 1. Grounded snow-earth plinth mound (exact flat y=0 bottom cap)
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.moundR * 0.96, 0],
        [L.moundR * 1.0, L.moundH * 0.28],
        [L.moundR * 0.88, L.moundH * 0.72],
        [L.moundR * 0.56, L.moundH * 0.96],
        [0, L.moundH]
    ], lodSeg(20, 12), [1.06, 1.0, 0.92]);
    const baseMound = markNamedPart(makeMesh('boulder_base_mound', moundGeo, matSnow));
    baseMound.position.set(0, 0, 0);
    animGroup.add(baseMound);

    // 2. Hero chiseled boulder (implicit metaball lobes + carved glacial notches -> faceted + edge highlight)
    const rHeroX = L.heroW * 0.39;
    const rHeroY = L.heroH * 0.48;
    const rHeroZ = L.heroD * 0.42;
    const heroRaw = makeImplicitBlob([
        { op: 'add', pos: [0, rHeroY * 0.82, 0], r: [rHeroX * 1.02, rHeroY * 0.95, rHeroZ * 0.98] },
        { op: 'add', pos: [rHeroX * 0.42, rHeroY * 0.52, -rHeroZ * 0.18], r: [rHeroX * 0.68, rHeroY * 0.64, rHeroZ * 0.72] },
        { op: 'add', pos: [-rHeroX * 0.36, rHeroY * 0.62, rHeroZ * 0.24], r: [rHeroX * 0.66, rHeroY * 0.66, rHeroZ * 0.68] },
        { op: 'add', pos: [0.06 * S, rHeroY * 1.24, -0.05 * S], r: [rHeroX * 0.62, rHeroY * 0.48, rHeroZ * 0.58] },
        { op: 'add', pos: [-0.08 * S, rHeroY * 0.46, -rHeroZ * 0.46], r: [rHeroX * 0.58, rHeroY * 0.56, rHeroZ * 0.56] },
        { op: 'sub', pos: [rHeroX * 0.78, rHeroY * 1.18, rHeroZ * 0.52], r: rHeroX * 0.44, k: 0.14 },
        { op: 'sub', pos: [-rHeroX * 0.72, rHeroY * 0.96, -rHeroZ * 0.62], r: rHeroX * 0.38, k: 0.12 }
    ], { resolution: lodSeg(20, 14), blend: 0.14, noiseAmp: 0.032, noiseFreq: 2.3, seed: 11 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRaw, true), 0.16, 0.28);
    const heroBoulder = markNamedPart(makeMesh('boulder_hero_main', heroGeo, matStone));
    heroBoulder.position.set(0.04 * S, L.moundH * 0.38, -0.02 * S);
    animGroup.add(heroBoulder);

    // 3. Secondary shoulder boulder (left-rear asymmetric massing)
    const rSh = L.shoulderH * 0.56;
    const shoulderRaw = makeImplicitBlob([
        { op: 'add', pos: [0, rSh * 0.85, 0], r: [rSh * 1.05, rSh * 0.92, rSh * 0.96] },
        { op: 'add', pos: [-rSh * 0.36, rSh * 0.52, rSh * 0.28], r: [rSh * 0.68, rSh * 0.62, rSh * 0.68] },
        { op: 'add', pos: [rSh * 0.22, rSh * 1.12, -rSh * 0.18], r: [rSh * 0.58, rSh * 0.48, rSh * 0.56] },
        { op: 'sub', pos: [-rSh * 0.76, rSh * 1.15, -rSh * 0.42], r: rSh * 0.42, k: 0.12 }
    ], { resolution: lodSeg(14, 10), blend: 0.14, noiseAmp: 0.03, noiseFreq: 2.6, seed: 29 });
    const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(shoulderRaw, true), 0.15, 0.28);
    const shoulderBoulder = markNamedPart(makeMesh('boulder_shoulder_l', shoulderGeo, matStoneDark));
    shoulderBoulder.position.set(L.shoulderX, L.moundH * 0.32, L.shoulderZ);
    shoulderBoulder.rotation.y = 0.42;
    animGroup.add(shoulderBoulder);

    // 4. Tertiary front-right buttress stone
    const buttressRaw = makeSmoothBlob(L.buttressH * 0.66, {
        wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.14, freq: 2.2,
        scaleX: 1.18, scaleY: 0.82, scaleZ: 1.04, seed: 47
    });
    const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(buttressRaw, true), 0.14, 0.28);
    const buttressStone = markNamedPart(makeMesh('boulder_buttress_r', buttressGeo, matStoneDark));
    buttressStone.position.set(L.buttressX, L.moundH * 0.34 + L.buttressH * 0.36, L.buttressZ);
    buttressStone.rotation.set(0.06, -0.55, -0.08);
    animGroup.add(buttressStone);

    // 5. Layered plump vinyl snow caps draped over hero, shoulder, and buttress ledges
    const snowMainTopY = L.moundH * 0.38 + L.heroH * 0.84;
    const snowCapMain = markNamedPart(makeMesh('snow_cap_main', makeSmoothBlob(rHeroX * 0.82, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7), amp: 0.08, freq: 2.0,
        scaleX: 1.08, scaleY: 0.32 + 0.14 * L.snowDepth, scaleZ: 0.94, seed: 61
    }), matSnow));
    snowCapMain.position.set(0.06 * S, snowMainTopY, -0.04 * S);
    snowCapMain.rotation.set(0.07, 0.18, -0.05);
    animGroup.add(snowCapMain);

    const snowCapFront = makeMesh('snow_cap_lobe_f', makeSmoothBlob(rHeroX * 0.56, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.09, freq: 2.2,
        scaleX: 1.12, scaleY: 0.30 + 0.12 * L.snowDepth, scaleZ: 0.86, seed: 73
    }), matSnow);
    snowCapFront.position.set(-0.22 * S * L.wRatio, snowMainTopY - 0.16 * S, rHeroZ * 0.44);
    snowCapFront.rotation.set(0.26, -0.22, 0.12);
    animGroup.add(snowCapFront);

    const snowCapBack = makeMesh('snow_cap_lobe_b', makeSmoothBlob(rHeroX * 0.54, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.1,
        scaleX: 1.15, scaleY: 0.32 + 0.12 * L.snowDepth, scaleZ: 0.88, seed: 83
    }), matSnow);
    snowCapBack.position.set(0.18 * S * L.wRatio, snowMainTopY - 0.14 * S, -rHeroZ * 0.42);
    snowCapBack.rotation.set(-0.22, 0.32, -0.10);
    animGroup.add(snowCapBack);

    const snowCapShoulder = markNamedPart(makeMesh('snow_cap_shoulder', makeSmoothBlob(rSh * 0.78, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.09, freq: 2.2,
        scaleX: 1.06, scaleY: 0.34 + 0.13 * L.snowDepth, scaleZ: 0.96, seed: 97
    }), matSnow));
    snowCapShoulder.position.set(L.shoulderX + 0.02 * S, L.moundH * 0.32 + L.shoulderH * 0.84, L.shoulderZ + 0.02 * S);
    snowCapShoulder.rotation.set(0.08, 0.45, 0.14);
    animGroup.add(snowCapShoulder);

    const snowCapButtress = makeMesh('snow_cap_buttress', makeSmoothBlob(L.buttressH * 0.52, {
        wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.09, freq: 2.3,
        scaleX: 1.14, scaleY: 0.32 + 0.12 * L.snowDepth, scaleZ: 0.96, seed: 109
    }), matSnow);
    snowCapButtress.position.set(L.buttressX, L.moundH * 0.34 + L.buttressH * 0.72, L.buttressZ + 0.02 * S);
    snowCapButtress.rotation.set(0.14, -0.40, -0.16);
    animGroup.add(snowCapButtress);

    // 6. Banked base snow drifts (front, rear, right-rear for 360-degree silhouette)
    const driftSpecs = [
        [1, -0.12 * S * L.wRatio, L.heroD * 0.46, 0.46 * S * L.wRatio, 0.24 * S * (0.75 + 0.25 * L.snowDepth), 0.32 * S, 0.15],
        [2, -0.26 * S * L.wRatio, -L.heroD * 0.46, 0.44 * S * L.wRatio, 0.26 * S * (0.75 + 0.25 * L.snowDepth), 0.30 * S, -0.45],
        [3, L.heroW * 0.44, -L.heroD * 0.26, 0.38 * S * L.wRatio, 0.22 * S * (0.75 + 0.25 * L.snowDepth), 0.34 * S, 0.85]
    ];
    for (const [di, dx, dz, sx, sy, sz, ry] of driftSpecs) {
        const driftGeo = makeSmoothBlob(1.0, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.07, freq: 2.0,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 120 + di * 13
        });
        const drift = makeMesh(`snow_drift_${di}`, driftGeo, matSnow);
        drift.position.set(dx, L.moundH * 0.56 + sy * 0.42, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }

    // 7. Perimeter faceted cobbles & pebbles (micro-tilted, firmly seated in mound)
    const pebbleSpecs = [
        [1, -L.heroW * 0.52, L.heroD * 0.36, 0.16 * S, matStone],
        [2, L.heroW * 0.52, L.heroD * 0.12, 0.13 * S, matStoneDark],
        [3, 0.24 * S * L.wRatio, -L.heroD * 0.54, 0.15 * S, matStone],
        [4, -0.06 * S, L.heroD * 0.56, 0.11 * S, matStoneDark]
    ];
    for (const [pi, px, pz, rPeb, pMat] of pebbleSpecs) {
        const pebRaw = makeSmoothBlob(rPeb, {
            wSeg: 7, hSeg: 5, amp: 0.15, freq: 2.5,
            scaleX: 1.24, scaleY: 0.72, scaleZ: 1.05, seed: 160 + pi * 17
        });
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(pebRaw, true), 0.14, 0.28);
        const peb = makeMesh(`pebble_${pi}`, pebGeo, pMat);
        peb.position.set(px, L.moundH * 0.62 + rPeb * 0.32, pz);
        peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }

    // 8. Glossy glacial ice glaze on shaded ledge + frozen meltwater puddle
    const iceLedge = markNamedPart(makeMesh('ice_glaze_ledge', makeSmoothBlob(rHeroX * 0.36, {
        wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.06, freq: 2.0,
        scaleX: 1.15, scaleY: 0.22, scaleZ: 0.85, seed: 211
    }), matIce, false));
    iceLedge.position.set(-rHeroX * 0.34, L.moundH * 0.38 + L.heroH * 0.62, -rHeroZ * 0.38);
    iceLedge.rotation.set(-0.34, 0.42, 0.22);
    animGroup.add(iceLedge);

    const icePuddle = makeMesh('ice_puddle_base', makeLatheProfile([
        [0, 0],
        [0.24 * S * L.wRatio, 0],
        [0.25 * S * L.wRatio, 0.018 * S],
        [0.18 * S * L.wRatio, 0.026 * S],
        [0, 0.028 * S]
    ], lodSeg(14, 10), [1.18, 1.0, 0.82]), matIce, false);
    icePuddle.position.set(0.24 * S * L.wRatio, L.moundH * 0.86, L.heroD * 0.48);
    animGroup.add(icePuddle);

    // 9. Alpine lichen cushions embedded on leeward stone surfaces
    const lichenSpecs = [
        [1, rHeroX * 0.52, L.moundH * 0.38 + L.heroH * 0.42, -rHeroZ * 0.22, 0.14 * S],
        [2, L.shoulderX - rSh * 0.28, L.moundH * 0.32 + L.shoulderH * 0.48, L.shoulderZ + rSh * 0.44, 0.12 * S]
    ];
    for (const [li, lx, ly, lz, rLic] of lichenSpecs) {
        const lic = makeMesh(`lichen_cushion_${li}`, makeSmoothBlob(rLic, {
            wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.6,
            scaleX: 1.28, scaleY: 0.42, scaleZ: 1.05, seed: 240 + li * 19
        }), matLichen);
        lic.position.set(lx, ly, lz);
        lic.rotation.set(0.22, li === 1 ? 0.95 : -0.65, -0.15);
        animGroup.add(lic);
    }

    // 10. Chiseled front-left waystone slab + crisp circular Nordic trail-frost medallion decal
    const slabW = 0.32 * S, slabH = 0.34 * S, slabD = 0.12 * S;
    const waystoneSlab = markNamedPart(makeMesh(
        'boulder_waystone_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabD, 0.028 * S, 2, 2.5, 0.92), 0.12, 0.3),
        matStoneDark
    ));
    waystoneSlab.position.set(-0.26 * S * L.wRatio, L.moundH * 0.38 + L.heroH * 0.40, rHeroZ * 0.82);
    waystoneSlab.rotation.set(-0.18, -0.24, 0.05);
    animGroup.add(waystoneSlab);

    const frostMarkMat = makeCanvasDecal('mat_boulder_frost_mark', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.42;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#DCEBF8';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = w * 0.036;
        ctx2d.lineCap = 'round';
        for (let k = 0; k < 6; k++) {
            const ang = (k * Math.PI) / 3;
            const dx = Math.cos(ang), dy = Math.sin(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + dx * rOuter * 0.62, cy + dy * rOuter * 0.62);
            ctx2d.stroke();
            const bx = cx + dx * rOuter * 0.38, by = cy + dy * rOuter * 0.38;
            for (const sgn of [-1, 1]) {
                const ba = ang + sgn * 0.68;
                ctx2d.beginPath();
                ctx2d.moveTo(bx, by);
                ctx2d.lineTo(bx + Math.cos(ba) * rOuter * 0.18, by + Math.sin(ba) * rOuter * 0.18);
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.42, metalness: 0.10,
        clipCircle: true,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.08,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('boulder_frost_mark', waystoneSlab, frostMarkMat, [slabW * 0.74, slabW * 0.74], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: waystoneSlab
    });

    // 11. Structure Knob: Hero Asymmetric Glacial Frost Crystals, Icicle Fringe & Dwarf Alpine Pine
    if (hasFrostCrystalsAndPine) {
        const crystBaseX = rHeroX * 0.66;
        const crystBaseY = L.moundH * 0.38 + L.heroH * 0.56;
        const crystBaseZ = rHeroZ * 0.14;
        const crystalSpecs = [
            [1, 0, 0, 0, 0.34 * S, 0.068 * S, 0.16, 0.20, -0.34],
            [2, 0.08 * S, -0.04 * S, 0.07 * S, 0.24 * S, 0.052 * S, 0.34, 0.75, -0.52],
            [3, -0.06 * S, 0.02 * S, -0.07 * S, 0.22 * S, 0.048 * S, -0.26, -0.45, -0.22],
            [4, 0.05 * S, -0.08 * S, -0.05 * S, 0.16 * S, 0.038 * S, -0.38, 0.55, -0.62]
        ];
        for (const [ci, ox, oy, oz, hCry, rCry, rx, ry, rz] of crystalSpecs) {
            const cryRaw = makeLatheProfile([
                [0, 0],
                [rCry * 0.78, 0],
                [rCry, hCry * 0.62],
                [rCry * 0.72, hCry * 0.84],
                [0, hCry]
            ], 6);
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(cryRaw, true), 0.22, 0.25);
            const cry = makeMesh(`frost_crystal_${ci}`, cryGeo, matCrystal);
            if (ci === 1) markNamedPart(cry);
            cry.position.set(crystBaseX + ox, crystBaseY + oy, crystBaseZ + oz);
            cry.rotation.set(rx, ry, rz);
            animGroup.add(cry);
        }

        // Icicle fringe hanging cleanly from front-left snow overhang (embedded >= 0.025*S into snow cap)
        const icicleSpecs = [
            [1, -0.34 * S * L.wRatio, rHeroZ * 0.62, 0.22 * S, 0.032 * S],
            [2, -0.22 * S * L.wRatio, rHeroZ * 0.68, 0.17 * S, 0.026 * S],
            [3, -0.10 * S * L.wRatio, rHeroZ * 0.65, 0.14 * S, 0.022 * S],
            [4, -0.44 * S * L.wRatio, rHeroZ * 0.50, 0.16 * S, 0.025 * S]
        ];
        const icicleAnchorY = snowMainTopY - 0.14 * S;
        for (const [ii, ix, iz, hIce, rIce] of icicleSpecs) {
            const iceGeo = makeLatheProfile([
                [0, -hIce],
                [rIce * 0.36, -hIce * 0.62],
                [rIce * 0.72, -hIce * 0.24],
                [rIce, 0.03 * S],
                [0, 0.03 * S]
            ], 7);
            const icicle = makeMesh(`icicle_${ii}`, iceGeo, matIce, false);
            if (ii === 1) markNamedPart(icicle);
            icicle.position.set(ix, icicleAnchorY, iz);
            icicle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
            animGroup.add(icicle);
        }

        // Sheltered dwarf alpine pine sprouting from back-right rock crevice
        const pineRootX = rHeroX * 0.54;
        const pineRootY = L.moundH * 0.45 + 0.16 * S;
        const pineRootZ = -rHeroZ * 0.46;
        const trunkPts = [
            [pineRootX - 0.04 * S, pineRootY - 0.06 * S, pineRootZ + 0.04 * S],
            [pineRootX + 0.06 * S, pineRootY + 0.18 * S, pineRootZ - 0.05 * S],
            [pineRootX + 0.14 * S, pineRootY + 0.40 * S, pineRootZ - 0.12 * S],
            [pineRootX + 0.12 * S, pineRootY + 0.58 * S, pineRootZ - 0.14 * S]
        ];
        const trunkGeo = makeTaperedTube(trunkPts, [0.062 * S, 0.048 * S, 0.036 * S, 0.022 * S], 10, 7);
        const pineTrunk = markNamedPart(makeMesh('alpine_pine_trunk', trunkGeo, matBark));
        animGroup.add(pineTrunk);

        const puffSpecs = [
            [1, pineRootX + 0.12 * S, pineRootY + 0.52 * S, pineRootZ - 0.13 * S, 0.20 * S, 1.22, 0.78, 1.12],
            [2, pineRootX + 0.04 * S, pineRootY + 0.64 * S, pineRootZ - 0.10 * S, 0.16 * S, 1.12, 0.84, 1.05],
            [3, pineRootX + 0.22 * S, pineRootY + 0.44 * S, pineRootZ - 0.18 * S, 0.14 * S, 1.15, 0.76, 1.08]
        ];
        for (const [fi, fx, fy, fz, rPuff, sx, sy, sz] of puffSpecs) {
            const puff = makeMesh(`alpine_pine_puff_${fi}`, makeSmoothBlob(rPuff, {
                wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.3,
                scaleX: sx, scaleY: sy, scaleZ: sz, seed: 310 + fi * 11
            }), matPine);
            if (fi === 1) markNamedPart(puff);
            puff.position.set(fx, fy, fz);
            animGroup.add(puff);
        }

        const pineSnow = makeMesh('alpine_pine_snow_cap', makeSmoothBlob(0.14 * S, {
            wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.08, freq: 2.1,
            scaleX: 1.18, scaleY: 0.38 + 0.10 * L.snowDepth, scaleZ: 1.08, seed: 353
        }), matSnow);
        pineSnow.position.set(pineRootX + 0.06 * S, pineRootY + 0.74 * S, pineRootZ - 0.11 * S);
        pineSnow.rotation.set(0.08, 0.35, -0.10);
        animGroup.add(pineSnow);
    }

    // Standard static_diorama sockets & analytical colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0.06 * S, snowMainTopY + L.snowThick * 0.95, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.moundR * 0.95], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([heroBoulder, snowCapMain], { name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([shoulderBoulder, buttressStone], { name: 'col_boulder_flanks', type: 'box', parentNode: animGroup, layer: 'terrain' });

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