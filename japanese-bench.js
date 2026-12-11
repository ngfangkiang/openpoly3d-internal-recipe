// Asset: japanese_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese tea-house bench (koshikake) with hinoki slats, mosen runner, optional koshi backrest & andon lantern.

export const meta = {
    id: 'japanese_bench',
    name: 'Japanese Tea-House Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.98,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_bench', 'surface_placement', 'cozy_tea_rest'],
    sceneTags: ['bench', 'japanese', 'wood', 'furniture', 'interior', 'tea_house', 'zen', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_crimson', options: ['hinoki_crimson', 'charred_sugi', 'bamboo_matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasLanternProp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Tea-House Bench',
            values: { colorway: 'hinoki_crimson', accentColor: '', widthSpan: 1.50, hasBackrest: true, hasLanternProp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Engawa Stool',
            values: { colorway: 'bamboo_matcha', accentColor: '', widthSpan: 1.15, hasBackrest: false, hasLanternProp: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Yakisugi Pavilion Bench',
            values: { colorway: 'charred_sugi', accentColor: '', widthSpan: 1.85, hasBackrest: true, hasLanternProp: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Andon Glow',
            values: { colorway: 'hinoki_crimson', accentColor: '#FF9E2C', widthSpan: 1.65, hasBackrest: true, hasLanternProp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Backless Garden Bench',
            values: { colorway: 'charred_sugi', accentColor: '#00E5FF', widthSpan: 1.45, hasBackrest: false, hasLanternProp: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['japanese_stone_lantern', 'japanese_low_tea_table', 'tatami_floor_cushion', 'shoji_folding_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFlaredRoof,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_crimson', 'charred_sugi', 'bamboo_matcha'], 'hinoki_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasLanternProp = options.hasLanternProp !== undefined ? Boolean(options.hasLanternProp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasLanternProp, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hinoki_crimson: {
            wood: '#B4824E',
            darkWood: '#5D3A22',
            cloth: '#B8303D',
            clothTrim: '#D9A74A',
            brass: '#D4A24C',
            iron: '#363C44',
            ceramic: '#3B7A57',
            tea: '#5CA349',
            washi: '#FFF3DA',
            glow: '#FF9E2C'
        },
        charred_sugi: {
            wood: '#453D37',
            darkWood: '#2A2522',
            cloth: '#2F4F7F',
            clothTrim: '#C9A25B',
            brass: '#C69C5A',
            iron: '#282D34',
            ceramic: '#6BA292',
            tea: '#4F8F46',
            washi: '#F8EED8',
            glow: '#FFB347'
        },
        bamboo_matcha: {
            wood: '#C8A35E',
            darkWood: '#6E502E',
            cloth: '#4D7B47',
            clothTrim: '#E2C275',
            brass: '#D9B056',
            iron: '#3B4047',
            ceramic: '#B55B3E',
            tea: '#5EA14A',
            washi: '#FFF7E4',
            glow: '#FFCA52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.56 * S,
        seatH: 0.43 * S,
        seatThick: 0.044 * S,
        cushionH: 0.036 * S,
        seatTopY: (0.43 + 0.032) * S,
        apronH: 0.095 * S,
        legH: 0.395 * S,
        legW: 0.056 * S,
        legInsetX: 0.13 * S,
        legInsetZ: 0.068 * S,
        runnerH: 0.044 * S,
        runnerY: 0.052 * S,
        backH: 0.44 * S,
        backTopY: (0.43 + 0.44) * S,
        armH: 0.21 * S,
        rMedallion: 0.068 * S,
        rCupTop: 0.038 * S,
        rCupBot: 0.024 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_bench_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.66, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_bench_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matClothTrim = makeMat('mat_bench_cloth_trim', 'cloth_accent', {
        color: pal.clothTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_bench_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matTea = makeMat('mat_bench_tea', 'primary_surface', {
        color: pal.tea, roughness: 0.12, metalness: 0.04
    });
    const matWashi = makeMat('mat_bench_washi', 'emissive_core', {
        color: pal.washi, roughness: 0.58, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bench_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.darkWood,
            primaryColor: pal.brass,
            accentColor: pal.cloth,
            transparentBg: false
        });
    }, {
        size: 256, roughness: 0.38, metalness: 0.25, clipCircle: true, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_dark_wood) matByName.mat_bench_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bench_cloth) matByName.mat_bench_cloth.color.set(p.cloth);
        if (matByName.mat_bench_cloth_trim) matByName.mat_bench_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_ceramic) matByName.mat_bench_ceramic.color.set(p.ceramic);
        if (matByName.mat_bench_washi) {
            matByName.mat_bench_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_bench_washi, g, 0.18);
            setNightEmissive(matByName.mat_bench_washi, g, 1.45);
        }
    });

    const seatGroup = makeGroup('bench_seat_assembly');
    animGroup.add(seatGroup);

    // 1. Seat Perimeter Frame (Front, Rear, Left & Right End-Caps)
    const seatCenterY = L.seatH - L.seatThick * 0.5;
    const railDepth = 0.055 * S;
    const innerSpanW = L.benchW - 0.10 * S;
    const frontRail = markNamedPart(makeMesh(
        'bench_seat_rail_front',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.seatThick, railDepth, 0.014 * S, 2, L.smooth)),
        matDarkWood
    ));
    frontRail.position.set(0, seatCenterY, L.benchD * 0.5 - railDepth * 0.5);

    const rearRail = markNamedPart(makeMesh(
        'bench_seat_rail_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.seatThick, railDepth, 0.014 * S, 2, L.smooth)),
        matDarkWood
    ));
    rearRail.position.set(0, seatCenterY, -L.benchD * 0.5 + railDepth * 0.5);
    seatGroup.add(frontRail, rearRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endCap = markNamedPart(makeMesh(
            `bench_seat_end_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.seatThick + 0.008 * S, L.benchD + 0.012 * S, 0.015 * S, 2, L.smooth)),
            matDarkWood
        ));
        endCap.position.set(sgn * (L.benchW * 0.5 - 0.026 * S), seatCenterY + 0.002 * S, 0);
        seatGroup.add(endCap);
    }

    // 2. Five Hinoki Wooden Seat Slats (gentle organic tilt)
    const slatCount = 5;
    const innerSeatD = L.benchD - railDepth * 2 - 0.014 * S;
    const slatPitchZ = innerSeatD / slatCount;
    const slatD = slatPitchZ * 0.84;
    for (let i = 0; i < slatCount; i++) {
        const zPos = -innerSeatD * 0.5 + slatPitchZ * (i + 0.5);
        const slat = makeMesh(
            `bench_seat_slat_${i + 1}`,
            makeRoundedBox(innerSpanW + 0.02 * S, L.seatThick * 0.78, slatD, 0.010 * S, 2, L.smooth),
            matWood
        );
        slat.position.set(0, seatCenterY + 0.004 * S, zPos);
        slat.rotation.x = (rand() - 0.5) * 0.018;
        seatGroup.add(slat);
    }

    // 3. Woven Mosen Tea-House Cushion Runner + Draped Overhangs + Corner Knots
    const cushionW = hasLanternProp ? L.benchW * 0.56 : L.benchW * 0.74;
    const cushionX = hasLanternProp ? L.benchW * 0.14 : 0;
    const cushionD = L.benchD * 0.84;
    const cushionMain = markNamedPart(makeMesh(
        'bench_mosen_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.016 * S, 3, 2.2),
        matCloth
    ));
    cushionMain.position.set(cushionX, L.seatH + L.cushionH * 0.5 - 0.004 * S, 0.01 * S);
    seatGroup.add(cushionMain);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const trimBand = makeMesh(
            `bench_mosen_trim_${tag}`,
            makeRoundedBox(cushionW - 0.02 * S, 0.012 * S, 0.026 * S, 0.005 * S, 2, 2.3),
            matClothTrim
        );
        trimBand.position.set(cushionX, L.seatH + L.cushionH - 0.008 * S, 0.01 * S + sz * (cushionD * 0.5 - 0.028 * S));
        seatGroup.add(trimBand);
    }

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bolster = makeMesh(
            `bench_cushion_tie_${sideTag}`,
            makeRoundedBox(0.028 * S, 0.022 * S, cushionD * 0.88, 0.009 * S, 2, 2.3),
            matClothTrim
        );
        bolster.position.set(cushionX + sx * (cushionW * 0.5 - 0.014 * S), L.seatH + L.cushionH * 0.48, 0.01 * S);
        seatGroup.add(bolster);
    }

    // 4. Recessed Front & Rear Under-Seat Apron Panels (Both Front & Back 3/4 Detailed)
    const apronY = L.seatH - L.seatThick - L.apronH * 0.5 + 0.010 * S;
    const apronSpanW = L.benchW - L.legInsetX * 2 - 0.02 * S;
    const frontApron = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    frontApron.position.set(0, apronY, L.benchD * 0.5 - L.legInsetZ);

    const rearApron = markNamedPart(makeMesh(
        'bench_apron_rear',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearApron.position.set(0, apronY, -L.benchD * 0.5 + L.legInsetZ);
    seatGroup.add(frontApron, rearApron);

    // 5. Four Sculptural Timber Legs + Iron Foot Ferrules + Side Sled Runners + Brass Brackets
    const legGeo = makeRoundedBox(L.legW, L.legH, L.legW, 0.012 * S, { segments: 2, smoothness: L.smooth, taper: 1.14, taperAnchor: 'bottom' });
    const ferruleGeo = makeRoundedBox(L.legW * 1.12, 0.042 * S, L.legW * 1.12, 0.008 * S, 2, 2.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const lx = sx * (L.benchW * 0.5 - L.legInsetX);
        const fz = L.benchD * 0.5 - L.legInsetZ;
        const bz = -L.benchD * 0.5 + L.legInsetZ;

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz > 0 ? fz : bz;
            const leg = markNamedPart(makeMesh(`bench_leg_${sTag}_${zTag}`, legGeo, matDarkWood));
            leg.position.set(lx, L.legH * 0.5 + 0.008 * S, lz);

            const ferrule = makeMesh(`bench_foot_${sTag}_${zTag}`, ferruleGeo, matIron);
            ferrule.position.set(lx, 0.021 * S, lz);

            const bracket = makeMesh(`bench_bracket_${sTag}_${zTag}`, bracketGeo, matBrass);
            bracket.position.set(lx, apronY + 0.010 * S, lz + sz * (L.legW * 0.5 + 0.005 * S));

            seatGroup.add(leg, ferrule, bracket);
        }

        // Side sled runner connecting front & rear legs cleanly
        const runner = markNamedPart(makeMesh(
            `bench_runner_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 0.92, L.runnerH, L.benchD - 0.04 * S, 0.012 * S, 2, L.smooth)),
            matDarkWood
        ));
        runner.position.set(lx, L.runnerY, 0);
        seatGroup.add(runner);

        // Upper side apron connecting front & rear legs under seat
        makeStrutBetween(
            `bench_side_apron_${sTag}`,
            [lx, apronY, bz],
            [lx, apronY, fz],
            0.022 * S,
            matWood,
            { parent: seatGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    bracketGeo.dispose();

    // 6. Central Mortise-and-Tenon Longitudinal Stretcher + Exposed Kusabi Wedges
    const stretcherW = L.benchW - L.legInsetX * 2 + 0.14 * S;
    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_center',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherW, 0.046 * S, 0.068 * S, 0.010 * S, 2, L.smooth)),
        matWood
    ));
    stretcher.position.set(0, L.runnerY + 0.065 * S, 0);
    seatGroup.add(stretcher);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * (L.benchW * 0.5 - L.legInsetX);
        makeStrutBetween(
            `bench_mid_cross_${tag}`,
            [lx, L.runnerY + 0.065 * S, -L.benchD * 0.5 + L.legInsetZ],
            [lx, L.runnerY + 0.065 * S, L.benchD * 0.5 - L.legInsetZ],
            0.018 * S,
            matDarkWood,
            { parent: seatGroup, embed: 0.018 * S }
        );
        const wedge = makeMesh(
            `bench_tenon_wedge_${tag}`,
            makeRoundedBox(0.016 * S, 0.066 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        wedge.position.set(sx * (stretcherW * 0.5 - 0.022 * S), L.runnerY + 0.065 * S, 0);
        wedge.rotation.z = sx * 0.12;
        seatGroup.add(wedge);
    }

    // 7. Optional Traditional Koshi Lattice Backrest & Sculpted Armrests
    let backGroup = null;
    if (hasBackrest) {
        backGroup = makeGroup('bench_backrest_assembly');
        animGroup.add(backGroup);

        const backZ = -L.benchD * 0.5 + 0.046 * S;
        const postX = L.benchW * 0.5 - L.legInsetX;
        const postGeo = makeRoundedBox(0.048 * S, L.backH + 0.04 * S, 0.048 * S, 0.012 * S, 2, L.smooth);
        const finialGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.004 * S], [0.030 * S, 0.020 * S],
            [0.022 * S, 0.034 * S], [0.010 * S, 0.044 * S], [0, 0.048 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matDarkWood));
            post.position.set(sx * postX, L.seatH + L.backH * 0.5 - 0.012 * S, backZ);
            post.rotation.x = -0.07;

            const finial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sx * postX, L.backTopY + 0.006 * S, backZ - 0.016 * S);
            backGroup.add(post, finial);

            // Armrest rail + front support post
            const armY = L.seatH + L.armH;
            const armPost = makeMesh(
                `bench_arm_post_${tag}`,
                makeRoundedBox(0.038 * S, L.armH + 0.02 * S, 0.038 * S, 0.010 * S, 2, L.smooth),
                matDarkWood
            );
            armPost.position.set(sx * postX, L.seatH + L.armH * 0.5 - 0.005 * S, L.benchD * 0.5 - 0.085 * S);

            const armRail = markNamedPart(makeMesh(
                `bench_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, L.benchD - 0.05 * S, 0.012 * S, 2, L.smooth)),
                matWood
            ));
            armRail.position.set(sx * postX, armY, -0.01 * S);
            backGroup.add(armPost, armRail);
        }
        postGeo.dispose();
        finialGeo.dispose();

        // Kasagi-inspired upturned crest rail
        const crestHalfW = L.benchW * 0.5 + 0.045 * S;
        const crestPts = [
            [-crestHalfW, 0.022 * S],
            [-crestHalfW * 0.72, 0.004 * S],
            [0, 0],
            [crestHalfW * 0.72, 0.004 * S],
            [crestHalfW, 0.022 * S],
            [crestHalfW - 0.014 * S, 0.068 * S],
            [crestHalfW * 0.70, 0.056 * S],
            [0, 0.052 * S],
            [-crestHalfW * 0.70, 0.056 * S],
            [-crestHalfW + 0.014 * S, 0.068 * S]
        ];
        const crestRail = markNamedPart(makeMesh(
            'bench_crest_rail',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S })),
            matDarkWood
        ));
        crestRail.position.set(0, L.backTopY - 0.062 * S, backZ - 0.018 * S);
        backGroup.add(crestRail);

        // Lower horizontal backrest rail
        const lowerRail = makeMesh(
            'bench_back_lower_rail',
            makeRoundedBox(postX * 2 + 0.02 * S, 0.038 * S, 0.034 * S, 0.009 * S, 2, L.smooth),
            matDarkWood
        );
        lowerRail.position.set(0, L.seatH + 0.115 * S, backZ + 0.006 * S);
        backGroup.add(lowerRail);

        // Vertical Koshi Lattice Spindles
        const spindleCount = widthSpan >= 1.65 ? 10 : 8;
        const spindleSpan = postX * 2 - 0.12 * S;
        const spindleH = L.backH - 0.15 * S;
        const spindleGeo = makeRoundedBox(0.022 * S, spindleH, 0.022 * S, 0.006 * S, 1, 2.5);
        for (let i = 0; i < spindleCount; i++) {
            const frac = spindleCount > 1 ? i / (spindleCount - 1) : 0.5;
            const sxPos = -spindleSpan * 0.5 + frac * spindleSpan;
            if (Math.abs(sxPos) < L.rMedallion * 0.85) continue;
            const spindle = makeMesh(`bench_koshi_spindle_${i + 1}`, spindleGeo, matWood);
            spindle.position.set(sxPos, L.seatH + 0.115 * S + spindleH * 0.5, backZ - 0.006 * S);
            spindle.rotation.x = -0.07;
            backGroup.add(spindle);
        }
        spindleGeo.dispose();

        // Central Carved Crest Medallion (Double-sided for Front & Back 3/4 Polish)
        const medGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rMedallion, -0.016 * S],
            [L.rMedallion + 0.006 * S, 0],
            [L.rMedallion, 0.016 * S], [0, 0.016 * S]
        ], 16);
        medGeo.rotateX(Math.PI * 0.5);
        const medallion = markNamedPart(makeMesh('bench_back_medallion', medGeo, matDarkWood));
        medallion.position.set(0, L.seatH + L.backH * 0.58, backZ - 0.006 * S);
        medallion.rotation.x = -0.07;
        backGroup.add(medallion);
        medGeo.dispose();

        const decalD = L.rMedallion * 1.72;
        mountSurfaceDecal('bench_crest_front', medallion, matCrestDecal, [decalD, decalD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S
        });
        mountSurfaceDecal('bench_crest_rear', medallion, matCrestDecal, [decalD, decalD], {
            face: '-z', shape: 'circle', surfaceOffset: 0.004 * S
        });
    }

    // 8. Optional Asymmetric Props: Wooden Andon Lantern + Lacquered Tea Tray & Matcha Cup
    if (hasLanternProp) {
        const propGroup = makeGroup('bench_tea_props');
        animGroup.add(propGroup);

        const lx = -L.benchW * 0.36;
        const lz = -0.04 * S;
        const baseY = L.seatH - 0.002 * S;
        const andonW = 0.145 * S;
        const andonH = 0.23 * S;

        const andonBase = markNamedPart(makeMesh(
            'andon_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(andonW, 0.028 * S, andonW, 0.007 * S, 2, 2.4)),
            matDarkWood
        ));
        andonBase.position.set(lx, baseY + 0.014 * S, lz);
        propGroup.add(andonBase);

        const andonCore = markNamedPart(makeMesh(
            'andon_washi_core',
            makeRoundedBox(andonW * 0.72, andonH * 0.76, andonW * 0.72, 0.008 * S, 2, 2.4),
            matWashi,
            false
        ));
        andonCore.position.set(lx, baseY + 0.024 * S + andonH * 0.38, lz);
        propGroup.add(andonCore);

        const cornerGeo = makeRoundedBox(0.016 * S, andonH * 0.84, 0.016 * S, 0.004 * S, 1, 2.5);
        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const pillar = makeMesh(`andon_pillar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, cornerGeo, matDarkWood);
                pillar.position.set(lx + cx * (andonW * 0.40), baseY + 0.022 * S + andonH * 0.42, lz + cz * (andonW * 0.40));
                propGroup.add(pillar);
            }
        }
        cornerGeo.dispose();

        const andonRoof = markNamedPart(makeMesh(
            'andon_roof_cap',
            makeFlaredRoof(andonW * 1.28, 0.052 * S, andonW * 1.28, 0.018 * S, 0.22, { ridgeAxis: 'x' }),
            matDarkWood
        ));
        andonRoof.position.set(lx, baseY + andonH * 0.86, lz);
        propGroup.add(andonRoof);

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
        const andonRing = makeMesh('andon_top_ring', ringGeo, matBrass);
        andonRing.position.set(lx, baseY + andonH * 0.86 + 0.062 * S, lz);
        propGroup.add(andonRing);
        ringGeo.dispose();

        // Lacquered wooden tea tray & matcha chawan cup
        const tx = -L.benchW * 0.20;
        const tz = 0.08 * S;
        const tray = markNamedPart(makeMesh(
            'tea_tray_lacquer',
            makeRecessedPanel(0.18 * S, 0.024 * S, 0.13 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
            matDarkWood
        ));
        tray.position.set(tx, baseY + 0.012 * S, tz);
        tray.rotation.y = 0.09;
        propGroup.add(tray);

        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCupBot * 1.18, 0.014 * S],
            [L.rCupTop, 0.056 * S], [L.rCupTop * 0.86, 0.058 * S],
            [L.rCupTop * 0.80, 0.018 * S], [0, 0.016 * S]
        ], 14);
        const teaCup = markNamedPart(makeMesh('matcha_chawan_cup', cupGeo, matCeramic));
        teaCup.position.set(tx - 0.022 * S, baseY + 0.012 * S, tz - 0.006 * S);
        propGroup.add(teaCup);
        cupGeo.dispose();

        const teaSurfGeo = new THREE.CylinderGeometry(L.rCupTop * 0.80, L.rCupTop * 0.78, 0.006 * S, 12);
        const teaSurf = makeMesh('matcha_tea_surface', teaSurfGeo, matTea, false);
        teaSurf.position.set(tx - 0.022 * S, baseY + 0.056 * S, tz - 0.006 * S);
        propGroup.add(teaSurf);
        teaSurfGeo.dispose();
    }

    // 9. Ergonomic Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [cushionX, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [hasLanternProp ? -L.benchW * 0.20 : 0, L.seatH + (hasLanternProp ? 0.016 * S : L.cushionH), hasLanternProp ? 0.08 * S : 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(seatGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backGroup) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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