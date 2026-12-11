// Asset: arena_wooden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m wooden arena battle bridge with stone abutments, arched timber ribs, iron hardware, and optional parapets & braziers.

export const meta = {
    id: 'arena_wooden_bridge',
    name: 'Arena Wooden Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_span', 'arena_lane_crossing'],
    sceneTags: ['bridge', 'arena', 'wooden', 'medieval', 'battle', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_coliseum', options: ['timber_coliseum', 'royal_tournament', 'shadow_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.15 },
        plankCount: { type: 'number', group: 'structure', default: 12, min: 10, max: 14, step: 1 },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Coliseum Timber Span', values: { colorway: 'timber_coliseum', accentColor: '', deckWidth: 3.6, archHeight: 0.85, plankCount: 12, hasParapet: true, nightMode: false } },
        compact_min: { label: 'Narrow Assault Crossing', values: { colorway: 'timber_coliseum', accentColor: '', deckWidth: 2.8, archHeight: 0.55, plankCount: 10, hasParapet: false, nightMode: false } },
        grand_max: { label: 'Grand Tournament Bridge', values: { colorway: 'royal_tournament', accentColor: '', deckWidth: 4.4, archHeight: 1.15, plankCount: 14, hasParapet: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Citadel Span', values: { colorway: 'shadow_citadel', accentColor: '#FF9E2C', deckWidth: 3.6, archHeight: 0.85, plankCount: 13, hasParapet: true, nightMode: true } },
        alt_silhouette: { label: 'Open Royal Causeway', values: { colorway: 'royal_tournament', accentColor: '#C93B4B', deckWidth: 3.8, archHeight: 0.70, plankCount: 11, hasParapet: false, nightMode: false } }
    },
    relatedAssets: ['arena_stone_gatehouse', 'arena_war_brazier_stand', 'arena_combat_barricade', 'arena_moat_canal_segment'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_coliseum', 'royal_tournament', 'shadow_citadel'], 'timber_coliseum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 2.8, 4.4, 3.6);
    const archHeight = clamp(options.archHeight, 0.55, 1.15, 0.85);
    const plankCount = clampInt(options.plankCount, 10, 14, 12);
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckWidth, archHeight, plankCount, hasParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        timber_coliseum: {
            woodMain: '#9C6B3F',
            woodAlt: '#8A5B33',
            woodDark: '#634022',
            stone: '#7A828E',
            iron: '#3D444E',
            brass: '#D4A24C',
            banner: '#C93B4B',
            glow: '#FF9E2C'
        },
        royal_tournament: {
            woodMain: '#A87648',
            woodAlt: '#946339',
            woodDark: '#6B4526',
            stone: '#908B82',
            iron: '#4A5462',
            brass: '#E2B454',
            banner: '#2F6FD6',
            glow: '#FFAD3B'
        },
        shadow_citadel: {
            woodMain: '#6A503C',
            woodAlt: '#5A4230',
            woodDark: '#3E2D21',
            stone: '#525964',
            iron: '#2E343D',
            brass: '#B88A3E',
            banner: '#7D2E48',
            glow: '#FF7B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_coliseum;
    const bannerHex = resolveHex(accentColor, pal.banner);
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.35;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: deckWidth,
        halfW: deckWidth * 0.5,
        archH: archHeight,
        abutD: 0.74,
        stringerH: 0.20,
        plankH: 0.10,
        curbW: 0.22,
        curbH: 0.16,
        sillD: 0.28,
        deckTopY: archHeight + 0.10,
        deckBotY: archHeight,
        postSize: 0.26,
        postH: hasParapet ? 1.12 : 0.56,
        railTopY: archHeight + 0.10 + 0.88,
        railBotY: archHeight + 0.10 + 0.42,
        rMedallion: Math.min(0.46, deckWidth * 0.13),
        plankCount,
        hasParapet
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodMain = makeMat('mat_bridge_wood_main', 'wood_natural', {
        color: pal.woodMain,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_bridge_wood_alt', 'wood_natural', {
        color: pal.woodAlt,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_bridge_banner', 'cloth_accent', {
        color: bannerHex,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_bridge_brazier_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3A281A',
            primaryColor: bannerHex,
            accentColor: pal.brass
        });
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.44,
        metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_coliseum;
        const bHex = rHex(applied.accentColor, p.banner);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_wood_main) matByName.mat_bridge_wood_main.color.set(p.woodMain);
        if (matByName.mat_bridge_wood_alt) matByName.mat_bridge_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_banner) matByName.mat_bridge_banner.color.set(bHex);
        if (matByName.mat_bridge_brazier_glow) {
            matByName.mat_bridge_brazier_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bridge_brazier_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_bridge_brazier_glow, gHex, 1.55);
        }
    });

    // 1. Primary Stone Abutments (flush at z = ±3.000m, grounded on y = 0)
    const abutBaseW = L.deckW + 0.34;
    const abutBaseH = L.deckBotY - 0.04;
    const abutCapH = 0.14;
    const abutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(abutBaseW, abutBaseH, L.abutD, 0.025, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const abutCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(abutBaseW + 0.10, abutCapH, L.abutD - 0.06, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));

    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ < 0 ? 'entry' : 'exit';
        const abutZ = sgnZ * (L.halfSnap - L.abutD * 0.5);
        const abut = markNamedPart(makeMesh(`bridge_abutment_${zTag}`, abutBaseGeo, matStone));
        abut.position.set(0, abutBaseH * 0.5, abutZ);
        animGroup.add(abut);

        const cap = makeMesh(`bridge_abutment_cap_${zTag}`, abutCapGeo, matStone);
        cap.position.set(0, abutBaseH - abutCapH * 0.35, abutZ - sgnZ * 0.03);
        animGroup.add(cap);
    }
    abutBaseGeo.dispose();
    abutCapGeo.dispose();

    // 2. Main Longitudinal Timber Stringers & Arched Under-Deck Ribs
    const stringerY = L.deckBotY - L.stringerH * 0.5 + 0.015;
    const stringerOffsets = [-L.halfW + 0.32, -L.halfW * 0.34, L.halfW * 0.34, L.halfW - 0.32];
    const stringerGeo = makeRoundedBox(0.20, L.stringerH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    for (const [idx, sx] of stringerOffsets.entries()) {
        const beam = markNamedPart(makeMesh(`bridge_stringer_${idx + 1}`, stringerGeo, matWoodDark));
        beam.position.set(sx, stringerY, 0);
        animGroup.add(beam);
    }
    stringerGeo.dispose();

    const archSpanHalf = L.halfSnap - L.abutD + 0.14;
    const archTopY = L.deckBotY - 0.04;
    const archCrownY = Math.max(0.20, L.archH * 0.58);
    const archPts = [];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const u = -archSpanHalf + (i / archSegs) * (archSpanHalf * 2);
        archPts.push([u, archTopY]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const t = i / archSegs;
        const u = -archSpanHalf + t * (archSpanHalf * 2);
        const normU = (t - 0.5) * 2;
        const v = 0.10 + (archCrownY - 0.10) * (1 - normU * normU);
        archPts.push([u, v]);
    }
    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.22, 0.016, { axis: 'x', bevelSegments: 2 }));
    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archRibGeo, matWoodDark));
        rib.position.set(sgnX * (L.halfW - 0.28), 0, 0);
        animGroup.add(rib);

        for (const sgnZ of [-1, 1]) {
            makeStrutBetween(
                `bridge_knee_brace_${tag}_${sgnZ < 0 ? 'n' : 's'}`,
                [sgnX * (L.halfW - 0.32), 0.18, sgnZ * (L.halfSnap - L.abutD + 0.06)],
                [sgnX * (L.halfW - 0.32), L.deckBotY - 0.06, sgnZ * 1.15],
                0.065,
                matWoodDark,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
    }
    archRibGeo.dispose();

    // 3. Flush End Threshold Sills (z = ±3.000m) + Individual Sculpted Deck Planks
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH + 0.016, L.sillD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const ironStripGeo = makeRoundedBox(L.deckW - L.curbW * 2.1, 0.016, 0.10, 0.004, 1, 2.6);
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ < 0 ? 'entry' : 'exit';
        const sillZ = sgnZ * (L.halfSnap - L.sillD * 0.5);
        const sill = markNamedPart(makeMesh(`bridge_threshold_sill_${zTag}`, sillGeo, matWoodDark));
        sill.position.set(0, L.deckBotY + L.plankH * 0.5 + 0.006, sillZ);
        animGroup.add(sill);

        const strip = makeMesh(`bridge_threshold_plate_${zTag}`, ironStripGeo, matIron);
        strip.position.set(0, L.deckTopY + 0.010, sillZ);
        animGroup.add(strip);
    }
    sillGeo.dispose();
    ironStripGeo.dispose();

    const innerSpanZ = L.snap - L.sillD * 2 - 0.04;
    const plankPitch = innerSpanZ / L.plankCount;
    const plankD = plankPitch * 0.88;
    const plankGeo = makeRoundedBox(L.deckW - 0.02, L.plankH, plankD, 0.014, 1, smoothVal);
    for (let i = 0; i < L.plankCount; i++) {
        const pz = -innerSpanZ * 0.5 + (i + 0.5) * plankPitch;
        const pMat = (i % 3 === 1) ? matWoodAlt : matWoodMain;
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, pMat);
        const jitterY = (rand() - 0.5) * 0.010;
        plank.position.set(0, L.deckBotY + L.plankH * 0.5 + jitterY, pz);
        plank.rotation.set((rand() - 0.5) * 0.022, (rand() - 0.5) * 0.014, (rand() - 0.5) * 0.018);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 4. Center Arena Medallion + Heraldic Decal & Recessed Side Floor Grates
    const medProfile = [
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, 0.012],
        [L.rMedallion * 0.94, 0.024],
        [0, 0.024]
    ];
    const centerMedallion = markNamedPart(makeMesh('bridge_arena_medallion', makeLatheProfile(medProfile, 24), matBrass));
    centerMedallion.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(centerMedallion);

    const decalD = L.rMedallion * 1.62;
    mountSurfaceDecal('arena_center_crest_decal', centerMedallion, crestDecalMat, [decalD, decalD], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const grateGeo = makeRecessedPanel(0.32, 0.045, 0.48, 0.04, 0.028, 0.005, { upAxis: '+y' });
    for (const sgnX of [-1, 1]) {
        const grate = markNamedPart(makeMesh(`bridge_deck_grate_${sgnX > 0 ? 'l' : 'r'}`, grateGeo, matIron));
        grate.position.set(sgnX * (L.halfW - L.curbW - 0.32), L.deckTopY - 0.014, sgnX * 1.45);
        animGroup.add(grate);
    }
    grateGeo.dispose();

    // 5. Side Timber Wheel-Curbs, Rivet Straps, Corner Bollards & Brazier Lanterns
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const curbStrapGeo = makeRoundedBox(L.curbW + 0.024, L.curbH + 0.018, 0.11, 0.006, 1, 2.6);
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.022, 8);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.020, 1, smoothVal));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.04, 0.10, L.postSize + 0.04, 0.010, 1, 2.6));
    const finialProfile = [
        [0, 0],
        [0.11, 0],
        [0.125, 0.05],
        [0.09, 0.11],
        [0.04, 0.16],
        [0, 0.19]
    ];
    const finialGeo = makeLatheProfile(finialProfile, 12);
    const bowlProfile = [
        [0, 0],
        [0.08, 0],
        [0.16, 0.06],
        [0.19, 0.14],
        [0.16, 0.15],
        [0.12, 0.08],
        [0, 0.07]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 12);
    const emberGeo = new THREE.SphereGeometry(0.10, 10, 8);

    const postZPositions = [-2.52, 2.52];
    const curbX = L.halfW - L.curbW * 0.5;
    const curbY = L.deckTopY + L.curbH * 0.5 - 0.015;

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matWoodDark));
        curb.position.set(sgnX * curbX, curbY, 0);
        animGroup.add(curb);

        for (const [sIdx, sz] of [-1.75, 0, 1.75].entries()) {
            const strap = makeMesh(`bridge_curb_strap_${tag}_${sIdx + 1}`, curbStrapGeo, matIron);
            strap.position.set(sgnX * curbX, curbY + 0.004, sz);
            animGroup.add(strap);

            const rivet = makeMesh(`bridge_curb_rivet_${tag}_${sIdx + 1}`, rivetGeo, matBrass, false);
            rivet.position.set(sgnX * curbX, curbY + L.curbH * 0.5 + 0.014, sz);
            animGroup.add(rivet);
        }

        const postX = sgnX * (L.halfW - L.postSize * 0.45);
        for (const [pIdx, pz] of postZPositions.entries()) {
            const pTag = `${tag}_${pIdx === 0 ? 'n' : 's'}`;
            const postBaseY = L.deckBotY - 0.04;
            const post = markNamedPart(makeMesh(`bridge_corner_post_${pTag}`, postGeo, matWoodDark));
            post.position.set(postX, postBaseY + L.postH * 0.5, pz);
            animGroup.add(post);

            const collarBot = makeMesh(`bridge_post_collar_bot_${pTag}`, postCollarGeo, matIron);
            collarBot.position.set(postX, L.deckTopY + L.curbH + 0.04, pz);
            animGroup.add(collarBot);

            const collarTop = makeMesh(`bridge_post_collar_top_${pTag}`, postCollarGeo, matIron);
            collarTop.position.set(postX, postBaseY + L.postH - 0.08, pz);
            animGroup.add(collarTop);

            const postTopY = postBaseY + L.postH;
            if (L.hasParapet) {
                const bowl = markNamedPart(makeMesh(`bridge_brazier_${pTag}`, bowlGeo, matIron));
                bowl.position.set(postX, postTopY - 0.01, pz);
                animGroup.add(bowl);

                const ember = makeMesh(`bridge_brazier_ember_${pTag}`, emberGeo, matEmber, false);
                ember.scale.set(1.0, 0.72, 1.0);
                ember.position.set(postX, postTopY + 0.11, pz);
                animGroup.add(ember);
            } else {
                const finial = makeMesh(`bridge_post_finial_${pTag}`, finialGeo, matBrass);
                finial.position.set(postX, postTopY - 0.01, pz);
                animGroup.add(finial);
            }
        }
    }
    curbGeo.dispose();
    curbStrapGeo.dispose();
    rivetGeo.dispose();
    postGeo.dispose();
    postCollarGeo.dispose();
    finialGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();

    // 6. Optional Parapet Railings, X-Bracing & Hanging Arena Banners (hasParapet structure knob)
    if (L.hasParapet) {
        const midPostH = L.postH - 0.16;
        const midPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, midPostH, 0.18, 0.016, 1, smoothVal));
        const spanRailLen = (2.52 - 0.13) * 2;
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, spanRailLen, 0.016, 1, smoothVal));
        const botRailGeo = makeRoundedBox(0.11, 0.09, spanRailLen, 0.012, 1, smoothVal);
        const bannerGeo = makeSubdividedSheet(0.46, 0.78, 0.018, {
            segX: 6,
            segY: 6,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.78,
            curveZ: 0.04,
            pleatAmp: 0.015,
            pleatCount: 2,
            centered: false
        });
        const bannerRodGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.56, 8);
        bannerRodGeo.rotateX(Math.PI * 0.5);

        for (const sgnX of [-1, 1]) {
            const tag = sgnX > 0 ? 'l' : 'r';
            const railX = sgnX * (L.halfW - L.postSize * 0.45);

            for (const [mIdx, mz] of [-0.84, 0.84].entries()) {
                const midPost = makeMesh(`bridge_mid_post_${tag}_${mIdx + 1}`, midPostGeo, matWoodDark);
                midPost.position.set(railX, L.deckBotY + midPostH * 0.5, mz);
                animGroup.add(midPost);
            }

            const topRail = markNamedPart(makeMesh(`bridge_top_rail_${tag}`, topRailGeo, matWoodMain));
            topRail.position.set(railX, L.railTopY, 0);
            animGroup.add(topRail);

            const botRail = makeMesh(`bridge_bot_rail_${tag}`, botRailGeo, matWoodDark);
            botRail.position.set(railX, L.railBotY, 0);
            animGroup.add(botRail);

            const bayZPairs = [[-2.42, -0.90], [-0.78, 0.78], [0.90, 2.42]];
            for (const [bIdx, [zA, zB]] of bayZPairs.entries()) {
                makeStrutBetween(
                    `bridge_xbrace_a_${tag}_${bIdx + 1}`,
                    [railX, L.railBotY, zA],
                    [railX, L.railTopY, zB],
                    0.036,
                    matWoodAlt,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `bridge_xbrace_b_${tag}_${bIdx + 1}`,
                    [railX, L.railTopY, zA],
                    [railX, L.railBotY, zB],
                    0.036,
                    matWoodAlt,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }

            const bannerX = sgnX * (L.halfW + 0.06);
            const rod = makeMesh(`bridge_banner_rod_${tag}`, bannerRodGeo, matIron);
            rod.position.set(bannerX, L.railTopY - 0.14, 0);
            animGroup.add(rod);

            const banner = markNamedPart(makeMesh(`bridge_arena_banner_${tag}`, bannerGeo, matBanner));
            banner.position.set(bannerX + sgnX * 0.02, L.railTopY - 0.16, 0);
            banner.rotation.y = sgnX > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(banner);
        }
        midPostGeo.dispose();
        topRailGeo.dispose();
        botRailGeo.dispose();
        bannerGeo.dispose();
        bannerRodGeo.dispose();
    }

    // 7. Standard Modular Ports & Gameplay Center Socket + Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('bridge_center', animGroup, [0, L.deckTopY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.halfW, L.deckTopY * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    if (L.hasParapet) {
        const paraH = L.postH - 0.04;
        for (const sgnX of [-1, 1]) {
            addCollider({
                name: `col_bridge_parapet_${sgnX > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgnX * (L.halfW - 0.14), L.deckTopY + paraH * 0.5, 0],
                halfExtents: [0.16, paraH * 0.5, L.halfSnap - 0.28],
                layer: 'architecture'
            });
        }
    } else {
        addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });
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