// Asset: roped_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Championship elevated roped boxing ring with corner pads, turnbuckles, stairs, stools & bell stand.

export const meta = {
    id: 'roped_boxing_ring',
    name: 'Roped Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boxing_arena', 'gym_equipment', 'surface_placement'],
    sceneTags: ['boxing', 'ring', 'gym', 'fitness', 'arena', 'ropes', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_classic', options: ['championship_classic', 'vintage_leather', 'neon_fight_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.2 },
        ropeTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasCornerGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Classic', values: { colorway: 'championship_classic', accentColor: '', ringSpan: 5.2, ropeTiers: 4, hasCornerGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sparring Ring', values: { colorway: 'vintage_leather', accentColor: '', ringSpan: 4.4, ropeTiers: 3, hasCornerGear: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Arena Ring', values: { colorway: 'championship_classic', accentColor: '', ringSpan: 6.2, ropeTiers: 4, hasCornerGear: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Fight Night Arena', values: { colorway: 'neon_fight_night', accentColor: '#00E5FF', ringSpan: 5.4, ropeTiers: 4, hasCornerGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage 3-Rope Ring', values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', ringSpan: 5.0, ropeTiers: 3, hasCornerGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_punching_bag_stand', 'gym_weight_rack', 'ringside_scoreboard_console', 'boxing_gloves_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_classic', 'vintage_leather', 'neon_fight_night'], 'championship_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 4.4, 6.2, 5.2);
    const ropeTiers = clampInt(options.ropeTiers, 3, 4, 4);
    const hasCornerGear = options.hasCornerGear !== undefined ? Boolean(options.hasCornerGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, ropeTiers, hasCornerGear, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        championship_classic: {
            canvas: '#DCE3EC', skirt: '#1F3A68', steel: '#3A414A', chrome: '#C6D0DC',
            red: '#C93B4B', blue: '#2F6FD6', white: '#F2F5F9',
            ropeTop: '#C93B4B', ropeMid: '#EEF3F8', ropeBot: '#2F6FD6',
            wood: '#8C5E35', rubber: '#262B33', glow: '#FF9E2C'
        },
        vintage_leather: {
            canvas: '#D9C7A6', skirt: '#5E2C28', steel: '#413B38', chrome: '#D4A24C',
            red: '#A83232', blue: '#305478', white: '#EAE0CC',
            ropeTop: '#B58952', ropeMid: '#C8A472', ropeBot: '#8A6238',
            wood: '#6E4726', rubber: '#2B2624', glow: '#FFBE42'
        },
        neon_fight_night: {
            canvas: '#323A4A', skirt: '#181C26', steel: '#252B36', chrome: '#B8C4D0',
            red: '#E03E5A', blue: '#1E88E5', white: '#DCE4EE',
            ropeTop: '#E03E5A', ropeMid: '#263042', ropeBot: '#1E88E5',
            wood: '#5A4030', rubber: '#1B1F27', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ringW: ringSpan * S,
        halfW: ringSpan * 0.5 * S,
        deckY: 0.84 * S,
        matH: 0.14 * S,
        skirtH: 0.62 * S,
        apronMargin: 0.44 * S,
        postOff: (ringSpan * 0.5 - 0.38) * S,
        postAboveH: 1.44 * S,
        rPost: 0.068 * S,
        rLeg: 0.048 * S,
        rRope: 0.022 * S,
        ropeSpan: (ringSpan - 0.76) * S,
        ropeBotY: (0.84 + 0.34) * S,
        ropeTopY: (0.84 + 1.24) * S,
        padW: 0.18 * S,
        padD: 0.13 * S,
        padH: 1.12 * S,
        turnbuckleLen: 0.24 * S,
        stairW: 0.96 * S,
        stairD: 0.88 * S,
        stoolH: 0.46 * S,
        rStool: 0.17 * S,
        ropeTiers,
        hasCornerGear: hasCornerGear ? 1 : 0
    });

    const matCanvas = makeMat('mat_ring_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matSkirt = makeMat('mat_ring_skirt', 'cloth_accent', {
        color: pal.skirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matChrome = makeMat('mat_ring_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRedCorner = makeMat('mat_ring_red', 'secondary_trim', {
        color: pal.red, roughness: 0.44, metalness: 0.04, microKind: 'leather'
    });
    const matBlueCorner = makeMat('mat_ring_blue', 'secondary_trim', {
        color: pal.blue, roughness: 0.44, metalness: 0.04, microKind: 'leather'
    });
    const matWhiteCorner = makeMat('mat_ring_white', 'secondary_trim', {
        color: pal.white, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matRopeTop = makeMat('mat_ring_rope_top', 'cloth_accent', {
        color: pal.ropeTop, roughness: 0.66, metalness: 0.02, microKind: 'rubber'
    });
    const matRopeMid = makeMat('mat_ring_rope_mid', 'cloth_accent', {
        color: pal.ropeMid, roughness: 0.66, metalness: 0.02, microKind: 'rubber'
    });
    const matRopeBot = makeMat('mat_ring_rope_bot', 'cloth_accent', {
        color: pal.ropeBot, roughness: 0.66, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_skirt) matByName.mat_ring_skirt.color.set(p.skirt);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_chrome) matByName.mat_ring_chrome.color.set(p.chrome);
        if (matByName.mat_ring_red) matByName.mat_ring_red.color.set(p.red);
        if (matByName.mat_ring_blue) matByName.mat_ring_blue.color.set(p.blue);
        if (matByName.mat_ring_white) matByName.mat_ring_white.color.set(p.white);
        if (matByName.mat_ring_rope_top) matByName.mat_ring_rope_top.color.set(p.ropeTop);
        if (matByName.mat_ring_rope_mid) matByName.mat_ring_rope_mid.color.set(p.ropeMid);
        if (matByName.mat_ring_rope_bot) matByName.mat_ring_rope_bot.color.set(p.ropeBot);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_ring_rubber) matByName.mat_ring_rubber.color.set(p.rubber);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.14);
            setNightEmissive(matByName.mat_ring_glow, g, 1.55);
        }
    });

    // ---- Primary: Elevated Steel Sub-Frame, Draped Skirt & Padded Canvas Deck ----
    const deckBaseY = L.deckY - L.matH;
    const subFrame = markNamedPart(makeMesh(
        'ring_steel_subframe',
        makeRoundedBox(L.ringW - 0.16 * S, 0.16 * S, L.ringW - 0.16 * S, 0.025 * S, 2, 2.5),
        matSteel
    ));
    subFrame.position.set(0, deckBaseY - 0.08 * S, 0);
    animGroup.add(subFrame);

    const canvasDeck = markNamedPart(makeMesh(
        'ring_canvas_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ringW, L.matH, L.ringW, 0.042 * S, 2, 2.35)),
        matCanvas
    ));
    canvasDeck.position.set(0, L.deckY - L.matH * 0.5, 0);
    animGroup.add(canvasDeck);

    const skirtW = L.ringW - 0.06 * S;
    const skirtY = deckBaseY - L.skirtH * 0.5 + 0.02 * S;
    const skirtBlock = markNamedPart(makeMesh(
        'ring_apron_skirt',
        makeRoundedBox(skirtW, L.skirtH, skirtW, 0.032 * S, 2, 2.45),
        matSkirt
    ));
    skirtBlock.position.set(0, skirtY, 0);
    animGroup.add(skirtBlock);

    const hemTrim = makeMesh(
        'ring_skirt_hem_trim',
        makeRoundedBox(skirtW + 0.024 * S, 0.052 * S, skirtW + 0.024 * S, 0.014 * S, 1, 2.5),
        matRubber
    );
    hemTrim.position.set(0, deckBaseY - L.skirtH + 0.036 * S, 0);
    animGroup.add(hemTrim);

    // Localized under-lip LED strip (4 recessed slim strips under canvas overhang)
    const ledLen = skirtW - 0.36 * S;
    const ledGeoZ = makeRoundedBox(ledLen, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const ledGeoX = makeRoundedBox(0.018 * S, 0.020 * S, ledLen, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'f' : 'b';
        const stripZ = makeMesh(`ring_led_strip_${tagZ}`, ledGeoZ, matGlow, false);
        stripZ.position.set(0, deckBaseY - 0.018 * S, sgn * (skirtW * 0.5 + 0.012 * S));
        animGroup.add(stripZ);

        const tagX = sgn > 0 ? 'l' : 'r';
        const stripX = makeMesh(`ring_led_strip_${tagX}`, ledGeoX, matGlow, false);
        stripX.position.set(sgn * (skirtW * 0.5 + 0.012 * S), deckBaseY - 0.018 * S, 0);
        animGroup.add(stripX);
    }
    ledGeoZ.dispose();
    ledGeoX.dispose();

    // Support Legs, Rubber Floor Pads & Under-Chassis Cross-Bracing (Zero Floating)
    const legH = deckBaseY - 0.04 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.15, 0], [L.rLeg * 1.15, 0.04 * S],
        [L.rLeg, 0.06 * S], [L.rLeg, legH], [0, legH]
    ], 10);
    const footPadGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.010 * S, 1, 2.5);
    const legOff = L.halfW - 0.34 * S;

    const legCoords = [
        [-legOff, -legOff, 'rb'], [legOff, -legOff, 'lb'],
        [-legOff, legOff, 'rf'], [legOff, legOff, 'lf'],
        [0, legOff, 'mf'], [0, -legOff, 'mb'],
        [legOff, 0, 'ml'], [-legOff, 0, 'mr'],
        [0, 0, 'center']
    ];
    for (const [lx, lz, tag] of legCoords) {
        const leg = makeMesh(`ring_support_leg_${tag}`, legGeo, matSteel);
        leg.position.set(lx, 0.016 * S, lz);
        const pad = makeMesh(`ring_foot_pad_${tag}`, footPadGeo, matRubber);
        pad.position.set(lx, 0.018 * S, lz);
        animGroup.add(leg, pad);
    }
    legGeo.dispose();
    footPadGeo.dispose();

    // Structural steel perimeter cross-braces under skirt
    const braceY = 0.24 * S;
    makeStrutBetween('ring_brace_front', [-legOff, braceY, legOff], [legOff, braceY, legOff], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_brace_back', [-legOff, braceY, -legOff], [legOff, braceY, -legOff], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_brace_left', [legOff, braceY, -legOff], [legOff, braceY, legOff], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_brace_right', [-legOff, braceY, -legOff], [-legOff, braceY, legOff], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // ---- 512px Canvas Center Emblem & Front/Back Skirt Championship Banners ----
    const matCenterLogo = makeCanvasDecal('mat_ring_center_logo', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.skirt;
        ctx2d.fill();
        ctx2d.lineWidth = 18;
        ctx2d.strokeStyle = pal.red;
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx2d.lineWidth = 8;
        ctx2d.strokeStyle = pal.chrome;
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPIONSHIP', cx, cy - 28, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('FIGHT CLUB', cx, cy + 36, w * 0.66);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.82, metalness: 0.02 });

    const logoDia = L.ringW * 0.36;
    mountSurfaceDecal('ring_canvas_center_emblem', canvasDeck, matCenterLogo, [logoDia, logoDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const matBanner = makeCanvasDecal('mat_ring_banner', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.skirt;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.red;
        ctx2d.fillRect(22, 22, 42, h - 44);
        ctx2d.fillStyle = pal.blue;
        ctx2d.fillRect(w - 64, 22, 42, h - 44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WORLD BOXING ARENA', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.76, metalness: 0.02 });

    const bannerW = skirtW * 0.56;
    const bannerH = L.skirtH * 0.56;
    mountSurfaceDecal('ring_banner_front', skirtBlock, matBanner, [bannerW, bannerH], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('ring_banner_back', skirtBlock, matBanner, [bannerW, bannerH], {
        face: '-z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- Secondary: 4 Corner Posts, Bolster Pads, Turnbuckles & Tensioned Ropes ----
    const postTopY = L.deckY + L.postAboveH;
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.45, 0], [L.rPost * 1.45, 0.06 * S],
        [L.rPost * 1.15, 0.10 * S], [L.rPost, 0.14 * S],
        [L.rPost, postTopY - 0.09 * S], [L.rPost * 1.18, postTopY - 0.06 * S],
        [L.rPost * 1.18, postTopY - 0.02 * S], [L.rPost * 0.85, postTopY], [0, postTopY]
    ], 12);
    const postGlowRingGeo = makeLatheProfile([
        [L.rPost * 1.02, 0], [L.rPost * 1.24, 0.008 * S],
        [L.rPost * 1.24, 0.032 * S], [L.rPost * 1.02, 0.040 * S]
    ], 12);
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.045 * S, 2, 2.2));
    const strapGeo = makeRoundedBox(L.padW + 0.018 * S, 0.036 * S, L.padD + 0.018 * S, 0.008 * S, 1, 2.5);
    const barrelGeo = makeLatheProfile([
        [0, -0.055 * S], [0.024 * S, -0.055 * S], [0.028 * S, 0],
        [0.024 * S, 0.055 * S], [0, 0.055 * S]
    ], 8);
    barrelGeo.rotateX(Math.PI * 0.5);

    const corners = [
        { sx: 1, sz: 1, tag: 'red_lf', mat: matRedCorner, diagAng: -Math.PI * 0.75 },
        { sx: -1, sz: -1, tag: 'blue_rb', mat: matBlueCorner, diagAng: Math.PI * 0.25 },
        { sx: -1, sz: 1, tag: 'neutral_rf', mat: matWhiteCorner, diagAng: Math.PI * 0.75 },
        { sx: 1, sz: -1, tag: 'neutral_lb', mat: matWhiteCorner, diagAng: -Math.PI * 0.25 }
    ];

    const ropeYs = [];
    for (let ti = 0; ti < L.ropeTiers; ti++) {
        const u = L.ropeTiers > 1 ? ti / (L.ropeTiers - 1) : 0.5;
        ropeYs.push(L.ropeBotY + (L.ropeTopY - L.ropeBotY) * u);
    }

    const ropeInset = L.postOff - L.turnbuckleLen * 0.707;
    for (const c of corners) {
        const px = c.sx * L.postOff;
        const pz = c.sz * L.postOff;
        const post = markNamedPart(makeMesh(`ring_corner_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, 0, pz);
        animGroup.add(post);

        const glowCollar = makeMesh(`ring_post_glow_${c.tag}`, postGlowRingGeo, matGlow, false);
        glowCollar.position.set(px, postTopY - 0.13 * S, pz);
        animGroup.add(glowCollar);

        // Corner bolster pad facing ring center
        const padDist = L.turnbuckleLen * 0.62;
        const padX = px - c.sx * padDist * 0.707;
        const padZ = pz - c.sz * padDist * 0.707;
        const padY = (L.ropeBotY + L.ropeTopY) * 0.5;
        const pad = markNamedPart(makeMesh(`ring_corner_pad_${c.tag}`, padGeo, c.mat));
        pad.position.set(padX, padY, padZ);
        pad.rotation.y = c.diagAng;
        animGroup.add(pad);

        for (const [si, syOff] of [-L.padH * 0.34, L.padH * 0.34].entries()) {
            const strap = makeMesh(`ring_pad_strap_${c.tag}_${si + 1}`, strapGeo, matRubber);
            strap.position.set(padX, padY + syOff, padZ);
            strap.rotation.y = c.diagAng;
            animGroup.add(strap);
        }

        // Turnbuckle rods & barrels per rope tier
        for (const [ti, ry] of ropeYs.entries()) {
            const innerX = c.sx * ropeInset;
            const innerZ = c.sz * ropeInset;
            makeStrutBetween(
                `ring_turnbuckle_rod_${c.tag}_${ti + 1}`,
                [px, ry, pz],
                [innerX, ry, innerZ],
                0.011 * S,
                matChrome,
                { parent: animGroup, embed: 0.018 * S }
            );
            const barrel = makeMesh(`ring_turnbuckle_barrel_${c.tag}_${ti + 1}`, barrelGeo, matChrome);
            barrel.position.set((px + innerX) * 0.5, ry, (pz + innerZ) * 0.5);
            barrel.rotation.y = c.diagAng;
            animGroup.add(barrel);
        }
    }
    postGeo.dispose();
    postGlowRingGeo.dispose();
    padGeo.dispose();
    strapGeo.dispose();
    barrelGeo.dispose();

    // Tensioned Ropes on all 4 sides + vertical canvas rope spacers
    const ropeSides = [
        { tag: 'front', a: [-ropeInset, ropeInset], b: [ropeInset, ropeInset], isZ: false },
        { tag: 'back', a: [-ropeInset, -ropeInset], b: [ropeInset, -ropeInset], isZ: false },
        { tag: 'left', a: [ropeInset, -ropeInset], b: [ropeInset, ropeInset], isZ: true },
        { tag: 'right', a: [-ropeInset, -ropeInset], b: [-ropeInset, ropeInset], isZ: true }
    ];

    const spacerH = (L.ropeTopY - L.ropeBotY) + 0.05 * S;
    const spacerGeoX = makeRoundedBox(0.042 * S, spacerH, 0.052 * S, 0.008 * S, 1, 2.5);
    const spacerGeoZ = makeRoundedBox(0.052 * S, spacerH, 0.042 * S, 0.008 * S, 1, 2.5);
    const spacerMidY = (L.ropeBotY + L.ropeTopY) * 0.5;

    for (const side of ropeSides) {
        for (const [ti, ry] of ropeYs.entries()) {
            const ropeMat = ti === 0 ? matRopeBot : (ti === ropeYs.length - 1 ? matRopeTop : matRopeMid);
            const mx = (side.a[0] + side.b[0]) * 0.5;
            const mz = (side.a[1] + side.b[1]) * 0.5;
            const sag = 0.014 * S;
            const pts = [
                [side.a[0], ry, side.a[1]],
                [side.a[0] * 0.6 + mx * 0.4, ry - sag * 0.65, side.a[1] * 0.6 + mz * 0.4],
                [mx, ry - sag, mz],
                [side.b[0] * 0.6 + mx * 0.4, ry - sag * 0.65, side.b[1] * 0.6 + mz * 0.4],
                [side.b[0], ry, side.b[1]]
            ];
            const ropeGeo = makeTaperedTube(pts, L.rRope, 14, 8, { capEnds: true });
            const ropeMesh = makeMesh(`ring_rope_${side.tag}_${ti + 1}`, ropeGeo, ropeMat);
            animGroup.add(ropeMesh);
            ropeGeo.dispose();
        }

        // Two vertical rope-spacer straps per side
        for (const [si, frac] of [-0.26, 0.26].entries()) {
            const sx = side.isZ ? side.a[0] : (side.b[0] - side.a[0]) * frac;
            const sz = side.isZ ? (side.b[1] - side.a[1]) * frac : side.a[1];
            const spacer = makeMesh(
                `ring_rope_spacer_${side.tag}_${si + 1}`,
                side.isZ ? spacerGeoZ : spacerGeoX,
                matWhiteCorner
            );
            spacer.position.set(sx, spacerMidY, sz);
            animGroup.add(spacer);
        }
    }
    spacerGeoX.dispose();
    spacerGeoZ.dispose();

    // ---- Tertiary / Asymmetric Corner Gear: Entry Stairs, Corner Stools, Bell Stand & Bucket ----
    const stoolTopY = L.deckY + L.stoolH;
    const redStoolPos = [L.postOff - 0.62 * S, L.deckY, L.postOff - 0.62 * S];
    const blueStoolPos = [-L.postOff + 0.62 * S, L.deckY, -L.postOff + 0.62 * S];

    if (hasCornerGear) {
        // 1. Twin Asymmetric Steel Entry Stairs (+X Red side & -X Blue side)
        const stepCount = 3;
        const stepDepth = L.stairD / stepCount;
        const stepRise = (L.deckY - 0.04 * S) / stepCount;
        const stepGeo = makeRoundedBox(stepDepth - 0.012 * S, 0.042 * S, L.stairW, 0.008 * S, 1, 2.5);
        const gripGeo = makeRoundedBox(stepDepth * 0.55, 0.010 * S, L.stairW - 0.08 * S, 0.004 * S, 1, 2.5);

        const stairConfigs = [
            { sgn: 1, zOff: L.halfW * 0.42, tag: 'red_side' },
            { sgn: -1, zOff: -L.halfW * 0.42, tag: 'blue_side' }
        ];
        for (const st of stairConfigs) {
            const baseInnerX = st.sgn * (L.halfW - 0.02 * S);
            const outerFootX = st.sgn * (L.halfW + L.stairD);
            for (let ki = 0; ki < stepCount; ki++) {
                const treadX = st.sgn * (L.halfW + L.stairD - (ki + 0.5) * stepDepth);
                const treadY = (ki + 1) * stepRise;
                const tread = makeMesh(`ring_stair_step_${st.tag}_${ki + 1}`, stepGeo, matSteel);
                tread.position.set(treadX, treadY, st.zOff);
                const grip = makeMesh(`ring_stair_grip_${st.tag}_${ki + 1}`, gripGeo, matRubber);
                grip.position.set(treadX, treadY + 0.024 * S, st.zOff);
                animGroup.add(tread, grip);
            }
            for (const sz of [-1, 1]) {
                const rz = st.zOff + sz * (L.stairW * 0.48);
                const rTag = sz > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `ring_stair_stringer_${st.tag}_${rTag}`,
                    [outerFootX, 0.02 * S, rz],
                    [baseInnerX, L.deckY - 0.03 * S, rz],
                    0.026 * S,
                    matSteel,
                    { parent: animGroup, embed: 0.02 * S }
                );
                makeStrutBetween(
                    `ring_stair_post_low_${st.tag}_${rTag}`,
                    [outerFootX, 0, rz],
                    [outerFootX, 0.72 * S, rz],
                    0.018 * S,
                    matChrome,
                    { parent: animGroup, embed: 0.015 * S }
                );
                makeStrutBetween(
                    `ring_stair_post_high_${st.tag}_${rTag}`,
                    [baseInnerX, L.deckY - 0.08 * S, rz],
                    [baseInnerX, L.deckY + 0.62 * S, rz],
                    0.018 * S,
                    matChrome,
                    { parent: animGroup, embed: 0.015 * S }
                );
                makeStrutBetween(
                    `ring_stair_handrail_${st.tag}_${rTag}`,
                    [outerFootX, 0.72 * S, rz],
                    [baseInnerX, L.deckY + 0.62 * S, rz],
                    0.018 * S,
                    matChrome,
                    { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
        stepGeo.dispose();
        gripGeo.dispose();

        // 2. Red & Blue Fighter Corner Stools
        const stoolSeatGeo = makeLatheProfile([
            [0, 0], [L.rStool, 0], [L.rStool, 0.055 * S],
            [L.rStool * 0.90, 0.072 * S], [0, 0.075 * S]
        ], 14);
        const stoolLegGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.020 * S, L.stoolH - 0.04 * S], [0, L.stoolH - 0.04 * S]
        ], 8);
        const stoolConfigs = [
            { pos: redStoolPos, mat: matRedCorner, tag: 'red' },
            { pos: blueStoolPos, mat: matBlueCorner, tag: 'blue' }
        ];
        for (const sc of stoolConfigs) {
            const [sx, sy, sz] = sc.pos;
            const seat = markNamedPart(makeMesh(`ring_stool_seat_${sc.tag}`, stoolSeatGeo, sc.mat));
            seat.position.set(sx, sy + L.stoolH - 0.075 * S, sz);
            animGroup.add(seat);
            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.4;
                const rFoot = L.rStool * 0.72;
                const leg = makeMesh(`ring_stool_leg_${sc.tag}_${li + 1}`, stoolLegGeo, matWood);
                leg.position.set(sx + Math.cos(ang) * rFoot, sy - 0.008 * S, sz + Math.sin(ang) * rFoot);
                animGroup.add(leg);
            }
        }
        stoolSeatGeo.dispose();
        stoolLegGeo.dispose();

        // 3. Timekeeper's Ring Bell Shelf, Brass Bell & Striker Mallet (Front +Z Apron)
        const bellX = -L.halfW * 0.56;
        const bellShelfY = L.deckY - 0.04 * S;
        const bellShelfZ = L.halfW + 0.14 * S;
        const bellShelf = markNamedPart(makeMesh(
            'ring_bell_shelf',
            makeRoundedBox(0.42 * S, 0.044 * S, 0.30 * S, 0.008 * S, 1, 2.5),
            matWood
        ));
        bellShelf.position.set(bellX, bellShelfY, bellShelfZ);
        animGroup.add(bellShelf);
        makeStrutBetween(
            'ring_bell_bracket_l',
            [bellX + 0.14 * S, bellShelfY - 0.24 * S, L.halfW - 0.05 * S],
            [bellX + 0.14 * S, bellShelfY - 0.01 * S, bellShelfZ + 0.06 * S],
            0.015 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            'ring_bell_bracket_r',
            [bellX - 0.14 * S, bellShelfY - 0.24 * S, L.halfW - 0.05 * S],
            [bellX - 0.14 * S, bellShelfY - 0.01 * S, bellShelfZ + 0.06 * S],
            0.015 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );

        const bellGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.04 * S],
            [0.105 * S, 0.05 * S], [0.112 * S, 0.08 * S],
            [0.092 * S, 0.12 * S], [0.040 * S, 0.14 * S], [0, 0.145 * S]
        ], 14);
        const ringBell = markNamedPart(makeMesh('ring_timekeeper_bell', bellGeo, matChrome));
        ringBell.position.set(bellX - 0.05 * S, bellShelfY + 0.018 * S, bellShelfZ);
        animGroup.add(ringBell);
        bellGeo.dispose();

        const malletHandle = makeMesh(
            'ring_bell_mallet_handle',
            makeRoundedBox(0.22 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        malletHandle.position.set(bellX + 0.09 * S, bellShelfY + 0.032 * S, bellShelfZ + 0.03 * S);
        malletHandle.rotation.y = 0.28;
        const malletHead = makeMesh(
            'ring_bell_mallet_head',
            makeRoundedBox(0.034 * S, 0.034 * S, 0.065 * S, 0.008 * S, 1, 2.5),
            matRubber
        );
        malletHead.position.set(bellX + 0.17 * S, bellShelfY + 0.038 * S, bellShelfZ + 0.005 * S);
        malletHead.rotation.y = 0.28;
        animGroup.add(malletHandle, malletHead);

        // 4. Corner Water Bucket & Towel (Outer Red Corner Apron)
        const bktX = L.halfW - 0.18 * S;
        const bktZ = L.halfW - 0.18 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.125 * S, 0.22 * S],
            [0.112 * S, 0.22 * S], [0.086 * S, 0.03 * S], [0, 0.03 * S]
        ], 12);
        const bucket = markNamedPart(makeMesh('ring_corner_bucket', bucketGeo, matChrome));
        bucket.position.set(bktX, L.deckY - 0.006 * S, bktZ);
        animGroup.add(bucket);
        bucketGeo.dispose();

        const towel = makeMesh(
            'ring_corner_towel',
            makeRoundedBox(0.18 * S, 0.048 * S, 0.14 * S, 0.018 * S, 2, 2.2),
            matWhiteCorner
        );
        towel.position.set(bktX - 0.22 * S, L.deckY + 0.018 * S, bktZ + 0.02 * S);
        towel.rotation.y = 0.22;
        animGroup.add(towel);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasCornerGear) {
        addSocket('seat_point_1', animGroup, [redStoolPos[0], stoolTopY, redStoolPos[2]], [0, -Math.PI * 0.75, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('seat_point_2', animGroup, [blueStoolPos[0], stoolTopY, blueStoolPos[2]], [0, Math.PI * 0.25, 0], { accepts: ['character_rider', 'prop_small'] });
    }

    // Main elevated platform collider + 4 perimeter rope-wall colliders so fighters can stand inside the ring
    addCollider({
        name: 'col_ring_platform', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [L.halfW, L.deckY * 0.5, L.halfW],
        layer: 'prop'
    });
    const ropeWallH = (L.ropeTopY - L.deckY) * 0.5;
    const ropeWallY = L.deckY + ropeWallH;
    addCollider({
        name: 'col_ring_ropes_f', type: 'box', parentNode: animGroup,
        center: [0, ropeWallY, L.postOff],
        halfExtents: [L.postOff + L.rPost, ropeWallH, L.rPost],
        layer: 'prop'
    });
    addCollider({
        name: 'col_ring_ropes_b', type: 'box', parentNode: animGroup,
        center: [0, ropeWallY, -L.postOff],
        halfExtents: [L.postOff + L.rPost, ropeWallH, L.rPost],
        layer: 'prop'
    });
    addCollider({
        name: 'col_ring_ropes_l', type: 'box', parentNode: animGroup,
        center: [L.postOff, ropeWallY, 0],
        halfExtents: [L.rPost, ropeWallH, L.postOff + L.rPost],
        layer: 'prop'
    });
    addCollider({
        name: 'col_ring_ropes_r', type: 'box', parentNode: animGroup,
        center: [-L.postOff, ropeWallY, 0],
        halfExtents: [L.rPost, ropeWallH, L.postOff + L.rPost],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}