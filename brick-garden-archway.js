// Asset: brick_garden_archway | Pack: nature | OpenPoly3D V1.0 Recipe
// Standalone vinyl_chibi brick garden archway with limestone quoins, climbing ivy, roses, and wrought-iron lantern.
// 3-collider walkable passage (left pier, right pier, crown lintel) with plinth-clamped garden details.

export const meta = {
    id: 'brick_garden_archway',
    name: 'Brick Garden Archway',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'garden_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['garden', 'archway', 'brick', 'ivy', 'roses', 'nature', 'courtyard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_rose', options: ['terracotta_rose', 'weathered_ochre', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.6, step: 0.15 },
        hasVinesAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Rose Arch', values: { colorway: 'terracotta_rose', accentColor: '', archSpan: 2.1, hasVinesAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stone Gate', values: { colorway: 'weathered_ochre', accentColor: '', archSpan: 1.7, hasVinesAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Estate Archway', values: { colorway: 'terracotta_rose', accentColor: '', archSpan: 2.6, hasVinesAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Courtyard', values: { colorway: 'mossy_cottage', accentColor: '#FF9E2C', archSpan: 2.25, hasVinesAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Brick Arch', values: { colorway: 'weathered_ochre', accentColor: '#FF9E2C', archSpan: 2.4, hasVinesAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_bench', 'wrought_iron_garden_lantern', 'terracotta_planter_urn', 'cobblestone_garden_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_rose', 'weathered_ochre', 'mossy_cottage'], 'terracotta_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 1.7, 2.6, 2.1);
    const hasVinesAndLantern = options.hasVinesAndLantern !== undefined ? Boolean(options.hasVinesAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasVinesAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_rose: {
            brick: '#B85A42', brickAlt: '#964432', stone: '#CEC5B6', cap: '#8C3F2F',
            turf: '#56A846', foliage: '#3B8C5A', foliageAlt: '#4EA668', bloom: '#E85D78', glow: '#FF9E2C'
        },
        weathered_ochre: {
            brick: '#C48A54', brickAlt: '#A16E3F', stone: '#D5CDBF', cap: '#8B5E34',
            turf: '#62A447', foliage: '#458B4D', foliageAlt: '#5FA65E', bloom: '#F2A341', glow: '#FFAE38'
        },
        mossy_cottage: {
            brick: '#9E5446', brickAlt: '#7C4238', stone: '#B8C0B4', cap: '#6A463B',
            turf: '#4C9A42', foliage: '#2E7849', foliageAlt: '#44945B', bloom: '#E68CB2', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archSpan * S;
    const pierW = 0.68 * S;
    const pierD = 0.72 * S;
    const pierH = 1.92 * S;
    const plinthH = 0.20 * S;
    const pierBaseH = 0.30 * S;
    const impostH = 0.16 * S;
    const archThick = 0.34 * S;
    const rArchInner = spanW * 0.5;
    const rArchMid = rArchInner + archThick * 0.5;
    const rArchOuter = rArchInner + archThick;
    const pierCenterX = rArchInner + pierW * 0.5;
    const totalArchW = spanW + pierW * 2;
    const wingLeftW = 0.54 * S;
    const wingRightW = 0.44 * S;
    const plinthW = totalArchW + wingLeftW + wingRightW + 0.56 * S;
    const plinthD = 2.05 * S;
    const springY = plinthH + pierBaseH + pierH + impostH - 0.04 * S;
    const corniceY = springY + rArchOuter + 0.14 * S;
    const capPitchH = 0.30 * S;
    const capTopY = corniceY + 0.12 * S + capPitchH;

    const L = strictLayout({
        S, spanW, pierW, pierD, pierH, plinthH, pierBaseH, impostH,
        archThick, rArchInner, rArchMid, rArchOuter, pierCenterX, totalArchW,
        wingLeftW, wingRightW, plinthW, plinthD, springY, corniceY, capPitchH, capTopY,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94),
        smooth: clamp(roleProfile.smoothness, 2.3, 2.6, 2.45)
    });

    const matBrick = makeMat('mat_arch_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_arch_brick_alt', 'secondary_trim', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matCap = makeMat('mat_arch_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.58, metalness: 0.05, microKind: 'roof_tiles'
    });
    const matTurf = makeMat('mat_arch_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02
    });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02
    });
    const matFoliageAlt = makeMat('mat_arch_foliage_alt', 'secondary_trim', {
        color: pal.foliageAlt, roughness: 0.70, metalness: 0.02
    });
    const matWood = makeMat('mat_arch_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBloom = makeMat('mat_arch_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.42, metalness: 0.04
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: '#363C45', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_arch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_arch_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#D6CEC0', primaryColor: '#7C6C54', accentColor: '#B85A42'
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_brick) matByName.mat_arch_brick.color.set(p.brick);
        if (matByName.mat_arch_brick_alt) matByName.mat_arch_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_cap) matByName.mat_arch_cap.color.set(p.cap);
        if (matByName.mat_arch_turf) matByName.mat_arch_turf.color.set(p.turf);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_foliage_alt) matByName.mat_arch_foliage_alt.color.set(p.foliageAlt);
        if (matByName.mat_arch_bloom) matByName.mat_arch_bloom.color.set(p.bloom);
        if (matByName.mat_arch_lantern_glow) {
            matByName.mat_arch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_arch_lantern_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Plinth, Turf Bed & Stepping Stones
    const plinthMesh = markNamedPart(makeMesh('arch_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, L.smooth), matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const turfH = 0.05 * S;
    const turfMesh = markNamedPart(makeMesh('arch_garden_turf', makeRoundedBox(L.plinthW - 0.18 * S, turfH, L.plinthD - 0.18 * S, 0.02 * S, 2, 2.4), matTurf));
    turfMesh.position.set(0, L.plinthH + turfH * 0.5 - 0.015 * S, 0);
    animGroup.add(turfMesh);

    const stepSpecs = [
        [0, 0, 0.72 * S, 0.44 * S, 0.02],
        [-0.06 * S, 0.58 * S, 0.64 * S, 0.36 * S, -0.05],
        [0.05 * S, -0.58 * S, 0.66 * S, 0.36 * S, 0.04]
    ];
    for (const [idx, [sx, sz, sw, sd, srot]] of stepSpecs.entries()) {
        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, 0.06 * S, sd, 0.025 * S, 2, 2.35));
        const step = makeMesh(`garden_stepping_stone_${idx + 1}`, stepGeo, matStone);
        step.position.set(sx, L.plinthH + turfH + 0.008 * S, sz);
        step.rotation.y = srot;
        animGroup.add(step);
    }

    // 2. Twin Brick Piers, Stepped Plinths, Quoins & Impost Capitals
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16 * S, L.pierBaseH, L.pierD + 0.16 * S, 0.045 * S, 2, L.smooth));
    const pierShaftGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.05 * S, 2, L.smooth, L.wallTaper);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16 * S, L.impostH, L.pierD + 0.16 * S, 0.04 * S, 2, L.smooth));
    const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.4));
    const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.30 * S, 0.03 * S, 1, 2.4));

    const pierBaseY = L.plinthH + turfH - 0.02 * S;
    const shaftBotY = pierBaseY + L.pierBaseH - 0.02 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const pBase = markNamedPart(makeMesh(`arch_pier_base_${tag}`, pierBaseGeo, matStone));
        pBase.position.set(px, pierBaseY + L.pierBaseH * 0.5, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`arch_pier_shaft_${tag}`, pierShaftGeo, matBrick));
        pShaft.position.set(px, shaftBotY + L.pierH * 0.5, 0);
        animGroup.add(pShaft);

        const pImpost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matStone));
        pImpost.position.set(px, shaftBotY + L.pierH + L.impostH * 0.5 - 0.02 * S, 0);
        animGroup.add(pImpost);

        for (let q = 0; q < 4; q++) {
            const qFrac = (q + 0.5) / 4;
            const qy = shaftBotY + 0.16 * S + qFrac * (L.pierH - 0.32 * S);
            const taperAtQ = 1 - (1 - L.wallTaper) * ((qy - shaftBotY) / L.pierH);
            const isAlt = q % 2 === 0;
            for (const sz of [-1, 1]) {
                const qMesh = makeMesh(
                    `pier_quoin_${tag}_${q + 1}_${sz > 0 ? 'f' : 'b'}`,
                    isAlt ? quoinLongGeo : quoinShortGeo,
                    isAlt ? matBrickAlt : matBrick
                );
                qMesh.position.set(
                    px + sgn * (L.pierW * 0.5 * taperAtQ - 0.06 * S),
                    qy,
                    sz * (L.pierD * 0.5 * taperAtQ - 0.05 * S)
                );
                qMesh.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(qMesh);
            }
        }
    }
    pierBaseGeo.dispose();
    pierShaftGeo.dispose();
    impostGeo.dispose();
    quoinLongGeo.dispose();
    quoinShortGeo.dispose();

    // 3. Semicircular Brick Voussoir Arch Ring & Keystone
    const voussoirCount = 9;
    const archDepth = L.pierD + 0.05 * S;
    const arcStep = Math.PI / voussoirCount;
    const voussoirW = L.rArchMid * arcStep * 1.12;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(voussoirW, L.archThick, archDepth, 0.035 * S, 2, 2.4));

    for (let i = 0; i < voussoirCount; i++) {
        const theta = (i + 0.5) * arcStep;
        if (i === 4) continue;
        const vx = Math.cos(theta) * L.rArchMid;
        const vy = L.springY + Math.sin(theta) * L.rArchMid;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matBrick : matBrickAlt);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = theta - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.archThick + 0.14 * S, archDepth + 0.10 * S, 0.04 * S, 2, 2.45, 1.16));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.springY + L.rArchMid + 0.03 * S, 0);
    animGroup.add(keystone);

    // 4. Recessed Brick Spandrels, Cornice Lintel & Flared Coping Cap
    const spandrelD = L.pierD - 0.08 * S;
    const spandrelTopY = L.corniceY - L.springY;
    const spandrelOuterX = L.totalArchW * 0.5 - 0.04 * S;

    for (const sgn of [-1, 1]) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = sgn > 0
                ? (k / 6) * (Math.PI * 0.44)
                : Math.PI - (k / 6) * (Math.PI * 0.44);
            const rSample = L.rArchOuter - 0.04 * S;
            pts.push([Math.cos(ang) * rSample, Math.sin(ang) * rSample]);
        }
        pts.push([sgn * (L.rArchOuter * 0.18), spandrelTopY]);
        pts.push([sgn * spandrelOuterX, spandrelTopY]);
        pts.push([sgn * spandrelOuterX, -0.02 * S]);
        const spandrelGeo = makeBeveledExtrude(pts, spandrelD, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
        const spandrel = makeMesh(`arch_spandrel_${sgn > 0 ? 'l' : 'r'}`, spandrelGeo, matBrick);
        spandrel.position.set(0, L.springY, 0);
        animGroup.add(spandrel);
    }

    const corniceW = L.totalArchW + 0.24 * S;
    const corniceD = L.pierD + 0.22 * S;
    const cornice = markNamedPart(makeMesh('arch_cornice_lintel', bakeConvexEdgeHighlight(makeRoundedBox(corniceW, 0.18 * S, corniceD, 0.04 * S, 2, L.smooth)), matStone));
    cornice.position.set(0, L.corniceY + 0.05 * S, 0);
    animGroup.add(cornice);

    const capW = corniceW + 0.16 * S;
    const capD = corniceD + 0.18 * S;
    const copingRoof = markNamedPart(makeMesh('arch_coping_cap', makeFlaredRoof(capW, L.capPitchH, capD, 0.10 * S, 0.03 * S, { ridgeAxis: 'x' }), matCap));
    copingRoof.position.set(0, L.corniceY + 0.11 * S, 0);
    animGroup.add(copingRoof);

    const ridgeFinial = makeMesh('arch_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(capW + 0.08 * S, 0.11 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matStone);
    ridgeFinial.position.set(0, L.corniceY + 0.11 * S + L.capPitchH + 0.03 * S, 0);
    animGroup.add(ridgeFinial);

    // Front & back keystone medallions for 4-view polish
    mountSurfaceDecal('arch_keystone_crest_f', keystone, plaqueMat, [0.24 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('arch_keystone_crest_b', keystone, plaqueMat, [0.24 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup });

    // 5. Asymmetric Low Flanking Garden Wing Walls + Terracotta Planter Urn
    const wingLeftX = L.totalArchW * 0.5 + L.wingLeftW * 0.5 - 0.04 * S;
    const wingLeftH = 0.80 * S;
    const wingWallL = markNamedPart(makeMesh('garden_wing_wall_l', makeRoundedBox(L.wingLeftW, wingLeftH, 0.44 * S, 0.04 * S, 2, L.smooth, 0.94), matBrick));
    wingWallL.position.set(wingLeftX, pierBaseY + wingLeftH * 0.5, 0);
    const wingCapL = makeMesh('garden_wing_cap_l', bakeConvexEdgeHighlight(makeRoundedBox(L.wingLeftW + 0.10 * S, 0.10 * S, 0.54 * S, 0.025 * S, 2, 2.45)), matStone);
    wingCapL.position.set(wingLeftX + 0.02 * S, pierBaseY + wingLeftH + 0.04 * S, 0);
    animGroup.add(wingWallL, wingCapL);

    const wingRightX = -(L.totalArchW * 0.5 + L.wingRightW * 0.5 - 0.04 * S);
    const wingRightH = 0.66 * S;
    const wingWallR = markNamedPart(makeMesh('garden_wing_wall_r', makeRoundedBox(L.wingRightW, wingRightH, 0.44 * S, 0.04 * S, 2, L.smooth, 0.94), matBrick));
    wingWallR.position.set(wingRightX, pierBaseY + wingRightH * 0.5, 0);
    const wingCapR = makeMesh('garden_wing_cap_r', bakeConvexEdgeHighlight(makeRoundedBox(L.wingRightW + 0.10 * S, 0.10 * S, 0.54 * S, 0.025 * S, 2, 2.45)), matStone);
    wingCapR.position.set(wingRightX - 0.02 * S, pierBaseY + wingRightH + 0.04 * S, 0);
    animGroup.add(wingWallR, wingCapR);

    // Asymmetric terracotta planter urn on left wing wall
    const urnBaseY = pierBaseY + wingLeftH + 0.08 * S;
    const urnGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.14 * S, 0.06 * S],
        [0.10 * S, 0.12 * S],
        [0.18 * S, 0.24 * S],
        [0.20 * S, 0.34 * S],
        [0.22 * S, 0.38 * S],
        [0.18 * S, 0.39 * S],
        [0, 0.36 * S]
    ], 14);
    const urnMesh = markNamedPart(makeMesh('garden_planter_urn', urnGeo, matCap));
    urnMesh.position.set(wingLeftX + 0.02 * S, urnBaseY, 0);
    animGroup.add(urnMesh);

    const urnBush = makeMesh('planter_foliage_puff', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1, seed: 11 }), matFoliage);
    urnBush.position.set(wingLeftX + 0.02 * S, urnBaseY + 0.44 * S, 0);
    animGroup.add(urnBush);

    // Ground bushes tucked inside plinth corners
    const baseBushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.05, seed: 23 });
    for (const [bi, bx, bz, sc] of [
        [1, L.pierCenterX + 0.28 * S, L.pierD * 0.5 + 0.24 * S, 1.0],
        [2, -(L.pierCenterX + 0.22 * S), -(L.pierD * 0.5 + 0.24 * S), 0.92]
    ]) {
        const b = makeMesh(`garden_corner_shrub_${bi}`, baseBushGeo, bi === 1 ? matFoliage : matFoliageAlt);
        b.position.set(bx, pierBaseY + 0.15 * S * sc, bz);
        b.scale.setScalar(sc);
        animGroup.add(b);
    }
    baseBushGeo.dispose();

    // 6. Optional Climbing Ivy Vines, Blooming Roses & Wrought-Iron Lanterns
    if (hasVinesAndLantern) {
        const vinePts = [
            [L.pierCenterX + L.pierW * 0.38, pierBaseY + 0.12 * S, L.pierD * 0.44],
            [L.pierCenterX + L.pierW * 0.44, shaftBotY + L.pierH * 0.36, L.pierD * 0.46],
            [L.pierCenterX + L.pierW * 0.26, shaftBotY + L.pierH * 0.78, L.pierD * 0.48],
            [L.rArchMid * 0.88, L.springY + L.rArchMid * 0.48, archDepth * 0.48],
            [L.rArchMid * 0.42, L.springY + L.rArchMid * 0.92, archDepth * 0.50],
            [-L.rArchMid * 0.26, L.springY + L.rArchMid * 0.96, archDepth * 0.48],
            [-L.rArchMid * 0.78, L.springY + L.rArchMid * 0.62, archDepth * 0.46]
        ];
        const vineRadii = [0.048 * S, 0.042 * S, 0.038 * S, 0.035 * S, 0.032 * S, 0.026 * S, 0.018 * S];
        const vineStem = markNamedPart(makeMesh('climbing_ivy_vine_main', makeTaperedTube(vinePts, vineRadii, 24, 7), matWood));
        animGroup.add(vineStem);

        const backVinePts = [
            [L.pierCenterX + L.pierW * 0.32, shaftBotY + L.pierH * 0.22, -L.pierD * 0.44],
            [L.pierCenterX + L.pierW * 0.36, shaftBotY + L.pierH * 0.72, -L.pierD * 0.46],
            [L.rArchMid * 0.64, L.springY + L.rArchMid * 0.76, -archDepth * 0.48],
            [0.08 * S, L.springY + L.rArchOuter * 0.96, -archDepth * 0.46]
        ];
        const backVine = makeMesh('climbing_ivy_vine_back', makeTaperedTube(backVinePts, [0.038 * S, 0.032 * S, 0.026 * S, 0.018 * S], 16, 6), matWood);
        animGroup.add(backVine);

        const ivyClusterGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.95, seed: 37 });
        const ivyAnchors = [
            [L.pierCenterX + L.pierW * 0.42, shaftBotY + L.pierH * 0.26, L.pierD * 0.46, 1.05],
            [L.pierCenterX + L.pierW * 0.36, shaftBotY + L.pierH * 0.68, L.pierD * 0.48, 1.15],
            [L.rArchMid * 0.86, L.springY + L.rArchMid * 0.50, archDepth * 0.50, 1.12],
            [L.rArchMid * 0.44, L.springY + L.rArchMid * 0.92, archDepth * 0.52, 1.05],
            [-L.rArchMid * 0.32, L.springY + L.rArchMid * 0.94, archDepth * 0.50, 0.95],
            [-L.rArchMid * 0.76, L.springY + L.rArchMid * 0.60, archDepth * 0.48, 0.88],
            [L.pierCenterX + L.pierW * 0.34, shaftBotY + L.pierH * 0.64, -L.pierD * 0.46, 1.02],
            [L.rArchMid * 0.56, L.springY + L.rArchMid * 0.82, -archDepth * 0.48, 0.96]
        ];
        for (const [ci, [ix, iy, iz, sc]] of ivyAnchors.entries()) {
            const puff = makeMesh(`ivy_cluster_${ci + 1}`, ivyClusterGeo, ci % 2 === 0 ? matFoliage : matFoliageAlt);
            puff.position.set(ix, iy, iz);
            puff.scale.setScalar(sc);
            puff.rotation.set((rand() - 0.5) * 0.3, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.3);
            animGroup.add(puff);
        }
        ivyClusterGeo.dispose();

        const bloomGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 51 });
        const bloomPositions = [
            [L.pierCenterX + L.pierW * 0.48, shaftBotY + L.pierH * 0.32, L.pierD * 0.56],
            [L.pierCenterX + L.pierW * 0.40, shaftBotY + L.pierH * 0.74, L.pierD * 0.58],
            [L.rArchMid * 0.90, L.springY + L.rArchMid * 0.54, archDepth * 0.60],
            [L.rArchMid * 0.48, L.springY + L.rArchMid * 0.98, archDepth * 0.62],
            [-L.rArchMid * 0.30, L.springY + L.rArchMid * 0.98, archDepth * 0.58],
            [wingLeftX + 0.06 * S, urnBaseY + 0.54 * S, 0.12 * S],
            [L.rArchMid * 0.60, L.springY + L.rArchMid * 0.86, -archDepth * 0.58]
        ];
        for (const [ri, [rx, ry, rz]] of bloomPositions.entries()) {
            const rose = makeMesh(`garden_rose_bloom_${ri + 1}`, bloomGeo, matBloom);
            rose.position.set(rx, ry, rz);
            rose.rotation.set(0.3, rand() * Math.PI, 0.2);
            animGroup.add(rose);
        }
        bloomGeo.dispose();

        // Hanging Wrought-Iron Arch Lantern suspended cleanly from keystone soffit
        const crownInnerY = L.springY + L.rArchInner;
        const lanternTopY = crownInnerY - 0.20 * S;
        const lanternH = 0.34 * S;
        const rLantern = 0.13 * S;
        makeStrutBetween('lantern_hang_chain', [0, crownInnerY + 0.04 * S, 0], [0, lanternTopY - 0.02 * S, 0], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 1.18, 0],
            [rLantern * 0.95, 0.05 * S],
            [rLantern * 0.32, 0.11 * S],
            [0, 0.13 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', lanternCapGeo, matIron));
        lanternCap.position.set(0, lanternTopY - 0.10 * S, 0);
        animGroup.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.05 * S],
            [rLantern * 0.45, -0.02 * S],
            [rLantern * 1.05, 0.02 * S],
            [rLantern * 0.88, 0.05 * S],
            [0, 0.05 * S]
        ], 8);
        const lanternBaseY = lanternTopY - lanternH;
        const lanternBase = makeMesh('hanging_lantern_base', lanternBaseGeo, matIron);
        lanternBase.position.set(0, lanternBaseY, 0);
        animGroup.add(lanternBase);

        const lanternCoreGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 0.68, 0.01 * S],
            [rLantern * 0.78, (lanternH - 0.12 * S) * 0.5],
            [rLantern * 0.68, lanternH - 0.13 * S],
            [0, lanternH - 0.12 * S]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', lanternCoreGeo, matLanternGlow, false));
        lanternCore.position.set(0, lanternBaseY + 0.04 * S, 0);
        animGroup.add(lanternCore);

        for (let c = 0; c < 4; c++) {
            const ang = (c + 0.5) * Math.PI * 0.5;
            const cx = Math.cos(ang) * rLantern * 0.92;
            const cz = Math.sin(ang) * rLantern * 0.92;
            makeStrutBetween(
                `lantern_cage_rib_${c + 1}`,
                [cx, lanternBaseY + 0.03 * S, cz],
                [cx * 1.04, lanternTopY - 0.09 * S, cz * 1.04],
                0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S }
            );
        }

        // Low garden path bollard lantern on right wing wall cap (asymmetric counterpart to planter urn)
        const bollardBaseY = pierBaseY + wingRightH + 0.08 * S;
        const bollardPost = makeMesh('wing_bollard_post', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.4), matIron);
        bollardPost.position.set(wingRightX - 0.02 * S, bollardBaseY + 0.11 * S, 0);
        const bollardGlow = makeMesh('wing_bollard_glow', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.5), matLanternGlow, false);
        bollardGlow.position.set(wingRightX - 0.02 * S, bollardBaseY + 0.28 * S, 0);
        const bollardCap = makeMesh('wing_bollard_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.4)), matIron);
        bollardCap.position.set(wingRightX - 0.02 * S, bollardBaseY + 0.37 * S, 0);
        animGroup.add(bollardPost, bollardGlow, bollardCap);
    }

    // 7. Standard Sockets & Walkable 3-Box Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + turfH, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.capTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.pierCenterX, shaftBotY + L.pierH * 0.65, L.pierD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const pierColH = L.springY - L.plinthH;
    addCollider({
        name: 'col_arch_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.pierCenterX + L.wingLeftW * 0.35, L.plinthH + pierColH * 0.5, 0],
        halfExtents: [(L.pierW + L.wingLeftW) * 0.5, pierColH * 0.5, L.pierD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.pierCenterX + L.wingRightW * 0.35), L.plinthH + pierColH * 0.5, 0],
        halfExtents: [(L.pierW + L.wingRightW) * 0.5, pierColH * 0.5, L.pierD * 0.55],
        layer: 'architecture'
    });
    const lintelH = L.capTopY - (L.springY + L.rArchInner);
    addCollider({
        name: 'col_arch_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.springY + L.rArchInner + lintelH * 0.5, 0],
        halfExtents: [L.totalArchW * 0.52, lintelH * 0.5, L.pierD * 0.62],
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