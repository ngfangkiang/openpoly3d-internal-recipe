// Asset: clover_patch | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Clover Patch: layered soil & moss mound, sculpted 3D heart-leaf clover clumps, hero 4-leaf lucky clover, blossoms & glowing dewdrops.
export const meta = {
    id: 'clover_patch',
    name: 'Clover Patch',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'foliage_cluster', 'equippable_sockets'],
    sceneTags: ['clover', 'foliage', 'nature', 'meadow', 'ground_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'emerald_dew', 'golden_clover'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        patchRadius: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.05 },
        clumpCount: { type: 'integer', group: 'structure', default: 12, min: 7, max: 18, step: 1 },
        hasLuckyCloverAndBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Patch',
            values: { season: 'spring_meadow', accentColor: '', patchRadius: 0.52, clumpCount: 12, hasLuckyCloverAndBlooms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Sprout Tuft',
            values: { season: 'spring_meadow', accentColor: '', patchRadius: 0.38, clumpCount: 7, hasLuckyCloverAndBlooms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Lush Emerald Cluster',
            values: { season: 'emerald_dew', accentColor: '', patchRadius: 0.68, clumpCount: 18, hasLuckyCloverAndBlooms: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Dewy Patch',
            values: { season: 'emerald_dew', accentColor: '#7CFF8A', patchRadius: 0.56, clumpCount: 14, hasLuckyCloverAndBlooms: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Autumn Golden Meadow',
            values: { season: 'golden_clover', accentColor: '#FF8FA3', patchRadius: 0.62, clumpCount: 10, hasLuckyCloverAndBlooms: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'wildflower_tuft', 'forest_mushroom_ring', 'wooden_garden_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'emerald_dew', 'golden_clover'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const patchRadius = clamp(options.patchRadius, 0.38, 0.68, 0.52);
    const clumpCount = clampInt(options.clumpCount, 7, 18, 12);
    const hasLuckyCloverAndBlooms = options.hasLuckyCloverAndBlooms !== undefined ? Boolean(options.hasLuckyCloverAndBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, patchRadius, clumpCount, hasLuckyCloverAndBlooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#5E4632', moss: '#4A8C3B', stem: '#3D7A33',
            leafMain: '#4EA842', leafBright: '#6EC852', pebble: '#7D858E',
            blossom: '#FFF5E8', dewGlow: '#8BFF9E', mushroomCap: '#D84E4E'
        },
        emerald_dew: {
            soil: '#4B3A2C', moss: '#357338', stem: '#2C6332',
            leafMain: '#389448', leafBright: '#58BD66', pebble: '#6F7982',
            blossom: '#F2FFF5', dewGlow: '#52FFD8', mushroomCap: '#E06848'
        },
        golden_clover: {
            soil: '#664B33', moss: '#6B8B38', stem: '#5B7630',
            leafMain: '#84A83E', leafBright: '#B8C44C', pebble: '#8A8378',
            blossom: '#FFE6C7', dewGlow: '#FFCA58', mushroomCap: '#C85A38'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const glowHex = resolveHex(accentColor, pal.dewGlow);

    const L = strictLayout({
        S,
        rPatch: patchRadius * S,
        moundH: 0.095 * S,
        mossH: 0.068 * S,
        stemMinH: 0.11 * S,
        stemMaxH: 0.21 * S,
        rStem: 0.0085 * S,
        leafLen: 0.088 * S,
        leafWid: 0.082 * S,
        leafThick: 0.0085 * S,
        luckyH: 0.285 * S,
        luckyLeafLen: 0.105 * S,
        luckyLeafWid: 0.096 * S,
        clumpCount,
        hasLuckyCloverAndBlooms: hasLuckyCloverAndBlooms ? 1 : 0
    });

    const matSoil = makeMat('mat_clover_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPebble = makeMat('mat_clover_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matMoss = makeMat('mat_clover_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_clover_stem', 'secondary_trim', {
        color: pal.stem, roughness: 0.62, metalness: 0.02, microKind: 'bark'
    });
    const matLeafMain = makeMat('mat_clover_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matLeafBright = makeMat('mat_clover_leaf_bright', 'primary_surface', {
        color: pal.leafBright, roughness: 0.36, metalness: 0.05, surfaceFinish: 'satin'
    });
    const matBlossom = makeMat('mat_clover_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.48, metalness: 0.02
    });
    const matMushroomCap = makeMat('mat_clover_mushroom_cap', 'cloth_accent', {
        color: pal.mushroomCap, roughness: 0.42, metalness: 0.03
    });
    const matMushroomStem = makeMat('mat_clover_mushroom_stem', 'organic_skin', {
        color: '#F5EAD6', roughness: 0.66, metalness: 0.02
    });
    const matDewGlass = makeMat('mat_clover_dew_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matDewGlow = makeMat('mat_clover_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const bHex = rHex(applied.accentColor, p.blossom);
        const gHex = rHex(applied.accentColor, p.dewGlow);
        if (matByName.mat_clover_soil) matByName.mat_clover_soil.color.set(p.soil);
        if (matByName.mat_clover_pebble) matByName.mat_clover_pebble.color.set(p.pebble);
        if (matByName.mat_clover_moss) matByName.mat_clover_moss.color.set(p.moss);
        if (matByName.mat_clover_stem) matByName.mat_clover_stem.color.set(p.stem);
        if (matByName.mat_clover_leaf_main) matByName.mat_clover_leaf_main.color.set(p.leafMain);
        if (matByName.mat_clover_leaf_bright) matByName.mat_clover_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_clover_blossom) matByName.mat_clover_blossom.color.set(bHex);
        if (matByName.mat_clover_mushroom_cap) matByName.mat_clover_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_clover_dew_glow) {
            matByName.mat_clover_dew_glow.color.set(gHex);
            setDayEmissive(matByName.mat_clover_dew_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_clover_dew_glow, gHex, 1.55);
        }
    });

    const evalMoundY = (x, z) => {
        const nx = x / (L.rPatch * 1.04);
        const nz = z / (L.rPatch * 0.96);
        const r2 = Math.min(0.98, nx * nx + nz * nz);
        return L.moundH * (0.42 + 0.58 * Math.sqrt(Math.max(0.02, 1 - r2)));
    };

    const makeHeartContour = (len, wid) => [
        [0, 0.004 * S],
        [wid * 0.44, len * 0.34],
        [wid * 0.52, len * 0.66],
        [wid * 0.28, len * 0.98],
        [0, len * 0.77],
        [-wid * 0.28, len * 0.98],
        [-wid * 0.52, len * 0.66],
        [-wid * 0.44, len * 0.34]
    ];

    // Primary Massing: Grounded Soil Mound & Lush Moss Cushion
    const soilGeo = makeSmoothBlob(L.rPatch, {
        wSeg: 16, hSeg: 10, amp: 0.07, freq: 2.1,
        scaleX: 1.05, scaleY: (L.moundH * 0.56) / L.rPatch, scaleZ: 0.96, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('clover_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.52, 0);
    animGroup.add(soilMound);

    const mossGeo = makeSmoothBlob(L.rPatch * 0.90, {
        wSeg: 14, hSeg: 9, amp: 0.09, freq: 2.6,
        scaleX: 1.04, scaleY: (L.mossH * 0.52) / (L.rPatch * 0.90), scaleZ: 0.94, seed: 23
    });
    const mossCushion = markNamedPart(makeMesh('clover_moss_cushion', mossGeo, matMoss));
    mossCushion.position.set(0.015 * S, L.moundH * 0.72, -0.01 * S);
    animGroup.add(mossCushion);

    // Perimeter Mossy Pebbles (Asymmetric 4-View Grounding)
    const pebbleSpecs = [
        { name: 'clover_pebble_back_l', x: -L.rPatch * 0.62, z: -L.rPatch * 0.44, rad: 0.095 * S, sx: 1.25, sy: 0.68, sz: 1.05, ry: 0.45, seed: 31 },
        { name: 'clover_pebble_front_r', x: L.rPatch * 0.58, z: L.rPatch * 0.42, rad: 0.072 * S, sx: 1.18, sy: 0.64, sz: 0.95, ry: -0.62, seed: 47 },
        { name: 'clover_pebble_side_l', x: -L.rPatch * 0.70, z: L.rPatch * 0.20, rad: 0.056 * S, sx: 1.15, sy: 0.60, sz: 0.92, ry: 1.12, seed: 59 }
    ];
    for (const ps of pebbleSpecs) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(ps.rad, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: ps.seed
        })));
        const pebble = markNamedPart(makeMesh(ps.name, pGeo, matPebble));
        const py = Math.max(ps.rad * ps.sy * 0.82, evalMoundY(ps.x, ps.z) - 0.015 * S);
        pebble.position.set(ps.x, py, ps.z);
        pebble.rotation.set(0.04 * (rand() - 0.5), ps.ry, 0.04 * (rand() - 0.5));
        animGroup.add(pebble);
    }

    // Secondary Massing: Sculpted 3D Heart-Leaf Clover Clumps (Phyllotaxis Distribution)
    const leafGeoRegular = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeHeartContour(L.leafLen, L.leafWid), L.leafThick, 0.0028 * S,
        { axis: 'y', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2 }
    ));
    const leafGeoSmall = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeHeartContour(L.leafLen * 0.80, L.leafWid * 0.80), L.leafThick * 0.88, 0.0024 * S,
        { axis: 'y', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 2 }
    ));

    const goldenAngle = 2.39996323;
    const dewHostPositions = [];

    for (let i = 0; i < L.clumpCount; i++) {
        const frac = (i + 0.5) / L.clumpCount;
        const radDist = Math.sqrt(frac) * (L.rPatch * 0.78);
        const ang = i * goldenAngle + (rand() - 0.5) * 0.28;
        const cx = Math.cos(ang) * radDist;
        const cz = Math.sin(ang) * radDist;

        // Keep clear of main pebble footprints
        if (Math.hypot(cx - pebbleSpecs[0].x, cz - pebbleSpecs[0].z) < 0.11 * S) continue;

        const baseY = evalMoundY(cx, cz) - 0.018 * S;
        const hRatio = 1 - Math.min(0.65, radDist / (L.rPatch * 0.95));
        const stemH = L.stemMinH + (L.stemMaxH - L.stemMinH) * (0.45 * hRatio + 0.55 * rand());
        const leanMag = (0.025 + 0.045 * (radDist / L.rPatch)) * S;
        const leanX = Math.cos(ang) * leanMag + (rand() - 0.5) * 0.015 * S;
        const leanZ = Math.sin(ang) * leanMag + (rand() - 0.5) * 0.015 * S;

        const topX = cx + leanX;
        const topY = baseY + stemH;
        const topZ = cz + leanZ;

        const stemGeo = makeTaperedTube(
            [
                [cx, baseY, cz],
                [cx + leanX * 0.35, baseY + stemH * 0.52, cz + leanZ * 0.35],
                [topX, topY, topZ]
            ],
            [L.rStem * 1.15, L.rStem * 0.88, L.rStem * 0.72],
            6, 5
        );
        const stemMesh = makeMesh(`clover_stem_${i + 1}`, stemGeo, matStem);
        animGroup.add(stemMesh);

        const headYaw = rand() * Math.PI * 2;
        const headPitch = (rand() - 0.5) * 0.22;
        const headRoll = (rand() - 0.5) * 0.22;
        const useSmall = i % 3 === 2;
        const leafMat = i % 3 === 0 ? matLeafBright : matLeafMain;
        const leafGeo = useSmall ? leafGeoSmall : leafGeoRegular;

        for (let k = 0; k < 3; k++) {
            const lAng = headYaw + (k * Math.PI * 2) / 3;
            const leafMesh = makeMesh(`clover_leaf_${i + 1}_${k + 1}`, leafGeo, leafMat);
            leafMesh.position.set(topX, topY + k * 0.0018 * S, topZ);
            leafMesh.rotation.set(headPitch, lAng, headRoll);
            leafMesh.rotateX(-0.18 - rand() * 0.10);
            animGroup.add(leafMesh);
        }

        if (i < 4) {
            dewHostPositions.push([
                topX + Math.sin(headYaw) * L.leafLen * 0.42,
                topY + L.leafThick * 0.72,
                topZ + Math.cos(headYaw) * L.leafLen * 0.42
            ]);
        }
    }
    leafGeoRegular.dispose();
    leafGeoSmall.dispose();

    // Sculpted Vinyl Grass Shoots Around Perimeter (Back & Side Silhouette Polish)
    const shootCount = Math.max(5, Math.round(L.clumpCount * 0.55));
    for (let g = 0; g < shootCount; g++) {
        const gAng = (g / shootCount) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.25;
        const gRad = L.rPatch * (0.62 + 0.22 * rand());
        const gx = Math.cos(gAng) * gRad;
        const gz = Math.sin(gAng) * gRad;
        const gy = evalMoundY(gx, gz) - 0.016 * S;
        const gh = (0.095 + 0.075 * rand()) * S;
        const flare = (0.04 + 0.04 * rand()) * S;
        const bladeGeo = makeTaperedTube(
            [
                [gx, gy, gz],
                [gx + Math.cos(gAng) * flare * 0.45, gy + gh * 0.58, gz + Math.sin(gAng) * flare * 0.45],
                [gx + Math.cos(gAng) * flare, gy + gh, gz + Math.sin(gAng) * flare]
            ],
            [0.012 * S, 0.008 * S, 0.002 * S],
            5, 4
        );
        animGroup.add(makeMesh(`clover_grass_shoot_${g + 1}`, bladeGeo, g % 2 === 0 ? matStem : matLeafMain));
    }

    // Hero Asymmetric Focal Accent: Tall 4-Leaf Lucky Clover, Pom-Pom Blossoms, Dewdrops & Tiny Toadstools
    if (hasLuckyCloverAndBlooms) {
        const lx = L.rPatch * 0.14;
        const lz = L.rPatch * 0.10;
        const lBaseY = evalMoundY(lx, lz) - 0.02 * S;
        const lTopX = lx + 0.032 * S;
        const lTopY = lBaseY + L.luckyH;
        const lTopZ = lz + 0.024 * S;

        const luckyStemGeo = makeTaperedTube(
            [
                [lx, lBaseY, lz],
                [lx + 0.010 * S, lBaseY + L.luckyH * 0.52, lz + 0.008 * S],
                [lTopX, lTopY, lTopZ]
            ],
            [L.rStem * 1.32, L.rStem * 1.04, L.rStem * 0.85],
            8, 6
        );
        animGroup.add(markNamedPart(makeMesh('lucky_clover_stem', luckyStemGeo, matStem)));

        const luckyLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeHeartContour(L.luckyLeafLen, L.luckyLeafWid), L.leafThick * 1.15, 0.0032 * S,
            { axis: 'y', cornerRadius: 0.007 * S, cornerSegments: 2, bevelSegments: 2 }
        ));
        for (let k = 0; k < 4; k++) {
            const ang4 = 0.38 + k * (Math.PI * 0.5);
            const lLeaf = markNamedPart(makeMesh(`lucky_clover_leaf_${k + 1}`, luckyLeafGeo, matLeafBright));
            lLeaf.position.set(lTopX, lTopY + k * 0.0018 * S, lTopZ);
            lLeaf.rotation.set(0.08, ang4, -0.05);
            lLeaf.rotateX(-0.20);
            animGroup.add(lLeaf);
        }
        luckyLeafGeo.dispose();

        // Glowing Dewdrop Nestled in Heart of 4-Leaf Lucky Clover (Localized <= 10% Accent)
        const heroDewGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 71 });
        const heroDew = markNamedPart(makeMesh('lucky_clover_dewdrop', heroDewGeo, matDewGlow, false));
        heroDew.position.set(lTopX, lTopY + 0.018 * S, lTopZ);
        animGroup.add(heroDew);

        // 3 Chunky Clover Pom-Pom Blossoms
        const blossomSpecs = [
            { x: -L.rPatch * 0.24, z: L.rPatch * 0.30, h: 0.22 * S, leanX: -0.035 * S, leanZ: 0.04 * S },
            { x: L.rPatch * 0.34, z: -L.rPatch * 0.22, h: 0.20 * S, leanX: 0.04 * S, leanZ: -0.03 * S },
            { x: -L.rPatch * 0.32, z: -L.rPatch * 0.16, h: 0.18 * S, leanX: -0.03 * S, leanZ: -0.035 * S }
        ];
        const calyxGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.024 * S, 0.020 * S], [0.018 * S, 0.024 * S], [0, 0.018 * S]
        ], 8);
        const pomGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.08, seed: 83 });
        const crownGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 89 });

        blossomSpecs.forEach((bs, bi) => {
            const bBaseY = evalMoundY(bs.x, bs.z) - 0.018 * S;
            const bTopX = bs.x + bs.leanX;
            const bTopY = bBaseY + bs.h;
            const bTopZ = bs.z + bs.leanZ;
            const bStem = makeTaperedTube(
                [[bs.x, bBaseY, bs.z], [bs.x + bs.leanX * 0.4, bBaseY + bs.h * 0.55, bs.z + bs.leanZ * 0.4], [bTopX, bTopY, bTopZ]],
                [L.rStem * 1.05, L.rStem * 0.85, L.rStem * 0.72], 6, 5
            );
            animGroup.add(makeMesh(`clover_blossom_stem_${bi + 1}`, bStem, matStem));

            const calyx = makeMesh(`clover_blossom_calyx_${bi + 1}`, calyxGeo, matStem);
            calyx.position.set(bTopX, bTopY - 0.006 * S, bTopZ);
            animGroup.add(calyx);

            const pom = markNamedPart(makeMesh(`clover_blossom_head_${bi + 1}`, pomGeo, matBlossom));
            pom.position.set(bTopX, bTopY + 0.028 * S, bTopZ);
            pom.rotation.y = bi * 1.4;
            animGroup.add(pom);

            const crown = makeMesh(`clover_blossom_tip_${bi + 1}`, crownGeo, bi === 0 ? matDewGlow : matBlossom, false);
            crown.position.set(bTopX, bTopY + 0.056 * S, bTopZ);
            animGroup.add(crown);
        });
        calyxGeo.dispose();
        pomGeo.dispose();
        crownGeo.dispose();

        // Glossy Clear Morning Dewdrops on Outer Leaves
        const smallDewGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 97 });
        dewHostPositions.slice(0, 3).forEach((dp, di) => {
            const dew = makeMesh(`clover_dewdrop_${di + 1}`, smallDewGeo, matDewGlass, false);
            dew.position.set(dp[0], dp[1], dp[2]);
            animGroup.add(dew);
        });
        smallDewGeo.dispose();

        // Miniature Chibi Meadow Toadstool Pair Beside Back-Left Pebble
        const mushSpecs = [
            { x: pebbleSpecs[0].x + 0.095 * S, z: pebbleSpecs[0].z + 0.065 * S, s: 1.0, tilt: 0.10 },
            { x: pebbleSpecs[0].x + 0.145 * S, z: pebbleSpecs[0].z + 0.030 * S, s: 0.72, tilt: -0.14 }
        ];
        mushSpecs.forEach((ms, mi) => {
            const my = evalMoundY(ms.x, ms.z) - 0.015 * S;
            const stH = 0.065 * S * ms.s;
            const stGeo = makeLatheProfile([
                [0, 0], [0.018 * S * ms.s, 0.002 * S], [0.013 * S * ms.s, stH * 0.55], [0.011 * S * ms.s, stH], [0, stH]
            ], 8);
            const capGeo = makeLatheProfile([
                [0, 0], [0.036 * S * ms.s, 0.002 * S], [0.034 * S * ms.s, 0.016 * S * ms.s],
                [0.020 * S * ms.s, 0.030 * S * ms.s], [0, 0.034 * S * ms.s]
            ], 10);
            const mStem = makeMesh(`clover_toadstool_stem_${mi + 1}`, stGeo, matMushroomStem);
            mStem.position.set(ms.x, my, ms.z);
            mStem.rotation.z = ms.tilt;
            const mCap = markNamedPart(makeMesh(`clover_toadstool_cap_${mi + 1}`, capGeo, matMushroomCap));
            mCap.position.set(ms.x - Math.sin(ms.tilt) * stH * 0.9, my + Math.cos(ms.tilt) * stH * 0.88, ms.z);
            mCap.rotation.z = ms.tilt;
            animGroup.add(mStem, mCap);
        });
    }

    // Standard Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.moundH * 0.92, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rPatch + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_clover_patch_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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