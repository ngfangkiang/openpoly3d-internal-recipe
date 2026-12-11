// Asset: tall_pine_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl chibi miniature diorama tall alpine pine with flared branching trunk, tiered scalloped bough puffs, seasonal palettes, and asymmetric trail props.
export const meta = {
    id: 'tall_pine_tree',
    name: 'Tall Pine Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'seasonal_variants', 'night_fireflies'],
    sceneTags: ['tree', 'pine', 'conifer', 'forest', 'nature', 'evergreen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'alpine_summer', options: ['alpine_summer', 'autumn_amber', 'winter_frost', 'emerald_moss'] },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.4, max: 7.4, step: 0.3 },
        canopyTiers: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasTrailProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Summer Pine', values: { season: 'alpine_summer', trunkHeight: 5.8, canopyTiers: 5, foliageSpread: 1.0, hasTrailProps: true, nightMode: false } },
        compact_min: { label: 'Young Sapling', values: { season: 'emerald_moss', trunkHeight: 4.4, canopyTiers: 3, foliageSpread: 0.80, hasTrailProps: false, nightMode: false } },
        grand_max: { label: 'Ancient Giant Pine', values: { season: 'alpine_summer', trunkHeight: 7.4, canopyTiers: 6, foliageSpread: 1.20, hasTrailProps: true, nightMode: false } },
        night_or_state: { label: 'Winter Lantern Pine', values: { season: 'winter_frost', trunkHeight: 6.1, canopyTiers: 5, foliageSpread: 1.05, hasTrailProps: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Spruce', values: { season: 'autumn_amber', trunkHeight: 5.2, canopyTiers: 4, foliageSpread: 1.15, hasTrailProps: false, nightMode: false } }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_camp_lantern', 'wooden_trail_signpost', 'forest_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['alpine_summer', 'autumn_amber', 'winter_frost', 'emerald_moss'], 'alpine_summer');
    const trunkHeight = clamp(options.trunkHeight, 4.4, 7.4, 5.8);
    const canopyTiers = clampInt(options.canopyTiers, 3, 6, 5);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.25, 1.0);
    const hasTrailProps = options.hasTrailProps !== undefined ? Boolean(options.hasTrailProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, trunkHeight, canopyTiers, foliageSpread, hasTrailProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        alpine_summer: {
            bark: '#6E4726', soil: '#6D5B4B', turf: '#56A846', stone: '#7A828E',
            deep: '#215434', bright: '#2E6F40', tip: '#5BA35B', cone: '#8F5B32',
            sign: '#9C6B3F', glow: '#FF9E2C', mushCap: '#D94A4A'
        },
        autumn_amber: {
            bark: '#5E3D22', soil: '#6B5240', turf: '#9E8A3E', stone: '#7C7A76',
            deep: '#3A5A32', bright: '#6C7D34', tip: '#D98C36', cone: '#8A4F28',
            sign: '#915E34', glow: '#FFAA33', mushCap: '#E07A2E'
        },
        winter_frost: {
            bark: '#5B4638', soil: '#6B727D', turf: '#E6F0F8', stone: '#86909E',
            deep: '#244A47', bright: '#34665E', tip: '#EEF5FB', cone: '#7A5236',
            sign: '#8A6748', glow: '#FFB347', mushCap: '#5CB8E4'
        },
        emerald_moss: {
            bark: '#63442A', soil: '#5A5044', turf: '#4CA148', stone: '#6D7A76',
            deep: '#1C4E35', bright: '#2C7A4D', tip: '#64BC68', cone: '#855630',
            sign: '#966A40', glow: '#78F5A8', mushCap: '#E05A6D'
        }
    };
    const pal = PALETTES[season] || PALETTES.alpine_summer;

    const L = strictLayout({
        trunkH: trunkHeight,
        canopyTiers,
        spread: foliageSpread,
        plinthH: 0.24,
        rPlinth: 1.46 * foliageSpread,
        turfH: 0.14,
        rTurf: 1.36 * foliageSpread,
        turfTopY: 0.35,
        rTrunkBase: clamp(0.24 + (trunkHeight - 4.4) * 0.025, 0.22, 0.34, 0.27),
        canopyStartY: 0.35 + trunkHeight * 0.26,
        canopyEndY: 0.35 + trunkHeight * 0.94,
        rTierBottom: 1.32 * foliageSpread,
        rTierTop: 0.36 * foliageSpread,
        crownTopY: 0.35 + trunkHeight + 0.52
    });

    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle',
        aoAxis: 'y', aoBottom: 0.62, aoTop: 1.04
    });
    const matSoil = makeMat('mat_pine_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoAxis: 'y', aoBottom: 0.66, aoTop: 1.02
    });
    const matTurf = makeMat('mat_pine_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.05
    });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoAxis: 'y', aoBottom: 0.68, aoTop: 1.06
    });
    const matFoliageDeep = makeMat('mat_pine_foliage_deep', 'primary_surface', {
        color: pal.deep, roughness: 0.56, metalness: 0.03,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.68, aoTop: 1.06
    });
    const matFoliageBright = makeMat('mat_pine_foliage_bright', 'primary_surface', {
        color: pal.bright, roughness: 0.48, metalness: 0.04,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.08
    });
    const matFoliageTip = makeMat('mat_pine_foliage_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.42, metalness: 0.04,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.76, aoTop: 1.08
    });
    const matCone = makeMat('mat_pine_cone', 'wood_natural', {
        color: pal.cone, roughness: 0.66, metalness: 0.04,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.70, aoTop: 1.05
    });
    const matSignWood = makeMat('mat_pine_sign_wood', 'wood_natural', {
        color: pal.sign, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.04
    });
    const matHardware = makeMat('mat_pine_hardware', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matLanternGlass = makeMat('mat_pine_lantern_glass', 'glass_clear', {
        color: '#BCE6FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pine_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.18, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });
    const matMushCap = makeMat('mat_pine_mush_cap', 'cloth_accent', {
        color: pal.mushCap, roughness: 0.40, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.45 : 0.0,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.45
    });
    const matMushStem = makeMat('mat_pine_mush_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.52, metalness: 0.02
    });
    const matFern = makeMat('mat_pine_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('fern_frond', { size: 256, seed: seed + 17, baseColor: pal.deep, tipColor: pal.tip }),
        alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.62, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.48, aoTop: 1.04
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.alpine_summer;
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_soil) matByName.mat_pine_soil.color.set(p.soil);
        if (matByName.mat_pine_turf) matByName.mat_pine_turf.color.set(p.turf);
        if (matByName.mat_pine_stone) matByName.mat_pine_stone.color.set(p.stone);
        if (matByName.mat_pine_foliage_deep) matByName.mat_pine_foliage_deep.color.set(p.deep);
        if (matByName.mat_pine_foliage_bright) matByName.mat_pine_foliage_bright.color.set(p.bright);
        if (matByName.mat_pine_foliage_tip) matByName.mat_pine_foliage_tip.color.set(p.tip);
        if (matByName.mat_pine_cone) matByName.mat_pine_cone.color.set(p.cone);
        if (matByName.mat_pine_sign_wood) matByName.mat_pine_sign_wood.color.set(p.sign);
        if (matByName.mat_pine_mush_cap) {
            matByName.mat_pine_mush_cap.color.set(p.mushCap);
            setDayEmissive(matByName.mat_pine_mush_cap, p.glow, 0.0);
            setNightEmissive(matByName.mat_pine_mush_cap, p.glow, 0.45);
        }
        if (matByName.mat_pine_glow) {
            matByName.mat_pine_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_pine_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_pine_glow, p.glow, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.05],
        [L.rPlinth * 0.99, L.plinthH - 0.04],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ], 18, null, 28);
    const plinthMesh = markNamedPart(makeMesh('pine_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.03],
        [L.rTurf * 0.98, L.plinthH - 0.03],
        [L.rTurf, L.plinthH + 0.03],
        [L.rTurf * 0.88, L.turfTopY - 0.02],
        [L.rTurf * 0.42, L.turfTopY + 0.02],
        [0, L.turfTopY + 0.03]
    ], 18, null, 32);
    const turfMesh = markNamedPart(makeMesh('pine_plinth_turf', turfGeo, matTurf));
    animGroup.add(turfMesh);

    const treeRes = makeBranchingTree('pine_trunk_main', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 1,
        lean: 0.035,
        seed: seed + 11
    });
    treeRes.group.position.set(0, L.turfTopY - 0.06, 0);
    markNamedPart(treeRes.trunkMesh);
    animGroup.add(treeRes.group);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const rReach = Math.min(L.rTrunkBase * 2.45, L.rTurf * 0.68);
        const rootPts = [
            [Math.cos(ang) * L.rTrunkBase * 0.55, L.turfTopY + 0.42, Math.sin(ang) * L.rTrunkBase * 0.55],
            [Math.cos(ang) * rReach * 0.62, L.turfTopY + 0.14, Math.sin(ang) * rReach * 0.62],
            [Math.cos(ang) * rReach, L.turfTopY - 0.04, Math.sin(ang) * rReach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunkBase * 0.42, L.rTrunkBase * 0.30, L.rTrunkBase * 0.14], 10, 8);
        const rootMesh = makeMesh(`pine_buttress_root_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    const knotGeo = makeSmoothBlob(L.rTrunkBase * 0.36, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.72, seed: seed + 23 });
    const knotMesh = makeMesh('pine_trunk_knot', knotGeo, matBark);
    knotMesh.position.set(-L.rTrunkBase * 0.72, L.turfTopY + L.trunkH * 0.18, L.rTrunkBase * 0.44);
    knotMesh.rotation.y = -0.55;
    animGroup.add(knotMesh);

    const twigAngles = [-2.25, 0.72];
    for (let tw = 0; tw < twigAngles.length; tw++) {
        const a = twigAngles[tw];
        const y0 = L.turfTopY + L.trunkH * (0.19 + tw * 0.06);
        const twigPts = [
            [Math.cos(a) * L.rTrunkBase * 0.55, y0, Math.sin(a) * L.rTrunkBase * 0.55],
            [Math.cos(a) * (L.rTrunkBase + 0.24), y0 + 0.08, Math.sin(a) * (L.rTrunkBase + 0.24)],
            [Math.cos(a) * (L.rTrunkBase + 0.44), y0 + 0.02, Math.sin(a) * (L.rTrunkBase + 0.44)]
        ];
        const twigMesh = makeMesh(`pine_lower_twig_${tw + 1}`, makeTaperedTube(twigPts, [0.055, 0.036, 0.016], 8, 6), matBark);
        animGroup.add(twigMesh);
    }

    const canopyGroup = makeGroup('pine_canopy_group');
    animGroup.add(canopyGroup);

    const coneGeo = makeLatheProfile([
        [0, 0],
        [0.038, 0.025],
        [0.064, 0.08],
        [0.072, 0.14],
        [0.056, 0.20],
        [0.024, 0.24],
        [0, 0.25]
    ], 10, null, 25);

    const tierStepY = (L.canopyEndY - L.canopyStartY) / Math.max(1, L.canopyTiers - 1);
    let coneIdx = 0;

    for (let t = 0; t < L.canopyTiers; t++) {
        const u = L.canopyTiers === 1 ? 0.5 : t / (L.canopyTiers - 1);
        const tierY = L.canopyStartY + t * tierStepY;
        const rTier = L.rTierBottom * (1 - u * 0.72) + L.rTierTop * (u * 0.72);
        const tierH = clamp(tierStepY * 1.18, 0.62, 1.18, 0.88);
        const tierMat = t < Math.ceil(L.canopyTiers * 0.45) ? matFoliageDeep : matFoliageBright;

        const skirtGeo = makeLatheProfile([
            [0, -tierH * 0.22],
            [rTier * 0.72, -tierH * 0.22],
            [rTier * 0.88, -tierH * 0.08],
            [rTier * 0.80, tierH * 0.16],
            [rTier * 0.48, tierH * 0.58],
            [rTier * 0.18, tierH * 0.86],
            [0, tierH * 0.92]
        ], 14, null, 36);
        const skirtMesh = makeMesh(`pine_tier_skirt_${t + 1}`, skirtGeo, tierMat);
        skirtMesh.position.set(0, tierY, 0);
        if (t === 0 || t === L.canopyTiers - 1) markNamedPart(skirtMesh);
        canopyGroup.add(skirtMesh);

        const boughCount = t === L.canopyTiers - 1 ? 5 : (t === 0 ? 7 : 6);
        const phase = t * 0.58;
        const rBough = rTier * 0.36;
        const boughGeo = makeSmoothBlob(rBough, {
            wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.3,
            scaleX: 1.05, scaleY: 0.66, scaleZ: 1.38, seed: seed + 100 + t * 13
        });

        for (let b = 0; b < boughCount; b++) {
            const ang = phase + (b / boughCount) * Math.PI * 2 + (rand() - 0.5) * 0.10;
            const rRing = rTier * 0.66;
            const bMesh = makeMesh(`pine_tier_${t + 1}_bough_${b + 1}`, boughGeo, tierMat);
            bMesh.position.set(
                Math.cos(ang) * rRing,
                tierY - tierH * 0.04 + (rand() - 0.5) * 0.04,
                Math.sin(ang) * rRing
            );
            bMesh.rotation.set(0, -ang + Math.PI * 0.5, 0);
            bMesh.rotateX(0.30 + (rand() - 0.5) * 0.06);
            canopyGroup.add(bMesh);

            if (b % 2 === (t % 2)) {
                const capR = rBough * 0.68;
                const capGeo = makeSmoothBlob(capR, {
                    wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.1,
                    scaleX: 1.02, scaleY: 0.52, scaleZ: 1.24, seed: seed + 200 + t * 19 + b
                });
                const capMesh = makeMesh(`pine_tier_${t + 1}_tip_${b + 1}`, capGeo, matFoliageTip);
                capMesh.position.set(
                    Math.cos(ang) * (rRing + rBough * 0.18),
                    tierY + tierH * 0.08,
                    Math.sin(ang) * (rRing + rBough * 0.18)
                );
                capMesh.rotation.set(0, -ang + Math.PI * 0.5, 0);
                capMesh.rotateX(0.26);
                canopyGroup.add(capMesh);
            }

            if (t <= 1 && b % 3 === 0 && coneIdx < 5) {
                coneIdx++;
                const coneMesh = makeMesh(`pine_cone_${coneIdx}`, coneGeo, matCone);
                coneMesh.position.set(
                    Math.cos(ang) * (rRing + rBough * 0.10),
                    tierY - tierH * 0.24,
                    Math.sin(ang) * (rRing + rBough * 0.10)
                );
                coneMesh.rotation.z = (rand() - 0.5) * 0.14;
                canopyGroup.add(coneMesh);
            }
        }
        boughGeo.dispose();
    }
    coneGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0],
        [L.rTierTop * 0.85, 0.04],
        [L.rTierTop * 0.72, 0.26],
        [L.rTierTop * 0.42, 0.54],
        [L.rTierTop * 0.14, 0.78],
        [0, 0.86]
    ], 12, null, 34);
    const spireMesh = markNamedPart(makeMesh('pine_crown_spire', spireGeo, matFoliageTip));
    spireMesh.position.set(0, L.canopyEndY + 0.04, 0);
    canopyGroup.add(spireMesh);

    const rockSpecs = [
        { x: -0.78 * L.spread, z: -0.44 * L.spread, r: 0.24, sx: 1.28, sy: 0.74, sz: 1.08, ry: 0.45 },
        { x: 0.66 * L.spread, z: -0.58 * L.spread, r: 0.19, sx: 1.15, sy: 0.82, sz: 1.20, ry: -0.60 },
        { x: 0.74 * L.spread, z: 0.48 * L.spread, r: 0.17, sx: 1.22, sy: 0.68, sz: 0.96, ry: 0.90 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rs = rockSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rs.r, {
            wSeg: 9, hSeg: 7, amp: 0.15, freq: 2.2,
            scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: seed + 300 + i * 7
        }));
        const rock = makeMesh(`pine_boulder_${i + 1}`, rGeo, matStone);
        rock.position.set(rs.x, L.turfTopY + rs.r * rs.sy * 0.36, rs.z);
        rock.rotation.y = rs.ry;
        animGroup.add(rock);
    }

    const fernSpots = [
        [0.44 * L.spread, 0.68 * L.spread, 0.34, 0.28],
        [-0.56 * L.spread, 0.52 * L.spread, 0.30, 0.24],
        [-0.36 * L.spread, -0.74 * L.spread, 0.36, 0.30],
        [0.54 * L.spread, -0.22 * L.spread, 0.28, 0.24]
    ];
    for (let fi = 0; fi < fernSpots.length; fi++) {
        const [fx, fz, fw, fh] = fernSpots[fi];
        const clump = makeGroundFoliageClump(`pine_fern_clump_${fi + 1}`, matFern, {
            blades: 6, width: fw, height: fh, tiltDeg: 32, shadow: true
        });
        clump.position.set(fx, L.turfTopY - 0.02, fz);
        clump.rotation.y = fi * 1.3;
        animGroup.add(clump);
    }

    if (hasTrailProps) {
        const branchY = L.turfTopY + Math.min(1.62, L.trunkH * 0.24);
        const lanX = Math.min(0.68, L.rTurf * 0.56);
        const lanZ = 0.42;
        const hookPts = [
            [L.rTrunkBase * 0.45, branchY - 0.08, 0.08],
            [lanX * 0.58, branchY + 0.04, lanZ * 0.55],
            [lanX, branchY + 0.02, lanZ]
        ];
        const hookBranch = markNamedPart(makeMesh('pine_lantern_branch', makeTaperedTube(hookPts, [0.068, 0.048, 0.030], 10, 8), matBark));
        animGroup.add(hookBranch);

        const lanTopY = branchY - 0.14;
        makeStrutBetween('pine_lantern_chain', [lanX, branchY + 0.01, lanZ], [lanX, lanTopY, lanZ], 0.012, matHardware, { parent: animGroup, embed: 0.015 });

        const capGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.12, 0.05], [0.05, 0.11], [0, 0.12]
        ], 12, null, 28);
        const lanCap = markNamedPart(makeMesh('pine_lantern_cap', capGeo, matHardware));
        lanCap.position.set(lanX, lanTopY - 0.10, lanZ);
        animGroup.add(lanCap);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.13, 0.04], [0.10, 0.07], [0, 0.07]
        ], 12, null, 28);
        const lanBase = makeMesh('pine_lantern_base', baseGeo, matHardware);
        lanBase.position.set(lanX, lanTopY - 0.36, lanZ);
        animGroup.add(lanBase);

        const glassGeo = makeLatheProfile([
            [0, 0], [0.088, 0], [0.095, 0.11], [0.088, 0.21], [0, 0.21]
        ], 12, null, 30);
        const lanGlass = makeMesh('pine_lantern_glass', glassGeo, matLanternGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.30, lanZ);
        animGroup.add(lanGlass);

        const flameGeo = makeSmoothBlob(0.048, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: seed + 51 });
        const lanFlame = markNamedPart(makeMesh('pine_lantern_flame', flameGeo, matGlow, false));
        lanFlame.position.set(lanX, lanTopY - 0.20, lanZ);
        animGroup.add(lanFlame);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lanX + Math.cos(ca) * 0.102;
            const cz = lanZ + Math.sin(ca) * 0.102;
            makeStrutBetween(`pine_lantern_bar_${ci + 1}`, [cx, lanTopY - 0.32, cz], [cx, lanTopY - 0.09, cz], 0.009, matHardware, { parent: animGroup, embed: 0.012 });
        }

        const signX = -Math.min(0.68 * L.spread, L.rTurf - 0.42);
        const signZ = Math.min(0.56 * L.spread, L.rTurf - 0.42);
        const postH = 0.92;
        const signPost = markNamedPart(makeMesh('pine_trail_post', makeRoundedBox(0.11, postH, 0.11, 0.022, 2, 2.5), matSignWood));
        signPost.position.set(signX, L.turfTopY + postH * 0.5 - 0.05, signZ);
        signPost.rotation.set(0.03, 0.28, -0.04);
        animGroup.add(signPost);

        const plaquePts = [
            [-0.28, -0.11], [0.22, -0.11], [0.34, 0], [0.22, 0.11], [-0.28, 0.11]
        ];
        const plaqueGeo = makeBeveledExtrude(plaquePts, 0.055, 0.012, { axis: 'z', cornerRadius: 0.015 });
        const signPlaque = markNamedPart(makeMesh('pine_trail_plaque', plaqueGeo, matSignWood));
        signPlaque.position.set(signX + 0.03, L.turfTopY + postH - 0.22, signZ + 0.07);
        signPlaque.rotation.y = 0.28;
        animGroup.add(signPlaque);

        const signDecalMat = makeCanvasDecal('mat_pine_trail_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#3B2514';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.14, h * 0.26);
            ctx2d.lineTo(w * 0.22, h * 0.56);
            ctx2d.lineTo(w * 0.06, h * 0.56);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillRect(w * 0.125, h * 0.56, w * 0.03, h * 0.16);
            ctx2d.fillStyle = '#F8ECD4';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PINE TRAIL', w * 0.26, h * 0.52, w * 0.64);
        }, { width: 512, height: 256, roughness: 0.68, metalness: 0.04 });
        mountSurfaceDecal('pine_trail_label', signPlaque, signDecalMat, [0.46, 0.16], {
            face: '+z', offsetUV: [-0.02, 0], surfaceOffset: 0.005, parent: animGroup
        });

        const logPts = [
            [-0.58 * L.spread, L.turfTopY + 0.08, -0.68 * L.spread],
            [-0.22 * L.spread, L.turfTopY + 0.09, -0.82 * L.spread],
            [0.14 * L.spread, L.turfTopY + 0.07, -0.74 * L.spread]
        ];
        const fallenLog = markNamedPart(makeMesh('pine_fallen_log', makeTaperedTube(logPts, [0.13, 0.11, 0.09], 10, 8), matBark));
        animGroup.add(fallenLog);

        const mushSpecs = [
            { x: -0.44 * L.spread, z: -0.52 * L.spread, h: 0.16, rCap: 0.10, tilt: 0.08 },
            { x: -0.30 * L.spread, z: -0.58 * L.spread, h: 0.12, rCap: 0.075, tilt: -0.10 },
            { x: -0.48 * L.spread, z: -0.40 * L.spread, h: 0.09, rCap: 0.055, tilt: 0.05 }
        ];
        for (let mi = 0; mi < mushSpecs.length; mi++) {
            const ms = mushSpecs[mi];
            const stemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.34, 0], [ms.rCap * 0.24, ms.h * 0.6], [ms.rCap * 0.28, ms.h], [0, ms.h]
            ], 10, null, 28);
            const capGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.92, 0], [ms.rCap, ms.rCap * 0.24], [ms.rCap * 0.64, ms.rCap * 0.66], [0, ms.rCap * 0.78]
            ], 12, null, 30);
            const stem = makeMesh(`pine_mushroom_stem_${mi + 1}`, stemGeo, matMushStem);
            stem.position.set(ms.x, L.turfTopY - 0.02, ms.z);
            stem.rotation.z = ms.tilt;
            const cap = makeMesh(`pine_mushroom_cap_${mi + 1}`, capGeo, matMushCap);
            cap.position.set(ms.x - Math.sin(ms.tilt) * ms.h, L.turfTopY + ms.h - 0.03, ms.z);
            cap.rotation.z = ms.tilt;
            animGroup.add(stem, cap);
        }
    }

    addSocket('front_entry', animGroup, [0, L.turfTopY, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pine_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.turfTopY * 0.5, 0],
        halfExtents: [L.rPlinth, L.turfTopY * 0.5, L.rPlinth],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pine_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.turfTopY + L.trunkH * 0.5, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_pine_canopy',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.canopyStartY + L.crownTopY) * 0.5, 0],
        radius: L.rTierBottom * 0.78,
        height: Math.max(0.6, L.crownTopY - L.canopyStartY),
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