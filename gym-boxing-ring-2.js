// Asset: gym_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Championship Boxing Ring with sculpted corner posts, turnbuckles, tiered ropes, access stairs, ringside bell/stool, and toggleable arena lighting truss.

export const meta = {
    id: 'gym_boxing_ring',
    name: 'Championship Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boxing_arena', 'combat_stage', 'gym_equipment', 'surface_placement'],
    sceneTags: ['boxing', 'ring', 'gym', 'fitness', 'arena', 'sports', 'combat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_championship', options: ['classic_championship', 'midnight_knockout', 'retro_leather'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        ropeTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasOverheadTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Arena', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 5.4, ropeTiers: 4, hasOverheadTruss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gym Sparring Ring', values: { colorway: 'retro_leather', accentColor: '', ringSpan: 4.4, ropeTiers: 3, hasOverheadTruss: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Title Bout Stage', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 6.4, ropeTiers: 4, hasOverheadTruss: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Main Event Spotlight', values: { colorway: 'midnight_knockout', accentColor: '#00E5FF', ringSpan: 5.4, ropeTiers: 4, hasOverheadTruss: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Vintage 3-Rope Ring', values: { colorway: 'retro_leather', accentColor: '#FF9E2C', ringSpan: 5.4, ropeTiers: 3, hasOverheadTruss: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_heavy_punching_bag', 'gym_weight_bench', 'gym_dumbbell_rack', 'gym_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_championship', 'midnight_knockout', 'retro_leather'], 'classic_championship');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 4.4, 6.4, 5.4);
    const ropeTiers = clampInt(options.ropeTiers, 3, 4, 4);
    const hasOverheadTruss = options.hasOverheadTruss !== undefined ? Boolean(options.hasOverheadTruss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, ropeTiers, hasOverheadTruss, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_championship: {
            canvas: '#DCE3EC', apron: '#1E3A6E', red: '#C93B4B', blue: '#2F6FD6',
            neutral: '#F2EFE9', steel: '#B8C4D0', dark: '#2E333B', brass: '#D4A24C',
            ropeTop: '#C93B4B', ropeMid: '#F2EFE9', ropeLow: '#2F6FD6', glow: '#FFF2C6'
        },
        midnight_knockout: {
            canvas: '#323844', apron: '#1A1E26', red: '#D93848', blue: '#2678E0',
            neutral: '#C8D0DC', steel: '#9AA6B4', dark: '#1E222A', brass: '#E0AE48',
            ropeTop: '#D93848', ropeMid: '#2678E0', ropeLow: '#D93848', glow: '#00E5FF'
        },
        retro_leather: {
            canvas: '#DFD2B8', apron: '#5E3824', red: '#A83232', blue: '#2E5378',
            neutral: '#EFE5D0', steel: '#A89F92', dark: '#3B3028', brass: '#C8923A',
            ropeTop: '#8C4E2C', ropeMid: '#C9B28B', ropeLow: '#8C4E2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_championship;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ringW = ringSpan * S;
    const postInset = 0.44 * S;
    const postSpan = ringW * 0.5 - postInset;
    const deckH = 0.92 * S;
    const matThick = 0.14 * S;
    const subDeckH = 0.16 * S;
    const apronH = 0.72 * S;

    const L = strictLayout({
        S,
        ringW,
        halfW: ringW * 0.5,
        deckH,
        matThick,
        subDeckH,
        apronH,
        apronTopY: deckH - matThick + 0.02 * S,
        postInset,
        postSpan,
        postH: 1.46 * S,
        rPost: 0.082 * S,
        rRope: 0.025 * S,
        ropeMinY: deckH + 0.34 * S,
        ropeMaxY: deckH + 1.24 * S,
        ropeTiers,
        trussH: 3.75 * S,
        stepW: 0.90 * S,
        stepD: 0.92 * S,
        stoolX: -postSpan + 0.42 * S,
        stoolZ: postSpan - 0.42 * S,
        bellX: postSpan + 0.24 * S,
        bellZ: postSpan + 0.24 * S
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matCanvas = makeMat('mat_ring_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matApron = makeMat('mat_ring_apron', 'cloth_accent', {
        color: pal.apron, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRed = makeMat('mat_ring_red', 'secondary_trim', {
        color: pal.red, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matBlue = makeMat('mat_ring_blue', 'secondary_trim', {
        color: pal.blue, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matNeutral = makeMat('mat_ring_neutral', 'secondary_trim', {
        color: pal.neutral, roughness: 0.48, metalness: 0.04, microKind: 'leather'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDark = makeMat('mat_ring_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRopeTop = makeMat('mat_ring_rope_top', 'cloth_accent', {
        color: pal.ropeTop, roughness: 0.52, metalness: 0.03, microKind: 'leather'
    });
    const matRopeMid = makeMat('mat_ring_rope_mid', 'cloth_accent', {
        color: pal.ropeMid, roughness: 0.52, metalness: 0.03, microKind: 'leather'
    });
    const matRopeLow = makeMat('mat_ring_rope_low', 'cloth_accent', {
        color: pal.ropeLow, roughness: 0.52, metalness: 0.03, microKind: 'leather'
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_championship;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_apron) matByName.mat_ring_apron.color.set(p.apron);
        if (matByName.mat_ring_red) matByName.mat_ring_red.color.set(p.red);
        if (matByName.mat_ring_blue) matByName.mat_ring_blue.color.set(p.blue);
        if (matByName.mat_ring_neutral) matByName.mat_ring_neutral.color.set(p.neutral);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_dark) matByName.mat_ring_dark.color.set(p.dark);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_rope_top) matByName.mat_ring_rope_top.color.set(p.ropeTop);
        if (matByName.mat_ring_rope_mid) matByName.mat_ring_rope_mid.color.set(p.ropeMid);
        if (matByName.mat_ring_rope_low) matByName.mat_ring_rope_low.color.set(p.ropeLow);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.28);
            setNightEmissive(matByName.mat_ring_glow, g, 1.65);
        }
    });

    // 1. Primary Structure: Under-Frame Steel Piers, Footplates, Cross-Bracing, Sub-Deck & Padded Canvas Mat
    const subDeckY = L.deckH - L.matThick - L.subDeckH * 0.5;
    const subDeck = markNamedPart(makeMesh(
        'ring_steel_subdeck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ringW - 0.14 * S, L.subDeckH, L.ringW - 0.14 * S, 0.03 * S, 2, smoothVal)),
        matDark
    ));
    subDeck.position.set(0, subDeckY, 0);
    animGroup.add(subDeck);

    const canvasDeck = markNamedPart(makeMesh(
        'ring_canvas_mat',
        makeRoundedBox(L.ringW, L.matThick, L.ringW, 0.045 * S, 2, 2.35),
        matCanvas
    ));
    canvasDeck.position.set(0, L.deckH - L.matThick * 0.5, 0);
    animGroup.add(canvasDeck);

    const pierH = subDeckY - L.subDeckH * 0.5 + 0.04 * S;
    const pierGeo = makeRoundedBox(0.18 * S, pierH, 0.18 * S, 0.025 * S, 1, 2.5);
    const footGeo = makeRoundedBox(0.28 * S, 0.05 * S, 0.28 * S, 0.015 * S, 1, 2.5);
    const legCoords = [
        [-L.postSpan, L.postSpan], [L.postSpan, L.postSpan],
        [-L.postSpan, -L.postSpan], [L.postSpan, -L.postSpan],
        [0, L.postSpan], [0, -L.postSpan],
        [-L.postSpan, 0], [L.postSpan, 0]
    ];
    for (let i = 0; i < legCoords.length; i++) {
        const [lx, lz] = legCoords[i];
        const pier = makeMesh(`ring_support_pier_${i + 1}`, pierGeo, matDark);
        pier.position.set(lx, pierH * 0.5, lz);
        const foot = makeMesh(`ring_support_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(lx, 0.025 * S, lz);
        animGroup.add(pier, foot);
    }
    pierGeo.dispose();
    footGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`ring_under_beam_z_${tag}`, [sgn * L.postSpan, 0.24 * S, -L.postSpan], [sgn * L.postSpan, 0.24 * S, L.postSpan], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`ring_under_beam_x_${tag}`, [-L.postSpan, 0.24 * S, sgn * L.postSpan], [L.postSpan, 0.24 * S, sgn * L.postSpan], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }

    // 2. Draped Perimeter Canvas Apron Panels & Corner Gussets (All 4 Sides Detailed)
    const apronW = L.ringW - 0.08 * S;
    const apronY = L.apronTopY - L.apronH * 0.5;
    const apronSides = [
        ['front', 0, L.halfW - 0.03 * S, 0],
        ['back', 0, -L.halfW + 0.03 * S, Math.PI],
        ['left', L.halfW - 0.03 * S, 0, Math.PI * 0.5],
        ['right', -L.halfW + 0.03 * S, 0, -Math.PI * 0.5]
    ];
    let apronFrontMesh = null;
    let apronBackMesh = null;
    for (const [sideTag, ax, az, rotY] of apronSides) {
        const panel = markNamedPart(makeMesh(
            `ring_apron_${sideTag}`,
            makeRecessedPanel(apronW, L.apronH, 0.055 * S, 0.08 * S, 0.020 * S, 0.012 * S),
            matApron
        ));
        panel.position.set(ax, apronY, az);
        panel.rotation.y = rotY;
        animGroup.add(panel);
        if (sideTag === 'front') apronFrontMesh = panel;
        if (sideTag === 'back') apronBackMesh = panel;
    }

    const gussetGeo = makeRoundedBox(0.11 * S, L.apronH + 0.02 * S, 0.11 * S, 0.025 * S, 1, 2.5);
    const ledStripGeo = makeRoundedBox(0.05 * S, L.apronH * 0.55, 0.05 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const gusset = makeMesh(`ring_apron_corner_${cTag}`, gussetGeo, matDark);
            gusset.position.set(sx * (L.halfW - 0.02 * S), apronY, sz * (L.halfW - 0.02 * S));
            animGroup.add(gusset);
            const led = makeMesh(`ring_apron_led_${cTag}`, ledStripGeo, matGlow, false);
            led.position.set(sx * (L.halfW + 0.015 * S), apronY, sz * (L.halfW + 0.015 * S));
            animGroup.add(led);
        }
    }
    gussetGeo.dispose();
    ledStripGeo.dispose();

    // 3. 512px Center Canvas Crest & Front/Back Championship Apron Banners
    const matCenterLogo = makeCanvasDecal('mat_ring_center_logo', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.apron;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.red;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.apron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPION', cx, cy - 26, w * 0.56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BOXING CLUB', cx, cy + 32, w * 0.54);
    }, { size: 512, clipCircle: true, roughness: 0.82, metalness: 0.02 });
    const logoD = L.postSpan * 0.92;
    mountSurfaceDecal('ring_center_crest', canvasDeck, matCenterLogo, [logoD, logoD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const matApronBanner = makeCanvasDecal('mat_ring_apron_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.apron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.red;
        ctx2d.fillRect(28, 28, 34, h - 56);
        ctx2d.fillStyle = pal.blue;
        ctx2d.fillRect(w - 62, 28, 34, h - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND ARENA', w * 0.5, h * 0.5, w - 160);
    }, { width: 512, height: 160, roughness: 0.80, metalness: 0.02 });

    const bannerW = Math.min(L.ringW * 0.58, 3.2 * S);
    const bannerH = L.apronH * 0.54;
    if (apronFrontMesh) {
        mountSurfaceDecal('ring_banner_front', apronFrontMesh, matApronBanner, [bannerW, bannerH], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }
    if (apronBackMesh) {
        mountSurfaceDecal('ring_banner_back', apronBackMesh, matApronBanner, [bannerW, bannerH], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 4. Four Corner Posts, Base Collars, Finials & Diagonal Sculpted Corner Pads
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.48, 0], [L.rPost * 1.48, 0.08 * S],
        [L.rPost * 1.06, 0.12 * S], [L.rPost, L.postH - 0.10 * S],
        [L.rPost * 1.18, L.postH - 0.05 * S], [L.rPost * 0.85, L.postH],
        [0, L.postH + 0.03 * S]
    ], lodSeg(12, 8));
    const padH = (L.ropeMaxY - L.ropeMinY) + 0.24 * S;
    const padMidY = (L.ropeMinY + L.ropeMaxY) * 0.5;
    const padGeo = makeRoundedBox(0.24 * S, padH, 0.15 * S, 0.048 * S, 2, 2.2);

    const corners = [
        { tag: 'red', sx: -1, sz: 1, mat: matRed, yaw: Math.PI * 0.75 },
        { tag: 'blue', sx: 1, sz: -1, mat: matBlue, yaw: -Math.PI * 0.25 },
        { tag: 'neutral_lf', sx: 1, sz: 1, mat: matNeutral, yaw: -Math.PI * 0.75 },
        { tag: 'neutral_rb', sx: -1, sz: -1, mat: matNeutral, yaw: Math.PI * 0.25 }
    ];

    for (const c of corners) {
        const px = c.sx * L.postSpan;
        const pz = c.sz * L.postSpan;
        const post = markNamedPart(makeMesh(`ring_corner_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, L.deckH - 0.02 * S, pz);
        animGroup.add(post);

        const padOffset = 0.22 * S;
        const padX = px - c.sx * padOffset;
        const padZ = pz - c.sz * padOffset;
        const pad = markNamedPart(makeMesh(`ring_corner_pad_${c.tag}`, padGeo, c.mat));
        pad.position.set(padX, padMidY, padZ);
        pad.rotation.y = c.yaw;
        animGroup.add(pad);

        for (const strapDy of [-padH * 0.34, padH * 0.34]) {
            makeStrutBetween(
                `ring_pad_strap_${c.tag}_${strapDy > 0 ? 't' : 'b'}`,
                [px, padMidY + strapDy, pz],
                [padX, padMidY + strapDy, padZ],
                0.024 * S, matDark, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    postGeo.dispose();
    padGeo.dispose();

    // 5. Tiered Ring Ropes (3 or 4 Tiers), Turnbuckles & Vertical Rope Spacers
    const ropeMats = ropeTiers === 4
        ? [matRopeLow, matRopeMid, matRopeMid, matRopeTop]
        : [matRopeLow, matRopeMid, matRopeTop];
    const ropeInset = 0.30 * S;
    const ropeEndSpan = L.postSpan - ropeInset;
    const ropeSegs = lodSeg(14, 10);
    const ropeRadial = lodSeg(8, 6);

    const ropeSides = [
        { tag: 'front', axis: 'x', fixed: L.postSpan },
        { tag: 'back', axis: 'x', fixed: -L.postSpan },
        { tag: 'left', axis: 'z', fixed: L.postSpan },
        { tag: 'right', axis: 'z', fixed: -L.postSpan }
    ];

    for (let ti = 0; ti < ropeTiers; ti++) {
        const frac = ropeTiers > 1 ? ti / (ropeTiers - 1) : 0.5;
        const ry = L.ropeMinY + (L.ropeMaxY - L.ropeMinY) * frac;
        const rMat = ropeMats[ti] || matRopeMid;

        for (const side of ropeSides) {
            const pA = side.axis === 'x' ? [-ropeEndSpan, ry, side.fixed] : [side.fixed, ry, -ropeEndSpan];
            const pM = side.axis === 'x' ? [0, ry - 0.014 * S, side.fixed] : [side.fixed, ry - 0.014 * S, 0];
            const pB = side.axis === 'x' ? [ropeEndSpan, ry, side.fixed] : [side.fixed, ry, ropeEndSpan];
            const ropeGeo = makeTaperedTube([pA, pM, pB], L.rRope, ropeSegs, ropeRadial, { capEnds: true });
            const ropeMesh = makeMesh(`ring_rope_${side.tag}_t${ti + 1}`, ropeGeo, rMat);
            animGroup.add(ropeMesh);
            ropeGeo.dispose();

            const postA = side.axis === 'x' ? [-L.postSpan, ry, side.fixed] : [side.fixed, ry, -L.postSpan];
            const postB = side.axis === 'x' ? [L.postSpan, ry, side.fixed] : [side.fixed, ry, L.postSpan];
            makeStrutBetween(`ring_turnbuckle_${side.tag}_t${ti + 1}_a`, postA, pA, [0.018 * S, 0.015 * S], matBrass, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`ring_turnbuckle_${side.tag}_t${ti + 1}_b`, postB, pB, [0.018 * S, 0.015 * S], matBrass, { parent: animGroup, embed: 0.025 * S });
        }
    }

    const spacerH = (L.ropeMaxY - L.ropeMinY) + 0.07 * S;
    const spacerMidY = (L.ropeMinY + L.ropeMaxY) * 0.5;
    const spacerGeoX = makeRoundedBox(0.055 * S, spacerH, 0.072 * S, 0.012 * S, 1, 2.5);
    const spacerGeoZ = makeRoundedBox(0.072 * S, spacerH, 0.055 * S, 0.012 * S, 1, 2.5);
    for (const sOffset of [-L.postSpan * 0.42, L.postSpan * 0.42]) {
        const sTag = sOffset > 0 ? 'p' : 'n';
        for (const sz of [-1, 1]) {
            const sp = makeMesh(`ring_spacer_${sz > 0 ? 'f' : 'b'}_${sTag}`, spacerGeoX, matNeutral);
            sp.position.set(sOffset, spacerMidY, sz * L.postSpan);
            animGroup.add(sp);
        }
        for (const sx of [-1, 1]) {
            const sp = makeMesh(`ring_spacer_${sx > 0 ? 'l' : 'r'}_${sTag}`, spacerGeoZ, matNeutral);
            sp.position.set(sx * L.postSpan, spacerMidY, sOffset);
            animGroup.add(sp);
        }
    }
    spacerGeoX.dispose();
    spacerGeoZ.dispose();

    // 6. Corner Access Stairs (Red Corner -X/+Z and Blue Corner +X/-Z)
    const stairSpecs = [
        { tag: 'red', cx: -L.halfW - L.stepD * 0.5 + 0.04 * S, cz: L.postSpan * 0.55, dirX: -1 },
        { tag: 'blue', cx: L.halfW + L.stepD * 0.5 - 0.04 * S, cz: -L.postSpan * 0.55, dirX: 1 }
    ];
    for (const st of stairSpecs) {
        const stepsCount = 3;
        const stepRise = (L.deckH - 0.08 * S) / stepsCount;
        const stepRun = L.stepD / stepsCount;
        for (let si = 0; si < stepsCount; si++) {
            const sH = stepRise * (si + 1);
            const sX = st.cx - st.dirX * (L.stepD * 0.5 - stepRun * (si + 0.5)) + st.dirX * (stepRun * (stepsCount - 1 - si) * 0.0);
            const treadX = st.cx + st.dirX * ((stepsCount - 1 - si) * stepRun - L.stepD * 0.5 + stepRun * 0.5);
            const riser = makeMesh(
                `ring_stair_${st.tag}_step_${si + 1}`,
                makeRoundedBox(stepRun - 0.012 * S, sH, L.stepW - si * 0.016 * S, 0.018 * S, 1, 2.5),
                matSteel
            );
            riser.position.set(treadX, sH * 0.5, st.cz);
            const tread = makeMesh(
                `ring_stair_${st.tag}_tread_${si + 1}`,
                makeRoundedBox(stepRun - 0.03 * S, 0.024 * S, L.stepW - 0.06 * S, 0.008 * S, 1, 2.5),
                matRubber
            );
            tread.position.set(treadX, sH + 0.012 * S, st.cz);
            animGroup.add(riser, tread);
            void sX;
        }
        const outerX = st.cx + st.dirX * (L.stepD * 0.42);
        const innerX = st.cx - st.dirX * (L.stepD * 0.42);
        for (const railSz of [-1, 1]) {
            const rz = st.cz + railSz * (L.stepW * 0.44);
            makeStrutBetween(`ring_stair_rail_${st.tag}_${railSz > 0 ? 'f' : 'b'}_post_lo`, [outerX, 0.02 * S, rz], [outerX, 0.72 * S, rz], 0.022 * S, matDark, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`ring_stair_rail_${st.tag}_${railSz > 0 ? 'f' : 'b'}_post_hi`, [innerX, 0.02 * S, rz], [innerX, L.deckH + 0.46 * S, rz], 0.022 * S, matDark, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`ring_stair_rail_${st.tag}_${railSz > 0 ? 'f' : 'b'}_bar`, [outerX, 0.70 * S, rz], [innerX, L.deckH + 0.44 * S, rz], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 7. Asymmetric Ringside Props: Fighter's Corner Stool, Water Bucket & Timekeeper's Brass Bell
    const stoolTopGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.175 * S, 0.03 * S], [0.165 * S, 0.07 * S], [0, 0.075 * S]
    ], lodSeg(12, 8));
    const stoolTop = markNamedPart(makeMesh('ring_corner_stool_seat', stoolTopGeo, matRed));
    stoolTop.position.set(L.stoolX, L.deckH + 0.37 * S, L.stoolZ);
    animGroup.add(stoolTop);
    stoolTopGeo.dispose();

    for (let li = 0; li < 3; li++) {
        const ang = (li / 3) * Math.PI * 2 + 0.4;
        const topPt = [L.stoolX + Math.cos(ang) * 0.10 * S, L.deckH + 0.38 * S, L.stoolZ + Math.sin(ang) * 0.10 * S];
        const botPt = [L.stoolX + Math.cos(ang) * 0.18 * S, L.deckH, L.stoolZ + Math.sin(ang) * 0.18 * S];
        makeStrutBetween(`ring_stool_leg_${li + 1}`, botPt, topPt, 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    const bucketGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.145 * S, 0.28 * S], [0.155 * S, 0.295 * S], [0.135 * S, 0.295 * S], [0.10 * S, 0.02 * S], [0, 0.02 * S]
    ], lodSeg(12, 8));
    const bucket = markNamedPart(makeMesh('ring_corner_bucket', bucketGeo, matSteel));
    bucket.position.set(L.stoolX + 0.34 * S, L.deckH - 0.005 * S, L.stoolZ - 0.10 * S);
    animGroup.add(bucket);
    bucketGeo.dispose();

    const bellBase = makeMesh('ring_bell_stand', makeRoundedBox(0.30 * S, 0.06 * S, 0.30 * S, 0.014 * S, 1, 2.5), matDark);
    bellBase.position.set(L.bellX, L.deckH + 0.025 * S, L.bellZ);
    const bellDomeGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.12 * S, 0.04 * S], [0.095 * S, 0.095 * S], [0.03 * S, 0.125 * S], [0, 0.13 * S]
    ], lodSeg(12, 8));
    const bellDome = markNamedPart(makeMesh('ring_brass_bell', bellDomeGeo, matBrass));
    bellDome.position.set(L.bellX, L.deckH + 0.05 * S, L.bellZ);
    animGroup.add(bellBase, bellDome);
    bellDomeGeo.dispose();
    makeStrutBetween('ring_bell_hammer_arm', [L.bellX + 0.12 * S, L.deckH + 0.04 * S, L.bellZ], [L.bellX + 0.15 * S, L.deckH + 0.19 * S, L.bellZ - 0.02 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    // 8. Optional Overhead Arena Lighting Truss & Corner Spotlights
    if (hasOverheadTruss) {
        const trussTopY = L.trussH;
        const trussColStartY = L.deckH + L.postH - 0.06 * S;
        const trussSpan = L.postSpan;

        for (const c of corners) {
            const px = c.sx * trussSpan;
            const pz = c.sz * trussSpan;
            makeStrutBetween(`ring_truss_pillar_${c.tag}`, [px, trussColStartY, pz], [px, trussTopY, pz], 0.052 * S, matDark, { parent: animGroup, embed: 0.03 * S });
            const capJoint = makeMesh(`ring_truss_joint_${c.tag}`, makeRoundedBox(0.22 * S, 0.22 * S, 0.22 * S, 0.03 * S, 1, 2.5), matSteel);
            capJoint.position.set(px, trussTopY, pz);
            animGroup.add(capJoint);

            const spotHousing = makeMesh(`ring_corner_spotlight_${c.tag}`, makeRoundedBox(0.28 * S, 0.20 * S, 0.28 * S, 0.03 * S, 1, 2.5), matDark);
            spotHousing.position.set(px - c.sx * 0.24 * S, trussTopY - 0.18 * S, pz - c.sz * 0.24 * S);
            spotHousing.rotation.set(c.sz * 0.42, c.yaw, 0);
            const spotLens = makeMesh(`ring_corner_spot_lens_${c.tag}`, makeRoundedBox(0.20 * S, 0.04 * S, 0.20 * S, 0.01 * S, 1, 2.5), matGlow, false);
            spotLens.position.set(px - c.sx * 0.26 * S, trussTopY - 0.27 * S, pz - c.sz * 0.26 * S);
            spotLens.rotation.set(c.sz * 0.42, c.yaw, 0);
            animGroup.add(spotHousing, spotLens);
        }

        const beamSpan = trussSpan * 2;
        const beamH = 0.20 * S;
        const beamThick = 0.14 * S;
        for (const sz of [-1, 1]) {
            const beam = markNamedPart(makeMesh(`ring_truss_beam_${sz > 0 ? 'front' : 'back'}`, makeRoundedBox(beamSpan, beamH, beamThick, 0.025 * S, 1, 2.5), matSteel));
            beam.position.set(0, trussTopY, sz * trussSpan);
            animGroup.add(beam);
        }
        for (const sx of [-1, 1]) {
            const beam = markNamedPart(makeMesh(`ring_truss_beam_${sx > 0 ? 'left' : 'right'}`, makeRoundedBox(beamThick, beamH, beamSpan - beamThick, 0.025 * S, 1, 2.5), matSteel));
            beam.position.set(sx * trussSpan, trussTopY, 0);
            animGroup.add(beam);
        }

        const rigW = trussSpan * 0.82;
        const rigY = trussTopY - 0.24 * S;
        const centerRig = markNamedPart(makeMesh('ring_overhead_light_rig', makeRecessedPanel(rigW, 0.16 * S, rigW, 0.12 * S, 0.10 * S, 0.02 * S, { upAxis: '-y' }), matDark));
        centerRig.position.set(0, rigY, 0);
        animGroup.add(centerRig);

        const lightBankGeo = makeRoundedBox(rigW * 0.34, 0.04 * S, rigW * 0.34, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bank = makeMesh(`ring_overhead_lens_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lightBankGeo, matGlow, false);
                bank.position.set(sx * rigW * 0.22, rigY - 0.06 * S, sz * rigW * 0.22);
                animGroup.add(bank);
            }
        }
        lightBankGeo.dispose();

        for (const c of corners) {
            makeStrutBetween(
                `ring_rig_hanger_${c.tag}`,
                [c.sx * trussSpan, trussTopY, c.sz * trussSpan],
                [c.sx * rigW * 0.46, rigY + 0.05 * S, c.sz * rigW * 0.46],
                0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('seat_point', animGroup, [L.stoolX, L.deckH + 0.44 * S, L.stoolZ], [0, Math.PI * 0.75, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.halfW + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_ring_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.halfW, L.deckH * 0.5, L.halfW], layer: 'architecture'
    });
    addCollider({
        name: 'col_ring_ropes', type: 'box', parentNode: animGroup,
        center: [0, (L.ropeMinY + L.ropeMaxY) * 0.5, 0],
        halfExtents: [L.postSpan + L.rPost, (L.ropeMaxY - L.ropeMinY) * 0.5 + 0.08 * S, L.postSpan + L.rPost],
        layer: 'prop'
    });
    addCollider({
        name: 'col_stairs_red', type: 'box', parentNode: animGroup,
        center: [-L.halfW - L.stepD * 0.5 + 0.04 * S, L.deckH * 0.5, L.postSpan * 0.55],
        halfExtents: [L.stepD * 0.5, L.deckH * 0.5, L.stepW * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_stairs_blue', type: 'box', parentNode: animGroup,
        center: [L.halfW + L.stepD * 0.5 - 0.04 * S, L.deckH * 0.5, -L.postSpan * 0.55],
        halfExtents: [L.stepD * 0.5, L.deckH * 0.5, L.stepW * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}