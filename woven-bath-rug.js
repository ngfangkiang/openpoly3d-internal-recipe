// Asset: woven_bath_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized woven cotton-chenille bath rug with braided selvedge borders, tufted side ribs,
//            optional knotted fringe tassels, stitched leather/brass maker tag, and corner bamboo spa vignette.

export const meta = {
    id: 'woven_bath_rug',
    name: 'Woven Bath Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_textile', 'bathroom_decor', 'surface_placement'],
    sceneTags: ['rug', 'bath_mat', 'bathroom', 'woven', 'textile', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_sage', options: ['coastal_sage', 'terracotta_linen', 'nordic_oat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.05 },
        hasFringeTassels: { type: 'boolean', group: 'structure', default: true },
        hasSpaAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Sage Spa Rug', values: { colorway: 'coastal_sage', accentColor: '', widthSpan: 0.95, hasFringeTassels: true, hasSpaAccents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mat', values: { colorway: 'nordic_oat', accentColor: '', widthSpan: 0.70, hasFringeTassels: false, hasSpaAccents: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Terracotta Runner', values: { colorway: 'terracotta_linen', accentColor: '', widthSpan: 1.25, hasFringeTassels: true, hasSpaAccents: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Bath Candlelight', values: { colorway: 'coastal_sage', accentColor: '#FF9E2C', widthSpan: 1.00, hasFringeTassels: true, hasSpaAccents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fringed Woven Kilim', values: { colorway: 'terracotta_linen', accentColor: '#3B8C5A', widthSpan: 1.10, hasFringeTassels: true, hasSpaAccents: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_bath_caddy', 'ceramic_soap_dispenser', 'wicker_laundry_basket', 'bamboo_towel_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_sage', 'terracotta_linen', 'nordic_oat'], 'coastal_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.70, 1.25, 0.95);
    const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
    const hasSpaAccents = options.hasSpaAccents !== undefined ? Boolean(options.hasSpaAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFringeTassels, hasSpaAccents, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_sage: {
            yarnMain: '#D8DFD4', yarnBorder: '#7E9683', yarnStripe: '#4E6B58',
            backing: '#5C574F', leather: '#6B462B', brass: '#D4A24C',
            wood: '#B98C5A', towel: '#F4EFE6', ceramic: '#E8E3DA', stone: '#5A616A', glow: '#FF9E2C'
        },
        terracotta_linen: {
            yarnMain: '#E8DBC8', yarnBorder: '#B96B4E', yarnStripe: '#7C4331',
            backing: '#574E47', leather: '#5A3620', brass: '#D4A24C',
            wood: '#9C6B3F', towel: '#FAF2E6', ceramic: '#DFC9B6', stone: '#685F5A', glow: '#FFB347'
        },
        nordic_oat: {
            yarnMain: '#EAE3D5', yarnBorder: '#A99C8A', yarnStripe: '#5E6873',
            backing: '#52524E', leather: '#6E4C32', brass: '#C6B38E',
            wood: '#CFAF82', towel: '#F7F5F0', ceramic: '#DCE2E6', stone: '#6D747E', glow: '#FFE28A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_sage;
    const stripeHex = resolveHex(accentColor, pal.yarnStripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rugW: widthSpan * S,
        rugD: clamp(widthSpan * 0.64, 0.48, 0.76, 0.60) * S,
        backingH: 0.006 * S,
        coreH: 0.024 * S,
        rugTopY: 0.029 * S,
        borderW: 0.036 * S,
        borderD: 0.032 * S,
        ribR: 0.0085 * S,
        tasselLen: 0.072 * S,
        rKnot: 0.011 * S,
        rTassel: 0.0075 * S,
        rRivet: 0.0055 * S,
        rTowel: 0.044 * S,
        towelLen: 0.175 * S,
        rCandle: 0.032 * S,
        candleH: 0.064 * S,
        rFlame: 0.011 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matYarnMain = makeMat('mat_rug_yarn_main', 'cloth_accent', {
        color: pal.yarnMain, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.85
    });
    const matYarnBorder = makeMat('mat_rug_yarn_border', 'secondary_trim', {
        color: pal.yarnBorder, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.95
    });
    const matYarnStripe = makeMat('mat_rug_yarn_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.9
    });
    const matBacking = makeMat('mat_rug_backing', 'primary_surface', {
        color: pal.backing, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber', normalScale: 0.7
    });
    const matLeather = makeMat('mat_rug_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather', normalScale: 0.6
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_spa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matTowel = makeMat('mat_spa_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.8
    });
    const matCeramic = makeMat('mat_spa_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.05, surfaceFinish: 'glossy'
    });
    const matStone = makeMat('mat_spa_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.52, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matPatternDecal = makeCanvasDecal('mat_rug_pattern_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.yarnBorder;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(34, 34, w - 68, h - 68);

        const cols = 4;
        const rows = 3;
        const cellW = (w - 96) / cols;
        const cellH = (h - 96) / rows;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = 48 + (c + 0.5) * cellW;
                const cy = 48 + (r + 0.5) * cellH;
                const rx = cellW * 0.36;
                const ry = cellH * 0.36;
                ctx.beginPath();
                ctx.moveTo(cx, cy - ry);
                ctx.lineTo(cx + rx, cy);
                ctx.lineTo(cx, cy + ry);
                ctx.lineTo(cx - rx, cy);
                ctx.closePath();
                ctx.strokeStyle = (r + c) % 2 === 0 ? stripeHex : pal.yarnBorder;
                ctx.lineWidth = 7;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(cx, cy, Math.min(rx, ry) * 0.24, 0, Math.PI * 2);
                ctx.fillStyle = pal.yarnBorder;
                ctx.fill();
            }
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 2;
        for (let y = 44; y < h - 44; y += 16) {
            ctx.beginPath();
            ctx.moveTo(42, y);
            ctx.lineTo(w - 42, y);
            ctx.stroke();
        }
    }, { width: 512, height: 384, roughness: 0.90, metalness: 0.0, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_sage;
        const st = rHex(applied.accentColor, p.yarnStripe);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_yarn_main) matByName.mat_rug_yarn_main.color.set(p.yarnMain);
        if (matByName.mat_rug_yarn_border) matByName.mat_rug_yarn_border.color.set(p.yarnBorder);
        if (matByName.mat_rug_yarn_stripe) matByName.mat_rug_yarn_stripe.color.set(st);
        if (matByName.mat_rug_backing) matByName.mat_rug_backing.color.set(p.backing);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_spa_wood) matByName.mat_spa_wood.color.set(p.wood);
        if (matByName.mat_spa_towel) matByName.mat_spa_towel.color.set(p.towel);
        if (matByName.mat_spa_ceramic) matByName.mat_spa_ceramic.color.set(p.ceramic);
        if (matByName.mat_spa_stone) matByName.mat_spa_stone.color.set(p.stone);
        if (matByName.mat_spa_glow) {
            matByName.mat_spa_glow.color.set(g);
            setDayEmissive(matByName.mat_spa_glow, g, 0.30);
            setNightEmissive(matByName.mat_spa_glow, g, 1.85);
        }
    });

    // Primary Massing: Anti-slip rubberized backing + plush rounded woven cotton core
    const backingMesh = markNamedPart(makeMesh(
        'rug_nonslip_backing',
        makeRoundedBox(L.rugW - 0.022 * S, L.backingH, L.rugD - 0.022 * S, 0.0028 * S, 1, 2.5),
        matBacking
    ));
    backingMesh.position.set(0, L.backingH * 0.5, 0);
    animGroup.add(backingMesh);

    const corePad = markNamedPart(makeMesh(
        'rug_core_pad',
        makeRoundedBox(L.rugW, L.coreH, L.rugD, 0.011 * S, 2, L.smooth),
        matYarnMain
    ));
    corePad.position.set(0, 0.005 * S + L.coreH * 0.5, 0);
    animGroup.add(corePad);

    // Unobstructed center woven geometric motif decal
    const decalW = L.rugW * 0.42;
    const decalD = L.rugD * 0.58;
    const decalOffsetX = hasSpaAccents ? 0.055 * S : 0;
    mountSurfaceDecal('rug_woven_pattern_decal', corePad, matPatternDecal, [decalW, decalD], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [decalOffsetX, 0], conformToSurface: 'auto'
    });

    // Secondary Structure: Stepped braided selvedge borders (front/back slightly lower than left/right to prevent corner Z-fighting)
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const borderFB = markNamedPart(makeMesh(
            `rug_border_${tag}`,
            makeRoundedBox(L.rugW - 0.036 * S, L.coreH + 0.006 * S, L.borderD, 0.010 * S, 2, 2.25),
            matYarnBorder
        ));
        borderFB.position.set(0, 0.004 * S + (L.coreH + 0.006 * S) * 0.5, sz * (L.rugD * 0.5 - L.borderD * 0.36));
        animGroup.add(borderFB);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const borderLR = markNamedPart(makeMesh(
            `rug_border_${tag}`,
            makeRoundedBox(L.borderW, L.coreH + 0.010 * S, L.rugD + 0.008 * S, 0.011 * S, 2, 2.20),
            matYarnBorder
        ));
        borderLR.position.set(sx * (L.rugW * 0.5 - L.borderW * 0.32), 0.004 * S + (L.coreH + 0.010 * S) * 0.5, 0);
        animGroup.add(borderLR);

        // Inner whipstitch contrast band along left & right selvedge
        const bandX = sx * (L.rugW * 0.5 - L.borderW * 1.15);
        const bandPts = [
            [bandX, L.rugTopY - 0.002 * S, -L.rugD * 0.43],
            [bandX, L.rugTopY + 0.004 * S, -L.rugD * 0.14],
            [bandX, L.rugTopY + 0.004 * S, L.rugD * 0.14],
            [bandX, L.rugTopY - 0.002 * S, L.rugD * 0.43]
        ];
        const hemBand = makeMesh(
            `rug_hem_band_${tag}`,
            makeTaperedTube(bandPts, L.ribR * 0.92, 12, 6, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }),
            matYarnStripe
        );
        animGroup.add(hemBand);
    }

    // Secondary Tactile Relief: 8 raised tufted chenille ribs (4 per side zone, clear of center decal)
    const ribSpanZ = L.rugD * 0.39;
    let ribIdx = 0;
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const frac = 0.28 + i * 0.044;
            const rx = sx * (L.rugW * frac);
            const matRib = i % 2 === 0 ? matYarnStripe : matYarnMain;
            const waveX = (rand() - 0.5) * 0.004 * S;
            const ribPts = [
                [rx, L.rugTopY - 0.003 * S, -ribSpanZ],
                [rx + waveX, L.rugTopY + 0.0045 * S, -ribSpanZ * 0.35],
                [rx - waveX, L.rugTopY + 0.0045 * S, ribSpanZ * 0.35],
                [rx, L.rugTopY - 0.003 * S, ribSpanZ]
            ];
            const ribMesh = makeMesh(
                `rug_weave_rib_${ribIdx}`,
                makeTaperedTube(ribPts, L.ribR, 10, 6, { profile: 'd_trim', aspect: 0.68, normalHint: [0, 1, 0] }),
                matRib
            );
            animGroup.add(ribMesh);
            ribIdx++;
        }
    }

    // Tertiary Corner Tuft Accents (4 sculpted diamond-weave accent bars)
    let tuftIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tuft = makeMesh(
                `rug_tuft_accent_${tuftIdx}`,
                makeRoundedBox(0.055 * S, 0.011 * S, 0.022 * S, 0.005 * S, 1, 2.2),
                matYarnBorder
            );
            tuft.position.set(sx * (L.rugW * 0.21), L.rugTopY + 0.001 * S, sz * (L.rugD * 0.41));
            animGroup.add(tuft);
            tuftIdx++;
        }
    }

    // Asymmetric Hero Detail: Stitched leather & brushed-brass artisan maker tag on front-right corner
    const tagGroup = makeGroup('rug_brand_tag_group');
    const tagX = L.rugW * 0.36;
    const tagZ = L.rugD * 0.5 - L.borderD * 0.32;
    const tagLeather = markNamedPart(makeMesh(
        'rug_brand_tag_leather',
        makeRoundedBox(0.068 * S, 0.007 * S, 0.044 * S, 0.003 * S, 2, 2.5),
        matLeather
    ));
    tagLeather.position.set(tagX, L.rugTopY + 0.0085 * S, tagZ);
    tagLeather.rotation.y = -0.05;

    const tagPlaque = makeMesh(
        'rug_brand_tag_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.005 * S, 0.020 * S, 0.002 * S, 1, 2.6)),
        matBrass
    );
    tagPlaque.position.set(tagX, L.rugTopY + 0.0135 * S, tagZ);
    tagPlaque.rotation.y = -0.05;

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.0035 * S], [L.rRivet * 0.65, 0.006 * S], [0, 0.0068 * S]], 8);
    const rivetL = makeMesh('rug_brand_tag_rivet_l', rivetGeo, matBrass);
    rivetL.position.set(tagX + 0.024 * S, L.rugTopY + 0.010 * S, tagZ);
    const rivetR = makeMesh('rug_brand_tag_rivet_r', rivetGeo, matBrass);
    rivetR.position.set(tagX - 0.024 * S, L.rugTopY + 0.010 * S, tagZ);
    rivetGeo.dispose();

    tagGroup.add(tagLeather, tagPlaque, rivetL, rivetR);
    animGroup.add(tagGroup);

    // Structure Knob 1: Braided Knotted Fringe Tassels along both +/-X selvedges
    if (hasFringeTassels) {
        const fringeGroup = makeGroup('rug_fringe_group');
        const tasselCountPerSide = 5;
        const knotGeo = makeSmoothBlob(L.rKnot, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.78, scaleZ: 0.92, seed: 17 });
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < tasselCountPerSide; i++) {
                const u = (i / (tasselCountPerSide - 1)) - 0.5;
                const tz = u * (L.rugD * 0.80);
                const startX = sx * (L.rugW * 0.5 + L.borderW * 0.08);
                const curlZ = (rand() - 0.5) * 0.018 * S;
                const knot = makeMesh(`rug_fringe_knot_${sideTag}_${i}`, knotGeo, matYarnBorder);
                knot.position.set(startX, L.rKnot * 0.95 + 0.004 * S, tz);

                const tailPts = [
                    [startX - sx * 0.008 * S, 0.013 * S, tz],
                    [startX + sx * (L.tasselLen * 0.45), 0.009 * S, tz + curlZ * 0.55],
                    [startX + sx * L.tasselLen, 0.006 * S, tz + curlZ]
                ];
                const tail = makeMesh(
                    `rug_fringe_tail_${sideTag}_${i}`,
                    makeTaperedTube(tailPts, [L.rTassel * 0.85, L.rTassel * 1.15, L.rTassel * 0.65], 7, 6, { normalHint: [0, 1, 0] }),
                    i % 2 === 0 ? matYarnMain : matYarnBorder
                );
                fringeGroup.add(knot, tail);
            }
        }
        knotGeo.dispose();
        animGroup.add(fringeGroup);
    }

    // Structure Knob 2: Cozy Corner Bamboo Spa Vignette (slatted tray, rolled towel, zen stones & candle)
    if (hasSpaAccents) {
        const spaGroup = makeGroup('rug_spa_accents_group');
        const trayX = -L.rugW * 0.29;
        const trayZ = -L.rugD * 0.16;
        const trayY = L.rugTopY - 0.003 * S;
        const trayW = 0.26 * S;
        const trayD = 0.21 * S;
        const trayH = 0.018 * S;

        const trayBase = markNamedPart(makeMesh(
            'spa_bamboo_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW, trayH, trayD, 0.007 * S, 2, 2.4)),
            matWood
        ));
        trayBase.position.set(trayX, trayY + trayH * 0.5, trayZ);
        trayBase.rotation.y = 0.08;
        spaGroup.add(trayBase);

        const trayTopY = trayY + trayH;

        // Rolled waffle hand towel resting on left half of tray
        const towelGeo = makeLatheProfile([
            [0, 0], [L.rTowel * 0.94, 0], [L.rTowel, 0.012 * S],
            [L.rTowel * 0.98, L.towelLen - 0.012 * S], [L.rTowel * 0.92, L.towelLen], [0, L.towelLen]
        ], 12);
        const towelMesh = markNamedPart(makeMesh('spa_rolled_towel', towelGeo, matTowel));
        towelMesh.rotation.set(Math.PI * 0.5, 0, 0.08);
        towelMesh.position.set(trayX - 0.055 * S, trayTopY + L.rTowel - 0.004 * S, trayZ - L.towelLen * 0.5);
        towelGeo.dispose();

        const ribbonPts = [];
        const ribbonSegs = 12;
        for (let k = 0; k < ribbonSegs; k++) {
            const ang = (k / ribbonSegs) * Math.PI * 2;
            ribbonPts.push([
                Math.cos(ang) * (L.rTowel + 0.0035 * S),
                Math.sin(ang) * (L.rTowel + 0.0035 * S),
                0
            ]);
        }
        const towelRibbon = makeMesh(
            'spa_towel_ribbon',
            makeTaperedTube(ribbonPts, 0.0065 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45 }),
            matYarnStripe
        );
        towelRibbon.position.set(trayX - 0.055 * S, trayTopY + L.rTowel - 0.004 * S, trayZ);
        towelRibbon.rotation.y = 0.08;
        spaGroup.add(towelMesh, towelRibbon);

        // Glazed ceramic spa candle with warm nightMode-reactive flame
        const cx = trayX + 0.058 * S;
        const cz = trayZ - 0.032 * S;
        const jarGeo = makeLatheProfile([
            [0, 0], [L.rCandle * 0.86, 0], [L.rCandle, L.candleH * 0.28],
            [L.rCandle * 0.98, L.candleH * 0.88], [L.rCandle * 0.88, L.candleH], [0, L.candleH]
        ], 12);
        const candleJar = markNamedPart(makeMesh('spa_candle_vessel', jarGeo, matCeramic));
        candleJar.position.set(cx, trayTopY - 0.002 * S, cz);
        jarGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, 0], [L.rCandle * 0.92, 0], [L.rCandle * 0.94, 0.007 * S], [0, 0.007 * S]
        ], 12);
        const candleRim = makeMesh('spa_candle_brass_rim', rimGeo, matBrass);
        candleRim.position.set(cx, trayTopY + L.candleH - 0.004 * S, cz);
        rimGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [L.rFlame * 0.65, L.rFlame * 0.45], [L.rFlame, L.rFlame * 1.15],
            [L.rFlame * 0.45, L.rFlame * 2.1], [0, L.rFlame * 2.7]
        ], 8);
        const candleFlame = markNamedPart(makeMesh('spa_candle_flame', flameGeo, matGlow, false));
        candleFlame.position.set(cx, trayTopY + L.candleH + 0.001 * S, cz);
        flameGeo.dispose();
        spaGroup.add(candleJar, candleRim, candleFlame);

        // Smooth zen basalt pebbles on front-right of tray
        const stone1 = makeMesh(
            'spa_river_stone_large',
            makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.54, scaleZ: 0.92, seed: 31 }),
            matStone
        );
        stone1.position.set(trayX + 0.056 * S, trayTopY + 0.012 * S, trayZ + 0.048 * S);
        stone1.rotation.y = 0.42;

        const stone2 = makeMesh(
            'spa_river_stone_small',
            makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.08, scaleY: 0.56, scaleZ: 0.95, seed: 47 }),
            matStone
        );
        stone2.position.set(trayX + 0.052 * S, trayTopY + 0.031 * S, trayZ + 0.046 * S);
        stone2.rotation.y = -0.35;
        spaGroup.add(stone1, stone2);

        animGroup.add(spaGroup);
    }

    addSocket('top_stack', animGroup, [0, L.rugTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.rugTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bath_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}