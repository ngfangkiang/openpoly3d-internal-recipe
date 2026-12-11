// Asset: autumn_maple_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (hero_tree_foliage) | Rig: static_diorama
// Sculpted vinyl_chibi maple diorama with branching flared trunk, layered cloud-puff canopy & stone lantern.

export const meta = {
    id: 'autumn_maple_tree',
    name: 'Autumn Maple Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'seasonal_palette', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'maple', 'autumn', 'nature', 'foliage', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'crimson_peak', options: ['crimson_peak', 'golden_amber', 'scarlet_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.2, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crimson Peak Maple',
            values: { season: 'crimson_peak', accentColor: '', trunkHeight: 3.2, foliageSpread: 1.0, canopyTiers: 4, hasShrineLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sapling',
            values: { season: 'golden_amber', accentColor: '', trunkHeight: 2.4, foliageSpread: 0.8, canopyTiers: 3, hasShrineLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Ancient Shrine Maple',
            values: { season: 'crimson_peak', accentColor: '', trunkHeight: 4.2, foliageSpread: 1.25, canopyTiers: 5, hasShrineLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern & Fireflies',
            values: { season: 'scarlet_frost', accentColor: '#FF9E2C', trunkHeight: 3.4, foliageSpread: 1.05, canopyTiers: 4, hasShrineLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Golden Canopy Grove',
            values: { season: 'golden_amber', accentColor: '#FFBE42', trunkHeight: 3.6, foliageSpread: 1.15, canopyTiers: 5, hasShrineLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'wooden_garden_bench', 'stone_park_lantern', 'autumn_leaf_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeFlaredRoof, makeImplicitBlob,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['crimson_peak', 'golden_amber', 'scarlet_frost'], 'crimson_peak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.4, 4.2, 3.2);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasShrineLantern, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        crimson_peak: {
            leafPrimary: '#C9382B', leafAccent: '#EB6B24', leafDeep: '#8A1F28',
            moss: '#6B8B3E', soil: '#5B4232', bark: '#593C2A', stone: '#7C838C', glow: '#FF9E2C'
        },
        golden_amber: {
            leafPrimary: '#E38D1E', leafAccent: '#F4BC38', leafDeep: '#B25518',
            moss: '#7B943C', soil: '#634935', bark: '#64442E', stone: '#838788', glow: '#FFBE42'
        },
        scarlet_frost: {
            leafPrimary: '#B82640', leafAccent: '#E85E6B', leafDeep: '#741932',
            moss: '#5C7B52', soil: '#4E3D37', bark: '#4C362C', stone: '#76818E', glow: '#FFB04A'
        }
    };
    const pal = PALETTES[season] || PALETTES.crimson_peak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = trunkHeight / 3.2;
    const L = strictLayout({
        S,
        trunkH: trunkHeight,
        rTrunk: 0.30 * S,
        rPlinthBase: 2.08 * Math.max(0.92, foliageSpread * 0.96),
        rPlinthTop: 1.92 * Math.max(0.92, foliageSpread * 0.96),
        rPlinthSafe: 1.56 * Math.max(0.92, foliageSpread * 0.96),
        plinthH: 0.24 * Math.max(0.9, S),
        turfH: 0.09 * Math.max(0.9, S),
        plinthTopY: 0.31 * Math.max(0.9, S),
        foliageSpread,
        canopyTiers,
        rCanopyBase: 1.18 * foliageSpread * Math.max(0.88, S),
        canopyTopY: 0.31 * Math.max(0.9, S) + trunkHeight + 1.55 * foliageSpread * Math.max(0.88, S),
        lanternX: 0.92 * Math.max(0.92, foliageSpread * 0.95),
        lanternZ: 0.72 * Math.max(0.92, foliageSpread * 0.95)
    });

    const matSoil = makeMat('mat_maple_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_maple_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_maple_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matStone = makeMat('mat_maple_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafPrimary = makeMat('mat_maple_leaf_primary', 'primary_surface', {
        color: pal.leafPrimary, roughness: 0.46, metalness: 0.04, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matLeafAccent = makeMat('mat_maple_leaf_accent', 'cloth_accent', {
        color: pal.leafAccent, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.74, aoTop: 1.08
    });
    const matLeafDeep = makeMat('mat_maple_leaf_deep', 'secondary_trim', {
        color: pal.leafDeep, roughness: 0.50, metalness: 0.04, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matBrass = makeMat('mat_maple_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_maple_glass', 'glass_clear', {
        color: '#FFF1D4', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_maple_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: K.seed + 17, baseColor: pal.moss, tipColor: pal.leafAccent
    });
    const matFern = makeMat('mat_maple_understory', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.74, metalness: 0.02, aoBottom: 0.48
    });

    const plaqueMat = makeCanvasDecal('mat_maple_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A2A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.leafAccent;
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.52);
        for (let i = 0; i < 5; i++) {
            const ang = -Math.PI * 0.5 + (i - 2) * 0.52;
            ctx2d.save();
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(0, 0);
            ctx2d.quadraticCurveTo(w * 0.07, -h * 0.14, 0, -h * (i === 2 ? 0.30 : 0.24));
            ctx2d.quadraticCurveTo(-w * 0.07, -h * 0.14, 0, 0);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(-w * 0.018, 0, w * 0.036, h * 0.18);
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.crimson_peak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maple_leaf_primary) matByName.mat_maple_leaf_primary.color.set(p.leafPrimary);
        if (matByName.mat_maple_leaf_accent) matByName.mat_maple_leaf_accent.color.set(p.leafAccent);
        if (matByName.mat_maple_leaf_deep) matByName.mat_maple_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_maple_moss) matByName.mat_maple_moss.color.set(p.moss);
        if (matByName.mat_maple_soil) matByName.mat_maple_soil.color.set(p.soil);
        if (matByName.mat_maple_bark) matByName.mat_maple_bark.color.set(p.bark);
        if (matByName.mat_maple_stone) matByName.mat_maple_stone.color.set(p.stone);
        if (matByName.mat_maple_glow) {
            matByName.mat_maple_glow.color.set(g);
            setDayEmissive(matByName.mat_maple_glow, g, 0.18);
            setNightEmissive(matByName.mat_maple_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth (watertight lathe base + inset mossy turf cap)
    const plinthPts = [
        [0, 0],
        [L.rPlinthBase * 0.96, 0],
        [L.rPlinthBase, L.plinthH * 0.25],
        [L.rPlinthBase * 0.98, L.plinthH * 0.72],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('maple_diorama_plinth', makeLatheProfile(plinthPts, lodSeg(24, 16)), matSoil));
    animGroup.add(plinthMesh);

    const turfPts = [
        [0, L.plinthH - 0.02],
        [L.rPlinthTop - 0.06, L.plinthH - 0.02],
        [L.rPlinthTop - 0.04, L.plinthH + L.turfH * 0.45],
        [L.rPlinthTop * 0.84, L.plinthH + L.turfH * 0.88],
        [0, L.plinthH + L.turfH]
    ];
    const turfMesh = markNamedPart(makeMesh('maple_moss_mound', makeLatheProfile(turfPts, lodSeg(24, 16)), matMoss));
    animGroup.add(turfMesh);

    // 2. Branching Flared Maple Trunk + Sculpted Surface Roots
    const tree = makeBranchingTree('maple_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.14,
        seed: K.seed
    });
    tree.group.position.set(0, L.plinthTopY - 0.04, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let ri = 0; ri < 4; ri++) {
        const ang = ri * (Math.PI * 0.5) + 0.38 + (rand() - 0.5) * 0.28;
        const rootLen = 0.78 * S + rand() * 0.22 * S;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const rootPts = [
            [cx * L.rTrunk * 0.55, L.plinthTopY + 0.34 * S, cz * L.rTrunk * 0.55],
            [cx * (L.rTrunk + rootLen * 0.42), L.plinthTopY + 0.11 * S, cz * (L.rTrunk + rootLen * 0.42)],
            [cx * (L.rTrunk + rootLen), L.plinthTopY - 0.06, cz * (L.rTrunk + rootLen)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.14 * S, 0.095 * S, 0.035 * S], lodSeg(10, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`maple_buttress_root_${ri + 1}`, rootGeo, matBark));
    }

    const trunkKnot = makeMesh('maple_trunk_knot', makeSmoothBlob(0.11 * S, {
        wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.78, seed: K.seed + 31
    }), matBark);
    trunkKnot.position.set(-L.rTrunk * 0.72, L.plinthTopY + L.trunkH * 0.34, L.rTrunk * 0.35);
    animGroup.add(trunkKnot);

    // 3. Layered Cloud-Puff Vinyl Maple Canopy (anchored to branch tips + tiered crown pads)
    const canopyGroup = makeGroup('maple_canopy_group');
    animGroup.add(canopyGroup);
    const leafMats = [matLeafPrimary, matLeafAccent, matLeafDeep];

    const tipCount = tree.branchTips.length;
    for (let ti = 0; ti < tipCount; ti++) {
        const tip = tree.branchTips[ti];
        const rPuff = (0.52 + (ti % 3) * 0.08) * L.foliageSpread * Math.max(0.86, S);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 2.2,
            scaleX: 1.24, scaleY: 0.62, scaleZ: 1.18, seed: K.seed + 100 + ti * 13
        });
        const puffMat = leafMats[ti % leafMats.length];
        const puff = makeMesh(`maple_branch_puff_${ti + 1}`, puffGeo, puffMat);
        puff.position.set(
            tip.pos[0],
            L.plinthTopY - 0.04 + tip.pos[1] + 0.04 * S,
            tip.pos[2]
        );
        puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        canopyGroup.add(puff);
    }

    const tierConfigs = [
        { yOff: 0.12, rRing: 0.78, rBlob: 0.76, count: 4, sy: 0.60, matIdx: 2 },
        { yOff: 0.48, rRing: 0.66, rBlob: 0.72, count: 4, sy: 0.64, matIdx: 0 },
        { yOff: 0.84, rRing: 0.42, rBlob: 0.66, count: 3, sy: 0.66, matIdx: 1 },
        { yOff: 1.16, rRing: 0.16, rBlob: 0.58, count: 2, sy: 0.70, matIdx: 0 },
        { yOff: 1.44, rRing: 0.04, rBlob: 0.46, count: 1, sy: 0.72, matIdx: 1 }
    ];
    const cCenter = tree.canopyCenter;
    for (let tier = 0; tier < L.canopyTiers; tier++) {
        const cfg = tierConfigs[tier];
        for (let k = 0; k < cfg.count; k++) {
            const ang = (k / cfg.count) * Math.PI * 2 + tier * 0.78;
            const rad = cfg.rRing * L.foliageSpread * Math.max(0.88, S);
            const rBlob = cfg.rBlob * L.foliageSpread * Math.max(0.88, S);
            const padGeo = makeSmoothBlob(rBlob, {
                wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.10, freq: 2.1,
                scaleX: 1.28, scaleY: cfg.sy, scaleZ: 1.22, seed: K.seed + 300 + tier * 29 + k * 7
            });
            const matSel = leafMats[(cfg.matIdx + k) % leafMats.length];
            const pad = makeMesh(`maple_tier_${tier + 1}_pad_${k + 1}`, padGeo, matSel);
            pad.position.set(
                cCenter[0] + Math.cos(ang) * rad,
                L.plinthTopY - 0.04 + cCenter[1] + (cfg.yOff - 0.35) * Math.max(0.88, S),
                cCenter[2] + Math.sin(ang) * rad
            );
            pad.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
            if (tier === L.canopyTiers - 1 && k === 0) markNamedPart(pad);
            canopyGroup.add(pad);
        }
    }

    // 4. Mossy Boulder Cluster (back-left hero asymmetry) & Fallen Leaf Mounds
    const boulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.24 * S, 0.16 * S, 0.12 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.20 * S, 0.15 * S, -0.14 * S], r: 0.22 * S }
    ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: K.seed + 55 });
    const boulder = markNamedPart(makeMesh('maple_mossy_boulder', boulderGeo, matStone));
    boulder.position.set(-0.88 * Math.max(0.92, L.foliageSpread * 0.92), L.plinthTopY - 0.06, -0.58 * Math.max(0.92, L.foliageSpread * 0.92));
    animGroup.add(boulder);

    const boulderCap = makeMesh('maple_boulder_moss_cap', makeSmoothBlob(0.24 * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15, seed: K.seed + 61
    }), matMoss);
    boulderCap.position.set(boulder.position.x + 0.03 * S, L.plinthTopY + 0.44 * S, boulder.position.z + 0.02 * S);
    animGroup.add(boulderCap);

    const fallenSpecs = [
        [-0.58, 0.88, 0.26, 0],
        [0.42, 1.08, 0.22, 1],
        [-1.08, 0.24, 0.24, 2],
        [0.86, -0.68, 0.28, 0],
        [-0.18, -1.04, 0.24, 1]
    ];
    for (let fi = 0; fi < fallenSpecs.length; fi++) {
        const [fx, fz, fr, fMatIdx] = fallenSpecs[fi];
        const clampedR = Math.hypot(fx, fz);
        const scaleClamp = clampedR > L.rPlinthSafe ? (L.rPlinthSafe / clampedR) : 1.0;
        const leafPile = makeMesh(`maple_fallen_leaves_${fi + 1}`, makeSmoothBlob(fr * Math.max(0.9, S), {
            wSeg: 10, hSeg: 6, amp: 0.12, scaleX: 1.42, scaleY: 0.26, scaleZ: 1.24, seed: K.seed + 410 + fi * 11
        }), leafMats[fMatIdx]);
        leafPile.position.set(fx * scaleClamp, L.plinthTopY + 0.01, fz * scaleClamp);
        leafPile.rotation.y = fi * 1.15;
        animGroup.add(leafPile);
    }

    // 5. Grounded Understory Fern Clumps
    const fernSpots = [
        [-0.62, 0.44],
        [0.54, -0.48],
        [-0.52, -0.78],
        [0.34, 0.72]
    ];
    for (let ui = 0; ui < fernSpots.length; ui++) {
        const [ux, uz] = fernSpots[ui];
        const clump = makeGroundFoliageClump(`maple_fern_clump_${ui + 1}`, matFern, {
            blades: 6, width: 0.24 * Math.max(0.9, S), height: 0.34 * Math.max(0.9, S), tiltDeg: 28
        });
        clump.position.set(ux, L.plinthTopY - 0.02, uz);
        clump.rotation.y = ui * 1.48;
        animGroup.add(clump);
    }

    // 6. Hero Asymmetric Stone Garden Lantern (Toro) + Maple Crest Medallion
    if (hasShrineLantern) {
        const lanternGroup = makeGroup('maple_stone_lantern');
        lanternGroup.position.set(L.lanternX, L.plinthTopY - 0.02, L.lanternZ);
        lanternGroup.rotation.y = -0.35;
        animGroup.add(lanternGroup);

        const lBase = markNamedPart(makeMesh('lantern_pedestal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.20, 0.50, 0.04, 2, 2.5)), matStone));
        lBase.position.set(0, 0.10, 0);
        lanternGroup.add(lBase);

        mountSurfaceDecal('lantern_maple_crest', lBase, plaqueMat, [0.16, 0.16], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: lanternGroup
        });

        const lPillar = makeMesh('lantern_shaft', makeRoundedBox(0.24, 0.54, 0.24, 0.03, 2, 2.5, 0.88), matStone);
        lPillar.position.set(0, 0.45, 0);
        lanternGroup.add(lPillar);

        const lPlatform = makeMesh('lantern_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.11, 0.46, 0.03, 2, 2.4)), matStone);
        lPlatform.position.set(0, 0.75, 0);
        lanternGroup.add(lPlatform);

        const chamberY = 0.96;
        const postGeo = makeRoundedBox(0.06, 0.30, 0.06, 0.012, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lp = makeMesh(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matStone);
                lp.position.set(sx * 0.14, chamberY, sz * 0.14);
                lanternGroup.add(lp);
            }
        }
        postGeo.dispose();

        const lGlass = makeMesh('lantern_shoji_glass', makeRoundedBox(0.24, 0.26, 0.24, 0.015, 1, 2.5), matGlass, false);
        lGlass.position.set(0, chamberY, 0);
        lanternGroup.add(lGlass);

        const lCore = markNamedPart(makeMesh('lantern_ember_core', makeSmoothBlob(0.085, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95, seed: K.seed + 77
        }), matGlow, false));
        lCore.position.set(0, chamberY, 0);
        lanternGroup.add(lCore);

        const lRoof = markNamedPart(makeMesh('lantern_pagoda_roof', makeFlaredRoof(0.66, 0.24, 0.66, 0.07, 0.05, { ridgeAxis: 'x' }), matStone));
        lRoof.position.set(0, 1.10, 0);
        lanternGroup.add(lRoof);

        const finialPts = [[0, 0], [0.075, 0], [0.065, 0.05], [0.03, 0.10], [0.055, 0.14], [0.02, 0.20], [0, 0.23]];
        const lFinial = makeMesh('lantern_brass_finial', makeLatheProfile(finialPts, lodSeg(14, 10)), matBrass);
        lFinial.position.set(0, 1.33, 0);
        lanternGroup.add(lFinial);

        const stepStoneGeo = makeRoundedBox(0.42, 0.07, 0.32, 0.03, 2, 2.4);
        const step1 = makeMesh('maple_stepping_stone_1', stepStoneGeo, matStone);
        step1.position.set(0.22, L.plinthTopY + 0.015, 1.12 * Math.max(0.92, L.foliageSpread * 0.92));
        step1.rotation.y = 0.24;
        const step2 = makeMesh('maple_stepping_stone_2', stepStoneGeo, matStone);
        step2.position.set(0.62, L.plinthTopY + 0.015, 1.24 * Math.max(0.92, L.foliageSpread * 0.92));
        step2.rotation.y = -0.18;
        animGroup.add(step1, step2);
        stepStoneGeo.dispose();
    }

    // 7. Subtle Night Firefly Accents (localized <= 10% emissive budget)
    const fireflyCoords = [
        [0.64 * L.foliageSpread, L.plinthTopY + L.trunkH * 0.72, 0.78 * L.foliageSpread],
        [-0.72 * L.foliageSpread, L.plinthTopY + L.trunkH * 0.85, 0.44 * L.foliageSpread],
        [0.18 * L.foliageSpread, L.plinthTopY + L.trunkH * 0.62, -0.82 * L.foliageSpread]
    ];
    const ffGeo = makeSmoothBlob(0.038, { wSeg: 8, hSeg: 6, amp: 0.05, seed: K.seed + 91 });
    for (let fi = 0; fi < fireflyCoords.length; fi++) {
        const ff = makeMesh(`maple_firefly_${fi + 1}`, ffGeo, matGlow, false);
        ff.position.set(fireflyCoords[fi][0], fireflyCoords[fi][1], fireflyCoords[fi][2]);
        ff.userData.allowFloat = true;
        animGroup.add(ff);
    }
    ffGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_maple_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_maple_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_maple_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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