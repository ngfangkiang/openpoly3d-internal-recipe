// Asset: woodland_mushroom_cluster | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'woodland_mushroom_cluster',
    name: 'Woodland Mushroom Cluster',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['mushroom', 'fungi', 'woodland', 'forest', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amanita_red', options: ['amanita_red', 'golden_chanterelle', 'twilight_morel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        mushroomCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasMossyLogAndFerns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amanita Woodland', values: { colorway: 'amanita_red', accentColor: '', clusterSpread: 1.0, mushroomCount: 5, hasMossyLogAndFerns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Forest Sprout', values: { colorway: 'golden_chanterelle', accentColor: '', clusterSpread: 0.8, mushroomCount: 3, hasMossyLogAndFerns: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Lush Fairy Ring', values: { colorway: 'amanita_red', accentColor: '', clusterSpread: 1.25, mushroomCount: 7, hasMossyLogAndFerns: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Twilight Biolume', values: { colorway: 'twilight_morel', accentColor: '#00E5FF', clusterSpread: 1.05, mushroomCount: 6, hasMossyLogAndFerns: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Golden Clump', values: { colorway: 'golden_chanterelle', accentColor: '#FF9E2C', clusterSpread: 1.2, mushroomCount: 6, hasMossyLogAndFerns: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_fern_patch', 'hollow_oak_stump', 'glowing_fairy_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amanita_red', 'golden_chanterelle', 'twilight_morel'], 'amanita_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
    const mushroomCount = clampInt(options.mushroomCount, 3, 7, 5);
    const hasMossyLogAndFerns = options.hasMossyLogAndFerns !== undefined ? Boolean(options.hasMossyLogAndFerns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, mushroomCount, hasMossyLogAndFerns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amanita_red: { cap: '#C93B4B', capEdge: '#A62938', stem: '#F3E7D3', spot: '#FFF6E5', gill: '#F5DFB8', moss: '#4E9442', soil: '#5C4636', bark: '#6E4726', stone: '#7A828E', glow: '#FF9E2C' },
        golden_chanterelle: { cap: '#E0922B', capEdge: '#BD6E18', stem: '#F4DFB0', spot: '#FFF4D4', gill: '#FAD98C', moss: '#569E45', soil: '#5E4938', bark: '#734C2A', stone: '#81868F', glow: '#FFB838' },
        twilight_morel: { cap: '#5A4988', capEdge: '#3D3063', stem: '#DFD8EB', spot: '#C8F2FF', gill: '#B7E6F5', moss: '#3B7D56', soil: '#463A3B', bark: '#523B32', stone: '#68717D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.amanita_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clusterSpread,
        mushroomCount,
        hasMossyLogAndFerns,
        rMound: 0.44 * clusterSpread * S,
        moundH: 0.11 * S,
        heroH: 0.56 * S,
        rHeroCap: 0.24 * S,
        heroCapH: 0.16 * S,
        logLen: 0.46 * clusterSpread * S,
        rLogBase: 0.088 * S,
        rLogTip: 0.064 * S
    });

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', { color: pal.moss, roughness: 0.85, metalness: 0.02 });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBark = makeMat('mat_mush_bark', 'wood_natural', { color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', { color: pal.stem, roughness: 0.56, metalness: 0.02 });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', { color: pal.cap, roughness: 0.34, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.28 });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', { color: pal.spot, roughness: 0.46, metalness: 0.02 });
    const matGills = makeMat('mat_mush_gills', 'emissive_core', {
        color: pal.gill, roughness: 0.44, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
        dayEmissive: pal.gill, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matSpore = makeMat('mat_mush_spore', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: '#2E6F40', tipColor: '#66B84B' });
    const matFern = makeMat('mat_mush_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amanita_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_bark) matByName.mat_mush_bark.color.set(p.bark);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_gills) {
            matByName.mat_mush_gills.color.set(p.gill);
            setDayEmissive(matByName.mat_mush_gills, p.gill, 0.06);
            setNightEmissive(matByName.mat_mush_gills, g, 1.15);
        }
        if (matByName.mat_mush_spore) {
            matByName.mat_mush_spore.color.set(g);
            setDayEmissive(matByName.mat_mush_spore, g, 0.24);
            setNightEmissive(matByName.mat_mush_spore, g, 1.55);
        }
    });

    const moundPts = [
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound * 1.0, L.moundH * 0.28],
        [L.rMound * 0.88, L.moundH * 0.68],
        [L.rMound * 0.56, L.moundH * 0.94],
        [0, L.moundH]
    ];
    const moundGeo = makeLatheProfile(moundPts, lodSeg(20, 12), [1.06, 1.0, 0.96]);
    const moundMesh = markNamedPart(makeMesh('woodland_earth_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const mossSpecs = [
        { name: 'moss_cushion_front', pos: [0.08 * L.clusterSpread * S, L.moundH * 0.66, 0.18 * L.clusterSpread * S], r: 0.16 * S, sx: 1.45, sy: 0.42, sz: 1.15, ry: 0.4 },
        { name: 'moss_cushion_left', pos: [-0.17 * L.clusterSpread * S, L.moundH * 0.62, 0.06 * L.clusterSpread * S], r: 0.15 * S, sx: 1.35, sy: 0.44, sz: 1.25, ry: -0.6 },
        { name: 'moss_cushion_back', pos: [0.06 * L.clusterSpread * S, L.moundH * 0.64, -0.17 * L.clusterSpread * S], r: 0.16 * S, sx: 1.5, sy: 0.40, sz: 1.1, ry: 1.1 }
    ];
    for (const ms of mossSpecs) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.09, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: Math.floor(rand() * 1000) });
        const mMesh = makeMesh(ms.name, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mMesh.rotation.y = ms.ry;
        animGroup.add(mMesh);
    }

    const pebbleSpecs = [
        { pos: [0.27 * L.clusterSpread * S, 0.048 * S, 0.19 * L.clusterSpread * S], r: 0.062 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.5 },
        { pos: [-0.26 * L.clusterSpread * S, 0.042 * S, 0.21 * L.clusterSpread * S], r: 0.052 * S, sx: 1.15, sy: 0.68, sz: 0.92, ry: 1.7 },
        { pos: [0.29 * L.clusterSpread * S, 0.045 * S, -0.14 * L.clusterSpread * S], r: 0.058 * S, sx: 1.2, sy: 0.74, sz: 1.1, ry: -0.9 },
        { pos: [-0.04 * L.clusterSpread * S, 0.036 * S, 0.31 * L.clusterSpread * S], r: 0.044 * S, sx: 1.3, sy: 0.64, sz: 0.95, ry: 0.2 }
    ];
    for (const [pi, pb] of pebbleSpecs.entries()) {
        const pGeo = bakeConvexEdgeHighlight(makeSmoothBlob(pb.r, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: 30 + pi * 17 }));
        const pMesh = makeMesh(`woodland_pebble_${pi + 1}`, pGeo, matStone);
        pMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        pMesh.rotation.y = pb.ry;
        animGroup.add(pMesh);
    }

    const capDecalMat = makeCanvasDecal('mat_mush_cap_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.48);
        grad.addColorStop(0, 'rgba(255, 246, 229, 0.34)');
        grad.addColorStop(0.55, 'rgba(255, 246, 229, 0.14)');
        grad.addColorStop(1, 'rgba(255, 246, 229, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.spot;
        const dots = [
            [0.50, 0.50, 0.068],
            [0.34, 0.40, 0.052], [0.66, 0.42, 0.048], [0.52, 0.29, 0.044],
            [0.37, 0.64, 0.050], [0.64, 0.62, 0.046], [0.49, 0.72, 0.040]
        ];
        for (const [dx, dy, dr] of dots) {
            ctx2d.beginPath();
            ctx2d.arc(dx * w, dy * h, dr * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.02 });

    function buildMushroom(idx, spec) {
        const mGrp = makeGroup(`mushroom_unit_${idx}`);
        const baseY = L.moundH * 0.52;
        const leanX = spec.leanX * S;
        const leanZ = spec.leanZ * S;
        const stemH = spec.stemH * S;
        const rStemBot = spec.rStemBot * S;
        const rStemTop = spec.rStemTop * S;
        const rCap = spec.rCap * S;
        const capH = spec.capH * S;

        const stemPts = [
            [spec.x, baseY - 0.015 * S, spec.z],
            [spec.x + leanX * 0.22, baseY + stemH * 0.32, spec.z + leanZ * 0.22],
            [spec.x + leanX * 0.65, baseY + stemH * 0.68, spec.z + leanZ * 0.65],
            [spec.x + leanX, baseY + stemH + capH * 0.10, spec.z + leanZ]
        ];
        const stemRadii = [rStemBot * 1.24, rStemBot * 0.96, rStemTop * 1.04, rStemTop * 0.92];
        const stemGeo = makeTaperedTube(stemPts, stemRadii, lodSeg(12, 8), lodSeg(12, 8), { capEnds: true });
        const stemMesh = makeMesh(`mushroom_stem_${idx}`, stemGeo, matStem);
        if (idx === 1) markNamedPart(stemMesh);
        mGrp.add(stemMesh);

        if (spec.hasRing) {
            const ringY = baseY + stemH * 0.68;
            const ringX = spec.x + leanX * 0.65;
            const ringZ = spec.z + leanZ * 0.65;
            const rIn = rStemTop * 0.82;
            const rOut = rStemTop * 1.62;
            const ringPts = [
                [0, 0.028 * S],
                [rIn, 0.028 * S],
                [rOut * 0.94, 0.014 * S],
                [rOut, -0.012 * S],
                [rOut * 0.88, -0.022 * S],
                [rIn, -0.008 * S],
                [0, -0.008 * S]
            ];
            const ringMesh = makeMesh(`mushroom_ring_${idx}`, makeLatheProfile(ringPts, lodSeg(16, 10)), matSpot);
            ringMesh.position.set(ringX, ringY, ringZ);
            ringMesh.rotation.set(leanZ * 1.2, 0, -leanX * 1.2);
            mGrp.add(ringMesh);
        }

        const capHost = makeGroup(`mushroom_cap_host_${idx}`);
        const capOriginY = baseY + stemH;
        capHost.position.set(spec.x + leanX, capOriginY, spec.z + leanZ);
        capHost.rotation.set(spec.tiltX, spec.rotY, spec.tiltZ);
        mGrp.add(capHost);

        const capPts = [
            [0, capH * 0.18],
            [rCap * 0.82, capH * 0.04],
            [rCap * 0.95, 0],
            [rCap * 1.0, capH * 0.12],
            [rCap * 0.92, capH * 0.38],
            [rCap * 0.68, capH * 0.72],
            [rCap * 0.36, capH * 0.94],
            [0, capH]
        ];
        const capMesh = makeMesh(`mushroom_cap_${idx}`, makeLatheProfile(capPts, lodSeg(22, 14)), matCap);
        if (idx <= 3) markNamedPart(capMesh);
        capHost.add(capMesh);

        const gillPts = [
            [0, capH * 0.015],
            [rCap * 0.42, capH * 0.01],
            [rCap * 0.76, capH * 0.025],
            [rCap * 0.66, capH * 0.095],
            [0, capH * 0.125]
        ];
        const gillMesh = makeMesh(`mushroom_gills_${idx}`, makeLatheProfile(gillPts, lodSeg(18, 12)), matGills);
        capHost.add(gillMesh);

        const spotCount = spec.spotCount;
        const spotRing = [
            { u: 0.44, rFrac: 0.88, yFrac: 0.44, tilt: 1.05 },
            { u: 0.68, rFrac: 0.68, yFrac: 0.72, tilt: 0.62 }
        ];
        for (let si = 0; si < spotCount; si++) {
            const tier = si % 2 === 0 ? spotRing[0] : spotRing[1];
            const ang = (si / spotCount) * Math.PI * 2 + idx * 0.7;
            const sr = rCap * tier.rFrac - 0.004 * S;
            const sy = capH * tier.yFrac;
            const rSpot = rCap * (si % 2 === 0 ? 0.145 : 0.125);
            const sGeo = makeSmoothBlob(rSpot, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: idx * 31 + si * 7 });
            const sMesh = makeMesh(`mushroom_spot_${idx}_${si + 1}`, sGeo, matSpot);
            sMesh.position.set(Math.cos(ang) * sr, sy, Math.sin(ang) * sr);
            sMesh.rotation.set(Math.sin(ang) * tier.tilt, -ang, -Math.cos(ang) * tier.tilt);
            capHost.add(sMesh);
        }

        if (idx === 1) {
            mountSurfaceDecal('hero_cap_crown_decal', capMesh, capDecalMat, [rCap * 1.25, rCap * 1.25], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: capHost
            });
        }

        animGroup.add(mGrp);
        return { topPos: [spec.x + leanX, capOriginY + capH, spec.z + leanZ] };
    }

    const sp = L.clusterSpread;
    const allMushrooms = [
        { x: 0.02 * sp * S, z: 0.02 * sp * S, stemH: 0.40, rStemBot: 0.056, rStemTop: 0.036, rCap: 0.24, capH: 0.16, leanX: 0.045, leanZ: 0.025, tiltX: 0.08, rotY: 0.3, tiltZ: -0.12, hasRing: true, spotCount: 6 },
        { x: -0.18 * sp * S, z: 0.11 * sp * S, stemH: 0.27, rStemBot: 0.042, rStemTop: 0.028, rCap: 0.165, capH: 0.115, leanX: -0.055, leanZ: 0.04, tiltX: 0.14, rotY: 1.4, tiltZ: 0.18, hasRing: true, spotCount: 5 },
        { x: 0.19 * sp * S, z: 0.09 * sp * S, stemH: 0.23, rStemBot: 0.036, rStemTop: 0.024, rCap: 0.14, capH: 0.10, leanX: 0.05, leanZ: 0.035, tiltX: 0.12, rotY: 2.5, tiltZ: -0.16, hasRing: false, spotCount: 4 },
        { x: 0.16 * sp * S, z: -0.16 * sp * S, stemH: 0.30, rStemBot: 0.040, rStemTop: 0.027, rCap: 0.155, capH: 0.11, leanX: 0.045, leanZ: -0.045, tiltX: -0.14, rotY: -0.8, tiltZ: -0.12, hasRing: false, spotCount: 4 },
        { x: -0.08 * sp * S, z: 0.24 * sp * S, stemH: 0.15, rStemBot: 0.028, rStemTop: 0.020, rCap: 0.105, capH: 0.078, leanX: -0.025, leanZ: 0.04, tiltX: 0.18, rotY: 0.9, tiltZ: 0.08, hasRing: false, spotCount: 4 },
        { x: 0.27 * sp * S, z: -0.03 * sp * S, stemH: 0.17, rStemBot: 0.030, rStemTop: 0.021, rCap: 0.112, capH: 0.082, leanX: 0.045, leanZ: 0.01, tiltX: 0.05, rotY: 2.1, tiltZ: -0.18, hasRing: false, spotCount: 4 },
        { x: -0.25 * sp * S, z: -0.05 * sp * S, stemH: 0.19, rStemBot: 0.031, rStemTop: 0.022, rCap: 0.118, capH: 0.086, leanX: -0.045, leanZ: -0.015, tiltX: -0.06, rotY: -1.6, tiltZ: 0.16, hasRing: false, spotCount: 4 }
    ];

    let heroTopPos = [0, L.heroH, 0];
    for (let i = 0; i < L.mushroomCount; i++) {
        const res = buildMushroom(i + 1, allMushrooms[i]);
        if (i === 0) heroTopPos = res.topPos;
    }

    if (L.hasMossyLogAndFerns) {
        const logPts = [
            [-0.30 * sp * S, L.moundH * 0.58 + 0.03 * S, -0.06 * sp * S],
            [-0.22 * sp * S, L.moundH * 0.72 + 0.045 * S, -0.19 * sp * S],
            [-0.08 * sp * S, L.moundH * 0.76 + 0.04 * S, -0.26 * sp * S],
            [0.08 * sp * S, L.moundH * 0.62 + 0.025 * S, -0.27 * sp * S]
        ];
        const logGeo = makeTaperedTube(logPts, [L.rLogBase, L.rLogBase * 0.94, L.rLogTip * 1.08, L.rLogTip], lodSeg(14, 8), lodSeg(12, 8), { capEnds: true });
        const logMesh = markNamedPart(makeMesh('mossy_nurse_log', logGeo, matBark));
        animGroup.add(logMesh);

        const shelfSpecs = [
            { pos: [-0.24 * sp * S, L.moundH * 0.85 + 0.05 * S, -0.15 * sp * S], r: 0.068 * S, ry: 0.55 },
            { pos: [-0.14 * sp * S, L.moundH * 0.90 + 0.055 * S, -0.23 * sp * S], r: 0.056 * S, ry: 0.22 }
        ];
        for (const [si, sh] of shelfSpecs.entries()) {
            const shGeo = makeSmoothBlob(sh.r, { wSeg: lodSeg(10, 6), hSeg: lodSeg(6, 5), amp: 0.07, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05, seed: 80 + si * 13 });
            const shMesh = makeMesh(`log_bracket_fungus_${si + 1}`, shGeo, matCap);
            shMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            shMesh.rotation.y = sh.ry;
            animGroup.add(shMesh);
        }

        const fernSpecs = [
            { pos: [-0.26 * sp * S, L.moundH * 0.52, -0.20 * sp * S], w: 0.14 * S, h: 0.24 * S, ry: 0.4 },
            { pos: [0.02 * sp * S, L.moundH * 0.55, -0.30 * sp * S], w: 0.13 * S, h: 0.22 * S, ry: 1.6 },
            { pos: [0.24 * sp * S, L.moundH * 0.48, -0.19 * sp * S], w: 0.12 * S, h: 0.19 * S, ry: -0.8 },
            { pos: [-0.28 * sp * S, L.moundH * 0.45, 0.08 * sp * S], w: 0.11 * S, h: 0.17 * S, ry: 2.3 }
        ];
        for (const [fi, fn] of fernSpecs.entries()) {
            const fMesh = makeGroundFoliageClump(`woodland_fern_${fi + 1}`, matFern, { blades: 5, width: fn.w, height: fn.h, tiltDeg: 34 });
            fMesh.position.set(fn.pos[0], fn.pos[1], fn.pos[2]);
            fMesh.rotation.y = fn.ry;
            if (fi === 0) markNamedPart(fMesh);
            animGroup.add(fMesh);
        }
    }

    const sporeSpecs = [
        [0.09 * sp * S, L.moundH * 0.72, 0.20 * sp * S, 0.068 * S],
        [-0.12 * sp * S, L.moundH * 0.74, -0.08 * sp * S, 0.075 * S],
        [0.14 * sp * S, L.moundH * 0.70, -0.05 * sp * S, 0.062 * S]
    ];
    for (const [bi, [bx, by, bz, bh]] of sporeSpecs.entries()) {
        makeStrutBetween(`spore_stalk_${bi + 1}`, [bx, by - 0.015 * S, bz], [bx, by + bh, bz], [0.007 * S, 0.004 * S], matStem, { parent: animGroup, embed: 0.01 * S });
        const budGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 120 + bi });
        const budMesh = makeMesh(`spore_bud_${bi + 1}`, budGeo, matSpore, false);
        budMesh.position.set(bx, by + bh + 0.012 * S, bz);
        animGroup.add(budMesh);
    }

    addSocket('tile_center', animGroup, [heroTopPos[0], heroTopPos[1], heroTopPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.4, L.rMound + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mushroom_cluster', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}