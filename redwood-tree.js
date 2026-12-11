// Asset: redwood_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Monumental vinyl_chibi Giant Redwood (Sequoia) on a mossy diorama plinth with flared buttress roots,
// tiered cloud-puff conifer canopy, asymmetric lantern bough, mossy nurse-log, ferns, and trail plaque.

export const meta = {
    id: 'redwood_tree',
    name: 'Giant Redwood Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'foliage_canopy', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'redwood', 'sequoia', 'forest', 'nature', 'conifer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_summer', options: ['emerald_summer', 'golden_autumn', 'frost_winter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 6.8, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasUnderstoryDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Sequoia', values: { season: 'emerald_summer', accentColor: '', trunkHeight: 5.4, canopyTiers: 4, hasUnderstoryDetails: true, nightMode: false } },
        compact_min: { label: 'Young Sapling', values: { season: 'emerald_summer', accentColor: '', trunkHeight: 4.2, canopyTiers: 3, hasUnderstoryDetails: false, nightMode: false } },
        grand_max: { label: 'Autumn Ancient', values: { season: 'golden_autumn', accentColor: '', trunkHeight: 6.8, canopyTiers: 5, hasUnderstoryDetails: true, nightMode: false } },
        night_or_state: { label: 'Firefly Grove', values: { season: 'emerald_summer', accentColor: '#FFBE42', trunkHeight: 5.6, canopyTiers: 4, hasUnderstoryDetails: true, nightMode: true } },
        alt_silhouette: { label: 'Frost Spire', values: { season: 'frost_winter', accentColor: '#7BE8FF', trunkHeight: 6.0, canopyTiers: 5, hasUnderstoryDetails: false, nightMode: false } }
    },
    relatedAssets: ['mossy_forest_boulder', 'wooden_trail_signpost', 'forest_camp_tent', 'woodland_stream_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_summer', 'golden_autumn', 'frost_winter'], 'emerald_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.2, 6.8, 5.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasUnderstoryDetails = options.hasUnderstoryDetails !== undefined ? Boolean(options.hasUnderstoryDetails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasUnderstoryDetails, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        emerald_summer: {
            bark: '#8A3E2A', barkDark: '#5E281B', soil: '#5A4130', moss: '#4F9A43',
            foliage: '#2B6E44', foliageTip: '#4A9959', fern: '#58A84C',
            stone: '#7A828C', wood: '#9C6B3F', shroom: '#D94A4A', glow: '#FF9E2C'
        },
        golden_autumn: {
            bark: '#8E4128', barkDark: '#612A19', soil: '#634631', moss: '#8F8A3A',
            foliage: '#B85A2A', foliageTip: '#E08C34', fern: '#B58938',
            stone: '#7E7B78', wood: '#8F5D34', shroom: '#E06834', glow: '#FFAE38'
        },
        frost_winter: {
            bark: '#7B3C2E', barkDark: '#52261E', soil: '#545B66', moss: '#DCE8F2',
            foliage: '#2F625A', foliageTip: '#E6F1FA', fern: '#6C8E88',
            stone: '#84909E', wood: '#7E5A3E', shroom: '#5CA8D6', glow: '#7BE8FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = trunkHeight / 5.4;
    const L = strictLayout({
        trunkH: trunkHeight,
        canopyTiers,
        hRatio,
        plinthH: 0.34,
        rPlinth: 2.05 * Math.pow(hRatio, 0.35),
        rTrunkBase: 0.48 * Math.pow(hRatio, 0.45),
        rCanopyBase: 1.72 * Math.pow(hRatio, 0.4),
        canopyStartY: 0.34 + trunkHeight * 0.34,
        canopySpanY: trunkHeight * 0.72,
        crownTopExtra: 0.78 * Math.pow(hRatio, 0.4),
        rLog: 0.20,
        logLen: 1.05
    });

    const matBark = makeMat('mat_redwood_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', normalScale: 1.15, weathering: roleProfile.weatheringPreset
    });
    const matBarkDark = makeMat('mat_redwood_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.90, metalness: 0.02, microKind: 'bark'
    });
    const matSoil = makeMat('mat_redwood_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matMoss = makeMat('mat_redwood_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matFoliage = makeMat('mat_redwood_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02, aoBottom: 0.56, aoTop: 1.04
    });
    const matFoliageTip = makeMat('mat_redwood_foliage_tip', 'secondary_trim', {
        color: pal.foliageTip, roughness: 0.72, metalness: 0.02, aoBottom: 0.66, aoTop: 1.06
    });
    const matStone = makeMat('mat_redwood_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matWood = makeMat('mat_redwood_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matIron = makeMat('mat_redwood_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matShroomCap = makeMat('mat_redwood_shroom_cap', 'organic_skin', {
        color: pal.shroom, roughness: 0.38, metalness: 0.04
    });
    const matShroomStalk = makeMat('mat_redwood_shroom_stalk', 'secondary_trim', {
        color: '#F5E9D3', roughness: 0.62, metalness: 0.02
    });
    const matGlow = makeMat('mat_redwood_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 17, baseColor: pal.foliage, tipColor: pal.fern });
    const matFern = makeMat('mat_redwood_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.74, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_redwood_bark) matByName.mat_redwood_bark.color.set(p.bark);
        if (matByName.mat_redwood_bark_dark) matByName.mat_redwood_bark_dark.color.set(p.barkDark);
        if (matByName.mat_redwood_soil) matByName.mat_redwood_soil.color.set(p.soil);
        if (matByName.mat_redwood_moss) matByName.mat_redwood_moss.color.set(p.moss);
        if (matByName.mat_redwood_foliage) matByName.mat_redwood_foliage.color.set(p.foliage);
        if (matByName.mat_redwood_foliage_tip) matByName.mat_redwood_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_redwood_stone) matByName.mat_redwood_stone.color.set(p.stone);
        if (matByName.mat_redwood_shroom_cap) matByName.mat_redwood_shroom_cap.color.set(p.shroom);
        if (matByName.mat_redwood_glow) {
            matByName.mat_redwood_glow.color.set(g);
            setDayEmissive(matByName.mat_redwood_glow, g, 0.25);
            setNightEmissive(matByName.mat_redwood_glow, g, 1.55);
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.28],
        [L.rPlinth * 0.99, L.plinthH * 0.68],
        [L.rPlinth * 0.90, L.plinthH * 0.84],
        [0, L.plinthH * 0.84]
    ];
    const plinthSoil = markNamedPart(makeMesh('redwood_plinth_soil', makeLatheProfile(plinthProfile, 24), matSoil));
    animGroup.add(plinthSoil);

    const turfProfile = [
        [0, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH * 0.72],
        [L.rPlinth * 0.96, L.plinthH * 0.88],
        [L.rPlinth * 0.84, L.plinthH * 1.02],
        [L.rPlinth * 0.45, L.plinthH * 1.14],
        [0, L.plinthH * 1.18]
    ];
    const plinthTurf = markNamedPart(makeMesh('redwood_plinth_moss', makeLatheProfile(turfProfile, 24), matMoss));
    animGroup.add(plinthTurf);

    const trunkBaseY = L.plinthH * 0.96;
    const tree = makeBranchingTree('redwood_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.72,
        branchCount: 6,
        subBranches: 2,
        lean: 0.035,
        seed: 41
    });
    tree.group.position.set(0, trunkBaseY - 0.06, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const buttressAngles = [0.22, 1.48, 2.75, 4.02, 5.26];
    for (let i = 0; i < buttressAngles.length; i++) {
        const ang = buttressAngles[i] + (rand() - 0.5) * 0.14;
        const reach = L.rTrunkBase * (2.15 + (i % 2) * 0.28);
        const startH = L.trunkH * (0.19 + (i % 3) * 0.03);
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const pts = [
            [cx * L.rTrunkBase * 0.35, trunkBaseY + startH, cz * L.rTrunkBase * 0.35],
            [cx * L.rTrunkBase * 1.02, trunkBaseY + startH * 0.46, cz * L.rTrunkBase * 1.02],
            [cx * reach * 0.78, trunkBaseY + 0.14, cz * reach * 0.78],
            [cx * reach, trunkBaseY - 0.06, cz * reach]
        ];
        const radii = [L.rTrunkBase * 0.30, L.rTrunkBase * 0.28, L.rTrunkBase * 0.20, L.rTrunkBase * 0.11];
        const rootMesh = makeMesh(`redwood_buttress_root_${i + 1}`, makeTaperedTube(pts, radii, 10, 8), matBark);
        animGroup.add(rootMesh);
    }

    const burlSpecs = [
        [0.45, 0.24, 0.19, 1.15, 0.85, 0.95],
        [-2.35, 0.36, 0.15, 1.05, 1.10, 0.90],
        [2.10, 0.18, 0.17, 1.20, 0.82, 1.00]
    ];
    for (let i = 0; i < burlSpecs.length; i++) {
        const [ang, hFrac, rBurl, sx, sy, sz] = burlSpecs[i];
        const yB = trunkBaseY + L.trunkH * hFrac;
        const rHost = L.rTrunkBase * (1.0 - hFrac * 0.55);
        const burlGeo = makeSmoothBlob(rBurl, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 70 + i });
        const burl = makeMesh(`redwood_trunk_burl_${i + 1}`, burlGeo, matBarkDark);
        burl.position.set(Math.cos(ang) * (rHost * 0.82), yB, Math.sin(ang) * (rHost * 0.82));
        animGroup.add(burl);
    }

    const goldenAngle = 2.39996;
    for (let t = 0; t < L.canopyTiers; t++) {
        const u = L.canopyTiers > 1 ? t / (L.canopyTiers - 1) : 0.5;
        const tierY = L.canopyStartY + u * L.canopySpanY;
        const tierR = L.rCanopyBase * (1.0 - u * 0.54);
        const puffCount = t === 0 ? 5 : (t < L.canopyTiers - 1 ? 4 : 3);
        const rPuff = (0.64 - u * 0.16) * Math.pow(L.hRatio, 0.35);

        const corePuffGeo = makeSmoothBlob(rPuff * 1.18, {
            wSeg: 12, hSeg: 9, amp: 0.10, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.22, seed: 100 + t * 13
        });
        const corePuff = markNamedPart(makeMesh(`redwood_canopy_tier_${t + 1}_core`, corePuffGeo, matFoliage));
        corePuff.position.set(0, tierY + 0.08, 0);
        animGroup.add(corePuff);

        for (let k = 0; k < puffCount; k++) {
            const ang = t * goldenAngle + (k / puffCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
            const radialDist = tierR * (0.62 + (k % 2) * 0.14);
            const px = Math.cos(ang) * radialDist;
            const pz = Math.sin(ang) * radialDist;
            const py = tierY + (rand() - 0.5) * 0.16;

            if (t < L.canopyTiers - 1) {
                makeStrutBetween(
                    `redwood_bough_${t + 1}_${k + 1}`,
                    [0, py - 0.14, 0],
                    [px * 0.82, py - 0.04, pz * 0.82],
                    [0.10 - u * 0.03, 0.055 - u * 0.015],
                    matBarkDark,
                    { parent: animGroup, embed: 0.06, radialSeg: 7 }
                );
            }

            const useTipMat = (k + t) % 2 === 1;
            const puffGeo = makeSmoothBlob(rPuff * (0.94 + (k % 2) * 0.12), {
                wSeg: 12, hSeg: 9, amp: 0.11, scaleX: 1.24, scaleY: 0.56, scaleZ: 1.14, seed: 200 + t * 19 + k * 7
            });
            const puff = makeMesh(`redwood_canopy_tier_${t + 1}_puff_${k + 1}`, puffGeo, useTipMat ? matFoliageTip : matFoliage);
            puff.position.set(px, py, pz);
            puff.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
            animGroup.add(puff);
        }
    }

    const apexBaseY = L.canopyStartY + L.canopySpanY + 0.34;
    const apexLowerGeo = makeSmoothBlob(0.56 * Math.pow(L.hRatio, 0.35), {
        wSeg: 12, hSeg: 9, amp: 0.09, scaleX: 1.05, scaleY: 0.84, scaleZ: 1.05, seed: 401
    });
    const apexLower = markNamedPart(makeMesh('redwood_crown_spire_base', apexLowerGeo, matFoliage));
    apexLower.position.set(0, apexBaseY, 0);
    animGroup.add(apexLower);

    const apexTipGeo = makeSmoothBlob(0.36 * Math.pow(L.hRatio, 0.35), {
        wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.88, scaleY: 1.38, scaleZ: 0.88, seed: 402
    });
    const apexTip = markNamedPart(makeMesh('redwood_crown_spire_tip', apexTipGeo, matFoliageTip));
    apexTip.position.set(0, apexBaseY + 0.46 * Math.pow(L.hRatio, 0.35), 0);
    animGroup.add(apexTip);

    const lanternBoughY = L.canopyStartY - 0.42;
    const lanternArmEnd = [L.rTrunkBase * 1.95, lanternBoughY + 0.08, L.rTrunkBase * 1.18];
    makeStrutBetween(
        'redwood_lantern_bough',
        [0, lanternBoughY - 0.16, 0],
        lanternArmEnd,
        [0.10, 0.055],
        matBarkDark,
        { parent: animGroup, embed: 0.08, radialSeg: 8 }
    );
    const lanternHangY = lanternArmEnd[1] - 0.34;
    makeStrutBetween(
        'redwood_lantern_chain',
        [lanternArmEnd[0] * 0.88, lanternArmEnd[1] - 0.02, lanternArmEnd[2] * 0.88],
        [lanternArmEnd[0] * 0.88, lanternHangY + 0.12, lanternArmEnd[2] * 0.88],
        0.014,
        matIron,
        { parent: animGroup, embed: 0.02, radialSeg: 6 }
    );
    const lx = lanternArmEnd[0] * 0.88, lz = lanternArmEnd[2] * 0.88;
    const lanternCap = makeMesh('redwood_lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.07, 0.22, 0.02, 2, 2.5, 0.65)), matIron);
    lanternCap.position.set(lx, lanternHangY + 0.10, lz);
    const lanternBase = makeMesh('redwood_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.05, 0.18, 0.016, 2, 2.5)), matIron);
    lanternBase.position.set(lx, lanternHangY - 0.11, lz);
    const lanternCore = markNamedPart(makeMesh('redwood_lantern_core', makeRoundedBox(0.13, 0.18, 0.13, 0.03, 2, 2.3), matGlow, false));
    lanternCore.position.set(lx, lanternHangY, lz);
    animGroup.add(lanternCap, lanternBase, lanternCore);

    if (hasUnderstoryDetails) {
        const logX = -L.rPlinth * 0.44, logZ = L.rPlinth * 0.34;
        const nurseLog = markNamedPart(makeMesh('redwood_nurse_log', makeTaperedTube(
            [[-L.logLen * 0.5, 0, 0], [0, 0.03, 0.04], [L.logLen * 0.5, -0.02, -0.02]],
            [L.rLog, L.rLog * 0.92, L.rLog * 0.80],
            10, 10
        ), matBarkDark));
        nurseLog.position.set(logX, trunkBaseY + L.rLog * 0.68, logZ);
        nurseLog.rotation.y = 0.52;
        animGroup.add(nurseLog);

        const mossPatchGeo = makeSmoothBlob(0.17, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.85, scaleY: 0.42, scaleZ: 0.95, seed: 511 });
        const logMoss = makeMesh('redwood_log_moss_cap', mossPatchGeo, matMoss);
        logMoss.position.set(logX + 0.02, trunkBaseY + L.rLog * 1.44, logZ + 0.01);
        logMoss.rotation.y = 0.52;
        animGroup.add(logMoss);

        const boulderSpecs = [
            { x: L.rPlinth * 0.50, z: -L.rPlinth * 0.24, r: 0.34, s: 521 },
            { x: -L.rPlinth * 0.38, z: -L.rPlinth * 0.46, r: 0.28, s: 522 },
            { x: L.rPlinth * 0.32, z: L.rPlinth * 0.52, r: 0.22, s: 523 }
        ];
        for (let b = 0; b < boulderSpecs.length; b++) {
            const bs = boulderSpecs[b];
            const rawRock = makeImplicitBlob([
                { op: 'add', pos: [0, 0, 0], r: bs.r },
                { op: 'add', pos: [bs.r * 0.46, -bs.r * 0.12, bs.r * 0.25], r: bs.r * 0.72 },
                { op: 'sub', pos: [-bs.r * 0.35, bs.r * 0.45, bs.r * 0.32], r: bs.r * 0.32 }
            ], { resolution: 14, blend: 0.14, noiseAmp: 0.03, seed: bs.s });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.12);
            const rock = makeMesh(`redwood_boulder_${b + 1}`, rockGeo, matStone);
            rock.position.set(bs.x, trunkBaseY + bs.r * 0.48, bs.z);
            rock.rotation.y = b * 1.25;
            animGroup.add(rock);
        }

        const fernPositions = [
            [L.rPlinth * 0.54, L.rPlinth * 0.26, 0.52, 0.56],
            [-L.rPlinth * 0.58, -L.rPlinth * 0.06, 0.48, 0.52],
            [0.08, -L.rPlinth * 0.60, 0.50, 0.54],
            [-0.14, L.rPlinth * 0.56, 0.44, 0.46]
        ];
        for (let f = 0; f < fernPositions.length; f++) {
            const [fx, fz, fw, fh] = fernPositions[f];
            const fern = makeGroundFoliageClump(`redwood_fern_${f + 1}`, matFern, {
                blades: 7, width: fw, height: fh, tiltDeg: 38
            });
            fern.position.set(fx, trunkBaseY - 0.02, fz);
            fern.rotation.y = f * 1.55;
            animGroup.add(fern);
        }

        const shroomSpecs = [
            [L.rPlinth * 0.18, L.rPlinth * 0.46, 0.22, 0.12, 0.08],
            [L.rPlinth * 0.26, L.rPlinth * 0.38, 0.16, 0.09, -0.10],
            [-L.rPlinth * 0.24, L.rPlinth * 0.48, 0.18, 0.10, 0.06]
        ];
        for (let m = 0; m < shroomSpecs.length; m++) {
            const [mx, mz, mh, rCap, tilt] = shroomSpecs[m];
            const stalkProfile = [
                [0, 0], [rCap * 0.42, 0], [rCap * 0.34, mh * 0.55], [rCap * 0.26, mh], [0, mh]
            ];
            const stalk = makeMesh(`redwood_shroom_stalk_${m + 1}`, makeLatheProfile(stalkProfile, 10), matShroomStalk);
            stalk.position.set(mx, trunkBaseY - 0.02, mz);
            stalk.rotation.z = tilt;
            const capProfile = [
                [0, 0], [rCap * 0.96, 0], [rCap, rCap * 0.26], [rCap * 0.68, rCap * 0.66], [0, rCap * 0.78]
            ];
            const cap = makeMesh(`redwood_shroom_cap_${m + 1}`, makeLatheProfile(capProfile, 12), matShroomCap);
            cap.position.set(mx - Math.sin(tilt) * (mh * 0.92), trunkBaseY + mh * 0.88, mz);
            cap.rotation.z = tilt;
            animGroup.add(stalk, cap);
        }

        const postX = -L.rPlinth * 0.54, postZ = L.rPlinth * 0.48;
        const signPost = makeMesh('redwood_trail_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.72, 0.11, 0.02, 1, 2.5)), matWood);
        signPost.position.set(postX, trunkBaseY + 0.30, postZ);
        signPost.rotation.set(0.03, 0.26, -0.04);
        const signPlaque = markNamedPart(makeMesh('redwood_trail_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.30, 0.07, 0.02, 2, 2.4)), matWood));
        signPlaque.position.set(postX + 0.02, trunkBaseY + 0.52, postZ + 0.04);
        signPlaque.rotation.y = 0.26;
        animGroup.add(signPost, signPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_redwood_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5C3A21';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#56A846';
            ctx2d.beginPath();
            ctx2d.moveTo(96, 56); ctx2d.lineTo(146, 152); ctx2d.lineTo(46, 152); ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#8A3E2A';
            ctx2d.fillRect(84, 152, 24, 42);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('REDWOOD', 168, 122, 300);
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.fillText('GROVE TRAIL', 168, 168, 300);
        }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06, transparent: false });
        mountSurfaceDecal('redwood_trail_plaque_face', signPlaque, plaqueDecalMat, [0.48, 0.24], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexBaseY + 0.96 * Math.pow(L.hRatio, 0.35), 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('familiar_perch', animGroup, [lanternArmEnd[0] * 0.65, lanternArmEnd[1] + 0.06, lanternArmEnd[2] * 0.65], [0, 0.45, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthSoil, { name: 'col_redwood_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_redwood_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.45, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH * 0.9,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_redwood_canopy',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.canopyStartY + L.canopySpanY * 0.52, 0],
        radius: L.rCanopyBase * 0.88,
        height: L.canopySpanY + L.crownTopExtra,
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