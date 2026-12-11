// Asset: pumpkin_patch | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl chibi miniature diorama pumpkin patch with ribbed pumpkins, curling vines, stepping stones, and optional corner fence, farm sign, harvest crate, and glowing lantern.
export const meta = {
    id: 'pumpkin_patch',
    name: 'Pumpkin Patch',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_farm_tile', 'harvest_crop', 'night_lantern'],
    sceneTags: ['farm', 'pumpkin', 'patch', 'harvest', 'autumn', 'crop', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_harvest', options: ['autumn_harvest', 'heirloom_ghost', 'golden_fair'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pumpkinScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        cropRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 3, step: 1 },
        hasFenceAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest Patch', values: { colorway: 'autumn_harvest', accentColor: '', pumpkinScale: 1.0, cropRows: 3, hasFenceAndSign: true, nightMode: false } },
        compact_min: { label: 'Open Seedling Plot', values: { colorway: 'autumn_harvest', accentColor: '', pumpkinScale: 0.78, cropRows: 2, hasFenceAndSign: false, nightMode: false } },
        grand_max: { label: 'Prize Fair Patch', values: { colorway: 'golden_fair', accentColor: '', pumpkinScale: 1.22, cropRows: 3, hasFenceAndSign: true, nightMode: false } },
        night_or_state: { label: 'Lantern Harvest Night', values: { colorway: 'autumn_harvest', accentColor: '#FF9E2C', pumpkinScale: 1.06, cropRows: 3, hasFenceAndSign: true, nightMode: true } },
        alt_silhouette: { label: 'Heirloom Ghost Rows', values: { colorway: 'heirloom_ghost', accentColor: '#FFBE42', pumpkinScale: 1.12, cropRows: 2, hasFenceAndSign: true, nightMode: false } }
    },
    relatedAssets: ['scarecrow_post', 'wooden_farm_cart', 'hay_bale_stack', 'farm_barn_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_harvest', 'heirloom_ghost', 'golden_fair'], 'autumn_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pumpkinScale = clamp(options.pumpkinScale, 0.78, 1.22, 1.0);
    const cropRows = clampInt(options.cropRows, 2, 3, 3);
    const hasFenceAndSign = options.hasFenceAndSign !== undefined ? Boolean(options.hasFenceAndSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pumpkinScale, cropRows, hasFenceAndSign, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_harvest: {
            pumpA: '#E86F24', pumpB: '#D4541C', pumpC: '#F0922E',
            soil: '#5C3E2A', grass: '#56A846', vine: '#3B7A36',
            wood: '#8C5D36', stone: '#7C848F', blossom: '#F5C443', glow: '#FF9E2C'
        },
        heirloom_ghost: {
            pumpA: '#EFE6D5', pumpB: '#839D78', pumpC: '#DF742B',
            soil: '#543A28', grass: '#4D9644', vine: '#386839',
            wood: '#7B5434', stone: '#767E8A', blossom: '#F2CC59', glow: '#FFBE42'
        },
        golden_fair: {
            pumpA: '#F2A629', pumpB: '#DF6822', pumpC: '#E8C048',
            soil: '#4F3524', grass: '#5CAD48', vine: '#458A3A',
            wood: '#9C6B3F', stone: '#848A94', blossom: '#FFE066', glow: '#FFB338'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        plinthH: 0.14,
        bedW: 1.78,
        bedH: 0.06,
        bedD: 1.74,
        bedTopY: 0.19,
        furrowW: 1.62,
        furrowH: 0.068,
        furrowD: cropRows === 3 ? 0.34 : 0.48,
        pScale: pumpkinScale,
        fenceLimit: 0.84,
        fenceH: 0.56,
        signX: -0.74,
        signZ: 0.58
    });

    const matGrass = makeMat('mat_patch_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matSoil = makeMat('mat_patch_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_patch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matWood = makeMat('mat_patch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matVine = makeMat('mat_patch_vine', 'organic_skin', { color: pal.vine, roughness: 0.64, metalness: 0.02 });
    const matPumpA = makeMat('mat_pumpkin_a', 'organic_skin', { color: pal.pumpA, roughness: 0.42, metalness: 0.04 });
    const matPumpB = makeMat('mat_pumpkin_b', 'primary_surface', { color: pal.pumpB, roughness: 0.46, metalness: 0.04 });
    const matPumpC = makeMat('mat_pumpkin_c', 'secondary_trim', { color: pal.pumpC, roughness: 0.44, metalness: 0.04 });
    const matBlossom = makeMat('mat_patch_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.58, metalness: 0.02 });
    const matIron = makeMat('mat_patch_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_patch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patch_grass) matByName.mat_patch_grass.color.set(p.grass);
        if (matByName.mat_patch_soil) matByName.mat_patch_soil.color.set(p.soil);
        if (matByName.mat_patch_stone) matByName.mat_patch_stone.color.set(p.stone);
        if (matByName.mat_patch_wood) matByName.mat_patch_wood.color.set(p.wood);
        if (matByName.mat_patch_vine) matByName.mat_patch_vine.color.set(p.vine);
        if (matByName.mat_pumpkin_a) matByName.mat_pumpkin_a.color.set(p.pumpA);
        if (matByName.mat_pumpkin_b) matByName.mat_pumpkin_b.color.set(p.pumpB);
        if (matByName.mat_pumpkin_c) matByName.mat_pumpkin_c.color.set(p.pumpC);
        if (matByName.mat_patch_blossom) matByName.mat_patch_blossom.color.set(p.blossom);
        if (matByName.mat_patch_glow) {
            matByName.mat_patch_glow.color.set(g);
            setDayEmissive(matByName.mat_patch_glow, g, 0.18);
            setNightEmissive(matByName.mat_patch_glow, g, 1.55);
        }
    });

    // 1. Grid-locked 2x2m Turf Plinth & Tilled Soil Furrows
    const plinth = markNamedPart(makeMesh('patch_turf_plinth', makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.04, 2, 2.45), matGrass));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const soilBed = markNamedPart(makeMesh('patch_soil_bed', makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.028, 2, 2.45), matSoil));
    soilBed.position.set(0, L.bedTopY - L.bedH * 0.5, 0);
    animGroup.add(soilBed);

    const rowZs = cropRows === 3 ? [-0.52, 0.0, 0.52] : [-0.34, 0.34];
    const furrowGeo = makeRoundedBox(L.furrowW, L.furrowH, L.furrowD, 0.03, 2, 2.35, 0.92);
    for (let i = 0; i < rowZs.length; i++) {
        const fMesh = makeMesh(`soil_furrow_${i + 1}`, furrowGeo, matSoil);
        fMesh.position.set(0, L.bedTopY + L.furrowH * 0.5 - 0.016, rowZs[i]);
        animGroup.add(fMesh);
    }
    furrowGeo.dispose();

    // 2. Shared Ribbed Pumpkin Geometries & Builder Closure
    const pumpkinCoreGeo = makeLatheProfile([
        [0, -0.44], [0.24, -0.44], [0.46, -0.34], [0.56, -0.14],
        [0.58, 0.02], [0.52, 0.24], [0.36, 0.40], [0.16, 0.44],
        [0.08, 0.36], [0, 0.34]
    ], lodSeg(12, 8));
    const pumpkinRibGeo = makeLatheProfile([
        [0, -0.42], [0.15, -0.38], [0.24, -0.18], [0.26, 0.02],
        [0.23, 0.22], [0.14, 0.38], [0, 0.42]
    ], lodSeg(8, 6));
    const calyxGeo = makeLatheProfile([
        [0, 0], [0.14, 0.01], [0.10, 0.05], [0, 0.06]
    ], lodSeg(6, 5));

    const buildPumpkin = (name, x, z, rBase, hScale, matBody, opts = {}) => {
        const grp = makeGroup(name);
        const yGround = opts.baseY !== undefined ? opts.baseY : (L.bedTopY + L.furrowH - 0.038);
        const rRad = rBase * L.pScale;
        const hHalf = rRad * 0.78 * hScale;
        grp.position.set(x, yGround + hHalf * 0.88, z);
        grp.rotation.set((rand() - 0.5) * 0.08, opts.yaw !== undefined ? opts.yaw : rand() * Math.PI * 2, (rand() - 0.5) * 0.08);

        const core = makeMesh(`${name}_core`, pumpkinCoreGeo, matBody);
        core.scale.set(rRad / 0.58, hHalf / 0.44, rRad / 0.58);
        grp.add(core);

        const ribCount = opts.ribCount || 6;
        const ribOffsetAngle = opts.carvedFace ? Math.PI / ribCount : 0;
        for (let k = 0; k < ribCount; k++) {
            const ang = ribOffsetAngle + (k / ribCount) * Math.PI * 2;
            const rib = makeMesh(`${name}_rib_${k + 1}`, pumpkinRibGeo, matBody);
            const rOff = rRad * 0.62;
            rib.position.set(Math.sin(ang) * rOff, 0, Math.cos(ang) * rOff);
            rib.rotation.y = ang;
            rib.scale.set(rRad * 1.48, hHalf / 0.42, rRad * 1.38);
            grp.add(rib);
        }

        const calyx = makeMesh(`${name}_calyx`, calyxGeo, matVine);
        calyx.position.set(0, hHalf * 0.82, 0);
        calyx.scale.set(rRad * 2.1, rRad * 1.8, rRad * 2.1);
        grp.add(calyx);

        const leanX = (rand() - 0.5) * rRad * 0.35;
        const leanZ = (rand() - 0.5) * rRad * 0.35;
        const stemGeo = makeTaperedTube([
            [0, hHalf * 0.76, 0],
            [leanX * 0.4, hHalf * 1.06, leanZ * 0.4],
            [leanX * 1.1, hHalf * 1.32, leanZ * 1.1],
            [leanX * 1.55, hHalf * 1.38, leanZ * 1.45]
        ], [rRad * 0.22, rRad * 0.16, rRad * 0.11, rRad * 0.08], lodSeg(6, 5), lodSeg(6, 5));
        const stem = makeMesh(`${name}_stem`, stemGeo, matVine);
        grp.add(stem);

        if (opts.carvedFace) {
            const eyeGeo = makeBeveledExtrude([[-0.036, -0.024], [0.036, -0.024], [0, 0.036]], 0.032, 0.005, { axis: 'z', cornerRadius: 0.005 });
            for (const sx of [-1, 1]) {
                const eye = makeMesh(`${name}_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
                eye.position.set(sx * rRad * 0.32, hHalf * 0.16, rRad * 0.88);
                eye.rotation.y = sx * 0.24;
                grp.add(eye);
            }
            eyeGeo.dispose();

            const smileGeo = makeBeveledExtrude([
                [-0.088, 0.016], [-0.044, -0.028], [0, -0.008], [0.044, -0.028],
                [0.088, 0.016], [0.056, -0.004], [0, 0.012], [-0.056, -0.004]
            ], 0.034, 0.004, { axis: 'z', cornerRadius: 0.004 });
            const smile = makeMesh(`${name}_smile`, smileGeo, matGlow, false);
            smile.position.set(0, -hHalf * 0.18, rRad * 0.90);
            grp.add(smile);
            smileGeo.dispose();
        }

        animGroup.add(grp);
        return grp;
    };

    const pumpkinSpecs = cropRows === 3 ? [
        { id: 'hero_pumpkin', x: 0.26, z: 0.42, r: 0.24, h: 0.96, mat: matPumpA, yaw: 0.18, carvedFace: true, ribCount: 6 },
        { id: 'pumpkin_mid_l', x: -0.34, z: 0.02, r: 0.20, h: 1.04, mat: matPumpB },
        { id: 'pumpkin_mid_r', x: 0.42, z: -0.06, r: 0.18, h: 0.92, mat: matPumpC },
        { id: 'pumpkin_back_c', x: -0.04, z: -0.48, r: 0.22, h: 0.95, mat: matPumpA },
        { id: 'pumpkin_back_l', x: -0.52, z: -0.50, r: 0.15, h: 1.08, mat: matPumpC },
        { id: 'pumpkin_front_l', x: -0.26, z: 0.54, r: 0.15, h: 0.90, mat: matPumpB },
        { id: 'pumpkin_mid_c', x: 0.04, z: 0.08, r: 0.14, h: 1.02, mat: matPumpA }
    ] : [
        { id: 'hero_pumpkin', x: 0.24, z: 0.34, r: 0.25, h: 0.96, mat: matPumpA, yaw: 0.16, carvedFace: true, ribCount: 6 },
        { id: 'pumpkin_front_l', x: -0.34, z: 0.36, r: 0.19, h: 1.04, mat: matPumpB },
        { id: 'pumpkin_back_l', x: -0.40, z: -0.34, r: 0.21, h: 0.94, mat: matPumpC },
        { id: 'pumpkin_back_c', x: 0.08, z: -0.36, r: 0.18, h: 1.06, mat: matPumpA },
        { id: 'pumpkin_back_r', x: 0.50, z: -0.30, r: 0.15, h: 0.92, mat: matPumpB }
    ];

    let heroPumpkinGroup = null;
    for (const ps of pumpkinSpecs) {
        const pGrp = buildPumpkin(ps.id, ps.x, ps.z, ps.r, ps.h, ps.mat, {
            yaw: ps.yaw, carvedFace: Boolean(ps.carvedFace), ribCount: ps.ribCount || 6
        });
        if (ps.id === 'hero_pumpkin') heroPumpkinGroup = markNamedPart(pGrp);
    }

    // 3. Curling Pumpkin Vines, Tendrils, Vinyl Leaves & Blossoms
    const vineY = L.bedTopY + L.furrowH * 0.58;
    const vinePaths = [
        [[-0.64, vineY, -0.50], [-0.30, vineY + 0.02, -0.34], [0.02, vineY, -0.44], [0.36, vineY + 0.02, -0.18], [0.54, vineY, 0.10]],
        [[-0.58, vineY, 0.10], [-0.24, vineY + 0.02, 0.02], [0.06, vineY + 0.01, 0.20], [0.28, vineY + 0.02, 0.42], [0.60, vineY, 0.46]],
        [[-0.48, vineY, 0.54], [-0.14, vineY + 0.02, 0.44], [0.12, vineY + 0.01, 0.58], [0.42, vineY, 0.60]]
    ];
    for (let vi = 0; vi < vinePaths.length; vi++) {
        const vGeo = makeTaperedTube(vinePaths[vi], [0.022, 0.018, 0.015, 0.011], lodSeg(14, 10), lodSeg(6, 5));
        animGroup.add(makeMesh(`pumpkin_vine_${vi + 1}`, vGeo, matVine));
    }

    const tendrilGeo = makeTaperedTube([
        [0, 0, 0], [0.04, 0.05, 0.02], [0.02, 0.10, 0.06], [-0.03, 0.13, 0.04], [-0.01, 0.15, -0.01]
    ], [0.012, 0.010, 0.008, 0.006, 0.004], lodSeg(10, 7), lodSeg(5, 4));
    for (const [ti, tx, tz, ry] of [[1, 0.06, 0.24, 0.4], [2, -0.22, -0.28, 2.2], [3, 0.46, 0.18, -1.1]]) {
        const tendril = makeMesh(`vine_tendril_${ti}`, tendrilGeo, matVine);
        tendril.position.set(tx, vineY - 0.01, tz);
        tendril.rotation.y = ry;
        animGroup.add(tendril);
    }
    tendrilGeo.dispose();

    const leafGeo = makeSmoothBlob(0.11 * L.pScale, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.15, seed: 17 });
    const leafSpots = [
        [-0.54, -0.34], [-0.16, -0.28], [0.22, -0.36], [0.50, -0.16],
        [-0.46, 0.18], [-0.10, 0.22], [0.16, 0.18], [0.48, 0.24],
        [-0.42, 0.52], [-0.04, 0.56], [0.46, 0.54]
    ];
    for (let li = 0; li < leafSpots.length; li++) {
        const [lx, lz] = leafSpots[li];
        const leaf = makeMesh(`pumpkin_leaf_${li + 1}`, leafGeo, matVine);
        leaf.position.set(lx, vineY + 0.014, lz);
        leaf.rotation.set((rand() - 0.5) * 0.32, rand() * Math.PI * 2, (rand() - 0.5) * 0.28);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, 0], [0.014, 0.01], [0.042, 0.042], [0.052, 0.058], [0.032, 0.054], [0, 0.022]
    ], lodSeg(6, 5));
    for (const [bi, bx, bz] of [[1, -0.14, 0.28], [2, 0.34, -0.22], [3, -0.40, -0.14]]) {
        const fl = makeMesh(`pumpkin_blossom_${bi}`, blossomGeo, matBlossom);
        fl.position.set(bx, vineY + 0.004, bz);
        fl.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
        animGroup.add(fl);
    }
    blossomGeo.dispose();

    // 4. Front-Right Stepping Stones (Clamped inside ±0.88m)
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, 0.18, 0.022, 2, 2.3));
    for (const [si, sx, sz, ry] of [[1, 0.62, 0.78, 0.18], [2, 0.42, 0.76, -0.12], [3, 0.74, 0.56, 0.42]]) {
        const stone = makeMesh(`stepping_stone_${si}`, paverGeo, matStone);
        stone.position.set(sx, L.plinthH + 0.018, sz);
        stone.rotation.y = ry;
        animGroup.add(stone);
    }
    paverGeo.dispose();

    // 5. Optional Structure: L-Shaped Rustic Fence, Hanging Lantern, Farm Sign & Harvest Crate
    let fenceGroup = null;
    if (hasFenceAndSign) {
        fenceGroup = markNamedPart(makeGroup('patch_fence_assembly'));
        animGroup.add(fenceGroup);

        const postY = L.plinthH + L.fenceH * 0.5 - 0.03;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.fenceH, 0.11, 0.024, 2, 2.5, 0.90));
        const capGeo = makeRoundedBox(0.126, 0.032, 0.126, 0.012, 1, 2.5);
        const fencePosts = [
            [-L.fenceLimit, -L.fenceLimit],
            [-0.24, -L.fenceLimit],
            [0.36, -L.fenceLimit],
            [-L.fenceLimit, -0.24],
            [-L.fenceLimit, 0.32]
        ];
        for (let pi = 0; pi < fencePosts.length; pi++) {
            const [px, pz] = fencePosts[pi];
            const post = makeMesh(`fence_post_${pi + 1}`, postGeo, matWood);
            post.position.set(px, postY, pz);
            post.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
            const cap = makeMesh(`fence_cap_${pi + 1}`, capGeo, matIron);
            cap.position.set(px, L.plinthH + L.fenceH - 0.026, pz);
            fenceGroup.add(post, cap);
        }
        postGeo.dispose();
        capGeo.dispose();

        const railPairs = [
            [fencePosts[0], fencePosts[1]],
            [fencePosts[1], fencePosts[2]],
            [fencePosts[0], fencePosts[3]],
            [fencePosts[3], fencePosts[4]]
        ];
        for (let ri = 0; ri < railPairs.length; ri++) {
            const [pA, pB] = railPairs[ri];
            for (const [ti, ry] of [[1, L.plinthH + 0.18], [2, L.plinthH + 0.39]]) {
                makeStrutBetween(`fence_rail_${ri + 1}_${ti}`, [pA[0], ry, pA[1]], [pB[0], ry, pB[1]], [0.028, 0.026], matWood, { parent: fenceGroup, embed: 0.03, radialSeg: 6 });
            }
        }

        // Corner Lantern Post Extension & Hanging Brass Lantern (stays strictly inside ±0.84m)
        const lpX = -L.fenceLimit, lpZ = -L.fenceLimit;
        const lanternPostTopY = L.plinthH + L.fenceH + 0.38;
        const tallPost = makeMesh('lantern_post_ext', bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.44, 0.095, 0.02, 2, 2.5, 0.92)), matWood);
        tallPost.position.set(lpX, L.plinthH + L.fenceH + 0.18, lpZ);
        fenceGroup.add(tallPost);

        const hookTipX = lpX + 0.24, hookTipZ = lpZ + 0.24;
        makeStrutBetween('lantern_arm', [lpX, lanternPostTopY - 0.04, lpZ], [hookTipX, lanternPostTopY - 0.04, hookTipZ], 0.018, matIron, { parent: fenceGroup, embed: 0.025, radialSeg: 6 });
        makeStrutBetween('lantern_brace', [lpX, lanternPostTopY - 0.22, lpZ], [lpX + 0.14, lanternPostTopY - 0.04, lpZ + 0.14], 0.014, matIron, { parent: fenceGroup, embed: 0.02, radialSeg: 6 });

        const lantTopY = lanternPostTopY - 0.14;
        makeStrutBetween('lantern_chain', [hookTipX, lanternPostTopY - 0.04, hookTipZ], [hookTipX, lantTopY + 0.02, hookTipZ], 0.008, matIron, { parent: fenceGroup, embed: 0.015, radialSeg: 5 });

        const lantCapGeo = makeLatheProfile([[0, 0], [0.072, 0.005], [0.056, 0.038], [0.024, 0.062], [0, 0.068]], lodSeg(8, 6));
        const lantCap = makeMesh('lantern_cap', lantCapGeo, matIron);
        lantCap.position.set(hookTipX, lantTopY - 0.04, hookTipZ);
        const lantCoreGeo = makeLatheProfile([[0, 0], [0.044, 0.006], [0.050, 0.058], [0.044, 0.11], [0, 0.116]], lodSeg(8, 6));
        const lantCore = makeMesh('lantern_glass_core', lantCoreGeo, matGlow, false);
        lantCore.position.set(hookTipX, lantTopY - 0.15, hookTipZ);
        const lantBaseGeo = makeLatheProfile([[0, 0], [0.062, 0.006], [0.054, 0.026], [0, 0.028]], lodSeg(8, 6));
        const lantBase = makeMesh('lantern_base', lantBaseGeo, matIron);
        lantBase.position.set(hookTipX, lantTopY - 0.17, hookTipZ);
        fenceGroup.add(lantCap, lantCore, lantBase);
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gx = hookTipX + Math.cos(ang) * 0.054, gz = hookTipZ + Math.sin(ang) * 0.054;
            makeStrutBetween(`lantern_bar_${ci + 1}`, [gx, lantTopY - 0.15, gz], [gx, lantTopY - 0.035, gz], 0.006, matIron, { parent: fenceGroup, embed: 0.01, radialSeg: 4 });
        }
        lantCapGeo.dispose(); lantCoreGeo.dispose(); lantBaseGeo.dispose();

        // Hand-Painted Wooden Farm Signboard (Front-Left)
        const signGrp = markNamedPart(makeGroup('patch_farm_sign'));
        signGrp.position.set(L.signX, L.plinthH, L.signZ);
        signGrp.rotation.y = 0.28;
        fenceGroup.add(signGrp);

        const signPost = makeMesh('sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.62, 0.085, 0.018, 2, 2.5, 0.92)), matWood);
        signPost.position.set(0, 0.28, 0);
        const signBoard = makeMesh('sign_board_plank', bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.22, 0.055, 0.014, 2, 2.5)), matWood);
        signBoard.position.set(0.04, 0.48, 0.045);
        signBoard.rotation.z = -0.04;
        signGrp.add(signPost, signBoard);

        const signDecalMat = makeCanvasDecal('mat_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D2AE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#E86F24';
            ctx2d.beginPath();
            ctx2d.ellipse(76, h * 0.54, 34, 28, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#3B7A36';
            ctx2d.fillRect(70, h * 0.24, 12, 22);
            ctx2d.fillStyle = '#4A2B16';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PUMPKINS', w * 0.60, h * 0.54, w * 0.66);
        }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02 });
        mountSurfaceDecal('sign_board_face', signBoard, signDecalMat, [0.42, 0.18], { face: '+z', surfaceOffset: 0.005, parent: signGrp });

        // Back-Right Harvest Crate with Mini Gourds
        const crateGrp = markNamedPart(makeGroup('patch_harvest_crate'));
        crateGrp.position.set(0.64, L.plinthH, -0.62);
        crateGrp.rotation.y = -0.24;
        fenceGroup.add(crateGrp);

        const crateBox = makeMesh('harvest_crate_box', makeRecessedPanel(0.38, 0.22, 0.30, 0.036, 0.14, 0.012, { upAxis: '+y' }), matWood);
        crateBox.position.set(0, 0.095, 0);
        const strawBed = makeMesh('crate_straw_bed', makeSmoothBlob(0.14, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.34, scaleZ: 0.78, seed: 29 }), matBlossom);
        strawBed.position.set(0, 0.14, 0);
        crateGrp.add(crateBox, strawBed);

        const miniGourdGeo = makeLatheProfile([
            [0, -0.05], [0.05, -0.045], [0.072, 0], [0.056, 0.048], [0.018, 0.056], [0, 0.048]
        ], lodSeg(8, 6));
        for (const [gi, gx, gz, gMat] of [[1, -0.068, 0.01, matPumpC], [2, 0.064, -0.02, matPumpA]]) {
            const gMesh = makeMesh(`crate_mini_gourd_${gi}`, miniGourdGeo, gMat);
            gMesh.position.set(gx, 0.21, gz);
            gMesh.rotation.set(0.12 * gi, gi * 1.3, -0.1);
            crateGrp.add(gMesh);
        }
        miniGourdGeo.dispose();
    }

    pumpkinCoreGeo.dispose();
    pumpkinRibGeo.dispose();
    calyxGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.54, L.plinthH, 0.94], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.bedTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_patch_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (heroPumpkinGroup) addAutoCollider(heroPumpkinGroup, { name: 'col_hero_pumpkin', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    if (fenceGroup) addAutoCollider(fenceGroup, { name: 'col_patch_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}