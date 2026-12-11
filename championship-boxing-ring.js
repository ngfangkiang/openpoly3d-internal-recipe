// Asset: championship_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Stylized Championship Boxing Ring with Tensioned Ropes, Turnbuckles, Steps, Bell Table & Optional Arena Light Truss

export const meta = {
    id: 'championship_boxing_ring',
    name: 'Championship Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_stage', 'gym_equipment', 'surface_placement', 'night_spotlight'],
    sceneTags: ['boxing', 'ring', 'gym', 'fitness', 'arena', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_pro', options: ['championship_pro', 'classic_gym', 'neon_underground'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        ropeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasLightTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Pro Arena', values: { colorway: 'championship_pro', accentColor: '', ringSpan: 5.4, ropeCount: 4, hasLightTruss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Training Ring', values: { colorway: 'classic_gym', accentColor: '', ringSpan: 4.6, ropeCount: 3, hasLightTruss: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Title Fight Grand Ring', values: { colorway: 'championship_pro', accentColor: '#FF9E2C', ringSpan: 6.2, ropeCount: 4, hasLightTruss: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Underground Night Fight', values: { colorway: 'neon_underground', accentColor: '#00E5FF', ringSpan: 5.4, ropeCount: 4, hasLightTruss: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Air Gym Ring', values: { colorway: 'classic_gym', accentColor: '#C93B4B', ringSpan: 5.8, ropeCount: 3, hasLightTruss: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_punching_bag_stand', 'speed_bag_platform', 'gym_dumbbell_rack', 'ringside_scoreboard_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_pro', 'classic_gym', 'neon_underground'], 'championship_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 4.6, 6.2, 5.4);
    const ropeCount = clampInt(options.ropeCount, 3, 4, 4);
    const hasLightTruss = options.hasLightTruss !== undefined ? Boolean(options.hasLightTruss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, ropeCount, hasLightTruss, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        championship_pro: {
            canvas: '#DCE7F2', apron: '#1E3A6E', apronTrim: '#D4A24C',
            steel: '#46505E', brass: '#D4A24C', wood: '#8B5E34',
            cornerRed: '#C93B4B', cornerBlue: '#2F6FD6', cornerNeutral: '#F2EFE9',
            ropeTop: '#C93B4B', ropeMid: '#EEF2F6', ropeBot: '#2F6FD6',
            glow: '#FFF2C6', bannerBg: '#16284C'
        },
        classic_gym: {
            canvas: '#E5D8C0', apron: '#4A2C2A', apronTrim: '#C99A5B',
            steel: '#3A414A', brass: '#C99A5B', wood: '#7A4F2B',
            cornerRed: '#B8333D', cornerBlue: '#2A5B8C', cornerNeutral: '#EDE4D3',
            ropeTop: '#B8333D', ropeMid: '#EDE4D3', ropeBot: '#3A414A',
            glow: '#FF9E2C', bannerBg: '#331D1C'
        },
        neon_underground: {
            canvas: '#323846', apron: '#1A1E28', apronTrim: '#00E5FF',
            steel: '#262C36', brass: '#B8C4D0', wood: '#4A3B32',
            cornerRed: '#E63960', cornerBlue: '#00B8D9', cornerNeutral: '#525B6B',
            ropeTop: '#E63960', ropeMid: '#00E5FF', ropeBot: '#8A4FFF',
            glow: '#00E5FF', bannerBg: '#12151E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ringW = ringSpan * S;
    const ringHalf = ringW * 0.5;
    const deckY = 0.92 * S;
    const matThick = 0.14 * S;
    const postInset = 0.26 * S;
    const postCoord = ringHalf - postInset;
    const postH = 1.46 * S;
    const stepW = 1.05 * S;
    const stepTotalD = 0.96 * S;
    const stepX = -ringHalf * 0.42;
    const bellTableW = 0.92 * S;
    const bellTableD = 0.56 * S;
    const bellTableH = 0.76 * S;
    const bellTableX = ringHalf * 0.44;
    const bellTableZ = ringHalf + bellTableD * 0.5 + 0.24 * S;
    const trussH = 1.92 * S;
    const trussY = deckY + postH + trussH;

    const L = strictLayout({
        S, ringW, ringHalf, deckY, matThick,
        apronH: deckY - matThick - 0.12 * S,
        plinthH: 0.14 * S,
        postInset, postCoord, postH,
        rPost: 0.088 * S, rRope: 0.024 * S,
        ropeCount, hasLightTruss: hasLightTruss ? 1 : 0,
        stepW, stepTotalD, stepX,
        bellTableW, bellTableD, bellTableH, bellTableX, bellTableZ,
        trussH, trussY,
        smooth: roleProfile.smoothness || 2.5
    });

    const matCanvas = makeMat('mat_ring_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matApron = makeMat('mat_ring_apron', 'primary_surface', {
        color: pal.apron, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
        color: '#2A2F38', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matPadRed = makeMat('mat_corner_red', 'secondary_trim', {
        color: pal.cornerRed, roughness: 0.62, metalness: 0.03, microKind: 'leather'
    });
    const matPadBlue = makeMat('mat_corner_blue', 'secondary_trim', {
        color: pal.cornerBlue, roughness: 0.62, metalness: 0.03, microKind: 'leather'
    });
    const matPadNeutral = makeMat('mat_corner_neutral', 'secondary_trim', {
        color: pal.cornerNeutral, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matRopeTop = makeMat('mat_rope_top', 'cloth_accent', {
        color: pal.ropeTop, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRopeMid = makeMat('mat_rope_mid', 'cloth_accent', {
        color: pal.ropeMid, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRopeBot = makeMat('mat_rope_bot', 'cloth_accent', {
        color: pal.ropeBot, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_apron) matByName.mat_ring_apron.color.set(p.apron);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_corner_red) matByName.mat_corner_red.color.set(p.cornerRed);
        if (matByName.mat_corner_blue) matByName.mat_corner_blue.color.set(p.cornerBlue);
        if (matByName.mat_corner_neutral) matByName.mat_corner_neutral.color.set(p.cornerNeutral);
        if (matByName.mat_rope_top) matByName.mat_rope_top.color.set(p.ropeTop);
        if (matByName.mat_rope_mid) matByName.mat_rope_mid.color.set(p.ropeMid);
        if (matByName.mat_rope_bot) matByName.mat_rope_bot.color.set(p.ropeBot);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.30);
            setNightEmissive(matByName.mat_ring_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Platform: Base Steel Plinth, Recessed Apron & Cushioned Canvas Deck ----
    const deckGroup = [];
    const basePlinth = markNamedPart(makeMesh(
        'ring_steel_plinth',
        makeRoundedBox(L.ringW - 0.16 * S, L.plinthH, L.ringW - 0.16 * S, 0.04 * S, 2, L.smooth),
        matSteel
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);
    deckGroup.push(basePlinth);

    const apronCore = markNamedPart(makeMesh(
        'ring_apron_skirt',
        makeRoundedBox(L.ringW - 0.04 * S, L.apronH, L.ringW - 0.04 * S, 0.05 * S, 2, L.smooth),
        matApron
    ));
    apronCore.position.set(0, L.plinthH + L.apronH * 0.5 - 0.015 * S, 0);
    animGroup.add(apronCore);
    deckGroup.push(apronCore);

    const trimBand = makeMesh(
        'ring_apron_trim_band',
        makeRoundedBox(L.ringW + 0.02 * S, 0.065 * S, L.ringW + 0.02 * S, 0.02 * S, 1, L.smooth),
        matBrass
    );
    trimBand.position.set(0, L.deckY - L.matThick - 0.015 * S, 0);
    animGroup.add(trimBand);

    const canvasDeck = markNamedPart(makeMesh(
        'ring_canvas_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ringW, L.matThick, L.ringW, 0.045 * S, 2, 2.45)),
        matCanvas
    ));
    canvasDeck.position.set(0, L.deckY - L.matThick * 0.5, 0);
    animGroup.add(canvasDeck);
    deckGroup.push(canvasDeck);

    // Center 512px Championship Emblem Decal on Canvas (+Y)
    const matCenterLogo = makeCanvasDecal('mat_ring_center_logo', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.bannerBg;
        ctx2d.fill();
        ctx2d.lineWidth = 18;
        ctx2d.strokeStyle = pal.apronTrim;
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx2d.lineWidth = 8;
        ctx2d.strokeStyle = pal.cornerRed;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.apronTrim;
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.42 : r * 0.19;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TITLE RING', cx, cy + r * 0.54, r * 1.15);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.82, metalness: 0.04 });

    const logoDiam = L.ringW * 0.36;
    mountSurfaceDecal('ring_canvas_emblem', canvasDeck, matCenterLogo, [logoDiam, logoDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Apron Championship Banners on +Z (Front) and -Z (Back)
    const matBanner = makeCanvasDecal('mat_ring_apron_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bannerBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.apronTrim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.cornerRed;
        ctx2d.fillRect(28, 28, 42, h - 56);
        ctx2d.fillStyle = pal.cornerBlue;
        ctx2d.fillRect(w - 70, 28, 42, h - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPIONSHIP', w * 0.5, h * 0.48, w - 180);
    }, { width: 512, height: 144, roughness: 0.78, metalness: 0.04 });

    for (const faceDir of ['+z', '-z']) {
        mountSurfaceDecal(`ring_apron_banner_${faceDir === '+z' ? 'front' : 'back'}`, apronCore, matBanner, [L.ringW * 0.62, L.apronH * 0.72], {
            face: faceDir, surfaceOffset: 0.010 * S, parent: animGroup
        });
    }

    // Perimeter Steel Under-Frame Support Piers (8 legs around plinth)
    const pierGeo = makeRoundedBox(0.18 * S, L.deckY - L.matThick, 0.18 * S, 0.03 * S, 1, L.smooth);
    const footGeo = makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.02 * S, 1, L.smooth);
    for (const [px, pz, tag] of [
        [L.ringHalf - 0.14 * S, 0, 'l_mid'],
        [-L.ringHalf + 0.14 * S, 0, 'r_mid'],
        [0, L.ringHalf - 0.14 * S, 'f_mid'],
        [0, -L.ringHalf + 0.14 * S, 'b_mid']
    ]) {
        const pier = makeMesh(`ring_side_pier_${tag}`, pierGeo, matSteel);
        pier.position.set(px, (L.deckY - L.matThick) * 0.5, pz);
        const foot = makeMesh(`ring_side_foot_${tag}`, footGeo, matRubber);
        foot.position.set(px, 0.03 * S, pz);
        animGroup.add(pier, foot);
    }
    pierGeo.dispose();
    footGeo.dispose();

    // ---- 2. Four Chunky Corner Posts, Cushioned Corner Pads & Turnbuckles ----
    const postTotalH = L.deckY + L.postH;
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.55, 0],
        [L.rPost * 1.55, 0.06 * S],
        [L.rPost * 1.12, 0.10 * S],
        [L.rPost * 1.05, L.deckY],
        [L.rPost, L.deckY + 0.04 * S],
        [L.rPost * 0.96, postTotalH - 0.06 * S],
        [L.rPost * 1.18, postTotalH - 0.04 * S],
        [L.rPost * 1.18, postTotalH],
        [0, postTotalH]
    ], lodSeg(14, 10));

    const capFinialGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.12, 0],
        [L.rPost * 1.04, 0.07 * S],
        [L.rPost * 0.65, 0.13 * S],
        [0, 0.15 * S]
    ], lodSeg(12, 8));

    const padW = 0.24 * S;
    const padH = L.postH * 0.78;
    const padD = 0.16 * S;
    const padGeo = makeRoundedBox(padW, padH, padD, 0.045 * S, 2, 2.35);
    const padStrapGeo = makeRoundedBox(padW + 0.03 * S, 0.045 * S, padD + 0.03 * S, 0.012 * S, 1, L.smooth);
    const glowRingGeo = new THREE.TorusGeometry(L.rPost * 1.08, 0.016 * S, 6, lodSeg(14, 10));
    glowRingGeo.rotateX(Math.PI * 0.5);

    const corners = [
        { tag: 'red_fl', sx: 1, sz: 1, padMat: matPadRed },
        { tag: 'neut_fr', sx: -1, sz: 1, padMat: matPadNeutral },
        { tag: 'blue_br', sx: -1, sz: -1, padMat: matPadBlue },
        { tag: 'neut_bl', sx: 1, sz: -1, padMat: matPadNeutral }
    ];

    for (const c of corners) {
        const cx = c.sx * L.postCoord;
        const cz = c.sz * L.postCoord;
        const post = markNamedPart(makeMesh(`ring_corner_post_${c.tag}`, postGeo, matSteel));
        post.position.set(cx, 0, cz);
        animGroup.add(post);

        const glowRing = makeMesh(`ring_post_accent_${c.tag}`, glowRingGeo, matGlow, false);
        glowRing.position.set(cx, postTotalH - 0.09 * S, cz);
        animGroup.add(glowRing);

        if (!hasLightTruss) {
            const finial = makeMesh(`ring_post_cap_${c.tag}`, capFinialGeo, matBrass);
            finial.position.set(cx, postTotalH - 0.01 * S, cz);
            animGroup.add(finial);
        }

        // Inward-facing cushioned corner pad angled 45 deg toward ring center
        const diagAngle = Math.atan2(-c.sx, -c.sz);
        const padDist = 0.17 * S;
        const px = cx - c.sx * padDist;
        const pz = cz - c.sz * padDist;
        const padY = L.deckY + L.postH * 0.48;

        const pad = markNamedPart(makeMesh(`ring_corner_pad_${c.tag}`, padGeo, c.padMat));
        pad.position.set(px, padY, pz);
        pad.rotation.y = diagAngle;
        animGroup.add(pad);

        for (const [si, syOff] of [-padH * 0.32, padH * 0.32].entries()) {
            const strap = makeMesh(`ring_pad_strap_${c.tag}_${si + 1}`, padStrapGeo, matRubber);
            strap.position.set(px, padY + syOff, pz);
            strap.rotation.y = diagAngle;
            animGroup.add(strap);
        }
    }
    postGeo.dispose();
    capFinialGeo.dispose();
    padGeo.dispose();
    padStrapGeo.dispose();
    glowRingGeo.dispose();

    // ---- 3. Tensioned Ropes (3 or 4), Corner Turnbuckles & Vertical Rope Spacers ----
    const ropeHeights = ropeCount === 4
        ? [0.34, 0.64, 0.94, 1.24]
        : [0.40, 0.80, 1.20];
    const ropeMats = ropeCount === 4
        ? [matRopeBot, matRopeMid, matRopeMid, matRopeTop]
        : [matRopeBot, matRopeMid, matRopeTop];

    const turnbuckleInset = 0.24 * S;
    const ropeSpanCoord = L.postCoord - turnbuckleInset;
    const ropeSeg = lodSeg(18, 12);
    const ropeRadSeg = lodSeg(8, 6);

    const sides = [
        { tag: 'front', axis: 'x', fixedSign: 1 },
        { tag: 'back', axis: 'x', fixedSign: -1 },
        { tag: 'left', axis: 'z', fixedSign: 1 },
        { tag: 'right', axis: 'z', fixedSign: -1 }
    ];

    for (let ri = 0; ri < ropeHeights.length; ri++) {
        const ry = L.deckY + ropeHeights[ri] * S;
        const rMat = ropeMats[ri];
        const sag = 0.022 * S;

        for (const side of sides) {
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const u = (k / 6) * 2 - 1;
                const ySag = ry - sag * (1 - u * u);
                if (side.axis === 'x') {
                    pts.push([u * ropeSpanCoord, ySag, side.fixedSign * L.postCoord]);
                } else {
                    pts.push([side.fixedSign * L.postCoord, ySag, u * ropeSpanCoord]);
                }
            }
            const ropeGeo = makeTaperedTube(pts, L.rRope, ropeSeg, ropeRadSeg, { profile: 'round' });
            const ropeMesh = makeMesh(`ring_rope_${side.tag}_${ri + 1}`, ropeGeo, rMat);
            if (ri === ropeHeights.length - 1) markNamedPart(ropeMesh);
            animGroup.add(ropeMesh);
            ropeGeo.dispose();

            // Corner turnbuckles bridging rope ends to corner posts
            for (const endSign of [-1, 1]) {
                const pPost = side.axis === 'x'
                    ? [endSign * L.postCoord, ry, side.fixedSign * L.postCoord]
                    : [side.fixedSign * L.postCoord, ry, endSign * L.postCoord];
                const pRope = side.axis === 'x'
                    ? [endSign * ropeSpanCoord, ry, side.fixedSign * L.postCoord]
                    : [side.fixedSign * L.postCoord, ry, endSign * ropeSpanCoord];
                makeStrutBetween(
                    `ring_turnbuckle_${side.tag}_${ri + 1}_${endSign > 0 ? 'p' : 'n'}`,
                    pPost, pRope, [0.022 * S, 0.028 * S], matBrass,
                    { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
                );
            }
        }
    }

    // Vertical Rope Spacer Straps (2 per side)
    const spacerH = (ropeHeights[ropeHeights.length - 1] - ropeHeights[0]) * S + 0.09 * S;
    const spacerY = L.deckY + (ropeHeights[0] + ropeHeights[ropeHeights.length - 1]) * 0.5 * S;
    const spacerGeoX = makeRoundedBox(0.055 * S, spacerH, 0.068 * S, 0.012 * S, 1, L.smooth);
    const spacerGeoZ = makeRoundedBox(0.068 * S, spacerH, 0.055 * S, 0.012 * S, 1, L.smooth);
    for (const side of sides) {
        for (const [si, frac] of [-0.36, 0.36].entries()) {
            const sp = makeMesh(
                `ring_rope_spacer_${side.tag}_${si + 1}`,
                side.axis === 'x' ? spacerGeoX : spacerGeoZ,
                matRubber
            );
            if (side.axis === 'x') {
                sp.position.set(frac * ropeSpanCoord, spacerY - 0.012 * S, side.fixedSign * L.postCoord);
            } else {
                sp.position.set(side.fixedSign * L.postCoord, spacerY - 0.012 * S, frac * ropeSpanCoord);
            }
            animGroup.add(sp);
        }
    }
    spacerGeoX.dispose();
    spacerGeoZ.dispose();

    // ---- 4. Hero Asymmetry: Front-Right Steel Ring Steps with Handrails ----
    const stepNodes = [];
    const treadCount = 3;
    const stepRise = (L.deckY - 0.06 * S) / treadCount;
    const treadD = L.stepTotalD / treadCount;

    for (let ti = 0; ti < treadCount; ti++) {
        const th = (ti + 1) * stepRise;
        const tz = L.ringHalf + L.stepTotalD - (ti + 0.5) * treadD;
        const tw = L.stepW - ti * 0.024 * S;
        const stepBlock = makeMesh(
            `ring_step_tier_${ti + 1}`,
            makeRoundedBox(tw, th, treadD - 0.012 * S, 0.022 * S, 2, L.smooth),
            matSteel
        );
        stepBlock.position.set(L.stepX, th * 0.5, tz);
        if (ti === 0) markNamedPart(stepBlock);
        animGroup.add(stepBlock);
        stepNodes.push(stepBlock);

        const treadGrip = makeMesh(
            `ring_step_grip_${ti + 1}`,
            makeRoundedBox(tw - 0.06 * S, 0.018 * S, treadD - 0.06 * S, 0.006 * S, 1, L.smooth),
            matRubber
        );
        treadGrip.position.set(L.stepX, th + 0.009 * S, tz);
        animGroup.add(treadGrip);
    }

    for (const hs of [-1, 1]) {
        const hx = L.stepX + hs * (L.stepW * 0.45);
        const zLow = L.ringHalf + L.stepTotalD - 0.08 * S;
        const zHigh = L.ringHalf + 0.06 * S;
        const railLowY = stepRise + 0.62 * S;
        const railHighY = L.deckY + 0.68 * S;
        makeStrutBetween(`ring_step_post_low_${hs > 0 ? 'l' : 'r'}`, [hx, stepRise - 0.04 * S, zLow], [hx, railLowY, zLow], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`ring_step_post_high_${hs > 0 ? 'l' : 'r'}`, [hx, L.deckY - 0.10 * S, zHigh], [hx, railHighY, zHigh], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`ring_step_handrail_${hs > 0 ? 'l' : 'r'}`, [hx, railLowY, zLow], [hx, railHighY, zHigh], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 5. Hero Asymmetry: Ringside Timekeeper Bell Table, Brass Bell & Round Timer ----
    const bellTableNodes = [];
    const tblTop = markNamedPart(makeMesh(
        'ringside_bell_table_top',
        makeRoundedBox(L.bellTableW, 0.055 * S, L.bellTableD, 0.016 * S, 2, L.smooth),
        matWood
    ));
    tblTop.position.set(L.bellTableX, L.bellTableH - 0.0275 * S, L.bellTableZ);
    animGroup.add(tblTop);
    bellTableNodes.push(tblTop);

    const tblApron = makeMesh(
        'ringside_bell_table_apron',
        makeRecessedPanel(L.bellTableW - 0.08 * S, 0.14 * S, L.bellTableD - 0.08 * S, 0.025 * S, 0.02 * S, 0.008 * S),
        matSteel
    );
    tblApron.position.set(L.bellTableX, L.bellTableH - 0.12 * S, L.bellTableZ);
    animGroup.add(tblApron);
    bellTableNodes.push(tblApron);

    const tLegGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.05 * S], [0.028 * S, L.bellTableH - 0.05 * S], [0, L.bellTableH - 0.05 * S]
    ], 8);
    for (const lx of [-1, 1]) {
        for (const lz of [-1, 1]) {
            const leg = makeMesh(`bell_table_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, tLegGeo, matSteel);
            leg.position.set(
                L.bellTableX + lx * (L.bellTableW * 0.5 - 0.07 * S),
                0,
                L.bellTableZ + lz * (L.bellTableD * 0.5 - 0.07 * S)
            );
            animGroup.add(leg);
            bellTableNodes.push(leg);
        }
    }
    tLegGeo.dispose();

    // Brass Ring Bell & Wooden Mallet on Table
    const bellBaseX = L.bellTableX - 0.20 * S;
    const bellBaseZ = L.bellTableZ + 0.02 * S;
    const bellPlinth = makeMesh('ringside_bell_plinth', makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.010 * S, 1, L.smooth), matRubber);
    bellPlinth.position.set(bellBaseX, L.bellTableH + 0.018 * S, bellBaseZ);
    animGroup.add(bellPlinth);

    const bellDomeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.098 * S, 0.022 * S],
        [0.088 * S, 0.055 * S],
        [0.052 * S, 0.082 * S],
        [0.018 * S, 0.092 * S],
        [0.022 * S, 0.115 * S],
        [0, 0.12 * S]
    ], lodSeg(14, 10));
    const bellDome = markNamedPart(makeMesh('ringside_brass_bell', bellDomeGeo, matBrass));
    bellDome.position.set(bellBaseX, L.bellTableH + 0.032 * S, bellBaseZ);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    // Wooden Mallet resting beside bell
    const malletX = bellBaseX + 0.17 * S;
    const malletZ = bellBaseZ + 0.05 * S;
    makeStrutBetween('ringside_mallet_handle', [malletX - 0.04 * S, L.bellTableH + 0.022 * S, malletZ - 0.10 * S], [malletX + 0.04 * S, L.bellTableH + 0.022 * S, malletZ + 0.10 * S], 0.014 * S, matWood, { parent: animGroup, embed: 0.01 * S });
    const malletHead = makeMesh('ringside_mallet_head', makeRoundedBox(0.085 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, L.smooth), matBrass);
    malletHead.position.set(malletX + 0.04 * S, L.bellTableH + 0.024 * S, malletZ + 0.10 * S);
    malletHead.rotation.y = 0.38;
    animGroup.add(malletHead);

    // Digital Round Timer Console on Bell Table
    const timerBox = markNamedPart(makeMesh(
        'ringside_round_timer',
        makeRecessedPanel(0.30 * S, 0.16 * S, 0.12 * S, 0.022 * S, 0.022 * S, 0.010 * S),
        matSteel
    ));
    timerBox.position.set(L.bellTableX + 0.22 * S, L.bellTableH + 0.075 * S, L.bellTableZ - 0.06 * S);
    animGroup.add(timerBox);

    const matTimerScreen = makeCanvasDecal('mat_timer_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D121A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.cornerRed;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RD 12', w * 0.5, h * 0.28, w - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px monospace';
        ctx2d.fillText('02:59', w * 0.5, h * 0.68, w - 24);
    }, {
        width: 256, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    mountSurfaceDecal('ringside_timer_display', timerBox, matTimerScreen, [0.24 * S, 0.11 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // ---- 6. Corner Fighter Stools & Corner Water Bucket (Inside Ring) ----
    const rStool = 0.19 * S;
    const stoolH = 0.44 * S;
    const stoolSeatGeo = makeLatheProfile([
        [0, 0], [rStool * 0.92, 0], [rStool, 0.03 * S], [rStool * 0.96, 0.065 * S], [0, 0.072 * S]
    ], lodSeg(14, 10));

    for (const [tag, sx, sz, seatMat] of [
        ['red', 1, 1, matPadRed],
        ['blue', -1, -1, matPadBlue]
    ]) {
        const stX = sx * (L.postCoord - 0.64 * S);
        const stZ = sz * (L.postCoord - 0.64 * S);
        const seat = markNamedPart(makeMesh(`corner_stool_seat_${tag}`, stoolSeatGeo, seatMat));
        seat.position.set(stX, L.deckY + stoolH - 0.06 * S, stZ);
        animGroup.add(seat);

        for (let li = 0; li < 3; li++) {
            const ang = (li * Math.PI * 2) / 3 + (sx > 0 ? 0.35 : 0.85);
            const topP = [stX + Math.cos(ang) * rStool * 0.55, L.deckY + stoolH - 0.04 * S, stZ + Math.sin(ang) * rStool * 0.55];
            const botP = [stX + Math.cos(ang) * rStool * 0.95, L.deckY - 0.01 * S, stZ + Math.sin(ang) * rStool * 0.95];
            makeStrutBetween(`corner_stool_leg_${tag}_${li + 1}`, topP, botP, 0.018 * S, matSteel, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
        }
    }
    stoolSeatGeo.dispose();

    // Asymmetric Corner Water Bucket in Red Corner
    const rBucket = 0.13 * S;
    const bucketGeo = makeLatheProfile([
        [0, 0], [rBucket * 0.78, 0], [rBucket, 0.28 * S], [rBucket * 1.06, 0.30 * S],
        [rBucket * 0.92, 0.30 * S], [rBucket * 0.84, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(12, 8));
    const bucket = makeMesh('red_corner_water_bucket', bucketGeo, matBrass);
    bucket.position.set(L.postCoord - 0.98 * S, L.deckY - 0.01 * S, L.postCoord - 0.42 * S);
    animGroup.add(bucket);
    bucketGeo.dispose();

    // ---- 7. Optional Overhead Arena Lighting Truss & Studio Spotlights ----
    if (hasLightTruss) {
        const trussNodes = [];
        const mastTopCoord = L.postCoord + 0.14 * S;

        // 4 Angled Corner Truss Masts rising cleanly from Corner Posts
        for (const c of corners) {
            const pBot = [c.sx * L.postCoord, postTotalH - 0.06 * S, c.sz * L.postCoord];
            const pTop = [c.sx * mastTopCoord, L.trussY, c.sz * mastTopCoord];
            const mast = markNamedPart(makeStrutBetween(`truss_corner_mast_${c.tag}`, pBot, pTop, [0.062 * S, 0.052 * S], matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }));
            trussNodes.push(mast);

            const gusset = makeMesh(`truss_top_node_${c.tag}`, makeRoundedBox(0.22 * S, 0.22 * S, 0.22 * S, 0.03 * S, 1, L.smooth), matBrass);
            gusset.position.set(pTop[0], pTop[1], pTop[2]);
            animGroup.add(gusset);
            trussNodes.push(gusset);
        }

        // 4 Overhead Horizontal Truss Beams (Upper & Lower Chord + Diagonal Bracing)
        const chordGap = 0.24 * S;
        const spotGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.085 * S, 0.08 * S], [0.135 * S, 0.22 * S], [0.115 * S, 0.22 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]
        ], lodSeg(12, 8));
        const lensGeo = new THREE.SphereGeometry(0.088 * S, 10, 8);

        for (const side of sides) {
            const pA = side.axis === 'x'
                ? [-mastTopCoord, L.trussY, side.fixedSign * mastTopCoord]
                : [side.fixedSign * mastTopCoord, L.trussY, -mastTopCoord];
            const pB = side.axis === 'x'
                ? [mastTopCoord, L.trussY, side.fixedSign * mastTopCoord]
                : [side.fixedSign * mastTopCoord, L.trussY, mastTopCoord];

            const topChord = makeStrutBetween(`truss_beam_top_${side.tag}`, pA, pB, 0.044 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
            const botChord = makeStrutBetween(
                `truss_beam_bot_${side.tag}`,
                [pA[0], pA[1] - chordGap, pA[2]],
                [pB[0], pB[1] - chordGap, pB[2]],
                0.038 * S, matSteel,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
            trussNodes.push(topChord, botChord);

            // Diagonal Zig-Zag Truss Bracing (4 bays per side)
            for (let bi = 0; bi < 4; bi++) {
                const t0 = bi / 4;
                const t1 = (bi + 1) / 4;
                const x0 = pA[0] + (pB[0] - pA[0]) * t0;
                const z0 = pA[2] + (pB[2] - pA[2]) * t0;
                const x1 = pA[0] + (pB[0] - pA[0]) * t1;
                const z1 = pA[2] + (pB[2] - pA[2]) * t1;
                const yStart = bi % 2 === 0 ? L.trussY : L.trussY - chordGap;
                const yEnd = bi % 2 === 0 ? L.trussY - chordGap : L.trussY;
                makeStrutBetween(`truss_brace_${side.tag}_${bi + 1}`, [x0, yStart, z0], [x1, yEnd, z1], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            }

            // 2 Studio Spotlights per side aimed inward toward the canvas center
            for (const [si, frac] of [-0.30, 0.30].entries()) {
                const lx = side.axis === 'x' ? frac * mastTopCoord : side.fixedSign * mastTopCoord;
                const lz = side.axis === 'x' ? side.fixedSign * mastTopCoord : frac * mastTopCoord;
                const ly = L.trussY - chordGap - 0.10 * S;

                const yoke = makeMesh(`truss_spot_yoke_${side.tag}_${si + 1}`, makeRoundedBox(0.06 * S, 0.14 * S, 0.06 * S, 0.012 * S, 1, L.smooth), matBrass);
                yoke.position.set(lx, L.trussY - chordGap - 0.05 * S, lz);
                animGroup.add(yoke);

                const spot = makeMesh(`truss_spotlight_${side.tag}_${si + 1}`, spotGeo, matSteel);
                spot.position.set(lx, ly, lz);
                const dir = new THREE.Vector3(-lx, L.deckY - ly, -lz).normalize();
                spot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
                animGroup.add(spot);

                const lens = makeMesh(`truss_spot_lens_${side.tag}_${si + 1}`, lensGeo, matGlow, false);
                lens.position.set(lx + dir.x * 0.16 * S, ly + dir.y * 0.16 * S, lz + dir.z * 0.16 * S);
                animGroup.add(lens);
            }
        }
        spotGeo.dispose();
        lensGeo.dispose();

        // Overhead Front & Back Arena Header Signboards
        const headerSignGeo = makeRoundedBox(L.ringW * 0.42, 0.34 * S, 0.10 * S, 0.025 * S, 2, L.smooth);
        for (const sz of [1, -1]) {
            const signTag = sz > 0 ? 'front' : 'back';
            const headerSign = markNamedPart(makeMesh(`truss_header_sign_${signTag}`, headerSignGeo, matSteel));
            headerSign.position.set(0, L.trussY - chordGap * 0.5, sz * (mastTopCoord + 0.07 * S));
            animGroup.add(headerSign);
            mountSurfaceDecal(`truss_header_decal_${signTag}`, headerSign, matBanner, [L.ringW * 0.38, 0.26 * S], {
                face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.008 * S, parent: animGroup
            });
        }
        headerSignGeo.dispose();

        addAutoCollider(trussNodes, { name: 'col_ring_light_truss', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [L.bellTableX, L.bellTableH, L.bellTableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [L.stepX, 0, L.ringHalf + L.stepTotalD + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(deckGroup, { name: 'col_ring_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(stepNodes, { name: 'col_ring_steps', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bellTableNodes, { name: 'col_bell_table', type: 'box', parentNode: animGroup, layer: 'prop' });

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