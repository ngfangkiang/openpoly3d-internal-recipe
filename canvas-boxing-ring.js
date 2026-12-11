// Asset: canvas_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center
export const meta = {
    id: 'canvas_boxing_ring',
    name: 'Canvas Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_stage', 'gym_equipment', 'surface_placement'],
    sceneTags: ['boxing', 'ring', 'canvas', 'gym', 'fitness', 'arena', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_championship', options: ['classic_championship', 'vintage_canvas', 'neon_fight_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        ropeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasCornerKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Pro Ring', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 4.8, ropeCount: 4, hasCornerKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sparring Ring', values: { colorway: 'vintage_canvas', accentColor: '', ringSpan: 4.0, ropeCount: 3, hasCornerKit: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Title Arena', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 5.6, ropeCount: 4, hasCornerKit: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Fight Night Broadcast', values: { colorway: 'neon_fight_night', accentColor: '#00E5FF', ringSpan: 4.8, ropeCount: 4, hasCornerKit: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Vintage Gym Club', values: { colorway: 'vintage_canvas', accentColor: '#FF9E2C', ringSpan: 4.4, ropeCount: 3, hasCornerKit: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_leather_punching_bag', 'gym_speed_bag_platform', 'ringside_score_table', 'boxing_corner_gear_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_championship', 'vintage_canvas', 'neon_fight_night'], 'classic_championship');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 4.0, 5.6, 4.8);
    const ropeCount = clampInt(options.ropeCount, 3, 4, 4);
    const hasCornerKit = options.hasCornerKit !== undefined ? Boolean(options.hasCornerKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, ropeCount, hasCornerKit, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_championship: {
            canvas: '#D9E4EC', apron: '#1E2A44', steel: '#2F3640', brass: '#D4A24C',
            red: '#C93B4B', blue: '#2F6FD6', white: '#F2EFE9', wood: '#8B5A2B', glow: '#FF9E2C'
        },
        vintage_canvas: {
            canvas: '#DFD2B8', apron: '#5C3A28', steel: '#3A3A3C', brass: '#C69342',
            red: '#A83232', blue: '#2E4F78', white: '#EFE5D1', wood: '#6E4726', glow: '#FFBE42'
        },
        neon_fight_night: {
            canvas: '#2A3140', apron: '#161B26', steel: '#232832', brass: '#B8C4D0',
            red: '#E03E5A', blue: '#1F8EF1', white: '#E2E9F2', wood: '#4A3C32', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_championship;
    const glowHex = resolveHex(accentColor, pal.glow);

    const outerSpan = ringSpan * S;
    const apronW = 0.42 * S;
    const L = strictLayout({
        S,
        outerSpan,
        outerHalf: outerSpan * 0.5,
        skirtSpan: outerSpan - 0.14 * S,
        skirtHalf: (outerSpan - 0.14 * S) * 0.5,
        apronW,
        postHalf: outerSpan * 0.5 - apronW,
        innerHalf: outerSpan * 0.5 - apronW - 0.14 * S,
        deckH: 0.90 * S,
        matThick: 0.14 * S,
        skirtH: 0.76 * S,
        postH: 1.46 * S,
        rPost: 0.068 * S,
        rRope: 0.022 * S,
        ropeCount,
        hasCornerKit: hasCornerKit ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matCanvas = makeMat('mat_ring_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matApron = makeMat('mat_ring_apron', 'cloth_accent', {
        color: pal.apron, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRed = makeMat('mat_ring_red', 'secondary_trim', {
        color: pal.red, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matBlue = makeMat('mat_ring_blue', 'secondary_trim', {
        color: pal.blue, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matWhite = makeMat('mat_ring_white', 'secondary_trim', {
        color: pal.white, roughness: 0.62, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_ring_rubber', 'primary_surface', {
        color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_championship;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_apron) matByName.mat_ring_apron.color.set(p.apron);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_red) matByName.mat_ring_red.color.set(p.red);
        if (matByName.mat_ring_blue) matByName.mat_ring_blue.color.set(p.blue);
        if (matByName.mat_ring_white) matByName.mat_ring_white.color.set(p.white);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.18);
            setNightEmissive(matByName.mat_ring_glow, g, 1.50);
        }
    });

    // 1. Primary Structure: Undercarriage Frame, Recessed Skirt Panels & Canvas Mat Deck
    const underCore = markNamedPart(makeMesh(
        'ring_undercarriage_core',
        makeRoundedBox(L.skirtSpan - 0.16 * S, L.skirtH - 0.12 * S, L.skirtSpan - 0.16 * S, 0.04 * S, 1, 2.5),
        matSteel
    ));
    underCore.position.set(0, L.skirtH * 0.5 + 0.04 * S, 0);
    animGroup.add(underCore);

    const skirtGeo = makeRecessedPanel(L.skirtSpan - 0.24 * S, L.skirtH - 0.10 * S, 0.07 * S, 0.07 * S, 0.032 * S, 0.012 * S);
    const skirtPanels = {};
    for (const [sideTag, sx, sz, ry] of [
        ['front', 0, L.skirtHalf - 0.035 * S, 0],
        ['back', 0, -(L.skirtHalf - 0.035 * S), Math.PI],
        ['left', L.skirtHalf - 0.035 * S, 0, Math.PI * 0.5],
        ['right', -(L.skirtHalf - 0.035 * S), 0, -Math.PI * 0.5]
    ]) {
        const panel = markNamedPart(makeMesh(`ring_skirt_panel_${sideTag}`, skirtGeo, matApron));
        panel.position.set(sx, L.skirtH * 0.5 + 0.04 * S, sz);
        panel.rotation.y = ry;
        animGroup.add(panel);
        skirtPanels[sideTag] = panel;
    }
    skirtGeo.dispose();

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.skirtH + 0.04 * S, 0.18 * S, 0.026 * S, 2, 2.5));
    const footGeo = makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.skirtHalf - 0.06 * S);
            const lz = sz * (L.skirtHalf - 0.06 * S);
            const leg = markNamedPart(makeMesh(`ring_base_leg_${tag}`, legGeo, matSteel));
            leg.position.set(lx, (L.skirtH + 0.04 * S) * 0.5, lz);
            const foot = makeMesh(`ring_base_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0.03 * S, lz);
            animGroup.add(leg, foot);
        }
    }
    legGeo.dispose();
    footGeo.dispose();

    const subDeck = markNamedPart(makeMesh(
        'ring_sub_deck_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.outerSpan - 0.06 * S, 0.07 * S, L.outerSpan - 0.06 * S, 0.018 * S, 2, 2.5)),
        matSteel
    ));
    subDeck.position.set(0, L.deckH - L.matThick - 0.015 * S, 0);
    animGroup.add(subDeck);

    const canvasDeck = markNamedPart(makeMesh(
        'ring_canvas_deck',
        makeRoundedBox(L.outerSpan, L.matThick, L.outerSpan, 0.042 * S, 2, 2.35),
        matCanvas
    ));
    canvasDeck.position.set(0, L.deckH - L.matThick * 0.5, 0);
    animGroup.add(canvasDeck);

    // Localized Under-Lip Night LED Accent Strips (<= 10% surface area)
    const ledLen = L.skirtSpan * 0.72;
    const ledGeoZ = makeRoundedBox(ledLen, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const ledGeoX = makeRoundedBox(0.022 * S, 0.022 * S, ledLen, 0.006 * S, 1, 2.5);
    const ledY = L.deckH - L.matThick - 0.042 * S;
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`ring_led_strip_${sz > 0 ? 'f' : 'b'}`, ledGeoZ, matGlow, false);
        strip.position.set(0, ledY, sz * (L.skirtHalf + 0.012 * S));
        animGroup.add(strip);
    }
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`ring_led_strip_${sx > 0 ? 'l' : 'r'}`, ledGeoX, matGlow, false);
        strip.position.set(sx * (L.skirtHalf + 0.012 * S), ledY, 0);
        animGroup.add(strip);
    }
    ledGeoZ.dispose();
    ledGeoX.dispose();

    // 512px Center Canvas Emblem Decal & Front/Back Apron Banners
    const matCenterLogo = makeCanvasDecal('mat_ring_center_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.strokeStyle = pal.red;
        ctx2d.lineWidth = 22;
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.strokeStyle = pal.blue;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();

        ctx2d.fillStyle = pal.apron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TITLE', cx, cy - 26, w * 0.54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BOXING', cx, cy + 28, w * 0.54);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.85, metalness: 0.02 });
    const emblemD = Math.min(L.innerHalf * 1.15, 1.85 * S);
    mountSurfaceDecal('ring_canvas_center_emblem', canvasDeck, matCenterLogo, [emblemD, emblemD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matBanner = makeCanvasDecal('mat_ring_apron_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.apron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.red;
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillStyle = pal.blue;
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 24, w - 28, h - 48);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPIONSHIP RING', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 160, roughness: 0.78, metalness: 0.04 });
    const bannerW = Math.min(L.skirtSpan * 0.58, 2.5 * S);
    mountSurfaceDecal('ring_apron_banner_front', skirtPanels.front, matBanner, [bannerW, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('ring_apron_banner_back', skirtPanels.back, matBanner, [bannerW, 0.42 * S], {
        face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 2. Secondary Structure: 4 Corner Posts, Corner Cushions, Turnbuckles & Ropes
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.38, 0],
        [L.rPost * 1.38, 0.07 * S],
        [L.rPost * 1.05, 0.11 * S],
        [L.rPost, 0.14 * S],
        [L.rPost, L.postH - 0.10 * S],
        [L.rPost * 1.18, L.postH - 0.07 * S],
        [L.rPost * 1.18, L.postH - 0.03 * S],
        [L.rPost * 0.65, L.postH],
        [0, L.postH]
    ], 12);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.014 * S, 1, 2.5));
    const postRingGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.14, 0], [L.rPost * 1.14, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const cushionGeo = makeRoundedBox(0.18 * S, L.postH * 0.76, 0.14 * S, 0.048 * S, 2, 2.2);
    const turnbuckleGeo = makeLatheProfile([
        [0, -0.07 * S], [0.022 * S, -0.07 * S], [0.034 * S, -0.045 * S],
        [0.034 * S, 0.045 * S], [0.022 * S, 0.07 * S], [0, 0.07 * S]
    ], 10);

    const corners = [
        { tag: 'red_lf', sx: 1, sz: 1, padMat: matRed },
        { tag: 'white_rf', sx: -1, sz: 1, padMat: matWhite },
        { tag: 'blue_rb', sx: -1, sz: -1, padMat: matBlue },
        { tag: 'white_lb', sx: 1, sz: -1, padMat: matWhite }
    ];

    for (const c of corners) {
        const px = c.sx * L.postHalf;
        const pz = c.sz * L.postHalf;
        const post = markNamedPart(makeMesh(`ring_corner_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, L.deckH - 0.02 * S, pz);
        const gusset = makeMesh(`ring_post_gusset_${c.tag}`, gussetGeo, matBrass);
        gusset.position.set(px, L.deckH + 0.012 * S, pz);
        const glowCollar = makeMesh(`ring_post_glow_${c.tag}`, postRingGeo, matGlow, false);
        glowCollar.position.set(px, L.deckH + L.postH - 0.14 * S, pz);
        animGroup.add(post, gusset, glowCollar);

        const pad = markNamedPart(makeMesh(`ring_corner_cushion_${c.tag}`, cushionGeo, c.padMat));
        pad.position.set(px - c.sx * 0.17 * S, L.deckH + L.postH * 0.50, pz - c.sz * 0.17 * S);
        pad.rotation.y = Math.atan2(-c.sx, -c.sz);
        animGroup.add(pad);
    }
    postGeo.dispose();
    gussetGeo.dispose();
    postRingGeo.dispose();
    cushionGeo.dispose();

    const ropeHeights = ropeCount === 3
        ? [0.42, 0.84, 1.26]
        : [0.34, 0.65, 0.96, 1.27];
    const ropeMats = ropeCount === 3
        ? [matBlue, matWhite, matRed]
        : [matBlue, matWhite, matWhite, matRed];

    const sides = [
        { tag: 'front', a: [-1, 1], b: [1, 1], isX: true },
        { tag: 'back', a: [1, -1], b: [-1, -1], isX: true },
        { tag: 'left', a: [1, 1], b: [1, -1], isX: false },
        { tag: 'right', a: [-1, -1], b: [-1, 1], isX: false }
    ];

    for (let ri = 0; ri < ropeHeights.length; ri++) {
        const ry = L.deckH + ropeHeights[ri] * S;
        const rMat = ropeMats[ri];
        for (const side of sides) {
            const ax = side.a[0] * L.postHalf;
            const az = side.a[1] * L.postHalf;
            const bx = side.b[0] * L.postHalf;
            const bz = side.b[1] * L.postHalf;
            const dx = bx - ax;
            const dz = bz - az;
            const len = Math.hypot(dx, dz);
            const ux = dx / len;
            const uz = dz / len;
            const inset = 0.24 * S;

            const p0 = [ax + ux * inset, ry, az + uz * inset];
            const p3 = [bx - ux * inset, ry, bz - uz * inset];
            const sag = 0.018 * S;
            const pts = [
                p0,
                [ax + dx * 0.28, ry - sag * 0.72, az + dz * 0.28],
                [ax + dx * 0.50, ry - sag, az + dz * 0.50],
                [ax + dx * 0.72, ry - sag * 0.72, az + dz * 0.72],
                p3
            ];
            const ropeGeo = makeTaperedTube(pts, L.rRope, 12, 8, { capEnds: true });
            const rope = makeMesh(`ring_rope_${side.tag}_${ri + 1}`, ropeGeo, rMat);
            animGroup.add(rope);
            ropeGeo.dispose();

            // Turnbuckle sleeves & tension rods connecting rope ends into corner posts
            for (const [endTag, px, pz, dirSign] of [['a', ax, az, 1], ['b', bx, bz, -1]]) {
                const tx = px + ux * dirSign * 0.16 * S;
                const tz = pz + uz * dirSign * 0.16 * S;
                const tb = makeMesh(`ring_turnbuckle_${side.tag}_${ri + 1}_${endTag}`, turnbuckleGeo, matBrass);
                tb.position.set(tx, ry, tz);
                if (side.isX) {
                    tb.rotation.z = Math.PI * 0.5;
                } else {
                    tb.rotation.x = Math.PI * 0.5;
                }
                animGroup.add(tb);
                makeStrutBetween(
                    `ring_eyebolt_${side.tag}_${ri + 1}_${endTag}`,
                    [px, ry, pz],
                    [px + ux * dirSign * (inset + 0.02 * S), ry, pz + uz * dirSign * (inset + 0.02 * S)],
                    0.011 * S, matSteel, { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
                );
            }
        }
    }
    turnbuckleGeo.dispose();

    // Vertical Rope Spacer Straps on all 4 sides
    const spacerH = (ropeHeights[ropeHeights.length - 1] - ropeHeights[0]) * S + 0.08 * S;
    const spacerMidY = L.deckH + (ropeHeights[0] + ropeHeights[ropeHeights.length - 1]) * 0.5 * S;
    const spacerGeo = makeRoundedBox(0.055 * S, spacerH, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const side of sides) {
        for (const frac of [-0.26, 0.26]) {
            const sx = side.isX ? frac * (L.postHalf * 2) : side.a[0] * L.postHalf;
            const sz = side.isX ? side.a[1] * L.postHalf : frac * (L.postHalf * 2);
            const strap = makeMesh(`ring_rope_spacer_${side.tag}_${frac > 0 ? 'p' : 'n'}`, spacerGeo, matWhite);
            strap.position.set(sx, spacerMidY, sz);
            animGroup.add(strap);
        }
    }
    spacerGeo.dispose();

    // 3. Tertiary & Role Details: Corner Entry Steps, Fighter Stools, Bucket & Ringside Bell
    if (hasCornerKit) {
        // Twin Steel Entry Steps at Neutral Corners (-X, +Z) and (+X, -Z)
        const stepCount = 3;
        const stepW = 0.78 * S;
        const stepD = 0.28 * S;
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, 0.055 * S, stepD, 0.012 * S, 1, 2.5));
        const gripGeo = makeRoundedBox(stepW - 0.08 * S, 0.014 * S, stepD - 0.06 * S, 0.005 * S, 1, 2.5);

        for (const [stTag, sx, sz, dirZ] of [
            ['front_right', -(L.outerHalf - 0.62 * S), L.outerHalf, 1],
            ['back_left', L.outerHalf - 0.62 * S, -L.outerHalf, -1]
        ]) {
            const topZ = sz + dirZ * 0.14 * S;
            const botZ = sz + dirZ * (0.14 + (stepCount - 1) * 0.27) * S;
            for (let ti = 0; ti < stepCount; ti++) {
                const ty = (L.deckH * 0.28) + ti * (L.deckH * 0.27);
                const tz = sz + dirZ * (0.14 + (stepCount - 1 - ti) * 0.27) * S;
                const tread = markNamedPart(makeMesh(`ring_step_tread_${stTag}_${ti + 1}`, treadGeo, matSteel));
                tread.position.set(sx, ty, tz);
                const grip = makeMesh(`ring_step_grip_${stTag}_${ti + 1}`, gripGeo, matRubber);
                grip.position.set(sx, ty + 0.032 * S, tz);
                animGroup.add(tread, grip);
            }
            for (const railSign of [-1, 1]) {
                const rx = sx + railSign * (stepW * 0.44);
                makeStrutBetween(`ring_step_stringer_${stTag}_${railSign > 0 ? 'l' : 'r'}`, [rx, 0.03 * S, botZ + dirZ * 0.08 * S], [rx, L.deckH - 0.06 * S, sz - dirZ * 0.04 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
                makeStrutBetween(`ring_step_leg_${stTag}_${railSign > 0 ? 'l' : 'r'}`, [rx, 0.02 * S, topZ], [rx, L.deckH - 0.08 * S, topZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
            }
        }
        treadGeo.dispose();
        gripGeo.dispose();

        // Fighter Corner Stools (Red & Blue corners)
        const rStool = 0.18 * S;
        const stoolH = 0.46 * S;
        const seatGeo = makeLatheProfile([
            [0, 0], [rStool * 0.94, 0], [rStool, 0.025 * S], [rStool, 0.065 * S], [rStool * 0.88, 0.08 * S], [0, 0.08 * S]
        ], 14);
        for (const [scTag, sx, sz, seatMat] of [
            ['red', L.innerHalf - 0.36 * S, L.innerHalf - 0.36 * S, matRed],
            ['blue', -(L.innerHalf - 0.36 * S), -(L.innerHalf - 0.36 * S), matBlue]
        ]) {
            const seat = markNamedPart(makeMesh(`ring_corner_stool_${scTag}`, seatGeo, seatMat));
            seat.position.set(sx, L.deckH + stoolH - 0.06 * S, sz);
            animGroup.add(seat);
            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.06;
                makeStrutBetween(
                    `ring_stool_leg_${scTag}_${li + 1}`,
                    [sx + Math.cos(ang) * rStool * 0.88, L.deckH - 0.008 * S, sz + Math.sin(ang) * rStool * 0.88],
                    [sx + Math.cos(ang) * rStool * 0.56, L.deckH + stoolH - 0.04 * S, sz + Math.sin(ang) * rStool * 0.56],
                    0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
                );
            }
        }
        seatGeo.dispose();

        // Ringside Brass Bell Stand & Hammer (Asymmetric Focal Accent on +Z Front-Left Apron)
        const bellX = L.outerHalf - 0.55 * S;
        const bellZ = L.outerHalf + 0.24 * S;
        const bellBase = markNamedPart(makeMesh('ring_bell_stand_base', makeRoundedBox(0.32 * S, 0.05 * S, 0.32 * S, 0.014 * S, 1, 2.5), matSteel));
        bellBase.position.set(bellX, 0.025 * S, bellZ);
        const bellShelf = makeMesh('ring_bell_stand_top', makeRoundedBox(0.34 * S, 0.045 * S, 0.34 * S, 0.012 * S, 1, 2.5), matWood);
        bellShelf.position.set(bellX, L.deckH - 0.04 * S, bellZ);
        animGroup.add(bellBase, bellShelf);
        makeStrutBetween('ring_bell_stand_post', [bellX, 0.03 * S, bellZ], [bellX, L.deckH - 0.04 * S, bellZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('ring_bell_stand_brace', [bellX, L.deckH - 0.14 * S, bellZ], [bellX, L.deckH - 0.14 * S, L.skirtHalf - 0.02 * S], 0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const rBell = 0.125 * S;
        const bellGeo = makeLatheProfile([
            [0, 0], [rBell, 0], [rBell, 0.024 * S], [rBell * 0.88, 0.068 * S],
            [rBell * 0.48, 0.098 * S], [0.020 * S, 0.108 * S], [0.024 * S, 0.132 * S], [0, 0.138 * S]
        ], 14);
        const bellMesh = markNamedPart(makeMesh('ring_timekeeper_bell', bellGeo, matBrass));
        bellMesh.position.set(bellX, L.deckH - 0.022 * S, bellZ);
        animGroup.add(bellMesh);
        bellGeo.dispose();

        const malletHead = makeMesh('ring_bell_mallet_head', makeRoundedBox(0.055 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.5), matWood);
        malletHead.position.set(bellX + 0.10 * S, L.deckH + 0.004 * S, bellZ + 0.10 * S);
        malletHead.rotation.y = 0.42;
        animGroup.add(malletHead);
        makeStrutBetween('ring_bell_mallet_handle', [bellX - 0.06 * S, L.deckH + 0.002 * S, bellZ + 0.12 * S], [bellX + 0.10 * S, L.deckH + 0.004 * S, bellZ + 0.10 * S], 0.010 * S, matWood, { parent: animGroup, embed: 0.01 * S });

        // Corner Galvanized Water Bucket & Draped Towel on Red Corner Apron
        const rBucket = 0.12 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0], [rBucket * 0.78, 0], [rBucket, 0.24 * S], [rBucket * 0.90, 0.24 * S],
            [rBucket * 0.72, 0.03 * S], [0, 0.03 * S]
        ], 12);
        const bucket = markNamedPart(makeMesh('ring_corner_bucket', bucketGeo, matBrass));
        bucket.position.set(L.outerHalf - 0.20 * S, L.deckH - 0.008 * S, L.postHalf - 0.34 * S);
        const towel = makeMesh('ring_corner_towel', makeRoundedBox(0.22 * S, 0.045 * S, 0.16 * S, 0.016 * S, 2, 2.2), matWhite);
        towel.position.set(L.outerHalf - 0.20 * S, L.deckH + 0.020 * S, L.postHalf - 0.64 * S);
        towel.rotation.y = 0.18;
        animGroup.add(bucket, towel);
        bucketGeo.dispose();
    }

    // 4. Sockets & Analytical Colliders (Deck + 4 Rope Walls = 5 Colliders)
    addSocket('tabletop_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('seat_point_1', animGroup, [L.innerHalf - 0.36 * S, L.deckH + 0.46 * S, L.innerHalf - 0.36 * S], [0, -Math.PI * 0.75, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-(L.innerHalf - 0.36 * S), L.deckH + 0.46 * S, -(L.innerHalf - 0.36 * S)], [0, Math.PI * 0.25, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_ring_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.outerHalf, L.deckH * 0.5, L.outerHalf], layer: 'prop'
    });
    const ropeWallH = L.postH * 0.45;
    const ropeWallY = L.deckH + L.postH * 0.5;
    addCollider({ name: 'col_rope_front', type: 'box', parentNode: animGroup, center: [0, ropeWallY, L.postHalf], halfExtents: [L.postHalf, ropeWallH, 0.08 * S], layer: 'prop' });
    addCollider({ name: 'col_rope_back', type: 'box', parentNode: animGroup, center: [0, ropeWallY, -L.postHalf], halfExtents: [L.postHalf, ropeWallH, 0.08 * S], layer: 'prop' });
    addCollider({ name: 'col_rope_left', type: 'box', parentNode: animGroup, center: [L.postHalf, ropeWallY, 0], halfExtents: [0.08 * S, ropeWallH, L.postHalf], layer: 'prop' });
    addCollider({ name: 'col_rope_right', type: 'box', parentNode: animGroup, center: [-L.postHalf, ropeWallY, 0], halfExtents: [0.08 * S, ropeWallH, L.postHalf], layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}