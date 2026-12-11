// Asset: prison_bunk_frame | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional steel prison bunk bed frame with sliding under-bunk footlocker, welded ladder, and optional mattress kit.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawer) | Faces +Z

export const meta = {
    id: 'prison_bunk_frame',
    name: 'Prison Bunk Frame',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bunk_bed', 'seat_surface', 'openable_drawer', 'climbable_ladder'],
    sceneTags: ['prison', 'bunk', 'bed', 'frame', 'cell', 'industrial', 'steel', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_steel', options: ['cellblock_steel', 'rust_penitentiary', 'detention_navy'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        bunkTiers: { type: 'select', group: 'structure', default: 'double_bunk', options: ['double_bunk', 'single_cot'] },
        hasMattressKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Double Bunk', values: { colorway: 'cellblock_steel', widthSpan: 1.96, bunkTiers: 'double_bunk', hasMattressKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solitary Single Cot', values: { colorway: 'detention_navy', widthSpan: 1.76, bunkTiers: 'single_cot', hasMattressKit: true, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Open Footlocker Bunk', values: { colorway: 'rust_penitentiary', widthSpan: 2.16, bunkTiers: 'double_bunk', hasMattressKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lights-Out Cell Bunk', values: { colorway: 'cellblock_steel', widthSpan: 1.96, bunkTiers: 'double_bunk', hasMattressKit: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Steel Bunk Frame', values: { colorway: 'rust_penitentiary', widthSpan: 2.06, bunkTiers: 'double_bunk', hasMattressKit: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_toilet_sink', 'prison_metal_locker', 'prison_cafeteria_bench', 'prison_bar_door_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_steel', 'rust_penitentiary', 'detention_navy'], 'cellblock_steel');
    const widthSpan = clamp(options.widthSpan, 1.76, 2.16, 1.96);
    const bunkTiers = pick(options.bunkTiers, ['double_bunk', 'single_cot'], 'double_bunk');
    const hasMattressKit = options.hasMattressKit !== undefined ? Boolean(options.hasMattressKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, bunkTiers, hasMattressKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cellblock_steel: {
            steel: '#6B747E', darkIron: '#333942', chrome: '#B8C4D0',
            rubber: '#282C32', mattress: '#C5C0B4', blanket: '#526273',
            pillow: '#D8D3C8', plateBg: '#3E4650', plateInk: '#E8ECF0', glow: '#FF9E2C'
        },
        rust_penitentiary: {
            steel: '#685950', darkIron: '#3B302A', chrome: '#A89E94',
            rubber: '#2B2522', mattress: '#BEB4A2', blanket: '#6D4C3D',
            pillow: '#CFC6B4', plateBg: '#46372F', plateInk: '#F0DFC8', glow: '#FF8A2B'
        },
        detention_navy: {
            steel: '#46586C', darkIron: '#25303C', chrome: '#BAC6D4',
            rubber: '#20262E', mattress: '#C6CCD4', blanket: '#C46A34',
            pillow: '#DCE2E8', plateBg: '#2B3A4B', plateInk: '#E6EFF8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_steel;
    const isDouble = bunkTiers === 'double_bunk';
    const sm = clamp(roleProfile.smoothness, 2.25, 2.60, 2.50);

    const L = strictLayout({
        S,
        bunkW: widthSpan * S,
        bunkD: 0.88 * S,
        postW: 0.056 * S,
        postH: (isDouble ? 1.78 : 0.86) * S,
        footW: 0.115 * S,
        footH: 0.018 * S,
        lowerDeckY: 0.42 * S,
        upperDeckY: 1.38 * S,
        railH: 0.068 * S,
        railT: 0.036 * S,
        panH: 0.044 * S,
        mattH: 0.085 * S,
        drawerW: Math.min(0.86, widthSpan * 0.44) * S,
        drawerH: 0.23 * S,
        drawerD: 0.68 * S,
        drawerStroke: 0.44 * S,
        ladderW: 0.36 * S,
        rPostCap: 0.032 * S,
        rBolt: 0.008 * S,
        rBar: 0.011 * S,
        rRung: 0.013 * S,
        isDouble: isDouble ? 1 : 0,
        hasMattress: hasMattressKit ? 1 : 0
    });

    const halfW = L.bunkW * 0.5;
    const halfD = L.bunkD * 0.5;
    const postX = halfW - L.postW * 0.5 - 0.03 * S;
    const postZ = halfD - L.postW * 0.5 - 0.03 * S;

    const matSteel = makeMat('mat_bunk_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_bunk_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_bunk_chrome', 'secondary_trim', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bunk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bunk_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const decalCellTag = makeCanvasDecal('decal_cell_tag', (ctx, w, h) => {
        ctx.fillStyle = pal.plateBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plateInk;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.plateInk;
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `bold ${Math.round(h * 0.22)}px monospace`;
        ctx.fillText('UNIT 17-A', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.35, transparent: false });

    const decalSerialPlate = makeCanvasDecal('decal_serial_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = `bold ${Math.round(h * 0.30)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CORRECTIONS', w * 0.5, h * 0.34, w * 0.86);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.24)}px monospace`;
        ctx.fillText('ID: BNK-0417', w * 0.5, h * 0.70, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.40, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_steel;
        if (matByName.mat_bunk_steel) matByName.mat_bunk_steel.color.set(p.steel);
        if (matByName.mat_bunk_dark_iron) matByName.mat_bunk_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bunk_chrome) matByName.mat_bunk_chrome.color.set(p.chrome);
        if (matByName.mat_bunk_rubber) matByName.mat_bunk_rubber.color.set(p.rubber);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(p.blanket);
        if (matByName.mat_bunk_pillow) matByName.mat_bunk_pillow.color.set(p.pillow);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_bunk_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_bunk_glow, p.glow, 1.55);
        }
    });

    // --- 1. Corner Posts, Bolted Floor Anchor Plates & Top Caps ---
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - 0.012 * S, L.postW, 0.010 * S, 2, sm));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.005 * S, 1, 2.5));
    const padGeo = makeRoundedBox(L.footW + 0.008 * S, 0.006 * S, L.footW + 0.008 * S, 0.003 * S, 1, 2.5);
    const capGeo = makeLatheProfile([
        [0, 0], [L.rPostCap, 0], [L.rPostCap, 0.014 * S],
        [L.rPostCap * 0.72, 0.026 * S], [0, 0.028 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [L.rBolt * 0.65, 0.014 * S], [0, 0.014 * S]
    ], 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;

            const pad = makeMesh(`bunk_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(px, 0.003 * S, pz);
            const foot = markNamedPart(makeMesh(`bunk_footplate_${tag}`, footGeo, matDarkIron));
            foot.position.set(px, 0.006 * S + L.footH * 0.5, pz);
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matSteel));
            post.position.set(px, 0.012 * S + (L.postH - 0.012 * S) * 0.5, pz);
            const cap = makeMesh(`bunk_post_cap_${tag}`, capGeo, matDarkIron);
            cap.position.set(px, L.postH - 0.002 * S, pz);
            animGroup.add(pad, foot, post, cap);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`bunk_floor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matChrome, false);
                bolt.position.set(px + bx * (L.footW * 0.34), 0.006 * S + L.footH - 0.002 * S, pz + sz * (L.footW * 0.34));
                animGroup.add(bolt);
            }
        }
    }

    // --- 2. Reusable Bunk Deck Assembly (Lower + Optional Upper) ---
    const deckYs = isDouble ? [L.lowerDeckY, L.upperDeckY] : [L.lowerDeckY];
    const spanX = postX * 2;
    const spanZ = postZ * 2;
    const panW = spanX - L.postW * 0.85;
    const panD = spanZ - L.postW * 0.85;

    const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX + L.postW * 0.4, L.railH, L.railT, 0.008 * S, 2, sm));
    const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railT, L.railH, spanZ + L.postW * 0.4, 0.008 * S, 2, sm));
    const panGeo = makeRecessedPanel(panW, L.panH, panD, 0.036 * S, L.panH * 0.62, 0.006 * S, { upAxis: '+y' });
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.014 * S, 0.005 * S, 1, 2.5));
    const ribGeo = makeRoundedBox(panW - 0.06 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    const slatGeo = makeRoundedBox(0.036 * S, 0.014 * S, panD - 0.04 * S, 0.004 * S, 1, 2.5);

    for (let t = 0; t < deckYs.length; t++) {
        const tierTag = t === 0 ? 'lower' : 'upper';
        const deckY = deckYs[t];
        const railCenterY = deckY - L.railH * 0.42;

        const railF = markNamedPart(makeMesh(`bunk_${tierTag}_rail_front`, frontRailGeo, matSteel));
        railF.position.set(0, railCenterY, postZ);
        const railB = makeMesh(`bunk_${tierTag}_rail_back`, frontRailGeo, matSteel);
        railB.position.set(0, railCenterY, -postZ);
        const railL = makeMesh(`bunk_${tierTag}_rail_left`, endRailGeo, matSteel);
        railL.position.set(-postX, railCenterY, 0);
        const railR = makeMesh(`bunk_${tierTag}_rail_right`, endRailGeo, matSteel);
        railR.position.set(postX, railCenterY, 0);

        const pan = markNamedPart(makeMesh(`bunk_${tierTag}_bed_pan`, panGeo, matDarkIron));
        pan.position.set(0, deckY - L.panH * 0.5, 0);
        animGroup.add(railF, railB, railL, railR, pan);

        for (let r = 0; r < 3; r++) {
            const rz = (-0.28 + r * 0.28) * panD;
            const rib = makeMesh(`bunk_${tierTag}_under_rib_${r}`, ribGeo, matSteel);
            rib.position.set(0, deckY - L.panH - 0.007 * S, rz);
            animGroup.add(rib);
        }
        for (let s = 0; s < 3; s++) {
            const sxPos = (-0.30 + s * 0.30) * panW;
            const slat = makeMesh(`bunk_${tierTag}_cross_slat_${s}`, slatGeo, matDarkIron);
            slat.position.set(sxPos, deckY - L.panH + 0.004 * S, 0);
            animGroup.add(slat);
        }

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const gtag = `${tierTag}_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
                const gusset = makeMesh(`bunk_gusset_${gtag}`, gussetGeo, matDarkIron);
                gusset.position.set(sx * (postX - 0.048 * S), railCenterY - 0.036 * S, sz * (postZ + 0.020 * S));
                animGroup.add(gusset);
            }
        }

        // Rear wall-side protective back rail
        const backGuardY = deckY + 0.22 * S;
        makeStrutBetween(
            `bunk_${tierTag}_back_guard`,
            [-postX, backGuardY, -postZ], [postX, backGuardY, -postZ],
            L.rBar * 1.15, matSteel, { parent: animGroup, embed: 0.018 * S }
        );

        // Optional Mattress, Folded Blanket & Pillow
        if (hasMattressKit) {
            const mattW = panW - 0.08 * S;
            const mattD = panD - 0.08 * S;
            const mattGeo = makeRoundedBox(mattW, L.mattH, mattD, 0.036 * S, 3, 2.25);
            const matt = markNamedPart(makeMesh(`bunk_${tierTag}_mattress`, mattGeo, matMattress));
            matt.position.set(0, deckY - L.panH * 0.28 + L.mattH * 0.5, 0);
            animGroup.add(matt);
            mattGeo.dispose();

            const pillowGeo = makeRoundedBox(0.36 * S, 0.095 * S, mattD * 0.68, 0.042 * S, 3, 2.15);
            const pillow = makeMesh(`bunk_${tierTag}_pillow`, pillowGeo, matPillow);
            pillow.position.set(-mattW * 0.36, deckY - L.panH * 0.28 + L.mattH + 0.038 * S, (rand() - 0.5) * 0.03 * S);
            pillow.rotation.set(0, (rand() - 0.5) * 0.06, -0.14);
            animGroup.add(pillow);
            pillowGeo.dispose();

            const blanketGeo = makeRoundedBox(0.46 * S, 0.065 * S, mattD * 0.88, 0.024 * S, 2, 2.25);
            const blanket = makeMesh(`bunk_${tierTag}_blanket`, blanketGeo, matBlanket);
            blanket.position.set(mattW * 0.31, deckY - L.panH * 0.28 + L.mattH + 0.024 * S, 0);
            blanket.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(blanket);
            blanketGeo.dispose();
        }
    }

    // --- 3. Headboard & Footboard Vertical Prison Bars + Top Cross-Rails ---
    const endTopY = isDouble ? L.upperDeckY + 0.34 * S : L.lowerDeckY + 0.38 * S;
    const endMidY = L.lowerDeckY + 0.34 * S;
    const endCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railT * 0.95, 0.046 * S, spanZ, 0.008 * S, 2, sm));

    for (const sx of [-1, 1]) {
        const sideTag = sx < 0 ? 'head' : 'foot';
        const ex = sx * postX;
        const topCross = markNamedPart(makeMesh(`bunk_${sideTag}_top_rail`, endCrossGeo, matSteel));
        topCross.position.set(ex, endTopY, 0);
        animGroup.add(topCross);

        if (isDouble) {
            const midCross = makeMesh(`bunk_${sideTag}_mid_rail`, endCrossGeo, matSteel);
            midCross.position.set(ex, endMidY, 0);
            animGroup.add(midCross);
        }

        const barCount = 4;
        for (let b = 0; b < barCount; b++) {
            const bz = (-0.36 + (b / (barCount - 1)) * 0.72) * spanZ;
            makeStrutBetween(
                `bunk_${sideTag}_bar_low_${b}`,
                [ex, L.lowerDeckY - 0.02 * S, bz], [ex, isDouble ? endMidY : endTopY, bz],
                L.rBar, matDarkIron, { parent: animGroup, embed: 0.015 * S }
            );
            if (isDouble) {
                makeStrutBetween(
                    `bunk_${sideTag}_bar_up_${b}`,
                    [ex, L.upperDeckY - 0.02 * S, bz], [ex, endTopY, bz],
                    L.rBar, matDarkIron, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
    }

    // --- 4. Upper Bunk Safety Guard Rail, Integrated Climbing Ladder & Night LED Bar ---
    if (isDouble) {
        const guardTopY = L.upperDeckY + 0.31 * S;
        const guardStartX = -postX;
        const guardEndX = postX - L.ladderW - 0.14 * S;

        makeStrutBetween(
            'bunk_upper_guard_top',
            [guardStartX, guardTopY, postZ], [guardEndX, guardTopY, postZ],
            L.rRung * 1.15, matSteel, { parent: animGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            'bunk_upper_guard_mid',
            [guardStartX, L.upperDeckY + 0.16 * S, postZ], [guardEndX, L.upperDeckY + 0.16 * S, postZ],
            L.rBar, matDarkIron, { parent: animGroup, embed: 0.015 * S }
        );
        const stanchionXs = [guardStartX + 0.28 * S, (guardStartX + guardEndX) * 0.5, guardEndX];
        for (let i = 0; i < stanchionXs.length; i++) {
            makeStrutBetween(
                `bunk_guard_stanchion_${i}`,
                [stanchionXs[i], L.upperDeckY - 0.02 * S, postZ], [stanchionXs[i], guardTopY, postZ],
                L.rBar * 1.05, matSteel, { parent: animGroup, embed: 0.016 * S }
            );
        }

        // Integrated Front-Right Steel Climbing Ladder
        const ladRightX = postX - 0.10 * S;
        const ladLeftX = ladRightX - L.ladderW;
        const ladZ = postZ + 0.042 * S;
        const ladBotY = 0.012 * S;
        const ladTopY = L.upperDeckY + 0.14 * S;

        for (const [idx, lx] of [ladLeftX, ladRightX].entries()) {
            const sideT = idx === 0 ? 'l' : 'r';
            makeStrutBetween(
                `bunk_ladder_rail_${sideT}`,
                [lx, ladBotY, ladZ], [lx, ladTopY, ladZ],
                L.rRung * 1.15, matSteel, { parent: animGroup, embed: 0.012 * S }
            );
            makeStrutBetween(
                `bunk_ladder_mount_low_${sideT}`,
                [lx, L.lowerDeckY - 0.02 * S, postZ], [lx, L.lowerDeckY - 0.02 * S, ladZ],
                L.rBar, matDarkIron, { parent: animGroup, embed: 0.014 * S }
            );
            makeStrutBetween(
                `bunk_ladder_mount_up_${sideT}`,
                [lx, L.upperDeckY - 0.02 * S, postZ], [lx, L.upperDeckY - 0.02 * S, ladZ],
                L.rBar, matDarkIron, { parent: animGroup, embed: 0.014 * S }
            );
            const ladFoot = makeMesh(`bunk_ladder_foot_${sideT}`, padGeo, matRubber);
            ladFoot.scale.set(0.45, 1.0, 0.45);
            ladFoot.position.set(lx, 0.003 * S, ladZ);
            animGroup.add(ladFoot);
        }

        const rungCount = 4;
        const gripGeo = makeRoundedBox(L.ladderW * 0.62, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        for (let r = 0; r < rungCount; r++) {
            const ry = 0.28 * S + r * 0.30 * S;
            makeStrutBetween(
                `bunk_ladder_rung_${r}`,
                [ladLeftX, ry, ladZ], [ladRightX, ry, ladZ],
                L.rRung, matChrome, { parent: animGroup, embed: 0.014 * S }
            );
            const grip = makeMesh(`bunk_ladder_grip_${r}`, gripGeo, matRubber);
            grip.position.set((ladLeftX + ladRightX) * 0.5, ry, ladZ);
            animGroup.add(grip);
        }
        gripGeo.dispose();

        // Localized Under-Upper-Bunk Reading / Inspection LED Light Bar
        const lightHousing = markNamedPart(makeMesh('bunk_led_housing', makeRoundedBox(0.32 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.5), matDarkIron));
        lightHousing.position.set(-postX * 0.45, L.upperDeckY - L.panH - 0.014 * S, -postZ + 0.14 * S);
        const lightLens = makeMesh('bunk_led_lens', makeRoundedBox(0.26 * S, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.5), matGlow, false);
        lightLens.position.set(-postX * 0.45, L.upperDeckY - L.panH - 0.030 * S, -postZ + 0.14 * S);
        animGroup.add(lightHousing, lightLens);
    } else {
        // Single Cot Headboard Clip-On Night Light
        const lightHousing = markNamedPart(makeMesh('bunk_led_housing', makeRoundedBox(0.056 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.5), matDarkIron));
        lightHousing.position.set(-postX + 0.035 * S, endTopY - 0.06 * S, 0);
        const lightLens = makeMesh('bunk_led_lens', makeRoundedBox(0.014 * S, 0.018 * S, 0.19 * S, 0.004 * S, 1, 2.5), matGlow, false);
        lightLens.position.set(-postX + 0.062 * S, endTopY - 0.06 * S, 0);
        animGroup.add(lightHousing, lightLens);
    }

    // --- 5. Rear (-Z) Structural X-Bracing, Wall Anchor Brackets & Serial Plate ---
    const braceTopY = isDouble ? L.upperDeckY - 0.04 * S : L.lowerDeckY - 0.02 * S;
    const braceBotY = isDouble ? L.lowerDeckY - 0.02 * S : 0.12 * S;
    makeStrutBetween(
        'bunk_rear_xbrace_a',
        [-postX, braceBotY, -postZ - 0.008 * S], [postX, braceTopY, -postZ - 0.008 * S],
        L.rBar * 0.92, matDarkIron, { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'bunk_rear_xbrace_b',
        [postX, braceBotY, -postZ + 0.008 * S], [-postX, braceTopY, -postZ + 0.008 * S],
        L.rBar * 0.92, matDarkIron, { parent: animGroup, embed: 0.016 * S }
    );

    const wallBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.08 * S, 0.055 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const wb = makeMesh(`bunk_wall_bracket_${sx < 0 ? 'l' : 'r'}`, wallBracketGeo, matDarkIron);
        wb.position.set(sx * postX, isDouble ? L.upperDeckY - 0.12 * S : L.lowerDeckY - 0.04 * S, -postZ - 0.036 * S);
        animGroup.add(wb);
    }
    wallBracketGeo.dispose();

    const rearPlate = makeMesh('bunk_rear_serial_plate', makeRoundedBox(0.22 * S, 0.11 * S, 0.012 * S, 0.003 * S, 1, 2.5), matDarkIron);
    rearPlate.position.set(0, L.lowerDeckY - 0.03 * S, -postZ - 0.022 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('decal_bunk_serial', rearPlate, decalSerialPlate, [0.19 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.0045 });

    // --- 6. Hero Asymmetric Side Hook Bracket & Front Cell Number Plaque ---
    const hookPlate = makeMesh('bunk_side_hook_plate', makeRoundedBox(0.016 * S, 0.09 * S, 0.16 * S, 0.004 * S, 1, 2.5), matDarkIron);
    hookPlate.position.set(-postX - 0.032 * S, L.lowerDeckY + 0.18 * S, 0);
    animGroup.add(hookPlate);
    for (const hz of [-0.042 * S, 0.042 * S]) {
        makeStrutBetween(
            `bunk_side_hook_${hz < 0 ? 'a' : 'b'}`,
            [-postX - 0.034 * S, L.lowerDeckY + 0.17 * S, hz],
            [-postX - 0.072 * S, L.lowerDeckY + 0.21 * S, hz],
            0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
        );
    }

    const frontTagPlaque = makeMesh('bunk_front_cell_plaque', makeRoundedBox(0.18 * S, 0.09 * S, 0.014 * S, 0.003 * S, 1, 2.5), matDarkIron);
    mountOnBounds(frontTagPlaque, animGroup.getObjectByName('bunk_lower_rail_front'), '+z', 0.002 * S, [-postX * 0.72, 0, 0], animGroup);
    mountSurfaceDecal('decal_bunk_cell_tag', frontTagPlaque, decalCellTag, [0.16 * S, 0.08 * S], { face: '+z', surfaceOffset: 0.0045 });

    // --- 7. Under-Bunk Sliding Steel Footlocker Drawer (prismatic_slide) ---
    const drawerX = -postX * 0.24;
    const drawerY = 0.026 * S + L.drawerH * 0.5;
    const guideGeo = makeRoundedBox(0.030 * S, 0.024 * S, L.bunkD - 0.14 * S, 0.004 * S, 1, 2.5);
    for (const gs of [-1, 1]) {
        const guide = makeMesh(`bunk_drawer_guide_${gs < 0 ? 'l' : 'r'}`, guideGeo, matDarkIron);
        guide.position.set(drawerX + gs * (L.drawerW * 0.5 + 0.018 * S), 0.012 * S, 0);
        animGroup.add(guide);
    }
    guideGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_locker_pivot', animGroup, [drawerX, drawerY, postZ - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bunk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'bunk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, sm)),
        matDarkIron
    ));
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerHandle = makeMesh('bunk_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.5)), matChrome);
    drawerHandle.position.set(0, 0.028 * S, 0.030 * S);
    const hasp = makeMesh('bunk_drawer_hasp', makeRoundedBox(0.034 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.5), matChrome);
    hasp.position.set(L.drawerW * 0.34, 0.020 * S, 0.024 * S);

    // Storytelling items seated inside the hollow footlocker drawer
    const cupGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.088 * S], [0.034 * S, 0.088 * S], [0.031 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const tinCup = makeMesh('bunk_drawer_tin_cup', cupGeo, matChrome);
    tinCup.position.set(-L.drawerW * 0.22, -L.drawerH * 0.30, -L.drawerD * 0.34);
    const notebook = makeMesh('bunk_drawer_notebook', makeRoundedBox(0.16 * S, 0.026 * S, 0.22 * S, 0.006 * S, 1, 2.5), matBlanket);
    notebook.position.set(L.drawerW * 0.14, -L.drawerH * 0.28, -L.drawerD * 0.42);
    notebook.rotation.y = 0.18;

    drawerOff.add(drawerBox, drawerFront, drawerHandle, hasp, tinCup, notebook);
    cupGeo.dispose();

    // Dispose shared reusable geometries
    postGeo.dispose(); footGeo.dispose(); padGeo.dispose(); capGeo.dispose(); boltGeo.dispose();
    frontRailGeo.dispose(); endRailGeo.dispose(); panGeo.dispose(); gussetGeo.dispose();
    ribGeo.dispose(); slatGeo.dispose(); endCrossGeo.dispose();

    // --- 8. Standard Sockets & Analytical Colliders ---
    const seatY = hasMattressKit ? (L.lowerDeckY - L.panH * 0.28 + L.mattH) : L.lowerDeckY;
    addSocket('seat_point', animGroup, [0, seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, seatY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.25, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (isDouble) {
        const topDeckSurfaceY = hasMattressKit ? (L.upperDeckY - L.panH * 0.28 + L.mattH) : L.upperDeckY;
        addSocket('top_stack', animGroup, [0, topDeckSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_bunk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bunk_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}