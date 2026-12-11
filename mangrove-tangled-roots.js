// Asset: mangrove_tangled_roots | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted mangrove stilt-root lattice over a tidal mud pool with vinyl-chibi cloud canopy.

export const meta = {
    id: 'mangrove_tangled_roots',
    name: 'Mangrove Tangled Roots',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_cover', 'night_glow', 'equippable_sockets'],
    sceneTags: ['mangrove', 'roots', 'swamp', 'marsh', 'tree', 'nature', 'wetland', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tidal_bayou', options: ['tidal_bayou', 'emerald_estuary', 'twilight_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rootSpread: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.2 },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tidal Bayou Hero', values: { colorway: 'tidal_bayou', accentColor: '', rootSpread: 1.85, trunkHeight: 2.8, hasLanternAndMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sapling Arch', values: { colorway: 'emerald_estuary', accentColor: '', rootSpread: 1.45, trunkHeight: 2.2, hasLanternAndMushrooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Marsh Giant', values: { colorway: 'tidal_bayou', accentColor: '', rootSpread: 2.25, trunkHeight: 3.4, hasLanternAndMushrooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Bog', values: { colorway: 'twilight_bog', accentColor: '#00E5FF', rootSpread: 2.05, trunkHeight: 3.1, hasLanternAndMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Estuary Thicket', values: { colorway: 'emerald_estuary', accentColor: '#FF9E2C', rootSpread: 2.05, trunkHeight: 2.5, hasLanternAndMushrooms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['swamp_wooden_dock', 'glowing_marsh_lantern_post', 'mossy_cypress_stump', 'bog_lily_pad_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeFaceted, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tidal_bayou', 'emerald_estuary', 'twilight_bog'], 'tidal_bayou');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rootSpread = clamp(options.rootSpread, 1.45, 2.25, 1.85);
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.4, 2.8);
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rootSpread, trunkHeight, hasLanternAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tidal_bayou: {
            bark: '#7B5436',
            barkWet: '#4E3524',
            mud: '#64523E',
            stone: '#737B7E',
            canopy: '#3E8248',
            moss: '#63A84E',
            water: '#4E9CA4',
            lotus: '#F28DA8',
            glow: '#FF9E2C'
        },
        emerald_estuary: {
            bark: '#8C623D',
            barkWet: '#5A3E27',
            mud: '#725D44',
            stone: '#7A8388',
            canopy: '#2E7C4B',
            moss: '#76B947',
            water: '#46B2B8',
            lotus: '#FFD166',
            glow: '#FFBE42'
        },
        twilight_bog: {
            bark: '#5E4B45',
            barkWet: '#392E32',
            mud: '#4E464D',
            stone: '#646A78',
            canopy: '#2F655A',
            moss: '#4D967A',
            water: '#3B7894',
            lotus: '#D67BFF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tidal_bayou;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: (rootSpread + 0.42) * S,
        plinthH: 0.24 * S,
        rPool: (rootSpread + 0.14) * S,
        waterY: 0.19 * S,
        rootSpreadM: rootSpread * S,
        crownY: (0.92 + (trunkHeight - 2.2) * 0.16) * S,
        trunkTopY: (0.92 + trunkHeight * 0.72) * S,
        rCrown: 0.34 * S,
        rTrunkBase: 0.26 * S,
        rTrunkTop: 0.14 * S,
        trunkLeanX: 0.24 * S,
        trunkLeanZ: 0.10 * S,
        hasLanternAndMushrooms
    });

    const matBark = makeMat('mat_mangrove_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matBarkWet = makeMat('mat_mangrove_bark_wet', 'wood_natural', {
        color: pal.barkWet,
        roughness: 0.54,
        metalness: 0.04,
        microKind: 'bark'
    });
    const matMud = makeMat('mat_mangrove_mud', 'stone_mineral', {
        color: pal.mud,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matStone = makeMat('mat_mangrove_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matCanopy = makeMat('mat_mangrove_canopy', 'primary_surface', {
        color: pal.canopy,
        roughness: 0.68,
        metalness: 0.02
    });
    const matMoss = makeMat('mat_mangrove_moss', 'secondary_trim', {
        color: pal.moss,
        roughness: 0.74,
        metalness: 0.02
    });
    const matWater = makeMat('mat_mangrove_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
    });
    const matLotus = makeMat('mat_mangrove_lotus', 'cloth_accent', {
        color: pal.lotus,
        roughness: 0.44,
        metalness: 0.02
    });
    const matIron = makeMat('mat_mangrove_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_mangrove_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        baseColor: pal.canopy,
        tipColor: pal.moss
    });
    const matFern = makeMat('mat_mangrove_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        roughness: 0.72,
        metalness: 0.02,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tidal_bayou;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mangrove_bark) matByName.mat_mangrove_bark.color.set(p.bark);
        if (matByName.mat_mangrove_bark_wet) matByName.mat_mangrove_bark_wet.color.set(p.barkWet);
        if (matByName.mat_mangrove_mud) matByName.mat_mangrove_mud.color.set(p.mud);
        if (matByName.mat_mangrove_stone) matByName.mat_mangrove_stone.color.set(p.stone);
        if (matByName.mat_mangrove_canopy) matByName.mat_mangrove_canopy.color.set(p.canopy);
        if (matByName.mat_mangrove_moss) matByName.mat_mangrove_moss.color.set(p.moss);
        if (matByName.mat_mangrove_water) matByName.mat_mangrove_water.color.set(p.water);
        if (matByName.mat_mangrove_lotus) matByName.mat_mangrove_lotus.color.set(p.lotus);
        if (matByName.mat_mangrove_glow) {
            matByName.mat_mangrove_glow.color.set(g);
            setDayEmissive(matByName.mat_mangrove_glow, g, 0.24);
            setNightEmissive(matByName.mat_mangrove_glow, g, 1.55);
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.97, L.plinthH * 0.88],
        [L.rPlinth * 0.88, L.plinthH],
        [L.rPool * 0.94, L.plinthH * 0.96],
        [L.rPool * 0.88, L.plinthH * 0.56],
        [0, L.plinthH * 0.52]
    ];
    const plinthMesh = markNamedPart(makeMesh('mangrove_mud_plinth', makeLatheProfile(plinthProfile, lodSeg(22, 14)), matMud));
    animGroup.add(plinthMesh);

    const mudIsland = makeMesh('mangrove_center_mound', makeSmoothBlob(L.rootSpreadM * 0.46, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.12, scaleY: 0.28, scaleZ: 0.98, seed: 11
    }), matMud);
    mudIsland.position.set(-0.08 * S, L.plinthH * 0.78, -0.06 * S);
    animGroup.add(mudIsland);

    const waterProfile = [
        [0, L.waterY - 0.025 * S],
        [L.rPool * 0.93, L.waterY - 0.025 * S],
        [L.rPool * 0.95, L.waterY],
        [0, L.waterY]
    ];
    const waterMesh = markNamedPart(makeMesh('mangrove_tidal_pool', makeLatheProfile(waterProfile, lodSeg(20, 12)), matWater, false));
    waterMesh.renderOrder = 2;
    animGroup.add(waterMesh);

    const crownPrims = [
        { op: 'add', pos: [0, 0, 0], r: L.rCrown * 1.05 },
        { op: 'add', a: [-0.14 * S, -0.18 * S, 0.12 * S], b: [0.06 * S, 0.26 * S, 0.04 * S], r: L.rCrown * 0.68 },
        { op: 'add', a: [0.16 * S, -0.16 * S, -0.10 * S], b: [0.04 * S, 0.22 * S, -0.02 * S], r: L.rCrown * 0.64 },
        { op: 'add', a: [-0.06 * S, -0.15 * S, -0.16 * S], b: [0.02 * S, 0.18 * S, 0.02 * S], r: L.rCrown * 0.58 }
    ];
    const rootCrown = markNamedPart(makeMesh('mangrove_root_crown', makeImplicitBlob(crownPrims, {
        resolution: lodSeg(14, 10), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 4.2, seed: 23
    }), matBark));
    rootCrown.position.set(0, L.crownY, 0);
    animGroup.add(rootCrown);

    const primaryAnchors = [];
    const primaryCount = 8;
    for (let i = 0; i < primaryCount; i++) {
        const baseAng = (i / primaryCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.24;
        const reach = L.rootSpreadM * (0.74 + (i % 3) * 0.11 + (rand() - 0.5) * 0.08);
        const startY = L.crownY + ((i % 2 === 0 ? 0.12 : -0.05) + (rand() - 0.5) * 0.08) * S;
        const archPeakY = startY + (0.06 + (i % 3) * 0.04) * S;
        const twistAng = baseAng + (i % 2 === 0 ? 0.26 : -0.24);
        const midAng = baseAng + (i % 2 === 0 ? 0.14 : -0.12);

        const p0 = [Math.cos(baseAng) * L.rCrown * 0.42, startY, Math.sin(baseAng) * L.rCrown * 0.42];
        const p1 = [Math.cos(midAng) * reach * 0.42, archPeakY, Math.sin(midAng) * reach * 0.42];
        const p2 = [Math.cos(twistAng) * reach * 0.78, L.crownY * 0.54 + (rand() - 0.5) * 0.08 * S, Math.sin(twistAng) * reach * 0.78];
        const p3 = [Math.cos(baseAng + (i % 2 === 0 ? 0.08 : -0.08)) * reach, 0.06 * S, Math.sin(baseAng + (i % 2 === 0 ? 0.08 : -0.08)) * reach];

        const rStart = (0.115 + (i % 2) * 0.02) * S;
        const rMid = (0.082 + (i % 3) * 0.008) * S;
        const rEnd = 0.068 * S;
        const rootGeo = makeTaperedTube([p0, p1, p2, p3], [rStart, rMid, rMid * 0.92, rEnd], lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });
        const rootMesh = makeMesh(`mangrove_stilt_root_${i + 1}`, rootGeo, i % 3 === 0 ? matBarkWet : matBark);
        if (i < 3) markNamedPart(rootMesh);
        animGroup.add(rootMesh);
        primaryAnchors.push({ ang: baseAng, p1, p2, p3, reach });
    }

    const braceCount = 6;
    for (let i = 0; i < braceCount; i++) {
        const host = primaryAnchors[i];
        const nextHost = primaryAnchors[(i + 1) % primaryCount];
        const splitPt = [
            host.p1[0] * 0.55 + host.p2[0] * 0.45,
            host.p1[1] * 0.55 + host.p2[1] * 0.45,
            host.p1[2] * 0.55 + host.p2[2] * 0.45
        ];
        const weaveAng = (host.ang + nextHost.ang) * 0.5 + (i % 2 === 0 ? 0.12 : -0.10);
        const outReach = L.rootSpreadM * (0.64 + (i % 2) * 0.22);
        const q1 = [
            Math.cos(weaveAng) * outReach * 0.62,
            splitPt[1] * 0.86 + 0.04 * S,
            Math.sin(weaveAng) * outReach * 0.62
        ];
        const q2 = [
            Math.cos(weaveAng + 0.16) * outReach * 0.88,
            L.waterY + 0.18 * S,
            Math.sin(weaveAng + 0.16) * outReach * 0.88
        ];
        const q3 = [
            Math.cos(weaveAng + 0.08) * outReach,
            0.05 * S,
            Math.sin(weaveAng + 0.08) * outReach
        ];
        const braceGeo = makeTaperedTube([splitPt, q1, q2, q3], [0.064 * S, 0.052 * S, 0.046 * S, 0.042 * S], lodSeg(12, 8), lodSeg(6, 5), { capEnds: true });
        const braceMesh = makeMesh(`mangrove_brace_root_${i + 1}`, braceGeo, matBarkWet);
        animGroup.add(braceMesh);
    }

    const kneeGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.036 * S, 0.14 * S],
        [0.024 * S, 0.30 * S],
        [0.012 * S, 0.36 * S],
        [0, 0.38 * S]
    ], lodSeg(8, 6));
    for (let k = 0; k < 7; k++) {
        const kAng = k * 0.92 + 0.45;
        const kRad = L.rootSpreadM * (0.56 + (k % 3) * 0.16);
        const knee = makeMesh(`mangrove_pneumatophore_${k + 1}`, kneeGeo, matBarkWet);
        const hScale = 0.72 + (k % 3) * 0.28;
        knee.position.set(Math.cos(kAng) * kRad, L.plinthH * 0.45, Math.sin(kAng) * kRad);
        knee.scale.set(1, hScale, 1);
        knee.rotation.set((rand() - 0.5) * 0.18, kAng, (rand() - 0.5) * 0.18);
        animGroup.add(knee);
    }
    kneeGeo.dispose();

    const trunkPts = [
        [0, L.crownY - 0.10 * S, 0],
        [L.trunkLeanX * 0.32, L.crownY + (L.trunkTopY - L.crownY) * 0.35, -0.06 * S],
        [L.trunkLeanX * 0.78, L.crownY + (L.trunkTopY - L.crownY) * 0.72, L.trunkLeanZ * 0.48],
        [L.trunkLeanX, L.trunkTopY, L.trunkLeanZ]
    ];
    const trunkMesh = markNamedPart(makeMesh('mangrove_main_trunk', makeTaperedTube(
        trunkPts,
        [L.rTrunkBase, L.rTrunkBase * 0.86, L.rTrunkTop * 1.18, L.rTrunkTop],
        lodSeg(14, 10),
        lodSeg(10, 7),
        { capEnds: true }
    ), matBark));
    animGroup.add(trunkMesh);

    const boughSpecs = [
        {
            name: 'mangrove_bough_hero',
            pts: [
                [L.trunkLeanX * 0.76, L.crownY + (L.trunkTopY - L.crownY) * 0.68, L.trunkLeanZ * 0.42],
                [L.trunkLeanX + 0.56 * S, L.trunkTopY - 0.08 * S, L.trunkLeanZ + 0.38 * S],
                [L.trunkLeanX + 1.08 * S, L.trunkTopY + 0.12 * S, L.trunkLeanZ + 0.68 * S]
            ],
            radii: [0.135 * S, 0.095 * S, 0.055 * S]
        },
        {
            name: 'mangrove_bough_left',
            pts: [
                [L.trunkLeanX * 0.86, L.trunkTopY - 0.24 * S, L.trunkLeanZ * 0.65],
                [L.trunkLeanX - 0.58 * S, L.trunkTopY + 0.14 * S, L.trunkLeanZ + 0.22 * S],
                [L.trunkLeanX - 0.96 * S, L.trunkTopY + 0.36 * S, L.trunkLeanZ + 0.16 * S]
            ],
            radii: [0.125 * S, 0.088 * S, 0.052 * S]
        },
        {
            name: 'mangrove_bough_rear',
            pts: [
                [L.trunkLeanX * 0.90, L.trunkTopY - 0.18 * S, L.trunkLeanZ * 0.72],
                [L.trunkLeanX - 0.12 * S, L.trunkTopY + 0.20 * S, L.trunkLeanZ - 0.62 * S],
                [L.trunkLeanX - 0.22 * S, L.trunkTopY + 0.38 * S, L.trunkLeanZ - 0.98 * S]
            ],
            radii: [0.12 * S, 0.084 * S, 0.050 * S]
        }
    ];
    for (const b of boughSpecs) {
        const bMesh = markNamedPart(makeMesh(b.name, makeTaperedTube(b.pts, b.radii, lodSeg(10, 7), lodSeg(8, 6), { capEnds: true }), matBark));
        animGroup.add(bMesh);
    }

    const canopySpecs = [
        { name: 'mangrove_canopy_crown', pos: [L.trunkLeanX - 0.04 * S, L.trunkTopY + 0.62 * S, L.trunkLeanZ - 0.02 * S], r: 0.86 * S, sx: 1.24, sy: 0.76, sz: 1.18, mat: matCanopy, seed: 31 },
        { name: 'mangrove_canopy_hero', pos: [L.trunkLeanX + 0.88 * S, L.trunkTopY + 0.34 * S, L.trunkLeanZ + 0.56 * S], r: 0.68 * S, sx: 1.18, sy: 0.72, sz: 1.12, mat: matMoss, seed: 37 },
        { name: 'mangrove_canopy_left', pos: [L.trunkLeanX - 0.82 * S, L.trunkTopY + 0.52 * S, L.trunkLeanZ + 0.18 * S], r: 0.66 * S, sx: 1.16, sy: 0.74, sz: 1.08, mat: matCanopy, seed: 41 },
        { name: 'mangrove_canopy_rear', pos: [L.trunkLeanX - 0.22 * S, L.trunkTopY + 0.56 * S, L.trunkLeanZ - 0.84 * S], r: 0.64 * S, sx: 1.14, sy: 0.74, sz: 1.12, mat: matMoss, seed: 47 },
        { name: 'mangrove_canopy_crest', pos: [L.trunkLeanX + 0.22 * S, L.trunkTopY + 0.98 * S, L.trunkLeanZ + 0.08 * S], r: 0.54 * S, sx: 1.15, sy: 0.70, sz: 1.08, mat: matMoss, seed: 53 }
    ];
    for (const c of canopySpecs) {
        const cGeo = makeSmoothBlob(c.r, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 7), amp: 0.11, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const cMesh = makeMesh(c.name, cGeo, c.mat);
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        if (c.name === 'mangrove_canopy_crown') markNamedPart(cMesh);
        animGroup.add(cMesh);
    }

    const vineSpecs = [
        [
            [L.trunkLeanX + 0.78 * S, L.trunkTopY + 0.08 * S, L.trunkLeanZ + 0.52 * S],
            [L.trunkLeanX + 0.84 * S, L.trunkTopY - 0.52 * S, L.trunkLeanZ + 0.56 * S],
            [L.trunkLeanX + 0.76 * S, L.crownY + 0.18 * S, L.trunkLeanZ + 0.48 * S]
        ],
        [
            [L.trunkLeanX - 0.72 * S, L.trunkTopY + 0.22 * S, L.trunkLeanZ + 0.16 * S],
            [L.trunkLeanX - 0.78 * S, L.trunkTopY - 0.38 * S, L.trunkLeanZ + 0.22 * S],
            [L.trunkLeanX - 0.70 * S, L.crownY + 0.28 * S, L.trunkLeanZ + 0.18 * S]
        ],
        [
            [L.trunkLeanX - 0.18 * S, L.trunkTopY + 0.26 * S, L.trunkLeanZ - 0.76 * S],
            [L.trunkLeanX - 0.24 * S, L.trunkTopY - 0.34 * S, L.trunkLeanZ - 0.82 * S],
            [L.trunkLeanX - 0.16 * S, L.crownY + 0.32 * S, L.trunkLeanZ - 0.74 * S]
        ]
    ];
    for (let v = 0; v < vineSpecs.length; v++) {
        const vMesh = makeMesh(`mangrove_aerial_vine_${v + 1}`, makeTaperedTube(
            vineSpecs[v], [0.022 * S, 0.016 * S, 0.010 * S], lodSeg(8, 6), 5, { capEnds: true }
        ), matMoss);
        animGroup.add(vMesh);
    }

    const boulderData = [
        { pos: [-L.rPool * 0.74, L.plinthH * 0.82, L.rPool * 0.46], r: 0.32 * S, sx: 1.22, sy: 0.72, sz: 0.96, ry: 0.4 },
        { pos: [L.rPool * 0.68, L.plinthH * 0.78, -L.rPool * 0.52], r: 0.36 * S, sx: 1.18, sy: 0.76, sz: 1.05, ry: 1.9 },
        { pos: [-L.rPool * 0.52, L.plinthH * 0.76, -L.rPool * 0.68], r: 0.28 * S, sx: 1.15, sy: 0.68, sz: 0.92, ry: 2.6 }
    ];
    for (let b = 0; b < boulderData.length; b++) {
        const bd = boulderData[b];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bd.r, {
            wSeg: 8, hSeg: 6, amp: 0.10, scaleX: bd.sx, scaleY: bd.sy, scaleZ: bd.sz, seed: 61 + b * 7
        })));
        const rock = makeMesh(`mangrove_boulder_${b + 1}`, rockGeo, matStone);
        rock.position.set(bd.pos[0], bd.pos[1], bd.pos[2]);
        rock.rotation.y = bd.ry;
        animGroup.add(rock);

        const mossCap = makeMesh(`mangrove_boulder_moss_${b + 1}`, makeSmoothBlob(bd.r * 0.72, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: bd.sx * 0.95, scaleY: 0.34, scaleZ: bd.sz * 0.92, seed: 71 + b * 5
        }), matMoss);
        mossCap.position.set(bd.pos[0], bd.pos[1] + bd.r * bd.sy * 0.68, bd.pos[2]);
        mossCap.rotation.y = bd.ry;
        animGroup.add(mossCap);
    }

    const waystoneX = -L.rPool * 0.34;
    const waystoneZ = L.rPool * 0.76;
    const waystone = markNamedPart(makeMesh('mangrove_marsh_waystone', bakeConvexEdgeHighlight(
        makeRoundedBox(0.42 * S, 0.58 * S, 0.22 * S, 0.045 * S, 2, 2.45, 0.88)
    ), matStone));
    waystone.position.set(waystoneX, L.plinthH + 0.22 * S, waystoneZ);
    waystone.rotation.set(0.06, -0.32, 0.04);
    animGroup.add(waystone);

    const compassDecalMat = makeCanvasDecal('mat_mangrove_waystone_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.stone,
            primaryColor: '#E8DFC8',
            accentColor: glowHex,
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('mangrove_waystone_crest', waystone, compassDecalMat, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    const lilyGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.19 * S, 0.016 * S],
        [0.16 * S, 0.022 * S],
        [0, 0.018 * S]
    ], lodSeg(12, 8));
    const lilyCoords = [
        [L.rPool * 0.42, L.rPool * 0.48, 1.05],
        [L.rPool * 0.58, L.rPool * 0.26, 0.82],
        [-L.rPool * 0.14, L.rPool * 0.52, 0.90]
    ];
    for (let li = 0; li < lilyCoords.length; li++) {
        const [lx, lz, ls] = lilyCoords[li];
        const pad = makeMesh(`mangrove_lily_pad_${li + 1}`, lilyGeo, matMoss);
        pad.position.set(lx, L.waterY + 0.006 * S, lz);
        pad.scale.set(ls, 1, ls * 0.94);
        animGroup.add(pad);
    }
    lilyGeo.dispose();

    const lotusBloom = makeMesh('mangrove_lotus_bloom', makeSmoothBlob(0.075 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 89
    }), matLotus);
    lotusBloom.position.set(L.rPool * 0.42, L.waterY + 0.052 * S, L.rPool * 0.48);
    animGroup.add(lotusBloom);

    const fernCoords = [
        [-L.rPool * 0.76, L.plinthH * 0.88, -L.rPool * 0.18],
        [L.rPool * 0.76, L.plinthH * 0.88, L.rPool * 0.12]
    ];
    for (let f = 0; f < fernCoords.length; f++) {
        const clump = makeGroundFoliageClump(`mangrove_fern_clump_${f + 1}`, matFern, {
            blades: 6, width: 0.34 * S, height: 0.42 * S, tiltDeg: 38
        });
        clump.position.set(fernCoords[f][0], fernCoords[f][1], fernCoords[f][2]);
        animGroup.add(clump);
    }

    if (L.hasLanternAndMushrooms) {
        const lanX = L.trunkLeanX + 1.02 * S;
        const lanTopY = L.trunkTopY + 0.08 * S;
        const lanZ = L.trunkLeanZ + 0.64 * S;
        const lanBodyY = lanTopY - 0.52 * S;

        makeStrutBetween('mangrove_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanBodyY + 0.16 * S, lanZ], 0.016 * S, matIron, {
            parent: animGroup, embed: 0.025 * S
        });

        const lanCap = markNamedPart(makeMesh('mangrove_lantern_cap', makeLatheProfile([
            [0, 0],
            [0.19 * S, 0],
            [0.16 * S, 0.05 * S],
            [0.08 * S, 0.12 * S],
            [0, 0.14 * S]
        ], 8), matIron));
        lanCap.position.set(lanX, lanBodyY + 0.11 * S, lanZ);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh('mangrove_lantern_core', makeRoundedBox(
            0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 2, 2.4
        ), matGlow, false));
        lanCore.position.set(lanX, lanBodyY, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('mangrove_lantern_base', makeRoundedBox(
            0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5
        ), matIron);
        lanBase.position.set(lanX, lanBodyY - 0.13 * S, lanZ);
        animGroup.add(lanBase);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `mangrove_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.095 * S, lanBodyY - 0.12 * S, lanZ + sz * 0.095 * S],
                    [lanX + sx * 0.095 * S, lanBodyY + 0.12 * S, lanZ + sz * 0.095 * S],
                    0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }

        const shroomCapGeo = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.13 * S, 0.028 * S],
            [0.09 * S, 0.064 * S],
            [0, 0.078 * S]
        ], 10);
        const shroomSpots = [
            { pos: [0.22 * S, L.crownY + 0.08 * S, 0.16 * S], sc: 1.15, ry: 0.4 },
            { pos: [0.28 * S, L.crownY - 0.06 * S, 0.06 * S], sc: 0.82, ry: 0.9 },
            { pos: [-0.20 * S, L.crownY + 0.22 * S, 0.18 * S], sc: 0.95, ry: -0.6 },
            { pos: [L.trunkLeanX * 0.45 + 0.14 * S, L.crownY + (L.trunkTopY - L.crownY) * 0.42, 0.14 * S], sc: 0.90, ry: 0.2 },
            { pos: [-0.12 * S, L.crownY + 0.06 * S, -0.24 * S], sc: 1.02, ry: 2.6 }
        ];
        for (let m = 0; m < shroomSpots.length; m++) {
            const sp = shroomSpots[m];
            const shroom = makeMesh(`mangrove_glow_shroom_${m + 1}`, shroomCapGeo, matGlow, false);
            shroom.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            shroom.scale.set(sp.sc, sp.sc * 0.85, sp.sc);
            shroom.rotation.set(0.14, sp.ry, -0.10);
            animGroup.add(shroom);
        }
        shroomCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.trunkLeanX + 0.22 * S, L.trunkTopY + 1.32 * S, L.trunkLeanZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.waterY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_mangrove_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_mangrove_roots',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.trunkLeanX * 0.4, (L.crownY + L.trunkTopY) * 0.5, L.trunkLeanZ * 0.4],
        radius: L.rootSpreadM * 0.48,
        height: Math.max(0.4 * S, L.trunkTopY - L.plinthH),
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_mangrove_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [L.trunkLeanX, L.trunkTopY + 0.58 * S, L.trunkLeanZ],
        radius: 1.25 * S,
        layer: 'foliage'
    });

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