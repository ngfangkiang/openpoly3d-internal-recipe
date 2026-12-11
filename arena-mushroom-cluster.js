// Asset: arena_mushroom_cluster | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized arena mushroom cluster with tiered caps, raised spots, mossy stones, and bioluminescent night spores.

export const meta = {
    id: 'arena_mushroom_cluster',
    name: 'Arena Mushroom Cluster',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_night', 'arena_cover'],
    sceneTags: ['mushroom', 'cluster', 'arena', 'fungi', 'nature', 'scatter', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_toadstool', options: ['crimson_toadstool', 'arcane_violet', 'emerald_mycelium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        clusterCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasSporeLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Arena Cluster',
            values: { colorway: 'crimson_toadstool', accentColor: '', capSpread: 1.0, clusterCount: 4, hasSporeLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout Patch',
            values: { colorway: 'crimson_toadstool', accentColor: '', capSpread: 0.8, clusterCount: 2, hasSporeLanterns: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Arcane Grove',
            values: { colorway: 'arcane_violet', accentColor: '', capSpread: 1.25, clusterCount: 5, hasSporeLanterns: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bloom',
            values: { colorway: 'arcane_violet', accentColor: '#00E5FF', capSpread: 1.05, clusterCount: 4, hasSporeLanterns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Emerald Canopy',
            values: { colorway: 'emerald_mycelium', accentColor: '#FF9E2C', capSpread: 1.2, clusterCount: 3, hasSporeLanterns: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['arena_mossy_boulder_pack', 'arena_glowing_crystal_spire', 'arena_fallen_log_cover', 'arena_runic_healing_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_toadstool', 'arcane_violet', 'emerald_mycelium'], 'crimson_toadstool');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const clusterCount = clampInt(options.clusterCount, 2, 5, 4);
    const hasSporeLanterns = options.hasSporeLanterns !== undefined ? Boolean(options.hasSporeLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, clusterCount, hasSporeLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_toadstool: {
            cap: '#C93B4B', capSub: '#D8534E', spot: '#FFF4E0', stem: '#EFE2CB',
            gill: '#F6D8AE', moss: '#4E9A44', soil: '#5A4332', stone: '#767E8A', glow: '#FF9E2C'
        },
        arcane_violet: {
            cap: '#6E46B8', capSub: '#8658CC', spot: '#E6F7FF', stem: '#DFDAF0',
            gill: '#A9D6FF', moss: '#3B8A72', soil: '#463E52', stone: '#687082', glow: '#00E5FF'
        },
        emerald_mycelium: {
            cap: '#2E8B57', capSub: '#3FA468', spot: '#F7F3D2', stem: '#E8E3CE',
            gill: '#CBE8A6', moss: '#56A846', soil: '#4F4230', stone: '#707A74', glow: '#88FF4D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_toadstool;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        capSpread,
        clusterCount,
        moundRx: 0.90 * S,
        moundRz: 0.82 * S,
        moundH: 0.22 * S,
        heroX: -0.09 * S,
        heroZ: -0.06 * S,
        heroStemH: 1.08 * S,
        rHeroBase: 0.175 * S,
        rHeroMid: 0.118 * S,
        rHeroTop: 0.132 * S,
        rHeroCap: 0.48 * S * capSpread,
        heroCapH: 0.34 * S,
        rSpotBase: 0.068 * S * capSpread
    });

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, aoBottom: 0.56
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', aoBottom: 0.60
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.62
    });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.52, metalness: 0.02, microKind: roleProfile.primaryMicroKind || 'bark', aoBottom: 0.64
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.38, metalness: 0.04, clearcoat: 0.26, clearcoatRoughness: 0.32, aoBottom: 0.66
    });
    const matCapSub = makeMat('mat_mush_cap_sub', 'primary_surface', {
        color: pal.capSub, roughness: 0.40, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.34, aoBottom: 0.66
    });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.44, metalness: 0.02, aoBottom: 0.72
    });
    const matGill = makeMat('mat_mush_gill', 'emissive_core', {
        color: pal.gill, roughness: 0.34, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matSporeGlow = makeMat('mat_mush_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHardware = makeMat('mat_mush_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: '#2E6F40', tipColor: '#6CC056' });
    const matFern = makeMat('mat_mush_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_toadstool;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_cap_sub) matByName.mat_mush_cap_sub.color.set(p.capSub);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_gill) {
            matByName.mat_mush_gill.color.set(p.gill);
            setDayEmissive(matByName.mat_mush_gill, g, 0.12);
            setNightEmissive(matByName.mat_mush_gill, g, 1.15);
        }
        if (matByName.mat_mush_spore_glow) {
            matByName.mat_mush_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_mush_spore_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('cluster_base_group');
    animGroup.add(baseGroup);

    const moundProfile = [
        [0, 0],
        [L.moundRx * 0.96, 0],
        [L.moundRx, L.moundH * 0.28],
        [L.moundRx * 0.94, L.moundH * 0.66],
        [L.moundRx * 0.78, L.moundH * 0.92],
        [L.moundRx * 0.42, L.moundH],
        [0, L.moundH]
    ];
    const moundGeo = makeLatheProfile(moundProfile, lodSeg(22, 12), [1.0, 1.0, L.moundRz / L.moundRx], 50);
    const moundMesh = markNamedPart(makeMesh('arena_earth_mound', moundGeo, matSoil));
    moundMesh.position.set(0, 0, 0);
    baseGroup.add(moundMesh);

    const mossCushionGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.25 });
    for (const [mi, mx, mz, ry, sc] of [
        [1, -0.22 * S, -0.14 * S, 0.4, 1.15],
        [2, 0.28 * S, 0.16 * S, 1.8, 0.95],
        [3, -0.34 * S, 0.24 * S, 2.7, 0.80],
        [4, 0.24 * S, -0.28 * S, 0.9, 0.85]
    ]) {
        const moss = makeMesh(`arena_moss_pad_${mi}`, mossCushionGeo, matMoss);
        moss.position.set(mx, L.moundH * 0.84, mz);
        moss.rotation.y = ry;
        moss.scale.setScalar(sc);
        baseGroup.add(moss);
    }
    mossCushionGeo.dispose();

    const stoneConfigs = [
        { id: 1, x: 0.64 * S, z: 0.44 * S, r: 0.18 * S, sx: 1.25, sy: 0.76, sz: 0.98, ry: 0.5 },
        { id: 2, x: -0.66 * S, z: 0.40 * S, r: 0.16 * S, sx: 1.15, sy: 0.72, sz: 1.08, ry: 1.9 },
        { id: 3, x: 0.62 * S, z: -0.46 * S, r: 0.19 * S, sx: 1.30, sy: 0.80, sz: 0.92, ry: 2.6 },
        { id: 4, x: -0.62 * S, z: -0.44 * S, r: 0.17 * S, sx: 1.18, sy: 0.74, sz: 1.10, ry: 1.1 }
    ];
    for (const st of stoneConfigs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(st.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: 10 + st.id
        })));
        const sMesh = makeMesh(`arena_border_stone_${st.id}`, sGeo, matStone);
        sMesh.position.set(st.x, st.r * st.sy * 0.72 + 0.015 * S, st.z);
        sMesh.rotation.set((rand() - 0.5) * 0.08, st.ry, (rand() - 0.5) * 0.08);
        baseGroup.add(sMesh);
    }

    const buildMushroomUnit = (spec) => {
        const {
            tag, baseX, baseZ, stemH, leanX, leanZ,
            rStemBase, rStemMid, rStemTop, rCap, capH,
            capMat, isHero, spotCount
        } = spec;

        const mGroup = makeGroup(`mushroom_${tag}_group`);
        animGroup.add(mGroup);

        const yRoot = L.moundH * 0.68;
        const p0 = [baseX, yRoot, baseZ];
        const p1 = [baseX + leanX * 0.35, yRoot + stemH * 0.36, baseZ + leanZ * 0.35];
        const p2 = [baseX + leanX * 0.82, yRoot + stemH * 0.72, baseZ + leanZ * 0.82];
        const p3 = [baseX + leanX, yRoot + stemH, baseZ + leanZ];

        const stemGeo = makeTaperedTube([p0, p1, p2, p3], [rStemBase, rStemMid, rStemMid * 0.92, rStemTop], {
            tubularSeg: lodSeg(isHero ? 14 : 10, 8),
            radialSeg: lodSeg(isHero ? 12 : 9, 7),
            capEnds: true
        });
        const stemMesh = makeMesh(`mush_stem_${tag}`, stemGeo, matStem);
        if (isHero) markNamedPart(stemMesh);
        mGroup.add(stemMesh);

        if (isHero) {
            const annProfile = [
                [0, 0],
                [rStemMid * 1.15, 0],
                [rStemMid * 1.48, 0.032 * S],
                [rStemMid * 1.38, 0.068 * S],
                [rStemMid * 1.05, 0.092 * S],
                [0, 0.092 * S]
            ];
            const annGeo = makeLatheProfile(annProfile, lodSeg(16, 10), null, 45);
            const annMesh = markNamedPart(makeMesh('mush_hero_annulus', annGeo, matSpot));
            annMesh.position.set(
                baseX + leanX * 0.76,
                yRoot + stemH * 0.68,
                baseZ + leanZ * 0.76
            );
            annMesh.rotation.set(leanZ * 0.35, 0, -leanX * 0.35);
            mGroup.add(annMesh);

            for (const [sfi, sfAng, sfY, sfScale] of [[1, 2.35, 0.34, 1.0], [2, 2.95, 0.48, 0.78]]) {
                const shelfGeo = makeSmoothBlob(0.11 * S * sfScale, {
                    wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.10
                });
                const shelf = makeMesh(`mush_hero_shelf_${sfi}`, shelfGeo, matCapSub);
                const sx = baseX + leanX * sfY + Math.cos(sfAng) * rStemMid * 1.05;
                const sz = baseZ + leanZ * sfY + Math.sin(sfAng) * rStemMid * 1.05;
                shelf.position.set(sx, yRoot + stemH * sfY, sz);
                shelf.rotation.set(0.08, -sfAng, 0.10);
                mGroup.add(shelf);
            }
        }

        const capPivotGroup = makeGroup(`mush_cap_frame_${tag}`);
        capPivotGroup.position.set(p3[0], p3[1] - 0.035 * S, p3[2]);
        const tiltX = Math.atan2(leanZ, stemH) * 0.55;
        const tiltZ = -Math.atan2(leanX, stemH) * 0.55;
        capPivotGroup.rotation.set(tiltX, (rand() - 0.5) * 0.35, tiltZ);
        mGroup.add(capPivotGroup);

        const gillH = capH * 0.24;
        const gillProfile = [
            [0, -gillH * 0.25],
            [rStemTop * 0.92, -gillH * 0.25],
            [rCap * 0.48, -gillH * 0.06],
            [rCap * 0.84, gillH * 0.30],
            [rCap * 0.88, gillH * 0.58],
            [0, gillH * 0.58]
        ];
        const gillGeo = makeLatheProfile(gillProfile, lodSeg(isHero ? 18 : 14, 10), null, 45);
        const gillMesh = makeMesh(`mush_gill_${tag}`, gillGeo, matGill);
        if (isHero) markNamedPart(gillMesh);
        capPivotGroup.add(gillMesh);

        const capProfile = [
            [0, gillH * 0.42],
            [rCap * 0.86, gillH * 0.40],
            [rCap * 1.00, capH * 0.18],
            [rCap * 0.98, capH * 0.42],
            [rCap * 0.84, capH * 0.70],
            [rCap * 0.56, capH * 0.91],
            [rCap * 0.24, capH * 0.99],
            [0, capH]
        ];
        const capGeo = makeLatheProfile(capProfile, lodSeg(isHero ? 24 : 16, 12), null, 55);
        const capMesh = makeMesh(`mush_cap_${tag}`, capGeo, capMat);
        if (isHero) markNamedPart(capMesh);
        capPivotGroup.add(capMesh);

        const rSpot = isHero ? L.rSpotBase : rCap * 0.145;
        const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.15, scaleY: 0.38, scaleZ: 1.05 });
        const goldenAngle = 2.39996;
        for (let k = 0; k < spotCount; k++) {
            const frac = (k + 0.5) / spotCount;
            const ringU = 0.24 + frac * 0.62;
            const ang = k * goldenAngle + (isHero ? 0.3 : 1.1);
            const radialDist = rCap * Math.sin(ringU * Math.PI * 0.48) * 0.95;
            const domeY = capH * (0.20 + 0.80 * Math.cos(ringU * Math.PI * 0.48));
            const spotScale = isHero ? (1.15 - frac * 0.38) : (1.0 - frac * 0.28);

            const spot = makeMesh(`mush_spot_${tag}_${k + 1}`, spotGeo, matSpot);
            const sx = Math.cos(ang) * radialDist;
            const sz = Math.sin(ang) * radialDist;
            const nx = Math.cos(ang) * Math.sin(ringU * Math.PI * 0.46);
            const ny = Math.cos(ringU * Math.PI * 0.46);
            const nz = Math.sin(ang) * Math.sin(ringU * Math.PI * 0.46);
            const embed = rSpot * 0.12;
            spot.position.set(sx - nx * embed, domeY - ny * embed, sz - nz * embed);
            spot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz).normalize());
            spot.scale.setScalar(spotScale);
            capPivotGroup.add(spot);
        }
        spotGeo.dispose();

        return {
            group: mGroup,
            apexWorld: [
                p3[0] + Math.sin(-tiltZ) * capH,
                p3[1] - 0.035 * S + capH,
                p3[2] + Math.sin(tiltX) * capH
            ]
        };
    };

    const heroRes = buildMushroomUnit({
        tag: 'hero',
        baseX: L.heroX, baseZ: L.heroZ,
        stemH: L.heroStemH,
        leanX: 0.09 * S, leanZ: 0.06 * S,
        rStemBase: L.rHeroBase, rStemMid: L.rHeroMid, rStemTop: L.rHeroTop,
        rCap: L.rHeroCap, capH: L.heroCapH,
        capMat: matCap, isHero: true, spotCount: 8
    });

    const satSpecs = [
        {
            tag: 'sat_fr', baseX: 0.36 * S, baseZ: 0.24 * S,
            stemH: 0.66 * S, leanX: 0.11 * S, leanZ: 0.08 * S,
            rStemBase: 0.115 * S, rStemMid: 0.078 * S, rStemTop: 0.088 * S,
            rCap: 0.29 * S * capSpread, capH: 0.22 * S, capMat: matCapSub, isHero: false, spotCount: 5
        },
        {
            tag: 'sat_br', baseX: 0.33 * S, baseZ: -0.32 * S,
            stemH: 0.54 * S, leanX: 0.10 * S, leanZ: -0.09 * S,
            rStemBase: 0.100 * S, rStemMid: 0.068 * S, rStemTop: 0.076 * S,
            rCap: 0.24 * S * capSpread, capH: 0.19 * S, capMat: matCap, isHero: false, spotCount: 4
        },
        {
            tag: 'sat_fl', baseX: -0.44 * S, baseZ: 0.26 * S,
            stemH: 0.44 * S, leanX: -0.09 * S, leanZ: 0.08 * S,
            rStemBase: 0.088 * S, rStemMid: 0.058 * S, rStemTop: 0.066 * S,
            rCap: 0.20 * S * capSpread, capH: 0.16 * S, capMat: matCapSub, isHero: false, spotCount: 4
        },
        {
            tag: 'sat_bl', baseX: -0.42 * S, baseZ: -0.34 * S,
            stemH: 0.36 * S, leanX: -0.08 * S, leanZ: -0.07 * S,
            rStemBase: 0.076 * S, rStemMid: 0.052 * S, rStemTop: 0.058 * S,
            rCap: 0.17 * S * capSpread, capH: 0.14 * S, capMat: matCap, isHero: false, spotCount: 3
        },
        {
            tag: 'sat_fc', baseX: 0.03 * S, baseZ: 0.45 * S,
            stemH: 0.28 * S, leanX: 0.02 * S, leanZ: 0.07 * S,
            rStemBase: 0.064 * S, rStemMid: 0.044 * S, rStemTop: 0.050 * S,
            rCap: 0.135 * S * capSpread, capH: 0.115 * S, capMat: matCapSub, isHero: false, spotCount: 3
        }
    ];

    for (let i = 0; i < clusterCount; i++) {
        buildMushroomUnit(satSpecs[i]);
    }

    for (const [fi, fx, fz, ry, sc] of [
        [1, -0.26 * S, 0.50 * S, 0.4, 1.0],
        [2, 0.48 * S, -0.04 * S, 2.1, 0.92],
        [3, -0.52 * S, -0.06 * S, 3.8, 0.88]
    ]) {
        const fern = makeGroundFoliageClump(`arena_fern_clump_${fi}`, matFern, {
            blades: 5, width: 0.22 * S * sc, height: 0.24 * S * sc, tiltDeg: 34
        });
        fern.position.set(fx, L.moundH * 0.72, fz);
        fern.rotation.y = ry;
        animGroup.add(fern);
    }

    if (hasSporeLanterns) {
        const runeMarker = markNamedPart(makeMesh(
            'arena_rune_marker',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.40 * S, 0.14 * S, 0.035 * S, 2, 2.5, 0.86)),
            matStone
        ));
        runeMarker.position.set(-0.24 * S, L.moundH + 0.15 * S, 0.54 * S);
        runeMarker.rotation.set(-0.08, -0.28, 0.04);
        animGroup.add(runeMarker);

        const collarRing = makeMesh(
            'arena_rune_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.285 * S, 0.055 * S, 0.165 * S, 0.016 * S, 2, 2.5)),
            matHardware
        );
        collarRing.position.set(0, -0.13 * S, 0);
        runeMarker.add(collarRing);

        const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#232830';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = w * 0.055;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.68, h * 0.62);
            ctx2d.lineTo(w * 0.32, h * 0.62);
            ctx2d.closePath();
            ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('arena_rune_emblem', runeMarker, runeDecalMat, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S
        });

        const bulbProfile = [
            [0, 0],
            [0.022 * S, 0.015 * S],
            [0.052 * S, 0.055 * S],
            [0.048 * S, 0.095 * S],
            [0.024 * S, 0.125 * S],
            [0, 0.135 * S]
        ];
        const bulbGeo = makeLatheProfile(bulbProfile, lodSeg(12, 8), null, 45);
        const podConfigs = [
            { id: 1, x0: 0.14 * S, z0: 0.16 * S, x1: 0.28 * S, y1: 0.64 * S, z1: 0.48 * S },
            { id: 2, x0: -0.22 * S, z0: -0.14 * S, x1: -0.48 * S, y1: 0.72 * S, z1: -0.22 * S },
            { id: 3, x0: 0.16 * S, z0: -0.20 * S, x1: 0.44 * S, y1: 0.66 * S, z1: -0.46 * S }
        ];
        for (const pc of podConfigs) {
            const tendrilPts = [
                [pc.x0, L.moundH * 0.72, pc.z0],
                [(pc.x0 + pc.x1) * 0.48, pc.y1 * 0.72, (pc.z0 + pc.z1) * 0.48],
                [pc.x1, pc.y1, pc.z1]
            ];
            const tendrilGeo = makeTaperedTube(tendrilPts, [0.024 * S, 0.015 * S, 0.011 * S], {
                tubularSeg: lodSeg(10, 6), radialSeg: 7, capEnds: true
            });
            const tendril = makeMesh(`spore_tendril_${pc.id}`, tendrilGeo, matStem);
            const bulb = makeMesh(`spore_bulb_${pc.id}`, bulbGeo, matSporeGlow);
            bulb.position.set(pc.x1, pc.y1 - 0.012 * S, pc.z1);
            bulb.rotation.set((pc.z1 - pc.z0) * 0.35, 0, -(pc.x1 - pc.x0) * 0.35);
            animGroup.add(tendril, bulb);
        }
        bulbGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.moundRz + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, heroRes.apexWorld, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_cluster_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroRes.group, { name: 'col_cluster_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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