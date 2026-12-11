// Asset: sliding_paper_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese Shoji sliding paper screen with dual-track prismatic panels, kumiko lattice, and optional ranma transom & andon lantern.
// Rig: hinge_mechanism (prismatic_slide door_l_pivot / door_r_pivot) | Align: bottom-only

export const meta = {
    id: 'sliding_paper_screen',
    name: 'Sliding Paper Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sliding_partition', 'room_divider', 'translucent_screen', 'ambient_lantern'],
    sceneTags: ['shoji', 'paper_screen', 'sliding_door', 'interior', 'furniture', 'japanese', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_warm', options: ['hinoki_warm', 'ebony_lacquer', 'cedar_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasTransom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Shoji Screen', values: { colorway: 'hinoki_warm', accentColor: '', widthSpan: 1.80, hasTransom: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Zen Divider', values: { colorway: 'hinoki_warm', accentColor: '', widthSpan: 1.40, hasTransom: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Cedar Partition', values: { colorway: 'cedar_vermilion', accentColor: '', widthSpan: 2.20, hasTransom: true, openAmount: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Lantern Lit Evening', values: { colorway: 'ebony_lacquer', accentColor: '#FF9E2C', widthSpan: 2.00, hasTransom: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ebony Low Screen', values: { colorway: 'ebony_lacquer', accentColor: '#D4A24C', widthSpan: 1.60, hasTransom: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tatami_floor_mat', 'low_chabudai_table', 'andon_paper_lantern', 'ceramic_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_warm', 'ebony_lacquer', 'cedar_vermilion'], 'hinoki_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasTransom = options.hasTransom !== undefined ? Boolean(options.hasTransom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTransom, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_warm: { wood: '#C59660', darkWood: '#7A4F2B', washi: '#F7EFE0', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C', ink: '#3B4A42' },
        ebony_lacquer: { wood: '#3A322E', darkWood: '#231E1C', washi: '#F4ECDC', brass: '#DFB256', iron: '#2A2F36', glow: '#FF9E2C', ink: '#8C3B32' },
        cedar_vermilion: { wood: '#9C4332', darkWood: '#5E2820', washi: '#FAF2E4', brass: '#E0B45A', iron: '#34383F', glow: '#FFB347', ink: '#2F463B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_warm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const screenW = widthSpan * S;
    const postW = 0.092 * S;
    const openingW = screenW - postW * 2;
    const panelW = openingW * 0.52;
    const slideStroke = Math.max(0.08 * S, openingW - panelW);
    const sillH = 0.082 * S;
    const doorH = 1.56 * S;
    const lintelH = 0.082 * S;
    const transomH = hasTransom ? 0.27 * S : 0;
    const topCapH = hasTransom ? 0.072 * S : 0;
    const totalH = sillH + doorH + lintelH + transomH + topCapH;

    const L = strictLayout({
        S,
        screenW,
        totalH,
        frameD: 0.14 * S,
        footD: 0.36 * S,
        footH: 0.048 * S,
        postW,
        openingW,
        sillH,
        doorH,
        lintelH,
        lintelY: sillH + doorH + lintelH * 0.5,
        transomH,
        transomY: sillH + doorH + lintelH + transomH * 0.5,
        topCapH,
        topCapY: totalH - topCapH * 0.5,
        panelW,
        panelD: 0.032 * S,
        trackOffsetZ: 0.024 * S,
        slideStroke,
        closedXL: openingW * 0.5 - panelW * 0.5,
        closedXR: -openingW * 0.5 + panelW * 0.5,
        stileW: 0.046 * S,
        koshitaH: 0.34 * S,
        topRailH: 0.048 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_screen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_screen_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.64, metalness: 0.04, microKind: 'wood'
    });
    const matWashi = makeMat('mat_washi_paper', 'cloth_accent', {
        color: pal.washi, roughness: 0.88, metalness: 0.0, microKind: 'cloth',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.22 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_recess', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matKoshitaArt = makeCanvasDecal('mat_koshita_art', (ctx, w, h) => {
        ctx.fillStyle = pal.darkWood;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        // Subtle misty gold-leaf hills
        ctx.fillStyle = 'rgba(212, 162, 76, 0.26)';
        ctx.beginPath();
        ctx.moveTo(32, h - 32);
        ctx.quadraticCurveTo(w * 0.28, h * 0.48, w * 0.58, h * 0.68);
        ctx.quadraticCurveTo(w * 0.80, h * 0.42, w - 32, h * 0.62);
        ctx.lineTo(w - 32, h - 32);
        ctx.closePath();
        ctx.fill();

        // Stylized crescent moon
        ctx.fillStyle = 'rgba(247, 239, 224, 0.55)';
        ctx.beginPath();
        ctx.arc(w * 0.76, h * 0.34, h * 0.11, 0, Math.PI * 2);
        ctx.fill();

        // Stylized bamboo stalks and leaves
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        for (const bx of [w * 0.22, w * 0.34]) {
            ctx.beginPath();
            ctx.moveTo(bx, h - 34);
            ctx.lineTo(bx + 10, 46);
            ctx.stroke();
            for (let ny = 0.30; ny <= 0.78; ny += 0.22) {
                ctx.beginPath();
                ctx.moveTo(bx - 4, h * ny);
                ctx.lineTo(bx + 14, h * ny - 3);
                ctx.stroke();
            }
        }
        ctx.fillStyle = pal.brass;
        const leaves = [[0.24, 0.36, -0.5], [0.28, 0.44, 0.4], [0.36, 0.32, 0.5], [0.32, 0.56, -0.6], [0.40, 0.48, 0.3]];
        for (const [lx, ly, ang] of leaves) {
            ctx.save();
            ctx.translate(w * lx, h * ly);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(18, 0, 22, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_warm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_dark_wood) matByName.mat_screen_dark_wood.color.set(p.darkWood);
        if (matByName.mat_washi_paper) {
            matByName.mat_washi_paper.color.set(p.washi);
            setDayEmissive(matByName.mat_washi_paper, '#000000', 0.0);
            setNightEmissive(matByName.mat_washi_paper, g, 0.22);
        }
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_recess) matByName.mat_iron_recess.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.85);
        }
    });

    const frameGroup = makeGroup('screen_frame_group');
    animGroup.add(frameGroup);

    // ---- 1. Outer Timber Frame, Threshold Sill & Sculpted Stabilizer Feet ----
    const sillBeam = markNamedPart(makeMesh(
        'screen_sill_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.04 * S, L.sillH, L.frameD, 0.012 * S, 2, L.smooth)),
        matDarkWood
    ));
    sillBeam.position.set(0, L.sillH * 0.5, 0);
    frameGroup.add(sillBeam);

    // Twin metallic track rails embedded along sill top (stepped cleanly above sill)
    for (const tz of [-L.trackOffsetZ, L.trackOffsetZ]) {
        const tag = tz > 0 ? 'front' : 'rear';
        const trackRail = makeMesh(
            `screen_track_rail_${tag}`,
            makeRoundedBox(L.openingW + 0.02 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5),
            matIron
        );
        trackRail.position.set(0, L.sillH + 0.002 * S, tz);
        frameGroup.add(trackRail);
    }

    // Left & Right main pillars + freestanding stabilizer feet
    const postH = L.totalH - L.sillH * 0.5 - (hasTransom ? L.topCapH * 0.5 : 0);
    const postCenterY = L.sillH * 0.5 + postH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.frameD - 0.012 * S, 0.014 * S, 2, L.smooth));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, L.footH, L.footD, 0.014 * S, 2, L.smooth));
    const padGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.012 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.screenW * 0.5 - L.postW * 0.5);

        const post = markNamedPart(makeMesh(`screen_post_${tag}`, postGeo, matWood));
        post.position.set(px, postCenterY, 0);
        frameGroup.add(post);

        const foot = markNamedPart(makeMesh(`screen_foot_${tag}`, footGeo, matDarkWood));
        foot.position.set(px, L.footH * 0.5, 0);
        frameGroup.add(foot);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`screen_foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matBrass);
            pad.position.set(px, 0, sz * (L.footD * 0.5 - 0.055 * S));
            frameGroup.add(pad);
        }

        // Brass kanagu corner brackets at sill & lintel junctions
        for (const [bName, by] of [['bot', L.sillH + 0.015 * S], ['top', L.lintelY]]) {
            const bracket = makeMesh(
                `screen_brass_bracket_${tag}_${bName}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.068 * S, L.frameD + 0.008 * S, 0.008 * S, 1, 2.5)),
                matBrass
            );
            bracket.position.set(px, by, 0);
            frameGroup.add(bracket);
        }
    }
    postGeo.dispose();
    footGeo.dispose();
    padGeo.dispose();

    // Lintel beam above the sliding panels
    const lintelBeam = markNamedPart(makeMesh(
        'screen_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.06 * S, L.lintelH, L.frameD, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    lintelBeam.position.set(0, L.lintelY, 0);
    frameGroup.add(lintelBeam);

    // ---- 2. Optional Upper Ranma Transom & Asymmetric Side Andon Floor Lantern ----
    if (hasTransom) {
        // Curved overhanging top cornice beam
        const topCap = markNamedPart(makeMesh(
            'screen_top_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.14 * S, L.topCapH, L.frameD + 0.036 * S, 0.016 * S, 2, L.smooth)),
            matDarkWood
        ));
        topCap.position.set(0, L.topCapY, 0);
        frameGroup.add(topCap);

        // Top brass ridge trim
        const ridgeTrim = makeMesh(
            'screen_top_brass_trim',
            makeRoundedBox(L.screenW + 0.06 * S, 0.016 * S, L.frameD + 0.046 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        ridgeTrim.position.set(0, L.topCapY - L.topCapH * 0.36, 0);
        frameGroup.add(ridgeTrim);

        // Horizontal transom center rail (stepped thicker in Z than vertical slats to avoid Z-fighting)
        const transomMidRail = makeMesh(
            'screen_transom_mid_rail',
            makeRoundedBox(L.openingW + 0.02 * S, 0.024 * S, 0.034 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        transomMidRail.position.set(0, L.transomY, 0);
        frameGroup.add(transomMidRail);

        // Rhythmic vertical osa-ranma slats
        const slatCount = Math.max(6, Math.round(L.openingW / (0.16 * S)));
        const slatGeo = makeRoundedBox(0.022 * S, L.transomH + 0.02 * S, 0.022 * S, 0.004 * S, 1, 2.5);
        for (let i = 1; i < slatCount; i++) {
            const frac = i / slatCount;
            const sx = -L.openingW * 0.5 + frac * L.openingW;
            if (Math.abs(sx) < 0.13 * S) continue;
            const slat = makeMesh(`screen_ranma_slat_${i}`, slatGeo, matWood);
            slat.position.set(sx, L.transomY, 0);
            frameGroup.add(slat);
        }
        slatGeo.dispose();

        // Central carved diamond kumiko medallion in the transom
        const diamondPts = [[0, 0.105 * S], [0.13 * S, 0], [0, -0.105 * S], [-0.13 * S, 0]];
        const medallion = markNamedPart(makeMesh(
            'screen_ranma_medallion',
            bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.044 * S, 0.006 * S, { cornerRadius: 0.008 * S, cornerSegments: 2 })),
            matDarkWood
        ));
        medallion.position.set(0, L.transomY, 0);
        frameGroup.add(medallion);

        const crestCore = makeMesh(
            'screen_ranma_brass_crest',
            makeBeveledExtrude([[0, 0.056 * S], [0.072 * S, 0], [0, -0.056 * S], [-0.072 * S, 0]], 0.054 * S, 0.004 * S, { cornerRadius: 0.006 * S }),
            matBrass
        );
        crestCore.position.set(0, L.transomY, 0);
        frameGroup.add(crestCore);

        // Asymmetric hero accent: Traditional Andon floor lantern perched on a right-side (-X) timber plinth
        const lanX = -L.screenW * 0.5 - 0.11 * S;
        const lanZ = 0.08 * S;
        const lanW = 0.18 * S;
        const lanH = 0.34 * S;

        const lanPlinth = markNamedPart(makeMesh(
            'andon_lantern_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.footH, 0.24 * S, 0.012 * S, 2, L.smooth)),
            matDarkWood
        ));
        lanPlinth.position.set(lanX + 0.04 * S, L.footH * 0.5, lanZ);
        frameGroup.add(lanPlinth);

        const lanBase = makeMesh(
            'andon_lantern_base',
            makeRoundedBox(lanW, 0.026 * S, lanW, 0.006 * S, 1, 2.5),
            matWood
        );
        lanBase.position.set(lanX, L.footH + 0.010 * S, lanZ);
        frameGroup.add(lanBase);

        const lanTop = makeMesh(
            'andon_lantern_top_rim',
            makeRoundedBox(lanW + 0.016 * S, 0.024 * S, lanW + 0.016 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        lanTop.position.set(lanX, L.footH + lanH, lanZ);
        frameGroup.add(lanTop);

        const lanShade = markNamedPart(makeMesh(
            'andon_lantern_shade',
            makeRoundedBox(lanW - 0.026 * S, lanH - 0.032 * S, lanW - 0.026 * S, 0.010 * S, 2, 2.4),
            matWashi
        ));
        lanShade.position.set(lanX, L.footH + lanH * 0.5, lanZ);
        frameGroup.add(lanShade);

        const candleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.085 * S], [0.018 * S, 0.125 * S], [0, 0.14 * S]], 10);
        const lanCore = markNamedPart(makeMesh('andon_lantern_core', candleGeo, matGlow, false));
        lanCore.position.set(lanX, L.footH + 0.06 * S, lanZ);
        frameGroup.add(lanCore);
        candleGeo.dispose();

        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const postX = lanX + cx * (lanW * 0.5 - 0.012 * S);
                const postZ = lanZ + cz * (lanW * 0.5 - 0.012 * S);
                makeStrutBetween(
                    `andon_post_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                    [postX, L.footH + 0.008 * S, postZ],
                    [postX, L.footH + lanH + 0.004 * S, postZ],
                    0.009 * S,
                    matDarkWood,
                    { parent: frameGroup, embed: 0.006 * S }
                );
            }
        }
    }

    // ---- 3. Twin Sliding Shoji Panels (Prismatic Slide Joints on Dual Offset Tracks) ----
    const buildShojiPanel = (side, pivotNode, slideOffsetVal) => {
        const off = makeOffsetGroup(pivotNode, `door_${side}_slide_offset`, { pos: [slideOffsetVal, 0, 0] });
        const innerW = L.panelW - L.stileW * 2;
        const paperBotY = L.koshitaH;
        const paperTopY = L.doorH - L.topRailH;
        const paperH = paperTopY - paperBotY;
        const paperCenterY = paperBotY + paperH * 0.5;

        // Left & Right vertical stiles (embed 8mm into sill and lintel tracks)
        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.doorH + 0.016 * S, L.panelD, 0.006 * S, 2, L.smooth));
        for (const sx of [-1, 1]) {
            const stile = makeMesh(`shoji_${side}_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood);
            stile.position.set(sx * (L.panelW * 0.5 - L.stileW * 0.5), L.doorH * 0.5, 0);
            off.add(stile);
        }
        stileGeo.dispose();

        // Top rail & mid rail above koshita
        const topRail = makeMesh(
            `shoji_${side}_top_rail`,
            makeRoundedBox(innerW + 0.012 * S, L.topRailH, L.panelD - 0.004 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        topRail.position.set(0, L.doorH - L.topRailH * 0.5, 0);
        off.add(topRail);

        const midRail = makeMesh(
            `shoji_${side}_mid_rail`,
            makeRoundedBox(innerW + 0.012 * S, 0.036 * S, L.panelD - 0.004 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        midRail.position.set(0, L.koshitaH, 0);
        off.add(midRail);

        // Lower solid timber koshita kickboard panel + unobstructed front/back art decals
        const koshitaMesh = markNamedPart(makeMesh(
            `shoji_${side}_koshita`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.008 * S, L.koshitaH - 0.014 * S, L.panelD - 0.008 * S, 0.005 * S, 1, 2.5)),
            matDarkWood
        ));
        koshitaMesh.position.set(0, (L.koshitaH - 0.014 * S) * 0.5 + 0.004 * S, 0);
        off.add(koshitaMesh);

        const artW = innerW * 0.86;
        const artH = (L.koshitaH - 0.04 * S) * 0.82;
        mountSurfaceDecal(`shoji_${side}_art_front`, koshitaMesh, matKoshitaArt, [artW, artH], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: off
        });
        mountSurfaceDecal(`shoji_${side}_art_back`, koshitaMesh, matKoshitaArt, [artW, artH], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: off
        });

        // Translucent Washi rice-paper sheet
        const paperMesh = markNamedPart(makeMesh(
            `shoji_${side}_washi_paper`,
            makeRoundedBox(innerW + 0.008 * S, paperH + 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4),
            matWashi
        ));
        paperMesh.position.set(0, paperCenterY, 0);
        off.add(paperMesh);

        // Kumiko latticework: vertical mullions (Z = 0.016*S) vs horizontal rails (Z = 0.022*S) for zero Z-fighting
        const vCols = 3;
        const vMullGeo = makeRoundedBox(0.014 * S, paperH + 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
        for (let c = 1; c < vCols; c++) {
            const mx = -innerW * 0.5 + (c / vCols) * innerW;
            const mull = makeMesh(`shoji_${side}_kumiko_v_${c}`, vMullGeo, matWood);
            mull.position.set(mx, paperCenterY, 0);
            off.add(mull);
        }
        vMullGeo.dispose();

        const hRows = 5;
        const hBarGeo = makeRoundedBox(innerW + 0.008 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4);
        for (let r = 1; r < hRows; r++) {
            const my = paperBotY + (r / hRows) * paperH;
            const bar = makeMesh(`shoji_${side}_kumiko_h_${r}`, hBarGeo, matWood);
            bar.position.set(0, my, 0);
            off.add(bar);
        }
        hBarGeo.dispose();

        // Recessed Hikite finger pulls mounted on BOTH front (+Z) and back (-Z) stiles
        const pullSideX = (side === 'l' ? 1 : -1) * (L.panelW * 0.5 - L.stileW * 0.5);
        const pullY = 0.88 * S;
        for (const fz of [1, -1]) {
            const fTag = fz > 0 ? 'front' : 'back';
            const pullBezel = makeMesh(
                `shoji_${side}_hikite_bezel_${fTag}`,
                makeRecessedPanel(0.032 * S, 0.095 * S, 0.010 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: fz > 0 ? '+z' : '-z' }),
                matBrass
            );
            pullBezel.position.set(pullSideX, pullY, fz * (L.panelD * 0.5 + 0.002 * S));
            const pullCore = makeMesh(
                `shoji_${side}_hikite_pocket_${fTag}`,
                makeRoundedBox(0.018 * S, 0.074 * S, 0.004 * S, 0.002 * S, 1, 2.4),
                matIron
            );
            pullCore.position.set(pullSideX, pullY, fz * (L.panelD * 0.5 + 0.001 * S));
            off.add(pullBezel, pullCore);
        }

        return off;
    };

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.closedXL, L.sillH, L.trackOffsetZ], {
        role: 'sliding_door', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.slideStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = buildShojiPanel('l', doorLPivot, -openAmount * L.slideStroke);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.closedXR, L.sillH, -L.trackOffsetZ], {
        role: 'sliding_door', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.slideStroke] }, defaultOpenRatio: 0
    }));
    const doorROff = buildShojiPanel('r', doorRPivot, 0);

    // ---- 4. Sockets & Colliders ----
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, L.frameD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(frameGroup, { name: 'col_screen_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_screen_door_l', type: 'box', parentNode: doorLPivot, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_screen_door_r', type: 'box', parentNode: doorRPivot, layer: 'prop' });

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