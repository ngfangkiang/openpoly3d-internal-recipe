// Asset: minaret_spire | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Monumental stylized Arabian minaret spire with battered sandstone base, recessed horseshoe portal,
// helical ceramic trim, muqarnas balcony galleries, ribbed bulbous dome, crescent alem finial, and bazaar awning.

export const meta = {
    id: 'minaret_spire',
    name: 'Arabian Minaret Spire',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['minaret', 'spire', 'tower', 'arabian', 'bazaar', 'desert', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sandstone_gold', options: ['sandstone_gold', 'turquoise_dome', 'ivory_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        balconyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasCourtyardAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sandstone Gold Minaret',
            values: { colorway: 'sandstone_gold', accentColor: '', spireHeight: 1.0, balconyTiers: 2, hasCourtyardAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Watch Minaret',
            values: { colorway: 'sandstone_gold', accentColor: '', spireHeight: 0.85, balconyTiers: 1, hasCourtyardAwning: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Ivory Spire',
            values: { colorway: 'ivory_brass', accentColor: '', spireHeight: 1.2, balconyTiers: 2, hasCourtyardAwning: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Lantern Lit Minaret',
            values: { colorway: 'turquoise_dome', accentColor: '#FF9E2C', spireHeight: 1.05, balconyTiers: 2, hasCourtyardAwning: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single Gallery Bazaar Spire',
            values: { colorway: 'turquoise_dome', accentColor: '#00E5FF', spireHeight: 1.1, balconyTiers: 1, hasCourtyardAwning: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['bazaar_spice_stall', 'sandstone_courtyard_fountain', 'desert_caravan_gate', 'arabian_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sandstone_gold', 'turquoise_dome', 'ivory_brass'], 'sandstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.85, 1.2, 1.0);
    const balconyTiers = clampInt(options.balconyTiers, 1, 2, 2);
    const hasCourtyardAwning = options.hasCourtyardAwning !== undefined ? Boolean(options.hasCourtyardAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, balconyTiers, hasCourtyardAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sandstone_gold: {
            stone: '#DEC092',
            plaster: '#F1E2C8',
            tile: '#1F8A9C',
            brass: '#D4A24C',
            wood: '#6E4726',
            cloth: '#C94A38',
            terracotta: '#B96240',
            glow: '#FF9E2C'
        },
        turquoise_dome: {
            stone: '#D6B78A',
            plaster: '#EFE7DA',
            tile: '#157A8C',
            brass: '#CFA049',
            wood: '#5E3B22',
            cloth: '#2B6E8C',
            terracotta: '#B55B3C',
            glow: '#FFBE42'
        },
        ivory_brass: {
            stone: '#E5D8C1',
            plaster: '#F6F0E4',
            tile: '#2D6B5E',
            brass: '#DFB154',
            wood: '#684427',
            cloth: '#9E3440',
            terracotta: '#C26C48',
            glow: '#FFA63B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sandstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireHeight,
        balconyTiers,
        plinthW: 4.5 * S,
        plinthH: 0.28 * S,
        plinthD: 4.5 * S,
        stepW: 3.65 * S,
        stepH: 0.20 * S,
        baseW: 2.55 * S,
        baseH: 2.55 * S,
        baseTaper: 0.90,
        collarH: 0.56 * S,
        rShaftBot: 1.04 * S,
        rShaftTop: 0.78 * S,
        shaftH: 3.85 * S * spireHeight,
        rBalcony1: 1.30 * S,
        rBalcony2: 1.04 * S,
        lanternH: 0.96 * S,
        rLantern: 0.68 * S,
        domeH: 1.38 * S * (0.9 + 0.1 * spireHeight),
        rDome: 0.78 * S,
        finialH: 1.25 * S
    });

    const matStone = makeMat('mat_minaret_sandstone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.84, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matPlaster = makeMat('mat_minaret_plaster', 'primary_surface', {
        color: pal.plaster,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matTile = makeMat('mat_minaret_tile', 'secondary_trim', {
        color: pal.tile,
        roughness: 0.26,
        metalness: 0.08,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22
    });
    const matBrass = makeMat('mat_minaret_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_minaret_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02
    });
    const matCloth = makeMat('mat_minaret_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matTerracotta = makeMat('mat_minaret_terracotta', 'stone_mineral', {
        color: pal.terracotta,
        roughness: 0.78,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_minaret_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sandstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_minaret_sandstone) matByName.mat_minaret_sandstone.color.set(p.stone);
        if (matByName.mat_minaret_plaster) matByName.mat_minaret_plaster.color.set(p.plaster);
        if (matByName.mat_minaret_tile) matByName.mat_minaret_tile.color.set(p.tile);
        if (matByName.mat_minaret_brass) matByName.mat_minaret_brass.color.set(p.brass);
        if (matByName.mat_minaret_wood) matByName.mat_minaret_wood.color.set(p.wood);
        if (matByName.mat_minaret_cloth) matByName.mat_minaret_cloth.color.set(p.cloth);
        if (matByName.mat_minaret_terracotta) matByName.mat_minaret_terracotta.color.set(p.terracotta);
        if (matByName.mat_minaret_glow) {
            matByName.mat_minaret_glow.color.set(g);
            setDayEmissive(matByName.mat_minaret_glow, g, 0.28);
            setNightEmissive(matByName.mat_minaret_glow, g, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'minaret_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = markNamedPart(makeMesh(
        'minaret_plinth_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.08 * S, 2, 2.5),
        matPlaster
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthStep);

    const baseStartY = L.plinthH + L.stepH - 0.03 * S;
    const baseCube = markNamedPart(makeMesh(
        'minaret_base_cube',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.09 * S, 2, 2.5, L.baseTaper)),
        matStone
    ));
    baseCube.position.set(0, baseStartY + L.baseH * 0.5, 0);
    animGroup.add(baseCube);

    const baseDado = makeMesh(
        'minaret_base_dado',
        makeRoundedBox(L.baseW + 0.12 * S, 0.44 * S, L.baseW + 0.12 * S, 0.06 * S, 2, 2.5),
        matPlaster
    );
    baseDado.position.set(0, baseStartY + 0.22 * S, 0);
    animGroup.add(baseDado);

    const baseTopW = L.baseW * L.baseTaper;
    const baseTopY = baseStartY + L.baseH;
    const baseCornice = markNamedPart(makeMesh(
        'minaret_base_cornice',
        makeRoundedBox(baseTopW + 0.24 * S, 0.22 * S, baseTopW + 0.24 * S, 0.05 * S, 2, 2.5),
        matTile
    ));
    baseCornice.position.set(0, baseTopY - 0.06 * S, 0);
    animGroup.add(baseCornice);

    const pilGeo = makeRoundedBox(0.28 * S, L.baseH - 0.18 * S, 0.28 * S, 0.05 * S, 1, 2.5, 0.92);
    const merlonGeo = makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.05 * S, 1, 2.4, 0.72);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`minaret_base_pilaster_${tag}`, pilGeo, matPlaster);
            pil.position.set(sx * (L.baseW * 0.455), baseStartY + L.baseH * 0.5 - 0.04 * S, sz * (L.baseW * 0.455));
            animGroup.add(pil);
            const merlon = makeMesh(`minaret_corner_merlon_${tag}`, merlonGeo, matStone);
            merlon.position.set(sx * (baseTopW * 0.48), baseTopY + 0.14 * S, sz * (baseTopW * 0.48));
            animGroup.add(merlon);
        }
    }
    pilGeo.dispose();
    merlonGeo.dispose();

    const portalH = 1.62 * S;
    const portalW = 1.12 * S;
    const portalD = 0.34 * S;
    const portalCenterY = baseStartY + portalH * 0.5 + 0.02 * S;
    const portalZ = L.baseW * 0.5 + 0.08 * S;
    const portalFrame = markNamedPart(makeMesh(
        'minaret_front_portal',
        makeRecessedPanel(portalW, portalH, portalD, 0.13 * S, 0.22 * S, 0.025 * S),
        matPlaster
    ));
    portalFrame.position.set(0, portalCenterY, portalZ);
    animGroup.add(portalFrame);

    const archPts = [
        [-0.64 * S, 0],
        [-0.64 * S, 0.26 * S],
        [-0.46 * S, 0.46 * S],
        [0, 0.68 * S],
        [0.46 * S, 0.46 * S],
        [0.64 * S, 0.26 * S],
        [0.64 * S, 0]
    ];
    const archGeo = makeBeveledExtrude(archPts, 0.38 * S, 0.028 * S, { cornerRadius: 0.03 * S });
    const portalArch = markNamedPart(makeMesh('minaret_portal_arch', archGeo, matTile));
    portalArch.position.set(0, baseStartY + portalH - 0.14 * S, portalZ + 0.01 * S);
    animGroup.add(portalArch);
    archGeo.dispose();

    const doorLeafGeo = makeRoundedBox(0.39 * S, 1.30 * S, 0.07 * S, 0.018 * S, 1, 2.5);
    const doorBossGeo = new THREE.SphereGeometry(0.035 * S, 6, 5);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`minaret_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matWood);
        leaf.position.set(sgn * 0.21 * S, baseStartY + 0.72 * S, portalZ - 0.02 * S);
        animGroup.add(leaf);
        const boss = makeMesh(`minaret_door_ring_${sgn > 0 ? 'l' : 'r'}`, doorBossGeo, matBrass);
        boss.position.set(sgn * 0.08 * S, baseStartY + 0.76 * S, portalZ + 0.03 * S);
        animGroup.add(boss);
    }
    doorLeafGeo.dispose();
    doorBossGeo.dispose();

    const motifMat = makeCanvasDecal('mat_minaret_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.tile,
            primaryColor: pal.brass,
            accentColor: pal.plaster
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('minaret_portal_medallion', portalArch, motifMat, [0.44 * S, 0.44 * S], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, -0.02 * S],
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    const mashFrameGeo = makeRecessedPanel(0.74 * S, 0.96 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S);
    const mashGlowGeo = makeRoundedBox(0.50 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mashY = baseStartY + L.baseH * 0.56;
    const baseTaperAtWin = 1 - (1 - L.baseTaper) * ((mashY - baseStartY) / L.baseH);
    const mashOffset = L.baseW * 0.5 * baseTaperAtWin + 0.04 * S;
    for (const [tag, mx, mz, ry] of [
        ['back', 0, -mashOffset, Math.PI],
        ['left', mashOffset, 0, Math.PI * 0.5],
        ['right', -mashOffset, 0, -Math.PI * 0.5]
    ]) {
        const mf = makeMesh(`minaret_mashrabiya_frame_${tag}`, mashFrameGeo, matWood);
        mf.position.set(mx, mashY, mz);
        mf.rotation.y = ry;
        const mg = makeMesh(`minaret_mashrabiya_glow_${tag}`, mashGlowGeo, matGlow, false);
        mg.position.set(mx + Math.sin(ry) * 0.02 * S, mashY, mz + Math.cos(ry) * 0.02 * S);
        mg.rotation.y = ry;
        animGroup.add(mf, mg);
    }
    mashFrameGeo.dispose();
    mashGlowGeo.dispose();

    const collarY = baseTopY + 0.02 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [baseTopW * 0.52, 0],
        [baseTopW * 0.52, L.collarH * 0.25],
        [L.rShaftBot * 1.12, L.collarH * 0.72],
        [L.rShaftBot * 1.04, L.collarH],
        [0, L.collarH]
    ], 8);
    const collarMesh = markNamedPart(makeMesh('minaret_transition_collar', collarGeo, matPlaster));
    collarMesh.position.set(0, collarY, 0);
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const shaftStartY = collarY + L.collarH - 0.04 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.96, L.shaftH * 0.35],
        [L.rShaftTop * 1.05, L.shaftH * 0.75],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('minaret_main_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const evalShaftRadiusAtY = (y) => {
        const t = clamp((y - shaftStartY) / L.shaftH, 0, 1, 0);
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;
    };

    const ribbonGeo = wrapRibbonOnSurface(
        (y) => evalShaftRadiusAtY(y) + 0.03 * S,
        shaftStartY + 0.28 * S,
        shaftStartY + L.shaftH * 0.78,
        { turns: 1.5, samples: 30, thickness: 0.065 * S, width: 0.22 * S, embed: 0.015 * S }
    );
    animGroup.add(markNamedPart(makeMesh('minaret_helical_tile_band', ribbonGeo, matTile)));
    ribbonGeo.dispose();

    const slitFrameGeo = makeRecessedPanel(0.32 * S, 0.64 * S, 0.14 * S, 0.05 * S, 0.08 * S, 0.012 * S);
    const slitGlowGeo = makeRoundedBox(0.18 * S, 0.48 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const slitY = shaftStartY + L.shaftH * 0.36;
    const rAtSlit = evalShaftRadiusAtY(slitY) + 0.03 * S;
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        const sx = Math.sin(ang) * rAtSlit;
        const sz = Math.cos(ang) * rAtSlit;
        const sf = makeMesh(`minaret_shaft_slit_frame_${si + 1}`, slitFrameGeo, matPlaster);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ang;
        const sg = makeMesh(`minaret_shaft_slit_glow_${si + 1}`, slitGlowGeo, matGlow, false);
        sg.position.set(Math.sin(ang) * (rAtSlit + 0.015 * S), slitY, Math.cos(ang) * (rAtSlit + 0.015 * S));
        sg.rotation.y = ang;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    const buildBalconyTier = (tierIdx, yLevel, rOuter, postCount) => {
        const rInner = evalShaftRadiusAtY(yLevel) - 0.03 * S;
        const corbelH = 0.42 * S;
        const corbelGeo = makeLatheProfile([
            [0, 0],
            [rInner, 0],
            [rInner * 1.12, corbelH * 0.42],
            [rOuter * 0.94, corbelH * 0.80],
            [rOuter, corbelH],
            [0, corbelH]
        ], 12);
        const corbel = markNamedPart(makeMesh(`minaret_muqarnas_corbel_${tierIdx}`, corbelGeo, matPlaster));
        corbel.position.set(0, yLevel - corbelH, 0);
        animGroup.add(corbel);
        corbelGeo.dispose();

        const deckGeo = makeLatheProfile([
            [0, 0],
            [rOuter + 0.04 * S, 0],
            [rOuter + 0.06 * S, 0.14 * S],
            [rOuter + 0.02 * S, 0.18 * S],
            [0, 0.18 * S]
        ], 12);
        const deck = markNamedPart(makeMesh(`minaret_balcony_deck_${tierIdx}`, deckGeo, matTile));
        deck.position.set(0, yLevel - 0.02 * S, 0);
        animGroup.add(deck);
        deckGeo.dispose();

        const railH = 0.48 * S;
        const postGeo = makeRoundedBox(0.085 * S, railH, 0.085 * S, 0.018 * S, 1, 2.5);
        const rPost = rOuter - 0.05 * S;
        for (let pi = 0; pi < postCount; pi++) {
            const ang = (pi / postCount) * Math.PI * 2;
            const px = Math.sin(ang) * rPost;
            const pz = Math.cos(ang) * rPost;
            const post = makeMesh(`minaret_balcony_${tierIdx}_post_${pi + 1}`, postGeo, matWood);
            post.position.set(px, yLevel + 0.14 * S + railH * 0.5, pz);
            post.rotation.y = ang;
            animGroup.add(post);

            const nextAng = ((pi + 1) / postCount) * Math.PI * 2;
            const nx = Math.sin(nextAng) * rPost;
            const nz = Math.cos(nextAng) * rPost;
            makeStrutBetween(
                `minaret_balcony_${tierIdx}_rail_${pi + 1}`,
                [px, yLevel + 0.14 * S + railH - 0.04 * S, pz],
                [nx, yLevel + 0.14 * S + railH - 0.04 * S, nz],
                0.036 * S,
                matBrass,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
        postGeo.dispose();

        const lampCapGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        const lampGlowGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
        for (let li = 0; li < 4; li++) {
            const ang = li * Math.PI * 0.5 + Math.PI * 0.25;
            const lx = Math.sin(ang) * (rOuter + 0.02 * S);
            const lz = Math.cos(ang) * (rOuter + 0.02 * S);
            const lCap = makeMesh(`minaret_balcony_${tierIdx}_lamp_${li + 1}`, lampCapGeo, matBrass);
            lCap.position.set(lx, yLevel + 0.14 * S + railH + 0.08 * S, lz);
            const lGlow = makeMesh(`minaret_balcony_${tierIdx}_glow_${li + 1}`, lampGlowGeo, matGlow, false);
            lGlow.position.set(lx, yLevel + 0.14 * S + railH + 0.06 * S, lz);
            animGroup.add(lCap, lGlow);
        }
        lampCapGeo.dispose();
        lampGlowGeo.dispose();
    };

    const balcony1Y = shaftStartY + L.shaftH * (L.balconyTiers >= 2 ? 0.56 : 0.88);
    buildBalconyTier(1, balcony1Y, L.rBalcony1, 8);
    if (L.balconyTiers >= 2) {
        const balcony2Y = shaftStartY + L.shaftH * 0.94;
        buildBalconyTier(2, balcony2Y, L.rBalcony2, 6);
    }

    const lanternStartY = shaftStartY + L.shaftH - 0.03 * S;
    const lanternCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 0.58, 0],
        [L.rLantern * 0.58, L.lanternH],
        [0, L.lanternH]
    ], 10);
    const lanternCore = markNamedPart(makeMesh('minaret_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(0, lanternStartY, 0);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.065 * S, L.lanternH * 0.5],
        [0.082 * S, L.lanternH],
        [0, L.lanternH]
    ], 8);
    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2;
        const col = makeMesh(`minaret_lantern_col_${ci + 1}`, colGeo, matPlaster);
        col.position.set(Math.sin(ang) * L.rLantern, lanternStartY, Math.cos(ang) * L.rLantern);
        animGroup.add(col);
    }
    colGeo.dispose();

    const lanternCapY = lanternStartY + L.lanternH - 0.02 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 1.18, 0],
        [L.rLantern * 1.24, 0.14 * S],
        [L.rDome * 0.96, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    const lanternCap = markNamedPart(makeMesh('minaret_lantern_cornice', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternCapY, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const domeStartY = lanternCapY + 0.20 * S;
    const domeProfile = [
        [0, 0],
        [L.rDome * 0.90, 0],
        [L.rDome * 1.04, L.domeH * 0.26],
        [L.rDome * 0.96, L.domeH * 0.52],
        [L.rDome * 0.62, L.domeH * 0.78],
        [L.rDome * 0.22, L.domeH * 0.93],
        [0, L.domeH]
    ];
    const domeGeo = makeLatheProfile(domeProfile, 18);
    const domeMesh = markNamedPart(makeMesh('minaret_ribbed_dome', domeGeo, matTile));
    domeMesh.position.set(0, domeStartY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const ribPts = [
        [0, 0.04 * S],
        [L.rDome * 0.95, 0.04 * S],
        [L.rDome * 1.07, L.domeH * 0.27],
        [L.rDome * 0.99, L.domeH * 0.52],
        [L.rDome * 0.65, L.domeH * 0.78],
        [L.rDome * 0.24, L.domeH * 0.94],
        [0, L.domeH + 0.02 * S]
    ];
    const ribGeo = makeBeveledExtrude(ribPts, 0.045 * S, 0.01 * S, { cornerRadius: 0.01 * S });
    for (let ri = 0; ri < 8; ri++) {
        const rib = makeMesh(`minaret_dome_rib_${ri + 1}`, ribGeo, matBrass);
        rib.position.set(0, domeStartY, 0);
        rib.rotation.y = (ri / 8) * Math.PI * 2;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const finialStartY = domeStartY + L.domeH - 0.05 * S;
    const alemGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.06 * S, 0.14 * S],
        [0.16 * S, 0.28 * S],
        [0.05 * S, 0.42 * S],
        [0.12 * S, 0.56 * S],
        [0.042 * S, 0.70 * S],
        [0.085 * S, 0.82 * S],
        [0.032 * S, L.finialH * 0.86],
        [0, L.finialH * 0.90]
    ], 12);
    const alemMesh = markNamedPart(makeMesh('minaret_alem_spire', alemGeo, matBrass));
    alemMesh.position.set(0, finialStartY, 0);
    animGroup.add(alemMesh);
    alemGeo.dispose();

    const crescentPts = [
        [0, 0],
        [0.18 * S, 0.06 * S],
        [0.24 * S, 0.22 * S],
        [0.17 * S, 0.36 * S],
        [0.11 * S, 0.26 * S],
        [0.12 * S, 0.14 * S],
        [0, 0.09 * S],
        [-0.12 * S, 0.14 * S],
        [-0.11 * S, 0.26 * S],
        [-0.17 * S, 0.36 * S],
        [-0.24 * S, 0.22 * S],
        [-0.18 * S, 0.06 * S]
    ];
    const crescentGeo = makeBeveledExtrude(crescentPts, 0.055 * S, 0.012 * S, { cornerRadius: 0.01 * S });
    const crescentMesh = markNamedPart(makeMesh('minaret_crescent_finial', crescentGeo, matBrass));
    crescentMesh.position.set(0, finialStartY + L.finialH * 0.80, 0);
    animGroup.add(crescentMesh);
    crescentGeo.dispose();

    if (hasCourtyardAwning) {
        const awnX = L.baseW * 0.5 + 0.44 * S;
        const awnZ = 0.22 * S;
        const awnY = baseStartY + 1.48 * S;
        const awnCanopy = markNamedPart(makeMesh(
            'minaret_bazaar_awning',
            makeRoundedBox(0.96 * S, 0.09 * S, 1.38 * S, 0.025 * S, 2, 2.4),
            matCloth
        ));
        awnCanopy.position.set(awnX, awnY, awnZ);
        awnCanopy.rotation.z = -0.26;
        animGroup.add(awnCanopy);

        const awnTrim = makeMesh(
            'minaret_awning_trim',
            makeRoundedBox(0.10 * S, 0.14 * S, 1.40 * S, 0.02 * S, 1, 2.5),
            matBrass
        );
        awnTrim.position.set(awnX + 0.46 * S, awnY - 0.13 * S, awnZ);
        animGroup.add(awnTrim);

        for (const dz of [-0.56 * S, 0.56 * S]) {
            const zTag = dz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `minaret_awning_post_${zTag}`,
                [awnX + 0.36 * S, L.plinthH - 0.02 * S, awnZ + dz],
                [awnX + 0.36 * S, awnY - 0.12 * S, awnZ + dz],
                0.042 * S,
                matWood,
                { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `minaret_awning_brace_${zTag}`,
                [L.baseW * 0.48, awnY - 0.48 * S, awnZ + dz],
                [awnX + 0.34 * S, awnY - 0.14 * S, awnZ + dz],
                0.032 * S,
                matWood,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const jarGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.24 * S, 0.22 * S],
            [0.21 * S, 0.40 * S],
            [0.11 * S, 0.52 * S],
            [0.14 * S, 0.58 * S],
            [0, 0.58 * S]
        ], 12);
        const jar1 = markNamedPart(makeMesh('minaret_amphora_jar_1', jarGeo, matTerracotta));
        placeOnPlinth(jar1, plinth, { xRatio: 0.72, zRatio: 0.24, margin: 0.28 * S, embed: 0.02 * S });
        jar1.rotation.z = (rand() - 0.5) * 0.06;
        const jar2 = makeMesh('minaret_amphora_jar_2', jarGeo, matTerracotta);
        jar2.scale.set(0.78, 0.76, 0.78);
        placeOnPlinth(jar2, plinth, { xRatio: 0.68, zRatio: -0.06, margin: 0.28 * S, embed: 0.02 * S });
        jar2.rotation.x = (rand() - 0.5) * 0.06;
        animGroup.add(jar1, jar2);
        jarGeo.dispose();

        const lanX = -(L.baseW * 0.48 + 0.46 * S);
        const lanZ = L.baseW * 0.42;
        const lanBracketY = baseStartY + 1.88 * S;
        makeStrutBetween(
            'minaret_side_lantern_arm',
            [-(L.baseW * 0.45), lanBracketY, lanZ],
            [lanX, lanBracketY, lanZ],
            0.032 * S,
            matBrass,
            { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'minaret_side_lantern_chain',
            [lanX, lanBracketY, lanZ],
            [lanX, lanBracketY - 0.28 * S, lanZ],
            0.014 * S,
            matBrass,
            { parent: animGroup, embed: 0.02 * S }
        );
        const lanBodyGeo = makeLatheProfile([
            [0, 0],
            [0.05 * S, 0],
            [0.14 * S, 0.14 * S],
            [0.14 * S, 0.34 * S],
            [0.04 * S, 0.44 * S],
            [0, 0.44 * S]
        ], 8);
        const sideLantern = markNamedPart(makeMesh('minaret_hanging_lantern', lanBodyGeo, matBrass));
        sideLantern.position.set(lanX, lanBracketY - 0.70 * S, lanZ);
        const sideLanternGlow = makeMesh('minaret_hanging_lantern_glow', new THREE.SphereGeometry(0.105 * S, 8, 6), matGlow, false);
        sideLanternGlow.position.set(lanX, lanBracketY - 0.46 * S, lanZ);
        animGroup.add(sideLantern, sideLanternGlow);
        lanBodyGeo.dispose();
    }

    const totalApexY = finialStartY + L.finialH * 1.18;
    addSocket('front_entry', animGroup, [0, L.plinthH + L.stepH, portalZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, totalApexY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, baseStartY + 2.08 * S, L.baseW * 0.48 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_minaret_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.stepH + L.baseH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.48, (L.plinthH + L.stepH + L.baseH) * 0.5, L.plinthD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_minaret_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, shaftStartY + (totalApexY - shaftStartY) * 0.5, 0],
        radius: L.rBalcony1 * 0.92,
        height: Math.max(1.0 * S, totalApexY - shaftStartY),
        axis: 'y',
        layer: 'architecture'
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