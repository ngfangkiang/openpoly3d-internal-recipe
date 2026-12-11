// Asset: tomato_vine | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi 2x2m raised-bed heirloom tomato vine trellis with glossy fruits, leaf clusters & hanging garden lantern.

export const meta = {
    id: 'tomato_vine',
    name: 'Tomato Vine',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_crop', 'harvestable', 'night_lantern'],
    sceneTags: ['farm', 'crop', 'tomato', 'vine', 'garden', 'trellis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heirloom_red', options: ['heirloom_red', 'golden_sunburst', 'emerald_zebra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.2, max: 2.05, step: 0.15 },
        cropRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        growthStage: { type: 'select', group: 'structure', default: 'harvest_ready', options: ['sprouting', 'fruiting', 'harvest_ready'] },
        hasArchAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heirloom Harvest Trellis',
            values: { colorway: 'heirloom_red', accentColor: '', vineHeight: 1.65, cropRows: 2, growthStage: 'harvest_ready', hasArchAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Single-Row Sprout',
            values: { colorway: 'heirloom_red', accentColor: '', vineHeight: 1.2, cropRows: 1, growthStage: 'sprouting', hasArchAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Golden Sunburst Plot',
            values: { colorway: 'golden_sunburst', accentColor: '', vineHeight: 2.05, cropRows: 2, growthStage: 'harvest_ready', hasArchAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Twilight Lantern Garden',
            values: { colorway: 'emerald_zebra', accentColor: '#FF9E2C', vineHeight: 1.8, cropRows: 2, growthStage: 'fruiting', hasArchAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Sunburst Row',
            values: { colorway: 'golden_sunburst', accentColor: '#FF9E2C', vineHeight: 1.5, cropRows: 1, growthStage: 'harvest_ready', hasArchAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_wheelbarrow', 'garden_watering_can', 'scarecrow_post', 'farm_pumpkin_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heirloom_red', 'golden_sunburst', 'emerald_zebra'], 'heirloom_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineHeight = clamp(options.vineHeight, 1.2, 2.05, 1.65);
    const cropRows = clampInt(options.cropRows, 1, 2, 2);
    const growthStage = pick(options.growthStage, ['sprouting', 'fruiting', 'harvest_ready'], 'harvest_ready');
    const hasArchAndLantern = options.hasArchAndLantern !== undefined ? Boolean(options.hasArchAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, vineHeight, cropRows, growthStage, hasArchAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heirloom_red: {
            ripe: '#D9362E', turning: '#F27B29', blossom: '#FFD43B',
            leafLight: '#56A846', leafDark: '#2E6F40', glow: '#FF9E2C', label: 'HEIRLOOM'
        },
        golden_sunburst: {
            ripe: '#F2B729', turning: '#F27830', blossom: '#FFF3B0',
            leafLight: '#5EB048', leafDark: '#337542', glow: '#FFBE42', label: 'SUNBURST'
        },
        emerald_zebra: {
            ripe: '#B8293D', turning: '#7CB83E', blossom: '#FFE066',
            leafLight: '#4CA14C', leafDark: '#26613A', glow: '#FF9E2C', label: 'ZEBRA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heirloom_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        baseH: 0.12,
        bedW: 1.56,
        bedD: cropRows === 2 ? 1.38 : 0.92,
        bedH: 0.22,
        plankThick: 0.08,
        soilTopY: 0.30,
        vineHeight,
        trellisTopY: 0.30 + vineHeight * 0.92,
        rStake: 0.032,
        rVine: 0.022,
        rTomato: growthStage === 'harvest_ready' ? 0.072 : 0.056,
        cropRows,
        rowSpanX: 0.56
    });

    const matGrass = makeMat('mat_plot_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_plot_soil', 'stone_mineral', {
        color: '#5A3A22', roughness: 0.90, metalness: 0.02
    });
    const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
        color: '#7A828E', roughness: 0.88, metalness: 0.02
    });
    const matTimber = makeMat('mat_bed_timber', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02
    });
    const matStake = makeMat('mat_trellis_stake', 'wood_natural', {
        color: '#8B6239', roughness: 0.72, metalness: 0.02
    });
    const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
        color: '#D8C39E', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBasket = makeMat('mat_harvest_basket', 'wood_natural', {
        color: '#B8844E', roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_garden_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVine = makeMat('mat_vine_stem', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.58, metalness: 0.02
    });
    const matLeafLight = makeMat('mat_leaf_light', 'primary_surface', {
        color: pal.leafLight, roughness: 0.52, metalness: 0.02
    });
    const matLeafDark = makeMat('mat_leaf_dark', 'primary_surface', {
        color: pal.leafDark, roughness: 0.56, metalness: 0.02
    });
    const matTomatoRipe = makeMat('mat_tomato_ripe', 'organic_skin', {
        color: pal.ripe, roughness: 0.14, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.16, surfaceFinish: 'glossy'
    });
    const matTomatoTurn = makeMat('mat_tomato_turning', 'organic_skin', {
        color: pal.turning, roughness: 0.20, metalness: 0.03, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matBlossom = makeMat('mat_tomato_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.02
    });
    const matLanternGlass = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heirloom_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tomato_ripe) matByName.mat_tomato_ripe.color.set(p.ripe);
        if (matByName.mat_tomato_turning) matByName.mat_tomato_turning.color.set(p.turning);
        if (matByName.mat_tomato_blossom) matByName.mat_tomato_blossom.color.set(p.blossom);
        if (matByName.mat_leaf_light) matByName.mat_leaf_light.color.set(p.leafLight);
        if (matByName.mat_leaf_dark) matByName.mat_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('plot_base_group');
    const trellisGroup = makeGroup('vine_trellis_group');
    animGroup.add(baseGroup, trellisGroup);

    // 1. 2.000 x 2.000 m Farm Base Turf Tile (bottom at y = 0.000)
    const plotBase = markNamedPart(makeMesh(
        'tomato_plot_base',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.036, 2, 2.45),
        matGrass
    ));
    plotBase.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(plotBase);

    // 2. Raised Timber Planter Bed + Corner Posts & Iron Brackets
    const bedCenterZ = -0.06;
    const bedBaseY = L.baseH - 0.015;
    const longPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02, L.bedH, L.plankThick, 0.022, 2, 2.5));
    const sidePlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankThick, L.bedH, L.bedD - 0.02, 0.022, 2, 2.5));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.bedH + 0.055, 0.11, 0.024, 2, 2.5));
    const bracketGeo = makeRoundedBox(0.126, 0.044, 0.126, 0.012, 1, 2.5);

    for (const [sz, tag] of [[-1, 'b'], [1, 'f']]) {
        const plank = makeMesh(`bed_plank_${tag}`, longPlankGeo, matTimber);
        plank.position.set(0, bedBaseY + L.bedH * 0.5, bedCenterZ + sz * (L.bedD * 0.5 - L.plankThick * 0.5));
        baseGroup.add(plank);
    }
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
        const plank = makeMesh(`bed_plank_${tag}`, sidePlankGeo, matTimber);
        plank.position.set(sx * (L.bedW * 0.5 - L.plankThick * 0.5), bedBaseY + L.bedH * 0.5, bedCenterZ);
        baseGroup.add(plank);
    }
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.bedW * 0.5 - 0.03);
            const cz = bedCenterZ + sz * (L.bedD * 0.5 - 0.03);
            const post = makeMesh(`bed_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(cx, bedBaseY + (L.bedH + 0.055) * 0.5, cz);
            const brk = makeMesh(`bed_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            brk.position.set(cx, bedBaseY + L.bedH * 0.68, cz);
            baseGroup.add(post, brk);
        }
    }
    longPlankGeo.dispose(); sidePlankGeo.dispose(); postGeo.dispose(); bracketGeo.dispose();

    // Inner Tilled Soil Fill
    const soilFill = markNamedPart(makeMesh(
        'bed_soil_fill',
        makeRoundedBox(L.bedW - L.plankThick * 1.85, L.bedH - 0.03, L.bedD - L.plankThick * 1.85, 0.03, 2, 2.4),
        matSoil
    ));
    soilFill.position.set(0, bedBaseY + (L.bedH - 0.03) * 0.5, bedCenterZ);
    baseGroup.add(soilFill);

    // Front Stepping Stones (strictly inside ±0.88 m)
    const stepGeo = makeSmoothBlob(0.16, { wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.09, scaleX: 1.25, scaleY: 0.28, scaleZ: 0.92, seed: 31 });
    for (const [si, sx, sz, ry] of [[1, -0.34, 0.77, 0.18], [2, 0.16, 0.79, -0.24]]) {
        const st = makeMesh(`garden_step_stone_${si}`, stepGeo, matStone);
        st.position.set(sx, L.baseH + 0.014, sz);
        st.rotation.y = ry;
        baseGroup.add(st);
    }
    stepGeo.dispose();

    // Shared Sculpted Geometries for Tomatoes, Calyx, Blossoms & Leaves
    const tomatoProfile = [
        [0, -0.82], [0.42, -0.88], [0.86, -0.62], [1.02, -0.14],
        [0.98, 0.36], [0.76, 0.72], [0.36, 0.86], [0, 0.72]
    ].map(([r, y]) => [r * L.rTomato, y * L.rTomato]);
    const tomatoGeo = makeLatheProfile(tomatoProfile, lodSeg(12, 8));

    const calyxPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rad = k % 2 === 0 ? L.rTomato * 0.62 : L.rTomato * 0.22;
        calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const calyxGeo = makeBeveledExtrude(calyxPts, 0.012, 0.003, { axis: 'y', cornerRadius: 0.003 });

    const blossomGeo = makeSmoothBlob(0.028, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 19 });

    const leafPuffLargeGeo = makeSmoothBlob(0.16, { wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.16, scaleX: 1.24, scaleY: 0.66, scaleZ: 1.08, seed: 7 });
    const leafPuffSmallGeo = makeSmoothBlob(0.115, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.18, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.04, seed: 13 });

    const knotGeo = makeLatheProfile([
        [0, -0.022], [0.044, -0.022], [0.050, 0], [0.044, 0.022], [0, 0.022]
    ], lodSeg(10, 6));

    // 3. Build Crop Rows (Soil Furrows, Stakes, Crossbars, Climbing Vines, Foliage & Tomatoes)
    const rowZs = cropRows === 2 ? [bedCenterZ - 0.30, bedCenterZ + 0.30] : [bedCenterZ];
    const stakeXs = [-L.rowSpanX, 0, L.rowSpanX];
    const moundGeo = makeSmoothBlob(0.22, { wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.08, scaleX: 2.85, scaleY: 0.38, scaleZ: 1.05, seed: 5 });

    let tomatoIdx = 0;
    let blossomIdx = 0;
    let leafIdx = 0;

    for (const [rIdx, rz] of rowZs.entries()) {
        const mound = makeMesh(`soil_furrow_${rIdx + 1}`, moundGeo, matSoil);
        mound.position.set(0, L.soilTopY - 0.01, rz);
        baseGroup.add(mound);

        // 3 Tapered Vertical Bamboo/Cedar Stakes per Row
        for (const [sIdx, sx] of stakeXs.entries()) {
            const leanX = (rand() - 0.5) * 0.045;
            const leanZ = (rand() - 0.5) * 0.035;
            const topY = L.trellisTopY + (sIdx === 1 ? 0.06 : 0);
            const stakeGeo = makeTaperedTube(
                [[sx, L.soilTopY - 0.08, rz], [sx + leanX * 0.5, L.soilTopY + L.vineHeight * 0.45, rz + leanZ * 0.5], [sx + leanX, topY, rz + leanZ]],
                [L.rStake, L.rStake * 0.88, L.rStake * 0.72],
                lodSeg(10, 6), lodSeg(7, 5), { capEnds: true }
            );
            const stakeMesh = makeMesh(`trellis_stake_r${rIdx + 1}_${sIdx + 1}`, stakeGeo, matStake);
            if (rIdx === 0 && sIdx === 1) markNamedPart(stakeMesh);
            trellisGroup.add(stakeMesh);
        }

        // 2 Horizontal Trellis Rails + Twine Lashing Collars
        const railLevels = [L.soilTopY + L.vineHeight * 0.40, L.soilTopY + L.vineHeight * 0.78];
        for (const [lIdx, ry] of railLevels.entries()) {
            makeStrutBetween(
                `trellis_rail_r${rIdx + 1}_${lIdx + 1}`,
                [-L.rowSpanX - 0.08, ry, rz + 0.022],
                [L.rowSpanX + 0.08, ry, rz + 0.022],
                0.021, matStake, { parent: trellisGroup, embed: 0.01 }
            );
            for (const [sIdx, sx] of stakeXs.entries()) {
                const knot = makeMesh(`twine_knot_r${rIdx + 1}_l${lIdx + 1}_${sIdx + 1}`, knotGeo, matTwine);
                knot.position.set(sx, ry, rz + 0.012);
                knot.rotation.z = (rand() - 0.5) * 0.16;
                trellisGroup.add(knot);
            }
        }

        // Climbing Sinuous Tomato Vines (2-3 per row)
        const vineAnchors = [-0.44, 0.04, 0.46];
        for (const [vIdx, vx] of vineAnchors.entries()) {
            const vinePts = [];
            const vineRads = [];
            const segs = 7;
            const vMaxH = L.vineHeight * (growthStage === 'sprouting' ? 0.72 : 0.90) * (0.92 + (vIdx % 2) * 0.09);
            const phase = rIdx * 2.1 + vIdx * 1.7;
            for (let k = 0; k <= segs; k++) {
                const t = k / segs;
                const ang = phase + t * Math.PI * 2.4;
                const px = vx + Math.sin(ang) * 0.09;
                const py = L.soilTopY - 0.04 + t * vMaxH;
                const pz = rz + Math.cos(ang) * 0.075;
                vinePts.push([px, py, pz]);
                vineRads.push(L.rVine * (1.12 - t * 0.58));
            }
            const vineGeo = makeTaperedTube(vinePts, vineRads, lodSeg(16, 10), lodSeg(7, 5), { capEnds: true });
            const vineMesh = makeMesh(`tomato_vine_stalk_r${rIdx + 1}_${vIdx + 1}`, vineGeo, matVine);
            if (rIdx === 0 && vIdx === 1) markNamedPart(vineMesh);
            trellisGroup.add(vineMesh);

            // Layered Cloud-Puff Foliage Clusters (front, back, top coverage)
            const leafSteps = growthStage === 'sprouting' ? [0.35, 0.68, 0.94] : [0.24, 0.48, 0.72, 0.94];
            for (const [lfIdx, lt] of leafSteps.entries()) {
                const pIdx = Math.min(segs, Math.round(lt * segs));
                const bp = vinePts[pIdx];
                const dirSign = (lfIdx + vIdx + rIdx) % 2 === 0 ? 1 : -1;
                const useLarge = lfIdx % 2 === 0;
                const leaf = makeMesh(
                    `vine_foliage_${++leafIdx}`,
                    useLarge ? leafPuffLargeGeo : leafPuffSmallGeo,
                    lfIdx % 2 === 0 ? matLeafLight : matLeafDark
                );
                leaf.position.set(
                    bp[0] + dirSign * 0.075,
                    bp[1] + 0.02,
                    bp[2] + (rIdx === 0 ? -0.05 : 0.05) * (lfIdx % 2 === 0 ? 1 : -1)
                );
                leaf.rotation.set((rand() - 0.5) * 0.26, rand() * Math.PI, (rand() - 0.5) * 0.24);
                trellisGroup.add(leaf);
            }

            // Blossoms on Upper Vine Nodes
            const blPt = vinePts[segs - 1];
            const blossom = makeMesh(`tomato_blossom_${++blossomIdx}`, blossomGeo, matBlossom);
            blossom.position.set(blPt[0] + 0.05, blPt[1] + 0.04, blPt[2] + 0.06);
            blossom.rotation.set(0.35, rand() * Math.PI, 0);
            trellisGroup.add(blossom);

            // Glossy Hanging Tomatoes (Fruiting & Harvest Ready stages)
            if (growthStage !== 'sprouting') {
                const fruitFracs = growthStage === 'harvest_ready' ? [0.32, 0.58, 0.80] : [0.42, 0.72];
                for (const [fIdx, ft] of fruitFracs.entries()) {
                    const pIdx = Math.min(segs - 1, Math.max(1, Math.round(ft * segs)));
                    const anchor = vinePts[pIdx];
                    const faceZ = rIdx === 1 || cropRows === 1 ? (fIdx % 2 === 0 ? 1 : -1) : (fIdx % 2 === 0 ? -1 : 1);
                    const fx = anchor[0] + ((fIdx + vIdx) % 2 === 0 ? 0.085 : -0.085);
                    const fy = anchor[1] - 0.065;
                    const fz = anchor[2] + faceZ * 0.115;

                    makeStrutBetween(
                        `tomato_stem_${tomatoIdx + 1}`,
                        anchor,
                        [fx, fy + L.rTomato * 0.62, fz],
                        0.008, matVine, { parent: trellisGroup, embed: 0.012 }
                    );

                    const isRipe = growthStage === 'harvest_ready' ? (fIdx !== 2) : (fIdx === 0);
                    const tom = makeMesh(`tomato_fruit_${++tomatoIdx}`, tomatoGeo, isRipe ? matTomatoRipe : matTomatoTurn);
                    tom.position.set(fx, fy, fz);
                    tom.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
                    if (tomatoIdx === 1) markNamedPart(tom);
                    trellisGroup.add(tom);

                    const cal = makeMesh(`tomato_calyx_${tomatoIdx}`, calyxGeo, matLeafDark);
                    cal.position.set(fx, fy + L.rTomato * 0.72, fz);
                    cal.rotation.y = rand() * Math.PI;
                    trellisGroup.add(cal);
                }
            }
        }
    }
    moundGeo.dispose();

    // 4. Optional Overhead Trellis Arch, Hanging Solar Lantern & Painted Variety Sign
    if (hasArchAndLantern) {
        const archY = L.trellisTopY + 0.04;
        if (cropRows === 2) {
            for (const sx of [-L.rowSpanX, L.rowSpanX]) {
                makeStrutBetween(
                    `trellis_arch_tie_${sx > 0 ? 'l' : 'r'}`,
                    [sx, archY - 0.04, rowZs[0] - 0.04],
                    [sx, archY - 0.04, rowZs[1] + 0.04],
                    0.024, matStake, { parent: trellisGroup, embed: 0.015 }
                );
            }
        }

        // Asymmetric Shepherd's Lantern Bracket on Right Front Post
        const armBaseX = L.rowSpanX;
        const armBaseZ = rowZs[rowZs.length - 1];
        const lanX = Math.min(0.76, armBaseX + 0.22);
        const lanZ = Math.min(0.68, armBaseZ + 0.24);
        const lanHookY = archY - 0.08;

        makeStrutBetween(
            'lantern_arm_bracket',
            [armBaseX, lanHookY, armBaseZ],
            [lanX, lanHookY + 0.04, lanZ],
            0.018, matIron, { parent: trellisGroup, embed: 0.025 }
        );
        makeStrutBetween(
            'lantern_arm_brace',
            [armBaseX, lanHookY - 0.22, armBaseZ],
            [(armBaseX + lanX) * 0.55, lanHookY + 0.01, (armBaseZ + lanZ) * 0.55],
            0.014, matIron, { parent: trellisGroup, embed: 0.02 }
        );
        makeStrutBetween(
            'lantern_hang_chain',
            [lanX, lanHookY + 0.04, lanZ],
            [lanX, lanHookY - 0.14, lanZ],
            0.009, matIron, { parent: trellisGroup, embed: 0.015 }
        );

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.072, 0.045], [0.028, 0.075], [0, 0.082]
        ], lodSeg(10, 6));
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.076, 0.006], [0.082, 0.032], [0, 0.036]
        ], lodSeg(10, 6));
        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.056, 0.004], [0.064, 0.068], [0.054, 0.132], [0, 0.136]
        ], lodSeg(10, 6));

        const lanBaseY = lanHookY - 0.34;
        const lanCap = markNamedPart(makeMesh('garden_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanBaseY + 0.155, lanZ);
        const lanCore = markNamedPart(makeMesh('garden_lantern_glow', lanCoreGeo, matLanternGlass, false));
        lanCore.position.set(lanX, lanBaseY + 0.028, lanZ);
        const lanBase = makeMesh('garden_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanBaseY, lanZ);
        trellisGroup.add(lanCap, lanCore, lanBase);
        lanCapGeo.dispose(); lanBaseGeo.dispose(); lanCoreGeo.dispose();

        // Painted Wooden Variety Marker Sign on Front-Left Bed Corner
        const signX = -0.58;
        const signZ = bedCenterZ + L.bedD * 0.5 - 0.18;
        makeStrutBetween(
            'variety_sign_peg',
            [signX, L.soilTopY - 0.08, signZ],
            [signX, L.soilTopY + 0.30, signZ],
            0.018, matTimber, { parent: trellisGroup, embed: 0.015 }
        );
        const signBoard = markNamedPart(makeMesh(
            'tomato_variety_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.18, 0.032, 0.008, 1, 2.5)),
            matTimber
        ));
        signBoard.position.set(signX, L.soilTopY + 0.34, signZ);
        signBoard.rotation.set(-0.18, 0.22, 0);
        trellisGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_tomato_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6ECDA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = pal.ripe;
            ctx2d.beginPath();
            ctx2d.arc(105, h * 0.52, 54, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#2E6F40';
            ctx2d.beginPath();
            ctx2d.ellipse(105, h * 0.52 - 48, 34, 14, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2E19';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.label, 330, h * 0.42, 280);
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillStyle = '#3B8C5A';
            ctx2d.fillText('TOMATOES', 330, h * 0.68, 280);
        }, { width: 512, height: 256, roughness: 0.55, metalness: 0.02 });

        mountSurfaceDecal('tomato_sign_face', signBoard, signDecalMat, [0.27, 0.14], {
            face: '+z', surfaceOffset: 0.005, parent: trellisGroup
        });
    }

    // 5. Harvest Basket with Picked Glossy Tomatoes (Harvest Ready Stage, clamped inside ±0.84 m)
    if (growthStage === 'harvest_ready') {
        const bx = 0.62;
        const bz = 0.74;
        const basketGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.18, 0.06], [0.20, 0.15], [0.185, 0.17], [0.155, 0.15], [0.13, 0.04], [0, 0.035]
        ], lodSeg(14, 8));
        const basket = markNamedPart(makeMesh('harvest_basket', basketGeo, matBasket));
        basket.position.set(bx, L.baseH - 0.01, bz);
        baseGroup.add(basket);
        basketGeo.dispose();

        const handlePts = [
            [bx - 0.17, L.baseH + 0.13, bz],
            [bx - 0.11, L.baseH + 0.30, bz],
            [bx, L.baseH + 0.34, bz],
            [bx + 0.11, L.baseH + 0.30, bz],
            [bx + 0.17, L.baseH + 0.13, bz]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.016, lodSeg(12, 8), lodSeg(6, 5), { capEnds: true });
        baseGroup.add(makeMesh('harvest_basket_handle', handleGeo, matBasket));

        for (const [pi, dx, dy, dz] of [[1, -0.055, 0.155, 0.02], [2, 0.06, 0.155, 0.03], [3, 0.0, 0.175, -0.05]]) {
            const pt = makeMesh(`picked_tomato_${pi}`, tomatoGeo, pi === 3 ? matTomatoTurn : matTomatoRipe);
            pt.position.set(bx + dx, L.baseH + dy, bz + dz);
            pt.rotation.set(0.2 * pi, pi, -0.15);
            baseGroup.add(pt);
        }
    }

    tomatoGeo.dispose();
    calyxGeo.dispose();
    blossomGeo.dispose();
    leafPuffLargeGeo.dispose();
    leafPuffSmallGeo.dispose();
    knotGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY, bedCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.trellisTopY + 0.06, bedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_tomato_plot_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trellisGroup, { name: 'col_tomato_vine_trellis', type: 'box', parentNode: animGroup, layer: 'foliage' });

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