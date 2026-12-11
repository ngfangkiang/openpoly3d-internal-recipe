// Asset: swamp_cypress_tree | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (hero_tree_foliage) | Rig: static_diorama
// Vinyl-chibi bayou bald cypress with fluted buttress roots, knees, layered canopies, Spanish moss & firefly lantern.

export const meta = {
    id: 'swamp_cypress_tree',
    name: 'Swamp Cypress Tree',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_bioluminescence'],
    sceneTags: ['tree', 'swamp', 'cypress', 'marsh', 'bayou', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_bayou', options: ['emerald_bayou', 'autumn_rust', 'twilight_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasMossAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Bayou Cypress',
            values: { season: 'emerald_bayou', accentColor: '', trunkHeight: 4.8, canopyTiers: 4, hasMossAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Marsh Sapling',
            values: { season: 'emerald_bayou', accentColor: '', trunkHeight: 3.8, canopyTiers: 3, hasMossAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Autumn Giant',
            values: { season: 'autumn_rust', accentColor: '', trunkHeight: 6.0, canopyTiers: 5, hasMossAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Firefly Bog',
            values: { season: 'twilight_bog', accentColor: '#7DFF5E', trunkHeight: 5.2, canopyTiers: 4, hasMossAndLantern: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Rust Crown',
            values: { season: 'autumn_rust', accentColor: '#FF9E2C', trunkHeight: 4.4, canopyTiers: 5, hasMossAndLantern: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['swamp_wooden_pier', 'marsh_glow_mushrooms', 'bayou_rowboat', 'bog_ruin_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_bayou', 'autumn_rust', 'twilight_bog'], 'emerald_bayou');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.0, 4.8);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasMossAndLantern = options.hasMossAndLantern !== undefined ? Boolean(options.hasMossAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasMossAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway: season, season
    });

    const PALETTES = {
        emerald_bayou: {
            bark: '#6E5341', woodTrim: '#8A623E', plinth: '#555C59', mud: '#4F5A42',
            canopy: '#367848', canopyHi: '#5AA452', moss: '#8AA86B', lily: '#4D9646',
            water: '#24585A', fungi: '#C99B68', glow: '#FFBE42'
        },
        autumn_rust: {
            bark: '#6A4C3C', woodTrim: '#845836', plinth: '#5B5854', mud: '#5E563E',
            canopy: '#A64D2B', canopyHi: '#D47B34', moss: '#9CA36B', lily: '#6A8B42',
            water: '#2B5152', fungi: '#D6A86E', glow: '#FF9E2C'
        },
        twilight_bog: {
            bark: '#4D4856', woodTrim: '#63534A', plinth: '#424752', mud: '#3B4845',
            canopy: '#295956', canopyHi: '#3E8276', moss: '#739C89', lily: '#3B786B',
            water: '#193B4A', fungi: '#8FB8A8', glow: '#7DFF5E'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_bayou;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.92 * S,
        plinthH: 0.26 * S,
        rWater: 1.66 * S,
        waterY: 0.268 * S,
        rMound: 1.08 * S,
        moundH: 0.36 * S,
        moundTopY: 0.44 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.46 * S,
        canopyTiers,
        hasMossAndLantern,
        lanternX: 0.96 * S,
        lanternY: (0.44 + trunkHeight * 0.42) * S,
        lanternZ: 0.56 * S
    });

    const matPlinth = makeMat('mat_cypress_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matMud = makeMat('mat_cypress_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_cypress_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matWoodTrim = makeMat('mat_cypress_wood_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.74, metalness: 0.03
    });
    const matCanopy = makeMat('mat_cypress_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.56, metalness: 0.02, aoBottom: 0.62, aoTop: 1.05
    });
    const matCanopyHi = makeMat('mat_cypress_canopy_hi', 'primary_surface', {
        color: pal.canopyHi, roughness: 0.50, metalness: 0.02, aoBottom: 0.68, aoTop: 1.08
    });
    const matMoss = makeMat('mat_cypress_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLily = makeMat('mat_cypress_lily', 'secondary_trim', {
        color: pal.lily, roughness: 0.36, metalness: 0.04
    });
    const matFungi = makeMat('mat_cypress_fungi', 'organic_skin', {
        color: pal.fungi, roughness: 0.46, metalness: 0.02
    });
    const matIron = makeMat('mat_cypress_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_cypress_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_cypress_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const reedTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: '#2B5933', tipColor: '#6EA854'
    });
    const matReed = makeMat('mat_cypress_reed', 'primary_surface', {
        color: '#FFFFFF', map: reedTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_bayou;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cypress_plinth) matByName.mat_cypress_plinth.color.set(p.plinth);
        if (matByName.mat_cypress_mud) matByName.mat_cypress_mud.color.set(p.mud);
        if (matByName.mat_cypress_bark) matByName.mat_cypress_bark.color.set(p.bark);
        if (matByName.mat_cypress_wood_trim) matByName.mat_cypress_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_cypress_canopy) matByName.mat_cypress_canopy.color.set(p.canopy);
        if (matByName.mat_cypress_canopy_hi) matByName.mat_cypress_canopy_hi.color.set(p.canopyHi);
        if (matByName.mat_cypress_moss) matByName.mat_cypress_moss.color.set(p.moss);
        if (matByName.mat_cypress_lily) matByName.mat_cypress_lily.color.set(p.lily);
        if (matByName.mat_cypress_fungi) matByName.mat_cypress_fungi.color.set(p.fungi);
        if (matByName.mat_cypress_water) matByName.mat_cypress_water.color.set(p.water);
        if (matByName.mat_cypress_glow) {
            matByName.mat_cypress_glow.color.set(g);
            setDayEmissive(matByName.mat_cypress_glow, g, 0.22);
            setNightEmissive(matByName.mat_cypress_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Marsh Plinth, Shallow Bog Pond & Root Island
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.99, L.plinthH - 0.04 * S],
        [L.rPlinth * 0.93, L.plinthH],
        [L.rWater + 0.04 * S, L.plinthH],
        [L.rWater, L.plinthH - 0.04 * S],
        [0, L.plinthH - 0.04 * S]
    ];
    const plinth = markNamedPart(makeMesh('cypress_marsh_plinth', makeLatheProfile(plinthProfile, 24), matPlinth));
    animGroup.add(plinth);

    const waterProfile = [
        [0, L.plinthH - 0.05 * S],
        [L.rWater + 0.02 * S, L.plinthH - 0.05 * S],
        [L.rWater + 0.02 * S, L.waterY],
        [0, L.waterY]
    ];
    const waterMesh = markNamedPart(makeMesh('cypress_bog_water', makeLatheProfile(waterProfile, 24), matWater, false));
    animGroup.add(waterMesh);

    const mound = markNamedPart(makeMesh('cypress_root_mound', makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.2, scaleX: 1.05, scaleY: 0.34, scaleZ: 0.96, seed: seed + 3
    }), matMud));
    mound.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(mound);

    // 2. Branching Cypress Trunk + Fluted Buttress Root Ribs
    const tree = makeBranchingTree('cypress_hero_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.72,
        branchCount: L.canopyTiers + 2,
        subBranches: 2,
        lean: 0.07,
        seed: seed + 11
    });
    tree.group.position.set(0, L.moundTopY - 0.18 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const buttressCount = 6;
    for (let i = 0; i < buttressCount; i++) {
        const ang = (i / buttressCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const reach = (0.98 + rand() * 0.26) * S;
        const startY = L.moundTopY + (0.95 + rand() * 0.35) * S;
        const pts = [
            [Math.cos(ang) * L.rTrunkBase * 0.52, startY, Math.sin(ang) * L.rTrunkBase * 0.52],
            [Math.cos(ang) * L.rTrunkBase * 0.95, L.moundTopY + 0.38 * S, Math.sin(ang) * L.rTrunkBase * 0.95],
            [Math.cos(ang) * (reach * 0.78), L.moundTopY + 0.02 * S, Math.sin(ang) * (reach * 0.78)],
            [Math.cos(ang) * reach, L.plinthH - 0.05 * S, Math.sin(ang) * reach]
        ];
        const buttressGeo = makeTaperedTube(pts, [0.11 * S, 0.16 * S, 0.13 * S, 0.07 * S], 10, 7, { profile: 'round' });
        const buttress = makeMesh(`cypress_buttress_${i + 1}`, buttressGeo, matBark);
        animGroup.add(buttress);
    }

    // 3. Iconic Cypress Knees (Pneumatophores) & Mossy Marsh Stones (strictly inside plinth)
    const kneeCount = L.hasMossAndLantern ? 8 : 5;
    for (let i = 0; i < kneeCount; i++) {
        const ang = (i / kneeCount) * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.24;
        const dist = (0.96 + rand() * 0.46) * S;
        const kx = Math.cos(ang) * dist;
        const kz = Math.sin(ang) * dist;
        const kneeH = (0.34 + rand() * 0.36) * S;
        const rKnee = (0.075 + rand() * 0.04) * S;
        const kneeProf = [
            [0, 0],
            [rKnee * 1.15, 0],
            [rKnee, kneeH * 0.35],
            [rKnee * 0.68, kneeH * 0.78],
            [rKnee * 0.34, kneeH * 0.96],
            [0, kneeH]
        ];
        const knee = makeMesh(`cypress_knee_${i + 1}`, makeLatheProfile(kneeProf, 8), matBark);
        knee.position.set(kx, L.plinthH - 0.06 * S, kz);
        knee.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(knee);
    }

    const stoneCoords = [
        [-0.82 * S, 1.12 * S, 0.24 * S],
        [1.12 * S, 0.88 * S, 0.20 * S],
        [-1.18 * S, -0.78 * S, 0.25 * S],
        [0.95 * S, -1.06 * S, 0.22 * S]
    ];
    for (let i = 0; i < stoneCoords.length; i++) {
        const [sx, sz, rStone] = stoneCoords[i];
        const rock = makeMesh(`marsh_stone_${i + 1}`, makeSmoothBlob(rStone, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.05, seed: seed + 40 + i
        }), matPlinth);
        rock.position.set(sx, L.plinthH + 0.04 * S, sz);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    // 4. Layered Umbrella Cloud-Puff Vinyl Canopies
    const canopyMeshes = [];
    const crownBaseY = L.moundTopY - 0.18 * S + L.trunkH * 0.72;
    let canopyTopY = crownBaseY + 1.2 * S;
    const mossAnchors = [];

    const tips = tree.branchTips && tree.branchTips.length > 0 ? tree.branchTips : [];
    const tierCount = L.canopyTiers;
    for (let t = 0; t < tierCount; t++) {
        const frac = t / Math.max(1, tierCount - 1);
        const tierY = crownBaseY + frac * (L.trunkH * 0.36);
        const puffCount = t === tierCount - 1 ? 1 : 3;
        for (let p = 0; p < puffCount; p++) {
            const ang = (p / puffCount) * Math.PI * 2 + t * 1.15;
            const spread = t === tierCount - 1 ? 0.12 * S : (0.95 - frac * 0.34) * S;
            let cx = Math.cos(ang) * spread;
            let cz = Math.sin(ang) * spread;
            let cy = tierY;
            const tipIdx = (t * 3 + p) % Math.max(1, tips.length);
            if (tips.length > 0 && t < tierCount - 1) {
                const tp = tips[tipIdx].pos;
                cx = tp[0] * 0.68 + cx * 0.32;
                cz = tp[2] * 0.68 + cz * 0.32;
                cy = Math.max(tierY, (L.moundTopY - 0.18 * S) + tp[1] * 0.94);
            }
            const rPuff = (t === tierCount - 1 ? 1.18 : (0.98 - frac * 0.14)) * S;
            const puffGeo = makeSmoothBlob(rPuff, {
                wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3,
                scaleX: 1.38, scaleY: 0.56, scaleZ: 1.32, seed: seed + 100 + t * 13 + p
            });
            const puffMat = (t >= tierCount - 2 && p % 2 === 0) ? matCanopyHi : matCanopy;
            const puff = makeMesh(`cypress_canopy_t${t + 1}_p${p + 1}`, puffGeo, puffMat);
            puff.position.set(cx, cy, cz);
            puff.rotation.y = ang + 0.4;
            animGroup.add(puff);
            canopyMeshes.push(puff);
            if (t === tierCount - 1) markNamedPart(puff);
            canopyTopY = Math.max(canopyTopY, cy + rPuff * 0.56);
            if (t <= 1) {
                mossAnchors.push([
                    cx + Math.cos(ang) * rPuff * 0.72,
                    cy - rPuff * 0.18,
                    cz + Math.sin(ang) * rPuff * 0.72,
                    ang
                ]);
            }
        }
    }

    // 5. Back-3/4 Trunk Shelf Fungi (Detail on -X/-Z Bark)
    const fungiSpecs = [
        [-L.rTrunkBase * 0.68, L.moundTopY + 1.32 * S, -L.rTrunkBase * 0.46, 0.24 * S],
        [-L.rTrunkBase * 0.56, L.moundTopY + 1.56 * S, -L.rTrunkBase * 0.52, 0.18 * S],
        [-L.rTrunkBase * 0.62, L.moundTopY + 1.12 * S, -L.rTrunkBase * 0.36, 0.15 * S]
    ];
    for (let i = 0; i < fungiSpecs.length; i++) {
        const [fx, fy, fz, rFung] = fungiSpecs[i];
        const shelf = makeMesh(`trunk_shelf_fungus_${i + 1}`, makeSmoothBlob(rFung, {
            wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.25, scaleY: 0.30, scaleZ: 1.1, seed: seed + 210 + i
        }), matFungi);
        shelf.position.set(fx, fy, fz);
        shelf.rotation.set(0.08, -0.6 + i * 0.22, -0.1);
        animGroup.add(shelf);
    }

    // 6. Pond Lily Pads, Grounded Marsh Reeds & Bioluminescent Mushrooms
    const padCoords = [
        [0.88 * S, 1.22 * S, 0.22 * S],
        [1.24 * S, 0.42 * S, 0.19 * S],
        [-0.36 * S, 1.34 * S, 0.21 * S],
        [-1.26 * S, 0.34 * S, 0.18 * S],
        [0.32 * S, -1.32 * S, 0.20 * S]
    ];
    for (let i = 0; i < padCoords.length; i++) {
        const [px, pz, rPad] = padCoords[i];
        const padProf = [
            [0, -0.02 * S],
            [rPad * 0.2, -0.02 * S],
            [rPad * 0.96, 0.008 * S],
            [rPad, 0.022 * S],
            [rPad * 0.92, 0.026 * S],
            [0, 0.018 * S]
        ];
        const pad = makeMesh(`pond_lily_pad_${i + 1}`, makeLatheProfile(padProf, 14), matLily);
        pad.position.set(px, L.waterY + 0.006 * S, pz);
        animGroup.add(pad);
    }

    const reedClusters = [
        [-1.34 * S, -0.22 * S, 0.56 * S],
        [1.32 * S, -0.46 * S, 0.52 * S],
        [-0.48 * S, -1.34 * S, 0.48 * S]
    ];
    for (let i = 0; i < reedClusters.length; i++) {
        const [rx, rz, rh] = reedClusters[i];
        const clump = makeGroundFoliageClump(`marsh_reed_clump_${i + 1}`, matReed, {
            blades: 6, width: 0.34 * S, height: rh, tiltDeg: 18, shadow: false
        });
        clump.position.set(rx, L.plinthH - 0.04 * S, rz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    const mushSpecs = [
        [0.64 * S, 0.58 * S, 0.24 * S, 0.14 * S],
        [0.80 * S, 0.44 * S, 0.17 * S, 0.10 * S],
        [0.52 * S, 0.72 * S, 0.14 * S, 0.085 * S]
    ];
    for (let i = 0; i < mushSpecs.length; i++) {
        const [mx, mz, mh, rCap] = mushSpecs[i];
        const stemPts = [
            [mx, L.plinthH + 0.02 * S, mz],
            [mx + (rand() - 0.5) * 0.04 * S, L.plinthH + mh * 0.65, mz + (rand() - 0.5) * 0.04 * S],
            [mx, L.plinthH + mh + 0.04 * S, mz]
        ];
        const stem = makeMesh(`marsh_mush_stem_${i + 1}`, makeTaperedTube(stemPts, [0.036 * S, 0.028 * S, 0.022 * S], 6, 7), matFungi);
        const capProf = [
            [0, 0],
            [rCap * 0.85, 0],
            [rCap, rCap * 0.24],
            [rCap * 0.72, rCap * 0.66],
            [rCap * 0.30, rCap * 0.86],
            [0, rCap * 0.90]
        ];
        const cap = makeMesh(`marsh_mush_cap_${i + 1}`, makeLatheProfile(capProf, 12), matGlow);
        cap.position.set(mx, L.plinthH + mh, mz);
        animGroup.add(stem, cap);
    }

    // 7. Trail Marker Post with 512px Bayou Compass Decal (Front-Left Ground Accent)
    const signPostX = -0.92 * S;
    const signPostZ = 0.94 * S;
    const signPost = makeMesh('bayou_trail_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.96 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matWoodTrim);
    signPost.position.set(signPostX, L.plinthH + 0.40 * S, signPostZ);
    signPost.rotation.set(0.03, 0.32, -0.04);
    const signPlaque = markNamedPart(makeMesh('bayou_trail_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matWoodTrim));
    signPlaque.position.set(signPostX, L.plinthH + 0.76 * S, signPostZ + 0.05 * S);
    signPlaque.rotation.set(0.03, 0.32, -0.04);
    animGroup.add(signPost, signPlaque);

    const compassDecalMat = makeCanvasDecal('mat_bayou_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.woodTrim, primaryColor: '#E8C678', accentColor: pal.canopyHi
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('bayou_plaque_crest', signPlaque, compassDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 8. Conditional Structure Knob: Hanging Spanish Moss Drapes & Asymmetric Firefly Lantern
    if (L.hasMossAndLantern) {
        const mossLimit = Math.min(6, mossAnchors.length);
        for (let i = 0; i < mossLimit; i++) {
            const [ax, ay, az, ang] = mossAnchors[i];
            const drapeLen = (1.05 + (i % 3) * 0.32) * S;
            const sway = 0.10 * S;
            const pts = [
                [ax, ay + 0.18 * S, az],
                [ax + Math.cos(ang) * sway * 0.6, ay - drapeLen * 0.32, az + Math.sin(ang) * sway * 0.6],
                [ax - Math.cos(ang) * sway * 0.4, ay - drapeLen * 0.72, az - Math.sin(ang) * sway * 0.4],
                [ax + Math.cos(ang) * sway * 0.2, ay - drapeLen, az + Math.sin(ang) * sway * 0.2]
            ];
            const mossGeo = makeTaperedTube(pts, [0.065 * S, 0.088 * S, 0.052 * S, 0.014 * S], 9, 6, {
                profile: 'ribbon', aspect: 1.35, normalHint: [0, 0, 1]
            });
            const mossMesh = makeMesh(`spanish_moss_drape_${i + 1}`, mossGeo, matMoss);
            animGroup.add(mossMesh);
        }

        // Hero Asymmetric Lantern Arm, Chain & Firefly Cage (+X/+Z Front-Right)
        const armBaseY = L.lanternY + 0.36 * S;
        const armTip = [L.lanternX, armBaseY + 0.16 * S, L.lanternZ];
        makeStrutBetween('lantern_branch_arm', [0.08 * S, armBaseY - 0.10 * S, 0.06 * S], armTip, [0.075 * S, 0.048 * S], matBark, {
            parent: animGroup, embed: 0.08 * S
        });
        makeStrutBetween('lantern_iron_chain', armTip, [L.lanternX, L.lanternY + 0.16 * S, L.lanternZ], 0.016 * S, matIron, {
            parent: animGroup, embed: 0.025 * S
        });

        const capProf = [
            [0, 0],
            [0.18 * S, 0],
            [0.15 * S, 0.07 * S],
            [0.06 * S, 0.14 * S],
            [0, 0.16 * S]
        ];
        const lanternCap = markNamedPart(makeMesh('swamp_lantern_cap', makeLatheProfile(capProf, 10), matIron));
        lanternCap.position.set(L.lanternX, L.lanternY + 0.06 * S, L.lanternZ);
        const lanternBase = makeMesh('swamp_lantern_base', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.05 * S], [0, 0.05 * S]
        ], 10), matIron);
        lanternBase.position.set(L.lanternX, L.lanternY - 0.24 * S, L.lanternZ);
        const lanternCore = markNamedPart(makeMesh('swamp_lantern_core', makeSmoothBlob(0.11 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: seed + 305
        }), matGlow, false));
        lanternCore.position.set(L.lanternX, L.lanternY - 0.08 * S, L.lanternZ);
        animGroup.add(lanternCap, lanternBase, lanternCore);

        for (let c = 0; c < 4; c++) {
            const cAng = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rCage = 0.135 * S;
            makeStrutBetween(
                `lantern_cage_rib_${c + 1}`,
                [L.lanternX + Math.cos(cAng) * rCage, L.lanternY - 0.21 * S, L.lanternZ + Math.sin(cAng) * rCage],
                [L.lanternX + Math.cos(cAng) * rCage, L.lanternY + 0.08 * S, L.lanternZ + Math.sin(cAng) * rCage],
                0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 9. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [-0.82 * S, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('branch_lantern_slot', animGroup, [L.lanternX, L.lanternY - 0.26 * S, L.lanternZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, mound], { name: 'col_cypress_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_cypress_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyMeshes, { name: 'col_cypress_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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