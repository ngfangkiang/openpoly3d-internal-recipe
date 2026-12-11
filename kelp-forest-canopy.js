// Asset: kelp_forest_canopy | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater vinyl-chibi giant kelp forest canopy with porous reef holdfast, buoyant pneumatocysts, and bioluminescent pods.

export const meta = {
    id: 'kelp_forest_canopy',
    name: 'Kelp Forest Canopy',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'canopy_shelter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['kelp', 'underwater', 'reef', 'forest', 'canopy', 'seaweed', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_kelp', options: ['emerald_kelp', 'golden_sargasso', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.5 },
        stalkCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasCoralAndLanternPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Kelp Grove', values: { colorway: 'emerald_kelp', accentColor: '', canopyHeight: 4.4, stalkCount: 4, hasCoralAndLanternPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Shoot', values: { colorway: 'emerald_kelp', accentColor: '', canopyHeight: 3.4, stalkCount: 3, hasCoralAndLanternPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Sargasso Arch', values: { colorway: 'golden_sargasso', accentColor: '', canopyHeight: 5.4, stalkCount: 5, hasCoralAndLanternPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Glow Canopy', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', canopyHeight: 4.4, stalkCount: 5, hasCoralAndLanternPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Amber Drift', values: { colorway: 'golden_sargasso', accentColor: '#FF9E2C', canopyHeight: 4.9, stalkCount: 3, hasCoralAndLanternPods: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_manta_ray', 'coral_reef_arch', 'sunken_brass_compass', 'bioluminescent_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_kelp', 'golden_sargasso', 'abyssal_teal'], 'emerald_kelp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyHeight = clamp(options.canopyHeight, 3.4, 5.4, 4.4);
    const stalkCount = clampInt(options.stalkCount, 3, 5, 4);
    const hasCoralAndLanternPods = options.hasCoralAndLanternPods !== undefined ? Boolean(options.hasCoralAndLanternPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyHeight, stalkCount, hasCoralAndLanternPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_kelp: {
            sand: '#CCB98E', rock: '#4F6068', stipe: '#596A34',
            frond: '#2B875A', canopy: '#62B85E', bladder: '#D8A84E',
            coral: '#E06458', sponge: '#D98C4A', glow: '#00E5FF'
        },
        golden_sargasso: {
            sand: '#D4BE92', rock: '#5A5C56', stipe: '#6F612E',
            frond: '#9E8532', canopy: '#C9A944', bladder: '#E6B84C',
            coral: '#D85862', sponge: '#C97B48', glow: '#FF9E2C'
        },
        abyssal_teal: {
            sand: '#8FA3A6', rock: '#3B4A54', stipe: '#36585A',
            frond: '#1F7A7C', canopy: '#45B2A8', bladder: '#7ED4C8',
            coral: '#C9567A', sponge: '#8A5CA8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_kelp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkCount,
        hasCoralAndLanternPods,
        plinthW: 3.45 * S,
        plinthH: 0.28 * S,
        plinthD: 3.15 * S,
        canopyH: canopyHeight * S,
        rRock: 0.62 * S,
        rBladder: 0.095 * S,
        rPod: 0.088 * S,
        rStoneMarker: 0.28 * S
    });

    const matSand = makeMat('mat_kelp_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone'
    });
    const matRock = makeMat('mat_kelp_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matStipe = makeMat('mat_kelp_stipe', 'wood_natural', {
        color: pal.stipe, roughness: 0.54, metalness: 0.02, microKind: 'bark'
    });
    const matFrond = makeMat('mat_kelp_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.42, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.36
    });
    const matCanopy = makeMat('mat_kelp_canopy', 'secondary_trim', {
        color: pal.canopy, roughness: 0.36, metalness: 0.04, clearcoat: 0.20, clearcoatRoughness: 0.30
    });
    const matBladder = makeMat('mat_kelp_bladder', 'organic_skin', {
        color: pal.bladder, roughness: 0.24, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.22
    });
    const matCoral = makeMat('mat_kelp_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.68, metalness: 0.02, microKind: 'scales'
    });
    const matSponge = makeMat('mat_kelp_sponge', 'organic_skin', {
        color: pal.sponge, roughness: 0.72, metalness: 0.02, microKind: 'cork'
    });
    const matBrass = makeMat('mat_kelp_brass', 'metal_hardware', {
        color: '#B89048', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_kelp_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_kelp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kelp_sand) matByName.mat_kelp_sand.color.set(p.sand);
        if (matByName.mat_kelp_rock) matByName.mat_kelp_rock.color.set(p.rock);
        if (matByName.mat_kelp_stipe) matByName.mat_kelp_stipe.color.set(p.stipe);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.frond);
        if (matByName.mat_kelp_canopy) matByName.mat_kelp_canopy.color.set(p.canopy);
        if (matByName.mat_kelp_bladder) matByName.mat_kelp_bladder.color.set(p.bladder);
        if (matByName.mat_kelp_coral) matByName.mat_kelp_coral.color.set(p.coral);
        if (matByName.mat_kelp_sponge) matByName.mat_kelp_sponge.color.set(p.sponge);
        if (matByName.mat_kelp_spore_glow) {
            matByName.mat_kelp_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_kelp_spore_glow, g, 0.22);
            setNightEmissive(matByName.mat_kelp_spore_glow, g, 1.45);
        }
    });

    // 1. Seabed Diorama Plinth & Porous Reef Holdfast Base
    const plinthSmooth = roleProfile.smoothness || 2.45;
    const plinth = markNamedPart(makeMesh(
        'seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, plinthSmooth, 0.94),
        matRock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandPad = markNamedPart(makeMesh(
        'seabed_sand_mound',
        makeRoundedBox(L.plinthW - 0.18 * S, 0.14 * S, L.plinthD - 0.18 * S, 0.06 * S, 2, 2.5, 0.96),
        matSand
    ));
    sandPad.position.set(0, L.plinthH + 0.035 * S, 0);
    animGroup.add(sandPad);

    const floorY = L.plinthH + 0.08 * S;

    const reefCoreGeo = makeImplicitBlob([
        { op: 'add', pos: [-0.28 * S, 0.36 * S, -0.22 * S], r: L.rRock },
        { op: 'add', pos: [0.36 * S, 0.28 * S, -0.34 * S], r: L.rRock * 0.85 },
        { op: 'add', pos: [-0.55 * S, 0.22 * S, 0.24 * S], r: L.rRock * 0.72 },
        { op: 'add', pos: [0.10 * S, 0.24 * S, 0.30 * S], r: L.rRock * 0.68 },
        { op: 'sub', pos: [-0.08 * S, 0.44 * S, 0.14 * S], r: L.rRock * 0.44 },
        { op: 'sub', pos: [0.22 * S, 0.36 * S, -0.10 * S], r: L.rRock * 0.36 }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.03, noiseFreq: 2.2, seed: 17 });
    const reefCore = markNamedPart(makeMesh('reef_holdfast_boulder', reefCoreGeo, matRock));
    reefCore.position.set(0, floorY - 0.12 * S, 0);
    animGroup.add(reefCore);

    // Secondary pebble clusters clamped strictly inside plinth
    const pebbleGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 31 });
    for (const [pi, px, pz, sc, ry] of [
        [1, -0.95 * S, -0.68 * S, 1.10, 0.4],
        [2, 0.92 * S, 0.66 * S, 0.95, 1.8],
        [3, 0.85 * S, -0.78 * S, 0.82, 2.5],
        [4, -0.82 * S, 0.86 * S, 0.78, 1.1]
    ]) {
        const peb = makeMesh(`seabed_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, floorY + 0.02 * S, pz);
        peb.scale.setScalar(sc);
        peb.rotation.set(0, ry, (rand() - 0.5) * 0.06);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Sunken maritime compass marker on front-left sand bed
    const markerX = 0.78 * S;
    const markerZ = 0.92 * S;
    const markerPedestal = markNamedPart(makeMesh(
        'sunken_compass_stone',
        makeLatheProfile([
            [0, 0],
            [L.rStoneMarker * 1.12, 0],
            [L.rStoneMarker * 1.04, 0.07 * S],
            [L.rStoneMarker * 0.96, 0.11 * S],
            [0, 0.11 * S]
        ], 16),
        matBrass
    ));
    markerPedestal.position.set(markerX, floorY - 0.02 * S, markerZ);
    animGroup.add(markerPedestal);

    const compassDecalMat = makeCanvasDecal('mat_kelp_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2E434D', primaryColor: '#E6C26E', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('sunken_compass_face', markerPedestal, compassDecalMat, [L.rStoneMarker * 1.65, L.rStoneMarker * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Shared pneumatocyst gas bladder geometry (watertight lathe)
    const bladderGeo = makeLatheProfile([
        [0, -L.rBladder * 1.15],
        [L.rBladder * 0.48, -L.rBladder * 0.85],
        [L.rBladder * 0.94, -L.rBladder * 0.12],
        [L.rBladder * 0.86, L.rBladder * 0.48],
        [L.rBladder * 0.40, L.rBladder * 0.95],
        [0, L.rBladder * 1.15]
    ], 12);

    // 2. Giant Kelp Stalks, Holdfast Roots, Ribbon Fronds & Overarching Canopy
    const STALK_SPECS = [
        { x: -0.42, z: -0.26, hFrac: 1.00, leanX: 0.56, leanZ: 0.28, rBase: 0.115, swaySign: 1 },
        { x: 0.34, z: -0.34, hFrac: 0.93, leanX: 0.48, leanZ: 0.34, rBase: 0.105, swaySign: -1 },
        { x: -0.58, z: 0.30, hFrac: 0.85, leanX: 0.62, leanZ: 0.14, rBase: 0.098, swaySign: 1 },
        { x: 0.18, z: 0.26, hFrac: 0.90, leanX: 0.52, leanZ: 0.24, rBase: 0.102, swaySign: -1 },
        { x: -0.06, z: -0.62, hFrac: 0.96, leanX: 0.44, leanZ: 0.42, rBase: 0.108, swaySign: 1 }
    ];

    const canopyCrownAnchors = [];

    for (let i = 0; i < L.stalkCount; i++) {
        const sp = STALK_SPECS[i];
        const bx = sp.x * S;
        const bz = sp.z * S;
        const hTop = floorY + L.canopyH * sp.hFrac;
        const spanH = hTop - floorY;
        const rB = sp.rBase * S;

        const pts = [];
        const radii = [];
        const segs = 7;
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const arch = t * t * (1.25 - 0.25 * t);
            const waveX = Math.sin(t * Math.PI * 1.65) * 0.14 * S * sp.swaySign;
            const waveZ = Math.cos(t * Math.PI * 1.35) * 0.10 * S * sp.swaySign;
            const px = bx + sp.leanX * S * arch + waveX * (1 - 0.35 * t);
            const pz = bz + sp.leanZ * S * arch + waveZ * (1 - 0.35 * t);
            const py = floorY - 0.04 * S + spanH * Math.pow(t, 0.88);
            pts.push([px, py, pz]);
            radii.push(rB * (1.22 - 0.68 * t));
        }

        const stalkMesh = markNamedPart(makeMesh(
            `kelp_stalk_${i + 1}`,
            makeTaperedTube(pts, radii, 14, 8, { profile: 'round', capEnds: true }),
            matStipe
        ));
        animGroup.add(stalkMesh);

        // 3 flared holdfast root tendrils gripping seabed rock
        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const ang = (rIdx / 3) * Math.PI * 2 + i * 0.7;
            const rootPts = [
                [bx, floorY + 0.22 * S, bz],
                [bx + Math.cos(ang) * 0.22 * S, floorY + 0.10 * S, bz + Math.sin(ang) * 0.22 * S],
                [bx + Math.cos(ang) * 0.42 * S, floorY - 0.03 * S, bz + Math.sin(ang) * 0.42 * S]
            ];
            const rootMesh = makeMesh(
                `kelp_holdfast_${i + 1}_${rIdx + 1}`,
                makeTaperedTube(rootPts, [rB * 0.72, rB * 0.48, rB * 0.26], 6, 6, { profile: 'round', capEnds: true }),
                matStipe
            );
            animGroup.add(rootMesh);
        }

        // 3 undulating ribbon fronds + buoyant gas bladders along each stalk
        for (let fIdx = 0; fIdx < 3; fIdx++) {
            const nodeIdx = 3 + fIdx * 2;
            const anchor = pts[Math.min(nodeIdx, pts.length - 1)];
            const sideAng = (fIdx === 1 ? -0.85 : 0.65) + i * 0.42;
            const dirX = Math.cos(sideAng) * 0.62 + 0.58;
            const dirZ = Math.sin(sideAng) * 0.62 + 0.25;
            const dLen = Math.hypot(dirX, dirZ) || 1;
            const nx = dirX / dLen;
            const nz = dirZ / dLen;
            const frondLen = (0.95 + 0.18 * fIdx) * S;

            const bladX = anchor[0] + nx * 0.09 * S;
            const bladY = anchor[1] + 0.04 * S;
            const bladZ = anchor[2] + nz * 0.09 * S;
            const bladder = makeMesh(`kelp_bladder_${i + 1}_${fIdx + 1}`, bladderGeo, matBladder);
            bladder.position.set(bladX, bladY, bladZ);
            bladder.rotation.set(0.35 * nz, Math.atan2(nx, nz), -0.35 * nx);
            animGroup.add(bladder);

            const fPts = [
                [anchor[0], anchor[1], anchor[2]],
                [bladX + nx * frondLen * 0.30, bladY + 0.14 * S, bladZ + nz * frondLen * 0.30],
                [bladX + nx * frondLen * 0.68, bladY + 0.06 * S, bladZ + nz * frondLen * 0.68],
                [bladX + nx * frondLen, bladY - 0.10 * S, bladZ + nz * frondLen]
            ];
            const fRadii = [0.036 * S, 0.072 * S, 0.060 * S, 0.018 * S];
            const frondMat = fIdx === 2 ? matCanopy : matFrond;
            const frond = makeMesh(
                `kelp_frond_${i + 1}_${fIdx + 1}`,
                makeTaperedTube(fPts, fRadii, 10, 6, { profile: 'ribbon', aspect: 2.8, capEnds: true, normalHint: [0, 1, 0] }),
                frondMat
            );
            animGroup.add(frond);
        }

        const crownPt = pts[pts.length - 1];
        canopyCrownAnchors.push(crownPt);

        // Overarching canopy streamer mat at the top of each stalk
        const streamPts = [
            [crownPt[0] - 0.12 * S, crownPt[1] - 0.04 * S, crownPt[2] - 0.06 * S],
            [crownPt[0] + 0.36 * S, crownPt[1] + 0.10 * S, crownPt[2] + 0.16 * S],
            [crownPt[0] + 0.88 * S, crownPt[1] + 0.02 * S, crownPt[2] + 0.34 * S],
            [crownPt[0] + 1.28 * S, crownPt[1] - 0.14 * S, crownPt[2] + 0.44 * S]
        ];
        const streamer = markNamedPart(makeMesh(
            `kelp_canopy_streamer_${i + 1}`,
            makeTaperedTube(streamPts, [0.055 * S, 0.105 * S, 0.088 * S, 0.026 * S], 10, 6, { profile: 'ribbon', aspect: 3.1, capEnds: true, normalHint: [0, 1, 0] }),
            matCanopy
        ));
        animGroup.add(streamer);
    }

    // 3. Plump Vinyl-Chibi Floating Canopy Cushion Clusters (Lush Top-Down & 3/4 Silhouette)
    const canopyClusters = [
        { ox: 0.35, oy: 0.06, oz: 0.14, r: 0.64, sx: 1.48, sy: 0.38, sz: 1.18, mat: matCanopy },
        { ox: -0.18, oy: 0.14, oz: -0.10, r: 0.56, sx: 1.38, sy: 0.40, sz: 1.12, mat: matFrond },
        { ox: 0.86, oy: -0.02, oz: 0.36, r: 0.50, sx: 1.42, sy: 0.34, sz: 1.05, mat: matCanopy },
        { ox: 0.08, oy: -0.08, oz: 0.52, r: 0.46, sx: 1.30, sy: 0.36, sz: 1.08, mat: matFrond }
    ];
    for (let ci = 0; ci < canopyClusters.length; ci++) {
        const c = canopyClusters[ci];
        const puffGeo = makeSmoothBlob(c.r * S, {
            wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.4,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 70 + ci * 13
        });
        const puff = markNamedPart(makeMesh(`kelp_canopy_cushion_${ci + 1}`, puffGeo, c.mat));
        puff.position.set(c.ox * S, floorY + L.canopyH * 0.94 + c.oy * S, c.oz * S);
        puff.rotation.set((rand() - 0.5) * 0.08, ci * 0.65, -0.06);
        animGroup.add(puff);
    }

    // 4. Optional Hero Asymmetric Coral Cluster, Tube Sponges, Starfish & Bioluminescent Spore Pods
    if (L.hasCoralAndLanternPods) {
        const coralBaseX = -0.96 * S;
        const coralBaseZ = 0.54 * S;

        const coralArchGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.24 * S, 0], r: 0.26 * S },
            { op: 'add', pos: [-0.18 * S, 0.46 * S, 0.06 * S], r: 0.19 * S },
            { op: 'add', pos: [0.16 * S, 0.50 * S, -0.08 * S], r: 0.18 * S },
            { op: 'add', pos: [0.02 * S, 0.66 * S, 0.02 * S], r: 0.15 * S },
            { op: 'sub', pos: [0.0, 0.34 * S, 0.02 * S], r: 0.12 * S }
        ], { resolution: 20, blend: 0.18, noiseAmp: 0.025, noiseFreq: 3.0, seed: 91 });
        const coralCluster = markNamedPart(makeMesh('reef_coral_cluster', coralArchGeo, matCoral));
        coralCluster.position.set(coralBaseX, floorY - 0.04 * S, coralBaseZ);
        animGroup.add(coralCluster);

        // 3 chunky organ-pipe tube sponges on opposite back-right flank
        const spongeBaseX = 0.96 * S;
        const spongeBaseZ = -0.34 * S;
        for (const [si, dx, dz, rTube, hTube, tiltZ] of [
            [1, 0, 0, 0.11 * S, 0.58 * S, 0.08],
            [2, 0.16 * S, 0.12 * S, 0.085 * S, 0.42 * S, -0.14],
            [3, -0.14 * S, 0.14 * S, 0.092 * S, 0.48 * S, 0.16]
        ]) {
            const spGeo = makeLatheProfile([
                [0, 0],
                [rTube * 0.94, 0],
                [rTube * 1.06, hTube * 0.46],
                [rTube * 0.88, hTube * 0.92],
                [rTube * 0.96, hTube],
                [rTube * 0.58, hTube],
                [rTube * 0.52, hTube * 0.32],
                [0, hTube * 0.24]
            ], 12);
            const spMesh = makeMesh(`reef_tube_sponge_${si}`, spGeo, matSponge);
            spMesh.position.set(spongeBaseX + dx, floorY - 0.03 * S, spongeBaseZ + dz);
            spMesh.rotation.set(0.06 * (si - 2), si * 0.9, tiltZ);
            animGroup.add(spMesh);
        }

        // Stylized 5-arm starfish resting on front sand bed
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rArm = (k % 2 === 0 ? 0.22 : 0.09) * S;
            starPts.push([Math.cos(ang) * rArm, Math.sin(ang) * rArm]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.055 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.025 * S }));
        const starfish = markNamedPart(makeMesh('seabed_starfish', starGeo, matCoral));
        starfish.position.set(-0.26 * S, floorY + 0.015 * S, 0.96 * S);
        starfish.rotation.y = 0.45;
        animGroup.add(starfish);

        // Bioluminescent lantern spore pods hanging cleanly from canopy underside
        const podGeo = makeLatheProfile([
            [0, -L.rPod * 1.35],
            [L.rPod * 0.65, -L.rPod * 0.85],
            [L.rPod * 1.0, -L.rPod * 0.05],
            [L.rPod * 0.72, L.rPod * 0.78],
            [0, L.rPod * 1.10]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.92, 0],
            [L.rPod * 0.62, L.rPod * 0.45],
            [0, L.rPod * 0.55]
        ], 10);

        const podAnchors = canopyCrownAnchors.slice(0, 4);
        for (let pi = 0; pi < podAnchors.length; pi++) {
            const ca = podAnchors[pi];
            const dropH = (0.36 + 0.08 * (pi % 2)) * S;
            const px = ca[0] + 0.24 * S;
            const pz = ca[2] + 0.12 * S;
            const topY = ca[1] + 0.02 * S;
            const podY = topY - dropH;

            makeStrutBetween(`spore_pod_stem_${pi + 1}`, [px, topY, pz], [px, podY + L.rPod * 0.7, pz], 0.016 * S, matStipe, { parent: animGroup, embed: 0.02 * S });

            const cap = makeMesh(`spore_pod_cap_${pi + 1}`, capGeo, matBladder);
            cap.position.set(px, podY + L.rPod * 0.55, pz);
            const pod = markNamedPart(makeMesh(`spore_pod_glow_${pi + 1}`, podGeo, matGlow, false));
            pod.position.set(px, podY, pz);
            animGroup.add(cap, pod);
        }
        podGeo.dispose();
        capGeo.dispose();
    }

    bladderGeo.dispose();

    // 5. Standard #15 Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, floorY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.32 * S, floorY + L.canopyH * 0.96, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, sandPad, reefCore], { name: 'col_kelp_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_kelp_canopy_volume',
        type: 'box',
        parentNode: animGroup,
        center: [0.28 * S, floorY + L.canopyH * 0.54, 0.12 * S],
        halfExtents: [1.35 * S, L.canopyH * 0.48, 1.15 * S],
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