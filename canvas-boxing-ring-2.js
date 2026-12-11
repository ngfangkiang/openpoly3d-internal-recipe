// Asset: canvas_boxing_ring | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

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
    affordances: ['arena_platform', 'gym_equipment', 'surface_placement'],
    sceneTags: ['boxing_ring', 'canvas', 'gym', 'fitness', 'arena', 'combat_sport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_championship', options: ['classic_championship', 'vintage_gym', 'pro_arena_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        ropeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasCornerRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Canvas Ring', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 4.8, ropeCount: 4, hasCornerRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sparring Ring', values: { colorway: 'vintage_gym', accentColor: '', ringSpan: 4.0, ropeCount: 3, hasCornerRig: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Title Arena', values: { colorway: 'classic_championship', accentColor: '', ringSpan: 5.6, ropeCount: 4, hasCornerRig: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Fight Night Spotlight', values: { colorway: 'pro_arena_dark', accentColor: '#00E5FF', ringSpan: 5.2, ropeCount: 4, hasCornerRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage 3-Rope Gym', values: { colorway: 'vintage_gym', accentColor: '#FF9E2C', ringSpan: 4.4, ropeCount: 3, hasCornerRig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_leather_punching_bag', 'gym_speed_bag_platform', 'championship_boxing_gloves_rack', 'ringside_digital_round_timer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_championship', 'vintage_gym', 'pro_arena_dark'], 'classic_championship');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 4.0, 5.6, 4.8);
    const ropeCount = clampInt(options.ropeCount, 3, 4, 4);
    const hasCornerRig = options.hasCornerRig !== undefined ? Boolean(options.hasCornerRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringSpan, ropeCount, hasCornerRig, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_championship: {
            canvas: '#DCE3EC', apron: '#1E355E', frame: '#3A414A', brass: '#D4A24C',
            red: '#C93B4B', blue: '#2F6FD6', white: '#F4F1EA', wood: '#8B5E34',
            rubber: '#282C33', glow: '#FF9E2C'
        },
        vintage_gym: {
            canvas: '#E4D8C1', apron: '#6B2429', frame: '#454A52', brass: '#C89B3C',
            red: '#A83238', blue: '#2D5278', white: '#EDE5D4', wood: '#6E4726',
            rubber: '#2B2927', glow: '#FFBE42'
        },
        pro_arena_dark: {
            canvas: '#3D4858', apron: '#1A1F28', frame: '#2E343E', brass: '#B8C4D0',
            red: '#D93848', blue: '#2A7DE1', white: '#E8EEF5', wood: '#543C29',
            rubber: '#1E2126', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_championship;
    const glowHex = resolveHex(accentColor, pal.glow);

    const span = ringSpan * S;
    const halfSpan = span * 0.5;
    const postOffset = halfSpan - 0.36 * S;
    const L = strictLayout({
        S,
        span,
        halfSpan,
        deckTopY: 0.82 * S,
        subDeckH: 0.14 * S,
        matThick: 0.055 * S,
        matW: span - 0.12 * S,
        apronH: 0.62 * S,
        apronInset: 0.08 * S,
        postOffset,
        postH: 1.56 * S,
        rPost: 0.064 * S,
        rRope: 0.022 * S,
        ropeCount,
        hasCornerRig,
        stairW: 0.72 * S,
        stairDepth: 0.78 * S,
        stairFrontX: -postOffset + 0.36 * S,
        stairRearX: postOffset - 0.36 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matCanvas = makeMat('mat_ring_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matApron = makeMat('mat_ring_apron', 'cloth_accent', { color: pal.apron, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_ring_steel', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matRed = makeMat('mat_ring_red', 'secondary_trim', { color: pal.red, roughness: 0.54, metalness: 0.04, microKind: 'leather' });
    const matBlue = makeMat('mat_ring_blue', 'secondary_trim', { color: pal.blue, roughness: 0.54, metalness: 0.04, microKind: 'leather' });
    const matWhite = makeMat('mat_ring_white', 'secondary_trim', { color: pal.white, roughness: 0.58, metalness: 0.03, microKind: 'leather' });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_ring_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_championship;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_canvas) matByName.mat_ring_canvas.color.set(p.canvas);
        if (matByName.mat_ring_apron) matByName.mat_ring_apron.color.set(p.apron);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.frame);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_ring_red) matByName.mat_ring_red.color.set(p.red);
        if (matByName.mat_ring_blue) matByName.mat_ring_blue.color.set(p.blue);
        if (matByName.mat_ring_white) matByName.mat_ring_white.color.set(p.white);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_ring_beacon) {
            matByName.mat_ring_beacon.color.set(g);
            setDayEmissive(matByName.mat_ring_beacon, g, 0.22);
            setNightEmissive(matByName.mat_ring_beacon, g, 1.55);
        }
    });

    // 1. Sub-frame Steel Chassis, Piers & Ground Foot Pads
    const deckBaseY = L.deckTopY - L.matThick - L.subDeckH;
    const subDeck = markNamedPart(makeMesh('ring_subdeck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.span, L.subDeckH, L.span, 0.024 * S, 2, smooth)), matSteel));
    subDeck.position.set(0, deckBaseY + L.subDeckH * 0.5, 0);
    animGroup.add(subDeck);

    const pierH = deckBaseY + 0.02 * S;
    const pierGeo = makeRoundedBox(0.16 * S, pierH, 0.16 * S, 0.02 * S, 1, smooth);
    const footGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, smooth);
    const pierCoords = [
        [-L.postOffset, -L.postOffset, 'rb'], [L.postOffset, -L.postOffset, 'lb'],
        [-L.postOffset, L.postOffset, 'rf'], [L.postOffset, L.postOffset, 'lf'],
        [0, L.postOffset, 'mf'], [0, -L.postOffset, 'mb'],
        [L.postOffset, 0, 'ml'], [-L.postOffset, 0, 'mr']
    ];
    for (const [px, pz, tag] of pierCoords) {
        const pier = makeMesh(`ring_support_pier_${tag}`, pierGeo, matSteel);
        pier.position.set(px, pierH * 0.5, pz);
        const foot = makeMesh(`ring_rubber_foot_${tag}`, footGeo, matRubber);
        foot.position.set(px, 0.0225 * S, pz);
        animGroup.add(pier, foot);
    }
    pierGeo.dispose();
    footGeo.dispose();

    // Under-chassis steel cross braces
    makeStrutBetween('ring_under_brace_a', [-L.postOffset, 0.24 * S, -L.postOffset], [L.postOffset, 0.24 * S, L.postOffset], 0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ring_under_brace_b', [L.postOffset, 0.24 * S, -L.postOffset], [-L.postOffset, 0.24 * S, L.postOffset], 0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // 2. Draped Canvas Skirt Apron (All 4 Sides + Front/Back Championship Decals)
    const apronW = L.span - L.apronInset * 2 - 0.04 * S;
    const apronY = deckBaseY - L.apronH * 0.5 + 0.015 * S;
    const apronDist = L.halfSpan - L.apronInset;
    const apronPanelGeo = makeRecessedPanel(apronW, L.apronH, 0.06 * S, 0.065 * S, 0.024 * S, 0.01 * S);

    const apronF = markNamedPart(makeMesh('ring_apron_front', apronPanelGeo, matApron));
    apronF.position.set(0, apronY, apronDist);
    const apronB = markNamedPart(makeMesh('ring_apron_back', apronPanelGeo, matApron));
    apronB.position.set(0, apronY, -apronDist);
    apronB.rotation.y = Math.PI;
    const apronL = markNamedPart(makeMesh('ring_apron_left', apronPanelGeo, matApron));
    apronL.position.set(apronDist, apronY, 0);
    apronL.rotation.y = Math.PI * 0.5;
    const apronR = markNamedPart(makeMesh('ring_apron_right', apronPanelGeo, matApron));
    apronR.position.set(-apronDist, apronY, 0);
    apronR.rotation.y = -Math.PI * 0.5;
    animGroup.add(apronF, apronB, apronL, apronR);
    apronPanelGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_ring_apron_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.apron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.red;
        ctx2d.fillRect(28, h * 0.28, 72, h * 0.44);
        ctx2d.fillStyle = pal.blue;
        ctx2d.fillRect(w - 100, h * 0.28, 72, h * 0.44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPIONSHIP', w * 0.5, h * 0.5, w - 240);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04 });

    mountSurfaceDecal('ring_banner_front', apronF, matBannerDecal, [apronW * 0.62, L.apronH * 0.56], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('ring_banner_back', apronB, matBannerDecal, [apronW * 0.62, L.apronH * 0.56], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Corner apron trim bands
    const pleatGeo = makeRoundedBox(0.11 * S, L.apronH + 0.02 * S, 0.11 * S, 0.018 * S, 1, smooth);
    for (const [sx, sz, tag] of [[-1, 1, 'rf'], [1, 1, 'lf'], [-1, -1, 'rb'], [1, -1, 'lb']]) {
        const pleat = makeMesh(`ring_apron_corner_${tag}`, pleatGeo, matRubber);
        pleat.position.set(sx * (apronDist - 0.02 * S), apronY, sz * (apronDist - 0.02 * S));
        animGroup.add(pleat);
    }
    pleatGeo.dispose();

    // 3. Taut Canvas Mat & Center Ring Emblem Decal
    const canvasMat = markNamedPart(makeMesh('ring_canvas_mat', makeRoundedBox(L.matW, L.matThick, L.matW, 0.022 * S, 2, 2.4), matCanvas));
    canvasMat.position.set(0, L.deckTopY - L.matThick * 0.5, 0);
    animGroup.add(canvasMat);

    const matCenterLogo = makeCanvasDecal('mat_ring_center_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.apron;
        ctx2d.fill();
        ctx2d.lineWidth = 18;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.lineWidth = 8;
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RING 01', cx, cy, r * 1.25);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.84, metalness: 0.02 });

    const emblemSize = L.matW * 0.34;
    mountSurfaceDecal('ring_canvas_emblem', canvasMat, matCenterLogo, [emblemSize, emblemSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Corner Posts, Bolted Gussets, Finials & Padded Corner Cushions
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.45, 0], [L.rPost * 1.38, 0.08 * S],
        [L.rPost * 1.04, 0.12 * S], [L.rPost, L.postH - 0.14 * S],
        [L.rPost * 1.18, L.postH - 0.10 * S], [L.rPost * 1.18, L.postH - 0.04 * S],
        [L.rPost * 0.72, L.postH], [0, L.postH]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.26, 0], [L.rPost * 1.26, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const gussetGeo = makeRoundedBox(0.28 * S, 0.045 * S, 0.28 * S, 0.012 * S, 1, smooth);
    const padH = 1.08 * S;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, padH, 0.14 * S, 0.045 * S, 2, 2.25));
    const strapGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.16 * S, 0.008 * S, 1, 2.5);

    const corners = [
        { tag: 'red_rf', sx: -1, sz: 1, mat: matRed },
        { tag: 'blue_lb', sx: 1, sz: -1, mat: matBlue },
        { tag: 'white_lf', sx: 1, sz: 1, mat: matWhite },
        { tag: 'white_rb', sx: -1, sz: -1, mat: matWhite }
    ];

    for (const c of corners) {
        const px = c.sx * L.postOffset;
        const pz = c.sz * L.postOffset;
        const post = markNamedPart(makeMesh(`ring_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, L.deckTopY - 0.03 * S, pz);
        const gusset = makeMesh(`ring_gusset_${c.tag}`, gussetGeo, matBrass);
        gusset.position.set(px, L.deckTopY + 0.012 * S, pz);
        animGroup.add(post, gusset);

        const beaconCollar = makeMesh(`ring_post_beacon_${c.tag}`, collarGeo, matGlow, false);
        beaconCollar.position.set(px, L.deckTopY + L.postH - 0.125 * S, pz);
        animGroup.add(beaconCollar);

        // Angled corner cushion pad facing ring center
        const padDist = L.postOffset - 0.22 * S;
        const pad = markNamedPart(makeMesh(`ring_corner_pad_${c.tag}`, padGeo, c.mat));
        pad.position.set(c.sx * padDist, L.deckTopY + 0.22 * S + padH * 0.5, c.sz * padDist);
        pad.rotation.y = Math.atan2(-c.sx, -c.sz);
        animGroup.add(pad);

        for (const [si, sy] of [[1, 0.34], [2, 0.72]]) {
            const strap = makeMesh(`ring_pad_strap_${c.tag}_${si}`, strapGeo, matRubber);
            strap.position.set(c.sx * padDist, L.deckTopY + 0.22 * S + padH * sy, c.sz * padDist);
            strap.rotation.y = pad.rotation.y;
            animGroup.add(strap);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();
    gussetGeo.dispose();
    padGeo.dispose();
    strapGeo.dispose();

    // 5. Tensioned Ring Ropes (3 or 4 Tiers), Turnbuckles & Vertical Spacers
    const ropeBottomY = L.deckTopY + 0.36 * S;
    const ropeTopY = L.deckTopY + 1.24 * S;
    const ropeMats = L.ropeCount === 4 ? [matBlue, matWhite, matWhite, matRed] : [matBlue, matWhite, matRed];
    const tbBarrelGeo = makeLatheProfile([
        [0, -0.06 * S], [0.026 * S, -0.055 * S], [0.032 * S, 0], [0.026 * S, 0.055 * S], [0, 0.06 * S]
    ], 8);

    const sides = [
        { tag: 'f', pA: [-L.postOffset, L.postOffset], pB: [L.postOffset, L.postOffset] },
        { tag: 'b', pA: [L.postOffset, -L.postOffset], pB: [-L.postOffset, -L.postOffset] },
        { tag: 'l', pA: [L.postOffset, L.postOffset], pB: [L.postOffset, -L.postOffset] },
        { tag: 'r', pA: [-L.postOffset, -L.postOffset], pB: [-L.postOffset, L.postOffset] }
    ];

    for (let ri = 0; ri < L.ropeCount; ri++) {
        const t = L.ropeCount > 1 ? ri / (L.ropeCount - 1) : 0.5;
        const ry = ropeBottomY + (ropeTopY - ropeBottomY) * t;
        const rMat = ropeMats[ri] || matWhite;

        for (const side of sides) {
            const dx = side.pB[0] - side.pA[0];
            const dz = side.pB[1] - side.pA[1];
            const len = Math.hypot(dx, dz);
            const ux = dx / len, uz = dz / len;
            const inset = 0.24 * S;
            const x0 = side.pA[0] + ux * inset, z0 = side.pA[1] + uz * inset;
            const x1 = side.pB[0] - ux * inset, z1 = side.pB[1] - uz * inset;
            const xm = (x0 + x1) * 0.5, zm = (z0 + z1) * 0.5;

            const ropeGeo = makeTaperedTube(
                [[x0, ry, z0], [xm, ry - 0.012 * S, zm], [x1, ry, z1]],
                L.rRope, 10, 8, { capEnds: true }
            );
            const rope = makeMesh(`ring_rope_${side.tag}_${ri + 1}`, ropeGeo, rMat);
            animGroup.add(rope);
            ropeGeo.dispose();

            // Turnbuckle tension rods & brass barrels at both ends
            for (const [endTag, postX, postZ, ropeX, ropeZ] of [
                ['a', side.pA[0], side.pA[1], x0, z0],
                ['b', side.pB[0], side.pB[1], x1, z1]
            ]) {
                makeStrutBetween(
                    `ring_tb_rod_${side.tag}_${ri + 1}_${endTag}`,
                    [postX, ry, postZ], [ropeX, ry, ropeZ],
                    0.011 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
                );
                const barrel = makeMesh(`ring_tb_barrel_${side.tag}_${ri + 1}_${endTag}`, tbBarrelGeo, matBrass);
                barrel.position.set((postX + ropeX) * 0.5, ry, (postZ + ropeZ) * 0.5);
                if (Math.abs(ux) > 0.5) barrel.rotation.z = Math.PI * 0.5;
                else barrel.rotation.x = Math.PI * 0.5;
                animGroup.add(barrel);
            }
        }
    }
    tbBarrelGeo.dispose();

    // Vertical rope spacer straps (2 per side)
    const spacerH = (ropeTopY - ropeBottomY) + 0.09 * S;
    const spacerY = (ropeTopY + ropeBottomY) * 0.5;
    const spacerGeo = makeRoundedBox(0.055 * S, spacerH, 0.058 * S, 0.01 * S, 1, 2.5);
    for (const side of sides) {
        const dx = side.pB[0] - side.pA[0];
        const dz = side.pB[1] - side.pA[1];
        const isX = Math.abs(dx) > Math.abs(dz);
        for (const [si, frac] of [[1, 0.30], [2, 0.70]]) {
            const sp = makeMesh(`ring_rope_spacer_${side.tag}_${si}`, spacerGeo, matRubber);
            sp.position.set(side.pA[0] + dx * frac, spacerY, side.pA[1] + dz * frac);
            if (!isX) sp.rotation.y = Math.PI * 0.5;
            animGroup.add(sp);
        }
    }
    spacerGeo.dispose();

    // 6. Entry Stairs (Front-Left Red Corner + Rear-Right Blue Corner for 4-View Balance)
    const buildStairs = (prefix, cx, dirZ) => {
        const stepCount = 3;
        const stepH = L.deckTopY / (stepCount + 0.35);
        const stepRun = L.stairDepth / stepCount;
        const zStart = dirZ * (L.halfSpan - 0.02 * S);
        const treadGeo = makeRoundedBox(L.stairW - 0.06 * S, 0.042 * S, stepRun - 0.02 * S, 0.008 * S, 1, smooth);
        const gripGeo = makeRoundedBox(L.stairW - 0.14 * S, 0.012 * S, stepRun * 0.58, 0.004 * S, 1, 2.5);

        for (let i = 0; i < stepCount; i++) {
            const sy = stepH * (stepCount - i) - 0.04 * S;
            const sz = zStart + dirZ * (stepRun * (i + 0.5) + 0.02 * S);
            const step = markNamedPart(makeMesh(`${prefix}_step_${i + 1}`, treadGeo, matSteel));
            step.position.set(cx, sy, sz);
            const grip = makeMesh(`${prefix}_grip_${i + 1}`, gripGeo, matRubber);
            grip.position.set(cx, sy + 0.025 * S, sz);
            animGroup.add(step, grip);
        }
        treadGeo.dispose();
        gripGeo.dispose();

        for (const sx of [-1, 1]) {
            const rx = cx + sx * (L.stairW * 0.5 - 0.02 * S);
            const zTop = zStart;
            const zBot = zStart + dirZ * L.stairDepth;
            makeStrutBetween(`${prefix}_stringer_${sx > 0 ? 'l' : 'r'}`, [rx, L.deckTopY - 0.06 * S, zTop], [rx, 0.04 * S, zBot], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`${prefix}_rail_post_bot_${sx > 0 ? 'l' : 'r'}`, [rx, 0.02 * S, zBot], [rx, 0.62 * S, zBot], 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`${prefix}_rail_post_top_${sx > 0 ? 'l' : 'r'}`, [rx, L.deckTopY - 0.06 * S, zTop], [rx, L.deckTopY + 0.48 * S, zTop], 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`${prefix}_handrail_${sx > 0 ? 'l' : 'r'}`, [rx, L.deckTopY + 0.46 * S, zTop], [rx, 0.60 * S, zBot], 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
    };

    buildStairs('ring_stairs_front', L.stairFrontX, 1);
    buildStairs('ring_stairs_rear', L.stairRearX, -1);

    // 7. Optional Corner Rig (Corner Stools, Spit Bucket, Ringside Brass Bell Stand)
    if (L.hasCornerRig) {
        const stoolSeatGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.175 * S, 0.025 * S], [0.165 * S, 0.055 * S], [0, 0.055 * S]
        ], 12);
        const buildStool = (tag, sx, sz, seatMat) => {
            const yaw = (rand() - 0.5) * 0.18;
            const stoolH = 0.44 * S;
            const seat = markNamedPart(makeMesh(`ring_stool_seat_${tag}`, stoolSeatGeo, seatMat));
            seat.position.set(sx, L.deckTopY + stoolH, sz);
            animGroup.add(seat);
            for (let li = 0; li < 3; li++) {
                const ang = yaw + (li * Math.PI * 2) / 3;
                const topX = sx + Math.cos(ang) * 0.09 * S;
                const topZ = sz + Math.sin(ang) * 0.09 * S;
                const botX = sx + Math.cos(ang) * 0.16 * S;
                const botZ = sz + Math.sin(ang) * 0.16 * S;
                makeStrutBetween(`ring_stool_leg_${tag}_${li + 1}`, [topX, L.deckTopY + stoolH + 0.01 * S, topZ], [botX, L.deckTopY - 0.006 * S, botZ], 0.015 * S, matSteel, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
            }
        };
        const stoolInset = L.postOffset - 0.62 * S;
        buildStool('red', -stoolInset, stoolInset, matRed);
        buildStool('blue', stoolInset, -stoolInset, matBlue);
        stoolSeatGeo.dispose();

        // Corner steel water bucket near Red corner
        const bucketGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.145 * S, 0.24 * S], [0.155 * S, 0.26 * S],
            [0.135 * S, 0.26 * S], [0.10 * S, 0.02 * S], [0, 0.02 * S]
        ], 12);
        const bucket = markNamedPart(makeMesh('ring_corner_bucket', bucketGeo, matSteel));
        bucket.position.set(-stoolInset + 0.34 * S, L.deckTopY - 0.005 * S, stoolInset + 0.12 * S);
        animGroup.add(bucket);
        bucketGeo.dispose();

        // Ringside Brass Bell Stand (Asymmetric Hero Focal on Front-Right Floor)
        const bx = L.postOffset - 0.32 * S;
        const bz = L.halfSpan + 0.44 * S;
        const tableH = 0.72 * S;
        const tableTop = markNamedPart(makeMesh('ring_bell_table_top', makeRoundedBox(0.56 * S, 0.05 * S, 0.42 * S, 0.012 * S, 2, smooth), matWood));
        tableTop.position.set(bx, tableH, bz);
        animGroup.add(tableTop);

        for (const [lx, lz, tag] of [[-0.22, -0.15, 'rb'], [0.22, -0.15, 'lb'], [-0.22, 0.15, 'rf'], [0.22, 0.15, 'lf']]) {
            makeStrutBetween(`ring_bell_leg_${tag}`, [bx + lx * S, tableH - 0.01 * S, bz + lz * S], [bx + lx * S, 0, bz + lz * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
        }

        const bellPlinth = makeMesh('ring_bell_plinth', makeRoundedBox(0.28 * S, 0.04 * S, 0.28 * S, 0.008 * S, 1, smooth), matRubber);
        bellPlinth.position.set(bx - 0.06 * S, tableH + 0.042 * S, bz);
        const bellGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.112 * S, 0.025 * S], [0.092 * S, 0.075 * S],
            [0.045 * S, 0.105 * S], [0.018 * S, 0.12 * S], [0, 0.12 * S]
        ], 14);
        const bellDome = markNamedPart(makeMesh('ring_championship_bell', bellGeo, matBrass));
        bellDome.position.set(bx - 0.06 * S, tableH + 0.058 * S, bz);
        const malletHandle = makeMesh('ring_bell_mallet_handle', makeRoundedBox(0.026 * S, 0.026 * S, 0.22 * S, 0.008 * S, 1, 2.5), matWood);
        malletHandle.position.set(bx + 0.15 * S, tableH + 0.036 * S, bz + 0.02 * S);
        malletHandle.rotation.y = 0.24;
        const malletHead = makeMesh('ring_bell_mallet_head', makeRoundedBox(0.068 * S, 0.048 * S, 0.052 * S, 0.012 * S, 1, 2.5), matRubber);
        malletHead.position.set(bx + 0.17 * S, tableH + 0.046 * S, bz - 0.075 * S);
        malletHead.rotation.y = 0.24;
        animGroup.add(bellPlinth, bellDome, malletHandle, malletHead);
        bellGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY + L.postH + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_ring_platform', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.halfSpan, L.deckTopY * 0.5, L.halfSpan], layer: 'prop'
    });
    addCollider({
        name: 'col_ring_stairs_front', type: 'box', parentNode: animGroup,
        center: [L.stairFrontX, L.deckTopY * 0.5, L.halfSpan + L.stairDepth * 0.5],
        halfExtents: [L.stairW * 0.5, L.deckTopY * 0.5, L.stairDepth * 0.5], layer: 'prop'
    });
    addCollider({
        name: 'col_ring_stairs_rear', type: 'box', parentNode: animGroup,
        center: [L.stairRearX, L.deckTopY * 0.5, -(L.halfSpan + L.stairDepth * 0.5)],
        halfExtents: [L.stairW * 0.5, L.deckTopY * 0.5, L.stairDepth * 0.5], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}