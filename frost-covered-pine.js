// Asset: frost_covered_pine | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Style: vinyl_chibi Miniature Diorama
// Features: Flared-root branching trunk, tiered snow-laden conifer boughs, icicles, pinecones & asymmetric trail lantern/crystal cluster

export const meta = {
    id: 'frost_covered_pine',
    name: 'Frost-Covered Pine',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'pine', 'frost', 'snow', 'arctic', 'winter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'aurora_glacier', 'nordic_spruce'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFrostProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Frost Pine',
            values: { colorway: 'alpine_frost', accentColor: '', trunkHeight: 4.8, canopyTiers: 4, hasFrostProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Tundra Sapling',
            values: { colorway: 'nordic_spruce', accentColor: '', trunkHeight: 3.8, canopyTiers: 3, hasFrostProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Glacier Pine',
            values: { colorway: 'alpine_frost', accentColor: '', trunkHeight: 6.0, canopyTiers: 5, hasFrostProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Trail Lantern',
            values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', trunkHeight: 5.2, canopyTiers: 4, hasFrostProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dense Nordic Spruce',
            values: { colorway: 'nordic_spruce', accentColor: '#FF9E2C', trunkHeight: 4.4, canopyTiers: 5, hasFrostProps: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_ice_crystal_cluster', 'snowy_wooden_trail_sign', 'frozen_tundra_boulder_cairn', 'nordic_winter_cabin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeBranchingTree,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'aurora_glacier', 'nordic_spruce'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.0, 4.8);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasFrostProps = options.hasFrostProps !== undefined ? Boolean(options.hasFrostProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasFrostProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway,
        season: 'winter'
    });

    const PALETTES = {
        alpine_frost: {
            needles: '#2B6846',
            needlesDeep: '#1F4F36',
            snow: '#EEF5FB',
            bark: '#6E472A',
            stone: '#6D7A8A',
            ice: '#8FD3F4',
            cone: '#8B542E',
            glow: '#FF9E2C'
        },
        aurora_glacier: {
            needles: '#245952',
            needlesDeep: '#19413D',
            snow: '#E6F4FA',
            bark: '#5B4032',
            stone: '#5E6E82',
            ice: '#7CE4F8',
            cone: '#7B4C32',
            glow: '#00E5FF'
        },
        nordic_spruce: {
            needles: '#2E6F40',
            needlesDeep: '#20512E',
            snow: '#F3F7FA',
            bark: '#754C2E',
            stone: '#767E88',
            ice: '#9CD8F2',
            cone: '#965D34',
            glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        canopyTiers,
        hasFrostProps,
        plinthH: 0.28 * S,
        rPlinth: 1.72 * S,
        moundH: 0.24 * S,
        rMound: 1.56 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.29 * S,
        canopyStartY: (0.28 + trunkHeight * 0.27) * S,
        canopySpanY: trunkHeight * 0.68 * S,
        rCanopyBase: Math.min(1.62, 1.18 + trunkHeight * 0.085) * S,
        crownTopY: (0.28 + trunkHeight + 0.52) * S,
        postH: 1.52 * S
    });

    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark',
        aoMode: 'warm',
        aoBottom: 0.54,
        aoTop: 1.02
    });
    const matNeedles = makeMat('mat_pine_needles', 'primary_surface', {
        color: pal.needles,
        roughness: 0.72,
        metalness: 0.02,
        aoMode: 'cool',
        aoBottom: 0.56,
        aoTop: 1.04
    });
    const matNeedlesDeep = makeMat('mat_pine_needles_deep', 'primary_surface', {
        color: pal.needlesDeep,
        roughness: 0.76,
        metalness: 0.02,
        aoMode: 'cool',
        aoBottom: 0.52,
        aoTop: 1.0
    });
    const matSnow = makeMat('mat_pine_snow', 'secondary_trim', {
        color: pal.snow,
        roughness: 0.50,
        metalness: 0.04,
        clearcoat: 0.16,
        clearcoatRoughness: 0.42,
        aoMode: 'cool',
        aoBottom: 0.78,
        aoTop: 1.04
    });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIce = makeMat('mat_pine_ice', 'glass_clear', {
        color: pal.ice,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 2
    });
    const matPinecone = makeMat('mat_pine_cone', 'wood_natural', {
        color: pal.cone,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_pine_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_pine_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_needles) matByName.mat_pine_needles.color.set(p.needles);
        if (matByName.mat_pine_needles_deep) matByName.mat_pine_needles_deep.color.set(p.needlesDeep);
        if (matByName.mat_pine_snow) matByName.mat_pine_snow.color.set(p.snow);
        if (matByName.mat_pine_stone) matByName.mat_pine_stone.color.set(p.stone);
        if (matByName.mat_pine_ice) matByName.mat_pine_ice.color.set(p.ice);
        if (matByName.mat_pine_cone) matByName.mat_pine_cone.color.set(p.cone);
        if (matByName.mat_pine_lantern_glow) {
            matByName.mat_pine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pine_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_pine_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Tundra Plinth & Plush Snowdrift Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.26],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, lodSeg(20, 12), null, 38));
    const plinthMesh = markNamedPart(makeMesh('pine_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(14, 10),
        hSeg: lodSeg(10, 7),
        amp: 0.08,
        freq: 2.2,
        scaleX: 1.0,
        scaleY: L.moundH / L.rMound,
        scaleZ: 1.0,
        seed: seed + 7
    });
    const moundMesh = markNamedPart(makeMesh('pine_snow_mound', moundGeo, matSnow));
    moundMesh.position.set(0, L.plinthH + L.moundH * 0.22, 0);
    animGroup.add(moundMesh);

    const groundY = L.plinthH + L.moundH * 0.52;

    // 2. Branching Bark Trunk & Flared Vinyl Roots
    const treeData = makeBranchingTree('pine_branching_trunk', matBark, {
        trunkHeight: L.trunkH * 0.88,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.04,
        seed: seed + 13
    });
    treeData.group.position.set(0, L.plinthH - 0.04 * S, 0);
    markNamedPart(treeData.group);
    animGroup.add(treeData.group);

    for (let ri = 0; ri < 4; ri++) {
        const rAng = (ri / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const cA = Math.cos(rAng);
        const sA = Math.sin(rAng);
        const rootPts = [
            [cA * L.rTrunkBase * 0.55, groundY + 0.38 * S, sA * L.rTrunkBase * 0.55],
            [cA * L.rTrunkBase * 1.45, groundY + 0.14 * S, sA * L.rTrunkBase * 1.45],
            [cA * L.rTrunkBase * 2.25, L.plinthH + 0.02 * S, sA * L.rTrunkBase * 2.25]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.13 * S, 0.095 * S, 0.045 * S], lodSeg(8, 6), lodSeg(7, 5));
        const rootMesh = makeMesh(`pine_root_flare_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    const baseSnowCollarGeo = makeSmoothBlob(L.rTrunkBase * 1.85, {
        wSeg: lodSeg(12, 8),
        hSeg: lodSeg(7, 5),
        amp: 0.14,
        freq: 3.1,
        scaleX: 1.05,
        scaleY: 0.38,
        scaleZ: 1.0,
        seed: seed + 29
    });
    const baseSnowCollar = makeMesh('pine_root_snow_drift', baseSnowCollarGeo, matSnow);
    baseSnowCollar.position.set(0.05 * S, groundY + 0.04 * S, -0.04 * S);
    animGroup.add(baseSnowCollar);

    // 3. Tiered Frost-Draped Conifer Boughs, Snow Blankets, Icicles & Pinecones
    const icicleGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0.05 * S],
        [0.032 * S, 0.20 * S],
        [0.044 * S, 0.26 * S],
        [0, 0.26 * S]
    ], lodSeg(6, 5));
    const coneGeo = makeLatheProfile([
        [0, 0],
        [0.045 * S, 0.04 * S],
        [0.068 * S, 0.10 * S],
        [0.052 * S, 0.17 * S],
        [0.022 * S, 0.21 * S],
        [0, 0.22 * S]
    ], lodSeg(7, 5));

    let icicleIdx = 0;
    let coneIdx = 0;
    for (let ti = 0; ti < L.canopyTiers; ti++) {
        const u = L.canopyTiers > 1 ? ti / (L.canopyTiers - 1) : 0;
        const tierY = L.canopyStartY + u * L.canopySpanY;
        const rTier = L.rCanopyBase * (1.0 - 0.62 * u);
        const lobeCount = ti < 2 ? 6 : 5;
        const tierPhase = ti * 0.72;
        const lobeRadius = rTier * (0.48 + 0.05 * (1 - u));
        const tierMat = ti % 2 === 0 ? matNeedles : matNeedlesDeep;

        const coreGeo = makeSmoothBlob(rTier * 0.68, {
            wSeg: lodSeg(10, 7),
            hSeg: lodSeg(7, 5),
            amp: 0.10,
            freq: 2.6,
            scaleX: 1.0,
            scaleY: 0.56,
            scaleZ: 1.0,
            seed: seed + 40 + ti * 11
        });
        const tierCore = markNamedPart(makeMesh(`pine_tier_${ti + 1}_core`, coreGeo, tierMat));
        tierCore.position.set(0, tierY + 0.08 * S, 0);
        animGroup.add(tierCore);

        for (let li = 0; li < lobeCount; li++) {
            const ang = tierPhase + (li / lobeCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
            const cA = Math.cos(ang);
            const sA = Math.sin(ang);
            const dist = rTier * 0.58;
            const droopY = -0.10 * S * (1 - u * 0.4);

            const boughGeo = makeSmoothBlob(lobeRadius, {
                wSeg: lodSeg(9, 6),
                hSeg: lodSeg(7, 5),
                amp: 0.13,
                freq: 2.8,
                scaleX: 1.18,
                scaleY: 0.48,
                scaleZ: 0.92,
                seed: seed + 100 + ti * 17 + li * 3
            });
            const boughMesh = makeMesh(`pine_tier_${ti + 1}_bough_${li + 1}`, boughGeo, tierMat);
            boughMesh.position.set(cA * dist, tierY + droopY, sA * dist);
            boughMesh.rotation.set(
                (rand() - 0.5) * 0.08,
                -ang,
                -0.22 - u * 0.06
            );
            animGroup.add(boughMesh);

            const snowGeo = makeSmoothBlob(lobeRadius * 0.88, {
                wSeg: lodSeg(9, 6),
                hSeg: lodSeg(6, 4),
                amp: 0.11,
                freq: 2.5,
                scaleX: 1.12,
                scaleY: 0.34,
                scaleZ: 0.86,
                seed: seed + 220 + ti * 19 + li * 5
            });
            const snowMesh = makeMesh(`pine_tier_${ti + 1}_snow_${li + 1}`, snowGeo, matSnow);
            snowMesh.position.set(
                cA * (dist * 0.96),
                tierY + droopY + lobeRadius * 0.34,
                sA * (dist * 0.96)
            );
            snowMesh.rotation.set(
                (rand() - 0.5) * 0.06,
                -ang,
                -0.24 - u * 0.06
            );
            animGroup.add(snowMesh);

            if (ti < 2 && li % 2 === 0) {
                icicleIdx += 1;
                const icicle = makeMesh(`pine_icicle_${icicleIdx}`, icicleGeo, matIce, false);
                const rRim = dist + lobeRadius * 0.72;
                icicle.position.set(cA * rRim, tierY + droopY - 0.24 * S, sA * rRim);
                const iceScale = 0.8 + rand() * 0.45;
                icicle.scale.set(iceScale, iceScale, iceScale);
                animGroup.add(icicle);
            }

            if (ti < 2 && li % 2 === 1) {
                coneIdx += 1;
                const cone = makeMesh(`pine_cone_${coneIdx}`, coneGeo, matPinecone);
                const rCone = dist + lobeRadius * 0.52;
                cone.position.set(cA * rCone, tierY + droopY - 0.16 * S, sA * rCone);
                cone.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
                animGroup.add(cone);
            }
        }
    }
    icicleGeo.dispose();
    coneGeo.dispose();

    // 4. Sculpted Conifer Spire Crown & Snow Cap Finial
    const crownBaseY = L.canopyStartY + L.canopySpanY + 0.18 * S;
    const crownGeo = makeLatheProfile([
        [0, 0],
        [0.54 * S, 0.08 * S],
        [0.44 * S, 0.34 * S],
        [0.24 * S, 0.66 * S],
        [0.08 * S, 0.88 * S],
        [0, 0.96 * S]
    ], lodSeg(12, 8));
    const crownMesh = markNamedPart(makeMesh('pine_spire_crown', crownGeo, matNeedles));
    crownMesh.position.set(0, crownBaseY, 0);
    animGroup.add(crownMesh);

    const crownSnowGeo = makeSmoothBlob(0.34 * S, {
        wSeg: lodSeg(10, 7),
        hSeg: lodSeg(8, 5),
        amp: 0.10,
        freq: 2.4,
        scaleX: 0.96,
        scaleY: 1.25,
        scaleZ: 0.96,
        seed: seed + 307
    });
    const crownSnow = markNamedPart(makeMesh('pine_crown_snow_cap', crownSnowGeo, matSnow));
    crownSnow.position.set(0.02 * S, crownBaseY + 0.62 * S, 0.02 * S);
    crownSnow.rotation.z = -0.06;
    animGroup.add(crownSnow);

    // 5. Hero Asymmetric Diorama Props (Clamped Strictly Inside Plinth Footprint)
    if (L.hasFrostProps) {
        // 5A. Snow-Dusted Nordic Trail Lantern Post (+X, +Z front-left)
        const postX = 0.88 * S;
        const postZ = 0.78 * S;
        const postBaseY = L.plinthH - 0.02 * S;
        const trailPost = markNamedPart(makeMesh('frost_trail_post', makeRoundedBox(0.18 * S, L.postH, 0.18 * S, 0.03 * S, 2, 2.5, 0.90), matBark));
        trailPost.position.set(postX, postBaseY + L.postH * 0.5, postZ);
        trailPost.rotation.z = -0.03;
        animGroup.add(trailPost);

        const armY = postBaseY + L.postH - 0.16 * S;
        const armTipX = postX + 0.34 * S;
        makeStrutBetween('trail_lantern_arm', [postX - 0.02 * S, armY, postZ], [armTipX + 0.04 * S, armY, postZ], 0.036 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('trail_lantern_brace', [postX + 0.04 * S, armY - 0.28 * S, postZ], [postX + 0.24 * S, armY - 0.02 * S, postZ], 0.024 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('trail_lantern_chain', [armTipX, armY - 0.02 * S, postZ], [armTipX, armY - 0.20 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternY = armY - 0.34 * S;
        const lanternCap = makeMesh('trail_lantern_cap', makeLatheProfile([
            [0, 0],
            [0.15 * S, 0],
            [0.11 * S, 0.09 * S],
            [0.04 * S, 0.14 * S],
            [0, 0.15 * S]
        ], lodSeg(8, 6)), matIron);
        lanternCap.position.set(armTipX, lanternY + 0.10 * S, postZ);
        animGroup.add(lanternCap);

        const lanternSnow = makeMesh('trail_lantern_snow', makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: seed + 401 }), matSnow);
        lanternSnow.position.set(armTipX, lanternY + 0.20 * S, postZ);
        animGroup.add(lanternSnow);

        const lanternCore = markNamedPart(makeMesh('trail_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanternCore.position.set(armTipX, lanternY, postZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('trail_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanternBase.position.set(armTipX, lanternY - 0.12 * S, postZ);
        animGroup.add(lanternBase);

        const signPlaque = markNamedPart(makeMesh('trail_rune_plaque', makeRoundedBox(0.46 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBark));
        signPlaque.position.set(postX + 0.08 * S, postBaseY + L.postH * 0.62, postZ + 0.10 * S);
        signPlaque.rotation.z = 0.04;
        animGroup.add(signPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_frost_trail_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4A2F1C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#B8E4FA';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#EEF6FC';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NORTH PASS', w * 0.5, h * 0.52, w * 0.82);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
        mountSurfaceDecal('trail_rune_decal', signPlaque, plaqueDecalMat, [0.40 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

        // 5B. Chiseled Frost Boulder & Glacier Crystal Cluster (-X, -Z back-right counterweight)
        const rockX = -0.82 * S;
        const rockZ = -0.62 * S;
        const boulderRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0.18 * S, 0], r: 0.42 * S },
            { op: 'add', pos: [0.24 * S, 0.12 * S, 0.16 * S], r: 0.28 * S },
            { op: 'add', pos: [-0.20 * S, 0.26 * S, -0.12 * S], r: 0.26 * S },
            { op: 'sub', pos: [0.10 * S, 0.42 * S, 0.24 * S], r: 0.14 * S }
        ], { resolution: lodSeg(18, 12), blend: 0.10 * S, noiseAmp: 0.025 * S, seed: seed + 511 });
        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(boulderRaw));
        const boulderMesh = markNamedPart(makeMesh('frost_tundra_boulder', boulderGeo, matStone));
        boulderMesh.position.set(rockX, L.plinthH + 0.02 * S, rockZ);
        animGroup.add(boulderMesh);

        const boulderSnow = makeMesh('frost_boulder_snow', makeSmoothBlob(0.32 * S, { wSeg: 9, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.36, scaleZ: 0.95, seed: seed + 523 }), matSnow);
        boulderSnow.position.set(rockX - 0.04 * S, L.plinthH + 0.42 * S, rockZ - 0.04 * S);
        animGroup.add(boulderSnow);

        const crystalGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0.02 * S],
            [0.11 * S, 0.34 * S],
            [0.06 * S, 0.56 * S],
            [0, 0.68 * S]
        ], 6);
        for (const [ci, dx, dz, rx, rz, cScale] of [
            [1, 0.22 * S, 0.24 * S, 0.18, -0.22, 1.0],
            [2, 0.34 * S, 0.14 * S, -0.14, -0.34, 0.72],
            [3, 0.12 * S, 0.32 * S, 0.28, 0.16, 0.62]
        ]) {
            const crystal = makeMesh(`frost_crystal_${ci}`, crystalGeo, matIce, false);
            crystal.position.set(rockX + dx, L.plinthH + 0.08 * S, rockZ + dz);
            crystal.rotation.set(rx, ci * 1.1, rz);
            crystal.scale.set(cScale, cScale, cScale);
            animGroup.add(crystal);
        }
        crystalGeo.dispose();

        // 5C. Fallen Snow-Dusted Log (-X, +Z front-right)
        const logPts = [
            [-0.96 * S, groundY + 0.06 * S, 0.44 * S],
            [-0.64 * S, groundY + 0.07 * S, 0.68 * S],
            [-0.36 * S, groundY + 0.05 * S, 0.84 * S]
        ];
        const fallenLog = markNamedPart(makeMesh('frost_fallen_log', makeTaperedTube(logPts, [0.11 * S, 0.095 * S, 0.08 * S], lodSeg(8, 6), lodSeg(8, 6)), matBark));
        animGroup.add(fallenLog);

        const logSnow = makeMesh('frost_log_snow', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.85, scaleY: 0.36, scaleZ: 0.75, seed: seed + 613 }), matSnow);
        logSnow.position.set(-0.66 * S, groundY + 0.15 * S, 0.66 * S);
        logSnow.rotation.y = -0.58;
        animGroup.add(logSnow);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('trail_prop_slot', animGroup, [0.55 * S, groundY, -0.82 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pine_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthH + L.trunkH * 0.5, 0],
        radius: L.rTrunkBase * 1.4,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addAutoCollider(animGroup, { name: 'col_pine_canopy_bounds', type: 'box', parentNode: animGroup, layer: 'foliage' });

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