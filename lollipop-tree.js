// Asset: lollipop_tree | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Candy Swirl Lollipop Tree on frosted wafer plinth with helical ribbon trunk, sculpted swirl crown, cloud puffs, and localized sugar-lanterns.

export const meta = {
    id: 'lollipop_tree',
    name: 'Candy Swirl Lollipop Tree',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'lollipop', 'candy', 'fairytale', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_berry', 'lemon_blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.2, step: 0.2 },
        canopyPuffs: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasCandyOrnaments: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream',
            values: { colorway: 'strawberry_cream', accentColor: '', trunkHeight: 2.4, canopyPuffs: 5, hasCandyOrnaments: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Mint Pop',
            values: { colorway: 'mint_berry', accentColor: '', trunkHeight: 1.8, canopyPuffs: 3, hasCandyOrnaments: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sugar Grove',
            values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', trunkHeight: 3.2, canopyPuffs: 7, hasCandyOrnaments: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Berry Glow',
            values: { colorway: 'lemon_blueberry', accentColor: '#00E5FF', trunkHeight: 2.6, canopyPuffs: 5, hasCandyOrnaments: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Lush Bare Mint',
            values: { colorway: 'mint_berry', accentColor: '#FF3B6B', trunkHeight: 2.2, canopyPuffs: 7, hasCandyOrnaments: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['candy_cane_archway', 'gingerbread_cottage', 'gumdrop_bush_cluster', 'frosting_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_berry', 'lemon_blueberry'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.8, 3.2, 2.4);
    const canopyPuffs = clampInt(options.canopyPuffs, 3, 7, 5);
    const hasCandyOrnaments = options.hasCandyOrnaments !== undefined ? Boolean(options.hasCandyOrnaments) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyPuffs, hasCandyOrnaments, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        strawberry_cream: {
            candyMain: '#F25C78',
            candyAlt: '#FF9EBB',
            cream: '#FFF6E5',
            ribbon: '#D9385A',
            frosting: '#79C96E',
            wafer: '#C98E54',
            trunk: '#FFF2DC',
            sprinkleA: '#FFD147',
            sprinkleB: '#53C7F0',
            glow: '#FF9E2C'
        },
        mint_berry: {
            candyMain: '#38B89A',
            candyAlt: '#8AE3C8',
            cream: '#F4FFF9',
            ribbon: '#C93B6B',
            frosting: '#67B85C',
            wafer: '#B8814C',
            trunk: '#F3FBF7',
            sprinkleA: '#FF6B8B',
            sprinkleB: '#FFE066',
            glow: '#FF9E2C'
        },
        lemon_blueberry: {
            candyMain: '#4E7CE6',
            candyAlt: '#90B4FF',
            cream: '#FFFBE6',
            ribbon: '#F2B830',
            frosting: '#64B37A',
            wafer: '#BA8552',
            trunk: '#FFF9E8',
            sprinkleA: '#FF5E8E',
            sprinkleB: '#5EEAD4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        frostH: 0.14 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.34 * S,
        rTrunkMid: 0.21 * S,
        rTrunkTop: 0.18 * S,
        rHeroDisc: 0.92 * S,
        heroDiscThick: 0.44 * S,
        crownBaseY: (0.24 + 0.10 + trunkHeight) * S,
        crownCenterY: (0.24 + 0.10 + trunkHeight + 0.84) * S,
        crownTopY: (0.24 + 0.10 + trunkHeight + 1.82) * S,
        canopyPuffs,
        hasCandyOrnaments,
        perchX: 0.86 * S,
        perchY: (0.24 + 0.10 + trunkHeight + 0.34) * S,
        perchZ: 0.36 * S
    });

    const matWafer = makeMat('mat_lollipop_wafer', 'stone_mineral', {
        color: pal.wafer, roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matFrosting = makeMat('mat_lollipop_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.72, metalness: 0.02, aoBottom: 0.72
    });
    const matTrunk = makeMat('mat_lollipop_trunk', 'wood_natural', {
        color: pal.trunk, roughness: 0.46, metalness: 0.04, microKind: 'bark'
    });
    const matCandyMain = makeMat('mat_lollipop_candy_main', 'secondary_trim', {
        color: pal.candyMain, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCandyAlt = makeMat('mat_lollipop_candy_alt', 'primary_surface', {
        color: pal.candyAlt, roughness: 0.52, metalness: 0.03
    });
    const matCream = makeMat('mat_lollipop_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.42, metalness: 0.04
    });
    const matRibbon = makeMat('mat_lollipop_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_lollipop_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSprinkleA = makeMat('mat_lollipop_sprinkle_a', 'glass_clear', {
        color: pal.sprinkleA, roughness: 0.12, metalness: 0.06, clearcoat: 0.6, clearcoatRoughness: 0.1
    });
    const matSprinkleB = makeMat('mat_lollipop_sprinkle_b', 'glass_clear', {
        color: pal.sprinkleB, roughness: 0.12, metalness: 0.06, clearcoat: 0.6, clearcoatRoughness: 0.1
    });
    const matLanternGlow = makeMat('mat_lollipop_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lollipop_wafer) matByName.mat_lollipop_wafer.color.set(p.wafer);
        if (matByName.mat_lollipop_frosting) matByName.mat_lollipop_frosting.color.set(p.frosting);
        if (matByName.mat_lollipop_trunk) matByName.mat_lollipop_trunk.color.set(p.trunk);
        if (matByName.mat_lollipop_candy_main) matByName.mat_lollipop_candy_main.color.set(p.candyMain);
        if (matByName.mat_lollipop_candy_alt) matByName.mat_lollipop_candy_alt.color.set(p.candyAlt);
        if (matByName.mat_lollipop_cream) matByName.mat_lollipop_cream.color.set(p.cream);
        if (matByName.mat_lollipop_ribbon) matByName.mat_lollipop_ribbon.color.set(p.ribbon);
        if (matByName.mat_lollipop_sprinkle_a) matByName.mat_lollipop_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_lollipop_sprinkle_b) matByName.mat_lollipop_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_lollipop_lantern_glow) {
            matByName.mat_lollipop_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lollipop_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lollipop_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Wafer & Frosting Miniature Plinth (watertight Lathe)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.24],
        [L.rPlinth * 0.99, L.plinthH * 0.78],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('lollipop_wafer_plinth', makeLatheProfile(plinthPts, lodSeg(24, 14)), matWafer));
    animGroup.add(plinthMesh);

    const frostPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.88, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.91, L.plinthH + L.frostH * 0.45],
        [L.rPlinth * 0.82, L.plinthH + L.frostH],
        [0, L.plinthH + L.frostH + 0.03 * S]
    ];
    const frostMesh = markNamedPart(makeMesh('lollipop_frosting_mound', makeLatheProfile(frostPts, lodSeg(24, 14)), matFrosting));
    animGroup.add(frostMesh);

    // 2. Flared Vinyl Trunk + Helical Peppermint Ribbon + 4 Root Buttresses
    const trunkBaseY = L.plinthH + L.frostH - 0.04 * S;
    const evalTrunkR = (y) => {
        const t = Math.max(0, Math.min(1, (y - trunkBaseY) / L.trunkH));
        const rootFlare = Math.pow(1 - t, 3.2) * (L.rTrunkBase - L.rTrunkMid);
        const topTaper = (L.rTrunkMid - L.rTrunkTop) * t;
        const neckBulb = Math.sin(t * Math.PI) * 0.014 * S;
        return L.rTrunkMid + rootFlare - topTaper + neckBulb;
    };

    const trunkPairs = [[0, trunkBaseY]];
    const trunkSteps = 12;
    for (let i = 0; i <= trunkSteps; i++) {
        const y = trunkBaseY + (i / trunkSteps) * L.trunkH;
        trunkPairs.push([evalTrunkR(y), y]);
    }
    trunkPairs.push([0, trunkBaseY + L.trunkH + 0.04 * S]);
    const trunkMesh = markNamedPart(makeMesh('lollipop_candy_trunk', makeLatheProfile(trunkPairs, lodSeg(20, 12)), matTrunk));
    animGroup.add(trunkMesh);

    const stripeGeo = wrapRibbonOnSurface(
        (y) => evalTrunkR(y),
        trunkBaseY + 0.10 * S,
        trunkBaseY + L.trunkH - 0.14 * S,
        { turns: 2.6, samples: lodSeg(48, 28), thickness: 0.026 * S, width: 0.095 * S, embed: 0.010 * S, profile: 'strap' }
    );
    const stripeMesh = markNamedPart(makeMesh('lollipop_trunk_swirl_ribbon', stripeGeo, matCandyMain));
    animGroup.add(stripeMesh);

    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const rootPts = [
            [Math.cos(ang) * L.rTrunkMid * 0.55, trunkBaseY + 0.34 * S, Math.sin(ang) * L.rTrunkMid * 0.55],
            [Math.cos(ang) * L.rTrunkBase * 1.12, trunkBaseY + 0.16 * S, Math.sin(ang) * L.rTrunkBase * 1.12],
            [Math.cos(ang) * L.rTrunkBase * 1.62, trunkBaseY + 0.01 * S, Math.sin(ang) * L.rTrunkBase * 1.62]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.11 * S, 0.095 * S, 0.055 * S], lodSeg(10, 6), lodSeg(8, 6));
        const rootMesh = makeMesh(`lollipop_root_flare_${r + 1}`, rootGeo, matTrunk);
        animGroup.add(rootMesh);
    }

    // 3. Hero Swirl Lollipop Crown (Central Pillowy Disc + Dual-Face 512px Swirl Decals + Rim Pipings)
    const discPairs = [
        [0, -L.heroDiscThick * 0.5],
        [L.rHeroDisc * 0.72, -L.heroDiscThick * 0.5],
        [L.rHeroDisc * 0.94, -L.heroDiscThick * 0.34],
        [L.rHeroDisc, 0],
        [L.rHeroDisc * 0.94, L.heroDiscThick * 0.34],
        [L.rHeroDisc * 0.72, L.heroDiscThick * 0.5],
        [0, L.heroDiscThick * 0.5]
    ];
    const heroDiscGeo = makeLatheProfile(discPairs, lodSeg(28, 16));
    const heroDisc = markNamedPart(makeMesh('lollipop_hero_disc', heroDiscGeo, matCandyMain));
    heroDisc.position.set(0, L.crownCenterY, 0);
    heroDisc.rotation.x = Math.PI * 0.5;
    animGroup.add(heroDisc);

    // Sculpted glossy cream rim piping around the hero lollipop equator
    const rimPts = [];
    const rimSegs = lodSeg(24, 14);
    for (let i = 0; i <= rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const rRim = L.rHeroDisc * 0.99;
        rimPts.push([Math.cos(a) * rRim, L.crownCenterY + Math.sin(a) * rRim, 0]);
    }
    const rimPiping = makeMesh('lollipop_hero_rim_piping', makeTaperedTube(rimPts, 0.055 * S, rimSegs, lodSeg(8, 6), { closed: true }), matCream);
    animGroup.add(rimPiping);

    // 512px Glossy Painted Candy Swirl Medallion on both +Z and -Z faces (Back-3/4 Detail!)
    const swirlDecalMat = makeCanvasDecal('mat_lollipop_swirl_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.candyMain;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx2d.fill();

        const arms = 6;
        for (let a = 0; a < arms; a++) {
            const baseAng = (a / arms) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            for (let k = 0; k <= 36; k++) {
                const u = k / 36;
                const rad = u * maxR;
                const ang = baseAng + u * Math.PI * 2.15;
                ctx2d.lineTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
            }
            for (let k = 36; k >= 0; k--) {
                const u = k / 36;
                const rad = u * maxR;
                const ang = baseAng + u * Math.PI * 2.15 + (Math.PI / arms) * 0.92;
                ctx2d.lineTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
            }
            ctx2d.closePath();
            ctx2d.fillStyle = a % 2 === 0 ? pal.cream : pal.candyAlt;
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.cream;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, transparent: true, alphaTest: 0.15, roughness: 0.14, metalness: 0.06 });

    const decalSize = L.rHeroDisc * 1.48;
    mountSurfaceDecal('lollipop_swirl_front', heroDisc, swirlDecalMat, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('lollipop_swirl_back', heroDisc, swirlDecalMat, [decalSize, decalSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Bridge trunk cleanly into hero lollipop disc
    makeStrutBetween(
        'lollipop_trunk_neck_collar',
        [0, trunkBaseY + L.trunkH - 0.18 * S, 0],
        [0, L.crownCenterY - L.rHeroDisc * 0.45, 0],
        [L.rTrunkTop * 0.96, L.rTrunkTop * 0.84],
        matTrunk,
        { parent: animGroup, embed: 0.04 * S }
    );

    // 4. Secondary Cloud-Puff Vinyl Canopy & Mini Lollipop Pops (Driven by canopyPuffs: 3 / 5 / 7)
    const puffSpecs = [
        { x: -0.92, y: 0.22, z: 0.18, r: 0.56, mat: matCandyAlt, isPop: true, tiltZ: 0.36 },
        { x: 0.88, y: 0.34, z: -0.16, r: 0.52, mat: matCream, isPop: false, tiltZ: -0.28 },
        { x: 0.08, y: 0.72, z: -0.44, r: 0.54, mat: matCandyAlt, isPop: false, tiltZ: 0.12 },
        { x: -0.58, y: -0.26, z: -0.48, r: 0.46, mat: matCream, isPop: false, tiltZ: 0.22 },
        { x: 0.76, y: -0.18, z: 0.44, r: 0.44, mat: matCandyMain, isPop: true, tiltZ: -0.34 },
        { x: -0.44, y: 0.84, z: 0.28, r: 0.42, mat: matCandyMain, isPop: true, tiltZ: 0.24 },
        { x: 0.48, y: 0.78, z: 0.36, r: 0.40, mat: matCandyAlt, isPop: false, tiltZ: -0.18 }
    ];

    const branchOriginY = trunkBaseY + L.trunkH - 0.24 * S;
    for (let i = 0; i < L.canopyPuffs; i++) {
        const sp = puffSpecs[i];
        const px = sp.x * S;
        const py = L.crownCenterY + sp.y * S;
        const pz = sp.z * S;

        makeStrutBetween(
            `lollipop_branch_${i + 1}`,
            [0, branchOriginY, 0],
            [px * 0.92, py - sp.r * 0.35 * S, pz * 0.92],
            [0.082 * S, 0.056 * S],
            matTrunk,
            { parent: animGroup, embed: 0.05 * S }
        );

        if (sp.isPop) {
            const popR = sp.r * 0.78 * S;
            const popThick = popR * 0.54;
            const miniPairs = [
                [0, -popThick * 0.5],
                [popR * 0.76, -popThick * 0.5],
                [popR, 0],
                [popR * 0.76, popThick * 0.5],
                [0, popThick * 0.5]
            ];
            const miniPop = markNamedPart(makeMesh(`lollipop_mini_pop_${i + 1}`, makeLatheProfile(miniPairs, lodSeg(18, 12)), sp.mat));
            miniPop.position.set(px, py, pz);
            miniPop.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.45, sp.tiltZ);
            animGroup.add(miniPop);

            const ringPts = [];
            for (let k = 0; k <= 16; k++) {
                const a = (k / 16) * Math.PI * 2;
                ringPts.push([Math.cos(a) * popR * 0.98, Math.sin(a) * popR * 0.98, 0]);
            }
            const miniRim = makeMesh(`lollipop_mini_rim_${i + 1}`, makeTaperedTube(ringPts, 0.032 * S, 16, 6, { closed: true }), matCream);
            miniRim.position.copy(miniPop.position);
            miniRim.rotation.set(0, miniPop.rotation.y, sp.tiltZ);
            animGroup.add(miniRim);
        } else {
            const puffGeo = makeSmoothBlob(sp.r * S, {
                wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
                amp: 0.09, freq: 2.2, scaleX: 1.14, scaleY: 0.86, scaleZ: 1.08, seed: 31 + i * 17
            });
            const puffMesh = markNamedPart(makeMesh(`lollipop_cloud_puff_${i + 1}`, puffGeo, sp.mat));
            puffMesh.position.set(px, py, pz);
            puffMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, sp.tiltZ * 0.4);
            animGroup.add(puffMesh);
        }
    }

    // 5. Tertiary Crown Sprinkles (Top-Down & Close-Up Polish)
    const sprinkleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, 0.16 * S, 0.028 * S, 1, 2.5));
    const sprinkleCoords = [
        [-0.28, 0.88, 0.12], [0.24, 0.90, -0.06], [0.02, 0.92, 0.16],
        [-0.56, 0.68, 0.22], [0.58, 0.64, -0.18], [-0.14, 0.86, -0.22]
    ];
    for (let s = 0; s < sprinkleCoords.length; s++) {
        const [sx, sy, sz] = sprinkleCoords[s];
        const spMesh = makeMesh(`lollipop_sprinkle_${s + 1}`, sprinkleGeo, s % 2 === 0 ? matSprinkleA : matSprinkleB);
        spMesh.position.set(sx * S, L.crownCenterY + sy * S, sz * S);
        spMesh.rotation.set(0.25 + rand() * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.6);
        animGroup.add(spMesh);
    }
    sprinkleGeo.dispose();

    // 6. Optional Candy Ornaments (Satin Bow, Hanging Gumdrop Lanterns, Candy Toadstools & Wafer Steps)
    if (L.hasCandyOrnaments) {
        const bowY = trunkBaseY + L.trunkH * 0.68;
        const rBow = evalTrunkR(bowY) + 0.028 * S;
        const collarPts = [];
        for (let i = 0; i <= 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            collarPts.push([Math.cos(a) * rBow, bowY, Math.sin(a) * rBow]);
        }
        const bowCollar = markNamedPart(makeMesh('lollipop_satin_collar', makeTaperedTube(collarPts, 0.048 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.4 }), matRibbon));
        animGroup.add(bowCollar);

        const bowKnot = makeMesh('lollipop_bow_knot', makeRoundedBox(0.14 * S, 0.13 * S, 0.12 * S, 0.04 * S, 2, 2.4), matRibbon);
        bowKnot.position.set(0.08 * S, bowY, rBow + 0.02 * S);
        animGroup.add(bowKnot);

        for (const sgn of [-1, 1]) {
            const loopPts = [
                [0.08 * S, bowY, rBow + 0.02 * S],
                [0.08 * S + sgn * 0.24 * S, bowY + 0.13 * S, rBow + 0.08 * S],
                [0.08 * S + sgn * 0.30 * S, bowY - 0.02 * S, rBow + 0.07 * S],
                [0.08 * S, bowY - 0.03 * S, rBow + 0.02 * S]
            ];
            const loopMesh = makeMesh(`lollipop_bow_loop_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(loopPts, [0.04 * S, 0.062 * S, 0.056 * S, 0.035 * S], 12, 6, { profile: 'strap', aspect: 1.5 }), matRibbon);
            animGroup.add(loopMesh);

            const tailPts = [
                [0.08 * S + sgn * 0.04 * S, bowY - 0.02 * S, rBow + 0.02 * S],
                [0.08 * S + sgn * 0.14 * S, bowY - 0.28 * S, rBow + 0.10 * S],
                [0.08 * S + sgn * 0.22 * S, bowY - 0.56 * S, rBow + 0.14 * S]
            ];
            const tailMesh = makeMesh(`lollipop_bow_tail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(tailPts, [0.045 * S, 0.055 * S, 0.062 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 }), matRibbon);
            animGroup.add(tailMesh);
        }

        // Twin Hanging Sugar-Lanterns (Localized Night Emissive <= 10% Surface)
        const lanternHooks = [
            { tag: 'l', bx: 0.84 * S, by: L.crownCenterY - 0.08 * S, bz: 0.34 * S, drop: 0.42 * S },
            { tag: 'r', bx: -0.82 * S, by: L.crownCenterY - 0.14 * S, bz: 0.24 * S, drop: 0.36 * S }
        ];
        const lanternPairs = [
            [0, -0.15 * S],
            [0.10 * S, -0.13 * S],
            [0.14 * S, -0.02 * S],
            [0.12 * S, 0.10 * S],
            [0.06 * S, 0.15 * S],
            [0, 0.15 * S]
        ];
        const lanternGeo = makeLatheProfile(lanternPairs, lodSeg(14, 10));
        const capGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        for (const lh of lanternHooks) {
            const topY = lh.by;
            const botY = lh.by - lh.drop;
            makeStrutBetween(`lantern_cord_${lh.tag}`, [lh.bx, topY + 0.06 * S, lh.bz], [lh.bx, botY + 0.14 * S, lh.bz], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            const capMesh = makeMesh(`lantern_cap_${lh.tag}`, capGeo, matBrass);
            capMesh.position.set(lh.bx, botY + 0.15 * S, lh.bz);
            const bulbMesh = markNamedPart(makeMesh(`lantern_gumdrop_${lh.tag}`, lanternGeo, matLanternGlow, false));
            bulbMesh.position.set(lh.bx, botY, lh.bz);
            animGroup.add(capMesh, bulbMesh);
        }
        lanternGeo.dispose();
        capGeo.dispose();

        // Plinth-Clamped Miniature Candy Toadstools & Wafer Stepping Stones (Strictly Inside rPlinth * 0.74)
        const shroomData = [
            { x: -0.68 * S, z: 0.46 * S, h: 0.28 * S, rCap: 0.22 * S, tilt: 0.14 },
            { x: -0.44 * S, z: 0.68 * S, h: 0.20 * S, rCap: 0.16 * S, tilt: -0.12 },
            { x: 0.66 * S, z: -0.48 * S, h: 0.24 * S, rCap: 0.19 * S, tilt: 0.10 }
        ];
        const moundTopY = L.plinthH + L.frostH - 0.02 * S;
        for (let m = 0; m < shroomData.length; m++) {
            const sd = shroomData[m];
            const stemPairs = [[0, 0], [sd.rCap * 0.34, 0], [sd.rCap * 0.26, sd.h], [0, sd.h]];
            const stem = makeMesh(`candy_shroom_stem_${m + 1}`, makeLatheProfile(stemPairs, 10), matCream);
            stem.position.set(sd.x, moundTopY, sd.z);
            stem.rotation.z = sd.tilt;
            const capPairs = [
                [0, 0],
                [sd.rCap, 0.02 * S],
                [sd.rCap * 0.92, sd.rCap * 0.56],
                [sd.rCap * 0.48, sd.rCap * 0.84],
                [0, sd.rCap * 0.90]
            ];
            const cap = makeMesh(`candy_shroom_cap_${m + 1}`, makeLatheProfile(capPairs, 14), m % 2 === 0 ? matCandyMain : matCandyAlt);
            cap.position.set(sd.x - Math.sin(sd.tilt) * sd.h * 0.85, moundTopY + Math.cos(sd.tilt) * sd.h * 0.85, sd.z);
            cap.rotation.z = sd.tilt;
            animGroup.add(stem, cap);
        }

        const stepGeo = makeRoundedBox(0.36 * S, 0.08 * S, 0.28 * S, 0.03 * S, 2, 2.4);
        for (const [si, sx, sz, ry] of [[1, 0.56 * S, 0.58 * S, 0.28], [2, 0.24 * S, 0.84 * S, -0.18]]) {
            const step = makeMesh(`wafer_step_${si}`, stepGeo, matWafer);
            step.position.set(sx, moundTopY + 0.015 * S, sz);
            step.rotation.y = ry;
            animGroup.add(step);
        }
        stepGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.frostH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.perchX, L.perchY, L.perchZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_lollipop_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.5, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH + L.plinthH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_lollipop_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.crownCenterY + 0.12 * S, 0],
        radius: L.rHeroDisc * 1.38,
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