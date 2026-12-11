// Asset: pine_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized alpine pine tree on rounded diorama plinth with branching bark trunk,
// flared buttress roots, layered cloud-puff conifer tiers, asymmetric trail lantern, mossy boulder & mushrooms.

export const meta = {
    id: 'pine_tree',
    name: 'Stylized Alpine Pine Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'night_accent', 'equippable_sockets'],
    sceneTags: ['tree', 'pine', 'conifer', 'forest', 'alpine', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'alpine_summer', options: ['alpine_summer', 'snowy_winter', 'autumn_gold', 'enchanted_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 7.0, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasForestAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Alpine Summer Pine',
            values: { season: 'alpine_summer', accentColor: '', trunkHeight: 5.4, canopyTiers: 4, foliageSpread: 1.0, hasForestAccents: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sapling Pine',
            values: { season: 'alpine_summer', accentColor: '', trunkHeight: 4.2, canopyTiers: 3, foliageSpread: 0.85, hasForestAccents: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Snow Spruce',
            values: { season: 'snowy_winter', accentColor: '', trunkHeight: 7.0, canopyTiers: 5, foliageSpread: 1.2, hasForestAccents: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Glade Pine',
            values: { season: 'enchanted_moss', accentColor: '#FF9E2C', trunkHeight: 5.6, canopyTiers: 4, foliageSpread: 1.05, hasForestAccents: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Golden Larch',
            values: { season: 'autumn_gold', accentColor: '', trunkHeight: 6.2, canopyTiers: 5, foliageSpread: 0.85, hasForestAccents: false, nightMode: false }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'wooden_trail_signpost', 'camping_log_firepit', 'wild_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, seed,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeImplicitBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['alpine_summer', 'snowy_winter', 'autumn_gold', 'enchanted_moss'], 'alpine_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.2, 7.0, 5.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasForestAccents = options.hasForestAccents !== undefined ? Boolean(options.hasForestAccents) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, foliageSpread, hasForestAccents, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        alpine_summer: {
            pineDeep: '#245B37', pineBright: '#3B844C', pineTip: '#56A852',
            bark: '#6E4726', cone: '#8B5A32', soil: '#6D523A', moss: '#529642',
            stone: '#7A828E', capAccent: '#E0533C', glow: '#FF9E2C', snowCap: false
        },
        snowy_winter: {
            pineDeep: '#214D44', pineBright: '#326E60', pineTip: '#EEF5FB',
            bark: '#5B3E2B', cone: '#7A4F2C', soil: '#645A54', moss: '#DCE8F2',
            stone: '#7C8896', capAccent: '#D94B4B', glow: '#FFAD42', snowCap: true
        },
        autumn_gold: {
            pineDeep: '#5C6B2E', pineBright: '#B87B28', pineTip: '#E0A83B',
            bark: '#664024', cone: '#7F4B26', soil: '#6B4D35', moss: '#8F7B38',
            stone: '#807C76', capAccent: '#C94432', glow: '#FF9E2C', snowCap: false
        },
        enchanted_moss: {
            pineDeep: '#1E5450', pineBright: '#2F7D6C', pineTip: '#5CC49A',
            bark: '#583F32', cone: '#7E5438', soil: '#524944', moss: '#3F8F6B',
            stone: '#6B7785', capAccent: '#52D1B8', glow: '#00E5FF', snowCap: false
        }
    };
    const pal = PALETTES[season] || PALETTES.alpine_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = trunkHeight / 5.4;
    const L = strictLayout({
        S,
        trunkHeight,
        canopyTiers,
        foliageSpread,
        hasForestAccents: hasForestAccents ? 1 : 0,
        plinthH: 0.24 * S,
        rPlinth: (1.38 + 0.16 * (foliageSpread - 1.0)) * S,
        rTrunkBase: 0.30 * S,
        trunkCoreH: trunkHeight * 0.72,
        canopyStartY: trunkHeight * 0.27,
        canopyTopY: trunkHeight * 0.96,
        rCanopyBase: 1.56 * foliageSpread * S,
        rLantern: 0.14 * S
    });

    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.62, aoTop: 1.04
    });
    const matPineDeep = makeMat('mat_pine_deep', 'primary_surface', {
        color: pal.pineDeep, roughness: 0.72, metalness: 0.02, aoBottom: 0.66, aoTop: 1.06
    });
    const matPineBright = makeMat('mat_pine_bright', 'secondary_trim', {
        color: pal.pineBright, roughness: 0.64, metalness: 0.02, aoBottom: 0.70, aoTop: 1.08
    });
    const matPineTip = makeMat('mat_pine_tip', 'secondary_trim', {
        color: pal.pineTip, roughness: pal.snowCap ? 0.44 : 0.58, metalness: 0.03, aoBottom: 0.76, aoTop: 1.08
    });
    const matCone = makeMat('mat_pine_cone', 'wood_natural', {
        color: pal.cone, roughness: 0.74, metalness: 0.03
    });
    const matSoil = makeMat('mat_pine_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_pine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matIron = makeMat('mat_pine_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pine_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMushroomStem = makeMat('mat_pine_shroom_stem', 'organic_skin', {
        color: '#F5EAD6', roughness: 0.56, metalness: 0.02
    });
    const matMushroomCap = makeMat('mat_pine_shroom_cap', 'cloth_accent', {
        color: pal.capAccent, roughness: 0.42, metalness: 0.04,
        emissive: pal.capAccent, emissiveIntensity: nightMode ? 0.45 : 0.0,
        dayEmissive: pal.capAccent, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.capAccent, nightEmissiveIntensity: 0.45
    });
    const matLanternGlow = makeMat('mat_pine_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed, baseColor: pal.pineDeep, tipColor: pal.moss
    });
    const matGrassTuft = makeMat('mat_pine_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.0, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.alpine_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pine_deep) matByName.mat_pine_deep.color.set(p.pineDeep);
        if (matByName.mat_pine_bright) matByName.mat_pine_bright.color.set(p.pineBright);
        if (matByName.mat_pine_tip) matByName.mat_pine_tip.color.set(p.pineTip);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_soil) matByName.mat_pine_soil.color.set(p.soil);
        if (matByName.mat_pine_moss) matByName.mat_pine_moss.color.set(p.moss);
        if (matByName.mat_pine_shroom_cap) {
            matByName.mat_pine_shroom_cap.color.set(p.capAccent);
            setDayEmissive(matByName.mat_pine_shroom_cap, p.capAccent, 0.0);
            setNightEmissive(matByName.mat_pine_shroom_cap, p.capAccent, 0.45);
        }
        if (matByName.mat_pine_lantern_glow) {
            matByName.mat_pine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pine_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pine_lantern_glow, g, 1.55);
        }
    });

    // 1. Rounded Miniature Diorama Earth & Moss Plinth (Watertight Lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.90, L.plinthH * 0.92],
        [0, L.plinthH * 0.92]
    ];
    const plinthBase = markNamedPart(makeMesh('pine_earth_plinth', makeLatheProfile(plinthProfile, 20), matSoil));
    animGroup.add(plinthBase);

    const mossCapProfile = [
        [0, L.plinthH * 0.78],
        [L.rPlinth * 0.92, L.plinthH * 0.78],
        [L.rPlinth * 0.95, L.plinthH * 0.92],
        [L.rPlinth * 0.84, L.plinthH * 1.06],
        [L.rPlinth * 0.45, L.plinthH * 1.14],
        [0, L.plinthH * 1.16]
    ];
    const mossCap = markNamedPart(makeMesh('pine_moss_cap', makeLatheProfile(mossCapProfile, 20), matMoss));
    animGroup.add(mossCap);

    // 2. Branching Bark Trunk (1.6x Flared Root) + Sculpted Buttress Roots
    const treeData = makeBranchingTree('pine_branching_trunk', matBark, {
        trunkHeight: L.trunkCoreH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.6,
        branchCount: 4,
        subBranches: 1,
        lean: 0.035,
        seed
    });
    treeData.group.position.set(0, L.plinthH * 0.96, 0);
    markNamedPart(treeData.trunkMesh);
    animGroup.add(treeData.group);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ang = (rIdx * Math.PI * 0.5) + 0.35 + (rand() - 0.5) * 0.24;
        const rootLen = L.rTrunkBase * (2.1 + rand() * 0.35);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
            [ca * L.rTrunkBase * 0.45, L.plinthH + 0.42 * S, sa * L.rTrunkBase * 0.45],
            [ca * (L.rTrunkBase * 1.15), L.plinthH + 0.16 * S, sa * (L.rTrunkBase * 1.15)],
            [ca * rootLen, L.plinthH - 0.02 * S, sa * rootLen]
        ];
        const rootMesh = makeMesh(
            `pine_root_${rIdx + 1}`,
            makeTaperedTube(pts, [L.rTrunkBase * 0.44, L.rTrunkBase * 0.28, L.rTrunkBase * 0.12], 6, 7),
            matBark
        );
        animGroup.add(rootMesh);
    }

    // 3. Layered Cloud-Puff Conifer Canopy Tiers + Crown Spire
    const tierSpanY = L.canopyTopY - L.canopyStartY;
    const coneProfile = [
        [0, -0.14 * S],
        [0.055 * S, -0.10 * S],
        [0.072 * S, -0.02 * S],
        [0.050 * S, 0.06 * S],
        [0, 0.10 * S]
    ];
    const coneGeo = makeLatheProfile(coneProfile, 8);

    for (let t = 0; t < canopyTiers; t++) {
        const frac = t / Math.max(1, canopyTiers - 1);
        const tierY = L.canopyStartY + frac * tierSpanY * 0.86;
        const rTier = L.rCanopyBase * (1.0 - frac * 0.58);
        const tierH = (0.98 - frac * 0.26) * S;
        const matTier = t % 2 === 0 ? matPineDeep : matPineBright;

        const skirtProfile = [
            [0, -0.06 * S],
            [rTier * 0.88, -0.04 * S],
            [rTier * 1.0, tierH * 0.14],
            [rTier * 0.82, tierH * 0.48],
            [rTier * 0.44, tierH * 0.86],
            [0, tierH]
        ];
        const skirtMesh = markNamedPart(makeMesh(`pine_tier_skirt_${t + 1}`, makeLatheProfile(skirtProfile, 12), matTier));
        skirtMesh.position.set(0, tierY, 0);
        skirtMesh.rotation.y = t * 0.55;
        animGroup.add(skirtMesh);

        const lobeCount = t === canopyTiers - 1 ? 5 : 6;
        const rLobe = rTier * 0.42;
        for (let b = 0; b < lobeCount; b++) {
            const bAng = (b / lobeCount) * Math.PI * 2 + t * 0.52 + (rand() - 0.5) * 0.14;
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2,
                scaleX: 1.18, scaleY: 0.72, scaleZ: 1.08, seed: seed + t * 17 + b * 7
            });
            const lobeMat = (b + t) % 2 === 0 ? matPineBright : matPineDeep;
            const lobe = makeMesh(`pine_tier_${t + 1}_bough_${b + 1}`, lobeGeo, lobeMat);
            const dist = rTier * 0.62;
            lobe.position.set(Math.cos(bAng) * dist, tierY + tierH * 0.18 + (rand() - 0.5) * 0.05 * S, Math.sin(bAng) * dist);
            lobe.rotation.set((rand() - 0.5) * 0.12, -bAng, -0.22 + (rand() - 0.5) * 0.08);
            animGroup.add(lobe);
        }

        if (pal.snowCap) {
            const snowCount = t === canopyTiers - 1 ? 3 : 4;
            for (let sIdx = 0; sIdx < snowCount; sIdx++) {
                const sAng = (sIdx / snowCount) * Math.PI * 2 + t * 0.78;
                const snowGeo = makeSmoothBlob(rTier * 0.30, {
                    wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.15, seed: seed + 101 + t * 13 + sIdx
                });
                const snowMesh = makeMesh(`pine_snow_cap_${t + 1}_${sIdx + 1}`, snowGeo, matPineTip);
                const sDist = rTier * 0.52;
                snowMesh.position.set(Math.cos(sAng) * sDist, tierY + tierH * 0.52, Math.sin(sAng) * sDist);
                snowMesh.rotation.set(0.12, -sAng, -0.24);
                animGroup.add(snowMesh);
            }
        }

        if (t <= 1) {
            for (let c = 0; c < 3; c++) {
                const cAng = (c / 3) * Math.PI * 2 + t * 1.1 + 0.4;
                const cone = makeMesh(`pine_cone_${t + 1}_${c + 1}`, coneGeo, matCone);
                const cDist = rTier * 0.74;
                cone.position.set(Math.cos(cAng) * cDist, tierY - 0.06 * S, Math.sin(cAng) * cDist);
                cone.rotation.set((rand() - 0.5) * 0.14, cAng, (rand() - 0.5) * 0.14);
                animGroup.add(cone);
            }
        }
    }
    coneGeo.dispose();

    // Plump Crown Apex Spire (Top-down focal polish)
    const apexY = L.canopyStartY + tierSpanY * 0.88;
    const apexH = 0.88 * S;
    const apexR = L.rCanopyBase * 0.34;
    const apexProfile = [
        [0, -0.05 * S],
        [apexR * 0.92, 0.02 * S],
        [apexR * 0.72, apexH * 0.38],
        [apexR * 0.34, apexH * 0.78],
        [0, apexH]
    ];
    const apexMesh = markNamedPart(makeMesh('pine_crown_spire', makeLatheProfile(apexProfile, 12), matPineTip));
    apexMesh.position.set(0, apexY, 0);
    animGroup.add(apexMesh);

    const apexTuft = makeMesh(
        'pine_crown_tuft',
        makeSmoothBlob(apexR * 0.42, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, seed: seed + 333 }),
        matPineTip
    );
    apexTuft.position.set(0, apexY + apexH * 0.82, 0);
    animGroup.add(apexTuft);

    // 4. Grounded Understory Foliage Clumps & Plinth Pebbles (Clamped inside rPlinth)
    for (let g = 0; g < 5; g++) {
        const gAng = (g / 5) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.25;
        const gDist = L.rPlinth * (0.58 + rand() * 0.18);
        const tuft = makeGroundFoliageClump(`pine_grass_tuft_${g + 1}`, matGrassTuft, {
            blades: 5, width: 0.32 * S, height: 0.34 * S, tiltDeg: 24
        });
        tuft.position.set(Math.cos(gAng) * gDist, L.plinthH * 0.96, Math.sin(gAng) * gDist);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0, seed: seed + 77 });
    for (const [pIdx, pAng, pRad] of [[1, 0.85, 0.72], [2, -2.15, 0.68]]) {
        const peb = makeMesh(`pine_pebble_${pIdx}`, pebbleGeo, matStone);
        peb.position.set(Math.cos(pAng) * L.rPlinth * pRad, L.plinthH * 1.04, Math.sin(pAng) * L.rPlinth * pRad);
        peb.rotation.y = pAng;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 5. Hero Asymmetric Forest Accents (Trail Lantern on +X/+Z Trunk + Mossy Boulder & Mushrooms on -X/+Z Plinth)
    if (hasForestAccents) {
        // 5A. Asymmetric Wrought-Iron Hook & Hanging Trail Lantern
        const hookY = L.plinthH + L.canopyStartY * 0.72;
        const hookPts = [
            [L.rTrunkBase * 0.45, hookY, L.rTrunkBase * 0.25],
            [L.rTrunkBase * 1.65, hookY + 0.08 * S, L.rTrunkBase * 0.85],
            [L.rTrunkBase * 2.15, hookY - 0.04 * S, L.rTrunkBase * 1.15]
        ];
        const hookMesh = markNamedPart(makeMesh(
            'pine_lantern_bracket',
            makeTaperedTube(hookPts, [0.030 * S, 0.024 * S, 0.018 * S], 8, 7),
            matIron
        ));
        animGroup.add(hookMesh);

        const collarBand = makeMesh(
            'pine_lantern_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rTrunkBase * 1.85, 0.08 * S, L.rTrunkBase * 1.85, 0.02 * S, 2, 2.5)),
            matIron
        );
        collarBand.position.set(0, hookY, 0);
        animGroup.add(collarBand);

        const lanX = L.rTrunkBase * 2.15;
        const lanZ = L.rTrunkBase * 1.15;
        const lanTopY = hookY - 0.16 * S;
        makeStrutBetween(
            'pine_lantern_chain',
            [lanX, hookY - 0.03 * S, lanZ],
            [lanX, lanTopY + 0.03 * S, lanZ],
            0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );

        const capProf = [
            [0, 0],
            [L.rLantern * 1.18, 0.01 * S],
            [L.rLantern * 0.85, 0.08 * S],
            [L.rLantern * 0.32, 0.13 * S],
            [0, 0.15 * S]
        ];
        const lanCap = markNamedPart(makeMesh('pine_lantern_cap', makeLatheProfile(capProf, 10), matBrass));
        lanCap.position.set(lanX, lanTopY - 0.12 * S, lanZ);
        animGroup.add(lanCap);

        const lanGlass = markNamedPart(makeMesh(
            'pine_lantern_glass',
            makeLatheProfile([
                [0, -0.11 * S],
                [L.rLantern * 0.72, -0.10 * S],
                [L.rLantern * 0.82, 0],
                [L.rLantern * 0.70, 0.10 * S],
                [0, 0.11 * S]
            ], 10),
            matLanternGlow,
            false
        ));
        lanGlass.position.set(lanX, lanTopY - 0.22 * S, lanZ);
        animGroup.add(lanGlass);

        const lanBase = makeMesh(
            'pine_lantern_base',
            makeLatheProfile([
                [0, -0.05 * S],
                [L.rLantern * 0.78, -0.03 * S],
                [L.rLantern * 0.94, 0.03 * S],
                [0, 0.04 * S]
            ], 10),
            matBrass
        );
        lanBase.position.set(lanX, lanTopY - 0.34 * S, lanZ);
        animGroup.add(lanBase);

        // 5B. Asymmetric Chiseled Mossy Boulder & Vinyl Mushroom Cluster on -X/+Z Plinth
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.14 * S, 0], r: [0.34 * S, 0.26 * S, 0.30 * S] },
            { op: 'add', pos: [0.18 * S, 0.08 * S, 0.10 * S], r: [0.22 * S, 0.18 * S, 0.20 * S] },
            { op: 'add', pos: [-0.14 * S, 0.10 * S, -0.08 * S], r: [0.20 * S, 0.19 * S, 0.22 * S] }
        ], { resolution: 12, blend: 0.08, noiseAmp: 0.025, seed: seed + 404 })));
        const rockMesh = markNamedPart(makeMesh('pine_mossy_boulder', rockGeo, matStone));
        rockMesh.position.set(-L.rPlinth * 0.46, L.plinthH * 0.94, L.rPlinth * 0.34);
        rockMesh.rotation.y = 0.45;
        animGroup.add(rockMesh);

        const shroomSpecs = [
            { x: -L.rPlinth * 0.16, z: L.rPlinth * 0.58, sc: 1.0, tilt: 0.10 },
            { x: -L.rPlinth * 0.30, z: L.rPlinth * 0.64, sc: 0.72, tilt: -0.14 },
            { x: -L.rPlinth * 0.04, z: L.rPlinth * 0.66, sc: 0.58, tilt: 0.12 }
        ];
        const stemProf = [[0, 0], [0.042 * S, 0], [0.032 * S, 0.10 * S], [0.026 * S, 0.18 * S], [0, 0.19 * S]];
        const stemGeo = makeLatheProfile(stemProf, 8);
        const capGeo = makeSmoothBlob(0.095 * S, { wSeg: 9, hSeg: 7, amp: 0.06, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: seed + 512 });

        for (let m = 0; m < shroomSpecs.length; m++) {
            const sp = shroomSpecs[m];
            const stem = makeMesh(`pine_shroom_stem_${m + 1}`, stemGeo, matMushroomStem);
            stem.position.set(sp.x, L.plinthH * 0.96, sp.z);
            stem.scale.setScalar(sp.sc);
            stem.rotation.z = sp.tilt;
            const cap = makeMesh(`pine_shroom_cap_${m + 1}`, capGeo, matMushroomCap);
            cap.position.set(sp.x - Math.sin(sp.tilt) * 0.16 * S * sp.sc, L.plinthH * 0.96 + 0.17 * S * sp.sc, sp.z);
            cap.scale.setScalar(sp.sc);
            cap.rotation.z = sp.tilt;
            animGroup.add(stem, cap);
        }
        stemGeo.dispose();
        capGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 1.04, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexY + apexH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_pine_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.55, 0],
        halfExtents: [L.rPlinth * 0.92, L.plinthH * 0.55, L.rPlinth * 0.92],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pine_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthH + L.trunkCoreH * 0.45, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkCoreH * 0.9,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_pine_canopy',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.canopyStartY + L.canopyTopY) * 0.52, 0],
        radius: L.rCanopyBase * 0.78,
        height: (L.canopyTopY - L.canopyStartY) * 0.92,
        axis: 'y',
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