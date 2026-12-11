// Asset: wooden_garden_arbor | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Miniature Diorama

export const meta = {
    id: 'wooden_garden_arbor',
    name: 'Wooden Garden Arbor',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.2,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['walkthrough_arch', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['garden', 'arbor', 'pergola', 'trellis', 'wood', 'vines', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cedar_rose',
            options: ['cedar_rose', 'whitewash_wisteria', 'weathered_ivy']
        },
        archWidth: {
            type: 'number',
            group: 'proportion',
            default: 2.2,
            min: 1.8,
            max: 2.8,
            step: 0.2
        },
        archStyle: {
            type: 'select',
            group: 'structure',
            default: 'curved_arch',
            options: ['curved_arch', 'flat_pergola', 'peaked_gable']
        },
        vineDensity: {
            type: 'select',
            group: 'structure',
            default: 'lush',
            options: ['lush', 'light', 'bare']
        },
        hasPlantersAndLantern: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cedar Rose Arbor',
            values: {
                colorway: 'cedar_rose',
                archWidth: 2.2,
                archStyle: 'curved_arch',
                vineDensity: 'lush',
                hasPlantersAndLantern: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Bare Pergola',
            values: {
                colorway: 'weathered_ivy',
                archWidth: 1.8,
                archStyle: 'flat_pergola',
                vineDensity: 'bare',
                hasPlantersAndLantern: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Wisteria Arch',
            values: {
                colorway: 'whitewash_wisteria',
                archWidth: 2.8,
                archStyle: 'curved_arch',
                vineDensity: 'lush',
                hasPlantersAndLantern: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Lantern Lit Gable Arbor',
            values: {
                colorway: 'cedar_rose',
                archWidth: 2.4,
                archStyle: 'peaked_gable',
                vineDensity: 'light',
                hasPlantersAndLantern: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Wide Whitewash Pergola',
            values: {
                colorway: 'whitewash_wisteria',
                archWidth: 2.6,
                archStyle: 'flat_pergola',
                vineDensity: 'light',
                hasPlantersAndLantern: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'garden_stone_bench',
        'wooden_picket_fence_gate',
        'terracotta_herb_planter',
        'wrought_iron_garden_lamp'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_rose', 'whitewash_wisteria', 'weathered_ivy'], 'cedar_rose');
    const archWidth = clamp(options.archWidth, 1.8, 2.8, 2.2);
    const archStyle = pick(options.archStyle, ['curved_arch', 'flat_pergola', 'peaked_gable'], 'curved_arch');
    const vineDensity = pick(options.vineDensity, ['lush', 'light', 'bare'], 'lush');
    const hasPlantersAndLantern = options.hasPlantersAndLantern !== undefined ? Boolean(options.hasPlantersAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        archWidth,
        archStyle,
        vineDensity,
        hasPlantersAndLantern,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_rose: {
            wood: '#9C6B3F',
            woodTrim: '#6E4726',
            stone: '#7E8690',
            walkway: '#C7B89E',
            foliage: '#4C9B43',
            foliageDark: '#2E6F40',
            blossom: '#E85D75',
            iron: '#3A414A',
            glow: '#FF9E2C'
        },
        whitewash_wisteria: {
            wood: '#EFE7DA',
            woodTrim: '#C9BCA8',
            stone: '#878E99',
            walkway: '#D5CBB8',
            foliage: '#56A846',
            foliageDark: '#367A48',
            blossom: '#9B6EE6',
            iron: '#454C56',
            glow: '#FFBE55'
        },
        weathered_ivy: {
            wood: '#7E6B58',
            woodTrim: '#57483A',
            stone: '#6D767E',
            walkway: '#B3A793',
            foliage: '#3F8E47',
            foliageDark: '#265E38',
            blossom: '#F2C94C',
            iron: '#343A42',
            glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_rose;

    const frameW = archWidth * S;
    const frameD = 1.24 * S;
    const postH = 2.25 * S;
    const postW = 0.16 * S;
    const planterW = 0.44 * S;
    const planterOutSpan = hasPlantersAndLantern ? planterW + 0.14 * S : 0.16 * S;
    const archRise = archStyle === 'curved_arch' ? 0.58 * S : (archStyle === 'peaked_gable' ? 0.62 * S : 0.14 * S);

    const L = strictLayout({
        S,
        plinthW: frameW + planterOutSpan * 2 + 0.36 * S,
        plinthH: 0.16 * S,
        plinthD: frameD + 0.78 * S,
        frameW,
        frameD,
        halfSpan: frameW * 0.5,
        halfD: frameD * 0.5,
        postH,
        postW,
        footH: 0.22 * S,
        footW: 0.26 * S,
        archRise,
        purlinOverhangZ: 0.22 * S,
        planterW,
        planterH: 0.52 * S,
        planterD: frameD + 0.18 * S,
        smooth: roleProfile ? clamp(roleProfile.smoothness, 2.25, 2.6, 2.45) : 2.45
    });

    const matWood = makeMat('mat_arbor_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matWoodTrim = makeMat('mat_arbor_wood_trim', 'secondary_trim', {
        color: pal.woodTrim,
        roughness: 0.70,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matStone = makeMat('mat_arbor_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matWalkway = makeMat('mat_arbor_walkway', 'stone_mineral', {
        color: pal.walkway,
        roughness: 0.86,
        metalness: 0.01
    });
    const matSoil = makeMat('mat_arbor_soil', 'stone_mineral', {
        color: '#4F3826',
        roughness: 0.92,
        metalness: 0.0
    });
    const matFoliage = makeMat('mat_arbor_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.78,
        metalness: 0.02
    });
    const matFoliageDark = makeMat('mat_arbor_foliage_dark', 'primary_surface', {
        color: pal.foliageDark,
        roughness: 0.80,
        metalness: 0.02
    });
    const matBlossom = makeMat('mat_arbor_blossom', 'cloth_accent', {
        color: pal.blossom,
        roughness: 0.44,
        metalness: 0.04
    });
    const matIron = makeMat('mat_arbor_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_arbor_lantern_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.05,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_rose;
        if (matByName.mat_arbor_wood) matByName.mat_arbor_wood.color.set(p.wood);
        if (matByName.mat_arbor_wood_trim) matByName.mat_arbor_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_arbor_stone) matByName.mat_arbor_stone.color.set(p.stone);
        if (matByName.mat_arbor_walkway) matByName.mat_arbor_walkway.color.set(p.walkway);
        if (matByName.mat_arbor_foliage) matByName.mat_arbor_foliage.color.set(p.foliage);
        if (matByName.mat_arbor_foliage_dark) matByName.mat_arbor_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_arbor_blossom) matByName.mat_arbor_blossom.color.set(p.blossom);
        if (matByName.mat_arbor_iron) matByName.mat_arbor_iron.color.set(p.iron);
        if (matByName.mat_arbor_lantern_glow) {
            matByName.mat_arbor_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_arbor_lantern_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_arbor_lantern_glow, p.glow, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'arbor_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, L.smooth),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const walkPadH = 0.035 * S;
    const walkPad = makeMesh(
        'arbor_walkway_pad',
        makeRoundedBox(L.frameW - 0.22 * S, walkPadH, L.plinthD - 0.14 * S, 0.015 * S, 2, 2.5),
        matWalkway
    );
    walkPad.position.set(0, L.plinthH + walkPadH * 0.5 - 0.012 * S, 0);
    animGroup.add(walkPad);

    const stepStoneY = L.plinthH + walkPadH - 0.008 * S;
    for (const [si, sx, sz, sw, sd, rotY] of [
        [1, -0.06 * S, 0.56 * S, 0.72 * S, 0.36 * S, 0.05],
        [2, 0.08 * S, 0.0, 0.78 * S, 0.40 * S, -0.04],
        [3, -0.05 * S, -0.56 * S, 0.70 * S, 0.36 * S, 0.03]
    ]) {
        const stone = makeMesh(
            `arbor_step_stone_${si}`,
            makeRoundedBox(sw, 0.042 * S, sd, 0.018 * S, 2, 2.4),
            matStone
        );
        stone.position.set(sx, stepStoneY + 0.012 * S, sz);
        stone.rotation.y = rotY;
        animGroup.add(stone);
    }

    const baseTopY = L.plinthH - 0.015 * S;
    const postBaseY = baseTopY + L.footH - 0.03 * S;
    const postTopY = postBaseY + L.postH;

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.03 * S, 2, 2.5, 0.90));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.025 * S, 2, L.smooth, 0.96));
    const collarGeo = makeRoundedBox(L.postW + 0.045 * S, 0.08 * S, L.postW + 0.045 * S, 0.015 * S, 1, 2.5);
    const capGeo = makeRoundedBox(L.postW + 0.055 * S, 0.09 * S, L.postW + 0.055 * S, 0.018 * S, 1, 2.5);
    const rBolt = 0.016 * S;
    const boltGeo = makeSmoothBlob(rBolt, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 0.75 });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const px = sx * L.halfSpan;
            const pz = sz * L.halfD;

            const foot = makeMesh(`post_footing_${sideTag}_${fbTag}`, footGeo, matStone);
            foot.position.set(px, baseTopY + L.footH * 0.5, pz);
            animGroup.add(foot);

            const post = markNamedPart(makeMesh(`arbor_post_${sideTag}_${fbTag}`, postGeo, matWood));
            post.position.set(px, postBaseY + L.postH * 0.5, pz);
            animGroup.add(post);

            const collar = makeMesh(`post_collar_${sideTag}_${fbTag}`, collarGeo, matIron);
            collar.position.set(px, postBaseY + 0.06 * S, pz);
            animGroup.add(collar);

            const cap = makeMesh(`post_cap_${sideTag}_${fbTag}`, capGeo, matWoodTrim);
            cap.position.set(px, postTopY - 0.04 * S, pz);
            animGroup.add(cap);

            const bolt = makeMesh(`post_bolt_${sideTag}_${fbTag}`, boltGeo, matIron);
            bolt.position.set(px, postBaseY + 0.06 * S, pz + sz * (L.postW * 0.5 + 0.022 * S));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    boltGeo.dispose();

    const trellisSpanD = L.frameD - L.postW * 0.55;
    const sideRailGeo = makeRoundedBox(0.08 * S, 0.09 * S, trellisSpanD, 0.018 * S, 1, 2.5);
    const railLowY = postBaseY + 0.28 * S;
    const railHighY = postTopY - 0.20 * S;
    const trellisH = railHighY - railLowY + 0.04 * S;
    const vertSlatGeo = makeRoundedBox(0.032 * S, trellisH, 0.048 * S, 0.008 * S, 1, 2.5);
    const horizSlatGeo = makeRoundedBox(0.032 * S, 0.046 * S, trellisSpanD - 0.04 * S, 0.008 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfSpan;

        const railBot = markNamedPart(makeMesh(`side_rail_bot_${sideTag}`, sideRailGeo, matWoodTrim));
        railBot.position.set(px, railLowY, 0);
        const railTop = markNamedPart(makeMesh(`side_rail_top_${sideTag}`, sideRailGeo, matWoodTrim));
        railTop.position.set(px, railHighY, 0);
        animGroup.add(railBot, railTop);

        const vertCount = 4;
        for (let vi = 0; vi < vertCount; vi++) {
            const frac = (vi + 1) / (vertCount + 1) - 0.5;
            const vz = frac * (L.frameD - L.postW * 1.15);
            const slatV = makeMesh(`trellis_vert_${sideTag}_${vi + 1}`, vertSlatGeo, matWood);
            slatV.position.set(px + sx * 0.018 * S, (railLowY + railHighY) * 0.5, vz);
            animGroup.add(slatV);
        }

        const horizCount = 4;
        for (let hi = 0; hi < horizCount; hi++) {
            const frac = (hi + 1) / (horizCount + 1);
            const hy = railLowY + frac * (railHighY - railLowY);
            const slatH = makeMesh(`trellis_horiz_${sideTag}_${hi + 1}`, horizSlatGeo, matWood);
            slatH.position.set(px - sx * 0.018 * S, hy, 0);
            animGroup.add(slatH);
        }

        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `knee_brace_${sideTag}_${fbTag}`,
                [px, postTopY - 0.42 * S, sz * L.halfD],
                [px - sx * 0.36 * S, postTopY - 0.04 * S, sz * L.halfD],
                0.036 * S,
                matWoodTrim,
                { parent: animGroup, embed: 0.025 * S }
            );
        }
    }
    sideRailGeo.dispose();
    vertSlatGeo.dispose();
    horizSlatGeo.dispose();

    const evalCrownY = (x) => {
        const u = clamp((x + L.halfSpan) / Math.max(0.01, L.frameW), 0, 1, 0.5);
        if (archStyle === 'curved_arch') {
            return postTopY + L.archRise * Math.sin(u * Math.PI);
        }
        if (archStyle === 'peaked_gable') {
            return postTopY + L.archRise * (1 - Math.abs(u * 2 - 1));
        }
        return postTopY + 0.08 * S;
    };

    let crownTopY = postTopY + L.archRise + 0.14 * S;

    if (archStyle === 'curved_arch') {
        const archPts = [];
        const samples = 14;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const ax = -L.halfSpan - 0.04 * S + t * (L.frameW + 0.08 * S);
            const ay = postTopY - 0.04 * S + L.archRise * Math.sin(t * Math.PI);
            archPts.push([ax, ay, 0]);
        }
        const archGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(archPts, 0.078 * S, 22, 8, {
                profile: 'rect',
                aspect: 1.25,
                normalHint: [0, 0, 1],
                capEnds: true
            })
        );
        for (const sz of [-1, 1]) {
            const rib = markNamedPart(makeMesh(`arbor_arch_rib_${sz > 0 ? 'f' : 'b'}`, archGeo, matWood));
            rib.position.set(0, 0, sz * L.halfD);
            animGroup.add(rib);
        }
        archGeo.dispose();

        const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.028 * S, 2, 2.45, 1.12));
        for (const sz of [-1, 1]) {
            const keystone = makeMesh(`arbor_keystone_${sz > 0 ? 'f' : 'b'}`, keyGeo, matWoodTrim);
            keystone.position.set(0, postTopY + L.archRise, sz * L.halfD);
            animGroup.add(keystone);
        }
        keyGeo.dispose();
        crownTopY = postTopY + L.archRise + 0.16 * S;
    } else if (archStyle === 'flat_pergola') {
        const beamHalfW = L.halfSpan + 0.42 * S;
        const beamH = 0.20 * S;
        const beamPts = [
            [-beamHalfW, 0.02 * S],
            [-beamHalfW + 0.14 * S, -beamH * 0.5],
            [beamHalfW - 0.14 * S, -beamH * 0.5],
            [beamHalfW, 0.02 * S],
            [beamHalfW, beamH * 0.5],
            [-beamHalfW, beamH * 0.5]
        ];
        const beamGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(beamPts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.018 * S })
        );
        for (const sz of [-1, 1]) {
            const beam = markNamedPart(makeMesh(`pergola_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matWood));
            beam.position.set(0, postTopY + 0.04 * S, sz * L.halfD);
            animGroup.add(beam);
        }
        beamGeo.dispose();
        crownTopY = postTopY + 0.22 * S;
    } else {
        const peakY = postTopY + L.archRise;
        const rafterOverX = 0.26 * S;
        const rafterDropY = (rafterOverX / L.halfSpan) * L.archRise;
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            for (const sx of [-1, 1]) {
                const sideTag = sx > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `gable_rafter_${sideTag}_${fbTag}`,
                    [sx * (L.halfSpan + rafterOverX), postTopY - rafterDropY, sz * L.halfD],
                    [0, peakY, sz * L.halfD],
                    0.068 * S,
                    matWood,
                    { parent: animGroup, embed: 0.03 * S }
                );
            }
            const tie = makeMesh(
                `gable_collar_tie_${fbTag}`,
                makeRoundedBox(L.frameW * 0.58, 0.09 * S, 0.10 * S, 0.018 * S, 1, 2.5),
                matWoodTrim
            );
            tie.position.set(0, postTopY + L.archRise * 0.42, sz * L.halfD);
            animGroup.add(tie);

            const kingPost = makeMesh(
                `gable_king_post_${fbTag}`,
                makeRoundedBox(0.11 * S, L.archRise * 0.62, 0.11 * S, 0.02 * S, 1, 2.5),
                matWoodTrim
            );
            kingPost.position.set(0, postTopY + L.archRise * 0.70, sz * L.halfD);
            animGroup.add(kingPost);
        }

        const ridgeFinial = markNamedPart(makeMesh(
            'gable_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.frameD + L.purlinOverhangZ * 2.2, 0.024 * S, 2, 2.5)),
            matWoodTrim
        ));
        ridgeFinial.position.set(0, peakY + 0.05 * S, 0);
        animGroup.add(ridgeFinial);
        crownTopY = peakY + 0.15 * S;
    }

    const purlinCount = archWidth >= 2.5 ? 9 : 7;
    const purlinLenZ = L.frameD + L.purlinOverhangZ * 2;
    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.075 * S, purlinLenZ, 0.016 * S, 1, 2.5));
    const purlinSpanX = archStyle === 'flat_pergola' ? L.halfSpan + 0.24 * S : L.halfSpan - 0.06 * S;
    for (let pi = 0; pi < purlinCount; pi++) {
        const frac = purlinCount > 1 ? pi / (purlinCount - 1) : 0.5;
        const px = -purlinSpanX + frac * purlinSpanX * 2;
        if (archStyle === 'peaked_gable' && Math.abs(px) < 0.12 * S) continue;
        const py = evalCrownY(px) + 0.058 * S;
        const purlin = makeMesh(`arbor_purlin_${pi + 1}`, purlinGeo, matWoodTrim);
        purlin.position.set(px, py, 0);
        if (archStyle === 'curved_arch') {
            const slope = Math.cos(clamp((px + L.halfSpan) / L.frameW, 0, 1, 0.5) * Math.PI) * (L.archRise * Math.PI / L.frameW);
            purlin.rotation.z = Math.atan(slope);
        } else if (archStyle === 'peaked_gable') {
            const slopeAngle = Math.atan2(L.archRise, L.halfSpan);
            purlin.rotation.z = px >= 0 ? -slopeAngle : slopeAngle;
        }
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    const plaqueY = archStyle === 'flat_pergola'
        ? postTopY + 0.04 * S
        : (archStyle === 'peaked_gable' ? postTopY + L.archRise * 0.42 : postTopY + L.archRise);
    const plaqueMesh = markNamedPart(makeMesh(
        'arbor_crest_plaque',
        makeRoundedBox(0.46 * S, 0.28 * S, 0.06 * S, 0.018 * S, 2, 2.5),
        matWoodTrim
    ));
    plaqueMesh.position.set(0, plaqueY, L.halfD + 0.11 * S);
    animGroup.add(plaqueMesh);

    const crestMat = makeCanvasDecal('mat_arbor_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.woodTrim,
            primaryColor: '#F3DFB8',
            accentColor: pal.blossom
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('arbor_crest_decal', plaqueMesh, crestMat, [0.36 * S, 0.21 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    if (vineDensity !== 'bare') {
        const isLush = vineDensity === 'lush';
        const vinePaths = [
            {
                name: 'vine_stem_main_l',
                radii: [0.036 * S, 0.030 * S, 0.025 * S, 0.022 * S, 0.016 * S],
                pts: [
                    [L.halfSpan + 0.05 * S, postBaseY + 0.12 * S, L.halfD + 0.06 * S],
                    [L.halfSpan + 0.10 * S, postBaseY + L.postH * 0.36, L.halfD - 0.14 * S],
                    [L.halfSpan + 0.08 * S, postBaseY + L.postH * 0.72, L.halfD + 0.09 * S],
                    [L.halfSpan * 0.62, evalCrownY(L.halfSpan * 0.62) + 0.09 * S, L.halfD + 0.08 * S],
                    [0.08 * S, evalCrownY(0.08 * S) + 0.11 * S, L.halfD - 0.12 * S]
                ]
            },
            {
                name: 'vine_stem_crown_r',
                radii: [0.028 * S, 0.024 * S, 0.019 * S, 0.014 * S],
                pts: [
                    [-L.halfSpan - 0.06 * S, postBaseY + L.postH * 0.45, -L.halfD + 0.08 * S],
                    [-L.halfSpan - 0.08 * S, postBaseY + L.postH * 0.85, -L.halfD * 0.35],
                    [-L.halfSpan * 0.45, evalCrownY(-L.halfSpan * 0.45) + 0.10 * S, -0.05 * S],
                    [0.14 * S, evalCrownY(0.14 * S) + 0.12 * S, 0.18 * S]
                ]
            }
        ];
        if (isLush) {
            vinePaths.push({
                name: 'vine_stem_back_l',
                radii: [0.032 * S, 0.026 * S, 0.020 * S, 0.014 * S],
                pts: [
                    [L.halfSpan + 0.07 * S, postBaseY + 0.18 * S, -L.halfD - 0.04 * S],
                    [L.halfSpan + 0.09 * S, postBaseY + L.postH * 0.56, -L.halfD * 0.40],
                    [L.halfSpan * 0.85, evalCrownY(L.halfSpan * 0.85) + 0.09 * S, -L.halfD * 0.75],
                    [L.halfSpan * 0.15, evalCrownY(L.halfSpan * 0.15) + 0.11 * S, -L.halfD + 0.06 * S]
                ]
            });
        }

        for (const vp of vinePaths) {
            const vGeo = makeTaperedTube(vp.pts, vp.radii, 18, 6, { profile: 'round', capEnds: true });
            animGroup.add(markNamedPart(makeMesh(vp.name, vGeo, matFoliageDark)));
        }

        const rLeaf = 0.21 * S;
        const leafGeo = makeSmoothBlob(rLeaf, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.08 });
        const rBlossom = 0.068 * S;
        const blossomGeo = makeSmoothBlob(rBlossom, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });

        const clusters = [
            [L.halfSpan + 0.08 * S, postBaseY + L.postH * 0.42, L.halfD + 0.08 * S, 0.85, true],
            [L.halfSpan + 0.07 * S, postBaseY + L.postH * 0.78, L.halfD + 0.06 * S, 1.05, true],
            [L.halfSpan * 0.72, evalCrownY(L.halfSpan * 0.72) + 0.10 * S, L.halfD + 0.04 * S, 1.12, true],
            [L.halfSpan * 0.32, evalCrownY(L.halfSpan * 0.32) + 0.13 * S, L.halfD - 0.12 * S, 1.08, false],
            [-L.halfSpan * 0.28, evalCrownY(-L.halfSpan * 0.28) + 0.12 * S, -0.06 * S, 0.96, true],
            [-L.halfSpan - 0.07 * S, postBaseY + L.postH * 0.84, -L.halfD * 0.35, 0.88, false]
        ];
        if (isLush) {
            clusters.push(
                [L.halfSpan + 0.09 * S, postBaseY + L.postH * 0.22, L.halfD - 0.10 * S, 0.82, false],
                [L.halfSpan + 0.09 * S, postBaseY + L.postH * 0.60, -L.halfD * 0.36, 0.98, true],
                [L.halfSpan * 0.84, evalCrownY(L.halfSpan * 0.84) + 0.11 * S, -L.halfD * 0.70, 1.02, true],
                [L.halfSpan * 0.16, evalCrownY(L.halfSpan * 0.16) + 0.13 * S, -L.halfD + 0.08 * S, 0.95, false],
                [-L.halfSpan * 0.65, evalCrownY(-L.halfSpan * 0.65) + 0.10 * S, -L.halfD * 0.55, 0.84, true],
                [-0.08 * S, evalCrownY(-0.08 * S) + 0.15 * S, 0.22 * S, 0.92, true]
            );
        }

        clusters.forEach(([cx, cy, cz, sc, hasBloom], idx) => {
            const leaf = makeMesh(`vine_leaf_cluster_${idx + 1}`, leafGeo, idx % 3 === 0 ? matFoliageDark : matFoliage);
            leaf.position.set(cx, cy, cz);
            leaf.scale.setScalar(sc);
            leaf.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(leaf);

            if (hasBloom) {
                const bloom = makeMesh(`vine_blossom_${idx + 1}`, blossomGeo, matBlossom);
                bloom.position.set(cx + (cx >= 0 ? 0.06 * S : -0.06 * S), cy + 0.07 * S, cz + (cz >= 0 ? 0.10 * S : -0.10 * S));
                bloom.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
                animGroup.add(bloom);
            }
        });

        leafGeo.dispose();
        blossomGeo.dispose();
    }

    if (hasPlantersAndLantern) {
        const planterBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planterW, L.planterH, L.planterD, 0.032 * S, 2, 2.45, 1.06));
        const planterRimGeo = makeRoundedBox(L.planterW + 0.07 * S, 0.075 * S, L.planterD + 0.07 * S, 0.02 * S, 1, 2.5);
        const soilGeo = makeRoundedBox(L.planterW - 0.05 * S, 0.08 * S, L.planterD - 0.05 * S, 0.02 * S, 1, 2.5);
        const shrubGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.15 });
        const planterBloomGeo = makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.15, scaleY: 0.72 });

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const maxPlanterX = L.plinthW * 0.5 - L.planterW * 0.5 - 0.08 * S;
            const px = sx * Math.min(L.halfSpan + L.postW * 0.5 + L.planterW * 0.5 + 0.03 * S, maxPlanterX);
            const py = baseTopY + L.planterH * 0.5;

            const pBox = markNamedPart(makeMesh(`planter_box_${sideTag}`, planterBodyGeo, matWood));
            pBox.position.set(px, py, 0);
            const pRim = makeMesh(`planter_rim_${sideTag}`, planterRimGeo, matWoodTrim);
            pRim.position.set(px, baseTopY + L.planterH - 0.02 * S, 0);
            const pSoil = makeMesh(`planter_soil_${sideTag}`, soilGeo, matSoil);
            pSoil.position.set(px, baseTopY + L.planterH - 0.03 * S, 0);
            animGroup.add(pBox, pRim, pSoil);

            for (const [bi, dz] of [[1, -0.34 * S], [2, 0.02 * S], [3, 0.36 * S]]) {
                const shrub = makeMesh(`planter_bush_${sideTag}_${bi}`, shrubGeo, bi === 2 ? matFoliage : matFoliageDark);
                shrub.position.set(px, baseTopY + L.planterH + 0.10 * S, dz);
                shrub.rotation.y = rand() * Math.PI * 2;
                animGroup.add(shrub);

                const flower = makeMesh(`planter_blossom_${sideTag}_${bi}`, planterBloomGeo, matBlossom);
                flower.position.set(px + sx * 0.04 * S, baseTopY + L.planterH + 0.22 * S, dz + 0.04 * S);
                animGroup.add(flower);
            }
        }
        planterBodyGeo.dispose();
        planterRimGeo.dispose();
        soilGeo.dispose();
        shrubGeo.dispose();
        planterBloomGeo.dispose();

        const lanPostX = -L.halfSpan;
        const lanBracketY = postTopY - 0.22 * S;
        const lanHookZ = L.halfD + 0.34 * S;
        makeStrutBetween(
            'arbor_lantern_arm',
            [lanPostX, lanBracketY, L.halfD + 0.04 * S],
            [lanPostX, lanBracketY + 0.04 * S, lanHookZ],
            0.018 * S,
            matIron,
            { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            'arbor_lantern_brace',
            [lanPostX, lanBracketY - 0.22 * S, L.halfD + 0.04 * S],
            [lanPostX, lanBracketY + 0.02 * S, lanHookZ - 0.10 * S],
            0.014 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'arbor_lantern_chain',
            [lanPostX, lanBracketY + 0.04 * S, lanHookZ],
            [lanPostX, lanBracketY - 0.16 * S, lanHookZ],
            0.010 * S,
            matIron,
            { parent: animGroup, embed: 0.015 * S }
        );

        const lanCenterY = lanBracketY - 0.30 * S;
        const lanternCapGeo = makeLatheProfile([
            [0, 0.13 * S],
            [0.032 * S, 0.12 * S],
            [0.115 * S, 0.06 * S],
            [0.125 * S, 0.04 * S],
            [0.088 * S, 0.04 * S],
            [0.088 * S, -0.09 * S],
            [0.105 * S, -0.11 * S],
            [0.04 * S, -0.14 * S],
            [0, -0.15 * S]
        ], 8);
        const lanternFrame = markNamedPart(makeMesh('arbor_lantern_housing', lanternCapGeo, matIron));
        lanternFrame.position.set(lanPostX, lanCenterY, lanHookZ);
        animGroup.add(lanternFrame);

        const lanternCore = markNamedPart(makeMesh(
            'arbor_lantern_glass',
            makeRoundedBox(0.135 * S, 0.155 * S, 0.135 * S, 0.028 * S, 2, 2.5),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(lanPostX, lanCenterY - 0.02 * S, lanHookZ);
        animGroup.add(lanternCore);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.halfD + 0.38 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.halfSpan, postTopY - 0.35 * S, L.halfD + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_arbor_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const sideHalfW = hasPlantersAndLantern ? (L.postW + L.planterW) * 0.5 + 0.04 * S : L.footW * 0.5;
    const sideCenterOffset = hasPlantersAndLantern ? L.halfSpan + L.planterW * 0.5 : L.halfSpan;
    addCollider({
        name: 'col_arbor_side_l',
        type: 'box',
        parentNode: animGroup,
        center: [sideCenterOffset, L.plinthH + L.postH * 0.5, 0],
        halfExtents: [sideHalfW, L.postH * 0.5, L.frameD * 0.5 + 0.10 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arbor_side_r',
        type: 'box',
        parentNode: animGroup,
        center: [-sideCenterOffset, L.plinthH + L.postH * 0.5, 0],
        halfExtents: [sideHalfW, L.postH * 0.5, L.frameD * 0.5 + 0.10 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arbor_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, postTopY + L.archRise * 0.5, 0],
        halfExtents: [L.halfSpan + 0.25 * S, L.archRise * 0.5 + 0.12 * S, L.frameD * 0.5 + L.purlinOverhangZ],
        layer: 'architecture'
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