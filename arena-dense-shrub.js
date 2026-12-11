// Asset: arena_dense_shrub | Pack: nature | OpenPoly3D V1.0 Recipe
// Tactical arena stealth shrub with layered vinyl cloud canopies, woody root stems, border stones, and optional heraldic marker.
// Preset coverage: default_hero, compact_min, grand_max, night_or_state, alt_silhouette.

export const meta = {
    id: 'arena_dense_shrub',
    name: 'Arena Dense Shrub',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stealth_cover', 'foliage_cluster', 'night_spores'],
    sceneTags: ['nature', 'shrub', 'bush', 'arena', 'stealth', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_arena', options: ['emerald_arena', 'autumn_gold', 'twilight_moss', 'blossom_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'select', group: 'structure', default: 'dense', options: ['trimmed', 'dense', 'overgrown'] },
        hasArenaMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Arena Cover',
            values: { season: 'emerald_arena', accentColor: '', foliageSpread: 1.0, canopyTiers: 'dense', hasArenaMarker: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trimmed Hedge Clump',
            values: { season: 'emerald_arena', accentColor: '', foliageSpread: 0.8, canopyTiers: 'trimmed', hasArenaMarker: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Autumn Thicket',
            values: { season: 'autumn_gold', accentColor: '', foliageSpread: 1.25, canopyTiers: 'overgrown', hasArenaMarker: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Twilight Spore Bush',
            values: { season: 'twilight_moss', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 'dense', hasArenaMarker: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Blossom Thicket',
            values: { season: 'blossom_jade', accentColor: '#FF5C8A', foliageSpread: 1.15, canopyTiers: 'overgrown', hasArenaMarker: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arena_stone_pillar', 'arena_healing_shrine', 'arena_wooden_barricade', 'arena_mossy_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_arena', 'autumn_gold', 'twilight_moss', 'blossom_jade'], 'emerald_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = pick(options.canopyTiers, ['trimmed', 'dense', 'overgrown'], 'dense');
    const hasArenaMarker = options.hasArenaMarker !== undefined ? Boolean(options.hasArenaMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasArenaMarker, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_arena: {
            leafBase: '#3A8B42', leafTip: '#6BC253', leafFern: '#479D4C',
            soil: '#5A4331', bark: '#6E4A2D', stone: '#7C848F',
            berry: '#E84A5F', glow: '#9CFF4A', bronze: '#C79444'
        },
        autumn_gold: {
            leafBase: '#C86428', leafTip: '#F0A83C', leafFern: '#B55B2A',
            soil: '#563D2B', bark: '#5F3E25', stone: '#847F78',
            berry: '#D92E3A', glow: '#FFB838', bronze: '#B8833B'
        },
        twilight_moss: {
            leafBase: '#27665E', leafTip: '#4BA896', leafFern: '#2F7D72',
            soil: '#3D3B47', bark: '#4C3D42', stone: '#687182',
            berry: '#7A5CFF', glow: '#00E5FF', bronze: '#8EA2B8'
        },
        blossom_jade: {
            leafBase: '#368056', leafTip: '#64B87B', leafFern: '#439666',
            soil: '#5B4536', bark: '#694730', stone: '#868A92',
            berry: '#FF6B9A', glow: '#FF85B3', bronze: '#D4A24C'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_arena;
    const glowHex = resolveHex(accentColor, pal.glow);
    const berryHex = resolveHex(accentColor, pal.berry);

    const tierHeightMul = canopyTiers === 'trimmed' ? 0.88 : canopyTiers === 'overgrown' ? 1.14 : 1.0;
    const L = strictLayout({
        S,
        spreadW: 0.78 * foliageSpread * S,
        spreadD: 0.72 * foliageSpread * S,
        moundR: 0.78 * foliageSpread * S,
        moundH: 0.19 * S,
        coreR: 0.48 * foliageSpread * S,
        coreY: 0.50 * tierHeightMul * S,
        canopyTopY: (0.98 * tierHeightMul + 0.08 * foliageSpread) * S,
        markerW: 0.30 * S,
        markerH: 0.56 * S,
        markerD: 0.22 * S,
        hasArenaMarker
    });

    const matSoil = makeMat('mat_shrub_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0,
        aoAxis: 'y', aoBottom: 0.52, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_shrub_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matStone = makeMat('mat_shrub_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matFoliageBase = makeMat('mat_shrub_foliage_base', 'primary_surface', {
        color: pal.leafBase, roughness: 0.68, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.54, aoTop: 1.06
    });
    const matFoliageTip = makeMat('mat_shrub_foliage_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.56, metalness: 0.04,
        aoAxis: 'y', aoBottom: 0.62, aoTop: 1.08
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 17, baseColor: pal.leafBase, tipColor: pal.leafTip
    });
    const matFernCard = makeMat('mat_shrub_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.62, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.48, aoTop: 1.04
    });
    const matBronze = makeMat('mat_shrub_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBerry = makeMat('mat_shrub_berry', 'glass_clear', {
        color: berryHex, roughness: 0.14, metalness: 0.12
    });
    const matSporeGlow = makeMat('mat_shrub_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_arena;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.berry);
        if (matByName.mat_shrub_soil) matByName.mat_shrub_soil.color.set(p.soil);
        if (matByName.mat_shrub_bark) matByName.mat_shrub_bark.color.set(p.bark);
        if (matByName.mat_shrub_stone) matByName.mat_shrub_stone.color.set(p.stone);
        if (matByName.mat_shrub_foliage_base) matByName.mat_shrub_foliage_base.color.set(p.leafBase);
        if (matByName.mat_shrub_foliage_tip) matByName.mat_shrub_foliage_tip.color.set(p.leafTip);
        if (matByName.mat_shrub_bronze) matByName.mat_shrub_bronze.color.set(p.bronze);
        if (matByName.mat_shrub_berry) matByName.mat_shrub_berry.color.set(bHex);
        if (matByName.mat_shrub_spore_glow) {
            matByName.mat_shrub_spore_glow.color.set(gHex);
            setDayEmissive(matByName.mat_shrub_spore_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_shrub_spore_glow, gHex, 1.55);
        }
    });

    const baseGroup = makeGroup('shrub_base_group');
    const canopyGroup = makeGroup('shrub_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    const moundProfile = [
        [0, 0],
        [L.moundR, 0],
        [L.moundR * 0.97, L.moundH * 0.28],
        [L.moundR * 0.84, L.moundH * 0.68],
        [L.moundR * 0.56, L.moundH * 0.94],
        [0, L.moundH]
    ];
    const moundGeo = makeLatheProfile(moundProfile, 18, [1.0, 1.0, L.spreadD / L.spreadW]);
    const moundMesh = markNamedPart(makeMesh('shrub_earth_mound', moundGeo, matSoil));
    baseGroup.add(moundMesh);

    const stoneSpecs = [
        { ang: 0.42, rMul: 0.88, rRock: 0.16 * S, sx: 1.35, sy: 0.68, sz: 1.05, seed: 11 },
        { ang: 1.52, rMul: 0.86, rRock: 0.15 * S, sx: 1.25, sy: 0.64, sz: 0.95, seed: 19 },
        { ang: 2.68, rMul: 0.89, rRock: 0.17 * S, sx: 1.38, sy: 0.72, sz: 1.08, seed: 29 },
        { ang: 3.88, rMul: 0.87, rRock: 0.14 * S, sx: 1.22, sy: 0.62, sz: 1.00, seed: 37 },
        { ang: 5.12, rMul: 0.88, rRock: 0.16 * S, sx: 1.32, sy: 0.66, sz: 1.02, seed: 47 }
    ];
    for (const [idx, st] of stoneSpecs.entries()) {
        const rockRaw = makeSmoothBlob(st.rRock, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
        });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockRaw), 0.12);
        const rock = makeMesh(`arena_curb_stone_${idx + 1}`, rockGeo, matStone);
        const sx = Math.sin(st.ang) * L.moundR * st.rMul;
        const sz = Math.cos(st.ang) * L.moundR * (L.spreadD / L.spreadW) * st.rMul;
        rock.position.set(sx, st.rRock * st.sy * 0.72 + 0.02 * S, sz);
        rock.rotation.set((rand() - 0.5) * 0.08, st.ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
        baseGroup.add(rock);
    }

    const stemSpecs = [
        { pts: [[0, 0.05 * S, 0], [0.06 * S, 0.24 * S, 0.04 * S], [0.14 * S, 0.46 * S, 0.10 * S]], rads: [0.095 * S, 0.068 * S, 0.042 * S] },
        { pts: [[-0.08 * S, 0.05 * S, 0.06 * S], [-0.18 * S, 0.22 * S, 0.16 * S], [-0.30 * S, 0.42 * S, 0.22 * S]], rads: [0.082 * S, 0.058 * S, 0.036 * S] },
        { pts: [[0.05 * S, 0.05 * S, -0.08 * S], [0.16 * S, 0.23 * S, -0.18 * S], [0.24 * S, 0.44 * S, -0.26 * S]], rads: [0.085 * S, 0.060 * S, 0.038 * S] }
    ];
    for (const [idx, sp] of stemSpecs.entries()) {
        const stemGeo = makeTaperedTube(sp.pts, sp.rads, 8, 7, { capEnds: true });
        const stem = makeMesh(`shrub_stem_${idx + 1}`, stemGeo, matBark);
        baseGroup.add(stem);
    }

    const coreGeo = makeSmoothBlob(L.coreR, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.12, scaleY: 0.94 * tierHeightMul, scaleZ: 1.06, seed: 101
    });
    const coreCanopy = markNamedPart(makeMesh('shrub_canopy_core', coreGeo, matFoliageBase));
    coreCanopy.position.set(0, L.coreY, 0);
    canopyGroup.add(coreCanopy);

    const shoulderLobes = [
        { x: -0.44 * L.spreadW, y: 0.40 * tierHeightMul * S, z: 0.34 * L.spreadD, r: 0.36 * foliageSpread * S, sx: 1.12, sy: 0.86, sz: 1.06, seed: 113 },
        { x: 0.42 * L.spreadW, y: 0.42 * tierHeightMul * S, z: 0.30 * L.spreadD, r: 0.35 * foliageSpread * S, sx: 1.08, sy: 0.88, sz: 1.04, seed: 127 },
        { x: -0.40 * L.spreadW, y: 0.44 * tierHeightMul * S, z: -0.36 * L.spreadD, r: 0.37 * foliageSpread * S, sx: 1.14, sy: 0.90, sz: 1.08, seed: 139 },
        { x: 0.44 * L.spreadW, y: 0.41 * tierHeightMul * S, z: -0.32 * L.spreadD, r: 0.36 * foliageSpread * S, sx: 1.10, sy: 0.88, sz: 1.10, seed: 151 },
        { x: 0.02 * L.spreadW, y: 0.37 * tierHeightMul * S, z: 0.48 * L.spreadD, r: 0.33 * foliageSpread * S, sx: 1.16, sy: 0.82, sz: 0.98, seed: 163 }
    ];
    for (const [idx, lb] of shoulderLobes.entries()) {
        const lGeo = makeSmoothBlob(lb.r, {
            wSeg: 12, hSeg: 9, amp: 0.15, freq: 2.3, scaleX: lb.sx, scaleY: lb.sy, scaleZ: lb.sz, seed: lb.seed
        });
        const lMesh = makeMesh(`shrub_canopy_lobe_${idx + 1}`, lGeo, matFoliageBase);
        lMesh.position.set(lb.x, lb.y, lb.z);
        lMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        canopyGroup.add(lMesh);
    }

    const tipPuffs = [
        { x: -0.14 * L.spreadW, y: 0.78 * tierHeightMul * S, z: 0.16 * L.spreadD, r: 0.25 * foliageSpread * S, sx: 1.10, sy: 0.88, sz: 1.06, seed: 211 },
        { x: 0.24 * L.spreadW, y: 0.72 * tierHeightMul * S, z: -0.14 * L.spreadD, r: 0.24 * foliageSpread * S, sx: 1.08, sy: 0.90, sz: 1.08, seed: 223 },
        { x: -0.30 * L.spreadW, y: 0.56 * tierHeightMul * S, z: -0.06 * L.spreadD, r: 0.22 * foliageSpread * S, sx: 1.06, sy: 0.86, sz: 1.04, seed: 239 }
    ];
    if (canopyTiers === 'dense' || canopyTiers === 'overgrown') {
        tipPuffs.push(
            { x: 0.06 * L.spreadW, y: 0.86 * tierHeightMul * S, z: -0.04 * L.spreadD, r: 0.26 * foliageSpread * S, sx: 1.12, sy: 0.92, sz: 1.08, seed: 251 },
            { x: 0.04 * L.spreadW, y: 0.54 * tierHeightMul * S, z: -0.46 * L.spreadD, r: 0.25 * foliageSpread * S, sx: 1.14, sy: 0.86, sz: 1.02, seed: 263 }
        );
    }
    if (canopyTiers === 'overgrown') {
        tipPuffs.push(
            { x: -0.58 * L.spreadW, y: 0.34 * tierHeightMul * S, z: 0.06 * L.spreadD, r: 0.24 * foliageSpread * S, sx: 1.15, sy: 0.82, sz: 1.05, seed: 277 },
            { x: 0.56 * L.spreadW, y: 0.36 * tierHeightMul * S, z: 0.04 * L.spreadD, r: 0.23 * foliageSpread * S, sx: 1.12, sy: 0.84, sz: 1.06, seed: 283 },
            { x: -0.08 * L.spreadW, y: 0.94 * tierHeightMul * S, z: 0.08 * L.spreadD, r: 0.21 * foliageSpread * S, sx: 1.08, sy: 0.92, sz: 1.06, seed: 293 }
        );
    }
    for (const [idx, tp] of tipPuffs.entries()) {
        const tGeo = makeSmoothBlob(tp.r, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: tp.sx, scaleY: tp.sy, scaleZ: tp.sz, seed: tp.seed
        });
        const tMesh = makeMesh(`shrub_canopy_tip_${idx + 1}`, tGeo, matFoliageTip);
        tMesh.position.set(tp.x, tp.y, tp.z);
        tMesh.rotation.y = rand() * Math.PI * 2;
        canopyGroup.add(tMesh);
    }

    const berryCoords = [
        [-0.50 * L.spreadW, 0.52 * tierHeightMul * S, 0.42 * L.spreadD, 0.052 * S],
        [-0.36 * L.spreadW, 0.56 * tierHeightMul * S, 0.48 * L.spreadD, 0.046 * S],
        [-0.44 * L.spreadW, 0.58 * tierHeightMul * S, -0.44 * L.spreadD, 0.050 * S],
        [0.48 * L.spreadW, 0.54 * tierHeightMul * S, -0.40 * L.spreadD, 0.048 * S]
    ];
    if (canopyTiers === 'overgrown') {
        berryCoords.push(
            [0.14 * L.spreadW, 0.88 * tierHeightMul * S, 0.22 * L.spreadD, 0.048 * S],
            [-0.24 * L.spreadW, 0.82 * tierHeightMul * S, -0.18 * L.spreadD, 0.044 * S],
            [0.36 * L.spreadW, 0.48 * tierHeightMul * S, 0.44 * L.spreadD, 0.046 * S]
        );
    }
    for (const [idx, [bx, by, bz, rBerry]] of berryCoords.entries()) {
        const bGeo = makeSmoothBlob(rBerry, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 311 + idx * 7 });
        const bMesh = makeMesh(`shrub_berry_${idx + 1}`, bGeo, matBerry);
        bMesh.position.set(bx, by, bz);
        canopyGroup.add(bMesh);
    }

    const fernCoords = [
        [-0.64 * L.spreadW, 0.06 * S, 0.50 * L.spreadD, 0.45],
        [0.08 * L.spreadW, 0.06 * S, -0.68 * L.spreadD, 2.80],
        [0.64 * L.spreadW, 0.06 * S, -0.44 * L.spreadD, 4.15]
    ];
    if (canopyTiers === 'dense' || canopyTiers === 'overgrown') {
        fernCoords.push(
            [-0.68 * L.spreadW, 0.06 * S, -0.34 * L.spreadD, 1.95],
            [0.24 * L.spreadW, 0.06 * S, 0.66 * L.spreadD, 5.45]
        );
    }
    if (canopyTiers === 'overgrown') {
        fernCoords.push(
            [-0.22 * L.spreadW, 0.06 * S, 0.68 * L.spreadD, 0.95],
            [0.72 * L.spreadW, 0.06 * S, 0.16 * L.spreadD, 4.90]
        );
    }
    for (const [idx, [fx, fy, fz, fry]] of fernCoords.entries()) {
        const clump = makeGroundFoliageClump(`shrub_fern_clump_${idx + 1}`, matFernCard, {
            blades: 5, width: 0.24 * S, height: 0.28 * S, tiltDeg: 34, shadow: false
        });
        clump.position.set(fx, fy, fz);
        clump.rotation.y = fry;
        baseGroup.add(clump);
    }

    if (L.hasArenaMarker) {
        const markerX = 0.54 * L.spreadW;
        const markerZ = 0.50 * L.spreadD;
        const markerBaseY = 0.03 * S;
        const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.markerW, L.markerH, L.markerD, 0.035 * S, 2, 2.45, 0.86), 0.14);
        const markerStone = markNamedPart(makeMesh('arena_marker_stone', markerGeo, matStone));
        markerStone.position.set(markerX, markerBaseY + L.markerH * 0.5, markerZ);
        baseGroup.add(markerStone);

        const collarW = L.markerW * 0.98 + 0.028 * S;
        const collarD = L.markerD * 0.98 + 0.028 * S;
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarW, 0.065 * S, collarD, 0.018 * S, 2, 2.5), 0.15);
        const markerCollar = makeMesh('arena_marker_collar', collarGeo, matBronze);
        markerCollar.position.set(markerX, markerBaseY + L.markerH * 0.26, markerZ);
        baseGroup.add(markerCollar);

        const runeCapGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 401 });
        const runeCap = markNamedPart(makeMesh('arena_marker_gem', runeCapGeo, matSporeGlow, false));
        runeCap.position.set(markerX, markerBaseY + L.markerH + 0.035 * S, markerZ);
        baseGroup.add(runeCap);

        const emblemMat = makeCanvasDecal('mat_arena_marker_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: pal.bronze, accentColor: glowHex, transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('arena_marker_emblem', markerStone, emblemMat, [L.markerW * 0.68, L.markerW * 0.68], {
            face: '+z', offsetUV: [0, 0.05 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: baseGroup
        });

        const sporeSpecs = [
            { base: [-0.18 * L.spreadW, 0.68 * tierHeightMul * S, 0.18 * L.spreadD], tip: [-0.26 * L.spreadW, 0.92 * tierHeightMul * S, 0.28 * L.spreadD], rBud: 0.044 * S },
            { base: [0.22 * L.spreadW, 0.64 * tierHeightMul * S, -0.16 * L.spreadD], tip: [0.32 * L.spreadW, 0.88 * tierHeightMul * S, -0.24 * L.spreadD], rBud: 0.040 * S }
        ];
        for (const [idx, sp] of sporeSpecs.entries()) {
            const mid = [
                (sp.base[0] + sp.tip[0]) * 0.5 + (idx === 0 ? -0.03 * S : 0.03 * S),
                (sp.base[1] + sp.tip[1]) * 0.5 + 0.04 * S,
                (sp.base[2] + sp.tip[2]) * 0.5
            ];
            const stalkGeo = makeTaperedTube([sp.base, mid, sp.tip], [0.018 * S, 0.013 * S, 0.009 * S], 6, 6, { capEnds: true });
            const stalk = makeMesh(`shrub_spore_stalk_${idx + 1}`, stalkGeo, matBark);
            const budGeo = makeSmoothBlob(sp.rBud, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 421 + idx * 11 });
            const bud = makeMesh(`shrub_spore_bud_${idx + 1}`, budGeo, matSporeGlow, false);
            bud.position.set(sp.tip[0], sp.tip[1], sp.tip[2]);
            canopyGroup.add(stalk, bud);
        }
    }

    addSocket('front_entry', animGroup, [0, 0, L.spreadD * 0.96], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('canopy_top', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_shrub_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_shrub_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });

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