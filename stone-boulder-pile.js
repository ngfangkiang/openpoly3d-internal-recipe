// Asset: stone_boulder_pile | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted chiseled boulder cluster with quartz veins, cairn tiers, moss, ferns & trail rune

export const meta = {
    id: 'stone_boulder_pile',
    name: 'Stone Boulder Pile',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_cover', 'biome_scatter', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'stone', 'pile', 'cairn', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'alpine_slate', 'canyon_sandstone', 'basalt_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        boulderTier: { type: 'select', group: 'structure', default: 'cairn_cluster', options: ['low_outcrop', 'cairn_cluster', 'towering_crag'] },
        hasFloraAndRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Cairn Pile', values: { colorway: 'mossy_granite', accentColor: '', pileSpread: 1.0, boulderTier: 'cairn_cluster', hasFloraAndRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Slate Outcrop', values: { colorway: 'alpine_slate', accentColor: '', pileSpread: 0.85, boulderTier: 'low_outcrop', hasFloraAndRunes: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Canyon Crag', values: { colorway: 'canyon_sandstone', accentColor: '', pileSpread: 1.2, boulderTier: 'towering_crag', hasFloraAndRunes: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Basalt Cluster', values: { colorway: 'basalt_crystal', accentColor: '#00E5FF', pileSpread: 1.05, boulderTier: 'cairn_cluster', hasFloraAndRunes: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Alpine Spire', values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', pileSpread: 1.15, boulderTier: 'towering_crag', hasFloraAndRunes: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_fallen_log', 'alpine_pine_cluster', 'ancient_waystone_cairn', 'crystal_ore_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'alpine_slate', 'canyon_sandstone', 'basalt_crystal'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileSpread = clamp(options.pileSpread, 0.8, 1.25, 1.0);
    const boulderTier = pick(options.boulderTier, ['low_outcrop', 'cairn_cluster', 'towering_crag'], 'cairn_cluster');
    const hasFloraAndRunes = options.hasFloraAndRunes !== undefined ? Boolean(options.hasFloraAndRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, pileSpread, boulderTier, hasFloraAndRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_granite: { stone: '#7C8590', stoneDark: '#555D68', soil: '#6D553D', moss: '#4E9442', leafTip: '#7BC454', quartz: '#DCE4EC', brass: '#D4A24C', glow: '#5EEAD4' },
        alpine_slate: { stone: '#687482', stoneDark: '#434C58', soil: '#5B534A', moss: '#467D52', leafTip: '#6EA875', quartz: '#E8EEF5', brass: '#C99A48', glow: '#38BDF8' },
        canyon_sandstone: { stone: '#B97852', stoneDark: '#8B5237', soil: '#8E5F3E', moss: '#738C45', leafTip: '#9EB35A', quartz: '#F2DFC4', brass: '#D9A74A', glow: '#FF9E2C' },
        basalt_crystal: { stone: '#49505C', stoneDark: '#303640', soil: '#3D3B42', moss: '#3B786B', leafTip: '#5CB89E', quartz: '#9AB8CC', brass: '#CFA052', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasMidTier = boulderTier === 'cairn_cluster' || boulderTier === 'towering_crag';
    const hasTopTier = boulderTier === 'towering_crag';

    const L = strictLayout({
        S,
        spread: pileSpread * S,
        moundRx: 1.08 * pileSpread * S,
        moundRz: 0.96 * pileSpread * S,
        moundH: 0.16 * S,
        heroX: -0.14 * pileSpread * S,
        heroZ: -0.06 * pileSpread * S,
        anchorX: 0.36 * pileSpread * S,
        anchorZ: 0.16 * pileSpread * S,
        topSocketY: (hasTopTier ? 1.50 : hasMidTier ? 1.04 : 0.78) * S
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_boulder_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_boulder_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.62, aoTop: 1.0
    });
    const matQuartz = makeMat('mat_boulder_quartz', 'stone_mineral', {
        color: pal.quartz, roughness: 0.28, metalness: 0.14, surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_boulder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_boulder_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.68, aoTop: 1.04
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 37, baseColor: pal.moss, tipColor: pal.leafTip });
    const matFern = makeMat('mat_boulder_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48, aoTop: 1.04
    });
    const matCrystal = makeMat('mat_boulder_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_dark) matByName.mat_boulder_dark.color.set(p.stoneDark);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_quartz) matByName.mat_boulder_quartz.color.set(p.quartz);
        if (matByName.mat_boulder_brass) matByName.mat_boulder_brass.color.set(p.brass);
        if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
        if (matByName.mat_boulder_crystal) {
            matByName.mat_boulder_crystal.color.set(g);
            setDayEmissive(matByName.mat_boulder_crystal, g, 0.24);
            setNightEmissive(matByName.mat_boulder_crystal, g, 1.45);
        }
    });

    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 8, amp: 0.05, freq: 2.2,
        scaleX: L.moundRx, scaleY: L.moundH * 0.52, scaleZ: L.moundRz, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('soil_mound_base', moundGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.5, 0);
    animGroup.add(soilMound);

    const heroRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.40 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [-0.20 * S, 0.28 * S, 0.14 * S], r: 0.25 * S },
        { op: 'add', pos: [0.16 * S, 0.54 * S, -0.10 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.12 * S, 0.48 * S, -0.18 * S], r: 0.20 * S },
        { op: 'sub', pos: [0.30 * S, 0.66 * S, 0.26 * S], r: 0.16 * S }
    ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.026 * S, noiseFreq: 3.1, creaseAO: 0.32, seed: 19 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo, true), 0.18, 0.22);
    const heroBoulder = markNamedPart(makeMesh('boulder_hero_main', heroGeo, matStone));
    heroBoulder.position.set(L.heroX, 0.01 * S, L.heroZ);
    heroBoulder.rotation.set(0.02, 0.18, -0.03);
    animGroup.add(heroBoulder);

    const anchorRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: 0.26 * S },
        { op: 'add', pos: [0.16 * S, 0.20 * S, -0.12 * S], r: 0.19 * S },
        { op: 'add', pos: [-0.10 * S, 0.36 * S, 0.08 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.22 * S, 0.44 * S, 0.20 * S], r: 0.11 * S }
    ], { resolution: 16, blend: 0.10 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.30, seed: 29 });
    const anchorGeo = bakeConvexEdgeHighlight(makeFaceted(anchorRawGeo, true), 0.16, 0.22);
    const anchorBoulder = markNamedPart(makeMesh('boulder_anchor_right', anchorGeo, matStoneDark));
    anchorBoulder.position.set(L.anchorX, 0.01 * S, L.anchorZ);
    anchorBoulder.rotation.set(-0.02, -0.35, 0.04);
    animGroup.add(anchorBoulder);

    const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 1.18, scaleY: 0.92, scaleZ: 1.05, seed: 41
    }), true), 0.16, 0.22);
    const buttressBoulder = markNamedPart(makeMesh('boulder_buttress_back', buttressGeo, matStoneDark));
    buttressBoulder.position.set(0.18 * L.spread, 0.29 * S, -0.34 * L.spread);
    buttressBoulder.rotation.set(0.08, 0.62, -0.06);
    animGroup.add(buttressBoulder);

    const leftGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.27 * S, {
        wSeg: 10, hSeg: 8, amp: 0.15, freq: 3.0, scaleX: 1.12, scaleY: 0.84, scaleZ: 1.16, seed: 53
    }), true), 0.15, 0.22);
    const leftBoulder = markNamedPart(makeMesh('boulder_shoulder_left', leftGeo, matStone));
    leftBoulder.position.set(-0.48 * L.spread, 0.23 * S, 0.18 * L.spread);
    leftBoulder.rotation.set(-0.05, -0.48, 0.07);
    animGroup.add(leftBoulder);

    const frontGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.24, scaleY: 0.78, scaleZ: 0.98, seed: 67
    }), true), 0.15, 0.22);
    const frontBoulder = markNamedPart(makeMesh('boulder_wedge_front', frontGeo, matStone));
    frontBoulder.position.set(-0.08 * L.spread, 0.20 * S, 0.42 * L.spread);
    frontBoulder.rotation.set(0.06, 0.24, -0.04);
    animGroup.add(frontBoulder);

    const quartzGeoA = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.26 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.3), true), 0.18, 0.20);
    const quartzVein1 = markNamedPart(makeMesh('quartz_vein_hero', quartzGeoA, matQuartz));
    quartzVein1.position.set(L.heroX + 0.16 * S, 0.46 * S, L.heroZ + 0.24 * S);
    quartzVein1.rotation.set(0.18, 0.52, -0.34);
    const quartzVein2 = makeMesh('quartz_vein_anchor', quartzGeoA, matQuartz);
    quartzVein2.position.set(L.anchorX + 0.12 * S, 0.30 * S, L.anchorZ - 0.14 * S);
    quartzVein2.rotation.set(-0.22, -0.68, 0.28);
    quartzVein2.scale.set(0.82, 0.85, 0.85);
    animGroup.add(quartzVein1, quartzVein2);
    quartzGeoA.dispose();

    const cobbleSpecs = [
        [1, -0.74 * L.spread, 0.11 * S, -0.14 * L.spread, 0.14 * S, 1.25, 0.68, 1.05, 0.42, true],
        [2, -0.56 * L.spread, 0.10 * S, 0.52 * L.spread, 0.13 * S, 1.15, 0.72, 1.10, -0.58, false],
        [3, 0.26 * L.spread, 0.10 * S, 0.58 * L.spread, 0.12 * S, 1.30, 0.66, 0.96, 0.85, true],
        [4, 0.72 * L.spread, 0.11 * S, 0.06 * L.spread, 0.14 * S, 1.18, 0.70, 1.12, -0.32, false],
        [5, 0.54 * L.spread, 0.10 * S, -0.48 * L.spread, 0.13 * S, 1.22, 0.68, 1.02, 1.12, true],
        [6, -0.26 * L.spread, 0.11 * S, -0.60 * L.spread, 0.14 * S, 1.16, 0.74, 1.08, -0.94, false]
    ];
    for (const [idx, cx, cy, cz, rC, sx, sy, sz, ry, useDark] of cobbleSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rC, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 80 + idx * 13
        }), true), 0.14, 0.22);
        const cobble = makeMesh(`boulder_cobble_${idx}`, cGeo, useDark ? matStoneDark : matStone);
        cobble.position.set(cx, cy, cz);
        cobble.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(cobble);
    }

    const pitonBaseX = L.heroX - 0.22 * S;
    const pitonBaseY = 0.56 * S;
    const pitonBaseZ = L.heroZ + 0.12 * S;
    makeStrutBetween('piton_spike',
        [pitonBaseX + 0.08 * S, pitonBaseY - 0.06 * S, pitonBaseZ - 0.04 * S],
        [pitonBaseX - 0.06 * S, pitonBaseY + 0.08 * S, pitonBaseZ + 0.05 * S],
        [0.018 * S, 0.024 * S], matBrass, { parent: animGroup, embed: 0.015 * S }
    );
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.038 * S, -0.02 * S], [0.042 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const pitonCollar = markNamedPart(makeMesh('piton_collar', collarGeo, matBrass));
    pitonCollar.position.set(pitonBaseX - 0.03 * S, pitonBaseY + 0.05 * S, pitonBaseZ + 0.03 * S);
    pitonCollar.rotation.set(0.45, 0.25, 0.68);
    const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 16);
    const pitonRing = markNamedPart(makeMesh('piton_tie_ring', ringGeo, matBrass));
    pitonRing.position.set(pitonBaseX - 0.07 * S, pitonBaseY + 0.07 * S, pitonBaseZ + 0.06 * S);
    pitonRing.rotation.set(0.32, -0.58, 0.25);
    animGroup.add(pitonCollar, pitonRing);

    let upperSpireMesh = null;
    if (hasMidTier) {
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.62 * S, 0.22 * S, 0.54 * S, 0.06 * S, 2, 2.35, 0.90), true), 0.18, 0.22);
        const capSlab = markNamedPart(makeMesh('boulder_capstone_mid', capGeo, matStone));
        capSlab.position.set(L.heroX + 0.12 * S, 0.72 * S, L.heroZ - 0.06 * S);
        capSlab.rotation.set(0.06, 0.34, -0.08);
        animGroup.add(capSlab);

        const rearFlankGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
            wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.9, scaleX: 1.15, scaleY: 0.96, scaleZ: 1.10, seed: 113
        }), true), 0.15, 0.22);
        const rearFlank = makeMesh('boulder_flank_rear', rearFlankGeo, matStoneDark);
        rearFlank.position.set(-0.36 * L.spread, 0.24 * S, -0.34 * L.spread);
        rearFlank.rotation.set(-0.08, 0.74, 0.05);
        animGroup.add(rearFlank);

        const cairnMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.18, seed: 127
        }), true), 0.16, 0.22);
        const cairnMid = markNamedPart(makeMesh('boulder_cairn_mid', cairnMidGeo, matStoneDark));
        cairnMid.position.set(L.heroX + 0.10 * S, 0.90 * S, L.heroZ - 0.04 * S);
        cairnMid.rotation.set(-0.04, -0.22, 0.05);
        animGroup.add(cairnMid);
    }

    if (hasTopTier) {
        const spireRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0.16 * S, 0], r: 0.22 * S },
            { op: 'add', pos: [0.04 * S, 0.38 * S, -0.04 * S], r: 0.17 * S },
            { op: 'add', pos: [-0.03 * S, 0.56 * S, 0.02 * S], r: 0.11 * S }
        ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.02 * S, noiseFreq: 3.6, creaseAO: 0.28, seed: 149 });
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(spireRaw, true), 0.18, 0.22);
        upperSpireMesh = markNamedPart(makeMesh('boulder_spire_upper', spireGeo, matStone));
        upperSpireMesh.position.set(L.heroX + 0.10 * S, 0.84 * S, L.heroZ - 0.06 * S);
        upperSpireMesh.rotation.set(0.05, -0.28, -0.06);
        animGroup.add(upperSpireMesh);

        const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.42 * S, 0.22 * S, 0.04 * S, 2, 2.3, 0.72), true), 0.16, 0.22);
        const spireFin = makeMesh('boulder_spire_fin', finGeo, matStoneDark);
        spireFin.position.set(L.anchorX - 0.06 * S, 0.56 * S, L.anchorZ - 0.12 * S);
        spireFin.rotation.set(-0.14, 0.42, 0.18);
        animGroup.add(spireFin);

        const peakGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.20, scaleY: 0.74, scaleZ: 1.08, seed: 163
        }), true), 0.16, 0.22);
        const cairnPeak = markNamedPart(makeMesh('boulder_cairn_peak', peakGeo, matStoneDark));
        cairnPeak.position.set(L.heroX + 0.08 * S, 1.44 * S, L.heroZ - 0.04 * S);
        cairnPeak.rotation.set(0.04, 0.48, -0.05);
        animGroup.add(cairnPeak);
    }

    if (hasFloraAndRunes) {
        const mossSpecs = [
            [1, L.heroX - 0.08 * S, 0.66 * S, L.heroZ + 0.10 * S, 0.18 * S, 1.35, 0.36, 1.15, 0.18, -0.14],
            [2, L.anchorX + 0.04 * S, 0.46 * S, L.anchorZ + 0.04 * S, 0.15 * S, 1.25, 0.34, 1.10, -0.12, 0.16],
            [3, 0.16 * L.spread, 0.48 * S, -0.32 * L.spread, 0.14 * S, 1.30, 0.36, 1.05, 0.22, 0.08],
            [4, -0.44 * L.spread, 0.38 * S, 0.16 * L.spread, 0.13 * S, 1.20, 0.34, 1.12, -0.16, -0.18]
        ];
        for (const [mi, mx, my, mz, rM, sx, sy, sz, rx, rz] of mossSpecs) {
            const mGeo = makeSmoothBlob(rM, { wSeg: 9, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 200 + mi * 7 });
            const mossPad = makeMesh(`moss_cushion_${mi}`, mGeo, matMoss);
            mossPad.position.set(mx, my, mz);
            mossPad.rotation.set(rx, mi * 0.9, rz);
            animGroup.add(mossPad);
        }

        const fernPos = [
            [1, -0.34 * L.spread, 0.12 * S, 0.50 * L.spread, 0.34 * S, 0.32 * S, 0.3],
            [2, 0.56 * L.spread, 0.11 * S, 0.34 * L.spread, 0.30 * S, 0.28 * S, 1.4],
            [3, -0.06 * L.spread, 0.12 * S, -0.58 * L.spread, 0.32 * S, 0.30 * S, 2.5]
        ];
        for (const [fi, fx, fy, fz, fw, fh, ry] of fernPos) {
            const clump = makeGroundFoliageClump(`fern_clump_${fi}`, matFern, { blades: 6, width: fw, height: fh, tiltDeg: 34, shadow: true });
            clump.position.set(fx, fy, fz);
            clump.rotation.y = ry;
            animGroup.add(clump);
        }

        const runeSlab = markNamedPart(makeMesh('trail_rune_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.10 * S, 0.025 * S, 2, 2.4, 0.92), 0.14, 0.22),
            matStoneDark
        ));
        runeSlab.position.set(-0.08 * L.spread, 0.24 * S, 0.42 * L.spread + 0.19 * S);
        runeSlab.rotation.set(-0.14, 0.08, 0.02);
        animGroup.add(runeSlab);

        const runeDecalMat = makeCanvasDecal('mat_trail_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.stoneDark, primaryColor: glowHex, accentColor: pal.quartz
            });
        }, {
            width: 512, height: 512, roughness: 0.34, metalness: 0.12, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('trail_rune_decal', runeSlab, runeDecalMat, [0.21 * S, 0.21 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hexPts = [];
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            hexPts.push([Math.cos(ang) * 0.048 * S, Math.sin(ang) * 0.048 * S]);
        }
        const shardSpecs = [
            [1, 0.16 * L.spread, 0.36 * S, 0.22 * L.spread, 0.24 * S, 0.18, 0.4, -0.24, 1.0],
            [2, 0.24 * L.spread, 0.31 * S, 0.28 * L.spread, 0.17 * S, 0.32, -0.6, -0.38, 0.78],
            [3, 0.10 * L.spread, 0.32 * S, 0.29 * L.spread, 0.15 * S, 0.28, 1.1, 0.26, 0.72]
        ];
        for (const [si, sx, sy, sz, len, rx, ry, rz, sc] of shardSpecs) {
            const sGeo = makeBeveledExtrude(hexPts, len, 0.014 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 });
            const shard = makeMesh(`crystal_shard_${si}`, sGeo, matCrystal);
            shard.position.set(sx, sy, sz);
            shard.rotation.set(rx, ry, rz);
            shard.scale.set(sc, 1.0, sc);
            animGroup.add(shard);
        }
    }

    addSocket('top_stack', animGroup, [L.heroX + 0.10 * S, L.topSocketY, L.heroZ - 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.moundRz + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([soilMound, heroBoulder, anchorBoulder, buttressBoulder, leftBoulder, frontBoulder], {
        name: 'col_boulder_pile_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    if (upperSpireMesh) {
        addAutoCollider(upperSpireMesh, {
            name: 'col_boulder_pile_spire', type: 'box', parentNode: animGroup, layer: 'terrain'
        });
    }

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