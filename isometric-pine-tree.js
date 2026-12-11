// Asset: isometric_pine_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Isometric Diorama Pine Tree | Stepped Turf Plinth | Flared Buttress Roots | Sculpted Conifer Tiers | Asymmetric Trail Lantern & Forest Floor

export const meta = {
    id: 'isometric_pine_tree',
    name: 'Isometric Pine Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_fireflies'],
    sceneTags: ['tree', 'pine', 'conifer', 'isometric', 'forest', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'alpine_summer', options: ['alpine_summer', 'frost_winter', 'autumn_amber', 'twilight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasForestFloorProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Summer Pine', values: { season: 'alpine_summer', accentColor: '', trunkHeight: 1.35, canopyTiers: 4, hasForestFloorProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Pine', values: { season: 'alpine_summer', accentColor: '', trunkHeight: 0.95, canopyTiers: 3, hasForestFloorProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Winter Spruce', values: { season: 'frost_winter', accentColor: '', trunkHeight: 1.85, canopyTiers: 5, hasForestFloorProps: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Twilight Pine', values: { season: 'twilight_jade', accentColor: '#FF9E2C', trunkHeight: 1.5, canopyTiers: 4, hasForestFloorProps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Autumn Bare Clearing', values: { season: 'autumn_amber', accentColor: '#FF9E2C', trunkHeight: 1.2, canopyTiers: 5, hasForestFloorProps: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['isometric_oak_tree', 'alpine_boulder_cluster', 'mossy_camp_lantern', 'woodland_mushroom_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['alpine_summer', 'frost_winter', 'autumn_amber', 'twilight_jade'], 'alpine_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.95, 1.85, 1.35);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasForestFloorProps = options.hasForestFloorProps !== undefined ? Boolean(options.hasForestFloorProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasForestFloorProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        alpine_summer: { earth: '#6D4C37', turf: '#56A846', bark: '#7A5033', deep: '#245B38', mid: '#2E6F40', tip: '#4A9656', stone: '#7C8590', cap: '#C93B4B', glow: '#FF9E2C' },
        frost_winter: { earth: '#5B5662', turf: '#DCE9F2', bark: '#654836', deep: '#214A47', mid: '#2E635E', tip: '#EEF5FB', stone: '#8694A4', cap: '#D4625A', glow: '#FFB84D' },
        autumn_amber: { earth: '#724B32', turf: '#9E883B', bark: '#6B4226', deep: '#2B5639', mid: '#486E34', tip: '#C98932', stone: '#847B74', cap: '#D45735', glow: '#FF9E2C' },
        twilight_jade: { earth: '#4D4554', turf: '#3D7C5E', bark: '#5A3E30', deep: '#1D4742', mid: '#28645B', tip: '#46A08A', stone: '#687482', cap: '#9B4B8E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[season] || PALETTES.alpine_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.38 * S,
        plinthD: 2.38 * S,
        plinthEarthH: 0.22 * S,
        plinthTurfH: 0.14 * S,
        plinthTopY: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.30 * S,
        rTrunkMid: 0.19 * S,
        rTrunkTop: 0.10 * S,
        canopyBaseY: (0.34 + trunkHeight * 0.72) * S,
        canopyTotalH: (2.05 + (canopyTiers - 3) * 0.42) * S,
        rCanopyBase: 1.24 * S,
        canopyTiers,
        hasForestFloorProps
    });

    const matEarth = makeMat('mat_pine_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matTurf = makeMat('mat_pine_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_pine_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matFoliageDeep = makeMat('mat_pine_foliage_deep', 'primary_surface', { color: pal.deep, roughness: 0.72, metalness: 0.02, aoBottom: 0.56 });
    const matFoliageMid = makeMat('mat_pine_foliage_mid', 'primary_surface', { color: pal.mid, roughness: 0.66, metalness: 0.02, aoBottom: 0.62 });
    const matFoliageTip = makeMat('mat_pine_foliage_tip', 'secondary_trim', { color: pal.tip, roughness: season === 'frost_winter' ? 0.52 : 0.60, metalness: 0.03 });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matCone = makeMat('mat_pine_cone', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.03, microKind: 'bark' });
    const matMushroomCap = makeMat('mat_pine_mushroom_cap', 'cloth_accent', { color: pal.cap, roughness: 0.42, metalness: 0.04 });
    const matMushroomStem = makeMat('mat_pine_mushroom_stem', 'organic_skin', { color: '#FFF6E5', roughness: 0.50, metalness: 0.02 });
    const matIron = makeMat('mat_pine_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matLanternGlow = makeMat('mat_pine_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassAlphaTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 41, baseColor: pal.deep, tipColor: pal.turf });
    const matGrassClump = makeMat('mat_pine_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassAlphaTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.alpine_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pine_earth) matByName.mat_pine_earth.color.set(p.earth);
        if (matByName.mat_pine_turf) matByName.mat_pine_turf.color.set(p.turf);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_foliage_deep) matByName.mat_pine_foliage_deep.color.set(p.deep);
        if (matByName.mat_pine_foliage_mid) matByName.mat_pine_foliage_mid.color.set(p.mid);
        if (matByName.mat_pine_foliage_tip) matByName.mat_pine_foliage_tip.color.set(p.tip);
        if (matByName.mat_pine_stone) matByName.mat_pine_stone.color.set(p.stone);
        if (matByName.mat_pine_mushroom_cap) matByName.mat_pine_mushroom_cap.color.set(p.cap);
        if (matByName.mat_pine_lantern_glow) {
            matByName.mat_pine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pine_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_pine_lantern_glow, g, 1.55);
        }
    });

    // 1. Isometric Stepped Miniature Diorama Plinth
    const plinthEarth = markNamedPart(makeMesh('pine_plinth_earth', makeRoundedBox(L.plinthW - 0.10 * S, L.plinthEarthH, L.plinthD - 0.10 * S, 0.08 * S, 2, 2.35, 0.94), matEarth));
    plinthEarth.position.set(0, L.plinthEarthH * 0.5, 0);
    animGroup.add(plinthEarth);

    const plinthTurf = markNamedPart(makeMesh('pine_plinth_turf', makeRoundedBox(L.plinthW, L.plinthTurfH, L.plinthD, 0.07 * S, 2, 2.4, 0.96), matTurf));
    plinthTurf.position.set(0, L.plinthEarthH + L.plinthTurfH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTurf);

    const rootMound = makeMesh('pine_root_mound', makeSmoothBlob(0.68 * S, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.12, scaleY: 0.34, scaleZ: 1.08, seed: 12 }), matTurf);
    rootMound.position.set(0, L.plinthTopY + 0.02 * S, 0);
    animGroup.add(rootMound);

    // 2. Flared-Root Sculpted Pine Trunk + 5 Buttress Roots
    const trunkTotalH = L.trunkH + L.canopyTotalH * 0.58;
    const trunkProfile = [
        [0, -0.06 * S],
        [L.rTrunkBase * 1.38, -0.04 * S],
        [L.rTrunkBase * 1.24, 0.08 * S],
        [L.rTrunkBase * 0.96, L.trunkH * 0.28],
        [L.rTrunkMid * 1.04, L.trunkH * 0.62],
        [L.rTrunkMid * 0.92, L.trunkH],
        [L.rTrunkTop * 1.15, L.trunkH + L.canopyTotalH * 0.34],
        [L.rTrunkTop * 0.65, trunkTotalH],
        [0, trunkTotalH + 0.04 * S]
    ];
    const trunkMesh = markNamedPart(makeMesh('pine_trunk', makeLatheProfile(trunkProfile, 14, null, 28), matBark));
    trunkMesh.position.set(0, L.plinthTopY, 0);
    animGroup.add(trunkMesh);

    for (let ri = 0; ri < 5; ri++) {
        const ang = (ri / 5) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
        const reach = (0.56 + rand() * 0.14) * S;
        const pts = [
            [Math.cos(ang) * L.rTrunkBase * 0.55, L.plinthTopY + 0.34 * S, Math.sin(ang) * L.rTrunkBase * 0.55],
            [Math.cos(ang) * reach * 0.55, L.plinthTopY + 0.14 * S, Math.sin(ang) * reach * 0.55],
            [Math.cos(ang) * reach, L.plinthTopY - 0.02 * S, Math.sin(ang) * reach]
        ];
        const rootMesh = makeMesh(`pine_buttress_root_${ri + 1}`, makeTaperedTube(pts, [0.115 * S, 0.082 * S, 0.048 * S], 8, 8, { capEnds: true }), matBark);
        animGroup.add(rootMesh);
    }

    // 3. Multi-Tier Sculpted Isometric Conifer Canopy (Core Bell Skirt + Plump Bough Puffs + Pinecones)
    const tierStepY = L.canopyTotalH / (L.canopyTiers + 0.35);
    const canopyMeshes = [];
    const coneGeo = makeLatheProfile([
        [0, -0.095 * S], [0.036 * S, -0.065 * S], [0.056 * S, -0.015 * S], [0.044 * S, 0.048 * S], [0.018 * S, 0.085 * S], [0, 0.095 * S]
    ], 8, null, 35);

    for (let ti = 0; ti < L.canopyTiers; ti++) {
        const frac = ti / Math.max(1, L.canopyTiers - 1);
        const tierY = L.canopyBaseY + ti * tierStepY * 0.86;
        const tierH = tierStepY * (1.28 - frac * 0.16);
        const rOuter = L.rCanopyBase * (1.0 - frac * 0.56);
        const rInner = rOuter * 0.42;
        const tierMat = ti === 0 ? matFoliageDeep : (ti === L.canopyTiers - 1 ? matFoliageTip : matFoliageMid);

        const skirtProfile = [
            [0, 0.06 * S],
            [rOuter * 0.86, 0.02 * S],
            [rOuter * 1.02, 0.08 * S],
            [rOuter * 0.94, tierH * 0.28],
            [rOuter * 0.68, tierH * 0.64],
            [rInner * 0.95, tierH * 0.94],
            [0, tierH]
        ];
        const skirtMesh = markNamedPart(makeMesh(`pine_canopy_tier_${ti + 1}`, makeLatheProfile(skirtProfile, 14, null, 32), tierMat));
        skirtMesh.position.set(0, tierY, 0);
        skirtMesh.rotation.y = ti * 0.52;
        animGroup.add(skirtMesh);
        canopyMeshes.push(skirtMesh);

        const lobeCount = ti < 2 ? 7 : 6;
        const rLobe = rOuter * 0.35;
        const boughGeo = makeSmoothBlob(rLobe, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: 1.08, scaleY: 0.74, scaleZ: 1.24, seed: 30 + ti * 7 });
        for (let li = 0; li < lobeCount; li++) {
            const ang = (li / lobeCount) * Math.PI * 2 + ti * 0.45;
            const ringR = rOuter * 0.74;
            const lobeMat = (ti === L.canopyTiers - 1 || (season === 'frost_winter' && li % 2 === 0)) ? matFoliageTip : tierMat;
            const lobe = makeMesh(`pine_bough_t${ti + 1}_${li + 1}`, boughGeo, lobeMat);
            lobe.position.set(Math.cos(ang) * ringR, tierY + tierH * 0.24 + (rand() - 0.5) * 0.04 * S, Math.sin(ang) * ringR);
            lobe.rotation.set(0.24 + (rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
            animGroup.add(lobe);
            canopyMeshes.push(lobe);

            if (ti < 2 && li % 2 === 1) {
                const cone = makeMesh(`pine_cone_t${ti + 1}_${li + 1}`, coneGeo, matCone);
                const rCone = rOuter * 0.72;
                cone.position.set(Math.cos(ang + 0.18) * rCone, tierY + 0.01 * S, Math.sin(ang + 0.18) * rCone);
                cone.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
                animGroup.add(cone);
            }
        }
        boughGeo.dispose();

        if (season === 'frost_winter' && ti < L.canopyTiers - 1) {
            const snowGeo = makeSmoothBlob(rOuter * 0.24, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.15, seed: 80 + ti });
            for (let si = 0; si < 4; si++) {
                const sAng = (si / 4) * Math.PI * 2 + ti * 0.78;
                const snow = makeMesh(`pine_snow_cap_t${ti + 1}_${si + 1}`, snowGeo, matFoliageTip);
                snow.position.set(Math.cos(sAng) * rOuter * 0.58, tierY + tierH * 0.56, Math.sin(sAng) * rOuter * 0.58);
                animGroup.add(snow);
            }
            snowGeo.dispose();
        }
    }
    coneGeo.dispose();

    const crownBaseY = L.canopyBaseY + (L.canopyTiers - 1) * tierStepY * 0.86 + tierStepY * 0.78;
    const crownH = 0.62 * S;
    const crownProfile = [
        [0, -0.06 * S], [0.34 * S, -0.02 * S], [0.38 * S, 0.08 * S], [0.26 * S, crownH * 0.48], [0.10 * S, crownH * 0.84], [0, crownH]
    ];
    const crownMesh = markNamedPart(makeMesh('pine_crown_spire', makeLatheProfile(crownProfile, 12, null, 28), matFoliageTip));
    crownMesh.position.set(0, crownBaseY, 0);
    animGroup.add(crownMesh);
    canopyMeshes.push(crownMesh);

    // 4. Hero Asymmetric Feature: Lower Stub Branch + Hanging Wrought-Iron Trail Lantern
    const branchY = L.plinthTopY + L.trunkH * 0.58;
    const branchPts = [
        [0.06 * S, branchY, 0.04 * S],
        [0.44 * S, branchY + 0.05 * S, 0.22 * S],
        [0.74 * S, branchY + 0.12 * S, 0.36 * S]
    ];
    const stubBranch = markNamedPart(makeMesh('pine_lantern_branch', makeTaperedTube(branchPts, [0.082 * S, 0.058 * S, 0.040 * S], 8, 8, { capEnds: true }), matBark));
    animGroup.add(stubBranch);

    const lx = 0.68 * S, lz = 0.33 * S, hookTopY = branchY + 0.11 * S;
    makeStrutBetween('pine_lantern_chain', [lx, hookTopY, lz], [lx, hookTopY - 0.19 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanternCenterY = hookTopY - 0.31 * S;
    const lanternCap = makeMesh('pine_lantern_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.05 * S], [0.04 * S, 0.10 * S], [0, 0.11 * S]
    ], 8), matIron);
    lanternCap.position.set(lx, lanternCenterY + 0.09 * S, lz);
    const lanternBase = makeMesh('pine_lantern_base', makeRoundedBox(0.19 * S, 0.05 * S, 0.19 * S, 0.015 * S, 1, 2.4), matIron);
    lanternBase.position.set(lx, lanternCenterY - 0.10 * S, lz);
    const lanternCore = markNamedPart(makeMesh('pine_lantern_glass', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.025 * S, 2, 2.4), matLanternGlow, false));
    lanternCore.position.set(lx, lanternCenterY, lz);
    animGroup.add(lanternCap, lanternBase, lanternCore);

    for (const [ci, dx, dz] of [[1, 0.075 * S, 0.075 * S], [2, -0.075 * S, 0.075 * S], [3, 0.075 * S, -0.075 * S], [4, -0.075 * S, -0.075 * S]]) {
        makeStrutBetween(`pine_lantern_bar_${ci}`, [lx + dx, lanternCenterY - 0.09 * S, lz + dz], [lx + dx, lanternCenterY + 0.09 * S, lz + dz], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // 5. Forest Floor Isometric Props (Structure Toggle)
    if (L.hasForestFloorProps) {
        const rock1Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.30 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05, seed: 101 })));
        const rock1 = markNamedPart(makeMesh('pine_floor_boulder_main', rock1Geo, matStone));
        rock1.position.set(-0.68 * S, L.plinthTopY + 0.14 * S, -0.54 * S);
        rock1.rotation.set(0.08, 0.65, -0.05);
        const rockMoss = makeMesh('pine_floor_boulder_moss', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.12, seed: 102 }), matTurf);
        rockMoss.position.set(-0.66 * S, L.plinthTopY + 0.32 * S, -0.52 * S);
        animGroup.add(rock1, rockMoss);

        const rock2Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.2, seed: 105 })));
        const rock2 = makeMesh('pine_floor_boulder_sub', rock2Geo, matStone);
        rock2.position.set(-0.78 * S, L.plinthTopY + 0.08 * S, 0.46 * S);
        rock2.rotation.set(-0.06, 1.4, 0.04);
        animGroup.add(rock2);

        const logPts = [
            [0.34 * S, L.plinthTopY + 0.09 * S, -0.76 * S],
            [0.64 * S, L.plinthTopY + 0.09 * S, -0.66 * S],
            [0.92 * S, L.plinthTopY + 0.08 * S, -0.54 * S]
        ];
        const fallenLog = markNamedPart(makeMesh('pine_fallen_log', makeTaperedTube(logPts, [0.115 * S, 0.105 * S, 0.092 * S], 8, 10, { capEnds: true }), matCone));
        animGroup.add(fallenLog);

        const stemGeo = makeLatheProfile([[0, -0.02 * S], [0.042 * S, 0], [0.032 * S, 0.11 * S], [0.026 * S, 0.16 * S], [0, 0.16 * S]], 8);
        const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.01 * S], [0.102 * S, 0.045 * S], [0.062 * S, 0.095 * S], [0, 0.105 * S]], 10);
        for (const [mi, mx, mz, mScale] of [[1, 0.58 * S, 0.66 * S, 1.05], [2, 0.74 * S, 0.56 * S, 0.78], [3, 0.46 * S, 0.78 * S, 0.66]]) {
            const stem = makeMesh(`pine_mushroom_stem_${mi}`, stemGeo, matMushroomStem);
            stem.position.set(mx, L.plinthTopY - 0.01 * S, mz);
            stem.scale.setScalar(mScale);
            const cap = makeMesh(`pine_mushroom_cap_${mi}`, capGeo, matMushroomCap);
            cap.position.set(mx, L.plinthTopY + 0.13 * S * mScale, mz);
            cap.scale.setScalar(mScale);
            cap.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
            animGroup.add(stem, cap);
        }
        stemGeo.dispose();
        capGeo.dispose();

        const trailPost = markNamedPart(makeMesh('pine_trail_marker_post', makeRoundedBox(0.14 * S, 0.46 * S, 0.10 * S, 0.02 * S, 2, 2.4), matBark));
        trailPost.position.set(-0.44 * S, L.plinthTopY + 0.19 * S, 0.84 * S);
        trailPost.rotation.set(0.04, 0.24, -0.03);
        animGroup.add(trailPost);

        const trailDecalMat = makeCanvasDecal('mat_pine_trail_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2E5C9';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#5E3A20';
            ctx2d.lineWidth = w * 0.06;
            ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
            ctx2d.fillStyle = '#2E6F40';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.20);
            ctx2d.lineTo(w * 0.74, h * 0.58);
            ctx2d.lineTo(w * 0.26, h * 0.58);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#6E4726';
            ctx2d.fillRect(w * 0.45, h * 0.58, w * 0.10, h * 0.16);
            ctx2d.fillStyle = '#3A281A';
            ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PINE TRAIL', w * 0.5, h * 0.86, w * 0.76);
        }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04 });
        mountSurfaceDecal('pine_trail_emblem', trailPost, trailDecalMat, [0.11 * S, 0.11 * S], { face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.0045, parent: trailPost });

        for (const [gi, gx, gz] of [[1, 0.12 * S, 0.82 * S], [2, -0.82 * S, -0.06 * S], [3, 0.84 * S, 0.08 * S], [4, -0.14 * S, -0.84 * S]]) {
            const clump = makeGroundFoliageClump(`pine_grass_clump_${gi}`, matGrassClump, { blades: 5, width: 0.28 * S, height: 0.24 * S, tiltDeg: 18 });
            clump.position.set(gx, L.plinthTopY - 0.015 * S, gz);
            clump.rotation.y = gi * 1.15;
            animGroup.add(clump);
        }
    }

    if (nightMode) {
        const orbGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.04 });
        for (const [fi, fx, fy, fz] of [
            [1, lx + 0.26 * S, lanternCenterY + 0.18 * S, lz + 0.22 * S],
            [2, -0.62 * S, L.canopyBaseY - 0.12 * S, 0.58 * S],
            [3, 0.48 * S, L.canopyBaseY + 0.36 * S, -0.64 * S]
        ]) {
            const orb = makeMesh(`pine_firefly_orb_${fi}`, orbGeo, matLanternGlow, false);
            orb.position.set(fx, fy, fz);
            orb.userData.allowFloat = true;
            animGroup.add(orb);
        }
        orbGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownBaseY + crownH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('familiar_perch', animGroup, [0.46 * S, branchY + 0.11 * S, 0.23 * S], [0, 0.45, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthEarth, plinthTurf], { name: 'col_pine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_pine_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyMeshes, { name: 'col_pine_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}