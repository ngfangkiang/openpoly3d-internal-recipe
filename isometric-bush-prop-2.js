// Asset: isometric_bush_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi layered cloud-puff isometric bush on rounded earth mound with flared roots,
// peeking twigs, sculpted grass tufts, mossy pebbles, glossy berry clusters, and asymmetric toadstools.

export const meta = {
    id: 'isometric_bush_prop',
    name: 'Isometric Berry Bush Prop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'berry_forage', 'night_firefly_glow'],
    sceneTags: ['bush', 'shrub', 'isometric', 'foliage', 'nature', 'prop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_emerald', options: ['spring_emerald', 'autumn_amber', 'winter_frost', 'cherry_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBerriesAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Spring Bush', values: { season: 'spring_emerald', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trimmed Sprout Shrub', values: { season: 'spring_emerald', accentColor: '', foliageSpread: 0.75, canopyTiers: 1, hasBerriesAndRocks: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Autumn Thicket', values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasBerriesAndRocks: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Dewdrop Night Bush', values: { season: 'winter_frost', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blossom Hedge Mound', values: { season: 'cherry_blossom', accentColor: '#FF6B9D', foliageSpread: 1.15, canopyTiers: 3, hasBerriesAndRocks: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['isometric_oak_tree', 'isometric_mossy_boulder', 'isometric_wooden_fence', 'isometric_wildflower_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_emerald', 'autumn_amber', 'winter_frost', 'cherry_blossom'], 'spring_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasBerriesAndRocks = options.hasBerriesAndRocks !== undefined ? Boolean(options.hasBerriesAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasBerriesAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_emerald: {
            foliageBase: '#2E6F40', foliageTop: '#56A846', leafAccent: '#7BC950',
            soil: '#6E4726', bark: '#5A3A22', rock: '#7A828E',
            berry: '#D93B4B', cap: '#C93B4B', glow: '#FFBE42'
        },
        autumn_amber: {
            foliageBase: '#9E4724', foliageTop: '#D97B29', leafAccent: '#F0B243',
            soil: '#5E3D24', bark: '#4E311C', rock: '#787570',
            berry: '#B8293D', cap: '#C44D28', glow: '#FF9E2C'
        },
        winter_frost: {
            foliageBase: '#38636E', foliageTop: '#6B9EA8', leafAccent: '#D8ECF2',
            soil: '#5E6873', bark: '#4B3C33', rock: '#85929E',
            berry: '#46A6E8', cap: '#5279B8', glow: '#00E5FF'
        },
        cherry_blossom: {
            foliageBase: '#B55B7E', foliageTop: '#F09BB8', leafAccent: '#FFD6E5',
            soil: '#6E4C3B', bark: '#563729', rock: '#837E88',
            berry: '#FF4F81', cap: '#E86A8D', glow: '#FF8AD4'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_emerald;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        tiers: canopyTiers,
        rMound: 0.48 * S * (0.85 + 0.15 * foliageSpread),
        moundH: 0.14 * S,
        rCorePuff: 0.30 * S * foliageSpread,
        rTier1Puff: 0.24 * S * foliageSpread,
        rTier2Puff: 0.20 * S * foliageSpread,
        rTier3Puff: 0.16 * S * foliageSpread,
        rBerry: 0.036 * S,
        rDew: 0.022 * S,
        canopyBaseY: 0.26 * S,
        canopyTopY: (0.48 + canopyTiers * 0.17) * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoMode: 'warm', aoBottom: 0.56, aoTop: 1.0
    });
    const matRock = makeMat('mat_bush_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoBottom: 0.60, aoTop: 1.02
    });
    const matFoliageBase = makeMat('mat_bush_foliage_base', 'primary_surface', {
        color: pal.foliageBase, roughness: 0.56, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.60, aoTop: 1.04
    });
    const matFoliageTop = makeMat('mat_bush_foliage_top', 'primary_surface', {
        color: pal.foliageTop, roughness: 0.46, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matLeafAccent = makeMat('mat_bush_leaf_accent', 'secondary_trim', {
        color: pal.leafAccent, roughness: 0.42, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.08
    });
    const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
        color: berryHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matMushroomCap = makeMat('mat_bush_mushroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matMushroomStem = makeMat('mat_bush_mushroom_stem', 'organic_skin', {
        color: '#FFF4E0', roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matDewGlow = makeMat('mat_bush_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_emerald;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_rock) matByName.mat_bush_rock.color.set(p.rock);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_foliage_base) matByName.mat_bush_foliage_base.color.set(p.foliageBase);
        if (matByName.mat_bush_foliage_top) matByName.mat_bush_foliage_top.color.set(p.foliageTop);
        if (matByName.mat_bush_leaf_accent) matByName.mat_bush_leaf_accent.color.set(p.leafAccent);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_mushroom_cap) matByName.mat_bush_mushroom_cap.color.set(p.cap);
        if (matByName.mat_bush_dew_glow) {
            matByName.mat_bush_dew_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bush_dew_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_bush_dew_glow, gHex, 1.55);
        }
    });

    // 1. Grounded earth mound & mossy turf collar (flat bottom seated at y = 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.34],
        [L.rMound * 0.84, L.moundH * 0.80],
        [L.rMound * 0.45, L.moundH],
        [0, L.moundH * 1.04]
    ];
    const moundMesh = markNamedPart(makeMesh('bush_soil_mound', makeLatheProfile(moundProfile, lodSeg(16, 10), [1.04, 1.0, 0.96]), matSoil));
    animGroup.add(moundMesh);

    const mossCollar = markNamedPart(makeMesh('bush_moss_collar', makeSmoothBlob(L.rMound * 0.72, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.24, scaleZ: 1.02, seed: seed + 3
    }), matFoliageBase));
    mossCollar.position.set(0, L.moundH * 0.86, 0);
    animGroup.add(mossCollar);

    // 2. Gnarled woody root core & 4 flared radial root-legs embedded into soil mound
    const rootCoreGeo = makeTaperedTube(
        [[0, 0.04 * S, 0], [0.02 * S, 0.18 * S, -0.01 * S], [0, 0.34 * S, 0.01 * S]],
        [0.12 * S, 0.095 * S, 0.075 * S],
        lodSeg(8, 5), lodSeg(8, 6)
    );
    const rootCore = markNamedPart(makeMesh('bush_root_core', rootCoreGeo, matBark));
    animGroup.add(rootCore);

    const rootAngles = [0.35, 1.85, 3.45, 5.05];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.14;
        const rReach = L.rMound * (0.64 + (i % 2) * 0.08);
        const pts = [
            [Math.cos(ang) * 0.04 * S, 0.22 * S, Math.sin(ang) * 0.04 * S],
            [Math.cos(ang) * rReach * 0.55, 0.13 * S, Math.sin(ang) * rReach * 0.55],
            [Math.cos(ang) * rReach, 0.04 * S, Math.sin(ang) * rReach]
        ];
        const rGeo = makeTaperedTube(pts, [0.055 * S, 0.038 * S, 0.018 * S], lodSeg(7, 5), lodSeg(7, 5));
        const rMesh = makeMesh(`bush_root_${i}`, rGeo, matBark);
        animGroup.add(rMesh);
    }

    // 3. Layered vinyl-chibi cloud-puff canopy (Tier 1 -> Tier 2 -> Tier 3)
    const puffRecords = [];
    const corePuff = markNamedPart(makeMesh('bush_puff_core', makeSmoothBlob(L.rCorePuff, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.10, freq: 2.1, scaleX: 1.12, scaleY: 0.88, scaleZ: 1.06, seed: seed + 11
    }), matFoliageBase));
    corePuff.position.set(0, L.canopyBaseY + 0.08 * S, 0);
    animGroup.add(corePuff);
    puffRecords.push({ x: 0, y: corePuff.position.y, z: 0, r: L.rCorePuff });

    const tier1Count = 5;
    for (let i = 0; i < tier1Count; i++) {
        const ang = (i / tier1Count) * Math.PI * 2 + 0.28;
        const rOrbit = 0.24 * S * L.spread * (i % 2 === 0 ? 1.06 : 0.94);
        const px = Math.cos(ang) * rOrbit;
        const pz = Math.sin(ang) * rOrbit;
        const py = L.canopyBaseY + (i % 2 === 0 ? 0.03 : 0.07) * S;
        const rPuff = L.rTier1Puff * (i === 0 ? 1.08 : 0.96 + (i % 3) * 0.05);
        const pGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 7), amp: 0.11, freq: 2.3,
            scaleX: 1.12, scaleY: 0.84, scaleZ: 1.08, seed: seed + 21 + i * 7
        });
        const pMesh = markNamedPart(makeMesh(`bush_puff_t1_${i}`, pGeo, i % 2 === 0 ? matFoliageBase : matFoliageTop));
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(pMesh);
        puffRecords.push({ x: px, y: py, z: pz, r: rPuff });
    }

    if (canopyTiers >= 2) {
        const tier2Count = 4;
        for (let i = 0; i < tier2Count; i++) {
            const ang = (i / tier2Count) * Math.PI * 2 + 0.72;
            const rOrbit = 0.16 * S * L.spread;
            const px = Math.cos(ang) * rOrbit;
            const pz = Math.sin(ang) * rOrbit;
            const py = L.canopyBaseY + 0.24 * S + (i % 2) * 0.04 * S;
            const rPuff = L.rTier2Puff * (0.95 + (i % 2) * 0.12);
            const pGeo = makeSmoothBlob(rPuff, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 7), amp: 0.10, freq: 2.4,
                scaleX: 1.08, scaleY: 0.86, scaleZ: 1.05, seed: seed + 61 + i * 9
            });
            const pMesh = markNamedPart(makeMesh(`bush_puff_t2_${i}`, pGeo, matFoliageTop));
            pMesh.position.set(px, py, pz);
            pMesh.rotation.set((rand() - 0.5) * 0.16, ang, (rand() - 0.5) * 0.16);
            animGroup.add(pMesh);
            puffRecords.push({ x: px, y: py, z: pz, r: rPuff });
        }
    }

    if (canopyTiers >= 3) {
        const crestSpecs = [
            { x: -0.05 * S * L.spread, y: L.canopyBaseY + 0.42 * S, z: 0.03 * S * L.spread, r: L.rTier3Puff * 1.12, mat: matFoliageTop },
            { x: 0.10 * S * L.spread, y: L.canopyBaseY + 0.38 * S, z: -0.06 * S * L.spread, r: L.rTier3Puff * 0.92, mat: matLeafAccent }
        ];
        for (let i = 0; i < crestSpecs.length; i++) {
            const c = crestSpecs[i];
            const cGeo = makeSmoothBlob(c.r, {
                wSeg: lodSeg(11, 8), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.5,
                scaleX: 1.06, scaleY: 0.88, scaleZ: 1.04, seed: seed + 101 + i * 13
            });
            const cMesh = markNamedPart(makeMesh(`bush_puff_t3_${i}`, cGeo, c.mat));
            cMesh.position.set(c.x, c.y, c.z);
            animGroup.add(cMesh);
            puffRecords.push({ x: c.x, y: c.y, z: c.z, r: c.r });
        }
    }

    // 4. Secondary woody peeking twigs + sculpted teardrop sprout leaves (all 4 views detailed)
    const leafPts = [
        [0, 0],
        [0.034 * S, 0.032 * S],
        [0.026 * S, 0.078 * S],
        [0, 0.108 * S],
        [-0.026 * S, 0.078 * S],
        [-0.034 * S, 0.032 * S]
    ];
    const sproutLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }));
    const twigAngles = [0.85, 2.85, 4.75];
    for (let i = 0; i < twigAngles.length; i++) {
        const ang = twigAngles[i];
        const yBase = L.canopyBaseY + (0.06 + (i % 2) * 0.12) * S;
        const rInner = 0.16 * S * L.spread;
        const rOuter = (0.38 + (i === 1 ? 0.06 : 0.02)) * S * L.spread;
        const tipX = Math.cos(ang) * rOuter;
        const tipY = yBase + 0.12 * S;
        const tipZ = Math.sin(ang) * rOuter;
        const twigGeo = makeTaperedTube(
            [
                [Math.cos(ang) * rInner, yBase, Math.sin(ang) * rInner],
                [Math.cos(ang) * (rInner + rOuter) * 0.52, yBase + 0.07 * S, Math.sin(ang) * (rInner + rOuter) * 0.52],
                [tipX, tipY, tipZ]
            ],
            [0.022 * S, 0.015 * S, 0.008 * S],
            lodSeg(6, 4), lodSeg(6, 5)
        );
        const twigMesh = makeMesh(`bush_twig_${i}`, twigGeo, matBark);
        animGroup.add(twigMesh);

        for (let j = 0; j < 2; j++) {
            const sgn = j === 0 ? 1 : -1;
            const leaf = makeMesh(`bush_sprout_${i * 2 + j}`, sproutLeafGeo, matLeafAccent);
            leaf.position.set(tipX - Math.cos(ang) * 0.015 * S, tipY - 0.008 * S, tipZ - Math.sin(ang) * 0.015 * S);
            leaf.rotation.set(0.45, -ang + Math.PI * 0.5 + sgn * 0.55, sgn * 0.32);
            animGroup.add(leaf);
        }
    }
    sproutLeafGeo.dispose();

    // 5. Grounded perimeter grass blades embedded into earth mound
    const bladePts = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.014 * S, 0.095 * S],
        [0.004 * S, 0.17 * S],
        [-0.006 * S, 0.16 * S],
        [-0.015 * S, 0.085 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S });
    const grassAngles = [0.15, 1.32, 2.58, 3.92, 5.45];
    for (let i = 0; i < grassAngles.length; i++) {
        const ang = grassAngles[i];
        const rPos = L.rMound * (0.72 + (i % 2) * 0.08);
        const blade = makeMesh(`bush_grass_${i}`, bladeGeo, i % 2 === 0 ? matLeafAccent : matFoliageTop);
        blade.position.set(Math.cos(ang) * rPos, L.moundH * 0.45, Math.sin(ang) * rPos);
        blade.rotation.set(0.26, -ang + Math.PI * 0.5, (i % 2 === 0 ? 1 : -1) * 0.14);
        animGroup.add(blade);
    }
    bladeGeo.dispose();

    // 6. Optional tertiary focal details: glossy berry clusters, mossy stones, asymmetric toadstools & dewdrop glow buds
    if (hasBerriesAndRocks) {
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, freq: 2.0, seed: seed + 141 });
        const berryAnchors = [
            { idx: 1, az: 0.4, el: 0.35 }, { idx: 1, az: 0.9, el: 0.12 },
            { idx: 2, az: 1.5, el: 0.32 }, { idx: 2, az: 2.0, el: 0.15 },
            { idx: 3, az: 2.7, el: 0.28 }, { idx: 3, az: 3.2, el: 0.10 },
            { idx: 4, az: 3.9, el: 0.36 }, { idx: 4, az: 4.5, el: 0.18 },
            { idx: 5, az: 5.3, el: 0.30 }, { idx: 5, az: 5.9, el: 0.14 },
            { idx: puffRecords.length - 1, az: 0.8, el: 0.55 },
            { idx: puffRecords.length - 1, az: 3.6, el: 0.52 }
        ];
        for (let i = 0; i < berryAnchors.length; i++) {
            const ba = berryAnchors[i];
            const host = puffRecords[Math.min(ba.idx, puffRecords.length - 1)];
            const rSurface = host.r * 0.94;
            const bx = host.x + Math.cos(ba.az) * Math.cos(ba.el) * rSurface;
            const by = host.y + Math.sin(ba.el) * rSurface * 0.86;
            const bz = host.z + Math.sin(ba.az) * Math.cos(ba.el) * rSurface;
            const bMesh = makeMesh(`bush_berry_${i}`, berryGeo, matBerry);
            bMesh.position.set(bx, by, bz);
            animGroup.add(bMesh);
        }
        berryGeo.dispose();

        // Chiseled mossy garden stones seated cleanly at y >= 0 around perimeter (non-overlapping)
        const rockSpecs = [
            { x: -L.rMound * 0.78, z: L.rMound * 0.42, r: 0.105 * S, sy: 0.68 },
            { x: -L.rMound * 0.56, z: L.rMound * 0.64, r: 0.068 * S, sy: 0.72 },
            { x: L.rMound * 0.62, z: -L.rMound * 0.58, r: 0.092 * S, sy: 0.65 }
        ];
        for (let i = 0; i < rockSpecs.length; i++) {
            const rk = rockSpecs[i];
            const rawRock = makeSmoothBlob(rk.r, {
                wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, freq: 2.2,
                scaleX: 1.18, scaleY: rk.sy, scaleZ: 0.96, seed: seed + 181 + i * 17
            });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock, true), 0.10);
            const rockMesh = markNamedPart(makeMesh(`bush_stone_${i}`, rockGeo, matRock));
            rockMesh.position.set(rk.x, rk.r * rk.sy * 0.78, rk.z);
            rockMesh.rotation.y = i * 1.15;
            animGroup.add(rockMesh);
        }

        // Hero asymmetric twin-toadstool cluster nestled in front-right (+X/+Z) root nook
        const mushroomSpecs = [
            { x: L.rMound * 0.66, z: L.rMound * 0.48, h: 0.13 * S, rCap: 0.072 * S, tiltZ: -0.14 },
            { x: L.rMound * 0.78, z: L.rMound * 0.30, h: 0.085 * S, rCap: 0.048 * S, tiltZ: -0.24 }
        ];
        for (let i = 0; i < mushroomSpecs.length; i++) {
            const m = mushroomSpecs[i];
            const stemPts = [
                [0, 0],
                [m.rCap * 0.36, 0],
                [m.rCap * 0.26, m.h * 0.55],
                [m.rCap * 0.32, m.h],
                [0, m.h]
            ];
            const capPts = [
                [0, 0],
                [m.rCap * 0.95, 0],
                [m.rCap, m.rCap * 0.24],
                [m.rCap * 0.72, m.rCap * 0.62],
                [m.rCap * 0.28, m.rCap * 0.82],
                [0, m.rCap * 0.86]
            ];
            const stemMesh = makeMesh(`bush_mushroom_stem_${i}`, makeLatheProfile(stemPts, lodSeg(10, 7)), matMushroomStem);
            stemMesh.position.set(m.x, L.moundH * 0.28, m.z);
            stemMesh.rotation.z = m.tiltZ;
            const capMesh = markNamedPart(makeMesh(`bush_mushroom_cap_${i}`, makeLatheProfile(capPts, lodSeg(12, 8)), matMushroomCap));
            capMesh.position.set(m.x - Math.sin(m.tiltZ) * (m.h * 0.86), L.moundH * 0.28 + Math.cos(m.tiltZ) * (m.h * 0.86), m.z);
            capMesh.rotation.z = m.tiltZ;
            animGroup.add(stemMesh, capMesh);
        }

        // Localized emissive dewdrop / firefly buds (<= 4% surface area)
        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.05, seed: seed + 221 });
        const dewAngles = [0.65, 2.25, 3.85, 5.15];
        for (let i = 0; i < dewAngles.length; i++) {
            const ang = dewAngles[i];
            const host = puffRecords[Math.min(1 + i, puffRecords.length - 1)];
            const dMesh = makeMesh(`bush_dew_glow_${i}`, dewGeo, matDewGlow, false);
            dMesh.position.set(
                host.x + Math.cos(ang) * host.r * 0.86,
                host.y + host.r * 0.48,
                host.z + Math.sin(ang) * host.r * 0.86
            );
            animGroup.add(dMesh);
        }
        dewGeo.dispose();
    }

    // Standard sockets & analytical foliage collider
    addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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