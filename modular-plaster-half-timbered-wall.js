// Asset: modular_plaster_half_timbered_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.000m half-timbered plaster wall with stone plinth, carved eave corbels,
// configurable oak bracing, recessed leaded window bay with flower box, and iron wall lantern.

export const meta = {
    id: 'modular_plaster_half_timbered_wall',
    name: 'Modular Plaster Half-Timbered Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['medieval', 'village', 'cottage', 'tudor', 'half-timbered', 'plaster', 'wall', 'modular'],
    region: ['europe_central'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_tudor', options: ['warm_tudor', 'bavarian_cream', 'aged_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'cross_x', options: ['cross_x', 'chevron_v', 'vertical_studs'] },
        hasWindowBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Tudor Window Wall', values: { colorway: 'warm_tudor', accentColor: '', wallHeight: 3.0, braceStyle: 'cross_x', hasWindowBay: true, nightMode: false } },
        compact_min: { label: 'Low Studded Solid Wall', values: { colorway: 'warm_tudor', accentColor: '', wallHeight: 2.6, braceStyle: 'vertical_studs', hasWindowBay: false, nightMode: false } },
        grand_max: { label: 'Tall Bavarian Chevron Bay', values: { colorway: 'bavarian_cream', accentColor: '', wallHeight: 3.4, braceStyle: 'chevron_v', hasWindowBay: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Tudor Night', values: { colorway: 'warm_tudor', accentColor: '#FF9E2C', wallHeight: 3.0, braceStyle: 'chevron_v', hasWindowBay: true, nightMode: true } },
        alt_silhouette: { label: 'Aged Sage Guild Wall', values: { colorway: 'aged_sage', accentColor: '#FFD166', wallHeight: 3.2, braceStyle: 'cross_x', hasWindowBay: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_timber_arch_doorway',
        'modular_timber_corner_post',
        'modular_slate_roof_eave',
        'modular_cobblestone_courtyard_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_tudor', 'bavarian_cream', 'aged_sage'], 'warm_tudor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const braceStyle = pick(options.braceStyle, ['cross_x', 'chevron_v', 'vertical_studs'], 'cross_x');
    const hasWindowBay = options.hasWindowBay !== undefined ? Boolean(options.hasWindowBay) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, braceStyle, hasWindowBay, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_tudor: {
            plaster: '#EFE3CC',
            stone: '#7E8288',
            oak: '#7B502D',
            trim: '#54351D',
            iron: '#353B44',
            brass: '#D4A24C',
            glass: '#89B8CF',
            foliage: '#4C8F43',
            blossom: '#D9535F',
            glow: '#FF9E2C'
        },
        bavarian_cream: {
            plaster: '#F7EFE0',
            stone: '#8B877E',
            oak: '#946237',
            trim: '#664021',
            iron: '#3A404A',
            brass: '#DCB058',
            glass: '#95C6DB',
            foliage: '#569D48',
            blossom: '#E86A78',
            glow: '#FFB14A'
        },
        aged_sage: {
            plaster: '#D4DBC8',
            stone: '#6F7774',
            oak: '#66482D',
            trim: '#46301D',
            iron: '#2F353D',
            brass: '#C49A4B',
            glass: '#7EAAB8',
            foliage: '#3F7D45',
            blossom: '#E0A44B',
            glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_tudor;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        plinthH: 0.48,
        capH: 0.065,
        eaveH: 0.18,
        corniceH: 0.075,
        postW: 0.13,
        postX: 0.92,
        postD: 0.324,
        railH: 0.11,
        railD: 0.312,
        braceW: 0.092,
        braceD: 0.300,
        midRailY: 0.48 + (wallHeight - 0.66) * 0.44,
        winW: 0.86,
        winH: Math.min(1.02, (wallHeight - 0.66) * 0.44),
        winY: 0.48 + (wallHeight - 0.66) * 0.68,
        rPeg: 0.015
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matPlaster = makeMat('mat_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matOak = makeMat('mat_timber_oak', 'wood_natural', {
        color: pal.oak, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_timber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_stud', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_window_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_box_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matBlossom = makeMat('mat_box_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.56, metalness: 0.02
    });
    const matPlaqueDecal = makeCanvasDecal('mat_guild_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.plaster,
            transparentBg: false
        });
    }, { size: 256, roughness: 0.58, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_tudor;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plaster) matByName.mat_plaster.color.set(p.plaster);
        if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
        if (matByName.mat_timber_oak) matByName.mat_timber_oak.color.set(p.oak);
        if (matByName.mat_timber_trim) matByName.mat_timber_trim.color.set(p.trim);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_stud) matByName.mat_brass_stud.color.set(p.brass);
        if (matByName.mat_box_foliage) matByName.mat_box_foliage.color.set(p.foliage);
        if (matByName.mat_box_blossom) matByName.mat_box_blossom.color.set(p.blossom);
        if (matByName.mat_window_glass) {
            matByName.mat_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_window_glass, g, 0.06);
            setNightEmissive(matByName.mat_window_glass, g, 1.15);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Flat-Mating Structural Tiers (Dado Plinth -> Plaster Core -> Eave Plate)
    const plinth = markNamedPart(makeMesh(
        'wall_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = markNamedPart(makeMesh(
        'wall_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.capH, L.wallD + 0.068, 0.012, 1, smooth)),
        matStone
    ));
    plinthCap.position.set(0, L.plinthH + L.capH * 0.32, 0);
    animGroup.add(plinthCap);

    const plasterH = L.wallH - L.plinthH - L.eaveH;
    const plasterCore = markNamedPart(makeMesh(
        'wall_plaster_core',
        makeRoundedBox(L.wallW, plasterH, L.wallD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    plasterCore.position.set(0, L.plinthH + plasterH * 0.5, 0);
    animGroup.add(plasterCore);

    const topPlate = markNamedPart(makeMesh(
        'wall_top_plate',
        makeRoundedBox(L.wallW, L.eaveH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matOak
    ));
    topPlate.position.set(0, L.wallH - L.eaveH * 0.5, 0);
    animGroup.add(topPlate);

    const eaveCornice = markNamedPart(makeMesh(
        'wall_eave_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.006, L.corniceH, L.wallD + 0.116, 0.014, 1, smooth)),
        matTrim
    ));
    eaveCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(eaveCornice);

    // 2. Protruding Stone Plinth Cobbles (Anti-Tiling Relief, Front & Back)
    const cobbleSpecs = [
        [-0.72, 0.17, 1, 0.28, 0.15],
        [-0.18, 0.30, 1, 0.24, 0.13],
        [0.44, 0.19, 1, 0.30, 0.16],
        [0.78, 0.34, 1, 0.19, 0.12],
        [-0.56, 0.26, -1, 0.27, 0.14],
        [0.32, 0.21, -1, 0.29, 0.15]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, zDir, cw, ch] = cobbleSpecs[i];
        const cobble = makeMesh(
            `plinth_cobble_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, 0.026, 0.009, 1, 2.3)),
            matStone
        );
        cobble.position.set(cx, cy, zDir * (L.wallD * 0.5 + 0.024));
        cobble.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.045);
        animGroup.add(cobble);
    }

    // 3. Half-Timber Structural Frame (Strict Z-Step Hierarchy: Posts 0.324 > Rails 0.312 > Braces 0.300)
    const postH = plasterH + 0.02;
    const postY = L.plinthH + plasterH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matOak));
        post.position.set(sgn * L.postX, postY, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const innerSpanW = L.postX * 2 - L.postW + 0.02;
    const baseSillTimber = markNamedPart(makeMesh(
        'timber_base_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.railD, 0.010, 1, smooth)),
        matOak
    ));
    baseSillTimber.position.set(0, L.plinthH + L.capH * 0.5 + L.railH * 0.45, 0);
    animGroup.add(baseSillTimber);

    const midRail = markNamedPart(makeMesh(
        'timber_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.railD, 0.010, 1, smooth)),
        matOak
    ));
    midRail.position.set(0, L.midRailY, 0);
    animGroup.add(midRail);

    const upperFriezeY = L.wallH - L.eaveH - L.railH * 0.45;
    const upperFrieze = markNamedPart(makeMesh(
        'timber_upper_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH * 0.9, L.railD, 0.010, 1, smooth)),
        matOak
    ));
    upperFrieze.position.set(0, upperFriezeY, 0);
    animGroup.add(upperFrieze);

    // Helper to place a beveled diagonal oak beam between two (x, y) bay points
    const addTimberBrace = (name, x0, y0, x1, y1, width = L.braceW) => {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.hypot(dx, dy) + 0.025;
        const beam = makeMesh(
            name,
            makeRoundedBox(len, width, L.braceD, 0.008, 1, smooth),
            matOak
        );
        beam.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, 0);
        beam.rotation.z = Math.atan2(dy, dx);
        animGroup.add(beam);
        return beam;
    };

    const lowBayBotY = L.plinthH + L.capH * 0.5 + L.railH * 0.72;
    const lowBayTopY = L.midRailY - L.railH * 0.42;
    const hiBayBotY = L.midRailY + L.railH * 0.42;
    const hiBayTopY = upperFriezeY - L.railH * 0.35;
    const innerPostX = L.postX - L.postW * 0.44;

    if (hasWindowBay) {
        const jambX = L.winW * 0.5 + 0.055;
        const jambH = hiBayTopY - hiBayBotY + 0.04;
        const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, jambH, L.railD, 0.010, 1, smooth));
        for (const sgn of [-1, 1]) {
            const jamb = markNamedPart(makeMesh(`timber_win_jamb_${sgn > 0 ? 'l' : 'r'}`, jambGeo, matOak));
            jamb.position.set(sgn * jambX, (hiBayBotY + hiBayTopY) * 0.5, 0);
            animGroup.add(jamb);
        }
        jambGeo.dispose();

        const centerLowStud = makeMesh(
            'timber_low_center_stud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.105, lowBayTopY - lowBayBotY + 0.04, L.railD, 0.010, 1, smooth)),
            matOak
        );
        centerLowStud.position.set(0, (lowBayBotY + lowBayTopY) * 0.5, 0);
        animGroup.add(centerLowStud);

        if (braceStyle === 'cross_x') {
            addTimberBrace('brace_low_l_a', 0.04, lowBayBotY, innerPostX, lowBayTopY);
            addTimberBrace('brace_low_l_b', 0.04, lowBayTopY, innerPostX, lowBayBotY);
            addTimberBrace('brace_low_r_a', -0.04, lowBayBotY, -innerPostX, lowBayTopY);
            addTimberBrace('brace_low_r_b', -0.04, lowBayTopY, -innerPostX, lowBayBotY);
            addTimberBrace('brace_hi_l', jambX + 0.03, hiBayBotY, innerPostX, hiBayTopY, 0.082);
            addTimberBrace('brace_hi_r', -jambX - 0.03, hiBayBotY, -innerPostX, hiBayTopY, 0.082);
        } else if (braceStyle === 'chevron_v') {
            addTimberBrace('brace_low_l_v', 0.04, lowBayBotY, innerPostX, lowBayTopY);
            addTimberBrace('brace_low_r_v', -0.04, lowBayBotY, -innerPostX, lowBayTopY);
            addTimberBrace('brace_hi_l_a', jambX + 0.03, hiBayTopY, innerPostX, hiBayBotY, 0.082);
            addTimberBrace('brace_hi_r_a', -jambX - 0.03, hiBayTopY, -innerPostX, hiBayBotY, 0.082);
        } else {
            for (const sx of [-0.46, 0.46]) {
                const stud = makeMesh(
                    `timber_low_stud_${sx > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.085, lowBayTopY - lowBayBotY + 0.04, L.braceD, 0.008, 1, smooth),
                    matOak
                );
                stud.position.set(sx, (lowBayBotY + lowBayTopY) * 0.5, 0);
                animGroup.add(stud);
            }
            addTimberBrace('brace_knee_l', jambX + 0.03, hiBayTopY - 0.34, innerPostX, hiBayTopY, 0.078);
            addTimberBrace('brace_knee_r', -jambX - 0.03, hiBayTopY - 0.34, -innerPostX, hiBayTopY, 0.078);
        }
    } else {
        const centerKingPost = markNamedPart(makeMesh(
            'timber_center_king_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115, plasterH + 0.01, L.postD - 0.004, 0.011, 1, smooth)),
            matOak
        ));
        centerKingPost.position.set(0, postY, 0);
        animGroup.add(centerKingPost);

        if (braceStyle === 'cross_x') {
            addTimberBrace('brace_low_l_a', 0.04, lowBayBotY, innerPostX, lowBayTopY);
            addTimberBrace('brace_low_l_b', 0.04, lowBayTopY, innerPostX, lowBayBotY);
            addTimberBrace('brace_low_r_a', -0.04, lowBayBotY, -innerPostX, lowBayTopY);
            addTimberBrace('brace_low_r_b', -0.04, lowBayTopY, -innerPostX, lowBayBotY);
            addTimberBrace('brace_hi_l_a', 0.04, hiBayBotY, innerPostX, hiBayTopY);
            addTimberBrace('brace_hi_l_b', 0.04, hiBayTopY, innerPostX, hiBayBotY);
            addTimberBrace('brace_hi_r_a', -0.04, hiBayBotY, -innerPostX, hiBayTopY);
            addTimberBrace('brace_hi_r_b', -0.04, hiBayTopY, -innerPostX, hiBayBotY);
        } else if (braceStyle === 'chevron_v') {
            addTimberBrace('brace_low_l_v', 0.04, lowBayBotY, innerPostX, lowBayTopY);
            addTimberBrace('brace_low_r_v', -0.04, lowBayBotY, -innerPostX, lowBayTopY);
            addTimberBrace('brace_hi_l_v', 0.04, hiBayBotY, innerPostX, hiBayTopY);
            addTimberBrace('brace_hi_r_v', -0.04, hiBayBotY, -innerPostX, hiBayTopY);
        } else {
            const studXs = [-0.60, -0.30, 0.30, 0.60];
            for (let i = 0; i < studXs.length; i++) {
                const stud = makeMesh(
                    `timber_full_stud_${i + 1}`,
                    makeRoundedBox(0.082, plasterH - 0.06, L.braceD, 0.008, 1, smooth),
                    matOak
                );
                stud.position.set(studXs[i], postY, 0);
                animGroup.add(stud);
            }
            addTimberBrace('brace_top_knee_l', 0.56, hiBayTopY - 0.32, innerPostX, hiBayTopY, 0.076);
            addTimberBrace('brace_top_knee_r', -0.56, hiBayTopY - 0.32, -innerPostX, hiBayTopY, 0.076);
        }

        // Guild Heraldry Plaque mounted on front center beam
        const plaqueBack = markNamedPart(makeMesh(
            'guild_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.40, 0.036, 0.010, 1, smooth)),
            matTrim
        ));
        plaqueBack.position.set(0, L.winY - 0.04, L.postD * 0.5 + 0.012);
        animGroup.add(plaqueBack);

        mountSurfaceDecal('guild_crest_decal_face', plaqueBack, matPlaqueDecal, [0.27, 0.32], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const [si, sy] of [[1, L.midRailY], [2, upperFriezeY]]) {
            const strap = makeMesh(
                `iron_tie_strap_${si}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, L.postD + 0.018, 0.006, 1, 2.6)),
                matIron
            );
            strap.position.set(0, sy, 0);
            animGroup.add(strap);
        }
    }

    // 4. Carved Eave Corbel Brackets (Front + Back)
    const corbelPts = [[0, 0], [0.068, 0], [0.068, -0.042], [0.032, -0.105], [0, -0.155]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.066, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.74, -0.26, 0.26, 0.74];
    for (let i = 0; i < corbelXs.length; i++) {
        const cx = corbelXs[i];
        const frontCorbel = makeMesh(`eave_corbel_f_${i + 1}`, corbelGeo, matTrim);
        frontCorbel.position.set(cx, L.wallH - L.corniceH + 0.008, L.wallD * 0.5 + 0.010);
        animGroup.add(frontCorbel);

        const backCorbel = makeMesh(`eave_corbel_b_${i + 1}`, corbelGeo, matTrim);
        backCorbel.position.set(cx, L.wallH - L.corniceH + 0.008, -(L.wallD * 0.5 + 0.010));
        backCorbel.rotation.y = Math.PI;
        animGroup.add(backCorbel);
    }
    corbelGeo.dispose();

    // 5. Mortise-and-Tenon Oak Pegs (Tertiary Detail on Front & Back)
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.postD + 0.016, 6);
    pegGeo.rotateX(Math.PI * 0.5);
    const pegCoords = [
        [-L.postX, L.midRailY], [L.postX, L.midRailY],
        [-L.postX, upperFriezeY], [L.postX, upperFriezeY],
        [-L.postX, L.plinthH + L.capH * 0.5 + L.railH * 0.45],
        [L.postX, L.plinthH + L.capH * 0.5 + L.railH * 0.45]
    ];
    for (let i = 0; i < pegCoords.length; i++) {
        const peg = makeMesh(`timber_joint_peg_${i + 1}`, pegGeo, matTrim);
        peg.position.set(pegCoords[i][0], pegCoords[i][1], 0);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // 6. Recessed Leaded Casement Window Bay, Flower Box & Wrought-Iron Wall Lantern
    if (hasWindowBay) {
        const winFrameF = markNamedPart(makeMesh(
            'window_bay_frame_front',
            makeRecessedPanel(L.winW, L.winH, 0.11, 0.072, 0.048, 0.010),
            matTrim
        ));
        winFrameF.position.set(0, L.winY, L.wallD * 0.5 + 0.045);
        animGroup.add(winFrameF);

        const winGlassF = markNamedPart(makeMesh(
            'window_glass_front',
            makeRoundedBox(L.winW - 0.13, L.winH - 0.13, 0.018, 0.004, 1, 2.4),
            matGlass,
            false
        ));
        winGlassF.position.set(0, L.winY, L.wallD * 0.5 + 0.062);
        animGroup.add(winGlassF);

        const mullionV = makeMesh(
            'window_mullion_v',
            makeRoundedBox(0.032, L.winH - 0.12, 0.022, 0.005, 1, 2.5),
            matIron
        );
        mullionV.position.set(0, L.winY, L.wallD * 0.5 + 0.080);
        animGroup.add(mullionV);

        const mullionH = makeMesh(
            'window_mullion_h',
            makeRoundedBox(L.winW - 0.12, 0.032, 0.016, 0.004, 1, 2.5),
            matIron
        );
        mullionH.position.set(0, L.winY + 0.04, L.wallD * 0.5 + 0.086);
        animGroup.add(mullionH);

        // Matching Rear Interior Recessed Window (Back-3/4 Polish)
        const winFrameB = makeMesh(
            'window_bay_frame_back',
            makeRecessedPanel(L.winW - 0.04, L.winH - 0.04, 0.09, 0.065, 0.038, 0.009, { upAxis: '-z' }),
            matTrim
        );
        winFrameB.position.set(0, L.winY, -(L.wallD * 0.5 + 0.035));
        animGroup.add(winFrameB);

        const winGlassB = makeMesh(
            'window_glass_back',
            makeRoundedBox(L.winW - 0.16, L.winH - 0.16, 0.016, 0.004, 1, 2.4),
            matGlass,
            false
        );
        winGlassB.position.set(0, L.winY, -(L.wallD * 0.5 + 0.048));
        animGroup.add(winGlassB);

        // Window Sill & Corbels + Flower Box
        const sillY = L.winY - L.winH * 0.5 - 0.038;
        const winSill = markNamedPart(makeMesh(
            'window_timber_sill',
            bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.078, 0.18, 0.012, 1, smooth)),
            matTrim
        ));
        winSill.position.set(0, sillY, L.wallD * 0.5 + 0.075);
        animGroup.add(winSill);

        for (const sgn of [-1, 1]) {
            const sCorbel = makeMesh(
                `window_sill_corbel_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.12, 0.13, 0.010, 1, smooth)),
                matTrim
            );
            sCorbel.position.set(sgn * (L.winW * 0.36), sillY - 0.09, L.wallD * 0.5 + 0.055);
            animGroup.add(sCorbel);
        }

        const flowerBox = markNamedPart(makeMesh(
            'window_flower_box',
            makeRecessedPanel(L.winW - 0.08, 0.14, 0.15, 0.028, 0.045, 0.008, { upAxis: '+y' }),
            matOak
        ));
        flowerBox.position.set(0, sillY + 0.095, L.wallD * 0.5 + 0.115);
        animGroup.add(flowerBox);

        const bushXs = [-0.22, 0.0, 0.22];
        for (let i = 0; i < bushXs.length; i++) {
            const bush = makeMesh(
                `flower_box_foliage_${i + 1}`,
                makeSmoothBlob(0.088, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.95, seed: 41 + i * 7 }),
                matFoliage
            );
            bush.position.set(bushXs[i], sillY + 0.185, L.wallD * 0.5 + 0.125);
            animGroup.add(bush);

            const bud = makeMesh(
                `flower_box_blossom_${i + 1}`,
                makeFaceted(new THREE.OctahedronGeometry(0.028, 0)),
                matBlossom
            );
            bud.position.set(bushXs[i] + (i - 1) * 0.02, sillY + 0.245, L.wallD * 0.5 + 0.155);
            animGroup.add(bud);
        }

        // Wrought-Iron Wall Lantern on Right Side Bay
        const lanX = -0.68;
        const lanY = L.winY + 0.12;
        const lanBackPlate = makeMesh(
            'lantern_back_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.20, 0.026, 0.008, 1, 2.5)),
            matIron
        );
        lanBackPlate.position.set(lanX, lanY, L.wallD * 0.5 + 0.015);
        animGroup.add(lanBackPlate);

        const lanArm = makeMesh(
            'lantern_arm_bracket',
            makeRoundedBox(0.028, 0.032, 0.16, 0.006, 1, 2.5),
            matIron
        );
        lanArm.position.set(lanX, lanY + 0.06, L.wallD * 0.5 + 0.09);
        animGroup.add(lanArm);

        const lanCap = makeMesh(
            'lantern_cap_hood',
            makeFaceted(new THREE.ConeGeometry(0.078, 0.065, 6)),
            matBrass
        );
        lanCap.position.set(lanX, lanY - 0.005, L.wallD * 0.5 + 0.145);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.052, 0)),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, lanY - 0.085, L.wallD * 0.5 + 0.145);
        animGroup.add(lanCore);

        const lanBase = makeMesh(
            'lantern_base_cup',
            makeFaceted(new THREE.CylinderGeometry(0.058, 0.036, 0.038, 6)),
            matIron
        );
        lanBase.position.set(lanX, lanY - 0.145, L.wallD * 0.5 + 0.145);
        animGroup.add(lanBase);

        // Compact House-Number / Guild Medallion on Lower Center Timber
        const lowerPlaque = makeMesh(
            'lower_timber_medallion',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.22, 0.028, 0.008, 1, smooth)),
            matTrim
        );
        lowerPlaque.position.set(0, (lowBayBotY + lowBayTopY) * 0.5, L.railD * 0.5 + 0.008);
        animGroup.add(lowerPlaque);

        mountSurfaceDecal('lower_medallion_decal', lowerPlaque, matPlaqueDecal, [0.15, 0.17], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.68, L.winY + 0.10, L.wallD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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