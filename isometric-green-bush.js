// Asset: isometric_green_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi isometric diorama green bush with layered cloud-puff foliage,
// flared woody stems, sculpted grass tufts, mossy garden stones, toadstools, and glowing dew-berries.

export const meta = {
    id: 'isometric_green_bush',
    name: 'Isometric Green Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_scatter', 'isometric_diorama', 'night_glow_berries', 'equippable_sockets'],
    sceneTags: ['bush', 'shrub', 'foliage', 'isometric', 'green', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_lush', options: ['spring_lush', 'summer_deep', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBerriesAndStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lush Spring Bush',
            values: { season: 'spring_lush', accentColor: '', foliageSpread: 1.0, canopyTiers: 3, hasBerriesAndStones: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Shrub',
            values: { season: 'spring_lush', accentColor: '', foliageSpread: 0.80, canopyTiers: 2, hasBerriesAndStones: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Overgrown Thicket',
            values: { season: 'summer_deep', accentColor: '', foliageSpread: 1.25, canopyTiers: 4, hasBerriesAndStones: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Glow-Berry Night Bush',
            values: { season: 'summer_deep', accentColor: '#7CFF6B', foliageSpread: 1.05, canopyTiers: 3, hasBerriesAndStones: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Autumn Hedgerow',
            values: { season: 'autumn_gold', accentColor: '#FF9E2C', foliageSpread: 1.20, canopyTiers: 4, hasBerriesAndStones: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['isometric_oak_tree', 'mossy_garden_boulder', 'stylized_flower_patch', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_lush', 'summer_deep', 'autumn_gold'], 'spring_lush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasBerriesAndStones = options.hasBerriesAndStones !== undefined ? Boolean(options.hasBerriesAndStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasBerriesAndStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_lush: {
            leafDark: '#2E7D3E',
            leafMid: '#4CAF48',
            leafLight: '#7AD151',
            grass: '#5EBA4D',
            bark: '#7A5233',
            soil: '#6E5039',
            stone: '#87909B',
            mushroomCap: '#E04B4B',
            mushroomStem: '#F5EAD6',
            berry: '#FF4E6A',
            nightGlow: '#7CFF6B'
        },
        summer_deep: {
            leafDark: '#1F5E36',
            leafMid: '#368C48',
            leafLight: '#5DB556',
            grass: '#459B49',
            bark: '#664328',
            soil: '#5E4431',
            stone: '#7B8490',
            mushroomCap: '#D95D39',
            mushroomStem: '#F0E4CE',
            berry: '#FF5C77',
            nightGlow: '#52FF9A'
        },
        autumn_gold: {
            leafDark: '#7C4B27',
            leafMid: '#C77A2E',
            leafLight: '#E8B243',
            grass: '#9CA642',
            bark: '#5E3D26',
            soil: '#634733',
            stone: '#888682',
            mushroomCap: '#B83B3B',
            mushroomStem: '#EFE2C8',
            berry: '#FF8C32',
            nightGlow: '#FFB84D'
        }
    };

    const pal = PALETTES[season] || PALETTES.spring_lush;
    const berryHex = resolveHex(accentColor, pal.berry);
    const nightHex = resolveHex(accentColor, pal.nightGlow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        tiers: canopyTiers,
        rMound: 0.56 * S * foliageSpread,
        moundH: 0.14 * S,
        rTurf: 0.48 * S * foliageSpread,
        turfH: 0.11 * S,
        rTrunk: 0.12 * S,
        trunkH: 0.34 * S,
        tier1Y: 0.32 * S,
        tier1RingR: 0.27 * S * foliageSpread,
        rPuff1: 0.27 * S * (0.88 + 0.12 * foliageSpread),
        tier2Y: 0.52 * S,
        tier2RingR: 0.19 * S * foliageSpread,
        rPuff2: 0.24 * S * (0.90 + 0.10 * foliageSpread),
        tier3Y: 0.69 * S,
        tier3RingR: 0.11 * S * foliageSpread,
        rPuff3: 0.20 * S * (0.92 + 0.08 * foliageSpread),
        tier4Y: 0.84 * S,
        rPuff4: 0.16 * S,
        rBerry: 0.036 * S
    });

    const weather = roleProfile.weatheringPreset || 'subtle';

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: weather, aoMode: 'warm', aoBottom: 0.64, aoTop: 1.0
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: weather, aoMode: 'warm', aoBottom: 0.66, aoTop: 1.0
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: weather, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matLeafDark = makeMat('mat_bush_leaf_dark', 'primary_surface', {
        color: pal.leafDark, roughness: 0.54, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matLeafMid = makeMat('mat_bush_leaf_mid', 'primary_surface', {
        color: pal.leafMid, roughness: 0.46, metalness: 0.03, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matLeafLight = makeMat('mat_bush_leaf_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.42, metalness: 0.04, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.05
    });
    const matGrass = makeMat('mat_bush_grass', 'secondary_trim', {
        color: pal.grass, roughness: 0.58, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04
    });
    const matMushCap = makeMat('mat_bush_mushroom_cap', 'cloth_accent', {
        color: pal.mushroomCap, roughness: 0.30, metalness: 0.05, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.02
    });
    const matMushStem = makeMat('mat_bush_mushroom_stem', 'organic_skin', {
        color: pal.mushroomStem, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.0
    });
    const matBerry = makeMat('mat_bush_berry', 'emissive_core', {
        color: berryHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: nightMode ? nightHex : berryHex,
        emissiveIntensity: nightMode ? 1.55 : 0.10,
        dayEmissive: berryHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: nightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_lush;
        const bHex = rHex(applied.accentColor, p.berry);
        const nHex = rHex(applied.accentColor, p.nightGlow);
        if (matByName.mat_bush_leaf_dark) matByName.mat_bush_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_bush_leaf_mid) matByName.mat_bush_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_bush_leaf_light) matByName.mat_bush_leaf_light.color.set(p.leafLight);
        if (matByName.mat_bush_grass) matByName.mat_bush_grass.color.set(p.grass);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_mushroom_cap) matByName.mat_bush_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_bush_berry) {
            matByName.mat_bush_berry.color.set(bHex);
            setDayEmissive(matByName.mat_bush_berry, bHex, 0.10);
            setNightEmissive(matByName.mat_bush_berry, nHex, 1.55);
        }
    });

    const baseGroup = makeGroup('bush_base_group');
    const canopyGroup = makeGroup('bush_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    // 1. Grounded miniature isometric soil mound + stepped mossy turf skirt (zero coplanar overlap)
    const soilGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.06, freq: 2.2,
        scaleX: 1.06, scaleY: L.moundH / L.rMound, scaleZ: 0.98, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.52, 0);
    baseGroup.add(soilMound);

    const turfGeo = makeSmoothBlob(L.rTurf, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.6,
        scaleX: 1.04, scaleY: L.turfH / L.rTurf, scaleZ: 1.02, seed: 23
    });
    const turfSkirt = markNamedPart(makeMesh('bush_turf_skirt', turfGeo, matGrass));
    turfSkirt.position.set(0, L.moundH * 0.88, 0);
    baseGroup.add(turfSkirt);

    // 2. Chunky flared vinyl woody core & diverging inner stems
    const trunkProfile = [
        [0, 0],
        [L.rTrunk * 1.65, 0],
        [L.rTrunk * 1.48, L.trunkH * 0.18],
        [L.rTrunk * 1.05, L.trunkH * 0.48],
        [L.rTrunk * 0.82, L.trunkH * 0.82],
        [L.rTrunk * 0.55, L.trunkH],
        [0, L.trunkH]
    ];
    const trunkCore = markNamedPart(makeMesh('bush_root_core', makeLatheProfile(trunkProfile, lodSeg(12, 8)), matBark));
    trunkCore.position.set(0, L.moundH * 0.45, 0);
    baseGroup.add(trunkCore);

    const branchDefs = [
        { name: 'bush_branch_fl', ang: 0.65, leanR: 0.22 * S * L.spread, topY: L.tier1Y + 0.14 * S },
        { name: 'bush_branch_fr', ang: -1.15, leanR: 0.21 * S * L.spread, topY: L.tier1Y + 0.12 * S },
        { name: 'bush_branch_bk', ang: 2.65, leanR: 0.23 * S * L.spread, topY: L.tier1Y + 0.16 * S }
    ];
    for (const b of branchDefs) {
        const cx = Math.cos(b.ang);
        const cz = Math.sin(b.ang);
        const pts = [
            [cx * L.rTrunk * 0.35, L.moundH * 0.72, cz * L.rTrunk * 0.35],
            [cx * b.leanR * 0.55, L.moundH + (b.topY - L.moundH) * 0.48, cz * b.leanR * 0.55],
            [cx * b.leanR, b.topY, cz * b.leanR]
        ];
        const bMesh = makeMesh(b.name, makeTaperedTube(pts, [0.058 * S, 0.044 * S, 0.026 * S], lodSeg(8, 5), lodSeg(8, 6)), matBark);
        baseGroup.add(bMesh);
    }

    // 3. Layered Cloud-Puff Vinyl Canopy (Tier 1..4)
    const berryAnchors = [];

    // Tier 1: Base ring of 5 plump foliage puffs (deep rich green)
    const t1Count = 5;
    for (let i = 0; i < t1Count; i++) {
        const ang = (i / t1Count) * Math.PI * 2 + 0.28;
        const rOff = L.tier1RingR * (0.94 + (i % 2) * 0.12);
        const px = Math.cos(ang) * rOff;
        const pz = Math.sin(ang) * rOff;
        const py = L.tier1Y + ((i % 2) ? 0.028 * S : -0.014 * S);
        const rCur = L.rPuff1 * (0.94 + ((i + 1) % 3) * 0.06);
        const puffGeo = makeSmoothBlob(rCur, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 2.3,
            scaleX: 1.14, scaleY: 0.86, scaleZ: 1.08, seed: 40 + i * 7
        });
        const puff = markNamedPart(makeMesh(`bush_puff_t1_${i + 1}`, puffGeo, i % 2 === 0 ? matLeafDark : matLeafMid));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.10);
        canopyGroup.add(puff);
        berryAnchors.push({ x: px + Math.cos(ang) * rCur * 0.82, y: py + rCur * 0.22, z: pz + Math.sin(ang) * rCur * 0.82 });
    }

    // Tier 2: Mid ring of 4 lush puffs (vibrant mid green)
    const t2Count = 4;
    for (let i = 0; i < t2Count; i++) {
        const ang = (i / t2Count) * Math.PI * 2 + 0.78;
        const rOff = L.tier2RingR * (0.92 + (i % 2) * 0.14);
        const px = Math.cos(ang) * rOff;
        const pz = Math.sin(ang) * rOff;
        const py = L.tier2Y + ((i % 2) ? 0.025 * S : -0.015 * S);
        const rCur = L.rPuff2 * (0.95 + (i % 2) * 0.08);
        const puffGeo = makeSmoothBlob(rCur, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.10, freq: 2.4,
            scaleX: 1.10, scaleY: 0.88, scaleZ: 1.06, seed: 90 + i * 11
        });
        const puff = markNamedPart(makeMesh(`bush_puff_t2_${i + 1}`, puffGeo, i === 0 ? matLeafLight : matLeafMid));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.09, ang * 0.7, (rand() - 0.5) * 0.09);
        canopyGroup.add(puff);
        berryAnchors.push({ x: px + Math.cos(ang) * rCur * 0.78, y: py + rCur * 0.30, z: pz + Math.sin(ang) * rCur * 0.78 });
    }

    let crownTopY = L.tier2Y + L.rPuff2 * 0.86;

    // Tier 3: Sunlit upper crown (when canopyTiers >= 3)
    if (L.tiers >= 3) {
        const t3Defs = [
            { x: -0.06 * S * L.spread, y: L.tier3Y + 0.02 * S, z: 0.05 * S * L.spread, r: L.rPuff3 * 1.10, mat: matLeafLight },
            { x: 0.11 * S * L.spread, y: L.tier3Y - 0.03 * S, z: -0.04 * S * L.spread, r: L.rPuff3 * 0.94, mat: matLeafMid },
            { x: -0.04 * S * L.spread, y: L.tier3Y - 0.04 * S, z: -0.11 * S * L.spread, r: L.rPuff3 * 0.88, mat: matLeafLight }
        ];
        for (let i = 0; i < t3Defs.length; i++) {
            const d = t3Defs[i];
            const puffGeo = makeSmoothBlob(d.r, {
                wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.09, freq: 2.5,
                scaleX: 1.08, scaleY: 0.90, scaleZ: 1.05, seed: 150 + i * 13
            });
            const puff = markNamedPart(makeMesh(`bush_puff_t3_${i + 1}`, puffGeo, d.mat));
            puff.position.set(d.x, d.y, d.z);
            puff.rotation.set((rand() - 0.5) * 0.08, i * 1.1, (rand() - 0.5) * 0.08);
            canopyGroup.add(puff);
        }
        crownTopY = L.tier3Y + L.rPuff3 * 1.02;
    }

    // Tier 4: Overgrown top-tier crest (when canopyTiers >= 4)
    if (L.tiers >= 4) {
        const t4Defs = [
            { x: 0.04 * S * L.spread, y: L.tier4Y, z: 0.02 * S * L.spread, r: L.rPuff4 * 1.05, mat: matLeafLight },
            { x: -0.10 * S * L.spread, y: L.tier4Y - 0.05 * S, z: -0.06 * S * L.spread, r: L.rPuff4 * 0.86, mat: matLeafMid }
        ];
        for (let i = 0; i < t4Defs.length; i++) {
            const d = t4Defs[i];
            const puffGeo = makeSmoothBlob(d.r, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.09, freq: 2.6,
                scaleX: 1.05, scaleY: 0.92, scaleZ: 1.04, seed: 210 + i * 17
            });
            const puff = markNamedPart(makeMesh(`bush_puff_t4_${i + 1}`, puffGeo, d.mat));
            puff.position.set(d.x, d.y, d.z);
            canopyGroup.add(puff);
        }
        crownTopY = L.tier4Y + L.rPuff4 * 0.98;
    }

    // 4. Sculpted Vinyl Grass Tufts around the mound perimeter
    const grassSpots = [
        { ang: 0.35, r: L.rMound * 0.80, h: 0.19 * S },
        { ang: 1.95, r: L.rMound * 0.78, h: 0.17 * S },
        { ang: -1.45, r: L.rMound * 0.82, h: 0.18 * S },
        { ang: -2.65, r: L.rMound * 0.76, h: 0.16 * S }
    ];
    for (let g = 0; g < grassSpots.length; g++) {
        const gs = grassSpots[g];
        const bx = Math.cos(gs.ang) * gs.r;
        const bz = Math.sin(gs.ang) * gs.r;
        const dx = Math.cos(gs.ang);
        const dz = Math.sin(gs.ang);
        const bladePts = [
            [bx, L.moundH * 0.42, bz],
            [bx + dx * 0.03 * S, L.moundH * 0.42 + gs.h * 0.58, bz + dz * 0.03 * S],
            [bx + dx * 0.08 * S, L.moundH * 0.42 + gs.h, bz + dz * 0.08 * S]
        ];
        const blade = makeMesh(
            `bush_grass_tuft_${g + 1}`,
            makeTaperedTube(bladePts, [0.028 * S, 0.022 * S, 0.005 * S], lodSeg(6, 4), lodSeg(6, 5), { profile: 'ribbon', aspect: 0.42 }),
            matGrass
        );
        baseGroup.add(blade);
    }

    // 5. Hero Asymmetric Crown Leaf Sprouts (2 plump vinyl shoots)
    const sproutDefs = [
        { x: -0.05 * S * L.spread, y: crownTopY - 0.05 * S, z: 0.04 * S * L.spread, yaw: 0.45, tilt: 0.32, sc: 1.0 },
        { x: 0.12 * S * L.spread, y: crownTopY - 0.12 * S, z: -0.08 * S * L.spread, yaw: -2.15, tilt: 0.42, sc: 0.85 }
    ];
    for (let s = 0; s < sproutDefs.length; s++) {
        const sd = sproutDefs[s];
        const leafGeo = makeSmoothBlob(0.068 * S * sd.sc, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.0,
            scaleX: 0.65, scaleY: 0.24, scaleZ: 1.55, seed: 260 + s * 9
        });
        const leaf = makeMesh(`bush_crown_sprout_${s + 1}`, leafGeo, matLeafLight);
        leaf.position.set(sd.x, sd.y + 0.04 * S, sd.z);
        leaf.rotation.set(-sd.tilt, sd.yaw, 0.12 * (s === 0 ? 1 : -1));
        canopyGroup.add(leaf);
    }

    // 6. Optional Structure: Glossy Berries, Mossy Garden Stones & Asymmetric Toadstool Pair
    if (hasBerriesAndStones) {
        // 3 grounded chiseled-rounded garden stones embedded into the mound perimeter
        const stoneDefs = [
            { name: 'bush_garden_stone_fl', x: 0.34 * S * L.spread, z: 0.34 * S * L.spread, r: 0.115 * S, sx: 1.25, sy: 0.68, sz: 0.96, ry: 0.45, seed: 301 },
            { name: 'bush_garden_stone_fr', x: -0.36 * S * L.spread, z: 0.26 * S * L.spread, r: 0.085 * S, sx: 1.12, sy: 0.64, sz: 1.05, ry: -0.70, seed: 317 },
            { name: 'bush_garden_stone_bk', x: -0.26 * S * L.spread, z: -0.36 * S * L.spread, r: 0.105 * S, sx: 1.20, sy: 0.72, sz: 0.92, ry: 1.25, seed: 331 }
        ];
        for (const st of stoneDefs) {
            const rawStone = makeSmoothBlob(st.r, {
                wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 2.4,
                scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
            });
            const facetedStone = bakeConvexEdgeHighlight(makeFaceted(rawStone), 0.10, 0.28);
            const stoneMesh = markNamedPart(makeMesh(st.name, facetedStone, matStone));
            stoneMesh.position.set(st.x, st.r * st.sy * 0.72 + 0.012 * S, st.z);
            stoneMesh.rotation.y = st.ry;
            baseGroup.add(stoneMesh);
        }

        // Asymmetric pair of cute vinyl toadstools tucked beside the front-left stone
        const mushDefs = [
            { tag: '1', x: 0.21 * S * L.spread, z: 0.41 * S * L.spread, h: 0.115 * S, rCap: 0.064 * S, tiltZ: -0.14, tiltX: 0.10 },
            { tag: '2', x: 0.12 * S * L.spread, z: 0.45 * S * L.spread, h: 0.078 * S, rCap: 0.044 * S, tiltZ: 0.18, tiltX: 0.14 }
        ];
        for (const m of mushDefs) {
            const stemPts = [
                [0, 0], [m.rCap * 0.34, 0], [m.rCap * 0.26, m.h * 0.55], [m.rCap * 0.22, m.h], [0, m.h]
            ];
            const stem = makeMesh(`bush_mushroom_stem_${m.tag}`, makeLatheProfile(stemPts, lodSeg(10, 6)), matMushStem);
            stem.position.set(m.x, L.moundH * 0.36, m.z);
            stem.rotation.set(m.tiltX, 0, m.tiltZ);
            baseGroup.add(stem);

            const capGeo = makeSmoothBlob(m.rCap, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.04, freq: 2.0,
                scaleX: 1.04, scaleY: 0.62, scaleZ: 1.04, seed: 360 + Number(m.tag) * 7
            });
            const cap = markNamedPart(makeMesh(`bush_mushroom_cap_${m.tag}`, capGeo, matMushCap));
            cap.position.set(
                m.x - Math.sin(m.tiltZ) * m.h * 0.92,
                L.moundH * 0.36 + Math.cos(m.tiltZ) * m.h * 0.92,
                m.z + Math.sin(m.tiltX) * m.h * 0.92
            );
            cap.rotation.set(m.tiltX, 0, m.tiltZ);
            baseGroup.add(cap);
        }

        // 7 glossy dew-berries embedded cleanly into the outer foliage puffs
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.03, freq: 2.0, seed: 401 });
        const maxBerries = Math.min(7, berryAnchors.length);
        for (let b = 0; b < maxBerries; b++) {
            const a = berryAnchors[b];
            const berry = makeMesh(`bush_berry_${b + 1}`, berryGeo, matBerry);
            berry.position.set(a.x, a.y, a.z);
            canopyGroup.add(berry);
        }
        berryGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.rMound + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, crownTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_bush_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_bush_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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