// Asset: strawberry_patch | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl-chibi strawberry farm patch with raised furrows, layered foliage, blossoms, glossy berries, harvest basket & garden lantern.

export const meta = {
    id: 'strawberry_patch',
    name: 'Strawberry Patch',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_plot', 'harvestable_crop', 'night_lantern', 'grid_snap_2m'],
    sceneTags: ['farm', 'strawberry', 'patch', 'crop', 'garden', 'berries', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'summer_ruby', options: ['summer_ruby', 'alpine_blush', 'golden_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cropRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        growthStage: { type: 'select', group: 'structure', default: 'ripe', options: ['sprout', 'bloom', 'ripe'] },
        hasBorderAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ripe Summer Patch',
            values: { colorway: 'summer_ruby', accentColor: '', cropRows: 3, foliageSpread: 1.0, growthStage: 'ripe', hasBorderAndSign: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sprout Plot',
            values: { colorway: 'alpine_blush', accentColor: '', cropRows: 2, foliageSpread: 0.75, growthStage: 'sprout', hasBorderAndSign: false, nightMode: false }
        },
        grand_max: {
            label: 'Bountiful 4-Row Patch',
            values: { colorway: 'summer_ruby', accentColor: '', cropRows: 4, foliageSpread: 1.2, growthStage: 'ripe', hasBorderAndSign: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening Patch',
            values: { colorway: 'golden_harvest', accentColor: '#FF9E2C', cropRows: 3, foliageSpread: 1.05, growthStage: 'ripe', hasBorderAndSign: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Blossoming Open Bed',
            values: { colorway: 'alpine_blush', accentColor: '#FF5C8A', cropRows: 3, foliageSpread: 0.95, growthStage: 'bloom', hasBorderAndSign: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_watering_can', 'farm_scarecrow', 'wooden_produce_cart', 'cozy_farm_barn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['summer_ruby', 'alpine_blush', 'golden_harvest'], 'summer_ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cropRows = clampInt(options.cropRows, 2, 4, 3);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.25, 1.0);
    const growthStage = pick(options.growthStage, ['sprout', 'bloom', 'ripe'], 'ripe');
    const hasBorderAndSign = options.hasBorderAndSign !== undefined ? Boolean(options.hasBorderAndSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cropRows, foliageSpread, growthStage, hasBorderAndSign, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        summer_ruby: {
            grass: '#58A846', soil: '#5B3E2B', straw: '#DFBE72',
            leafDark: '#2E7D3B', leafFresh: '#4FB04A', berry: '#D92B3A',
            blossom: '#FFF8EE', wood: '#9C6B3F', basket: '#C79455',
            terracotta: '#C86442', stone: '#8E969E', glow: '#FF9E2C'
        },
        alpine_blush: {
            grass: '#63B05B', soil: '#543C30', straw: '#E4CCA0',
            leafDark: '#2C724A', leafFresh: '#4DA66A', berry: '#E84A6F',
            blossom: '#FFF2F6', wood: '#8A6345', basket: '#BFA074',
            terracotta: '#BA6D54', stone: '#949CA6', glow: '#FFB85C'
        },
        golden_harvest: {
            grass: '#7CA344', soil: '#5E3D26', straw: '#E2B659',
            leafDark: '#3B7532', leafFresh: '#69A842', berry: '#E03E2D',
            blossom: '#FFF7E0', wood: '#7D512C', basket: '#C48A47',
            terracotta: '#B85A38', stone: '#8C887E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.summer_ruby;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.14,
        soilW: 1.64,
        soilH: 0.06,
        soilD: 1.64,
        soilTopY: 0.19,
        availRowW: 1.32,
        moundH: 0.11,
        moundD: 1.32,
        moundTopY: 0.285,
        cropRows,
        foliageSpread,
        postSpan: 0.85,
        postW: 0.085,
        postH: 0.24,
        railThick: 0.056,
        railH: 0.095,
        rBasket: 0.125,
        basketH: 0.145,
        rPot: 0.088
    });

    const matGrass = makeMat('mat_patch_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.86, metalness: 0.02, aoBottom: 0.62, aoTop: 1.04
    });
    const matSoil = makeMat('mat_patch_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStraw = makeMat('mat_patch_straw', 'cloth_accent', {
        color: pal.straw, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matLeafDark = makeMat('mat_patch_leaf_dark', 'primary_surface', {
        color: pal.leafDark, roughness: 0.56, metalness: 0.02, aoBottom: 0.58, aoTop: 1.05
    });
    const matLeafFresh = makeMat('mat_patch_leaf_fresh', 'primary_surface', {
        color: pal.leafFresh, roughness: 0.48, metalness: 0.02, aoBottom: 0.66, aoTop: 1.06
    });
    const matBerry = makeMat('mat_patch_berry', 'organic_skin', {
        color: pal.berry, roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matBlossom = makeMat('mat_patch_blossom', 'secondary_trim', {
        color: pal.blossom, roughness: 0.44, metalness: 0.02
    });
    const matPollen = makeMat('mat_patch_pollen', 'secondary_trim', {
        color: '#F5C63B', roughness: 0.46, metalness: 0.04
    });
    const matWood = makeMat('mat_patch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBasket = makeMat('mat_patch_basket', 'wood_natural', {
        color: pal.basket, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTerracotta = makeMat('mat_patch_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.80, metalness: 0.02
    });
    const matStone = makeMat('mat_patch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_patch_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_patch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlass = makeMat('mat_patch_lantern_glass', 'glass_clear', {
        color: '#EAF7FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_patch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.summer_ruby;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patch_grass) matByName.mat_patch_grass.color.set(p.grass);
        if (matByName.mat_patch_soil) matByName.mat_patch_soil.color.set(p.soil);
        if (matByName.mat_patch_straw) matByName.mat_patch_straw.color.set(p.straw);
        if (matByName.mat_patch_leaf_dark) matByName.mat_patch_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_patch_leaf_fresh) matByName.mat_patch_leaf_fresh.color.set(p.leafFresh);
        if (matByName.mat_patch_berry) matByName.mat_patch_berry.color.set(p.berry);
        if (matByName.mat_patch_blossom) matByName.mat_patch_blossom.color.set(p.blossom);
        if (matByName.mat_patch_wood) matByName.mat_patch_wood.color.set(p.wood);
        if (matByName.mat_patch_basket) matByName.mat_patch_basket.color.set(p.basket);
        if (matByName.mat_patch_terracotta) matByName.mat_patch_terracotta.color.set(p.terracotta);
        if (matByName.mat_patch_stone) matByName.mat_patch_stone.color.set(p.stone);
        if (matByName.mat_patch_lantern_glow) {
            matByName.mat_patch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_patch_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_patch_lantern_glow, g, 1.85);
        }
    });

    const tileBase = markNamedPart(makeMesh(
        'patch_tile_base',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.036, { segments: 2, smoothness: smoothVal, flatY: true }),
        matGrass
    ));
    tileBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(tileBase);

    const soilPad = markNamedPart(makeMesh(
        'patch_soil_bed',
        makeRoundedBox(L.soilW, L.soilH, L.soilD, 0.025, { segments: 2, smoothness: smoothVal, taper: 0.96 }),
        matSoil
    ));
    soilPad.position.set(0, L.baseH + L.soilH * 0.5 - 0.01, 0);
    animGroup.add(soilPad);

    const cropGroup = makeGroup('patch_crops_group');
    animGroup.add(cropGroup);

    const rowPitch = L.availRowW / L.cropRows;
    const rowW = Math.min(0.34, rowPitch * 0.68);
    const moundGeo = makeRoundedBox(rowW, L.moundH, L.moundD, 0.04, { segments: 2, smoothness: 2.35, taper: 0.78 });
    const strawGeo = makeRoundedBox(0.055, 0.026, L.moundD - 0.10, 0.012, { segments: 1, smoothness: 2.4 });

    const leafPuffGeoA = makeSmoothBlob(0.115 * L.foliageSpread, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.13, scaleX: 1.22, scaleY: 0.56, scaleZ: 1.15, seed: 11 });
    const leafPuffGeoB = makeSmoothBlob(0.088 * L.foliageSpread, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: 1.18, scaleY: 0.58, scaleZ: 1.10, seed: 29 });
    const leafBladeGeo = makeCurvedPatch(0.085 * L.foliageSpread, 0.105 * L.foliageSpread, 0.012, 0.22, 0.28, { segX: 3, segY: 3, oval: 0.85 });

    const rBerry = 0.036 * (0.9 + 0.15 * L.foliageSpread);
    const berryH = rBerry * 2.35;
    const berryGeo = makeLatheProfile([
        [0, 0],
        [rBerry * 0.42, berryH * 0.14],
        [rBerry * 0.88, berryH * 0.42],
        [rBerry * 1.02, berryH * 0.72],
        [rBerry * 0.76, berryH * 0.94],
        [0, berryH]
    ], lodSeg(9, 7));

    const calyxGeo = makeLatheProfile([
        [0, 0],
        [rBerry * 0.92, 0.004],
        [rBerry * 0.52, 0.016],
        [0, 0.022]
    ], 6);

    const petalGeo = makeSmoothBlob(0.017, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.35, scaleY: 0.35, scaleZ: 1.0, seed: 7 });
    const pollenGeo = makeSmoothBlob(0.013, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 13 });

    const plantsPerRow = 3;
    const zSlots = [-0.43, 0.0, 0.43];

    for (let r = 0; r < L.cropRows; r++) {
        const rx = -L.availRowW * 0.5 + (r + 0.5) * rowPitch;
        const mound = markNamedPart(makeMesh(`soil_mound_${r + 1}`, moundGeo, matSoil));
        mound.position.set(rx, L.soilTopY + L.moundH * 0.5 - 0.015, 0);
        cropGroup.add(mound);

        if (r < L.cropRows - 1) {
            const straw = makeMesh(`straw_mulch_${r + 1}`, strawGeo, matStraw);
            straw.position.set(rx + rowPitch * 0.5, L.soilTopY + 0.006, 0);
            straw.rotation.y = (rand() - 0.5) * 0.05;
            cropGroup.add(straw);
        }

        for (let p = 0; p < plantsPerRow; p++) {
            const px = clamp(rx + (rand() - 0.5) * 0.035, -0.74, 0.74, rx);
            const pz = clamp(zSlots[p] + (rand() - 0.5) * 0.045, -0.68, 0.68, zSlots[p]);
            const crownY = L.moundTopY;
            const stageScale = growthStage === 'sprout' ? 0.62 : (growthStage === 'bloom' ? 0.88 : 1.0);
            const tag = `r${r + 1}_p${p + 1}`;

            const puffA = makeMesh(`plant_base_${tag}`, leafPuffGeoA, matLeafDark);
            puffA.position.set(px, crownY + 0.045 * stageScale, pz);
            puffA.scale.set(stageScale, stageScale, stageScale);
            puffA.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
            cropGroup.add(puffA);

            const puffB = makeMesh(`plant_top_${tag}`, leafPuffGeoB, matLeafFresh);
            puffB.position.set(px + (rand() - 0.5) * 0.025, crownY + 0.092 * stageScale, pz + (rand() - 0.5) * 0.025);
            puffB.scale.set(stageScale, stageScale, stageScale);
            puffB.rotation.set((rand() - 0.5) * 0.1, rand() * Math.PI * 2, (rand() - 0.5) * 0.1);
            cropGroup.add(puffB);

            const bladeCount = growthStage === 'sprout' ? 2 : 3;
            for (let b = 0; b < bladeCount; b++) {
                const ang = (b / bladeCount) * Math.PI * 2 + (r * 0.7 + p * 1.1);
                const bx = px + Math.cos(ang) * 0.075 * L.foliageSpread * stageScale;
                const bz = pz + Math.sin(ang) * 0.075 * L.foliageSpread * stageScale;
                const blade = makeMesh(`plant_leaf_${tag}_${b + 1}`, leafBladeGeo, b % 2 === 0 ? matLeafFresh : matLeafDark);
                blade.position.set(bx, crownY + 0.068 * stageScale, bz);
                blade.scale.set(stageScale, stageScale, stageScale);
                blade.rotation.set(-0.78, Math.atan2(bx - px, bz - pz), (rand() - 0.5) * 0.14);
                cropGroup.add(blade);
            }

            if (growthStage === 'bloom' || growthStage === 'ripe') {
                const flowerCount = growthStage === 'bloom' ? 2 : 1;
                for (let f = 0; f < flowerCount; f++) {
                    const fAng = (f * 2.4 + r * 1.3 + p * 0.9);
                    const fRad = 0.068 * L.foliageSpread;
                    const fx = clamp(px + Math.cos(fAng) * fRad, -0.78, 0.78, px);
                    const fz = clamp(pz + Math.sin(fAng) * fRad, -0.78, 0.78, pz);
                    const fy = crownY + 0.132 * stageScale + f * 0.012;

                    makeStrutBetween(`flower_stem_${tag}_${f + 1}`, [px, crownY + 0.04, pz], [fx, fy, fz], 0.006, matLeafDark, { parent: cropGroup, embed: 0.012, radialSeg: 5 });

                    const center = makeMesh(`flower_core_${tag}_${f + 1}`, pollenGeo, matPollen);
                    center.position.set(fx, fy + 0.005, fz);
                    cropGroup.add(center);

                    for (let pt = 0; pt < 4; pt++) {
                        const pAng = (pt / 4) * Math.PI * 2 + f * 0.4;
                        const petal = makeMesh(`flower_petal_${tag}_${f + 1}_${pt + 1}`, petalGeo, matBlossom);
                        petal.position.set(fx + Math.cos(pAng) * 0.017, fy + 0.003, fz + Math.sin(pAng) * 0.017);
                        petal.rotation.y = -pAng;
                        cropGroup.add(petal);
                    }
                }
            }

            if (growthStage === 'ripe') {
                const berryCount = (r + p) % 2 === 0 ? 3 : 2;
                for (let br = 0; br < berryCount; br++) {
                    const bAng = (br / berryCount) * Math.PI * 2 + r * 0.85 + p * 1.4;
                    const bRad = Math.min(0.118 * L.foliageSpread, rowW * 0.48);
                    const bx = clamp(px + Math.cos(bAng) * bRad, -0.78, 0.78, px);
                    const bz = clamp(pz + Math.sin(bAng) * bRad, -0.78, 0.78, pz);
                    const by = crownY + 0.022;

                    makeStrutBetween(
                        `berry_stem_${tag}_${br + 1}`,
                        [px, crownY + 0.085, pz],
                        [bx, by + berryH - 0.008, bz],
                        0.0065,
                        matLeafDark,
                        { parent: cropGroup, embed: 0.014, radialSeg: 5 }
                    );

                    const berry = makeMesh(`strawberry_${tag}_${br + 1}`, berryGeo, matBerry);
                    berry.position.set(bx, by, bz);
                    berry.rotation.set((rand() - 0.5) * 0.22, bAng, (rand() - 0.5) * 0.22);
                    cropGroup.add(berry);

                    const calyx = makeMesh(`strawberry_calyx_${tag}_${br + 1}`, calyxGeo, matLeafFresh);
                    calyx.position.set(bx, by + berryH - 0.010, bz);
                    calyx.rotation.y = bAng;
                    cropGroup.add(calyx);
                }
            }
        }
    }

    const stoneGeo = makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.05, seed: 41 });
    for (const [si, sx, sz, sScale] of [
        [1, -0.22, 0.86, 1.05],
        [2, 0.18, 0.88, 0.92],
        [3, -0.86, 0.16, 0.88],
        [4, 0.86, -0.14, 0.96]
    ]) {
        const st = makeMesh(`patch_step_stone_${si}`, stoneGeo, matStone);
        st.position.set(sx, L.baseH + 0.008, sz);
        st.scale.set(sScale, 1.0, sScale);
        st.rotation.y = si * 1.15;
        animGroup.add(st);
    }

    if (hasBorderAndSign) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016, 2, 2.5));
        const postCapGeo = makeRoundedBox(L.postW + 0.018, 0.026, L.postW + 0.018, 0.008, 1, 2.5);
        for (const [ci, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            const post = makeMesh(`border_post_${ci}`, postGeo, matWood);
            post.position.set(sx * L.postSpan, L.baseH + L.postH * 0.5 - 0.02, sz * L.postSpan);
            const cap = makeMesh(`border_post_cap_${ci}`, postCapGeo, matWood);
            cap.position.set(sx * L.postSpan, L.baseH + L.postH - 0.012, sz * L.postSpan);
            animGroup.add(post, cap);
        }
        postGeo.dispose();
        postCapGeo.dispose();

        const railLen = L.postSpan * 2 - L.postW * 0.6;
        const railXGeo = makeRoundedBox(railLen, L.railH, L.railThick, 0.012, 1, 2.5);
        const railZGeo = makeRoundedBox(L.railThick, L.railH, railLen, 0.012, 1, 2.5);
        const railY = L.baseH + L.railH * 0.5 - 0.01;
        for (const sz of [-1, 1]) {
            const rxMesh = makeMesh(`border_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matWood);
            rxMesh.position.set(0, railY, sz * L.postSpan);
            animGroup.add(rxMesh);
        }
        for (const sx of [-1, 1]) {
            const rzMesh = makeMesh(`border_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matWood);
            rzMesh.position.set(sx * L.postSpan, railY, 0);
            animGroup.add(rzMesh);
        }
        railXGeo.dispose();
        railZGeo.dispose();

        const signX = -0.60, signZ = 0.74;
        const signStake = markNamedPart(makeMesh('garden_sign_stake', makeRoundedBox(0.055, 0.46, 0.055, 0.012, 1, 2.5), matWood));
        signStake.position.set(signX, L.baseH + 0.21, signZ);
        signStake.rotation.z = 0.04;
        animGroup.add(signStake);

        const signPlaque = markNamedPart(makeMesh('garden_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.21, 0.042, 0.012, 2, 2.45)), matWood));
        signPlaque.position.set(signX, L.baseH + 0.36, signZ + 0.032);
        signPlaque.rotation.set(-0.08, 0.14, 0.04);
        animGroup.add(signPlaque);

        const signDecalMat = makeCanvasDecal('mat_patch_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6E8CC';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);

            ctx2d.fillStyle = '#D92B3A';
            ctx2d.beginPath();
            ctx2d.moveTo(118, 198);
            ctx2d.bezierCurveTo(64, 154, 62, 84, 118, 86);
            ctx2d.bezierCurveTo(174, 84, 172, 154, 118, 198);
            ctx2d.fill();

            ctx2d.fillStyle = '#3B8C45';
            ctx2d.beginPath();
            ctx2d.moveTo(84, 88);
            ctx2d.lineTo(118, 62);
            ctx2d.lineTo(152, 88);
            ctx2d.lineTo(118, 98);
            ctx2d.closePath();
            ctx2d.fill();

            ctx2d.fillStyle = '#FFE49E';
            for (const [sx, sy] of [[102, 118], [132, 118], [118, 140], [104, 158], [130, 158]]) {
                ctx2d.beginPath();
                ctx2d.arc(sx, sy, 4.5, 0, Math.PI * 2);
                ctx2d.fill();
            }

            ctx2d.fillStyle = '#5A3620';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FRESH', 335, 102, 260);
            ctx2d.fillStyle = '#B82634';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.fillText('BERRIES', 335, 168, 280);
        }, { width: 512, height: 256, roughness: 0.62, metalness: 0.02 });
        mountSurfaceDecal('garden_sign_face', signPlaque, signDecalMat, [0.33, 0.165], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        const baskX = 0.64, baskZ = 0.68, baskBaseY = L.baseH - 0.01;
        const basketGeo = makeLatheProfile([
            [0, 0],
            [L.rBasket * 0.76, 0.004],
            [L.rBasket * 0.94, L.basketH * 0.55],
            [L.rBasket * 1.04, L.basketH * 0.92],
            [L.rBasket * 0.96, L.basketH],
            [L.rBasket * 0.80, L.basketH],
            [L.rBasket * 0.72, L.basketH * 0.28],
            [0, L.basketH * 0.24]
        ], lodSeg(14, 10));
        const basketMesh = markNamedPart(makeMesh('harvest_basket', basketGeo, matBasket));
        basketMesh.position.set(baskX, baskBaseY, baskZ);
        animGroup.add(basketMesh);
        basketGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-L.rBasket * 0.92, L.basketH * 0.86, 0],
            [-L.rBasket * 0.76, L.basketH + 0.11, 0],
            [0, L.basketH + 0.15, 0],
            [L.rBasket * 0.76, L.basketH + 0.11, 0],
            [L.rBasket * 0.92, L.basketH * 0.86, 0]
        ], 0.013, 12, 7);
        const basketHandle = makeMesh('harvest_basket_handle', handleGeo, matBasket);
        basketHandle.position.set(baskX, baskBaseY, baskZ);
        basketHandle.rotation.y = 0.35;
        animGroup.add(basketHandle);
        handleGeo.dispose();

        const pickedOffsets = [
            [-0.036, 0.0, -0.025], [0.038, 0.004, -0.022], [0.0, 0.010, 0.032],
            [-0.028, 0.026, 0.012], [0.024, 0.032, -0.004]
        ];
        for (let k = 0; k < pickedOffsets.length; k++) {
            const [ox, oy, oz] = pickedOffsets[k];
            const pb = makeMesh(`basket_berry_${k + 1}`, berryGeo, matBerry);
            pb.position.set(baskX + ox, baskBaseY + L.basketH * 0.68 + oy, baskZ + oz);
            pb.rotation.set(0.55 + k * 0.3, k * 1.2, 0.4);
            animGroup.add(pb);
        }

        const hookX = 0.74, hookZ = -0.74;
        const hookGeo = makeTaperedTube([
            [hookX, L.baseH - 0.02, hookZ],
            [hookX, L.baseH + 0.44, hookZ],
            [hookX - 0.02, L.baseH + 0.60, hookZ + 0.02],
            [hookX - 0.11, L.baseH + 0.63, hookZ + 0.11],
            [hookX - 0.15, L.baseH + 0.56, hookZ + 0.15]
        ], 0.014, 14, 7);
        const lanternHook = markNamedPart(makeMesh('garden_lantern_hook', hookGeo, matIron));
        animGroup.add(lanternHook);
        hookGeo.dispose();

        const lanX = hookX - 0.15, lanZ = hookZ + 0.15, lanTopY = L.baseH + 0.50;
        makeStrutBetween('lantern_hang_link', [lanX, L.baseH + 0.565, lanZ], [lanX, lanTopY + 0.01, lanZ], 0.008, matBrass, { parent: animGroup, embed: 0.012, radialSeg: 5 });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.072, 0.0], [0.056, 0.028], [0.022, 0.048], [0, 0.054]], 8);
        const lanCap = markNamedPart(makeMesh('garden_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.036, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanGlassGeo = makeLatheProfile([[0, 0], [0.046, 0.0], [0.054, 0.055], [0.048, 0.105], [0, 0.105]], 8);
        const lanGlass = makeMesh('garden_lantern_glass', lanGlassGeo, matLanternGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.136, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCore = markNamedPart(makeMesh('garden_lantern_core', makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9 }), matLanternGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.088, lanZ);
        animGroup.add(lanCore);

        const lanBaseGeo = makeLatheProfile([[0, 0], [0.052, 0.0], [0.062, 0.022], [0, 0.026]], 8);
        const lanBase = makeMesh('garden_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanTopY - 0.156, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const potX = -0.71, potZ = -0.72;
        const potGeo = makeLatheProfile([
            [0, 0],
            [L.rPot * 0.68, 0.004],
            [L.rPot * 0.90, 0.105],
            [L.rPot * 1.02, 0.115],
            [L.rPot * 1.02, 0.145],
            [L.rPot * 0.80, 0.145],
            [L.rPot * 0.72, 0.11],
            [0, 0.10]
        ], lodSeg(12, 8));
        const clayPot = markNamedPart(makeMesh('garden_clay_pot', potGeo, matTerracotta));
        clayPot.position.set(potX, L.baseH - 0.01, potZ);
        animGroup.add(clayPot);
        potGeo.dispose();

        const potSprout = makeMesh('clay_pot_sprout', leafPuffGeoB, matLeafFresh);
        potSprout.position.set(potX, L.baseH + 0.125, potZ);
        potSprout.scale.set(0.62, 0.72, 0.62);
        animGroup.add(potSprout);
    }

    moundGeo.dispose();
    strawGeo.dispose();
    leafPuffGeoA.dispose();
    leafPuffGeoB.dispose();
    leafBladeGeo.dispose();
    berryGeo.dispose();
    calyxGeo.dispose();
    petalGeo.dispose();
    pollenGeo.dispose();
    stoneGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.soilTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.baseH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(tileBase, { name: 'col_patch_terrain', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cropGroup, { name: 'col_patch_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });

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