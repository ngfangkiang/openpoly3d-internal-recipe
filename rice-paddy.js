// Asset: rice_paddy | Pack: farm | OpenPoly3D V1.0 Recipe
// 2.0x2.0m grid-locked two-tier terraced rice paddy diorama (vinyl_chibi)
// Features: flooded water basins, sculpted rice clumps with drooping panicles, bamboo sluice & stone lantern

export const meta = {
    id: 'rice_paddy',
    name: 'Rice Paddy',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_tile', 'farm_crop', 'water_feature', 'night_lantern'],
    sceneTags: ['farm', 'rice_paddy', 'terrace', 'agriculture', 'water', 'nature', 'vinyl_chibi'],
    region: ['southeast_asia', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'golden_harvest', 'misty_monsoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cropHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.22, max: 0.62, step: 0.08 },
        cropRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasIrrigationAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Spring Paddy',
            values: { season: 'emerald_spring', accentColor: '', cropHeight: 0.44, cropRows: 4, hasIrrigationAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Fresh Seedlings',
            values: { season: 'emerald_spring', accentColor: '', cropHeight: 0.22, cropRows: 3, hasIrrigationAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Golden Harvest',
            values: { season: 'golden_harvest', accentColor: '', cropHeight: 0.62, cropRows: 5, hasIrrigationAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Monsoon',
            values: { season: 'misty_monsoon', accentColor: '#FF9E2C', cropHeight: 0.52, cropRows: 4, hasIrrigationAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Dense Plot',
            values: { season: 'golden_harvest', accentColor: '#FF9E2C', cropHeight: 0.36, cropRows: 5, hasIrrigationAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['bamboo_waterwheel', 'wooden_farm_cart', 'straw_scarecrow', 'stone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFlaredRoof, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_spring', 'golden_harvest', 'misty_monsoon'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cropHeight = clamp(options.cropHeight, 0.22, 0.62, 0.44);
    const cropRows = clampInt(options.cropRows, 3, 5, 4);
    const hasIrrigationAndLantern = options.hasIrrigationAndLantern !== undefined ? Boolean(options.hasIrrigationAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, cropHeight, cropRows, hasIrrigationAndLantern, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_spring: {
            soil: '#6E5038', silt: '#4B3A2B', turf: '#56A846', water: '#5AC0D4',
            stalk: '#68BE46', grain: '#BCE05C', bamboo: '#8EA84C', wood: '#6E4726',
            stone: '#7A828E', glow: '#FF9E2C'
        },
        golden_harvest: {
            soil: '#78583D', silt: '#52402F', turf: '#869F42', water: '#66B4C4',
            stalk: '#CFA23A', grain: '#F4CE52', bamboo: '#A6984E', wood: '#694324',
            stone: '#80848A', glow: '#FFB838'
        },
        misty_monsoon: {
            soil: '#564132', silt: '#3C3027', turf: '#3E8F4B', water: '#4696B0',
            stalk: '#4AA454', grain: '#8FD064', bamboo: '#74944A', wood: '#5A3A22',
            stone: '#6B747E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.22,
        upperStepH: 0.13,
        bundH: 0.12,
        bundW: 0.14,
        lowerBedY: 0.21,
        lowerWaterY: 0.252,
        upperBedY: 0.34,
        upperWaterY: 0.382,
        divZ: -0.02,
        cropHeight,
        cropRows,
        hasIrrigationAndLantern
    });

    const matSoil = makeMat('mat_paddy_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matSilt = makeMat('mat_paddy_silt', 'stone_mineral', { color: pal.silt, roughness: 0.64, metalness: 0.04, microKind: 'stone' });
    const matTurf = makeMat('mat_paddy_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matWater = makeMat('mat_paddy_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matFoam = makeMat('mat_paddy_foam', 'secondary_trim', { color: '#E2F7FB', roughness: 0.18, metalness: 0.05 });
    const matStalk = makeMat('mat_paddy_stalk', 'primary_surface', { color: pal.stalk, roughness: 0.68, metalness: 0.02 });
    const matGrain = makeMat('mat_paddy_grain', 'secondary_trim', { color: pal.grain, roughness: 0.56, metalness: 0.04 });
    const matBamboo = makeMat('mat_paddy_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.52, metalness: 0.04, microKind: 'wood' });
    const matWood = makeMat('mat_paddy_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_paddy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matIron = makeMat('mat_paddy_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_paddy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_paddy_soil) matByName.mat_paddy_soil.color.set(p.soil);
        if (matByName.mat_paddy_silt) matByName.mat_paddy_silt.color.set(p.silt);
        if (matByName.mat_paddy_turf) matByName.mat_paddy_turf.color.set(p.turf);
        if (matByName.mat_paddy_water) matByName.mat_paddy_water.color.set(p.water);
        if (matByName.mat_paddy_stalk) matByName.mat_paddy_stalk.color.set(p.stalk);
        if (matByName.mat_paddy_grain) matByName.mat_paddy_grain.color.set(p.grain);
        if (matByName.mat_paddy_bamboo) matByName.mat_paddy_bamboo.color.set(p.bamboo);
        if (matByName.mat_paddy_wood) matByName.mat_paddy_wood.color.set(p.wood);
        if (matByName.mat_paddy_stone) matByName.mat_paddy_stone.color.set(p.stone);
        if (matByName.mat_paddy_glow) {
            matByName.mat_paddy_glow.color.set(g);
            setDayEmissive(matByName.mat_paddy_glow, g, 0.18);
            setNightEmissive(matByName.mat_paddy_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000 x 2.000m grid-locked earth base & stepped upper terrace
    const earthBase = markNamedPart(makeMesh(
        'paddy_earth_base',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.035, { segments: 2, smoothness: 2.4, flatX: true, flatZ: true }),
        matSoil
    ));
    earthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(earthBase);

    const upperBase = markNamedPart(makeMesh(
        'paddy_upper_terrace',
        makeRoundedBox(1.94, L.upperStepH + 0.04, 0.96, 0.04, { segments: 2, smoothness: 2.4 }),
        matSoil
    ));
    upperBase.position.set(0, L.baseH + L.upperStepH * 0.5 - 0.02, -0.49);
    animGroup.add(upperBase);

    // 2. Earthen bund walls + mossy turf caps (inset to stay within 2.0m grid & zero Z-fighting)
    const bundDefs = [
        { id: 'bund_back', w: 1.94, h: L.bundH, d: L.bundW, x: 0, y: L.upperBedY + L.bundH * 0.5 - 0.02, z: -0.89 },
        { id: 'bund_divider', w: 1.90, h: L.bundH + 0.02, d: L.bundW + 0.02, x: 0, y: L.upperBedY + L.bundH * 0.5 - 0.03, z: L.divZ },
        { id: 'bund_front', w: 1.94, h: L.bundH, d: L.bundW, x: 0, y: L.lowerBedY + L.bundH * 0.5 - 0.02, z: 0.89 },
        { id: 'bund_left_upper', w: L.bundW - 0.012, h: L.bundH - 0.008, d: 0.78, x: -0.89, y: L.upperBedY + L.bundH * 0.5 - 0.024, z: -0.46 },
        { id: 'bund_right_upper', w: L.bundW - 0.012, h: L.bundH - 0.008, d: 0.78, x: 0.89, y: L.upperBedY + L.bundH * 0.5 - 0.024, z: -0.46 },
        { id: 'bund_left_lower', w: L.bundW - 0.012, h: L.bundH - 0.008, d: 0.78, x: -0.89, y: L.lowerBedY + L.bundH * 0.5 - 0.024, z: 0.45 },
        { id: 'bund_right_lower', w: L.bundW - 0.012, h: L.bundH - 0.008, d: 0.78, x: 0.89, y: L.lowerBedY + L.bundH * 0.5 - 0.024, z: 0.45 }
    ];
    for (const b of bundDefs) {
        const bm = makeMesh(b.id, makeRoundedBox(b.w, b.h, b.d, 0.032, 2, 2.45, 0.92), matSoil);
        bm.position.set(b.x, b.y, b.z);
        animGroup.add(bm);

        const capW = b.w > b.d ? b.w - 0.04 : b.w - 0.022;
        const capD = b.d > b.w ? b.d - 0.04 : b.d - 0.022;
        const cap = makeMesh(`${b.id}_turf`, makeRoundedBox(capW, 0.042, capD, 0.018, 2, 2.5), matTurf);
        cap.position.set(b.x, b.y + b.h * 0.5 + 0.008, b.z);
        animGroup.add(cap);
    }

    // 3. Flooded silt beds & reflective water surfaces
    const upperSilt = makeMesh('paddy_silt_upper', makeRoundedBox(1.66, 0.032, 0.74, 0.012, 1, 2.5), matSilt);
    upperSilt.position.set(0, L.upperBedY - 0.008, -0.46);
    const lowerSilt = makeMesh('paddy_silt_lower', makeRoundedBox(1.66, 0.032, 0.74, 0.012, 1, 2.5), matSilt);
    lowerSilt.position.set(0, L.lowerBedY - 0.008, 0.45);
    animGroup.add(upperSilt, lowerSilt);

    const upperWater = markNamedPart(makeMesh('water_surface_upper', makeRoundedBox(1.64, 0.016, 0.72, 0.006, 1, 2.6), matWater, false));
    upperWater.position.set(0, L.upperWaterY, -0.46);
    const lowerWater = markNamedPart(makeMesh('water_surface_lower', makeRoundedBox(1.64, 0.016, 0.72, 0.006, 1, 2.6), matWater, false));
    lowerWater.position.set(0, L.lowerWaterY, 0.45);
    animGroup.add(upperWater, lowerWater);

    // 4. Timber retaining stakes along the terrace step divider
    const stakeGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.026, 0.17], [0.018, 0.195], [0, 0.205]], 7);
    const stakeXs = [-0.74, -0.56, -0.38, -0.20, -0.02, 0.16, 0.34, 0.74];
    for (let si = 0; si < stakeXs.length; si++) {
        const st = makeMesh(`terrace_stake_${si + 1}`, stakeGeo, matWood);
        st.position.set(stakeXs[si], L.lowerBedY - 0.02, L.divZ + 0.072);
        st.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
        animGroup.add(st);
    }
    stakeGeo.dispose();

    // 5. Sculpted rice stalk clumps + drooping grain panicles across both terraces
    const stalkH = L.cropHeight;
    const sheafGeo = makeLatheProfile([
        [0, -0.03],
        [0.038, -0.02],
        [0.030, stalkH * 0.22],
        [0.056, stalkH * 0.58],
        [0.076, stalkH * 0.88],
        [0.042, stalkH],
        [0, stalkH * 0.94]
    ], 7);
    const panicleLen = Math.max(0.10, stalkH * 0.38);
    const panicleGeo = makeTaperedTube(
        [[0, 0, 0], [0.045, panicleLen * 0.24, 0.01], [0.095, panicleLen * 0.06, 0.018], [0.125, -panicleLen * 0.26, 0.015]],
        [0.012, 0.024, 0.028, 0.010],
        5, 6, { capEnds: true }
    );

    const cols = L.cropRows;
    const upperRows = 2;
    const lowerRows = 2;
    let clumpIdx = 0;
    const xMin = -0.68;
    const xMax = L.hasIrrigationAndLantern ? 0.34 : 0.68;

    const placeTerraceCrops = (zStart, zEnd, rowCount, bedY) => {
        for (let r = 0; r < rowCount; r++) {
            const tz = rowCount === 1 ? 0.5 : r / (rowCount - 1);
            const zBase = zStart + tz * (zEnd - zStart);
            for (let c = 0; c < cols; c++) {
                const tx = cols === 1 ? 0.5 : c / (cols - 1);
                const xPos = xMin + tx * (xMax - xMin) + (rand() - 0.5) * 0.035;
                const zPos = zBase + (rand() - 0.5) * 0.035;
                if (L.hasIrrigationAndLantern && xPos < -0.52 && zPos < -0.52) continue;

                clumpIdx++;
                const hScale = 0.90 + rand() * 0.20;
                const clump = makeMesh(`rice_clump_${clumpIdx}`, sheafGeo, matStalk);
                clump.position.set(xPos, bedY + 0.015, zPos);
                clump.scale.set(0.92 + rand() * 0.16, hScale, 0.92 + rand() * 0.16);
                clump.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
                animGroup.add(clump);

                if (stalkH >= 0.30) {
                    const pYaw = rand() * Math.PI * 2;
                    const panA = makeMesh(`rice_panicle_${clumpIdx}_a`, panicleGeo, matGrain);
                    panA.position.set(xPos, bedY + 0.015 + stalkH * hScale * 0.86, zPos);
                    panA.rotation.set(0, pYaw, 0);
                    animGroup.add(panA);

                    const panB = makeMesh(`rice_panicle_${clumpIdx}_b`, panicleGeo, matGrain);
                    panB.position.set(xPos, bedY + 0.015 + stalkH * hScale * 0.82, zPos);
                    panB.rotation.set(0, pYaw + Math.PI * 0.88, 0);
                    animGroup.add(panB);
                }
            }
        }
    };

    placeTerraceCrops(-0.68, -0.26, upperRows, L.upperBedY);
    placeTerraceCrops(0.24, 0.68, lowerRows, L.lowerBedY);
    sheafGeo.dispose();
    panicleGeo.dispose();

    // 6. Stepping stones & back-3/4 river pebbles (always present for 4-view richness)
    const stoneGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.38, scaleZ: 0.95 });
    const stoneCoords = [
        [-0.12, L.lowerBedY + L.bundH - 0.012, 0.88, 0.15],
        [0.14, L.lowerBedY + L.bundH - 0.012, 0.87, -0.22],
        [-0.36, L.upperBedY + L.bundH - 0.008, -0.88, 0.42],
        [0.24, L.upperBedY + L.bundH - 0.008, -0.87, -0.35]
    ];
    for (let i = 0; i < stoneCoords.length; i++) {
        const [sx, sy, sz, ry] = stoneCoords[i];
        const st = makeMesh(`stepping_stone_${i + 1}`, stoneGeo, matStone);
        st.position.set(sx, sy, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stoneGeo.dispose();

    // 7. Hero asymmetric props: Bamboo irrigation sluice + Stone farm lantern + Wooden field marker
    if (L.hasIrrigationAndLantern) {
        // 7a. Bamboo water sluice pouring from upper terrace into lower terrace (x = +0.58)
        const sx = 0.58;
        const sluiceTopY = L.upperWaterY + 0.06;
        const sluiceTipY = L.lowerWaterY + 0.11;
        const bambooSpout = markNamedPart(makeMesh(
            'bamboo_water_sluice',
            makeTaperedTube(
                [[sx, sluiceTopY + 0.02, -0.18], [sx, (sluiceTopY + sluiceTipY) * 0.5, 0.04], [sx, sluiceTipY, 0.24]],
                [0.044, 0.042, 0.038],
                8, 8, { capEnds: true }
            ),
            matBamboo
        ));
        animGroup.add(bambooSpout);

        for (const dz of [-0.08, 0.10]) {
            const nodeRing = makeMesh(`bamboo_node_${dz > 0 ? 'f' : 'b'}`, makeLatheProfile([[0, -0.014], [0.048, -0.012], [0.048, 0.012], [0, 0.014]], 8), matIron);
            nodeRing.position.set(sx, (sluiceTopY + sluiceTipY) * 0.5 + (dz < 0 ? 0.025 : -0.02), dz);
            nodeRing.rotation.x = Math.PI * 0.5 + 0.18;
            animGroup.add(nodeRing);
        }

        makeStrutBetween('sluice_frame_l', [sx - 0.11, L.lowerBedY - 0.02, 0.10], [sx + 0.03, sluiceTipY + 0.07, 0.10], 0.022, matWood, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('sluice_frame_r', [sx + 0.11, L.lowerBedY - 0.02, 0.10], [sx - 0.03, sluiceTipY + 0.07, 0.10], 0.022, matWood, { parent: animGroup, embed: 0.025 });

        const waterArc = makeMesh(
            'sluice_water_stream',
            makeTaperedTube(
                [[sx, sluiceTipY - 0.005, 0.23], [sx, sluiceTipY - 0.035, 0.31], [sx, L.lowerWaterY - 0.01, 0.36]],
                [0.020, 0.016, 0.026],
                7, 7, { capEnds: true }
            ),
            matWater, false
        );
        animGroup.add(waterArc);

        const splashRing = makeMesh(
            'sluice_splash_ripple',
            makeLatheProfile([[0, 0], [0.035, 0.012], [0.078, 0.018], [0.115, 0.006], [0.125, 0], [0, 0]], 12),
            matFoam, false
        );
        splashRing.position.set(sx, L.lowerWaterY + 0.004, 0.36);
        animGroup.add(splashRing);

        // 7b. Stone farm lantern (back-left corner, clamped inside ±0.88m)
        const lx = -0.74;
        const lz = -0.74;
        const lanBaseY = L.upperBedY + L.bundH - 0.015;
        const lanPlinth = markNamedPart(makeMesh('stone_lantern_base', makeRoundedBox(0.24, 0.07, 0.24, 0.02, 2, 2.4), matStone));
        lanPlinth.position.set(lx, lanBaseY + 0.035, lz);
        animGroup.add(lanPlinth);

        const lanPost = makeMesh(
            'stone_lantern_pillar',
            makeLatheProfile([[0, 0], [0.062, 0], [0.044, 0.10], [0.050, 0.22], [0.078, 0.25], [0, 0.25]], 8),
            matStone
        );
        lanPost.position.set(lx, lanBaseY + 0.06, lz);
        animGroup.add(lanPost);

        const fireboxY = lanBaseY + 0.30;
        const lanGlow = markNamedPart(makeMesh('stone_lantern_core', makeRoundedBox(0.11, 0.13, 0.11, 0.018, 2, 2.5), matGlow, false));
        lanGlow.position.set(lx, fireboxY + 0.065, lz);
        animGroup.add(lanGlow);

        const mullionGeo = makeRoundedBox(0.026, 0.15, 0.026, 0.006, 1, 2.5);
        for (const mx of [-1, 1]) {
            for (const mz of [-1, 1]) {
                const mul = makeMesh(`lantern_mullion_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                mul.position.set(lx + mx * 0.064, fireboxY + 0.065, lz + mz * 0.064);
                animGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        const lanRoof = markNamedPart(makeMesh('stone_lantern_roof', makeFlaredRoof(0.28, 0.11, 0.28, 0.036, 0.018, { ridgeAxis: 'x' }), matStone));
        lanRoof.position.set(lx, fireboxY + 0.135, lz);
        animGroup.add(lanRoof);

        const lanFinial = makeMesh('stone_lantern_finial', makeLatheProfile([[0, 0], [0.038, 0], [0.032, 0.025], [0.014, 0.052], [0, 0.062]], 8), matIron);
        lanFinial.position.set(lx, fireboxY + 0.24, lz);
        animGroup.add(lanFinial);

        // 7c. Front-left wooden farm marker plaque with 512px civilization motif decal
        const px = -0.74;
        const pz = 0.76;
        const signBaseY = L.lowerBedY + L.bundH - 0.02;
        const signPost = makeMesh('field_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.34, 0.056, 0.012, 1, 2.5)), matWood);
        signPost.position.set(px, signBaseY + 0.15, pz);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('field_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.18, 0.044, 0.012, 2, 2.5)), matWood));
        signBoard.position.set(px, signBaseY + 0.32, pz + 0.015);
        animGroup.add(signBoard);

        const motifMat = makeCanvasDecal('mat_paddy_sign_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.wood, primaryColor: '#F2C94C', accentColor: pal.turf });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.10 });
        mountSurfaceDecal('field_sign_emblem', signBoard, motifMat, [0.14, 0.14], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 8. Standard Sockets & Colliders
    addSocket('tile_center', animGroup, [0, L.lowerWaterY, 0.45], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.lowerBedY + L.bundH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_paddy_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.19, 0],
        halfExtents: [1.0, 0.19, 1.0],
        layer: 'terrain'
    });
    if (L.hasIrrigationAndLantern) {
        addAutoCollider(animGroup.getObjectByName('stone_lantern_roof') || earthBase, {
            name: 'col_paddy_lantern',
            type: 'box',
            parentNode: animGroup,
            pad: 0.02,
            layer: 'prop'
        });
    }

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