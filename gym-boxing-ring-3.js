// Asset: gym_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Raised steel-frame gym boxing ring with padded canvas deck, 4 floor-to-cap corner posts, tensioned ropes, turnbuckles, corner pads, dual entry stairs, and optional ringside corner kit.

export const meta = {
    id: 'gym_boxing_ring',
    name: 'Gym Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boxing_arena', 'raised_platform', 'surface_placement', 'seating_corners'],
    sceneTags: ['boxing_ring', 'gym', 'fitness', 'arena', 'sport', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_blue', options: ['championship_blue', 'classic_crimson', 'underground_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        ropeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasCornerKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Pro Ring', values: { colorway: 'championship_blue', accentColor: '', ringSpan: 4.6, ropeCount: 4, hasCornerKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sparring Ring', values: { colorway: 'classic_crimson', accentColor: '', ringSpan: 3.8, ropeCount: 3, hasCornerKit: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Title Arena', values: { colorway: 'underground_gold', accentColor: '', ringSpan: 5.4, ropeCount: 4, hasCornerKit: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Fight Night Spotlight', values: { colorway: 'championship_blue', accentColor: '#FF9E2C', ringSpan: 5.0, ropeCount: 4, hasCornerKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic 3-Rope Gym Ring', values: { colorway: 'classic_crimson', accentColor: '#00E5FF', ringSpan: 4.2, ropeCount: 3, hasCornerKit: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_punching_bag_stand', 'gym_dumbbell_rack', 'gym_weight_bench', 'gym_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_blue', 'classic_crimson', 'underground_gold'], 'championship_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 3.8, 5.4, 4.6);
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
        championship_blue: {
            canvas: '#D6DDE6', skirt: '#1F3A68', frame: '#2B313B', steel: '#B8C4D0',
            rubber: '#252930', redCorner: '#C93B4B', blueCorner: '#2F6FD6',
            neutralPad: '#F2EDE4', brass: '#D4A24C', glow: '#00E5FF',
            bannerBg: '#182C50', bannerInk: '#F4F7FB', bannerStripe: '#C93B4B'
        },
        classic_crimson: {
            canvas: '#E4DDD0', skirt: '#6E222C', frame: '#2A2D34', steel: '#B6C0CC',
            rubber: '#24272D', redCorner: '#C93B4B', blueCorner: '#2B5EA8',
            neutralPad: '#F5EFE2', brass: '#D6A44B', glow: '#FF9E2C',
            bannerBg: '#521820', bannerInk: '#FFF6E5', bannerStripe: '#D6A44B'
        },
        underground_gold: {
            canvas: '#323741', skirt: '#1C1F26', frame: '#23272F', steel: '#BCC6D1',
            rubber: '#1E2128', redCorner: '#C93B4B', blueCorner: '#2F6FD6',
            neutralPad: '#D8CCB8', brass: '#DFAD4C', glow: '#FF9E2C',
            bannerBg: '#161920', bannerInk: '#F5D07A', bannerStripe: '#DFAD4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_blue;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.5;

    const L = strictLayout({
        S,
        ringW: ringSpan * S,
        deckH: 0.88 * S,
        deckThick: 0.14 * S,
        floorClear: 0.08 * S,
        skirtH: 0.66 * S,
        apronW: (ringSpan - 0.14) * S,
        postOffset: (ringSpan * 0.5 - 0.34) * S,
        padOffset: (ringSpan * 0.5 - 0.58) * S,
        postTopY: (0.88 + 1.42) * S,
        rPost: 0.056 * S,
        ropeBaseY: (0.88 + 0.34) * S,
        ropeTopY: (0.88 + 1.24) * S,
        rRope: 0.022 * S,
        ropeCount,
        hasCornerKit: hasCornerKit ? 1 : 0,
        stairW: 0.78 * S,
        stairRun: 0.68 * S,
        stairOffsetX: ringSpan * 0.22 * S,
        stoolH: 0.46 * S,
        rSeat: 0.17 * S,
        rBell: 0.105 * S,
        rBucket: 0.13 * S
    });

    const matCanvas = makeMat('mat_ring_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkirt = makeMat('mat_ring_skirt', 'primary_surface', {
        color: pal.skirt, roughness: 0.58, metalness: 0.04, microKind: 'leather'
    });
    const matFrame = makeMat('mat_ring_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRed = makeMat('mat_corner_red', 'cloth_accent', {
        color: pal.redCorner, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matBlue = makeMat('mat_corner_blue', 'cloth_accent', {
        color: pal.blueCorner, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matNeutral = makeMat('mat_corner_neutral', 'secondary_trim', {
        color: pal.neutralPad, roughness: 0.52, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCenterLogo = makeCanvasDecal('decal_ring_center', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = pal.bannerBg;
        ctx.fill();
        ctx.lineWidth = w * 0.032;
        ctx.strokeStyle = pal.bannerStripe;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.lineWidth = w * 0.012;
        ctx.strokeStyle = pal.bannerInk;
        ctx.stroke();
        ctx.fillStyle = pal.bannerInk;
        ctx.font = `900 ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRON GYM', cx, cy - h * 0.06, w * 0.68);
        ctx.fillStyle = pal.bannerStripe;
        ctx.font = `700 ${Math.round(w * 0.08)}px sans-serif`;
        ctx.fillText('BOXING CLUB', cx, cy + h * 0.10, w * 0.62);
    }, { size: 512, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    const matApronBanner = makeCanvasDecal('decal_apron_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerStripe;
        ctx.fillRect(0, h * 0.08, w, h * 0.10);
        ctx.fillRect(0, h * 0.82, w, h * 0.10);
        ctx.fillStyle = pal.bannerInk;
        ctx.font = `900 ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMPIONSHIP RING', w * 0.5, h * 0.50, w * 0.88);
    }, { width: 512, height: 128, transparent: false, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_skirt) matByName.mat_ring_skirt.color.set(p.skirt);
        if (matByName.mat_ring_frame) matByName.mat_ring_frame.color.set(p.frame);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_corner_red) matByName.mat_corner_red.color.set(p.redCorner);
        if (matByName.mat_corner_blue) matByName.mat_corner_blue.color.set(p.blueCorner);
        if (matByName.mat_corner_neutral) matByName.mat_corner_neutral.color.set(p.neutralPad);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.18);
            setNightEmissive(matByName.mat_ring_glow, g, 1.55);
        }
    });

    // 1. Primary Structure: Undercarriage Steel Chassis, Feet & Cross-Braces
    const chassisY = L.floorClear + 0.05 * S;
    const beamXGeo = makeRoundedBox(L.postOffset * 2, 0.075 * S, 0.075 * S, 0.012 * S, 1, smooth);
    const beamZGeo = makeRoundedBox(0.068 * S, 0.066 * S, L.postOffset * 2, 0.010 * S, 1, smooth);
    for (const sgn of [-1, 1]) {
        const bx = makeMesh(`chassis_beam_x_${sgn > 0 ? 'f' : 'b'}`, beamXGeo, matFrame);
        bx.position.set(0, chassisY, sgn * L.postOffset);
        const bz = makeMesh(`chassis_beam_z_${sgn > 0 ? 'l' : 'r'}`, beamZGeo, matFrame);
        bz.position.set(sgn * L.postOffset, chassisY + 0.008 * S, 0);
        animGroup.add(bx, bz);
    }
    beamXGeo.dispose();
    beamZGeo.dispose();

    const midFootGeo = makeRoundedBox(0.18 * S, L.floorClear + 0.04 * S, 0.18 * S, 0.016 * S, 1, smooth);
    const midFootCoords = [
        [0, L.postOffset], [0, -L.postOffset], [L.postOffset, 0], [-L.postOffset, 0]
    ];
    for (const [idx, [fx, fz]] of midFootCoords.entries()) {
        const foot = makeMesh(`chassis_mid_foot_${idx + 1}`, midFootGeo, matRubber);
        foot.position.set(fx, (L.floorClear + 0.04 * S) * 0.5, fz);
        animGroup.add(foot);
    }
    midFootGeo.dispose();

    // 2. Ring Skirt & 4-Side Recessed Apron Banners
    const skirtY = L.floorClear + L.skirtH * 0.5;
    const skirtMesh = markNamedPart(makeMesh('ring_apron_skirt', makeRoundedBox(L.apronW, L.skirtH, L.apronW, 0.028 * S, 2, smooth), matSkirt));
    skirtMesh.position.set(0, skirtY, 0);
    animGroup.add(skirtMesh);

    const bannerW = L.apronW * 0.62;
    const bannerH = L.skirtH * 0.56;
    const bannerFrameGeo = makeRecessedPanel(bannerW, bannerH, 0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S);
    const bannerSides = [
        { tag: 'front', pos: [0, skirtY, L.apronW * 0.5 + 0.012 * S], rotY: 0 },
        { tag: 'back', pos: [0, skirtY, -L.apronW * 0.5 - 0.012 * S], rotY: Math.PI },
        { tag: 'left', pos: [L.apronW * 0.5 + 0.012 * S, skirtY, 0], rotY: Math.PI * 0.5 },
        { tag: 'right', pos: [-L.apronW * 0.5 - 0.012 * S, skirtY, 0], rotY: -Math.PI * 0.5 }
    ];
    for (const side of bannerSides) {
        const panel = makeMesh(`apron_banner_frame_${side.tag}`, bannerFrameGeo, matFrame);
        panel.position.set(side.pos[0], side.pos[1], side.pos[2]);
        panel.rotation.y = side.rotY;
        animGroup.add(panel);
        mountSurfaceDecal(`apron_banner_decal_${side.tag}`, panel, matApronBanner, [bannerW - 0.06 * S, bannerH - 0.06 * S], {
            face: '+z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.012 * S
        });
    }
    bannerFrameGeo.dispose();

    // 3. Padded Canvas Deck & Top-Down Center Medallion
    const deckMesh = markNamedPart(makeMesh('ring_canvas_deck', makeRoundedBox(L.ringW, L.deckThick, L.ringW, 0.036 * S, 2, 2.35), matCanvas));
    deckMesh.position.set(0, L.deckH - L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const logoDia = L.ringW * 0.44;
    mountSurfaceDecal('ring_center_logo', deckMesh, matCenterLogo, [logoDia, logoDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const trimLipXGeo = makeRoundedBox(L.ringW + 0.02 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, smooth);
    const trimLipZGeo = makeRoundedBox(0.036 * S, 0.030 * S, L.ringW - 0.02 * S, 0.010 * S, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tx = makeMesh(`deck_edge_trim_x_${sgn > 0 ? 'f' : 'b'}`, trimLipXGeo, matRubber);
        tx.position.set(0, L.deckH - L.deckThick + 0.014 * S, sgn * (L.ringW * 0.5 - 0.006 * S));
        const tz = makeMesh(`deck_edge_trim_z_${sgn > 0 ? 'l' : 'r'}`, trimLipZGeo, matRubber);
        tz.position.set(sgn * (L.ringW * 0.5 - 0.006 * S), L.deckH - L.deckThick + 0.016 * S, 0);
        animGroup.add(tx, tz);
    }
    trimLipXGeo.dispose();
    trimLipZGeo.dispose();

    // 4. Four Continuous Floor-to-Cap Corner Posts, Base Footpads, LED Rings & Corner Pads
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.45, 0], [L.rPost * 1.45, 0.05 * S], [L.rPost * 1.05, 0.08 * S],
        [L.rPost, L.deckH - 0.04 * S], [L.rPost * 1.24, L.deckH + 0.01 * S], [L.rPost, L.deckH + 0.06 * S],
        [L.rPost * 0.96, L.postTopY - 0.07 * S], [L.rPost * 1.18, L.postTopY - 0.03 * S],
        [L.rPost * 0.92, L.postTopY], [0, L.postTopY]
    ], 12);
    const ledRingGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.16, 0], [L.rPost * 1.22, 0.022 * S], [L.rPost * 1.16, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const postFootGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.018 * S, 1, smooth);
    const cornerPadGeo = makeRoundedBox(0.23 * S, 1.04 * S, 0.14 * S, 0.044 * S, 2, 2.3);
    const padCapGeo = makeRoundedBox(0.25 * S, 0.045 * S, 0.16 * S, 0.014 * S, 1, smooth);

    const corners = [
        { tag: 'red_rf', sx: -1, sz: 1, padMat: matRed },
        { tag: 'blue_lb', sx: 1, sz: -1, padMat: matBlue },
        { tag: 'neutral_lf', sx: 1, sz: 1, padMat: matNeutral },
        { tag: 'neutral_rb', sx: -1, sz: -1, padMat: matNeutral }
    ];

    for (const c of corners) {
        const px = c.sx * L.postOffset;
        const pz = c.sz * L.postOffset;
        const post = markNamedPart(makeMesh(`corner_post_${c.tag}`, postGeo, matFrame));
        post.position.set(px, 0, pz);
        const foot = makeMesh(`corner_foot_${c.tag}`, postFootGeo, matRubber);
        foot.position.set(px, 0.03 * S, pz);
        const led = makeMesh(`corner_led_${c.tag}`, ledRingGeo, matGlow, false);
        led.position.set(px, L.postTopY - 0.11 * S, pz);
        animGroup.add(post, foot, led);

        // Diagonal angled steel gusset from post into deck rim
        makeStrutBetween(`corner_gusset_${c.tag}`, [px, L.deckH - 0.22 * S, pz], [c.sx * L.padOffset, L.deckH - 0.04 * S, c.sz * L.padOffset], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        // Sculpted corner turnbuckle pad facing ring center
        const padX = c.sx * L.padOffset;
        const padZ = c.sz * L.padOffset;
        const padY = (L.ropeBaseY + L.ropeTopY) * 0.5;
        const faceYaw = Math.atan2(-c.sx, -c.sz);
        const padMesh = markNamedPart(makeMesh(`corner_pad_${c.tag}`, cornerPadGeo, c.padMat));
        padMesh.position.set(padX, padY, padZ);
        padMesh.rotation.y = faceYaw;
        const padTopBand = makeMesh(`corner_pad_top_${c.tag}`, padCapGeo, matRubber);
        padTopBand.position.set(padX, padY + 0.44 * S, padZ);
        padTopBand.rotation.y = faceYaw;
        const padBotBand = makeMesh(`corner_pad_bot_${c.tag}`, padCapGeo, matRubber);
        padBotBand.position.set(padX, padY - 0.44 * S, padZ);
        padBotBand.rotation.y = faceYaw;
        animGroup.add(padMesh, padTopBand, padBotBand);
    }
    postGeo.dispose();
    ledRingGeo.dispose();
    postFootGeo.dispose();
    cornerPadGeo.dispose();
    padCapGeo.dispose();

    // 5. Tensioned Ropes, Steel Turnbuckles & Mid-Span Rope Spacer Straps
    const ropeMats = [matBlue, matNeutral, matNeutral, matRed];
    const tbSleeveGeo = makeLatheProfile([
        [0, -0.065 * S], [0.024 * S, -0.065 * S], [0.028 * S, -0.045 * S],
        [0.024 * S, 0.045 * S], [0.028 * S, 0.065 * S], [0, 0.065 * S]
    ], 8);

    const ropeHeights = [];
    for (let i = 0; i < L.ropeCount; i++) {
        const frac = L.ropeCount > 1 ? i / (L.ropeCount - 1) : 0.5;
        const ry = L.ropeBaseY + (L.ropeTopY - L.ropeBaseY) * frac;
        ropeHeights.push(ry);
        const rMat = i === 0 ? matBlue : (i === L.ropeCount - 1 ? matRed : ropeMats[i % ropeMats.length]);

        const spans = [
            { tag: 'f', a: [-L.padOffset, ry, L.padOffset], b: [L.padOffset, ry, L.padOffset] },
            { tag: 'b', a: [-L.padOffset, ry, -L.padOffset], b: [L.padOffset, ry, -L.padOffset] },
            { tag: 'l', a: [L.padOffset, ry, -L.padOffset], b: [L.padOffset, ry, L.padOffset] },
            { tag: 'r', a: [-L.padOffset, ry, -L.padOffset], b: [-L.padOffset, ry, L.padOffset] }
        ];
        for (const sp of spans) {
            const mid = [(sp.a[0] + sp.b[0]) * 0.5, ry - 0.008 * S, (sp.a[2] + sp.b[2]) * 0.5];
            const ropeGeo = makeTaperedTube([sp.a, mid, sp.b], L.rRope, 10, 8, { capEnds: true });
            const ropeMesh = makeMesh(`ring_rope_${i + 1}_${sp.tag}`, ropeGeo, rMat);
            animGroup.add(ropeMesh);
        }

        for (const c of corners) {
            const pA = [c.sx * L.postOffset, ry, c.sz * L.postOffset];
            const pB = [c.sx * L.padOffset, ry, c.sz * L.padOffset];
            makeStrutBetween(`turnbuckle_rod_${i + 1}_${c.tag}`, pA, pB, 0.011 * S, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
            const sleeve = makeMesh(`turnbuckle_sleeve_${i + 1}_${c.tag}`, tbSleeveGeo, matBrass);
            sleeve.position.set((pA[0] + pB[0]) * 0.5, ry, (pA[2] + pB[2]) * 0.5);
            const diagDir = new THREE.Vector3(pB[0] - pA[0], 0, pB[2] - pA[2]).normalize();
            sleeve.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diagDir);
            animGroup.add(sleeve);
        }
    }
    tbSleeveGeo.dispose();

    // Vertical mid-span rope spacer straps (2 per side)
    const spacerH = (L.ropeTopY - L.ropeBaseY) + 0.06 * S;
    const spacerY = (L.ropeBaseY + L.ropeTopY) * 0.5;
    const spacerGeoX = makeRoundedBox(0.036 * S, spacerH, 0.056 * S, 0.008 * S, 1, smooth);
    const spacerGeoZ = makeRoundedBox(0.056 * S, spacerH, 0.036 * S, 0.008 * S, 1, smooth);
    for (const sgn of [-1, 1]) {
        for (const off of [-0.26, 0.26]) {
            const spX = makeMesh(`rope_spacer_fb_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? '1' : '2'}`, spacerGeoX, matNeutral);
            spX.position.set(off * L.padOffset * 2, spacerY, sgn * L.padOffset);
            const spZ = makeMesh(`rope_spacer_lr_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? '1' : '2'}`, spacerGeoZ, matNeutral);
            spZ.position.set(sgn * L.padOffset, spacerY, off * L.padOffset * 2);
            animGroup.add(spX, spZ);
        }
    }
    spacerGeoX.dispose();
    spacerGeoZ.dispose();

    // 6. Dual Asymmetric Steel Entry Stairs (Front Red Corner +Z & Rear Blue Corner -Z)
    const stairSpecs = [
        { tag: 'front', x: -L.stairOffsetX, zEdge: L.ringW * 0.5, zDir: 1 },
        { tag: 'rear', x: L.stairOffsetX, zEdge: -L.ringW * 0.5, zDir: -1 }
    ];
    const treadGeo = makeRoundedBox(L.stairW - 0.06 * S, 0.036 * S, 0.22 * S, 0.008 * S, 1, smooth);
    for (const st of stairSpecs) {
        for (const sx of [-1, 1]) {
            const rx = st.x + sx * (L.stairW * 0.5 - 0.03 * S);
            makeStrutBetween(`stair_stringer_${st.tag}_${sx > 0 ? 'l' : 'r'}`,
                [rx, 0.02 * S, st.zEdge + st.zDir * L.stairRun],
                [rx, L.deckH - 0.05 * S, st.zEdge - st.zDir * 0.04 * S],
                0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`stair_post_low_${st.tag}_${sx > 0 ? 'l' : 'r'}`,
                [rx, 0.02 * S, st.zEdge + st.zDir * L.stairRun],
                [rx, 0.58 * S, st.zEdge + st.zDir * L.stairRun],
                0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`stair_handrail_${st.tag}_${sx > 0 ? 'l' : 'r'}`,
                [rx, 0.56 * S, st.zEdge + st.zDir * L.stairRun],
                [rx, L.deckH + 0.36 * S, st.zEdge + st.zDir * 0.04 * S],
                0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`stair_post_hi_${st.tag}_${sx > 0 ? 'l' : 'r'}`,
                [rx, L.deckH - 0.06 * S, st.zEdge + st.zDir * 0.04 * S],
                [rx, L.deckH + 0.38 * S, st.zEdge + st.zDir * 0.04 * S],
                0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        }
        for (let step = 0; step < 3; step++) {
            const frac = (step + 1) / 3.4;
            const ty = L.deckH * frac - 0.02 * S;
            const tz = st.zEdge + st.zDir * (L.stairRun * (1 - frac * 0.92));
            const tread = markNamedPart(makeMesh(`stair_tread_${st.tag}_${step + 1}`, treadGeo, matRubber));
            tread.position.set(st.x, ty, tz);
            animGroup.add(tread);
        }
    }
    treadGeo.dispose();

    // 7. Optional Ringside Corner Kit (Corner Stools, Spit Bucket & Brass Timekeeper Bell)
    const redStoolPos = [-L.padOffset + 0.38 * S, L.deckH, L.padOffset - 0.38 * S];
    const blueStoolPos = [L.padOffset - 0.38 * S, L.deckH, -L.padOffset + 0.38 * S];

    if (hasCornerKit) {
        const seatGeo = makeLatheProfile([
            [0, 0], [L.rSeat * 0.92, 0], [L.rSeat, 0.025 * S], [L.rSeat, 0.065 * S],
            [L.rSeat * 0.88, 0.082 * S], [0, 0.085 * S]
        ], 12);
        const stoolConfigs = [
            { tag: 'red', pos: redStoolPos, mat: matRed },
            { tag: 'blue', pos: blueStoolPos, mat: matBlue }
        ];
        for (const sc of stoolConfigs) {
            const seatY = sc.pos[1] + L.stoolH - 0.085 * S;
            const seat = markNamedPart(makeMesh(`corner_stool_seat_${sc.tag}`, seatGeo, sc.mat));
            seat.position.set(sc.pos[0], seatY, sc.pos[2]);
            animGroup.add(seat);
            for (let k = 0; k < 3; k++) {
                const ang = (k / 3) * Math.PI * 2 + 0.4;
                const topPt = [sc.pos[0] + Math.cos(ang) * L.rSeat * 0.62, seatY + 0.015 * S, sc.pos[2] + Math.sin(ang) * L.rSeat * 0.62];
                const botPt = [sc.pos[0] + Math.cos(ang) * L.rSeat * 0.98, sc.pos[1] - 0.008 * S, sc.pos[2] + Math.sin(ang) * L.rSeat * 0.98];
                makeStrutBetween(`corner_stool_leg_${sc.tag}_${k + 1}`, topPt, botPt, 0.013 * S, matSteel, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
            }
        }
        seatGeo.dispose();

        // Corner spit bucket on outer apron beside Red corner
        const bucketGeo = makeLatheProfile([
            [0, 0], [L.rBucket * 0.78, 0], [L.rBucket, 0.24 * S], [L.rBucket * 1.06, 0.255 * S],
            [L.rBucket * 0.94, 0.255 * S], [L.rBucket * 0.74, 0.02 * S], [0, 0.02 * S]
        ], 12);
        const bucket = markNamedPart(makeMesh('corner_spit_bucket', bucketGeo, matSteel));
        bucket.position.set(-L.postOffset + 0.26 * S, L.deckH - 0.006 * S, L.ringW * 0.5 - 0.16 * S);
        animGroup.add(bucket);
        bucketGeo.dispose();

        // Ringside Brass Bell on Timekeeper Stanchion (front-left corner apron)
        const bellX = L.postOffset + 0.22 * S;
        const bellZ = L.ringW * 0.5 + 0.16 * S;
        const bellTableY = L.deckH + 0.04 * S;
        makeStrutBetween('bell_stanchion_post', [bellX, 0.02 * S, bellZ], [bellX, bellTableY, bellZ], 0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        const bellBase = makeMesh('bell_stanchion_foot', makeRoundedBox(0.24 * S, 0.04 * S, 0.24 * S, 0.012 * S, 1, smooth), matRubber);
        bellBase.position.set(bellX, 0.02 * S, bellZ);
        const bellPlate = makeMesh('bell_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.28 * S, 0.010 * S, 1, smooth)), matFrame);
        bellPlate.position.set(bellX, bellTableY, bellZ);
        const bellGeo = makeLatheProfile([
            [0, 0], [L.rBell, 0], [L.rBell * 0.98, 0.028 * S], [L.rBell * 0.78, 0.068 * S],
            [L.rBell * 0.34, 0.088 * S], [0.016 * S, 0.105 * S], [0, 0.108 * S]
        ], 14);
        const bellMesh = markNamedPart(makeMesh('ringside_brass_bell', bellGeo, matBrass));
        bellMesh.position.set(bellX, bellTableY + 0.016 * S, bellZ);
        const hammerHandle = makeStrutBetween('bell_hammer_arm', [bellX + 0.11 * S, bellTableY + 0.03 * S, bellZ - 0.09 * S], [bellX + 0.11 * S, bellTableY + 0.08 * S, bellZ + 0.07 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.01 * S });
        const hammerHead = makeMesh('bell_hammer_head', makeRoundedBox(0.038 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, smooth), matBrass);
        hammerHead.position.set(bellX + 0.11 * S, bellTableY + 0.085 * S, bellZ + 0.075 * S);
        animGroup.add(bellBase, bellPlate, bellMesh, hammerHandle, hammerHead);
        bellGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [redStoolPos[0], L.deckH + (hasCornerKit ? L.stoolH : 0), redStoolPos[2]], [0, Math.PI * 0.75, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [blueStoolPos[0], L.deckH + (hasCornerKit ? L.stoolH : 0), blueStoolPos[2]], [0, -Math.PI * 0.25, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [-L.stairOffsetX, 0, L.ringW * 0.5 + L.stairRun + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_ring_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.ringW * 0.5, L.deckH * 0.5, L.ringW * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_stairs_front', type: 'box', parentNode: animGroup,
        center: [-L.stairOffsetX, L.deckH * 0.45, L.ringW * 0.5 + L.stairRun * 0.5],
        halfExtents: [L.stairW * 0.5, L.deckH * 0.45, L.stairRun * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_stairs_rear', type: 'box', parentNode: animGroup,
        center: [L.stairOffsetX, L.deckH * 0.45, -(L.ringW * 0.5 + L.stairRun * 0.5)],
        halfExtents: [L.stairW * 0.5, L.deckH * 0.45, L.stairRun * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}