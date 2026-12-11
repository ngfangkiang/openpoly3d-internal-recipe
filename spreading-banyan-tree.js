// Asset: spreading_banyan_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (Hero Tree Foliage — Miniature Diorama) | Rig: static_diorama
// License: MIT

export const meta = {
    id: 'spreading_banyan_tree',
    name: 'Spreading Banyan Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'shrine_landmark', 'equippable_sockets'],
    sceneTags: ['tree', 'banyan', 'nature', 'forest', 'tropical', 'roots', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'lush_emerald', options: ['lush_emerald', 'golden_monsoon', 'twilight_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        aerialRootPillars: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRootShrineAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sacred Emerald Banyan',
            values: { season: 'lush_emerald', accentColor: '', trunkHeight: 3.2, foliageSpread: 1.0, aerialRootPillars: 6, hasRootShrineAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Grove Banyan',
            values: { season: 'lush_emerald', accentColor: '', trunkHeight: 2.6, foliageSpread: 0.85, aerialRootPillars: 4, hasRootShrineAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Elder Canopy',
            values: { season: 'golden_monsoon', accentColor: '', trunkHeight: 3.8, foliageSpread: 1.2, aerialRootPillars: 8, hasRootShrineAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Spirit Lantern Grove',
            values: { season: 'twilight_spirit', accentColor: '#FF9E2C', trunkHeight: 3.4, foliageSpread: 1.05, aerialRootPillars: 6, hasRootShrineAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Wild Banyan',
            values: { season: 'golden_monsoon', accentColor: '#00E5FF', trunkHeight: 2.8, foliageSpread: 1.15, aerialRootPillars: 8, hasRootShrineAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_forest_shrine', 'tropical_fern_cluster', 'ancient_stone_bridge', 'spirit_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeBranchingTree, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['lush_emerald', 'golden_monsoon', 'twilight_spirit'], 'lush_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 3.8, 3.2);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const aerialRootPillars = clampInt(options.aerialRootPillars, 4, 8, 6);
    const hasRootShrineAndLantern = options.hasRootShrineAndLantern !== undefined ? Boolean(options.hasRootShrineAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        season, accentColor, trunkHeight, foliageSpread,
        aerialRootPillars, hasRootShrineAndLantern, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        lush_emerald: {
            bark: '#6E4726', rootWood: '#5A3A22', canopyMain: '#3B8C5A', canopyLight: '#56A846',
            canopyDeep: '#2E6F40', stone: '#7A828E', moss: '#4E9A42', cloth: '#C93B4B', glow: '#FF9E2C'
        },
        golden_monsoon: {
            bark: '#654124', rootWood: '#52331C', canopyMain: '#7C9A38', canopyLight: '#B8A838',
            canopyDeep: '#4E6B2B', stone: '#757C86', moss: '#688F38', cloth: '#D4A24C', glow: '#FF9E2C'
        },
        twilight_spirit: {
            bark: '#4D3628', rootWood: '#3D291E', canopyMain: '#2E6F5E', canopyLight: '#46A088',
            canopyDeep: '#214E46', stone: '#68707E', moss: '#3B8C6E', cloth: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.lush_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        trunkHeight: trunkHeight * S,
        foliageSpread,
        aerialRootPillars,
        hasRootShrineAndLantern,
        plinthW: 5.4 * foliageSpread * S,
        plinthH: 0.26 * S,
        plinthD: 5.1 * foliageSpread * S,
        moundW: 4.5 * foliageSpread * S,
        moundH: 0.22 * S,
        moundD: 4.2 * foliageSpread * S,
        rTrunkBase: 0.54 * S,
        canopySpanX: 2.55 * foliageSpread * S,
        canopySpanZ: 2.35 * foliageSpread * S,
        canopyBaseY: (trunkHeight * 0.78 + 0.26) * S,
        shrineW: 0.64 * S,
        shrineH: 0.78 * S,
        shrineD: 0.54 * S
    });

    const matBark = makeMat('mat_banyan_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matRoot = makeMat('mat_banyan_root', 'wood_natural', {
        color: pal.rootWood, roughness: 0.82, metalness: 0.03,
        microKind: 'bark'
    });
    const matCanopyMain = makeMat('mat_banyan_canopy_main', 'primary_surface', {
        color: pal.canopyMain, roughness: 0.76, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.42
    });
    const matCanopyLight = makeMat('mat_banyan_canopy_light', 'secondary_trim', {
        color: pal.canopyLight, roughness: 0.72, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.36
    });
    const matCanopyDeep = makeMat('mat_banyan_canopy_deep', 'primary_surface', {
        color: pal.canopyDeep, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.48
    });
    const matStone = makeMat('mat_banyan_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_banyan_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matCloth = makeMat('mat_banyan_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBronze = makeMat('mat_banyan_bronze', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_banyan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.lush_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banyan_bark) matByName.mat_banyan_bark.color.set(p.bark);
        if (matByName.mat_banyan_root) matByName.mat_banyan_root.color.set(p.rootWood);
        if (matByName.mat_banyan_canopy_main) matByName.mat_banyan_canopy_main.color.set(p.canopyMain);
        if (matByName.mat_banyan_canopy_light) matByName.mat_banyan_canopy_light.color.set(p.canopyLight);
        if (matByName.mat_banyan_canopy_deep) matByName.mat_banyan_canopy_deep.color.set(p.canopyDeep);
        if (matByName.mat_banyan_stone) matByName.mat_banyan_stone.color.set(p.stone);
        if (matByName.mat_banyan_moss) matByName.mat_banyan_moss.color.set(p.moss);
        if (matByName.mat_banyan_cloth) matByName.mat_banyan_cloth.color.set(p.cloth);
        if (matByName.mat_banyan_glow) {
            matByName.mat_banyan_glow.color.set(g);
            setDayEmissive(matByName.mat_banyan_glow, g, 0.25);
            setNightEmissive(matByName.mat_banyan_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Plinth & Stepped Moss Mound
    const plinth = markNamedPart(makeMesh(
        'banyan_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45, 0.94)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const mossMound = markNamedPart(makeMesh(
        'banyan_moss_mound',
        makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.09 * S, 2, 2.5, 0.90),
        matMoss
    ));
    mossMound.position.set(0, L.plinthH + L.moundH * 0.5 - 0.02 * S, 0);
    animGroup.add(mossMound);

    const groundTopY = L.plinthH + L.moundH - 0.03 * S;

    // 2. Hero Branching Banyan Core Trunk (1.65x Root Flare)
    const coreTree = makeBranchingTree('banyan_core_trunk', matBark, {
        trunkHeight: L.trunkHeight,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 6,
        subBranches: 2,
        lean: 0.06,
        seed: 42
    });
    coreTree.group.position.set(0, groundTopY - 0.04 * S, 0);
    markNamedPart(coreTree.trunkMesh);
    animGroup.add(coreTree.group);

    // 3. Sweeping Buttress Roots & Horizontal Spreading Boughs
    const buttressAngles = [0.25, 1.28, 2.35, 3.45, 4.48, 5.42];
    for (const [idx, ang] of buttressAngles.entries()) {
        const reach = (1.35 + (idx % 2) * 0.28) * L.foliageSpread * S;
        const bx = Math.cos(ang) * reach;
        const bz = Math.sin(ang) * reach * 0.92;
        const rootCurve = [
            [Math.cos(ang) * L.rTrunkBase * 0.45, groundTopY + L.trunkHeight * 0.34, Math.sin(ang) * L.rTrunkBase * 0.45],
            [bx * 0.52, groundTopY + L.trunkHeight * 0.14, bz * 0.52],
            [bx * 0.85, groundTopY + 0.08 * S, bz * 0.85],
            [bx, groundTopY - 0.05 * S, bz]
        ];
        const rootGeo = makeTaperedTube(rootCurve, [0.24 * S, 0.20 * S, 0.15 * S, 0.11 * S], 10, 8, {
            profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        });
        const rootMesh = makeMesh(`buttress_root_${idx + 1}`, rootGeo, matBark);
        if (idx === 0) markNamedPart(rootMesh);
        animGroup.add(rootMesh);
    }

    // Spreading lateral boughs that carry the wide banyan crown and drop aerial prop roots
    const boughSpecs = [
        { ang: 0.32, span: 1.95, lift: 0.76, r0: 0.25, r1: 0.13 },
        { ang: 1.18, span: 1.82, lift: 0.82, r0: 0.23, r1: 0.12 },
        { ang: 2.05, span: 1.90, lift: 0.74, r0: 0.24, r1: 0.13 },
        { ang: 2.88, span: 1.78, lift: 0.84, r0: 0.22, r1: 0.12 },
        { ang: 3.65, span: 1.98, lift: 0.78, r0: 0.25, r1: 0.13 },
        { ang: 4.42, span: 1.85, lift: 0.80, r0: 0.23, r1: 0.12 },
        { ang: 5.18, span: 1.92, lift: 0.75, r0: 0.24, r1: 0.13 },
        { ang: 5.86, span: 1.76, lift: 0.83, r0: 0.22, r1: 0.12 }
    ];

    const boughEndpoints = [];
    for (const [bi, bSpec] of boughSpecs.entries()) {
        const reach = bSpec.span * L.foliageSpread * S;
        const startY = groundTopY + L.trunkHeight * 0.58;
        const midY = groundTopY + L.trunkHeight * (bSpec.lift + 0.06);
        const endY = groundTopY + L.trunkHeight * bSpec.lift;
        const ex = Math.cos(bSpec.ang) * reach;
        const ez = Math.sin(bSpec.ang) * reach * 0.92;
        const pts = [
            [Math.cos(bSpec.ang) * 0.22 * S, startY, Math.sin(bSpec.ang) * 0.22 * S],
            [ex * 0.55, midY, ez * 0.55],
            [ex, endY, ez]
        ];
        const boughGeo = makeTaperedTube(pts, [bSpec.r0 * S, (bSpec.r0 * 0.72) * S, bSpec.r1 * S], 10, 8, {
            profile: 'round', capEnds: true
        });
        const boughMesh = makeMesh(`spreading_bough_${bi + 1}`, boughGeo, matBark);
        if (bi === 0) markNamedPart(boughMesh);
        animGroup.add(boughMesh);
        boughEndpoints.push({ x: ex, y: endY, z: ez, ang: bSpec.ang });
    }

    // 4. Signature Banyan Aerial Prop-Root Pillars (Structure Knob: 4..8 Pillars)
    for (let pi = 0; pi < L.aerialRootPillars; pi++) {
        const anchor = boughEndpoints[pi % boughEndpoints.length];
        const px = anchor.x * 0.84;
        const pz = anchor.z * 0.84;
        const topY = anchor.y + 0.04 * S;
        const midCurveX = px + Math.cos(anchor.ang + 0.4) * 0.06 * S;
        const midCurveZ = pz + Math.sin(anchor.ang + 0.4) * 0.06 * S;

        const pillarPts = [
            [px, topY, pz],
            [midCurveX, (topY + groundTopY) * 0.52, midCurveZ],
            [px * 1.03, groundTopY - 0.05 * S, pz * 1.03]
        ];
        const pillarGeo = makeTaperedTube(pillarPts, [0.11 * S, 0.085 * S, 0.14 * S], 10, 8, {
            profile: 'round', capEnds: true
        });
        const pillarMesh = makeMesh(`aerial_root_pillar_${pi + 1}`, pillarGeo, matRoot);
        if (pi === 0) markNamedPart(pillarMesh);
        animGroup.add(pillarMesh);

        // Root foot pad where the aerial root anchors into the moss mound
        const footPad = makeMesh(
            `aerial_root_foot_${pi + 1}`,
            makeSmoothBlob(0.19 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.25, seed: 100 + pi }),
            matRoot
        );
        footPad.position.set(px * 1.03, groundTopY + 0.02 * S, pz * 1.03);
        animGroup.add(footPad);
    }

    // 5. Trunk Sacred Rope Sash & Carved Medallion Decal (Hero Visual Anchor)
    const sashY = groundTopY + L.trunkHeight * 0.38;
    const trunkSash = markNamedPart(makeMesh(
        'banyan_sacred_sash',
        makeRoundedBox(L.rTrunkBase * 2.15, 0.24 * S, L.rTrunkBase * 2.12, 0.06 * S, 2, 2.5),
        matCloth
    ));
    trunkSash.position.set(0, sashY, 0);
    animGroup.add(trunkSash);

    const ropeTrim = makeMesh(
        'banyan_sash_gold_rope',
        makeRoundedBox(L.rTrunkBase * 2.22, 0.07 * S, L.rTrunkBase * 2.19, 0.025 * S, 2, 2.5),
        matBronze
    );
    ropeTrim.position.set(0, sashY + 0.06 * S, 0);
    animGroup.add(ropeTrim);

    const motifDecalMat = makeCanvasDecal('mat_banyan_spirit_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.cloth, primaryColor: '#FFE082', accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.16,
        clipCircle: true, nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('banyan_sash_medallion', trunkSash, motifDecalMat, [0.21 * S, 0.21 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Layered Cloud-Puff Vinyl Canopy Crown (Multi-Tiered Spreading Silhouette)
    const canopyCenterY = groundTopY + L.trunkHeight * 0.92;
    const crownApex = markNamedPart(makeMesh(
        'canopy_crown_apex',
        makeSmoothBlob(1.42 * L.foliageSpread * S, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.2,
            scaleX: 1.55, scaleY: 0.56, scaleZ: 1.45, seed: 11
        }),
        matCanopyLight
    ));
    crownApex.position.set(0, canopyCenterY + 0.52 * S, -0.06 * S);
    animGroup.add(crownApex);

    const canopyLobes = [
        { name: 'canopy_lobe_front_l', x: 1.28, y: 0.08, z: 1.05, r: 1.18, sx: 1.42, sy: 0.54, sz: 1.28, mat: matCanopyMain, seed: 21 },
        { name: 'canopy_lobe_front_r', x: -1.32, y: 0.04, z: 0.98, r: 1.15, sx: 1.38, sy: 0.52, sz: 1.25, mat: matCanopyLight, seed: 22 },
        { name: 'canopy_lobe_rear_l', x: 1.36, y: 0.14, z: -1.08, r: 1.24, sx: 1.45, sy: 0.56, sz: 1.32, mat: matCanopyDeep, seed: 23 },
        { name: 'canopy_lobe_rear_r', x: -1.26, y: 0.18, z: -1.12, r: 1.22, sx: 1.40, sy: 0.55, sz: 1.30, mat: matCanopyMain, seed: 24 },
        { name: 'canopy_lobe_east', x: 1.92, y: -0.10, z: 0.04, r: 1.08, sx: 1.32, sy: 0.50, sz: 1.36, mat: matCanopyDeep, seed: 25 },
        { name: 'canopy_lobe_west', x: -1.88, y: -0.06, z: -0.05, r: 1.10, sx: 1.34, sy: 0.50, sz: 1.34, mat: matCanopyMain, seed: 26 },
        { name: 'canopy_lobe_north', x: 0.08, y: 0.24, z: -1.62, r: 1.16, sx: 1.48, sy: 0.54, sz: 1.22, mat: matCanopyLight, seed: 27 },
        { name: 'canopy_lobe_south_brow', x: -0.06, y: 0.22, z: 1.54, r: 1.06, sx: 1.44, sy: 0.50, sz: 1.18, mat: matCanopyLight, seed: 28 }
    ];

    for (const lobe of canopyLobes) {
        const lobeMesh = makeMesh(
            lobe.name,
            makeSmoothBlob(lobe.r * L.foliageSpread * S, {
                wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.4,
                scaleX: lobe.sx, scaleY: lobe.sy, scaleZ: lobe.sz, seed: lobe.seed
            }),
            lobe.mat
        );
        lobeMesh.position.set(
            lobe.x * L.foliageSpread * S,
            canopyCenterY + lobe.y * S,
            lobe.z * L.foliageSpread * S
        );
        if (lobe.name === 'canopy_lobe_front_l') markNamedPart(lobeMesh);
        animGroup.add(lobeMesh);
    }

    // 7. Grounded Moss Boulders, Stepping Stones & Understory Shrubs (Clamped Inside Plinth)
    const boulderSpecs = [
        [-1.52 * L.foliageSpread * S, groundTopY + 0.14 * S, 1.32 * L.foliageSpread * S, 0.34 * S, 0.12],
        [1.64 * L.foliageSpread * S, groundTopY + 0.16 * S, -1.24 * L.foliageSpread * S, 0.38 * S, -0.18],
        [-1.48 * L.foliageSpread * S, groundTopY + 0.12 * S, -1.36 * L.foliageSpread * S, 0.30 * S, 0.22]
    ];
    for (const [ri, [rx, ry, rz, rad, rotY]] of boulderSpecs.entries()) {
        const rock = makeMesh(
            `moss_boulder_${ri + 1}`,
            makeSmoothBlob(rad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 50 + ri }),
            matStone
        );
        rock.position.set(rx, ry, rz);
        rock.rotation.y = rotY;
        animGroup.add(rock);
    }

    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.3, scaleY: 0.76, scaleZ: 1.2, seed: 77 });
    for (const [si, [sx, sz]] of [
        [1, [1.38 * L.foliageSpread * S, 1.36 * L.foliageSpread * S]],
        [2, [-1.18 * L.foliageSpread * S, 1.52 * L.foliageSpread * S]],
        [3, [0.42 * L.foliageSpread * S, -1.68 * L.foliageSpread * S]]
    ]) {
        const shrub = makeMesh(`understory_shrub_${si}`, shrubGeo, matCanopyLight);
        shrub.position.set(sx, groundTopY + 0.14 * S, sz);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // Front stepping stones leading to the tree hollow
    for (const [stIdx, [stX, stZ, stW, stD]] of [
        [1, [0.05 * S, 1.65 * L.foliageSpread * S, 0.58 * S, 0.42 * S]],
        [2, [0.18 * S, 2.08 * L.foliageSpread * S, 0.50 * S, 0.36 * S]]
    ]) {
        const stepStone = makeMesh(
            `stepping_stone_${stIdx}`,
            makeRoundedBox(stW, 0.08 * S, stD, 0.025 * S, 1, 2.4),
            matStone
        );
        stepStone.position.set(stX, groundTopY + 0.025 * S, stZ);
        animGroup.add(stepStone);
    }

    // 8. Hero Asymmetric Focal Accents: Root-Hollow Spirit Shrine & Hanging Bough Lantern
    if (L.hasRootShrineAndLantern) {
        const shrineX = 0.88 * L.foliageSpread * S;
        const shrineZ = 1.18 * L.foliageSpread * S;

        const shrineBase = markNamedPart(makeMesh(
            'banyan_root_shrine_base',
            makeRoundedBox(L.shrineW, 0.22 * S, L.shrineD, 0.04 * S, 2, 2.5, 0.92),
            matStone
        ));
        shrineBase.position.set(shrineX, groundTopY + 0.10 * S, shrineZ);
        animGroup.add(shrineBase);

        const shrineBody = makeMesh(
            'banyan_root_shrine_body',
            makeRoundedBox(L.shrineW * 0.78, 0.42 * S, L.shrineD * 0.76, 0.035 * S, 2, 2.45, 0.92),
            matBark
        );
        shrineBody.position.set(shrineX, groundTopY + 0.40 * S, shrineZ);
        animGroup.add(shrineBody);

        const shrineCore = makeMesh(
            'banyan_shrine_spirit_gem',
            makeRoundedBox(0.18 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matGlow,
            false
        );
        shrineCore.position.set(shrineX, groundTopY + 0.40 * S, shrineZ + L.shrineD * 0.38);
        animGroup.add(shrineCore);

        const shrineRoof = makeMesh(
            'banyan_root_shrine_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shrineW * 1.12, 0.14 * S, L.shrineD * 1.12, 0.035 * S, 2, 2.4, 0.82)),
            matStone
        );
        shrineRoof.position.set(shrineX, groundTopY + 0.66 * S, shrineZ);
        animGroup.add(shrineRoof);

        // Hanging bronze spirit lantern suspended from the front-left spreading bough
        const boughAnchor = boughEndpoints[0];
        const lanX = boughAnchor.x * 0.66;
        const lanZ = boughAnchor.z * 0.66 + 0.18 * S;
        const hangerTopY = boughAnchor.y - 0.02 * S;
        const lanCenterY = hangerTopY - 0.54 * S;

        makeStrutBetween(
            'lantern_hanging_chain',
            [lanX, hangerTopY, lanZ],
            [lanX, lanCenterY + 0.16 * S, lanZ],
            0.018 * S,
            matBronze,
            { parent: animGroup, embed: 0.02 * S }
        );

        const lanternCap = makeMesh(
            'banyan_lantern_cap',
            makeRoundedBox(0.34 * S, 0.09 * S, 0.34 * S, 0.025 * S, 2, 2.4, 0.78),
            matBronze
        );
        lanternCap.position.set(lanX, lanCenterY + 0.14 * S, lanZ);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh(
            'banyan_lantern_glow_core',
            makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.5),
            matGlow,
            false
        ));
        lanternCore.position.set(lanX, lanCenterY, lanZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'banyan_lantern_base',
            makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.4),
            matBronze
        );
        lanternBase.position.set(lanX, lanCenterY - 0.14 * S, lanZ);
        animGroup.add(lanternBase);
    }

    // 9. Hardware Interface Contracts: Standard Sockets & Physics Colliders
    addSocket('front_entry', animGroup, [0, groundTopY, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, canopyCenterY + 0.88 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('familiar_perch', animGroup, [boughEndpoints[1].x * 0.72, boughEndpoints[1].y + 0.11 * S, boughEndpoints[1].z * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinth, mossMound, coreTree.trunkMesh], {
        name: 'col_banyan_trunk_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'foliage'
    });
    addAutoCollider(crownApex, {
        name: 'col_banyan_canopy',
        type: 'sphere',
        parentNode: animGroup,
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