// Asset: arena_jungle_shrub | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculptural vinyl-chibi arena cover shrub with flared bark roots, layered cloud-puff canopy,
// arched tropical fronds, mossy river rocks, carved arena stone marker, and glowing night berries.

export const meta = {
    id: 'arena_jungle_shrub',
    name: 'Arena Jungle Shrub',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_foliage', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['jungle', 'shrub', 'bush', 'arena', 'tropical', 'foliage', 'cover', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_canopy', options: ['emerald_canopy', 'autumn_temple', 'twilight_biolum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBlossomsAndMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Arena Brush',
            values: { colorway: 'emerald_canopy', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasBlossomsAndMarker: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Jungle Tuft',
            values: { colorway: 'emerald_canopy', accentColor: '', foliageSpread: 0.85, canopyTiers: 1, hasBlossomsAndMarker: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Temple Thicket',
            values: { colorway: 'autumn_temple', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasBlossomsAndMarker: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Twilight Biolum Brush',
            values: { colorway: 'twilight_biolum', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasBlossomsAndMarker: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Wild Canopy',
            values: { colorway: 'autumn_temple', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasBlossomsAndMarker: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['jungle_arena_pillar', 'tropical_palm_cluster', 'mossy_ruin_totem', 'biolum_mushroom_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_canopy', 'autumn_temple', 'twilight_biolum'], 'emerald_canopy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasBlossomsAndMarker = options.hasBlossomsAndMarker !== undefined ? Boolean(options.hasBlossomsAndMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasBlossomsAndMarker, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_canopy: {
            soil: '#5E4330', stone: '#6D7770', bark: '#6B452B',
            foliage: '#3F9644', foliageLight: '#60BD4E', frond: '#2A703A',
            petal: '#FF5B6E', brass: '#D4A24C', glow: '#FFB838'
        },
        autumn_temple: {
            soil: '#684934', stone: '#7C746A', bark: '#5C3923',
            foliage: '#C4682D', foliageLight: '#E0923A', frond: '#647A34',
            petal: '#F5D061', brass: '#D4A24C', glow: '#FF9E2C'
        },
        twilight_biolum: {
            soil: '#3D3B4A', stone: '#576070', bark: '#4B3A46',
            foliage: '#286E69', foliageLight: '#3B9485', frond: '#1E5056',
            petal: '#C85CE8', brass: '#BFA065', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_canopy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        moundRx: 0.68 * foliageSpread * S,
        moundRy: 0.18 * S,
        moundRz: 0.62 * foliageSpread * S,
        rMainPuff: 0.42 * foliageSpread * S,
        rSidePuff: 0.31 * foliageSpread * S,
        rTopPuff: 0.27 * foliageSpread * S,
        canopyBaseY: 0.34 * S,
        canopyTopY: (0.76 + (canopyTiers - 1) * 0.16) * S,
        frondLen: 0.64 * foliageSpread * S,
        markerW: 0.26 * S,
        markerH: 0.44 * S,
        markerD: 0.20 * S,
        rBerry: 0.044 * S
    });

    const matSoil = makeMat('mat_shrub_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.46, aoTop: 0.96
    });
    const matStone = makeMat('mat_shrub_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_shrub_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matFoliage = makeMat('mat_shrub_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.62, metalness: 0.03, aoMode: 'warm', aoBottom: 0.56, aoTop: 1.0
    });
    const matFoliageLight = makeMat('mat_shrub_foliage_light', 'primary_surface', {
        color: pal.foliageLight, roughness: 0.58, metalness: 0.03, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matFrond = makeMat('mat_shrub_frond', 'secondary_trim', {
        color: pal.frond, roughness: 0.44, metalness: 0.05, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matPetal = makeMat('mat_shrub_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.36, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_shrub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_shrub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_canopy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrub_soil) matByName.mat_shrub_soil.color.set(p.soil);
        if (matByName.mat_shrub_stone) matByName.mat_shrub_stone.color.set(p.stone);
        if (matByName.mat_shrub_bark) matByName.mat_shrub_bark.color.set(p.bark);
        if (matByName.mat_shrub_foliage) matByName.mat_shrub_foliage.color.set(p.foliage);
        if (matByName.mat_shrub_foliage_light) matByName.mat_shrub_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_shrub_frond) matByName.mat_shrub_frond.color.set(p.frond);
        if (matByName.mat_shrub_petal) matByName.mat_shrub_petal.color.set(p.petal);
        if (matByName.mat_shrub_brass) matByName.mat_shrub_brass.color.set(p.brass);
        if (matByName.mat_shrub_glow) {
            matByName.mat_shrub_glow.color.set(g);
            setDayEmissive(matByName.mat_shrub_glow, g, 0.18);
            setNightEmissive(matByName.mat_shrub_glow, g, 1.55);
        }
    });

    // 1. Grounded mossy earth mound (bottom kept at y >= 0)
    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.1,
        scaleX: L.moundRx, scaleY: L.moundRy, scaleZ: L.moundRz, seed: 17
    });
    const mound = markNamedPart(makeMesh('shrub_earth_mound', moundGeo, matSoil));
    mound.position.set(0, L.moundRy * 0.92, 0);
    animGroup.add(mound);

    // 2. Flared gnarled jungle shrub stems & roots
    const stemConfigs = [
        { name: 'shrub_stem_main', pts: [[0, 0.06 * S, 0], [-0.05 * S, 0.24 * S, 0.03 * S], [-0.03 * S, 0.44 * S, 0.01 * S]], r: [0.11 * S, 0.075 * S, 0.055 * S] },
        { name: 'shrub_stem_left', pts: [[0.06 * S, 0.06 * S, -0.02 * S], [0.22 * S, 0.21 * S, 0.04 * S], [0.34 * S, 0.36 * S, 0.07 * S]], r: [0.08 * S, 0.055 * S, 0.04 * S] },
        { name: 'shrub_stem_right', pts: [[-0.07 * S, 0.06 * S, 0.02 * S], [-0.24 * S, 0.19 * S, -0.05 * S], [-0.36 * S, 0.34 * S, -0.10 * S]], r: [0.08 * S, 0.052 * S, 0.038 * S] },
        { name: 'shrub_stem_rear', pts: [[0.02 * S, 0.06 * S, -0.06 * S], [0.06 * S, 0.20 * S, -0.22 * S], [0.09 * S, 0.35 * S, -0.34 * S]], r: [0.075 * S, 0.05 * S, 0.036 * S] }
    ];
    for (const sc of stemConfigs) {
        const stem = makeMesh(sc.name, makeTaperedTube(sc.pts, sc.r, 8, 8, { capEnds: true }), matBark);
        animGroup.add(stem);
    }

    // 3. Chiseled mossy arena river rocks ringing the mound
    const rockSpecs = [
        { name: 'shrub_rock_fl', x: 0.46 * L.spread * S, z: 0.36 * L.spread * S, r: 0.16 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.45, seed: 31 },
        { name: 'shrub_rock_fr', x: -0.44 * L.spread * S, z: 0.38 * L.spread * S, r: 0.14 * S, sx: 1.15, sy: 0.68, sz: 1.10, ry: -0.62, seed: 37 },
        { name: 'shrub_rock_bl', x: 0.42 * L.spread * S, z: -0.40 * L.spread * S, r: 0.17 * S, sx: 1.30, sy: 0.78, sz: 1.00, ry: 1.15, seed: 43 },
        { name: 'shrub_rock_br', x: -0.48 * L.spread * S, z: -0.32 * L.spread * S, r: 0.15 * S, sx: 1.20, sy: 0.74, sz: 1.08, ry: -1.35, seed: 53 }
    ];
    for (const rk of rockSpecs) {
        const rawRock = makeSmoothBlob(rk.r, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.3, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(rk.name, rockGeo, matStone);
        rock.position.set(rk.x, rk.r * rk.sy * 0.88, rk.z);
        rock.rotation.set((rand() - 0.5) * 0.08, rk.ry, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }

    // 4. Layered cloud-puff vinyl foliage canopy (Primary Massing)
    const puffSpecs = [
        { name: 'canopy_puff_core', x: -0.02 * S, y: L.canopyBaseY + 0.18 * S, z: 0.02 * S, r: L.rMainPuff, sx: 1.12, sy: 0.88, sz: 1.08, mat: matFoliage, seed: 101 },
        { name: 'canopy_puff_left', x: 0.34 * L.spread * S, y: L.canopyBaseY + 0.09 * S, z: 0.10 * L.spread * S, r: L.rSidePuff, sx: 1.15, sy: 0.84, sz: 1.05, mat: matFoliageLight, seed: 107 },
        { name: 'canopy_puff_right', x: -0.35 * L.spread * S, y: L.canopyBaseY + 0.11 * S, z: -0.06 * L.spread * S, r: L.rSidePuff, sx: 1.10, sy: 0.86, sz: 1.12, mat: matFoliage, seed: 113 },
        { name: 'canopy_puff_back', x: 0.05 * L.spread * S, y: L.canopyBaseY + 0.13 * S, z: -0.32 * L.spread * S, r: L.rSidePuff * 1.06, sx: 1.18, sy: 0.88, sz: 1.04, mat: matFoliageLight, seed: 127 }
    ];
    if (canopyTiers >= 2) {
        puffSpecs.push(
            { name: 'canopy_puff_front', x: -0.10 * L.spread * S, y: L.canopyBaseY + 0.06 * S, z: 0.32 * L.spread * S, r: L.rSidePuff * 0.90, sx: 1.16, sy: 0.80, sz: 1.02, mat: matFoliageLight, seed: 131 },
            { name: 'canopy_puff_crown', x: 0.04 * S, y: L.canopyBaseY + 0.38 * S, z: -0.03 * S, r: L.rTopPuff * 1.08, sx: 1.06, sy: 0.90, sz: 1.04, mat: matFoliageLight, seed: 137 }
        );
    }
    if (canopyTiers >= 3) {
        puffSpecs.push(
            { name: 'canopy_puff_spire_l', x: -0.14 * L.spread * S, y: L.canopyBaseY + 0.52 * S, z: 0.08 * S, r: L.rTopPuff * 0.92, sx: 1.04, sy: 0.92, sz: 1.02, mat: matFoliage, seed: 149 },
            { name: 'canopy_puff_spire_r', x: 0.18 * L.spread * S, y: L.canopyBaseY + 0.44 * S, z: -0.16 * S, r: L.rTopPuff * 0.88, sx: 1.08, sy: 0.88, sz: 1.06, mat: matFoliageLight, seed: 157 }
        );
    }
    for (const pf of puffSpecs) {
        const pGeo = makeSmoothBlob(pf.r, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.6,
            scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed
        });
        const puff = markNamedPart(makeMesh(pf.name, pGeo, pf.mat));
        puff.position.set(pf.x, pf.y, pf.z);
        puff.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.10);
        animGroup.add(puff);
    }

    // 5. Sculpted arching tropical jungle fronds (Secondary Massing)
    const leafSection = [
        [-1.0, 0.16], [-0.46, 0.07], [0.0, -0.05], [0.46, 0.07],
        [1.0, 0.16], [0.46, -0.03], [0.0, -0.14], [-0.46, -0.03]
    ];
    const frondPath = [
        [0, 0, 0],
        [0, 0.15 * S, L.frondLen * 0.34],
        [0, 0.13 * S, L.frondLen * 0.70],
        [0, -0.02 * S, L.frondLen]
    ];
    const frondStations = [
        { t: 0.0, profile: leafSection, scaleX: 0.038 * S, scaleY: 0.032 * S },
        { t: 0.30, profile: leafSection, scaleX: 0.155 * S, scaleY: 0.044 * S },
        { t: 0.68, profile: leafSection, scaleX: 0.132 * S, scaleY: 0.036 * S },
        { t: 1.0, profile: leafSection, scaleX: 0.016 * S, scaleY: 0.016 * S }
    ];
    const frondGeo = makeLoftSurface(frondPath, frondStations, {
        tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const frondCount = canopyTiers === 1 ? 6 : canopyTiers === 2 ? 8 : 10;
    for (let i = 0; i < frondCount; i++) {
        const yaw = (i / frondCount) * Math.PI * 2 + 0.26;
        const rBase = 0.20 * L.spread * S;
        const yBase = (0.18 + (i % 2) * 0.10) * S;
        const frond = makeMesh(`jungle_frond_${i + 1}`, frondGeo, matFrond);
        frond.position.set(Math.sin(yaw) * rBase, yBase, Math.cos(yaw) * rBase);
        frond.rotation.order = 'YXZ';
        frond.rotation.set(-0.08 + (i % 2) * 0.12 + (rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.12);
        const fScale = 0.88 + (i % 3) * 0.11;
        frond.scale.set(fScale, fScale, fScale);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    // 6. Grounded understory fern blades around mound skirt
    const tuftPath = [[0, 0, 0], [0, 0.10 * S, 0.14 * S], [0, 0.04 * S, 0.28 * S]];
    const tuftStations = [
        { t: 0.0, profile: leafSection, scaleX: 0.025 * S, scaleY: 0.020 * S },
        { t: 0.45, profile: leafSection, scaleX: 0.072 * S, scaleY: 0.024 * S },
        { t: 1.0, profile: leafSection, scaleX: 0.012 * S, scaleY: 0.012 * S }
    ];
    const tuftGeo = makeLoftSurface(tuftPath, tuftStations, {
        tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    for (let i = 0; i < 4; i++) {
        const yaw = (i / 4) * Math.PI * 2 + 0.78;
        const tuft = makeMesh(`understory_fern_${i + 1}`, tuftGeo, matFoliage);
        tuft.position.set(Math.sin(yaw) * (L.moundRx * 0.72), 0.10 * S, Math.cos(yaw) * (L.moundRz * 0.72));
        tuft.rotation.order = 'YXZ';
        tuft.rotation.set(0.06, yaw, 0);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 7. Trailing jungle vine wrapping the back-left canopy (when canopyTiers >= 2)
    if (canopyTiers >= 2) {
        const vinePts = [
            [0.24 * L.spread * S, L.canopyBaseY + 0.34 * S, -0.18 * L.spread * S],
            [0.44 * L.spread * S, L.canopyBaseY + 0.18 * S, -0.26 * L.spread * S],
            [0.54 * L.spread * S, L.canopyBaseY - 0.04 * S, -0.16 * L.spread * S],
            [0.48 * L.spread * S, 0.14 * S, -0.02 * L.spread * S]
        ];
        const vine = markNamedPart(makeMesh('shrub_trailing_vine', makeTaperedTube(vinePts, [0.030 * S, 0.024 * S, 0.020 * S, 0.014 * S], 12, 8, { capEnds: true }), matBark));
        animGroup.add(vine);
    }

    // 8. Hero asymmetric carved arena stone marker + exotic blossoms + glowing night berries
    if (hasBlossomsAndMarker) {
        const markerX = -0.38 * L.spread * S;
        const markerZ = 0.44 * L.spread * S;
        const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.markerW, L.markerH, L.markerD, 0.032 * S, 2, 2.4, 0.88));
        const markerMesh = markNamedPart(makeMesh('arena_stone_marker', markerGeo, matStone));
        markerMesh.position.set(markerX, L.markerH * 0.5 + 0.01 * S, markerZ);
        markerMesh.rotation.set(0.05, -0.44, 0.06);
        animGroup.add(markerMesh);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.markerW * 0.82, 0.055 * S, L.markerD * 0.82, 0.018 * S, 2, 2.5));
        const markerCap = makeMesh('arena_marker_cap', capGeo, matStone);
        markerCap.position.set(0, L.markerH * 0.5 + 0.018 * S, 0);
        markerMesh.add(markerCap);

        const ringPts = [];
        const rRing = 0.052 * S;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * rRing, Math.sin(ang) * rRing, 0]);
        }
        const bronzeRing = makeMesh('arena_marker_ring', makeTaperedTube(ringPts, 0.014 * S, 12, 6, { closed: true }), matBrass);
        bronzeRing.position.set(-L.markerW * 0.46, 0.04 * S, 0);
        bronzeRing.rotation.y = Math.PI * 0.5;
        markerMesh.add(bronzeRing);

        const glyphMat = makeCanvasDecal('mat_arena_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: '#48504A', primaryColor: '#E6BA5C', accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, clipCircle: true });
        mountSurfaceDecal('arena_marker_glyph', markerMesh, glyphMat, [L.markerW * 0.64, L.markerW * 0.64], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: markerMesh
        });

        // Sculpted exotic jungle blossoms (front-left, upper-right, back-center)
        const petalGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.42, scaleZ: 1.35, seed: 211 });
        const budGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 223 });
        const blossomAnchors = [
            { name: 'blossom_front', pos: [0.24 * L.spread * S, L.canopyBaseY + 0.25 * S, 0.28 * L.spread * S], rot: [0.58, 0.65, 0.0] },
            { name: 'blossom_side', pos: [-0.36 * L.spread * S, L.canopyBaseY + 0.29 * S, -0.14 * L.spread * S], rot: [0.46, -1.95, 0.0] },
            { name: 'blossom_back', pos: [0.10 * L.spread * S, L.canopyBaseY + 0.34 * S, -0.34 * L.spread * S], rot: [0.52, 2.85, 0.0] }
        ];
        for (const ba of blossomAnchors) {
            const bud = markNamedPart(makeMesh(`${ba.name}_core`, budGeo, matGlow, false));
            bud.position.set(ba.pos[0], ba.pos[1], ba.pos[2]);
            bud.rotation.set(ba.rot[0], ba.rot[1], ba.rot[2]);
            for (let p = 0; p < 5; p++) {
                const pang = (p / 5) * Math.PI * 2;
                const pet = makeMesh(`${ba.name}_petal_${p + 1}`, petalGeo, matPetal);
                pet.position.set(Math.sin(pang) * 0.055 * S, -0.012 * S, Math.cos(pang) * 0.055 * S);
                pet.rotation.set(-0.22, pang, 0);
                bud.add(pet);
            }
            animGroup.add(bud);
        }
        petalGeo.dispose();
        budGeo.dispose();

        // Bioluminescent jungle berries tucked into canopy pockets
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 241 });
        const berryCoords = [
            [0.38 * L.spread * S, L.canopyBaseY + 0.14 * S, 0.24 * L.spread * S],
            [0.44 * L.spread * S, L.canopyBaseY + 0.08 * S, 0.18 * L.spread * S],
            [-0.24 * L.spread * S, L.canopyBaseY + 0.24 * S, 0.26 * L.spread * S],
            [-0.42 * L.spread * S, L.canopyBaseY + 0.16 * S, 0.08 * L.spread * S],
            [0.24 * L.spread * S, L.canopyBaseY + 0.20 * S, -0.34 * L.spread * S],
            [-0.18 * L.spread * S, L.canopyBaseY + 0.28 * S, -0.32 * L.spread * S]
        ];
        for (let bi = 0; bi < berryCoords.length; bi++) {
            const [bx, by, bz] = berryCoords[bi];
            const berry = makeMesh(`jungle_berry_${bi + 1}`, berryGeo, matGlow, false);
            berry.position.set(bx, by, bz);
            const bScale = 0.85 + (bi % 3) * 0.14;
            berry.scale.set(bScale, bScale, bScale);
            animGroup.add(berry);
        }
        berryGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.moundRz + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_jungle_shrub_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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