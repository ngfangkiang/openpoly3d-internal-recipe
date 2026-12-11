// Asset: cypress_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (hero_tree_foliage) | Rig: static_diorama | Vinyl Chibi Diorama
// Features: Flared branching bark trunk, layered cloud-puff cypress column, mossy boulder plinth, asymmetric garden lantern & botanical plaque

export const meta = {
    id: 'cypress_tree',
    name: 'Mediterranean Cypress Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_sway', 'night_lantern', 'diorama_plinth'],
    sceneTags: ['tree', 'cypress', 'conifer', 'nature', 'mediterranean', 'garden', 'foliage', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer', options: ['summer', 'autumn_gold', 'winter_frost', 'emerald_spring'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 6.2, step: 0.4 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tuscan Summer Cypress',
            values: { season: 'summer', accentColor: '', trunkHeight: 4.6, foliageSpread: 1.0, canopyTiers: 5, hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sapling Cypress',
            values: { season: 'emerald_spring', accentColor: '', trunkHeight: 3.4, foliageSpread: 0.8, canopyTiers: 4, hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Ancient Villa Cypress',
            values: { season: 'summer', accentColor: '', trunkHeight: 6.2, foliageSpread: 1.25, canopyTiers: 7, hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Frostlit Garden Cypress',
            values: { season: 'winter_frost', accentColor: '#FF9E2C', trunkHeight: 5.0, foliageSpread: 1.0, canopyTiers: 6, hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slender Autumn Spire',
            values: { season: 'autumn_gold', accentColor: '#FF9E2C', trunkHeight: 5.4, foliageSpread: 0.75, canopyTiers: 6, hasGardenLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['olive_tree_gnarled', 'stone_garden_wall_2m', 'terracotta_amphora_cluster', 'mediterranean_stone_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer', 'autumn_gold', 'winter_frost', 'emerald_spring'], 'summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.4, 6.2, 4.6);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.3, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 4, 7, 5);
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasGardenLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        summer: {
            foliageMain: '#2E6F40',
            foliageTip: '#489352',
            foliageDeep: '#225432',
            turf: '#56A846',
            bark: '#6E4A2E',
            cone: '#8D5B34',
            stone: '#9C968A',
            glow: '#FF9E2C'
        },
        autumn_gold: {
            foliageMain: '#3D6B3E',
            foliageTip: '#8A8B3A',
            foliageDeep: '#2B4E2E',
            turf: '#9E8C44',
            bark: '#684429',
            cone: '#A46432',
            stone: '#9A8E80',
            glow: '#FF8C24'
        },
        winter_frost: {
            foliageMain: '#2D5E52',
            foliageTip: '#BFD8DF',
            foliageDeep: '#1E433B',
            turf: '#DCE8EE',
            bark: '#5E4B3E',
            cone: '#7B5A42',
            stone: '#8B949E',
            glow: '#FFAE42'
        },
        emerald_spring: {
            foliageMain: '#348148',
            foliageTip: '#64B956',
            foliageDeep: '#246036',
            turf: '#62BA4E',
            bark: '#775133',
            cone: '#95663C',
            stone: '#A39C8F',
            glow: '#FFC44D'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = trunkHeight / 4.6;
    const L = strictLayout({
        hScale,
        trunkHeight,
        foliageSpread,
        canopyTiers,
        hasGardenLantern,
        plinthW: 2.55 * Math.pow(hScale, 0.35),
        plinthH: 0.24,
        plinthD: 2.55 * Math.pow(hScale, 0.35),
        turfH: 0.14,
        rTrunkBase: 0.24 * Math.pow(hScale, 0.45),
        canopyBaseY: 0.34 + trunkHeight * 0.22,
        canopySpanH: trunkHeight * 0.94,
        rCanopyMax: 0.88 * foliageSpread * Math.pow(hScale, 0.38),
        spireTipH: 0.82 * Math.pow(hScale, 0.45),
        lanternX: 0.78 * Math.pow(hScale, 0.35),
        lanternZ: 0.56 * Math.pow(hScale, 0.35),
        lanternPostH: 1.48 * Math.pow(hScale, 0.25)
    });

    const matStone = makeMat('mat_cypress_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTurf = makeMat('mat_cypress_turf', 'primary_surface', {
        color: pal.turf,
        roughness: 0.86,
        metalness: 0.02,
        aoBottom: 0.62
    });
    const matBark = makeMat('mat_cypress_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark',
        aoBottom: 0.58
    });
    const matFoliageMain = makeMat('mat_cypress_foliage_main', 'primary_surface', {
        color: pal.foliageMain,
        roughness: 0.64,
        metalness: 0.03,
        aoBottom: 0.58,
        aoTop: 1.06
    });
    const matFoliageTip = makeMat('mat_cypress_foliage_tip', 'primary_surface', {
        color: pal.foliageTip,
        roughness: 0.58,
        metalness: 0.03,
        aoBottom: 0.66,
        aoTop: 1.08
    });
    const matFoliageDeep = makeMat('mat_cypress_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep,
        roughness: 0.70,
        metalness: 0.02,
        aoBottom: 0.54
    });
    const matCone = makeMat('mat_cypress_cone', 'secondary_trim', {
        color: pal.cone,
        roughness: 0.56,
        metalness: 0.04
    });
    const matGrassCard = makeMat('mat_cypress_grass_clump', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', {
            size: 256,
            seed: seed + 17,
            baseColor: pal.foliageDeep,
            tipColor: pal.turf
        }),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02,
        aoBottom: 0.48
    });
    const matIron = makeMat('mat_cypress_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cypress_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLanternGlass = makeMat('mat_cypress_glass', 'glass_clear', {
        color: '#D9F1FA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_cypress_lantern_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cypress_foliage_main) matByName.mat_cypress_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_cypress_foliage_tip) matByName.mat_cypress_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_cypress_foliage_deep) matByName.mat_cypress_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_cypress_turf) matByName.mat_cypress_turf.color.set(p.turf);
        if (matByName.mat_cypress_bark) matByName.mat_cypress_bark.color.set(p.bark);
        if (matByName.mat_cypress_cone) matByName.mat_cypress_cone.color.set(p.cone);
        if (matByName.mat_cypress_stone) matByName.mat_cypress_stone.color.set(p.stone);
        if (matByName.mat_cypress_lantern_core) {
            matByName.mat_cypress_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_cypress_lantern_core, g, 0.18);
            setNightEmissive(matByName.mat_cypress_lantern_core, g, 1.55);
        }
    });

    // 1. Stepped Diorama Stone Plinth & Mossy Turf Mound
    const plinth = markNamedPart(makeMesh(
        'cypress_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08, 2, 2.45, 0.94)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfCap = markNamedPart(makeMesh(
        'cypress_turf_mound',
        makeRoundedBox(L.plinthW - 0.18, L.turfH, L.plinthD - 0.18, 0.06, 2, 2.35, 0.90),
        matTurf
    ));
    turfCap.position.set(0, L.plinthH + L.turfH * 0.5 - 0.016, 0);
    animGroup.add(turfCap);

    const groundTopY = L.plinthH + L.turfH - 0.016;
    const plinthSafeHalfW = L.plinthW * 0.5 - 0.34;
    const plinthSafeHalfD = L.plinthD * 0.5 - 0.34;

    // 2. Branching Bark Trunk & Sculpted Buttress Roots
    const tree = makeBranchingTree('cypress_trunk_core', matBark, {
        trunkHeight: L.trunkHeight,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.035,
        seed: seed + 11
    });
    tree.group.position.set(0, groundTopY - 0.04, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const rootAngles = [0.35, 1.85, 3.45, 5.05];
    for (const [ri, ang] of rootAngles.entries()) {
        const rootLen = (0.48 + (ri % 2) * 0.14) * Math.pow(L.hScale, 0.3);
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rootPts = [
            [ca * L.rTrunkBase * 0.55, groundTopY + 0.36, sa * L.rTrunkBase * 0.55],
            [ca * (L.rTrunkBase + rootLen * 0.45), groundTopY + 0.14, sa * (L.rTrunkBase + rootLen * 0.45)],
            [ca * (L.rTrunkBase + rootLen), groundTopY - 0.03, sa * (L.rTrunkBase + rootLen)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunkBase * 0.44, L.rTrunkBase * 0.28, L.rTrunkBase * 0.11], 8, 7);
        const rootMesh = makeMesh(`cypress_buttress_root_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // 3. Mossy Limestone Boulders & Ground Understory Grass Clumps
    const rockSpecs = [
        { x: -0.68, z: 0.48, r: 0.24, sx: 1.25, sy: 0.72, sz: 1.05, yaw: 0.4 },
        { x: -0.52, z: -0.64, r: 0.20, sx: 1.15, sy: 0.68, sz: 1.22, yaw: 1.9 },
        { x: 0.56, z: -0.58, r: 0.17, sx: 1.10, sy: 0.64, sz: 0.95, yaw: 3.1 }
    ];
    for (const [ri, rk] of rockSpecs.entries()) {
        const rx = clamp(rk.x * Math.pow(L.hScale, 0.3), -plinthSafeHalfW, plinthSafeHalfW, rk.x);
        const rz = clamp(rk.z * Math.pow(L.hScale, 0.3), -plinthSafeHalfD, plinthSafeHalfD, rk.z);
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: seed + 30 + ri
        })));
        const rockMesh = makeMesh(`cypress_moss_rock_${ri + 1}`, rockGeo, matStone);
        rockMesh.position.set(rx, groundTopY + rk.r * rk.sy * 0.45, rz);
        rockMesh.rotation.set((rand() - 0.5) * 0.08, rk.yaw, (rand() - 0.5) * 0.08);
        animGroup.add(rockMesh);
    }

    const clumpOffsets = [
        [-0.44, 0.62, 0.36],
        [0.42, 0.72, 0.32],
        [-0.62, -0.26, 0.34],
        [0.64, -0.22, 0.30]
    ];
    for (const [ci, [cx, cz, ch]] of clumpOffsets.entries()) {
        const gx = clamp(cx * Math.pow(L.hScale, 0.3), -plinthSafeHalfW, plinthSafeHalfW, cx);
        const gz = clamp(cz * Math.pow(L.hScale, 0.3), -plinthSafeHalfD, plinthSafeHalfD, cz);
        const clump = makeGroundFoliageClump(`cypress_grass_clump_${ci + 1}`, matGrassCard, {
            blades: 5,
            width: 0.32,
            height: ch,
            tiltDeg: 22
        });
        clump.position.set(gx, groundTopY - 0.015, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    // 4. Layered Cloud-Puff Vinyl Cypress Canopy (Columnar Flame Silhouette)
    const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_sway_pivot', animGroup, [0, L.canopyBaseY, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-6, 6], z: [-6, 6] },
        idleMotion: { swayAmpDeg: 2.0, swayHz: 0.32 }
    }));

    const foliageMats = [matFoliageDeep, matFoliageMain, matFoliageTip];
    const coneSpecs = [];

    for (let t = 0; t < L.canopyTiers; t++) {
        const u = L.canopyTiers > 1 ? t / (L.canopyTiers - 1) : 0.5;
        const tierY = u * L.canopySpanH * 0.84;
        // Flame silhouette envelope: swells quickly at lower-mid (u ~ 0.25), then tapers cleanly to spire
        const flameEnv = Math.sin(Math.pow(u, 0.72) * Math.PI * 0.88 + 0.26);
        const rTier = L.rCanopyMax * (0.42 + 0.62 * flameEnv) * (1 - 0.38 * u);
        const lobeCount = t === 0 || t === L.canopyTiers - 1 ? 3 : 3;
        const baseAz = t * 1.18 + 0.35;

        for (let k = 0; k < lobeCount; k++) {
            const az = baseAz + (k / lobeCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
            const rLobe = rTier * (0.58 + (k === 0 ? 0.12 : 0.0) + (rand() - 0.5) * 0.08);
            const rOrbit = rTier * (0.34 + 0.14 * (1 - u));
            const lx = Math.cos(az) * rOrbit;
            const lz = Math.sin(az) * rOrbit;
            const ly = tierY + (k - 1) * 0.14 * L.hScale;

            const lobeMat = u > 0.62 ? (k === 0 ? matFoliageTip : matFoliageMain) : foliageMats[(t + k) % 3];
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: 10,
                hSeg: 8,
                amp: 0.11,
                freq: 2.4,
                scaleX: 0.94,
                scaleY: 1.38 + 0.24 * u,
                scaleZ: 0.94,
                seed: seed + 100 + t * 13 + k * 7
            });
            const lobeMesh = makeMesh(`cypress_canopy_t${t + 1}_l${k + 1}`, lobeGeo, lobeMat);
            lobeMesh.position.set(lx, ly, lz);
            lobeMesh.rotation.set((rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
            if (t === 1 && k === 0) markNamedPart(lobeMesh);
            canopyPivot.add(lobeMesh);

            if (k === 0 && coneSpecs.length < 6) {
                coneSpecs.push({
                    x: lx + Math.cos(az) * (rLobe * 0.84),
                    y: ly - rLobe * 0.18,
                    z: lz + Math.sin(az) * (rLobe * 0.84)
                });
            }
        }
    }

    // Tapered Cypress Spire Crown
    const spireBaseY = L.canopySpanH * 0.78;
    const rSpire = L.rCanopyMax * 0.44;
    const spireProfile = [
        [0, 0],
        [rSpire * 0.88, L.spireTipH * 0.16],
        [rSpire * 0.76, L.spireTipH * 0.42],
        [rSpire * 0.48, L.spireTipH * 0.72],
        [rSpire * 0.18, L.spireTipH * 0.92],
        [0, L.spireTipH]
    ];
    const spireMesh = markNamedPart(makeMesh('cypress_canopy_spire', makeLatheProfile(spireProfile, 12), matFoliageTip));
    spireMesh.position.set(0.03, spireBaseY, -0.02);
    spireMesh.rotation.set(0.03, 0, -0.04);
    canopyPivot.add(spireMesh);

    const spireTipCap = makeMesh('cypress_spire_tuft', makeSmoothBlob(rSpire * 0.34, {
        wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.82, scaleY: 1.55, scaleZ: 0.82, seed: seed + 255
    }), matFoliageTip);
    spireTipCap.position.set(0.05, spireBaseY + L.spireTipH * 0.86, -0.03);
    canopyPivot.add(spireTipCap);

    // 5. Stylized Cypress Cones (Galbuli) Embedded in Outer Foliage
    const coneGeo = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.92, seed: seed + 301 });
    for (const [ci, cp] of coneSpecs.entries()) {
        const cone = makeMesh(`cypress_seed_cone_${ci + 1}`, coneGeo, matCone);
        cone.position.set(cp.x, cp.y, cp.z);
        cone.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.6);
        canopyPivot.add(cone);
    }
    coneGeo.dispose();

    // 6. Hero Asymmetric Focal Accent: Stone-Base Garden Lantern & Botanical Marker Plaque
    let lanternCorePos = null;
    if (L.hasGardenLantern) {
        const lx = clamp(L.lanternX, -plinthSafeHalfW + 0.08, plinthSafeHalfW - 0.08, 0.76);
        const lz = clamp(L.lanternZ, -plinthSafeHalfD + 0.08, plinthSafeHalfD - 0.08, 0.56);

        const pedestalH = 0.28;
        const pedestal = markNamedPart(makeMesh(
            'garden_lantern_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, pedestalH, 0.32, 0.04, 2, 2.5, 0.88)),
            matStone
        ));
        pedestal.position.set(lx, groundTopY + pedestalH * 0.5 - 0.02, lz);
        animGroup.add(pedestal);

        const hookTopY = groundTopY + pedestalH + L.lanternPostH;
        const hookTipX = lx - 0.24;
        const hookTipZ = lz + 0.14;
        const hookPts = [
            [lx, groundTopY + pedestalH - 0.04, lz],
            [lx, groundTopY + pedestalH + L.lanternPostH * 0.68, lz],
            [lx - 0.05, hookTopY + 0.04, lz + 0.03],
            [hookTipX, hookTopY + 0.02, hookTipZ],
            [hookTipX, hookTopY - 0.10, hookTipZ]
        ];
        const hookPost = markNamedPart(makeMesh('garden_lantern_hook', makeTaperedTube(hookPts, [0.032, 0.026, 0.022, 0.018, 0.014], 16, 8), matIron));
        animGroup.add(hookPost);

        const lanternTopY = hookTopY - 0.16;
        const lanternH = 0.30;
        const lanternCenterY = lanternTopY - lanternH * 0.5;
        makeStrutBetween('garden_lantern_chain', [hookTipX, hookTopY - 0.08, hookTipZ], [hookTipX, lanternTopY + 0.02, hookTipZ], 0.012, matIron, { parent: animGroup, embed: 0.015 });

        const capGeo = makeLatheProfile([
            [0, 0], [0.14, 0.01], [0.11, 0.07], [0.04, 0.12], [0, 0.13]
        ], 6);
        const lanternCap = makeMesh('garden_lantern_cap', capGeo, matBrass);
        lanternCap.position.set(hookTipX, lanternTopY - 0.03, hookTipZ);
        animGroup.add(lanternCap);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.05, 0.01], [0.12, 0.05], [0.11, 0.08], [0, 0.08]
        ], 6);
        const lanternBase = makeMesh('garden_lantern_base', baseGeo, matBrass);
        lanternBase.position.set(hookTipX, lanternTopY - lanternH - 0.05, hookTipZ);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('garden_lantern_glass', makeLatheProfile([
            [0, 0], [0.095, 0.01], [0.105, lanternH * 0.5], [0.095, lanternH - 0.01], [0, lanternH]
        ], 6), matLanternGlass, false);
        lanternGlass.position.set(hookTipX, lanternTopY - lanternH, hookTipZ);
        animGroup.add(lanternGlass);

        const coreGlow = markNamedPart(makeMesh('garden_lantern_core', makeSmoothBlob(0.056, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: seed + 404
        }), matLanternCore, false));
        coreGlow.position.set(hookTipX, lanternCenterY, hookTipZ);
        animGroup.add(coreGlow);
        lanternCorePos = [hookTipX, lanternCenterY, hookTipZ];

        for (let s = 0; s < 4; s++) {
            const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rCage = 0.108;
            makeStrutBetween(
                `garden_lantern_rib_${s + 1}`,
                [hookTipX + Math.cos(sa) * rCage, lanternTopY - 0.01, hookTipZ + Math.sin(sa) * rCage],
                [hookTipX + Math.cos(sa) * rCage, lanternTopY - lanternH + 0.01, hookTipZ + Math.sin(sa) * rCage],
                0.010,
                matIron,
                { parent: animGroup, embed: 0.015 }
            );
        }

        // Botanical Plaque Decal on Front of Pedestal
        const plaqueMat = makeCanvasDecal('mat_cypress_plaque_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#3B342C';
            ctx2d.fillRect(10, 10, w - 20, h - 20);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#64B956';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5, h * 0.40, 26, 56, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.20);
            ctx2d.lineTo(w * 0.5, h * 0.62);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CUPRESSUS', w * 0.5, h * 0.82, w - 56);
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.16 });

        mountSurfaceDecal('cypress_botanical_plaque', pedestal, plaqueMat, [0.22, 0.20], {
            face: '+z',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    const canopyTopLocalY = spireBaseY + L.spireTipH + 0.08;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_top', canopyPivot, [0, canopyTopLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (lanternCorePos) {
        addSocket('lantern_fx', animGroup, lanternCorePos, [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider(plinth, { name: 'col_cypress_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.group, { name: 'col_cypress_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyPivot, { name: 'col_cypress_canopy', type: 'capsule', parentNode: canopyPivot, layer: 'foliage' });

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