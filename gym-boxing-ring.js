// Asset: gym_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Stylized championship gym boxing ring with padded canvas deck, 4-tier ropes, turnbuckles, ringside props, and optional overhead truss.
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'gym_boxing_ring',
    name: 'Gym Boxing Ring',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_arena', 'surface_placement', 'gym_equipment', 'elevated_platform'],
    sceneTags: ['boxing_ring', 'gym', 'fitness', 'arena', 'sports', 'combat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_classic', options: ['championship_classic', 'vintage_leather', 'cyber_underground'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 4.40, min: 3.60, max: 5.20, step: 0.40 },
        hasCornerProps: { type: 'boolean', group: 'structure', default: true },
        hasOverheadRig: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Classic Ring', values: { colorway: 'championship_classic', accentColor: '', ringSpan: 4.40, hasCornerProps: true, hasOverheadRig: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sparring Ring', values: { colorway: 'vintage_leather', accentColor: '', ringSpan: 3.60, hasCornerProps: false, hasOverheadRig: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Arena Title Ring', values: { colorway: 'championship_classic', accentColor: '', ringSpan: 5.20, hasCornerProps: true, hasOverheadRig: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Underground Fight Night', values: { colorway: 'cyber_underground', accentColor: '#00E5FF', ringSpan: 4.40, hasCornerProps: true, hasOverheadRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Truss Ring', values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', ringSpan: 4.00, hasCornerProps: false, hasOverheadRig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_heavy_punching_bag', 'gym_weight_bench', 'gym_dumbbell_rack', 'gym_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_classic', 'vintage_leather', 'cyber_underground'], 'championship_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 3.60, 5.20, 4.40);
    const hasCornerProps = options.hasCornerProps !== undefined ? Boolean(options.hasCornerProps) : true;
    const hasOverheadRig = options.hasOverheadRig !== undefined ? Boolean(options.hasOverheadRig) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, hasCornerProps, hasOverheadRig, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        championship_classic: {
            canvas: '#EAE3D5', skirt: '#1F4278', red: '#C93B4B', blue: '#2F6FD6',
            neutral: '#F4EFE4', steel: '#B6C2CE', dark: '#2E343D', brass: '#D4A24C',
            wood: '#8C5B34', glow: '#FF9E2C', crestBg: '#1C355E', crestRing: '#D4A24C'
        },
        vintage_leather: {
            canvas: '#DCCFB8', skirt: '#5E2A26', red: '#A83232', blue: '#365878',
            neutral: '#E8DCC6', steel: '#9BA3AB', dark: '#362B24', brass: '#C8923E',
            wood: '#6E4726', glow: '#FFB84D', crestBg: '#4A2320', crestRing: '#D4A24C'
        },
        cyber_underground: {
            canvas: '#323946', skirt: '#1A1F29', red: '#E03E5A', blue: '#209CEE',
            neutral: '#C8D2DE', steel: '#8B98A8', dark: '#181C24', brass: '#D9A74A',
            wood: '#4B443E', glow: '#00E5FF', crestBg: '#141922', crestRing: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckW: ringSpan * S,
        deckH: 0.78 * S,
        matThick: 0.11 * S,
        apronH: 0.56 * S,
        skirtClearY: 0.11 * S,
        postInset: 0.38 * S,
        postHalf: (ringSpan * 0.5 - 0.38) * S,
        postH: 1.44 * S,
        rPost: 0.068 * S,
        rRope: 0.021 * S,
        rLeg: 0.044 * S,
        padW: 0.21 * S,
        padH: 1.12 * S,
        padD: 0.11 * S,
        trussLiftH: 1.38 * S,
        hasCornerProps,
        hasOverheadRig
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matCanvas = makeMat('mat_ring_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkirt = makeMat('mat_ring_skirt', 'cloth_accent', {
        color: pal.skirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRed = makeMat('mat_ring_red', 'cloth_accent', {
        color: pal.red, roughness: 0.52, metalness: 0.04, microKind: 'leather'
    });
    const matBlue = makeMat('mat_ring_blue', 'cloth_accent', {
        color: pal.blue, roughness: 0.52, metalness: 0.04, microKind: 'leather'
    });
    const matNeutral = makeMat('mat_ring_neutral', 'secondary_trim', {
        color: pal.neutral, roughness: 0.56, metalness: 0.03, microKind: 'leather'
    });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDark = makeMat('mat_ring_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCenterDecal = makeCanvasDecal('mat_ring_center_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fillStyle = pal.crestBg;
        ctx.fill();
        ctx.lineWidth = w * 0.032;
        ctx.strokeStyle = pal.crestRing;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
        ctx.lineWidth = w * 0.012;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();

        ctx.fillStyle = pal.crestRing;
        ctx.font = `900 ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMPION', cx, cy - h * 0.08, w * 0.64);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('BOXING CLUB', cx, cy + h * 0.08, w * 0.62);

        ctx.fillStyle = pal.red;
        ctx.fillRect(cx - w * 0.18, cy + h * 0.19, w * 0.17, h * 0.028);
        ctx.fillStyle = pal.blue;
        ctx.fillRect(cx + w * 0.01, cy + h * 0.19, w * 0.17, h * 0.028);
    }, { size: 512, clipCircle: true, roughness: 0.84, metalness: 0.02 });

    const matApronDecal = makeCanvasDecal('mat_ring_apron_banner', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.crestRing;
        ctx.fillRect(w * 0.04, h * 0.10, w * 0.92, h * 0.08);
        ctx.fillRect(w * 0.04, h * 0.82, w * 0.92, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TITLE ARENA  •  GYM RING', w * 0.5, h * 0.51, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.80, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_skirt) matByName.mat_ring_skirt.color.set(p.skirt);
        if (matByName.mat_ring_red) matByName.mat_ring_red.color.set(p.red);
        if (matByName.mat_ring_blue) matByName.mat_ring_blue.color.set(p.blue);
        if (matByName.mat_ring_neutral) matByName.mat_ring_neutral.color.set(p.neutral);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_dark) matByName.mat_ring_dark.color.set(p.dark);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.22);
            setNightEmissive(matByName.mat_ring_glow, g, 1.65);
        }
    });

    // ---- 1. Elevated Structural Base, Steel Piers & Draped Skirt ----
    const deckCanvas = markNamedPart(makeMesh(
        'ring_canvas_deck',
        makeRoundedBox(L.deckW, L.matThick, L.deckW, 0.036 * S, 2, 2.25),
        matCanvas
    ));
    deckCanvas.position.set(0, L.deckH - L.matThick * 0.5, 0);
    animGroup.add(deckCanvas);

    mountSurfaceDecal('ring_center_crest_decal', deckCanvas, matCenterDecal, [L.postHalf * 1.05, L.postHalf * 1.05], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const subDeck = makeMesh(
        'ring_subdeck_frame',
        makeRoundedBox(L.deckW - 0.06 * S, 0.09 * S, L.deckW - 0.06 * S, 0.018 * S, 2, smooth),
        matDark
    );
    subDeck.position.set(0, L.deckH - L.matThick - 0.035 * S, 0);
    animGroup.add(subDeck);

    const skirtBox = markNamedPart(makeMesh(
        'ring_apron_skirt',
        makeRoundedBox(L.deckW - 0.02 * S, L.apronH, L.deckW - 0.02 * S, 0.024 * S, 2, 2.3),
        matSkirt
    ));
    skirtBox.position.set(0, L.skirtClearY + L.apronH * 0.5, 0);
    animGroup.add(skirtBox);

    mountSurfaceDecal('ring_apron_front_decal', skirtBox, matApronDecal, [L.deckW * 0.56, L.apronH * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    mountSurfaceDecal('ring_apron_back_decal', skirtBox, matApronDecal, [L.deckW * 0.56, L.apronH * 0.52], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const trimBandH = 0.034 * S;
    const ledStripH = 0.020 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'b' : 'f';
        const trimZ = makeMesh(`ring_apron_trim_${tag}`, makeRoundedBox(L.deckW + 0.012 * S, trimBandH, 0.026 * S, 0.008 * S, 1, smooth), matDark);
        trimZ.position.set(0, L.skirtClearY + trimBandH * 0.5 + 0.01 * S, sgn * (L.deckW * 0.5 - 0.004 * S));
        const trimX = makeMesh(`ring_apron_trim_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.026 * S, trimBandH, L.deckW - 0.024 * S, 0.008 * S, 1, smooth), matDark);
        trimX.position.set(sgn * (L.deckW * 0.5 - 0.004 * S), L.skirtClearY + trimBandH * 0.5 + 0.01 * S, 0);
        const ledZ = makeMesh(`ring_under_led_${tag}`, makeRoundedBox(L.deckW * 0.72, ledStripH, 0.016 * S, 0.006 * S, 1, 2.5), matGlow, false);
        ledZ.position.set(0, L.skirtClearY - 0.004 * S, sgn * (L.deckW * 0.5 - 0.035 * S));
        animGroup.add(trimZ, trimX, ledZ);
    }

    const legSegs = lodSeg(10, 6);
    const pierGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.45, 0], [L.rLeg * 1.45, 0.035 * S],
        [L.rLeg, 0.055 * S], [L.rLeg, L.deckH - L.matThick + 0.02 * S], [0, L.deckH - L.matThick + 0.02 * S]
    ], legSegs);
    const pierInset = L.deckW * 0.5 - 0.16 * S;
    const pierCoords = [
        [-pierInset, -pierInset, 'rb'], [pierInset, -pierInset, 'lb'],
        [-pierInset, pierInset, 'rf'], [pierInset, pierInset, 'lf'],
        [0, -pierInset, 'mb'], [0, pierInset, 'mf'],
        [-pierInset, 0, 'mr'], [pierInset, 0, 'ml']
    ];
    for (const [px, pz, tag] of pierCoords) {
        const pier = makeMesh(`ring_support_pier_${tag}`, pierGeo, matSteel);
        pier.position.set(px, 0, pz);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const braceY = 0.065 * S;
    makeStrutBetween('ring_under_brace_f', [-pierInset, braceY, pierInset], [pierInset, braceY, pierInset], 0.022 * S, matDark, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_under_brace_b', [-pierInset, braceY, -pierInset], [pierInset, braceY, -pierInset], 0.022 * S, matDark, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_under_brace_l', [pierInset, braceY, -pierInset], [pierInset, braceY, pierInset], 0.022 * S, matDark, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_under_brace_r', [-pierInset, braceY, -pierInset], [-pierInset, braceY, pierInset], 0.022 * S, matDark, { parent: animGroup, embed: 0.02 * S });

    // ---- 2. Four Corner Posts, Cushioned Bolsters, Turnbuckles & 4-Tier Ropes ----
    const postGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rPost * 1.42, -0.06 * S], [L.rPost * 1.42, 0.05 * S],
        [L.rPost, 0.08 * S], [L.rPost * 0.94, L.postH - 0.06 * S],
        [L.rPost * 1.12, L.postH - 0.04 * S], [L.rPost * 1.12, L.postH], [0, L.postH]
    ], lodSeg(12, 8));
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPost * 0.92, 0.01 * S], [L.rPost * 0.85, 0.065 * S],
        [L.rPost * 0.52, 0.11 * S], [0, 0.125 * S]
    ], lodSeg(10, 6));

    const corners = [
        { tag: 'red_rf', sx: -1, sz: 1, mat: matRed, yaw: Math.PI * 0.25 },
        { tag: 'blue_lb', sx: 1, sz: -1, mat: matBlue, yaw: -Math.PI * 0.75 },
        { tag: 'neutral_lf', sx: 1, sz: 1, mat: matNeutral, yaw: -Math.PI * 0.25 },
        { tag: 'neutral_rb', sx: -1, sz: -1, mat: matNeutral, yaw: Math.PI * 0.75 }
    ];

    const ropeYs = [0.34, 0.64, 0.94, 1.24].map((h) => L.deckH + h * S);
    const ropeMats = [matBlue, matNeutral, matNeutral, matRed];

    for (const c of corners) {
        const cx = c.sx * L.postHalf;
        const cz = c.sz * L.postHalf;

        const post = markNamedPart(makeMesh(`ring_corner_post_${c.tag}`, postGeo, matSteel));
        post.position.set(cx, L.deckH, cz);
        animGroup.add(post);

        if (!L.hasOverheadRig) {
            const finial = makeMesh(`ring_corner_finial_${c.tag}`, finialGeo, matBrass);
            finial.position.set(cx, L.deckH + L.postH - 0.008 * S, cz);
            animGroup.add(finial);
        }

        const inX = cx - c.sx * 0.18 * S;
        const inZ = cz - c.sz * 0.18 * S;
        const pad = markNamedPart(makeMesh(
            `ring_corner_pad_${c.tag}`,
            makeRoundedBox(L.padW, L.padH, L.padD, 0.042 * S, 2, 2.2),
            c.mat
        ));
        pad.position.set(inX, L.deckH + 0.79 * S, inZ);
        pad.rotation.y = c.yaw;
        animGroup.add(pad);

        for (let t = 0; t < ropeYs.length; t++) {
            const ry = ropeYs[t];
            makeStrutBetween(
                `ring_turnbuckle_${c.tag}_${t}`,
                [cx, ry, cz],
                [inX, ry, inZ],
                0.015 * S,
                matBrass,
                { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
            );
        }
    }
    postGeo.dispose();
    finialGeo.dispose();

    const ropeSpanHalf = L.postHalf - 0.18 * S;
    const ropeSides = [
        { tag: 'front', axis: 'x', fixed: ropeSpanHalf },
        { tag: 'back', axis: 'x', fixed: -ropeSpanHalf },
        { tag: 'left', axis: 'z', fixed: ropeSpanHalf },
        { tag: 'right', axis: 'z', fixed: -ropeSpanHalf }
    ];

    for (let t = 0; t < ropeYs.length; t++) {
        const ry = ropeYs[t];
        const rMat = ropeMats[t];
        for (const side of ropeSides) {
            const sag = 0.012 * S;
            const pts = side.axis === 'x'
                ? [[-ropeSpanHalf, ry, side.fixed], [0, ry - sag, side.fixed], [ropeSpanHalf, ry, side.fixed]]
                : [[side.fixed, ry, -ropeSpanHalf], [side.fixed, ry - sag, 0], [side.fixed, ry, ropeSpanHalf]];
            const ropeGeo = makeTaperedTube(pts, L.rRope, { tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6), capEnds: true });
            const rope = makeMesh(`ring_rope_${side.tag}_${t}`, ropeGeo, rMat);
            animGroup.add(rope);
        }
    }

    const spacerH = (ropeYs[ropeYs.length - 1] - ropeYs[0]) + 0.08 * S;
    const spacerY = (ropeYs[0] + ropeYs[ropeYs.length - 1]) * 0.5;
    for (const side of ropeSides) {
        for (const [idx, frac] of [-0.34, 0.34].entries()) {
            const posAlong = ropeSpanHalf * frac;
            const isX = side.axis === 'x';
            const spGeo = makeRoundedBox(
                isX ? 0.044 * S : 0.056 * S,
                spacerH,
                isX ? 0.056 * S : 0.044 * S,
                0.010 * S, 1, 2.4
            );
            const sp = makeMesh(`ring_rope_spacer_${side.tag}_${idx}`, spGeo, matNeutral);
            sp.position.set(isX ? posAlong : side.fixed, spacerY, isX ? side.fixed : posAlong);
            animGroup.add(sp);
        }
    }

    // ---- 3. Storytelling Ringside Props (Steps, Corner Stools, Bell Table & Bucket) ----
    if (L.hasCornerProps) {
        const stairConfigs = [
            { tag: 'front_red', x: -L.postHalf + 0.16 * S, z: L.deckW * 0.5, yaw: 0, accentMat: matRed },
            { tag: 'back_blue', x: L.postHalf - 0.16 * S, z: -L.deckW * 0.5, yaw: Math.PI, accentMat: matBlue }
        ];
        for (const st of stairConfigs) {
            const stGrp = new THREE.Group();
            stGrp.name = `ring_stairs_${st.tag}`;
            stGrp.position.set(st.x, 0, st.z);
            stGrp.rotation.y = st.yaw;
            animGroup.add(stGrp);

            const stW = 0.72 * S;
            const stepCount = 3;
            const stepD = 0.24 * S;
            const stepRise = (L.deckH - 0.06 * S) / stepCount;
            for (let i = 0; i < stepCount; i++) {
                const sy = (i + 1) * stepRise;
                const sz = (stepCount - i) * stepD - 0.06 * S;
                const tread = makeMesh(
                    `ring_step_tread_${st.tag}_${i}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(stW, 0.044 * S, stepD - 0.012 * S, 0.010 * S, 1, smooth)),
                    matDark
                );
                tread.position.set(0, sy, sz);
                stGrp.add(tread);
            }
            for (const sgn of [-1, 1]) {
                const sx = sgn * (stW * 0.5 - 0.03 * S);
                makeStrutBetween(`ring_stair_stringer_${st.tag}_${sgn > 0 ? 'l' : 'r'}`, [sx, 0.02 * S, stepCount * stepD + 0.03 * S], [sx, L.deckH - 0.05 * S, -0.02 * S], 0.022 * S, matSteel, { parent: stGrp, embed: 0.015 * S });
                makeStrutBetween(`ring_stair_leg_f_${st.tag}_${sgn > 0 ? 'l' : 'r'}`, [sx, 0, stepCount * stepD + 0.02 * S], [sx, stepRise, stepCount * stepD + 0.02 * S], 0.020 * S, matSteel, { parent: stGrp });
                makeStrutBetween(`ring_stair_leg_b_${st.tag}_${sgn > 0 ? 'l' : 'r'}`, [sx, 0, 0.04 * S], [sx, L.deckH - 0.06 * S, 0.04 * S], 0.020 * S, matSteel, { parent: stGrp });
                const railPts = [
                    [sx, stepRise + 0.02 * S, stepCount * stepD],
                    [sx, stepRise + 0.56 * S, stepCount * stepD - 0.04 * S],
                    [sx, L.deckH + 0.44 * S, 0.02 * S],
                    [sx, L.deckH - 0.04 * S, 0.02 * S]
                ];
                const railMesh = makeMesh(`ring_stair_rail_${st.tag}_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(railPts, 0.016 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true }), matSteel);
                stGrp.add(railMesh);
            }
        }

        const stoolSeatGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.175 * S, 0.025 * S],
            [0.175 * S, 0.068 * S], [0.145 * S, 0.082 * S], [0, 0.084 * S]
        ], lodSeg(12, 8));
        const stoolConfigs = [
            { tag: 'red', x: -L.postHalf + 0.44 * S, z: L.postHalf - 0.44 * S, mat: matRed },
            { tag: 'blue', x: L.postHalf - 0.44 * S, z: -L.postHalf + 0.44 * S, mat: matBlue }
        ];
        for (const sc of stoolConfigs) {
            const stoolH = 0.42 * S;
            const grp = markNamedPart(new THREE.Group());
            grp.name = `ring_corner_stool_${sc.tag}`;
            grp.position.set(sc.x, L.deckH - 0.004 * S, sc.z);
            grp.rotation.y = (rand() - 0.5) * 0.25;
            animGroup.add(grp);

            const seat = makeMesh(`ring_stool_seat_${sc.tag}`, stoolSeatGeo, sc.mat);
            seat.position.set(0, stoolH - 0.075 * S, 0);
            grp.add(seat);

            for (let k = 0; k < 3; k++) {
                const ang = (k / 3) * Math.PI * 2 + 0.35;
                makeStrutBetween(
                    `ring_stool_leg_${sc.tag}_${k}`,
                    [Math.cos(ang) * 0.14 * S, 0, Math.sin(ang) * 0.14 * S],
                    [Math.cos(ang) * 0.09 * S, stoolH - 0.055 * S, Math.sin(ang) * 0.09 * S],
                    0.016 * S, matWood, { parent: grp, embed: 0.01 * S }
                );
            }
        }
        stoolSeatGeo.dispose();

        const tblX = L.deckW * 0.22;
        const tblZ = L.deckW * 0.5 + 0.36 * S;
        const tblW = 0.78 * S;
        const tblH = 0.68 * S;
        const tblD = 0.46 * S;
        const bellTableTop = markNamedPart(makeMesh('ring_timekeeper_table', makeRoundedBox(tblW, 0.048 * S, tblD, 0.014 * S, 2, smooth), matWood));
        bellTableTop.position.set(tblX, tblH - 0.024 * S, tblZ);
        animGroup.add(bellTableTop);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `ring_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [tblX + sx * (tblW * 0.5 - 0.07 * S), 0, tblZ + sz * (tblD * 0.5 - 0.07 * S)],
                    [tblX + sx * (tblW * 0.5 - 0.07 * S), tblH - 0.03 * S, tblZ + sz * (tblD * 0.5 - 0.07 * S)],
                    0.020 * S, matDark, { parent: animGroup }
                );
            }
        }

        const bellBase = makeMesh('ring_bell_plinth', makeRoundedBox(0.28 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, smooth), matDark);
        bellBase.position.set(tblX - 0.12 * S, tblH + 0.014 * S, tblZ);
        const bellDomeGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.108 * S, 0.024 * S],
            [0.095 * S, 0.072 * S], [0.056 * S, 0.105 * S], [0, 0.115 * S]
        ], lodSeg(12, 8));
        const bellDome = markNamedPart(makeMesh('ring_championship_bell', bellDomeGeo, matBrass));
        bellDome.position.set(tblX - 0.12 * S, tblH + 0.026 * S, tblZ);
        const bellHammer = makeMesh('ring_bell_hammer', makeRoundedBox(0.18 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.4), matWood);
        bellHammer.position.set(tblX + 0.16 * S, tblH + 0.012 * S, tblZ + 0.04 * S);
        bellHammer.rotation.y = 0.28;
        animGroup.add(bellBase, bellDome, bellHammer);
        bellDomeGeo.dispose();

        const bucketGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.138 * S, 0.24 * S],
            [0.146 * S, 0.255 * S], [0.126 * S, 0.255 * S], [0.095 * S, 0.025 * S], [0, 0.025 * S]
        ], lodSeg(10, 6));
        const bucket = makeMesh('ring_corner_bucket', bucketGeo, matSteel);
        bucket.position.set(L.postHalf - 0.14 * S, L.deckH - 0.004 * S, -L.postHalf + 0.56 * S);
        animGroup.add(bucket);
        bucketGeo.dispose();
    }

    // ---- 4. Optional Overhead Arena Lighting Truss & Spotlights ----
    if (L.hasOverheadRig) {
        const trussTopY = L.deckH + L.postH + L.trussLiftH;
        const trussBotY = trussTopY - 0.24 * S;
        const rCol = L.rPost * 0.68;

        for (const c of corners) {
            const cx = c.sx * L.postHalf;
            const cz = c.sz * L.postHalf;
            makeStrutBetween(
                `ring_truss_col_${c.tag}`,
                [cx, L.deckH + L.postH - 0.04 * S, cz],
                [cx, trussTopY + 0.04 * S, cz],
                rCol, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
            const cap = makeMesh(`ring_truss_cap_${c.tag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.014 * S, 1, smooth), matDark);
            cap.position.set(cx, trussTopY + 0.05 * S, cz);
            animGroup.add(cap);
        }

        const trussEdges = [
            { tag: 'f', pA: [-L.postHalf, L.postHalf], pB: [L.postHalf, L.postHalf] },
            { tag: 'b', pA: [-L.postHalf, -L.postHalf], pB: [L.postHalf, -L.postHalf] },
            { tag: 'l', pA: [L.postHalf, -L.postHalf], pB: [L.postHalf, L.postHalf] },
            { tag: 'r', pA: [-L.postHalf, -L.postHalf], pB: [-L.postHalf, L.postHalf] }
        ];
        for (const e of trussEdges) {
            makeStrutBetween(`ring_truss_top_${e.tag}`, [e.pA[0], trussTopY, e.pA[1]], [e.pB[0], trussTopY, e.pB[1]], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`ring_truss_bot_${e.tag}`, [e.pA[0], trussBotY, e.pA[1]], [e.pB[0], trussBotY, e.pB[1]], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            const webCount = 4;
            for (let i = 0; i < webCount; i++) {
                const t0 = i / webCount;
                const t1 = (i + 1) / webCount;
                const ax = e.pA[0] + (e.pB[0] - e.pA[0]) * t0;
                const az = e.pA[1] + (e.pB[1] - e.pA[1]) * t0;
                const bx = e.pA[0] + (e.pB[0] - e.pA[0]) * t1;
                const bz = e.pA[1] + (e.pB[1] - e.pA[1]) * t1;
                const yStart = i % 2 === 0 ? trussBotY : trussTopY;
                const yEnd = i % 2 === 0 ? trussTopY : trussBotY;
                makeStrutBetween(`ring_truss_web_${e.tag}_${i}`, [ax, yStart, az], [bx, yEnd, bz], 0.014 * S, matDark, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
            }
        }

        const lampHoodGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.16 * S, -0.18 * S], [0.145 * S, -0.18 * S], [0.05 * S, -0.02 * S], [0, -0.02 * S]
        ], lodSeg(10, 6));
        const lampLensGeo = new THREE.SphereGeometry(0.082 * S, 8, 6);
        const lampCoords = [
            { tag: 'f', x: 0, z: L.postHalf - 0.10 * S, rx: -0.45, rz: 0 },
            { tag: 'b', x: 0, z: -L.postHalf + 0.10 * S, rx: 0.45, rz: 0 },
            { tag: 'l', x: L.postHalf - 0.10 * S, z: 0, rx: 0, rz: 0.45 },
            { tag: 'r', x: -L.postHalf + 0.10 * S, z: 0, rx: 0, rz: -0.45 }
        ];
        for (const lm of lampCoords) {
            const lampGrp = markNamedPart(new THREE.Group());
            lampGrp.name = `ring_spot_lamp_${lm.tag}`;
            lampGrp.position.set(lm.x, trussBotY - 0.02 * S, lm.z);
            lampGrp.rotation.set(lm.rx, 0, lm.rz);
            const hood = makeMesh(`ring_lamp_hood_${lm.tag}`, lampHoodGeo, matDark);
            const lens = makeMesh(`ring_lamp_lens_${lm.tag}`, lampLensGeo, matGlow, false);
            lens.position.set(0, -0.12 * S, 0);
            lampGrp.add(hood, lens);
            animGroup.add(lampGrp);
        }
        lampHoodGeo.dispose();
        lampLensGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('corner_red_slot', animGroup, [-L.postHalf + 0.42 * S, L.deckH, L.postHalf - 0.42 * S], [0, Math.PI * 0.25, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('corner_blue_slot', animGroup, [L.postHalf - 0.42 * S, L.deckH, -L.postHalf + 0.42 * S], [0, -Math.PI * 0.75, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.deckW * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_ring_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.deckW * 0.5, L.deckH * 0.5, L.deckW * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_ring_ropes', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + L.postH * 0.5, 0],
        halfExtents: [L.postHalf + L.rPost, L.postH * 0.5, L.postHalf + L.rPost],
        layer: 'prop'
    });
    if (L.hasCornerProps) {
        addCollider({
            name: 'col_ring_timekeeper_table', type: 'box', parentNode: animGroup,
            center: [L.deckW * 0.22, 0.36 * S, L.deckW * 0.5 + 0.36 * S],
            halfExtents: [0.40 * S, 0.36 * S, 0.24 * S],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}