// Asset: carved_stone_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Monolithic carved stone throne with stepped dais, recessed masonry reliefs, heraldic crest, optional velvet cushion/banner & runic braziers.

export const meta = {
    id: 'carved_stone_throne',
    name: 'Carved Stone Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'royal_seat', 'stone_monument'],
    sceneTags: ['throne', 'stone', 'carved', 'medieval', 'royal', 'seating', 'furniture', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_crimson', options: ['granite_crimson', 'obsidian_gold', 'moss_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.70, min: 1.35, max: 2.05, step: 0.10 },
        hasCushionAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasRunicBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Granite Throne',
            values: { colorway: 'granite_crimson', accentColor: '', backrestHeight: 1.70, hasCushionAndBanner: true, hasRunicBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Keep Seat',
            values: { colorway: 'moss_limestone', accentColor: '', backrestHeight: 1.35, hasCushionAndBanner: false, hasRunicBraziers: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Sovereign Obsidian Throne',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', backrestHeight: 2.05, hasCushionAndBanner: true, hasRunicBraziers: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Emberlit Night Throne',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', backrestHeight: 1.80, hasCushionAndBanner: true, hasRunicBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Stone Relic',
            values: { colorway: 'granite_crimson', accentColor: '#FF3B6B', backrestHeight: 1.60, hasCushionAndBanner: false, hasRunicBraziers: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_stone_brazier', 'medieval_banner_stand', 'carved_stone_pillar', 'ornate_royal_footstool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_crimson', 'obsidian_gold', 'moss_limestone'], 'granite_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestHeight = clamp(options.backrestHeight, 1.35, 2.05, 1.70);
    const hasCushionAndBanner = options.hasCushionAndBanner !== undefined ? Boolean(options.hasCushionAndBanner) : true;
    const hasRunicBraziers = options.hasRunicBraziers !== undefined ? Boolean(options.hasRunicBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestHeight, hasCushionAndBanner, hasRunicBraziers, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_crimson: { stone: '#7C838E', stoneDark: '#555C67', velvet: '#A82E3D', brass: '#D4A24C', iron: '#383F48', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#3F444E', stoneDark: '#2A2E36', velvet: '#2E4C8C', brass: '#E0B254', iron: '#252930', glow: '#FF9E2C' },
        moss_limestone: { stone: '#9B9686', stoneDark: '#6E7162', velvet: '#3A6B4C', brass: '#B89452', iron: '#434A48', glow: '#5CE6A0' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: Math.min(2.45, Math.max(2.15, roleProfile.smoothness || 2.30)),
        dais1W: 1.24 * S, dais1H: 0.08 * S, dais1D: 1.12 * S,
        dais2W: 1.04 * S, dais2H: 0.075 * S, dais2D: 0.94 * S,
        pedW: 0.78 * S, pedH: 0.255 * S, pedD: 0.70 * S,
        seatW: 0.84 * S, seatH: 0.062 * S, seatD: 0.76 * S,
        seatTopY: 0.445 * S,
        cushionW: 0.66 * S, cushionH: 0.056 * S, cushionD: 0.58 * S,
        armX: 0.415 * S, armW: 0.145 * S, armH: 0.57 * S, armD: 0.72 * S,
        armTopY: 0.725 * S,
        backW: 0.86 * S, backH: backrestHeight * S, backD: 0.145 * S,
        backZ: -0.315 * S,
        shoulderH: backrestHeight * 0.80 * S,
        rCol: 0.056 * S, rVolute: 0.068 * S, rMedallion: 0.135 * S, rBrazier: 0.092 * S
    });

    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matStoneDark = makeMat('mat_throne_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_throne_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.velvet, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.32 });

    const apronDecalMat = makeCanvasDecal('mat_throne_apron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stoneDark;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.07, h * 0.10, w * 0.86, h * 0.80);
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.84, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.26 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_stone_dark) matByName.mat_throne_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.25);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Dais & Corner Plinth Shoes
    const dais1 = markNamedPart(makeMesh(
        'throne_dais_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.022 * S, 2, L.smooth)),
        matStoneDark
    ));
    dais1.position.set(0, L.dais1H * 0.5, 0);
    animGroup.add(dais1);

    const dais2 = markNamedPart(makeMesh(
        'throne_dais_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.018 * S, 2, L.smooth)),
        matStone
    ));
    dais2.position.set(0, L.dais1H + L.dais2H * 0.5 - 0.008 * S, -0.015 * S);
    animGroup.add(dais2);

    const daisTopY = L.dais1H + L.dais2H - 0.008 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const shoe = makeMesh(
                `throne_plinth_shoe_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.16 * S, 0.016 * S, 2, L.smooth, 0.90)),
                matStoneDark
            );
            shoe.position.set(sx * (L.dais1W * 0.5 - 0.095 * S), 0.048 * S, sz * (L.dais1D * 0.5 - 0.095 * S));
            shoe.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(shoe);
        }
    }

    // 2. Solid Seat Pedestal, Front Recessed Relief & Carved Seat Slab
    const pedestal = markNamedPart(makeMesh(
        'throne_seat_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.020 * S, 2, L.smooth)),
        matStone
    ));
    pedestal.position.set(0, daisTopY + L.pedH * 0.5 - 0.012 * S, -0.015 * S);
    animGroup.add(pedestal);

    const frontApron = markNamedPart(makeMesh(
        'throne_front_apron_relief',
        makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.76, 0.036 * S, 0.030 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
        matStoneDark
    ));
    frontApron.position.set(0, daisTopY + L.pedH * 0.48, -0.015 * S + L.pedD * 0.5 + 0.006 * S);
    animGroup.add(frontApron);

    const apronBoss = makeMesh(
        'throne_front_apron_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.46, L.pedH * 0.46, 0.020 * S, 0.006 * S, 2, L.smooth)),
        matStone
    );
    apronBoss.position.set(0, daisTopY + L.pedH * 0.48, -0.015 * S + L.pedD * 0.5 + 0.016 * S);
    animGroup.add(apronBoss);
    mountSurfaceDecal('throne_front_apron_decal', apronBoss, apronDecalMat, [L.pedW * 0.40, L.pedH * 0.38], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const seatSlab = markNamedPart(makeMesh(
        'throne_seat_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.018 * S, 2, L.smooth)),
        matStone
    ));
    seatSlab.position.set(0, L.seatTopY - L.seatH * 0.5, 0.010 * S);
    animGroup.add(seatSlab);

    const corbelPts = [[-0.045 * S, -0.08 * S], [0.055 * S, -0.02 * S], [0.055 * S, 0.05 * S], [-0.045 * S, 0.05 * S]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.068 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`throne_seat_corbel_${tag}`, corbelGeo, matStoneDark);
        corbel.position.set(sgn * (L.pedW * 0.5 - 0.055 * S), L.seatTopY - L.seatH - 0.032 * S, L.pedD * 0.5 - 0.015 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Sculpted Stone Armrests, Recessed Side Panels, Fluted Pillars & Volute Scrolls
    const armColGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.24, 0], [L.rCol * 1.24, 0.045 * S],
        [L.rCol * 0.96, 0.075 * S], [L.rCol * 0.88, 0.46 * S],
        [L.rCol * 1.18, 0.51 * S], [L.rCol * 1.18, 0.555 * S], [0, 0.555 * S]
    ], 12);
    const voluteGeo = makeLatheProfile([
        [0, -0.082 * S], [L.rVolute * 0.92, -0.082 * S], [L.rVolute, -0.060 * S],
        [L.rVolute * 0.94, 0], [L.rVolute, 0.060 * S],
        [L.rVolute * 0.92, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.036 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);

    const armWalls = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(
            `throne_arm_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD, 0.020 * S, 2, L.smooth, 0.94)),
            matStone
        ));
        wall.position.set(sgn * L.armX, daisTopY + L.armH * 0.5 - 0.012 * S, -0.015 * S);
        animGroup.add(wall);
        armWalls.push(wall);

        const sidePanel = makeMesh(
            `throne_arm_side_panel_${tag}`,
            makeRecessedPanel(0.036 * S, L.armH * 0.68, L.armD * 0.66, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matStoneDark
        );
        sidePanel.position.set(sgn * (L.armX + L.armW * 0.5 + 0.004 * S), daisTopY + L.armH * 0.48, -0.020 * S);
        animGroup.add(sidePanel);

        const armCap = markNamedPart(makeMesh(
            `throne_arm_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.040 * S, 0.068 * S, L.armD + 0.060 * S, 0.018 * S, 2, L.smooth)),
            matStoneDark
        ));
        armCap.position.set(sgn * L.armX, L.armTopY, 0.005 * S);
        animGroup.add(armCap);

        const frontCol = makeMesh(`throne_arm_front_col_${tag}`, armColGeo, matStone);
        frontCol.position.set(sgn * L.armX, daisTopY - 0.010 * S, L.armD * 0.5 - 0.010 * S);
        animGroup.add(frontCol);

        const volute = makeMesh(`throne_arm_volute_${tag}`, voluteGeo, matStone);
        volute.rotation.z = Math.PI * 0.5;
        volute.position.set(sgn * L.armX, L.armTopY + 0.018 * S, L.armD * 0.5 + 0.028 * S);
        animGroup.add(volute);

        const rosette = makeMesh(`throne_arm_rosette_${tag}`, rosetteGeo, matBrass);
        rosette.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        rosette.position.set(sgn * (L.armX + 0.076 * S), L.armTopY + 0.018 * S, L.armD * 0.5 + 0.028 * S);
        animGroup.add(rosette);
    }
    armColGeo.dispose();
    voluteGeo.dispose();
    rosetteGeo.dispose();

    // Subtle hero asymmetry: forged brass scepter-rest cradle on right armrest
    const scepterCradle = makeMesh(
        'throne_scepter_cradle_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.042 * S, 0.14 * S, 0.010 * S, 2, 2.4)),
        matBrass
    );
    scepterCradle.position.set(-L.armX, L.armTopY + 0.044 * S, 0.06 * S);
    scepterCradle.rotation.y = 0.06;
    animGroup.add(scepterCradle);

    // 4. Monolithic Gothic-Arch Carved Backrest, Buttress Columns & Heraldic Crest
    const bw = L.backW * 0.5;
    const bh = L.backH - daisTopY;
    const sh = L.shoulderH - daisTopY;
    const archPts = [
        [-bw, 0], [bw, 0],
        [bw, sh], [bw * 0.84, sh + (bh - sh) * 0.34],
        [bw * 0.56, sh + (bh - sh) * 0.72], [bw * 0.22, bh * 0.96],
        [0, bh],
        [-bw * 0.22, bh * 0.96], [-bw * 0.56, sh + (bh - sh) * 0.72],
        [-bw * 0.84, sh + (bh - sh) * 0.34], [-bw, sh]
    ];
    const backrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backD, 0.018 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.016 * S
    }));
    const backrest = markNamedPart(makeMesh('throne_backrest_monolith', backrestGeo, matStone));
    backrest.position.set(0, daisTopY - 0.012 * S, L.backZ);
    animGroup.add(backrest);

    const backCols = [];
    const capGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.042 * S], [0.098 * S, 0.085 * S], [0, 0.085 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colH = L.shoulderH - daisTopY + 0.04 * S;
        const bCol = markNamedPart(makeMesh(
            `throne_back_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, colH, 0.175 * S, 0.022 * S, 2, L.smooth, 0.94)),
            matStoneDark
        ));
        bCol.position.set(sgn * L.armX, daisTopY + colH * 0.5 - 0.012 * S, L.backZ);
        animGroup.add(bCol);
        backCols.push(bCol);

        const cap = makeMesh(`throne_back_pillar_cap_${tag}`, capGeo, matStone);
        cap.position.set(sgn * L.armX, L.shoulderH + 0.016 * S, L.backZ);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const frontBayH = Math.max(0.46 * S, (L.shoulderH - L.seatTopY) * 0.82);
    const frontBayY = L.seatTopY + frontBayH * 0.5 + 0.08 * S;
    const frontBay = markNamedPart(makeMesh(
        'throne_backrest_front_bay',
        makeRecessedPanel(L.backW * 0.68, frontBayH, 0.036 * S, 0.042 * S, 0.020 * S, 0.008 * S, { face: '+z' }),
        matStoneDark
    ));
    frontBay.position.set(0, frontBayY, L.backZ + L.backD * 0.5 + 0.008 * S);
    animGroup.add(frontBay);

    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.12, 0], [L.rMedallion * 1.12, 0.022 * S],
        [L.rMedallion, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const frontMedallion = markNamedPart(makeMesh('throne_heraldic_medallion', medGeo, matBrass));
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, L.shoulderH - 0.06 * S, L.backZ + L.backD * 0.5 + 0.016 * S);
    animGroup.add(frontMedallion);
    mountSurfaceDecal('throne_heraldic_crest_decal', frontMedallion, crestDecalMat, [L.rMedallion * 1.80, L.rMedallion * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const crownPts = [
        [-0.14 * S, 0], [0.14 * S, 0], [0.17 * S, 0.13 * S], [0.08 * S, 0.08 * S],
        [0, 0.18 * S], [-0.08 * S, 0.08 * S], [-0.17 * S, 0.13 * S]
    ];
    const crownFinial = markNamedPart(makeMesh(
        'throne_crown_finial',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.056 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 })),
        matBrass
    ));
    crownFinial.position.set(0, L.backH - 0.06 * S, L.backZ + 0.024 * S);
    animGroup.add(crownFinial);

    const apexGem = makeMesh(
        'throne_apex_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0))),
        matGlow
    );
    apexGem.scale.set(0.85, 1.25, 0.65);
    apexGem.position.set(0, L.backH + 0.018 * S, L.backZ + 0.054 * S);
    animGroup.add(apexGem);

    // 5. Rear (-Z) Architectural Masonry Polish (Flying Buttresses, Iron Cross-Strap & Rear Seal)
    const rearBay = markNamedPart(makeMesh(
        'throne_backrest_rear_bay',
        makeRecessedPanel(L.backW * 0.66, frontBayH * 1.05, 0.034 * S, 0.040 * S, 0.018 * S, 0.007 * S, { face: '-z' }),
        matStoneDark
    ));
    rearBay.position.set(0, frontBayY, L.backZ - L.backD * 0.5 - 0.008 * S);
    animGroup.add(rearBay);

    const buttressPts = [
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.14 * S],
        [0.06 * S, L.shoulderH * 0.72], [0, L.shoulderH * 0.78]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.072 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`throne_rear_buttress_${tag}`, buttressGeo, matStone));
        rib.rotation.y = Math.PI;
        rib.position.set(sgn * (L.backW * 0.28), daisTopY - 0.010 * S, L.backZ - L.backD * 0.5 + 0.012 * S);
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const rearStrap = makeMesh(
        'throne_rear_iron_strap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.88, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matIron
    );
    rearStrap.position.set(0, L.armTopY + 0.06 * S, L.backZ - L.backD * 0.5 - 0.024 * S);
    animGroup.add(rearStrap);

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [idx, rx] of [-0.34, -0.14, 0.14, 0.34].entries()) {
        const riv = makeMesh(`throne_rear_rivet_${idx + 1}`, rivetGeo, matBrass);
        riv.position.set(rx * S, L.armTopY + 0.06 * S, L.backZ - L.backD * 0.5 - 0.034 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const rearMedallion = makeMesh('throne_rear_seal_medallion', medGeo, matStoneDark);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.shoulderH - 0.14 * S, L.backZ - L.backD * 0.5 - 0.016 * S);
    animGroup.add(rearMedallion);
    mountSurfaceDecal('throne_rear_seal_decal', rearMedallion, crestDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    medGeo.dispose();

    // 6. Structure Toggle 1: Velvet Cushion, Tufted Piping & Royal Banner
    if (hasCushionAndBanner) {
        const cushion = markNamedPart(makeMesh(
            'throne_velvet_cushion',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.026 * S, 3, 2.2),
            matVelvet
        ));
        cushion.position.set(0, L.seatTopY + L.cushionH * 0.5 - 0.006 * S, 0.02 * S);
        animGroup.add(cushion);

        const tuftGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const tuft = makeMesh(`throne_cushion_tuft_${tag}`, tuftGeo, matBrass);
                tuft.scale.set(1, 0.55, 1);
                tuft.position.set(sx * 0.16 * S, L.seatTopY + L.cushionH - 0.008 * S, 0.02 * S + sz * 0.13 * S);
                animGroup.add(tuft);
            }
        }
        tuftGeo.dispose();

        const runnerGeo = makeSubdividedSheet(0.34 * S, 0.28 * S, 0.016 * S, {
            segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            curveZ: 0.022 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
        });
        const frontRunner = markNamedPart(makeMesh('throne_velvet_runner', runnerGeo, matVelvet));
        frontRunner.position.set(0, L.seatTopY + 0.006 * S, L.seatD * 0.5 + 0.020 * S);
        animGroup.add(frontRunner);

        const tasselBar = makeMesh(
            'throne_runner_tassel_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.5)),
            matBrass
        );
        tasselBar.position.set(0, L.seatTopY - 0.270 * S, L.seatD * 0.5 + 0.044 * S);
        animGroup.add(tasselBar);

        const backPad = makeMesh(
            'throne_backrest_velvet_pad',
            makeRoundedBox(L.backW * 0.44, frontBayH * 0.64, 0.032 * S, 0.014 * S, 2, 2.2),
            matVelvet
        );
        backPad.position.set(0, L.seatTopY + frontBayH * 0.36 + 0.04 * S, L.backZ + L.backD * 0.5 + 0.024 * S);
        animGroup.add(backPad);

        const rearRod = makeMesh(
            'throne_rear_banner_rod',
            bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.56, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5)),
            matBrass
        );
        rearRod.position.set(0, L.armTopY + 0.02 * S, L.backZ - L.backD * 0.5 - 0.056 * S);
        const rearBannerGeo = makeSubdividedSheet(L.backW * 0.44, 0.44 * S, 0.014 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: -0.024 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
        });
        const rearBanner = markNamedPart(makeMesh('throne_rear_royal_banner', rearBannerGeo, matVelvet));
        rearBanner.position.set(0, L.armTopY + 0.01 * S, L.backZ - L.backD * 0.5 - 0.058 * S);
        animGroup.add(rearRod, rearBanner);
    }

    // 7. Structure Toggle 2: Twin Runic Stone-and-Iron Shoulder Braziers
    if (hasRunicBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.042 * S, 0.045 * S],
            [L.rBrazier * 0.82, 0.088 * S], [L.rBrazier, 0.132 * S],
            [L.rBrazier * 0.80, 0.132 * S], [0.042 * S, 0.090 * S], [0, 0.088 * S]
        ], 12);
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
        const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const by = L.shoulderH + 0.090 * S;
            const bowl = markNamedPart(makeMesh(`throne_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(sgn * L.armX, by, L.backZ);
            animGroup.add(bowl);

            const rim = makeMesh(
                `throne_brazier_rim_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 2.08, 0.022 * S, L.rBrazier * 2.08, 0.008 * S, 1, 2.5)),
                matBrass
            );
            rim.position.set(sgn * L.armX, by + 0.125 * S, L.backZ);
            animGroup.add(rim);

            const ember = markNamedPart(makeMesh(`throne_brazier_ember_${tag}`, emberGeo, matGlow));
            ember.scale.set(0.95, 1.35, 0.95);
            ember.position.set(sgn * L.armX, by + 0.165 * S, L.backZ);
            ember.rotation.y = sgn * 0.35;
            animGroup.add(ember);

            const armRune = makeMesh(`throne_arm_rune_gem_${tag}`, runeGemGeo, matGlow);
            armRune.position.set(sgn * L.armX, L.armTopY + 0.018 * S, L.armD * 0.5 + 0.088 * S);
            animGroup.add(armRune);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        runeGemGeo.dispose();
    }

    // 8. Ergonomic Seat Socket & Dual-Box Analytical Colliders
    const seatSocketY = hasCushionAndBanner ? L.seatTopY + L.cushionH - 0.006 * S : L.seatTopY;
    addSocket('seat_point', animGroup, [0, seatSocketY, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver']
    });

    addAutoCollider([dais1, dais2, pedestal, seatSlab, ...armWalls], {
        name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([backrest, ...backCols], {
        name: 'col_throne_backrest', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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