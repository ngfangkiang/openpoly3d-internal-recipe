// Asset: isometric_bush_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi miniature diorama isometric bush prop with layered cloud-puff foliage,
// flared woody stems, mossy pebbles, toadstools, carved garden peg, and glowing night berries.

export const meta = {
    id: 'isometric_bush_prop',
    name: 'Isometric Berry Bush Prop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'foliage_cover', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['bush', 'shrub', 'foliage', 'isometric', 'nature', 'scatter', 'berry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring', options: ['spring', 'autumn', 'winter_frost', 'blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBerriesAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Berry Bush',
            values: { season: 'spring', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trim Low Shrub',
            values: { season: 'spring', accentColor: '', foliageSpread: 0.8, canopyTiers: 1, hasBerriesAndRocks: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Blossom Hedge Dome',
            values: { season: 'blossom', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasBerriesAndRocks: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Autumn Firefly Bush',
            values: { season: 'autumn', accentColor: '#FF9E2C', foliageSpread: 1.05, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frosted Tall Hedge',
            values: { season: 'winter_frost', accentColor: '#7CE8FF', foliageSpread: 1.15, canopyTiers: 3, hasBerriesAndRocks: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'stylized_oak_tree', 'wooden_garden_fence_2m', 'forest_mushroom_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring', 'autumn', 'winter_frost', 'blossom'], 'spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasBerriesAndRocks = options.hasBerriesAndRocks !== undefined ? Boolean(options.hasBerriesAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasBerriesAndRocks, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring: {
            soil: '#6A4E36', stone: '#7C858E', bark: '#6E4726',
            leafDeep: '#2E6F40', leafMain: '#56A846', leafTip: '#84CC52',
            berry: '#E03B52', petal: '#FFF6E5', cap: '#D44A3A', stem: '#F3E7D2',
            grassBase: '#33753B', grassTip: '#7BC452'
        },
        autumn: {
            soil: '#5E422C', stone: '#7B7672', bark: '#5C3A21',
            leafDeep: '#8E3D22', leafMain: '#C96A2B', leafTip: '#E6A23C',
            berry: '#FF9E2C', petal: '#FFE8B8', cap: '#B84B2E', stem: '#EDE0C8',
            grassBase: '#7D5B2B', grassTip: '#C9963A'
        },
        winter_frost: {
            soil: '#5D6673', stone: '#8996A6', bark: '#5A4A3E',
            leafDeep: '#3D6E78', leafMain: '#6DA4B0', leafTip: '#E8F3FA',
            berry: '#5AD2F4', petal: '#EEF5FB', cap: '#4B7FA6', stem: '#E5EDF2',
            grassBase: '#4B7580', grassTip: '#CFE6F2'
        },
        blossom: {
            soil: '#6C503B', stone: '#858994', bark: '#6B4834',
            leafDeep: '#3E7A4B', leafMain: '#67B257', leafTip: '#F7A3BE',
            berry: '#FF5C8A', petal: '#FFF2F7', cap: '#E06C94', stem: '#FAF0E6',
            grassBase: '#42854E', grassTip: '#94D46E'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring;
    const berryHex = resolveHex(accentColor, pal.berry);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        hasBerriesAndRocks: hasBerriesAndRocks ? 1 : 0,
        rSoil: 0.48 * foliageSpread * S,
        soilH: 0.14 * S,
        trunkH: (0.24 + canopyTiers * 0.08) * S,
        rTrunkBase: 0.11 * S,
        rTier1: 0.25 * foliageSpread * S,
        rTier2: 0.23 * foliageSpread * S,
        rTier3: 0.18 * foliageSpread * S,
        tier1Y: 0.24 * S,
        tier2Y: 0.45 * S,
        tier3Y: 0.64 * S,
        rBerry: 0.036 * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.50 });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58 });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matLeafDeep = makeMat('mat_bush_leaf_deep', 'primary_surface', { color: pal.leafDeep, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.55 });
    const matLeafMain = makeMat('mat_bush_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.52, metalness: 0.03, aoMode: 'warm', aoBottom: 0.62 });
    const matLeafTip = makeMat('mat_bush_leaf_tip', 'secondary_trim', { color: pal.leafTip, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.70 });
    const matPetal = makeMat('mat_bush_petal', 'cloth_accent', { color: pal.petal, roughness: 0.46, metalness: 0.02 });
    const matShroomCap = makeMat('mat_bush_shroom_cap', 'organic_skin', { color: pal.cap, roughness: 0.36, metalness: 0.04 });
    const matShroomStem = makeMat('mat_bush_shroom_stem', 'organic_skin', { color: pal.stem, roughness: 0.68, metalness: 0.02 });
    const matBerry = makeMat('mat_bush_berry', 'emissive_core', {
        color: berryHex, roughness: 0.14, metalness: 0.08,
        emissive: berryHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: berryHex, dayEmissiveIntensity: 0.08,
        nightEmissive: berryHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.grassBase, tipColor: pal.grassTip });
    const matGrassTuft = makeMat('mat_bush_grass_tuft', 'secondary_trim', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoMode: 'warm', aoBottom: 0.48
    });

    const pegBadgeMat = makeCanvasDecal('mat_bush_peg_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B2414';
        ctx2d.beginPath();
        ctx2d.roundRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80, w * 0.16);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.stroke();
        ctx2d.fillStyle = '#84CC52';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.quadraticCurveTo(w * 0.76, h * 0.46, w * 0.50, h * 0.76);
        ctx2d.quadraticCurveTo(w * 0.24, h * 0.46, w * 0.50, h * 0.24);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.03;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.32);
        ctx2d.lineTo(w * 0.50, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.54, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring;
        const b = rHex(applied.accentColor, p.berry);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_leaf_deep) matByName.mat_bush_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_bush_leaf_main) matByName.mat_bush_leaf_main.color.set(p.leafMain);
        if (matByName.mat_bush_leaf_tip) matByName.mat_bush_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_bush_petal) matByName.mat_bush_petal.color.set(p.petal);
        if (matByName.mat_bush_shroom_cap) matByName.mat_bush_shroom_cap.color.set(p.cap);
        if (matByName.mat_bush_shroom_stem) matByName.mat_bush_shroom_stem.color.set(p.stem);
        if (matByName.mat_bush_berry) {
            matByName.mat_bush_berry.color.set(b);
            setDayEmissive(matByName.mat_bush_berry, b, 0.08);
            setNightEmissive(matByName.mat_bush_berry, b, 1.35);
        }
    });

    const baseGroup = makeGroup('bush_base_group');
    const canopyGroup = makeGroup('bush_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    const soilGeo = makeSmoothBlob(L.rSoil, { wSeg: 16, hSeg: 12, amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.24, scaleZ: 0.98, seed: 11 });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.soilH * 0.44, 0);
    baseGroup.add(soilMound);

    const trunkProfile = [
        [0, 0],
        [L.rTrunkBase * 1.45, 0],
        [L.rTrunkBase * 1.15, L.trunkH * 0.28],
        [L.rTrunkBase * 0.78, L.trunkH * 0.72],
        [L.rTrunkBase * 0.52, L.trunkH],
        [0, L.trunkH]
    ];
    const trunkMesh = markNamedPart(makeMesh('bush_root_trunk', makeLatheProfile(trunkProfile, 12), matBark));
    trunkMesh.position.set(0, L.soilH * 0.22, 0);
    baseGroup.add(trunkMesh);

    const branchAngles = [0.35, 2.38, 4.42];
    for (let bi = 0; bi < branchAngles.length; bi++) {
        const ang = branchAngles[bi];
        const bx = Math.cos(ang), bz = Math.sin(ang);
        const pts = [
            [bx * 0.04 * S, L.soilH * 0.35, bz * 0.04 * S],
            [bx * 0.16 * foliageSpread * S, L.soilH + 0.08 * S, bz * 0.16 * foliageSpread * S],
            [bx * 0.24 * foliageSpread * S, L.tier1Y + 0.04 * S, bz * 0.24 * foliageSpread * S]
        ];
        const br = makeMesh(`bush_wood_stem_${bi + 1}`, makeTaperedTube(pts, [0.052 * S, 0.036 * S, 0.022 * S], 8, 8), matBark);
        baseGroup.add(br);
    }

    const berryAnchors = [];

    const tier1Specs = [
        { ang: 0.15, dist: 0.24, dy: 0.00, rMul: 1.04, sx: 1.16, sy: 0.84, sz: 1.08, seed: 21 },
        { ang: 1.38, dist: 0.25, dy: 0.02, rMul: 0.98, sx: 1.10, sy: 0.86, sz: 1.12, seed: 22 },
        { ang: 2.62, dist: 0.23, dy: -0.01, rMul: 1.02, sx: 1.15, sy: 0.82, sz: 1.06, seed: 23 },
        { ang: 3.92, dist: 0.25, dy: 0.01, rMul: 0.96, sx: 1.12, sy: 0.85, sz: 1.10, seed: 24 },
        { ang: 5.18, dist: 0.22, dy: 0.02, rMul: 1.00, sx: 1.08, sy: 0.88, sz: 1.14, seed: 25 }
    ];
    for (let i = 0; i < tier1Specs.length; i++) {
        const sp = tier1Specs[i];
        const rPuff = L.rTier1 * sp.rMul;
        const px = Math.cos(sp.ang) * sp.dist * foliageSpread * S;
        const py = L.tier1Y + sp.dy * S;
        const pz = Math.sin(sp.ang) * sp.dist * foliageSpread * S;
        const puffGeo = makeSmoothBlob(rPuff, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.3, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed });
        const puff = markNamedPart(makeMesh(`bush_canopy_t1_${i + 1}`, puffGeo, i % 2 === 0 ? matLeafDeep : matLeafMain));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.10, sp.ang, (rand() - 0.5) * 0.10);
        canopyGroup.add(puff);
        berryAnchors.push([
            px + Math.cos(sp.ang) * rPuff * 0.88,
            py + rPuff * 0.22,
            pz + Math.sin(sp.ang) * rPuff * 0.88
        ]);
    }

    let crownTopY = L.tier1Y + L.rTier1 * 0.88;

    if (canopyTiers >= 2) {
        const tier2Specs = [
            { ang: 0.72, dist: 0.15, dy: 0.01, rMul: 1.02, sx: 1.14, sy: 0.86, sz: 1.08, seed: 31 },
            { ang: 2.25, dist: 0.16, dy: 0.03, rMul: 0.96, sx: 1.10, sy: 0.90, sz: 1.12, seed: 32 },
            { ang: 3.78, dist: 0.15, dy: 0.00, rMul: 0.98, sx: 1.12, sy: 0.85, sz: 1.10, seed: 33 },
            { ang: 5.34, dist: 0.14, dy: 0.02, rMul: 0.94, sx: 1.08, sy: 0.88, sz: 1.06, seed: 34 }
        ];
        for (let i = 0; i < tier2Specs.length; i++) {
            const sp = tier2Specs[i];
            const rPuff = L.rTier2 * sp.rMul;
            const px = Math.cos(sp.ang) * sp.dist * foliageSpread * S;
            const py = L.tier2Y + sp.dy * S;
            const pz = Math.sin(sp.ang) * sp.dist * foliageSpread * S;
            const puffGeo = makeSmoothBlob(rPuff, { wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.4, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed });
            const puff = markNamedPart(makeMesh(`bush_canopy_t2_${i + 1}`, puffGeo, i === 0 ? matLeafTip : matLeafMain));
            puff.position.set(px, py, pz);
            puff.rotation.set((rand() - 0.5) * 0.08, sp.ang * 0.7, (rand() - 0.5) * 0.08);
            canopyGroup.add(puff);
            berryAnchors.push([
                px + Math.cos(sp.ang) * rPuff * 0.82,
                py + rPuff * 0.34,
                pz + Math.sin(sp.ang) * rPuff * 0.82
            ]);
        }
        crownTopY = L.tier2Y + L.rTier2 * 0.90;
    }

    if (canopyTiers >= 3) {
        const crownSpecs = [
            { x: -0.05, y: 0.02, z: 0.03, rMul: 1.06, sx: 1.14, sy: 0.88, sz: 1.08, seed: 41 },
            { x: 0.09, y: -0.03, z: -0.05, rMul: 0.86, sx: 1.08, sy: 0.84, sz: 1.10, seed: 42 }
        ];
        for (let i = 0; i < crownSpecs.length; i++) {
            const sp = crownSpecs[i];
            const rPuff = L.rTier3 * sp.rMul;
            const puffGeo = makeSmoothBlob(rPuff, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.5, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed });
            const puff = markNamedPart(makeMesh(`bush_canopy_t3_${i + 1}`, puffGeo, matLeafTip));
            puff.position.set(sp.x * foliageSpread * S, L.tier3Y + sp.y * S, sp.z * foliageSpread * S);
            canopyGroup.add(puff);
        }
        const sproutStem = makeMesh('bush_crown_sprout_stem', makeTaperedTube([
            [-0.04 * S, L.tier3Y + 0.12 * S, 0.02 * S],
            [-0.06 * S, L.tier3Y + 0.21 * S, 0.04 * S],
            [-0.02 * S, L.tier3Y + 0.27 * S, 0.05 * S]
        ], [0.018 * S, 0.013 * S, 0.009 * S], 6, 6), matBark);
        canopyGroup.add(sproutStem);
        const budGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.78, seed: 43 });
        for (const [li, rotY, rotZ] of [[1, 0.45, 0.42], [2, -2.25, -0.35]]) {
            const leafBud = makeMesh(`bush_crown_leaf_${li}`, budGeo, matLeafTip);
            leafBud.position.set(-0.02 * S + (li === 1 ? 0.035 : -0.035) * S, L.tier3Y + 0.26 * S, 0.05 * S);
            leafBud.rotation.set(0.18, rotY, rotZ);
            canopyGroup.add(leafBud);
        }
        budGeo.dispose();
        crownTopY = L.tier3Y + 0.28 * S;
    }

    const tuftCoords = [
        [0.34 * foliageSpread * S, 0.03 * S, 0.24 * foliageSpread * S, 0.4],
        [-0.36 * foliageSpread * S, 0.03 * S, -0.22 * foliageSpread * S, 2.5],
        [0.08 * foliageSpread * S, 0.03 * S, -0.38 * foliageSpread * S, 4.3]
    ];
    for (let ti = 0; ti < tuftCoords.length; ti++) {
        const [tx, ty, tz, tryaw] = tuftCoords[ti];
        const tuft = makeGroundFoliageClump(`bush_grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 5, width: 0.14 * S, height: 0.17 * S, tiltDeg: 24
        });
        tuft.position.set(tx, ty, tz);
        tuft.rotation.y = tryaw;
        baseGroup.add(tuft);
    }

    if (hasBerriesAndRocks) {
        const pebbleSpecs = [
            { x: -0.36, z: 0.26, r: 0.085, sx: 1.25, sy: 0.62, sz: 0.96, ry: 0.4, seed: 51 },
            { x: -0.24, z: 0.36, r: 0.062, sx: 1.12, sy: 0.68, sz: 1.04, ry: 1.2, seed: 52 },
            { x: 0.34, z: -0.26, r: 0.078, sx: 1.20, sy: 0.58, sz: 1.05, ry: 2.1, seed: 53 },
            { x: 0.22, z: 0.35, r: 0.056, sx: 1.15, sy: 0.65, sz: 0.92, ry: 0.8, seed: 54 }
        ];
        for (let pi = 0; pi < pebbleSpecs.length; pi++) {
            const ps = pebbleSpecs[pi];
            const rPeb = ps.r * S;
            const pebGeo = makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: ps.seed });
            const peb = makeMesh(`bush_pebble_${pi + 1}`, pebGeo, matStone);
            peb.position.set(ps.x * foliageSpread * S, rPeb * ps.sy * 0.72 + 0.01 * S, ps.z * foliageSpread * S);
            peb.rotation.y = ps.ry;
            baseGroup.add(peb);
        }

        const shroomSpecs = [
            { x: -0.34 * foliageSpread * S, z: 0.12 * foliageSpread * S, h: 0.13 * S, rCap: 0.068 * S, tiltZ: 0.12 },
            { x: -0.41 * foliageSpread * S, z: 0.17 * foliageSpread * S, h: 0.09 * S, rCap: 0.048 * S, tiltZ: 0.22 }
        ];
        for (let si = 0; si < shroomSpecs.length; si++) {
            const sh = shroomSpecs[si];
            const shGrp = makeGroup(`bush_toadstool_${si + 1}`);
            shGrp.position.set(sh.x, L.soilH * 0.30, sh.z);
            shGrp.rotation.z = sh.tiltZ;
            const stemGeo = makeLatheProfile([
                [0, 0], [sh.rCap * 0.36, 0], [sh.rCap * 0.28, sh.h * 0.55], [sh.rCap * 0.22, sh.h], [0, sh.h]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, 0], [sh.rCap * 0.96, 0], [sh.rCap, sh.rCap * 0.24], [sh.rCap * 0.72, sh.rCap * 0.62], [0, sh.rCap * 0.76]
            ], 12);
            const stMesh = makeMesh(`bush_shroom_stem_${si + 1}`, stemGeo, matShroomStem);
            const cpMesh = makeMesh(`bush_shroom_cap_${si + 1}`, capGeo, matShroomCap);
            cpMesh.position.y = sh.h * 0.84;
            shGrp.add(stMesh, cpMesh);
            baseGroup.add(shGrp);
        }

        const pegX = 0.38 * foliageSpread * S;
        const pegZ = 0.10 * foliageSpread * S;
        const pegH = 0.30 * S;
        const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, pegH, 0.068 * S, 0.014 * S, 2, 2.45, 0.88));
        const gardenPeg = markNamedPart(makeMesh('bush_garden_peg', pegGeo, matBark));
        gardenPeg.position.set(pegX, pegH * 0.45, pegZ);
        gardenPeg.rotation.set(0.06, 0.42, -0.10);
        baseGroup.add(gardenPeg);
        mountSurfaceDecal('bush_peg_emblem', gardenPeg, pegBadgeMat, [0.062 * S, 0.062 * S], {
            face: '+z', offsetUV: [0, 0.045 * S], surfaceOffset: 0.005 * S, parent: gardenPeg
        });

        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 61 });
        for (let bi = 0; bi < berryAnchors.length; bi++) {
            const [bx, by, bz] = berryAnchors[bi];
            const berry = makeMesh(`bush_berry_${bi + 1}`, berryGeo, matBerry);
            berry.position.set(bx, by, bz);
            canopyGroup.add(berry);
            if (bi % 2 === 0) {
                const pairBerry = makeMesh(`bush_berry_pair_${bi + 1}`, berryGeo, matBerry);
                pairBerry.scale.setScalar(0.76);
                pairBerry.position.set(bx + 0.032 * S, by - 0.022 * S, bz + 0.024 * S);
                canopyGroup.add(pairBerry);
            }
        }
        berryGeo.dispose();

        const petalGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.35, scaleZ: 0.85, seed: 71 });
        const centerGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.03, seed: 72 });
        const flowerSpots = [
            [0.14 * foliageSpread * S, L.tier1Y + 0.16 * S, 0.30 * foliageSpread * S, 0.55, 0.35],
            [-0.22 * foliageSpread * S, L.tier1Y + 0.18 * S, -0.22 * foliageSpread * S, -0.45, 2.65]
        ];
        if (canopyTiers >= 2) {
            flowerSpots.push([-0.08 * foliageSpread * S, L.tier2Y + 0.18 * S, 0.18 * foliageSpread * S, 0.35, -0.30]);
        }
        for (let fi = 0; fi < flowerSpots.length; fi++) {
            const [fx, fy, fz, rx, ry] = flowerSpots[fi];
            const flGrp = makeGroup(`bush_blossom_${fi + 1}`);
            flGrp.position.set(fx, fy, fz);
            flGrp.rotation.set(rx, ry, 0);
            const center = makeMesh(`bush_blossom_core_${fi + 1}`, centerGeo, matBerry);
            flGrp.add(center);
            for (let k = 0; k < 4; k++) {
                const pang = (k / 4) * Math.PI * 2;
                const pt = makeMesh(`bush_blossom_petal_${fi + 1}_${k + 1}`, petalGeo, matPetal);
                pt.position.set(Math.cos(pang) * 0.028 * S, -0.004 * S, Math.sin(pang) * 0.028 * S);
                pt.rotation.y = -pang;
                flGrp.add(pt);
            }
            canopyGroup.add(flGrp);
        }
        petalGeo.dispose();
        centerGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.06 * S, L.rSoil + 0.12 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, crownTopY + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status', 'pickup']
    });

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