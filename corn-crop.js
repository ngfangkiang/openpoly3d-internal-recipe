// Asset: corn_crop | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi corn crop plot with furrowed loam, segmented stalks, peeled golden cobs, and optional timber border, sign, basket, and farm lantern.

export const meta = {
    id: 'corn_crop',
    name: 'Corn Crop Plot',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_plot', 'harvestable_crop', 'grid_snap_2m', 'night_lantern'],
    sceneTags: ['farm', 'crop', 'corn', 'agriculture', 'nature', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'golden_harvest', options: ['spring_sprout', 'golden_harvest', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.05, max: 2.05, step: 0.25 },
        cropRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFarmBorderAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Harvest Plot',
            values: { season: 'golden_harvest', accentColor: '', stalkHeight: 1.55, cropRows: 3, hasFarmBorderAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Spring Sprouts',
            values: { season: 'spring_sprout', accentColor: '', stalkHeight: 1.05, cropRows: 2, hasFarmBorderAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Bumper Harvest',
            values: { season: 'golden_harvest', accentColor: '', stalkHeight: 2.05, cropRows: 4, hasFarmBorderAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Autumn Field',
            values: { season: 'autumn_amber', accentColor: '#FF9E2C', stalkHeight: 1.80, cropRows: 3, hasFarmBorderAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Dense Furrows',
            values: { season: 'autumn_amber', accentColor: '#FFBE42', stalkHeight: 1.80, cropRows: 4, hasFarmBorderAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_scarecrow', 'farm_windmill_tower', 'harvest_hay_wagon', 'pumpkin_patch_plot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_sprout', 'golden_harvest', 'autumn_amber'], 'golden_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.05, 2.05, 1.55);
    const cropRows = clampInt(options.cropRows, 2, 4, 3);
    const hasFarmBorderAndLantern = options.hasFarmBorderAndLantern !== undefined ? Boolean(options.hasFarmBorderAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, stalkHeight, cropRows, hasFarmBorderAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_sprout: {
            soil: '#5E4229', ridge: '#6B4C30', stalk: '#5CB045', leaf: '#74C955',
            cob: '#F4DA5E', husk: '#6EC252', tassel: '#D8C872', glow: '#FFE066'
        },
        golden_harvest: {
            soil: '#573B23', ridge: '#644429', stalk: '#4C963C', leaf: '#62B34B',
            cob: '#F4BD2A', husk: '#6BA848', tassel: '#DFB65C', glow: '#FF9E2C'
        },
        autumn_amber: {
            soil: '#4F3520', ridge: '#5C3E25', stalk: '#7E8D38', leaf: '#A69D42',
            cob: '#E89B24', husk: '#B89B4C', tassel: '#C99748', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[season] || PALETTES.golden_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        plotW: 2.0,
        plotD: 2.0,
        baseH: 0.16,
        ridgeH: 0.11,
        ridgeLen: 1.56,
        ridgeW: cropRows >= 4 ? 0.26 : (cropRows === 3 ? 0.30 : 0.36),
        stalkHeight,
        cropRows,
        stalksPerRow: 3,
        rStalk: 0.036,
        rCob: 0.044,
        cobLen: 0.24,
        borderPos: 0.88,
        borderThick: 0.072,
        borderH: 0.11,
        pegW: 0.11,
        pegH: 0.24,
        hasFarmBorderAndLantern: hasFarmBorderAndLantern ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matSoil = makeMat('mat_corn_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matRidge = makeMat('mat_corn_ridge', 'stone_mineral', {
        color: pal.ridge, roughness: 0.88, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matStalk = makeMat('mat_corn_stalk', 'primary_surface', {
        color: pal.stalk, roughness: 0.60, metalness: 0.02
    });
    const matLeaf = makeMat('mat_corn_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02
    });
    const matCob = makeMat('mat_corn_cob', 'organic_skin', {
        color: pal.cob, roughness: 0.32, metalness: 0.04
    });
    const matHusk = makeMat('mat_corn_husk', 'primary_surface', {
        color: pal.husk, roughness: 0.56, metalness: 0.02
    });
    const matTassel = makeMat('mat_corn_tassel', 'secondary_trim', {
        color: pal.tassel, roughness: 0.78, metalness: 0.02
    });
    const matTimber = makeMat('mat_corn_timber', 'wood_natural', {
        color: '#8C5D34', roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBasket = makeMat('mat_corn_basket', 'wood_natural', {
        color: '#BC8C4E', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matStone = makeMat('mat_corn_pebble', 'stone_mineral', {
        color: '#7A828E', roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_corn_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_corn_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.golden_harvest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corn_soil) matByName.mat_corn_soil.color.set(p.soil);
        if (matByName.mat_corn_ridge) matByName.mat_corn_ridge.color.set(p.ridge);
        if (matByName.mat_corn_stalk) matByName.mat_corn_stalk.color.set(p.stalk);
        if (matByName.mat_corn_leaf) matByName.mat_corn_leaf.color.set(p.leaf);
        if (matByName.mat_corn_cob) matByName.mat_corn_cob.color.set(p.cob);
        if (matByName.mat_corn_husk) matByName.mat_corn_husk.color.set(p.husk);
        if (matByName.mat_corn_tassel) matByName.mat_corn_tassel.color.set(p.tassel);
        if (matByName.mat_corn_lantern_glow) {
            matByName.mat_corn_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_corn_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_corn_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000 x 2.000 m grounded soil plot base (bottom at y = 0)
    const soilBase = markNamedPart(makeMesh(
        'corn_soil_base',
        makeRoundedBox(L.plotW, L.baseH, L.plotD, 0.036, 2, L.smoothness),
        matSoil
    ));
    soilBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(soilBase);

    // 2. Furrowed soil ridges & reusable organic templates
    const ridgeGeo = makeRoundedBox(L.ridgeLen, L.ridgeH, L.ridgeW, 0.045, 2, 2.25, 0.80);
    const stalkGeo = makeLatheProfile([
        [0, 0],
        [L.rStalk * 1.45, 0.02],
        [L.rStalk * 1.15, 0.16],
        [L.rStalk * 1.24, 0.22],
        [L.rStalk * 0.96, 0.42],
        [L.rStalk * 1.06, 0.48],
        [L.rStalk * 0.82, 0.72],
        [L.rStalk * 0.90, 0.78],
        [L.rStalk * 0.62, 0.96],
        [L.rStalk * 0.35, 1.0],
        [0, 1.0]
    ], 8);

    const leafGeo = makeTaperedTube(
        [
            [0, 0, -0.015],
            [0, 0.055, 0.06],
            [0, 0.082, 0.14],
            [0, 0.045, 0.22],
            [0, -0.045, 0.28]
        ],
        [0.022, 0.046, 0.040, 0.022, 0.004],
        6, 4,
        { profile: 'ribbon', aspect: 0.18, normalHint: [0, 1, 0], capEnds: true }
    );

    const cobGeo = makeLatheProfile([
        [0, 0],
        [L.rCob * 0.65, 0.015],
        [L.rCob * 0.98, L.cobLen * 0.18],
        [L.rCob * 1.04, L.cobLen * 0.42],
        [L.rCob * 0.94, L.cobLen * 0.68],
        [L.rCob * 0.72, L.cobLen * 0.88],
        [L.rCob * 0.36, L.cobLen * 0.98],
        [0, L.cobLen]
    ], 8);

    const huskGeo = makeTaperedTube(
        [
            [0, 0, 0],
            [0, 0.055, 0.026],
            [0, 0.125, 0.052],
            [0, 0.175, 0.088]
        ],
        [0.024, 0.032, 0.024, 0.005],
        5, 4,
        { profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1], capEnds: true }
    );

    const tasselGeo = makeLatheProfile([
        [0, 0],
        [0.020, 0.02],
        [0.042, 0.08],
        [0.032, 0.16],
        [0.014, 0.23],
        [0, 0.26]
    ], 6);

    const clodGeo = makeSmoothBlob(0.058, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05 });

    const rowSpanZ = L.cropRows === 2 ? 0.86 : (L.cropRows === 3 ? 1.12 : 1.22);
    const stalkSpanX = 1.18;

    for (let r = 0; r < L.cropRows; r++) {
        const rz = L.cropRows === 1 ? 0 : (-rowSpanZ * 0.5 + (r / (L.cropRows - 1)) * rowSpanZ);
        const ridge = makeMesh(`corn_furrow_ridge_${r + 1}`, ridgeGeo, matRidge);
        ridge.position.set(0, L.baseH + L.ridgeH * 0.35, rz);
        animGroup.add(ridge);

        for (let s = 0; s < L.stalksPerRow; s++) {
            const baseX = -stalkSpanX * 0.5 + (s / (L.stalksPerRow - 1)) * stalkSpanX;
            const jitterX = (rand() - 0.5) * 0.09;
            const jitterZ = (rand() - 0.5) * 0.05;
            const sx = clamp(baseX + jitterX, -0.66, 0.66, baseX);
            const sz = clamp(rz + jitterZ, -0.66, 0.66, rz);
            const hVar = L.stalkHeight * (0.88 + rand() * 0.22);
            const rootY = L.baseH + L.ridgeH * 0.68;

            const stalkGroup = makeGroup(`corn_stalk_grp_${r + 1}_${s + 1}`);
            stalkGroup.position.set(sx, rootY, sz);
            stalkGroup.rotation.set((rand() - 0.5) * 0.09, rand() * Math.PI * 2, (rand() - 0.5) * 0.09);
            animGroup.add(stalkGroup);

            const stalkMesh = makeMesh(`corn_stalk_${r + 1}_${s + 1}`, stalkGeo, matStalk);
            stalkMesh.scale.set(1, hVar, 1);
            stalkGroup.add(stalkMesh);

            // 3 broad arching vinyl leaves per stalk
            for (let li = 0; li < 3; li++) {
                const leaf = makeMesh(`corn_leaf_${r + 1}_${s + 1}_${li + 1}`, leafGeo, matLeaf);
                const ly = hVar * (0.28 + li * 0.24);
                const lYaw = li * 2.12 + (rand() - 0.5) * 0.35;
                const lScale = 0.85 + (li === 1 ? 0.16 : 0) + rand() * 0.14;
                leaf.position.set(0, ly, 0);
                leaf.rotation.set(-0.08 + li * 0.04, lYaw, 0);
                leaf.scale.set(lScale, lScale, lScale);
                stalkGroup.add(leaf);
            }

            // Plump golden corn cob(s) with peeled green husks
            const cobCount = (season !== 'spring_sprout' && (r + s) % 2 === 0) ? 2 : 1;
            for (let ci = 0; ci < cobCount; ci++) {
                const cobPivotY = hVar * (ci === 0 ? 0.44 : 0.62);
                const cobYaw = ci * Math.PI + 0.55 + (rand() - 0.5) * 0.45;
                const cobGrp = makeGroup(`corn_ear_grp_${r + 1}_${s + 1}_${ci + 1}`);
                cobGrp.position.set(Math.sin(cobYaw) * (L.rStalk * 0.72), cobPivotY, Math.cos(cobYaw) * (L.rStalk * 0.72));
                cobGrp.rotation.set(0.42 + rand() * 0.12, cobYaw, 0);
                stalkGroup.add(cobGrp);

                const cobScale = season === 'spring_sprout' ? 0.72 : (0.94 + rand() * 0.16);
                const cobMesh = makeMesh(`corn_cob_${r + 1}_${s + 1}_${ci + 1}`, cobGeo, matCob);
                cobMesh.scale.set(cobScale, cobScale, cobScale);
                cobGrp.add(cobMesh);

                for (let hi = 0; hi < 2; hi++) {
                    const husk = makeMesh(`corn_husk_${r + 1}_${s + 1}_${ci + 1}_${hi + 1}`, huskGeo, matHusk);
                    husk.rotation.y = hi * Math.PI + 0.4;
                    husk.scale.set(cobScale, cobScale, cobScale);
                    cobGrp.add(husk);
                }
            }

            // Crown tassel plume
            const tassel = makeMesh(`corn_tassel_${r + 1}_${s + 1}`, tasselGeo, matTassel);
            tassel.position.set(0, hVar - 0.02, 0);
            tassel.scale.set(0.95 + rand() * 0.25, 0.9 + rand() * 0.28, 0.95 + rand() * 0.25);
            stalkGroup.add(tassel);
        }
    }

    // Scattered soil clods and smooth field pebbles (clamped strictly inside ±0.86m)
    const clodSpots = [
        [-0.74, -0.58, 0.95], [-0.42, 0.72, 0.85], [0.58, -0.68, 1.05],
        [0.72, 0.14, 0.82], [-0.68, 0.22, 0.92], [0.16, 0.74, 0.88]
    ];
    for (const [ci, [cx, cz, cs]] of clodSpots.entries()) {
        const isPebble = ci % 2 === 1;
        const clod = makeMesh(`corn_ground_clod_${ci + 1}`, clodGeo, isPebble ? matStone : matRidge);
        clod.position.set(cx, L.baseH + 0.015, cz);
        clod.rotation.y = rand() * Math.PI * 2;
        clod.scale.set(cs, cs, cs);
        animGroup.add(clod);
    }

    // 3. Optional Farm Border, Painted Signpost, Harvest Basket & Hanging Lantern (Hero Asymmetry)
    if (hasFarmBorderAndLantern) {
        const railSpan = L.borderPos * 2 - L.pegW + 0.02;
        const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, L.borderH, L.borderThick, 0.018, 1, 2.5));
        const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick, L.borderH, railSpan, 0.018, 1, 2.5));
        const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegW, L.pegH, L.pegW, 0.022, 1, 2.5));
        const railY = L.baseH + L.borderH * 0.36;
        const pegY = L.baseH + L.pegH * 0.38;

        for (const sz of [-1, 1]) {
            const rail = makeMesh(`corn_border_rail_z_${sz > 0 ? 'f' : 'b'}`, railGeoX, matTimber);
            rail.position.set(0, railY, sz * L.borderPos);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`corn_border_rail_x_${sx > 0 ? 'l' : 'r'}`, railGeoZ, matTimber);
            rail.position.set(sx * L.borderPos, railY, 0);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const peg = makeMesh(`corn_border_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matTimber);
                peg.position.set(sx * L.borderPos, pegY, sz * L.borderPos);
                animGroup.add(peg);
            }
        }
        railGeoX.dispose(); railGeoZ.dispose(); pegGeo.dispose();

        // Front-Right (-X, +Z) Wooden Crop Signstake with 512px Painted Corn Plaque
        const signGroup = makeGroup('corn_sign_group');
        signGroup.position.set(-0.74, L.baseH - 0.02, 0.74);
        signGroup.rotation.y = 0.24;
        animGroup.add(signGroup);

        const signPost = markNamedPart(makeMesh('corn_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.62, 0.068, 0.014, 1, 2.5)), matTimber));
        signPost.position.set(0, 0.31, 0);
        signGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('corn_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.23, 0.048, 0.012, 1, 2.5)), matTimber));
        signBoard.position.set(0, 0.50, 0.036);
        signBoard.rotation.z = -0.04;
        signGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_corn_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EBD2';
            ctx2d.fillRect(16, 16, w - 32, h - 32);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(26, 26, w - 52, h - 52);
            // Stylized golden corn icon on left
            ctx2d.fillStyle = '#56A846';
            ctx2d.beginPath();
            ctx2d.ellipse(135, 295, 56, 92, -0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F2BD2A';
            ctx2d.beginPath();
            ctx2d.ellipse(145, 245, 44, 108, 0.14, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#C98A16';
            ctx2d.lineWidth = 6;
            for (let ky = 175; ky <= 315; ky += 35) {
                ctx2d.beginPath();
                ctx2d.moveTo(108, ky);
                ctx2d.lineTo(182, ky);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#4B2E16';
            ctx2d.font = 'bold 92px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CORN', 340, 230, 250);
            ctx2d.fillStyle = '#4E963C';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.fillText('FRESH FARM', 340, 325, 250);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04 });
        mountSurfaceDecal('corn_sign_plaque', signBoard, signDecalMat, [0.31, 0.19], { face: '+z', surfaceOffset: 0.005, parent: signGroup });

        // Front-Left (+X, +Z) Woven Harvest Basket with Freshly Picked Corn Ears
        const basketGroup = makeGroup('corn_harvest_basket_grp');
        basketGroup.position.set(0.68, L.baseH - 0.015, 0.68);
        animGroup.add(basketGroup);

        const basketGeo = makeLatheProfile([
            [0, 0],
            [0.14, 0],
            [0.18, 0.09],
            [0.20, 0.21],
            [0.215, 0.23],
            [0.185, 0.23],
            [0.17, 0.18],
            [0.13, 0.06],
            [0, 0.06]
        ], 12);
        const basketMesh = markNamedPart(makeMesh('corn_harvest_basket', basketGeo, matBasket));
        basketGroup.add(basketMesh);
        basketGeo.dispose();

        for (const [bi, bx, bz, rx, rz] of [
            [1, -0.05, 0.02, 0.28, 0.35],
            [2, 0.06, -0.03, -0.22, -0.32],
            [3, 0.01, 0.04, 0.14, -0.10]
        ]) {
            const looseCob = makeMesh(`corn_basket_cob_${bi}`, cobGeo, matCob);
            looseCob.position.set(bx, 0.08, bz);
            looseCob.rotation.set(rx, bi * 1.1, rz);
            looseCob.scale.set(0.88, 0.88, 0.88);
            basketGroup.add(looseCob);
        }

        // Back-Left (+X, -Z) Asymmetric Iron-Bracket Farm Lantern Post
        const lanternPostX = 0.78, lanternPostZ = -0.78;
        const postH = 1.24;
        const lanternPost = markNamedPart(makeMesh('corn_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.082, postH, 0.082, 0.016, 1, 2.5)), matTimber));
        lanternPost.position.set(lanternPostX, L.baseH + postH * 0.5 - 0.02, lanternPostZ);
        animGroup.add(lanternPost);

        const armEndX = lanternPostX - 0.24, armY = L.baseH + postH - 0.10;
        makeStrutBetween('corn_lantern_arm', [lanternPostX, armY, lanternPostZ], [armEndX, armY, lanternPostZ], 0.018, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('corn_lantern_brace', [lanternPostX, armY - 0.20, lanternPostZ], [lanternPostX - 0.15, armY, lanternPostZ], 0.014, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('corn_lantern_chain', [armEndX, armY, lanternPostZ], [armEndX, armY - 0.10, lanternPostZ], 0.010, matIron, { parent: animGroup, embed: 0.015 });

        const lanternY = armY - 0.21;
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.068, 0.045], [0.024, 0.075], [0, 0.08]], 6);
        const lanternCap = makeMesh('corn_lantern_cap', lanternCapGeo, matIron);
        lanternCap.position.set(armEndX, lanternY + 0.07, lanternPostZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternBase = makeMesh('corn_lantern_base', makeRoundedBox(0.14, 0.036, 0.14, 0.01, 1, 2.5), matIron);
        lanternBase.position.set(armEndX, lanternY - 0.08, lanternPostZ);
        animGroup.add(lanternBase);

        const lanternCore = markNamedPart(makeMesh('corn_lantern_glass', makeRoundedBox(0.105, 0.145, 0.105, 0.022, 2, 2.4), matGlow, false));
        lanternCore.position.set(armEndX, lanternY, lanternPostZ);
        animGroup.add(lanternCore);
    } else {
        // Bare-plot asymmetric accent: 2 freshly harvested corn ears resting on the front-left corner
        for (const [ei, ex, ez, ry] of [[1, 0.64, 0.68, 0.45], [2, 0.56, 0.76, -0.35]]) {
            const fallenCob = makeMesh(`corn_ground_cob_${ei}`, cobGeo, matCob);
            fallenCob.position.set(ex, L.baseH + L.rCob * 0.82, ez);
            fallenCob.rotation.set(Math.PI * 0.5, ry, 0.12);
            fallenCob.scale.set(0.92, 0.92, 0.92);
            animGroup.add(fallenCob);
        }
    }

    ridgeGeo.dispose();
    stalkGeo.dispose();
    leafGeo.dispose();
    cobGeo.dispose();
    huskGeo.dispose();
    tasselGeo.dispose();
    clodGeo.dispose();

    // 4. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.baseH + L.ridgeH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_corn_soil_bed',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.plotW * 0.5, L.baseH * 0.5, L.plotD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_corn_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + L.stalkHeight * 0.5, 0],
        halfExtents: [0.84, L.stalkHeight * 0.5, 0.84],
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}