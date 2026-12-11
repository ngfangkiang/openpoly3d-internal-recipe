// Asset: desert_agave_rosette | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi desert agave rosette on sandstone diorama plinth with phyllotaxis succulent blades, spines, and optional flowering quiote stalk & pup offshoot.

export const meta = {
    id: 'desert_agave_rosette',
    name: 'Desert Agave Rosette',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_scatter', 'desert_flora', 'night_bloom_glow', 'equippable_sockets'],
    sceneTags: ['agave', 'succulent', 'desert', 'rosette', 'flora', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blue_weber', options: ['blue_weber', 'golden_margin', 'crimson_sunburst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        leafTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFlowerStalkAndPups: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blue Weber Hero',
            values: { colorway: 'blue_weber', accentColor: '', foliageSpread: 1.0, leafTiers: 3, hasFlowerStalkAndPups: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Rosette',
            values: { colorway: 'blue_weber', accentColor: '', foliageSpread: 0.80, leafTiers: 2, hasFlowerStalkAndPups: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Century Agave',
            values: { colorway: 'golden_margin', accentColor: '', foliageSpread: 1.25, leafTiers: 4, hasFlowerStalkAndPups: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Desert Bloom',
            values: { colorway: 'crimson_sunburst', accentColor: '#FF9E2C', foliageSpread: 1.05, leafTiers: 3, hasFlowerStalkAndPups: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Golden Crown',
            values: { colorway: 'golden_margin', accentColor: '#00E5FF', foliageSpread: 1.15, leafTiers: 4, hasFlowerStalkAndPups: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['saguaro_cactus_cluster', 'sandstone_mesa_arch', 'desert_terracotta_amphora', 'oasis_date_palm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blue_weber', 'golden_margin', 'crimson_sunburst'], 'blue_weber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const leafTiers = clampInt(options.leafTiers, 2, 4, 3);
    const hasFlowerStalkAndPups = options.hasFlowerStalkAndPups !== undefined ? Boolean(options.hasFlowerStalkAndPups) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, leafTiers, hasFlowerStalkAndPups, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blue_weber: {
            leafOuter: '#4E8C8A', leafInner: '#73B3AD', spine: '#2F201A',
            plinth: '#C99A6B', sand: '#E2C285', rock: '#A8744C',
            terracotta: '#B85D3B', stalk: '#6C8A52', glow: '#FFBE42'
        },
        golden_margin: {
            leafOuter: '#3F7D58', leafInner: '#C9BE5B', spine: '#3B2318',
            plinth: '#C29264', sand: '#E6C98F', rock: '#9E6E47',
            terracotta: '#C46842', stalk: '#7E8F4E', glow: '#FFE066'
        },
        crimson_sunburst: {
            leafOuter: '#5D7A67', leafInner: '#A84E57', spine: '#2A181B',
            plinth: '#B57B5B', sand: '#DCA979', rock: '#8C5343',
            terracotta: '#A94938', stalk: '#7B694C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blue_weber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        foliageSpread,
        leafTiers,
        rPlinth: 0.56 * S * foliageSpread,
        plinthH: 0.11 * S,
        moundH: 0.095 * S,
        rCore: 0.115 * S,
        coreH: 0.16 * S,
        baseLeafLen: 0.44 * S * foliageSpread,
        leafBaseW: 0.088 * S,
        leafThick: 0.036 * S,
        rSpine: 0.013 * S,
        spineLen: 0.068 * S,
        stalkH: 0.94 * S,
        rStalk: 0.028 * S,
        rPup: 0.145 * S
    });

    const matPlinth = makeMat('mat_desert_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.01, microKind: 'stone', aoBottom: 0.62, aoTop: 1.0
    });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matTerracotta = makeMat('mat_desert_terracotta', 'wood_natural', {
        color: pal.terracotta, roughness: 0.74, metalness: 0.03, microKind: 'stone'
    });
    const matLeafOuter = makeMat('mat_agave_leaf_outer', 'primary_surface', {
        color: pal.leafOuter, roughness: 0.46, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.42,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matLeafInner = makeMat('mat_agave_leaf_inner', 'secondary_trim', {
        color: pal.leafInner, roughness: 0.42, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.36,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05
    });
    const matSpine = makeMat('mat_agave_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.22, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.20
    });
    const matStalk = makeMat('mat_agave_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matBloomGlow = makeMat('mat_agave_bloom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.terracotta, primaryColor: '#F2D08B', accentColor: pal.leafOuter
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.10, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blue_weber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_agave_leaf_outer) matByName.mat_agave_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_agave_leaf_inner) matByName.mat_agave_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_agave_spine) matByName.mat_agave_spine.color.set(p.spine);
        if (matByName.mat_desert_plinth) matByName.mat_desert_plinth.color.set(p.plinth);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_desert_terracotta) matByName.mat_desert_terracotta.color.set(p.terracotta);
        if (matByName.mat_agave_stalk) matByName.mat_agave_stalk.color.set(p.stalk);
        if (matByName.mat_agave_bloom_glow) {
            matByName.mat_agave_bloom_glow.color.set(g);
            setDayEmissive(matByName.mat_agave_bloom_glow, g, 0.18);
            setNightEmissive(matByName.mat_agave_bloom_glow, g, 1.45);
        }
    });

    // 1. Primary Diorama Plinth & Sandy Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [L.rPlinth * 0.78, L.plinthH * 0.88],
        [0, L.plinthH * 0.86]
    ];
    const plinthMesh = markNamedPart(makeMesh('agave_sandstone_plinth', makeLatheProfile(plinthProfile, 16, null, 38), matPlinth));
    animGroup.add(plinthMesh);

    const sandMoundGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.055, freq: 2.4, scaleX: 1.0, scaleY: L.moundH / (L.rPlinth * 0.84), scaleZ: 0.98, seed: 19
    });
    const sandMound = markNamedPart(makeMesh('agave_sand_mound', sandMoundGeo, matSand));
    sandMound.position.set(0, L.plinthH * 0.82, 0);
    animGroup.add(sandMound);

    const groundY = L.plinthH + L.moundH * 0.45;

    // 2. Central Agave Heart Core (Piña) & Central Furled Spire
    const rosetteGroup = markNamedPart(makeGroup('agave_rosette_cluster'));
    rosetteGroup.position.set(0, groundY - 0.02 * S, 0);
    animGroup.add(rosetteGroup);

    const heartProfile = [
        [0, 0],
        [L.rCore * 0.82, 0.01 * S],
        [L.rCore * 1.04, L.coreH * 0.35],
        [L.rCore * 0.92, L.coreH * 0.72],
        [L.rCore * 0.56, L.coreH],
        [0, L.coreH * 1.06]
    ];
    const heartCore = markNamedPart(makeMesh('agave_heart_core', makeLatheProfile(heartProfile, 14, null, 45), matLeafInner));
    rosetteGroup.add(heartCore);

    const spireProfile = [
        [0, 0],
        [L.rCore * 0.42, 0.01 * S],
        [L.rCore * 0.36, 0.10 * S],
        [L.rCore * 0.18, 0.22 * S],
        [0.008 * S, 0.30 * S],
        [0, 0.315 * S]
    ];
    const centralSpire = markNamedPart(makeMesh('agave_central_spire', makeLatheProfile(spireProfile, 10, null, 42), matLeafInner));
    centralSpire.position.set(0, L.coreH * 0.76, 0);
    rosetteGroup.add(centralSpire);

    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rSpine, 0.006 * S],
        [L.rSpine * 0.52, L.spineLen * 0.55],
        [0, L.spineLen]
    ], 8, null, 36);

    const spireTip = makeMesh('agave_spire_spine', spineGeo, matSpine);
    spireTip.position.set(0, L.coreH * 0.76 + 0.295 * S, 0);
    rosetteGroup.add(spireTip);

    // 3. Concentric Phyllotaxis Succulent Rosette Leaves
    const leafSection = [
        [1.0, 0.14],
        [0.55, -0.08],
        [0.0, -0.18],
        [-0.55, -0.08],
        [-1.0, 0.14],
        [-0.62, -0.58],
        [0.0, -0.82],
        [0.62, -0.58]
    ];

    const toothGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0.004 * S],
        [0.005 * S, 0.020 * S],
        [0, 0.030 * S]
    ], 6, null, 34);

    const tierConfigs = [
        { count: 8, lenMul: 1.00, wMul: 1.04, tMul: 1.05, pitchDeg: 18, archY: 0.055, yStart: 0.025, rStart: 0.055, outer: true, hasTeeth: true },
        { count: 7, lenMul: 0.86, wMul: 0.94, tMul: 0.96, pitchDeg: 38, archY: 0.068, yStart: 0.048, rStart: 0.046, outer: true, hasTeeth: true },
        { count: 6, lenMul: 0.68, wMul: 0.82, tMul: 0.88, pitchDeg: 58, archY: 0.052, yStart: 0.072, rStart: 0.036, outer: false, hasTeeth: false },
        { count: 5, lenMul: 0.50, wMul: 0.68, tMul: 0.78, pitchDeg: 74, archY: 0.032, yStart: 0.095, rStart: 0.026, outer: false, hasTeeth: false }
    ];

    const activeTiers = tierConfigs.slice(0, L.leafTiers);
    const goldenOffset = 0.6180339 * Math.PI * 2;

    for (let tIdx = 0; tIdx < activeTiers.length; tIdx++) {
        const cfg = activeTiers[tIdx];
        const leafLen = L.baseLeafLen * cfg.lenMul;
        const halfW = L.leafBaseW * cfg.wMul;
        const halfT = L.leafThick * cfg.tMul;
        const pitchRad = (cfg.pitchDeg * Math.PI) / 180;

        const pathPts = [];
        for (let k = 0; k <= 4; k++) {
            const u = k / 4;
            const dist = u * leafLen;
            const curveLift = Math.sin(u * Math.PI) * cfg.archY * S - Math.pow(u, 2.2) * 0.035 * S;
            const py = Math.sin(pitchRad) * dist + curveLift;
            const pz = Math.cos(pitchRad) * dist;
            pathPts.push([0, py, pz]);
        }

        const stations = [
            { t: 0.00, profile: leafSection, scaleX: halfW * 0.78, scaleY: halfT * 1.10 },
            { t: 0.28, profile: leafSection, scaleX: halfW * 1.08, scaleY: halfT * 1.00 },
            { t: 0.62, profile: leafSection, scaleX: halfW * 0.92, scaleY: halfT * 0.76 },
            { t: 0.88, profile: leafSection, scaleX: halfW * 0.36, scaleY: halfT * 0.42 },
            { t: 1.00, profile: leafSection, scaleX: halfW * 0.08, scaleY: halfT * 0.14 }
        ];

        const leafGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: 7, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const leafMat = cfg.outer ? matLeafOuter : matLeafInner;

        const pPrev = pathPts[3];
        const pTip = pathPts[4];
        const tipDir = new THREE.Vector3(0, pTip[1] - pPrev[1], pTip[2] - pPrev[2]).normalize();
        const tipPitchX = Math.atan2(tipDir.z, tipDir.y);

        for (let i = 0; i < cfg.count; i++) {
            const yaw = (i / cfg.count) * Math.PI * 2 + tIdx * goldenOffset + (rand() - 0.5) * 0.12;
            const microTiltX = (rand() - 0.5) * 0.07;
            const microRollZ = (rand() - 0.5) * 0.06;

            const leafHolder = makeGroup(`agave_t${tIdx}_l${i}_holder`);
            leafHolder.position.set(Math.sin(yaw) * cfg.rStart * S, cfg.yStart * S, Math.cos(yaw) * cfg.rStart * S);
            leafHolder.rotation.set(microTiltX, yaw, microRollZ);
            rosetteGroup.add(leafHolder);

            const leafMesh = makeMesh(`agave_leaf_t${tIdx}_${i}`, leafGeo, leafMat);
            leafHolder.add(leafMesh);

            const termSpine = makeMesh(`agave_spine_t${tIdx}_${i}`, spineGeo, matSpine);
            termSpine.position.set(0, pTip[1] - tipDir.y * 0.015 * S, pTip[2] - tipDir.z * 0.015 * S);
            termSpine.rotation.x = tipPitchX;
            leafHolder.add(termSpine);

            if (cfg.hasTeeth && i % 2 === 0) {
                for (const uIdx of [1, 2]) {
                    const mp = pathPts[uIdx];
                    const wAt = halfW * (uIdx === 1 ? 1.02 : 0.88);
                    for (const sgn of [-1, 1]) {
                        const tooth = makeMesh(`agave_tooth_t${tIdx}_${i}_${uIdx}_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matSpine);
                        tooth.position.set(sgn * (wAt - 0.008 * S), mp[1], mp[2]);
                        tooth.rotation.z = -sgn * 1.18;
                        tooth.rotation.x = 0.25;
                        leafHolder.add(tooth);
                    }
                }
            }
        }
        leafGeo.dispose();
    }

    // 4. Asymmetric Desert Rocks & Civilization Sunburst Terracotta Plaque (Clamped Inside Plinth)
    const rockPlacements = [
        { ang: 2.35, distFrac: 0.64, r: 0.095 * S, sy: 0.68, seed: 31 },
        { ang: 2.75, distFrac: 0.72, r: 0.062 * S, sy: 0.62, seed: 47 },
        { ang: -2.15, distFrac: 0.68, r: 0.082 * S, sy: 0.74, seed: 59 },
        { ang: -0.78, distFrac: 0.70, r: 0.058 * S, sy: 0.60, seed: 73 }
    ];
    for (let ri = 0; ri < rockPlacements.length; ri++) {
        const rp = rockPlacements[ri];
        const maxDist = Math.max(0.08 * S, L.rPlinth * 0.86 - rp.r);
        const dist = Math.min(L.rPlinth * rp.distFrac, maxDist);
        const rawRock = makeSmoothBlob(rp.r, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.18, scaleY: rp.sy, scaleZ: 0.94, seed: rp.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rockMesh = makeMesh(`desert_rock_${ri + 1}`, rockGeo, matRock);
        rockMesh.position.set(Math.sin(rp.ang) * dist, groundY - 0.022 * S + rp.r * rp.sy * 0.45, Math.cos(rp.ang) * dist);
        rockMesh.rotation.set((rand() - 0.5) * 0.22, rp.ang + 0.5, (rand() - 0.5) * 0.18);
        animGroup.add(rockMesh);
        rockGeo.dispose();
    }

    const rPlaque = 0.072 * S;
    const plaqueDist = Math.min(L.rPlinth * 0.72, L.rPlinth * 0.86 - rPlaque);
    const plaqueAng = 0.46;
    const plaqueBase = markNamedPart(makeMesh(
        'desert_sunburst_medallion',
        makeLatheProfile([[0, 0], [rPlaque, 0], [rPlaque * 0.95, 0.024 * S], [0, 0.026 * S]], 14, null, 36),
        matTerracotta
    ));
    plaqueBase.position.set(Math.sin(plaqueAng) * plaqueDist, groundY - 0.012 * S, Math.cos(plaqueAng) * plaqueDist);
    plaqueBase.rotation.set(0.14, plaqueAng, -0.06);
    animGroup.add(plaqueBase);

    mountSurfaceDecal('desert_sunburst_emblem', plaqueBase, plaqueDecalMat, [rPlaque * 1.72, rPlaque * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plaqueBase
    });

    // 5. Optional Quiote Flower Stalk, Blooming Umbels, Side Pup Offshoot & Terracotta Shard
    let stalkGroup = null;
    if (hasFlowerStalkAndPups) {
        stalkGroup = markNamedPart(makeGroup('agave_quiote_stalk_group'));
        rosetteGroup.add(stalkGroup);

        const stalkPts = [
            [0, L.coreH * 0.55, 0],
            [0.018 * S, L.stalkH * 0.34, -0.012 * S],
            [-0.014 * S, L.stalkH * 0.68, 0.016 * S],
            [0.008 * S, L.stalkH, 0.006 * S]
        ];
        const stalkRadii = [L.rStalk * 1.18, L.rStalk * 0.92, L.rStalk * 0.72, L.rStalk * 0.48];
        const stalkMesh = markNamedPart(makeMesh(
            'agave_flower_stalk',
            makeTaperedTube(stalkPts, stalkRadii, 12, 10, { capEnds: true }),
            matStalk
        ));
        stalkGroup.add(stalkMesh);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rStalk * 1.38, 0.008 * S], [L.rStalk * 1.15, 0.036 * S], [0, 0.040 * S]
        ], 10, null, 36);
        for (const hFrac of [0.28, 0.52, 0.74]) {
            const collar = makeMesh(`stalk_node_bract_${Math.round(hFrac * 100)}`, collarGeo, matLeafOuter);
            collar.position.set(0, L.stalkH * hFrac, 0);
            stalkGroup.add(collar);
        }
        collarGeo.dispose();

        const bloomPadGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.56, scaleZ: 1.24, seed: 83 });
        const budGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 91 });

        const branchDefs = [
            { y: L.stalkH * 0.66, ang: 0.45, span: 0.17 * S, lift: 0.06 * S },
            { y: L.stalkH * 0.78, ang: 2.55, span: 0.15 * S, lift: 0.065 * S },
            { y: L.stalkH * 0.89, ang: -1.65, span: 0.13 * S, lift: 0.055 * S },
            { y: L.stalkH * 0.99, ang: 0.0, span: 0.012 * S, lift: 0.035 * S }
        ];
        for (let bi = 0; bi < branchDefs.length; bi++) {
            const bd = branchDefs[bi];
            const tipX = Math.sin(bd.ang) * bd.span;
            const tipY = bd.y + bd.lift;
            const tipZ = Math.cos(bd.ang) * bd.span;

            if (bd.span > 0.04 * S) {
                const bPts = [
                    [0, bd.y - 0.01 * S, 0],
                    [tipX * 0.55, bd.y + bd.lift * 0.35, tipZ * 0.55],
                    [tipX, tipY, tipZ]
                ];
                const bMesh = makeMesh(`stalk_branch_${bi + 1}`, makeTaperedTube(bPts, [L.rStalk * 0.58, L.rStalk * 0.44, L.rStalk * 0.34], 6, 8, { capEnds: true }), matStalk);
                stalkGroup.add(bMesh);
            }

            const umbelBase = makeMesh(`agave_bloom_pad_${bi + 1}`, bloomPadGeo, matStalk);
            umbelBase.position.set(tipX, tipY, tipZ);
            stalkGroup.add(umbelBase);

            for (let fi = 0; fi < 4; fi++) {
                const fa = (fi / 4) * Math.PI * 2 + bi * 0.7;
                const fr = fi === 0 ? 0 : 0.038 * S;
                const bud = makeMesh(`agave_bloom_bud_${bi + 1}_${fi + 1}`, budGeo, matBloomGlow, false);
                bud.position.set(tipX + Math.sin(fa) * fr, tipY + 0.032 * S, tipZ + Math.cos(fa) * fr);
                stalkGroup.add(bud);
            }
        }
        bloomPadGeo.dispose();
        budGeo.dispose();

        // Asymmetric Baby Pup Offshoot Rosette (Clamped Strictly Inside Plinth)
        const pupDist = Math.min(L.rPlinth * 0.62, L.rPlinth * 0.85 - L.rPup * 0.85);
        const pupAng = 1.18;
        const pupGroup = markNamedPart(makeGroup('agave_pup_offshoot'));
        pupGroup.position.set(Math.sin(pupAng) * pupDist, groundY - 0.022 * S, Math.cos(pupAng) * pupDist);
        pupGroup.rotation.set(0.06, pupAng, -0.05);
        animGroup.add(pupGroup);

        const pupCore = makeMesh('agave_pup_core', makeLatheProfile([[0, 0], [0.042 * S, 0.01 * S], [0.035 * S, 0.055 * S], [0, 0.065 * S]], 10, null, 40), matLeafInner);
        pupGroup.add(pupCore);

        const pupLeafPts = [[0, 0.01 * S, 0], [0, 0.048 * S, 0.055 * S], [0, 0.072 * S, 0.115 * S], [0, 0.088 * S, 0.155 * S]];
        const pupLeafStations = [
            { t: 0.0, profile: leafSection, scaleX: 0.032 * S, scaleY: 0.015 * S },
            { t: 0.4, profile: leafSection, scaleX: 0.038 * S, scaleY: 0.014 * S },
            { t: 0.8, profile: leafSection, scaleX: 0.020 * S, scaleY: 0.009 * S },
            { t: 1.0, profile: leafSection, scaleX: 0.005 * S, scaleY: 0.004 * S }
        ];
        const pupLeafGeo = makeLoftSurface(pupLeafPts, pupLeafStations, {
            tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        for (let pi = 0; pi < 6; pi++) {
            const pa = (pi / 6) * Math.PI * 2 + 0.3;
            const pLeaf = makeMesh(`agave_pup_leaf_${pi + 1}`, pupLeafGeo, pi % 2 === 0 ? matLeafOuter : matLeafInner);
            pLeaf.rotation.y = pa;
            pupGroup.add(pLeaf);
        }
        pupLeafGeo.dispose();

        // Half-Buried Terracotta Pot Shard on Opposite Side
        const shardDist = Math.min(L.rPlinth * 0.64, L.rPlinth * 0.84 - 0.07 * S);
        const shardAng = -1.25;
        const shardMesh = makeMesh('desert_terracotta_shard', makeCurvedPatch(0.14 * S, 0.095 * S, 0.016 * S, 5.2, 1.4, { segX: 8, segY: 6, oval: 0.35 }), matTerracotta);
        shardMesh.position.set(Math.sin(shardAng) * shardDist, groundY + 0.018 * S, Math.cos(shardAng) * shardDist);
        shardMesh.rotation.set(-0.42, shardAng + 0.6, 0.28);
        animGroup.add(shardMesh);
    } else {
        // Subtle glowing desert-dew pearls nested in the rosette heart when flower stalk is absent
        const dewGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        for (let di = 0; di < 3; di++) {
            const da = (di / 3) * Math.PI * 2 + 0.4;
            const dew = makeMesh(`agave_nectar_dew_${di + 1}`, dewGeo, matBloomGlow, false);
            dew.position.set(Math.sin(da) * 0.055 * S, L.coreH * 0.84, Math.cos(da) * 0.055 * S);
            rosetteGroup.add(dew);
        }
        dewGeo.dispose();
    }

    spineGeo.dispose();
    toothGeo.dispose();

    // 6. Standard Sockets & Colliders
    const apexY = hasFlowerStalkAndPups ? groundY + L.stalkH + 0.08 * S : groundY + L.coreH + 0.32 * S;
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, apexY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_agave_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rosetteGroup, { name: 'col_agave_rosette', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (stalkGroup) {
        addAutoCollider(stalkGroup, { name: 'col_agave_stalk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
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