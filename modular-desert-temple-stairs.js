// Asset: modular_desert_temple_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked desert temple staircase with stepped balustrades, hieroglyph reliefs, and lotus braziers.

export const meta = {
    id: 'modular_desert_temple_stairs',
    name: 'Modular Desert Temple Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_stairs', 'temple_architecture'],
    sceneTags: ['desert', 'temple', 'stairs', 'modular', 'sandstone', 'ancient', 'egyptian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sandstone', options: ['golden_sandstone', 'sunbleached_limestone', 'obsidian_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasBalustrades: { type: 'boolean', group: 'structure', default: true },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Temple Stairs', values: { colorway: 'golden_sandstone', accentColor: '', stairHeight: 1.5, stepCount: 6, hasBalustrades: true, hasBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Open Steps', values: { colorway: 'sunbleached_limestone', accentColor: '', stairHeight: 1.0, stepCount: 4, hasBalustrades: false, hasBraziers: false, nightMode: false } },
        grand_max: { label: 'Grand Sanctum Ascent', values: { colorway: 'golden_sandstone', accentColor: '#FF9E2C', stairHeight: 2.0, stepCount: 8, hasBalustrades: true, hasBraziers: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Torchlit Night', values: { colorway: 'obsidian_oasis', accentColor: '#00E5FF', stairHeight: 1.75, stepCount: 7, hasBalustrades: true, hasBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Limestone Brazier Steps', values: { colorway: 'sunbleached_limestone', accentColor: '#FF9E2C', stairHeight: 1.25, stepCount: 5, hasBalustrades: false, hasBraziers: true, nightMode: false } }
    },
    relatedAssets: ['modular_desert_temple_wall', 'modular_desert_temple_arch_gate', 'desert_temple_obelisk_brazier', 'desert_temple_sarcophagus_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sandstone', 'sunbleached_limestone', 'obsidian_oasis'], 'golden_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const hasBalustrades = options.hasBalustrades !== undefined ? Boolean(options.hasBalustrades) : true;
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, hasBalustrades, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sandstone: {
            stone: '#D6B07A', trim: '#A9814F', dark: '#6E5338',
            gold: '#D4A24C', inlay: '#246B9E', flame: '#FF9E2C'
        },
        sunbleached_limestone: {
            stone: '#E4D6BE', trim: '#BDA988', dark: '#7D6F5A',
            gold: '#C99B49', inlay: '#2D8A7B', flame: '#FF8A2B'
        },
        obsidian_oasis: {
            stone: '#5D5652', trim: '#3F3A38', dark: '#292628',
            gold: '#D9A74A', inlay: '#1E8FA8', flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        hasBalustrades,
        hasBraziers,
        rearWallD: 0.24,
        landingD: 0.56,
        runD: 1.44,
        stepH: stairHeight / stepCount,
        stepD: 1.44 / stepCount,
        treadThick: Math.min(0.064, (stairHeight / stepCount) * 0.34),
        nosingOverhang: 0.022,
        balW: 0.24,
        innerW: hasBalustrades ? (2.0 - 0.48) : 2.0,
        dadoH: Math.min(0.32, stairHeight * 0.24),
        corniceH: 0.12,
        parapetBoost: 0.44
    });

    const matSandstone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.stairH + L.parapetBoost]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.stairH + L.parapetBoost]
    });
    const matDarkStone = makeMat('mat_temple_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.stairH + L.parapetBoost]
    });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInlay = makeMat('mat_temple_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.5
    });
    const matFlame = makeMat('mat_temple_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matDecalHieroglyph = makeCanvasDecal('mat_decal_hieroglyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.gold, accentColor: pal.inlay
        });
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.14 });

    const matDecalSunburst = makeCanvasDecal('mat_decal_sunburst', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.dark, primaryColor: pal.gold, accentColor: pal.inlay
        });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.26, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_dark) matByName.mat_temple_dark.color.set(p.dark);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_inlay) matByName.mat_temple_inlay.color.set(p.inlay);
        if (matByName.mat_temple_flame) {
            matByName.mat_temple_flame.color.set(f);
            setDayEmissive(matByName.mat_temple_flame, f, 0.35);
            setNightEmissive(matByName.mat_temple_flame, f, 1.6);
        }
    });

    const zRearFace = -L.tileD * 0.5;
    const zRearInner = zRearFace + L.rearWallD;
    const zLandingFront = zRearFace + L.landingD;

    // 1. Rear Temple Retaining Wall (exact 2.000m flush X mating)
    const rearWall = markNamedPart(makeMesh(
        'temple_rear_wall',
        makeRoundedBox(L.tileW, L.stairH, L.rearWallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSandstone
    ));
    rearWall.position.set(0, L.stairH * 0.5, zRearFace + L.rearWallD * 0.5);
    animGroup.add(rearWall);

    const rearDado = markNamedPart(makeMesh(
        'temple_rear_dado',
        makeRoundedBox(L.tileW - 0.016, L.dadoH, 0.032, 0.008, 1, 2.5),
        matTrim
    ));
    rearDado.position.set(0, L.dadoH * 0.5, zRearFace - 0.012);
    animGroup.add(rearDado);

    const rearCornice = markNamedPart(makeMesh(
        'temple_rear_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.012, L.corniceH, 0.044, 0.010, 1, 2.5)),
        matTrim
    ));
    rearCornice.position.set(0, L.stairH - L.corniceH * 0.5, zRearFace - 0.016);
    animGroup.add(rearCornice);

    const nicheH = Math.max(0.42, L.stairH - L.dadoH - L.corniceH - 0.16);
    const rearNiche = markNamedPart(makeMesh(
        'temple_rear_niche',
        makeRecessedPanel(0.86, nicheH, 0.14, 0.08, 0.09, 0.010, { face: '-z' }),
        matTrim
    ));
    rearNiche.position.set(0, L.dadoH + nicheH * 0.5 + 0.06, zRearFace - 0.056);
    animGroup.add(rearNiche);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.075], [0.09, 0.075], [0.06, -0.075], [-0.06, -0.075]],
        0.055, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('temple_rear_keystone', keystoneGeo, matGold));
    rearKeystone.position.set(0, L.dadoH + nicheH + 0.06, zRearFace - 0.042);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('decal_rear_hieroglyph', rearNiche, matDecalHieroglyph, [0.56, Math.min(0.44, nicheH * 0.66)], {
        face: '-z', insideRecess: true, recessDepth: 0.09, surfaceOffset: 0.0045
    });

    // 2. Stepped Sandstone Core, Beveled Overhanging Treads & Lapis/Gold Runner Inlays
    const stepFlatOpts = L.hasBalustrades ? { segments: 1, smoothness: 2.4 } : { segments: 1, smoothness: 2.4, flatAxes: ['x'] };
    const runnerW = Math.min(0.68, L.innerW * 0.44);

    for (let i = 0; i < L.stepCount; i++) {
        const yBot = i * L.stepH;
        const yTop = (i + 1) * L.stepH;
        const riserH = L.stepH - L.treadThick;
        const zFront = L.tileD * 0.5 - i * L.stepD;
        const riserDepth = zFront - zRearInner;

        const riserGeo = makeRoundedBox(L.innerW, riserH, riserDepth, 0.008, stepFlatOpts);
        const riserMesh = makeMesh(`stair_riser_${i + 1}`, riserGeo, i % 2 === 0 ? matSandstone : matTrim);
        riserMesh.position.set(0, yBot + riserH * 0.5, zRearInner + riserDepth * 0.5);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const overhang = i === 0 ? 0.0 : L.nosingOverhang;
        const zTreadFront = zFront + overhang;
        const zTreadBack = (i === L.stepCount - 1) ? zLandingFront : (zFront - L.stepD - 0.008);
        const treadDepth = zTreadFront - zTreadBack;

        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.treadThick, treadDepth, 0.010, stepFlatOpts));
        const treadMesh = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matSandstone));
        treadMesh.position.set(0, yTop - L.treadThick * 0.5, zTreadBack + treadDepth * 0.5);
        animGroup.add(treadMesh);
        treadGeo.dispose();

        const inlayDepth = Math.max(0.06, L.stepD * 0.54);
        const inlayGeo = makeRoundedBox(runnerW, 0.010, inlayDepth, 0.003, 1, 2.5);
        const inlayMesh = makeMesh(`stair_runner_inlay_${i + 1}`, inlayGeo, i % 2 === 0 ? matInlay : matGold);
        inlayMesh.position.set(0, yTop + 0.004, zFront - L.stepD * 0.48);
        animGroup.add(inlayMesh);
        inlayGeo.dispose();
    }

    // 3. Upper Temple Landing Deck, Border Trim & Sunburst Mosaic Medallion
    const landingCapD = zLandingFront - zRearInner;
    const landingDeck = markNamedPart(makeMesh(
        'temple_upper_landing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.treadThick, landingCapD, 0.010, stepFlatOpts)),
        matSandstone
    ));
    landingDeck.position.set(0, L.stairH - L.treadThick * 0.5, zRearInner + landingCapD * 0.5);
    animGroup.add(landingDeck);

    const landingFrameW = Math.min(L.innerW - 0.14, 1.24);
    const landingFrame = markNamedPart(makeMesh(
        'temple_landing_mosaic_plinth',
        makeRoundedBox(landingFrameW, 0.014, landingCapD - 0.06, 0.004, 1, 2.5),
        matDarkStone
    ));
    landingFrame.position.set(0, L.stairH + 0.006, zRearInner + landingCapD * 0.5);
    animGroup.add(landingFrame);

    const rMedallion = Math.min(landingCapD * 0.38, 0.13);
    const medallionGeo = new THREE.CylinderGeometry(rMedallion, rMedallion + 0.012, 0.012, 16);
    const medallionBase = markNamedPart(makeMesh('temple_sunburst_medallion', medallionGeo, matGold));
    medallionBase.position.set(0, L.stairH + 0.016, zRearInner + landingCapD * 0.5);
    animGroup.add(medallionBase);
    medallionGeo.dispose();

    mountSurfaceDecal('decal_landing_sunburst', medallionBase, matDecalSunburst, [rMedallion * 1.76, rMedallion * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const borderTrimGeo = makeRoundedBox(0.06, 0.016, landingCapD - 0.04, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bTrim = makeMesh(`landing_border_trim_${tag}`, borderTrimGeo, matGold);
        bTrim.position.set(sgn * (landingFrameW * 0.5 - 0.03), L.stairH + 0.012, zRearInner + landingCapD * 0.5);
        animGroup.add(bTrim);
    }
    borderTrimGeo.dispose();

    // 4. Deterministic Weathered Ashlar Relief Blocks (anti-repetition masonry detail)
    const reliefGeo = makeRoundedBox(0.16, 0.065, 0.018, 0.005, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const sgn = i % 2 === 0 ? -1 : 1;
        const stepIdx = Math.min(L.stepCount - 1, i);
        const yR = (stepIdx + 0.45) * L.stepH;
        const zR = L.tileD * 0.5 - stepIdx * L.stepD + 0.006;
        const xR = sgn * (L.innerW * 0.34 + (rand() - 0.5) * 0.06);
        const block = makeMesh(`temple_ashlar_relief_${i + 1}`, reliefGeo, matDarkStone);
        block.position.set(xR, yR, zR);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    reliefGeo.dispose();

    // 5. Optional Stepped Temple Balustrades (flush x = ±1.000m outer plinths, inset caps & piers)
    const frontPlinthY = Math.max(0.46, L.stepH * 2.2);
    const upperPierTopY = L.stairH + L.parapetBoost;
    const frontPlinthZ = L.tileD * 0.5 - 0.16;
    const upperPierZ = zRearInner + 0.16;

    if (L.hasBalustrades) {
        const balRunD = L.tileD - L.rearWallD;
        const basePlinthH = Math.min(0.26, L.stepH * 1.15);
        const basePlinthGeo = makeRoundedBox(L.balW, basePlinthH, balRunD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

        const parapetPts = [
            [zRearInner, basePlinthH],
            [L.tileD * 0.5, basePlinthH],
            [L.tileD * 0.5, frontPlinthY],
            [L.tileD * 0.5 - 0.30, frontPlinthY],
            [zLandingFront, L.stairH + 0.30],
            [zRearInner, L.stairH + 0.30]
        ];
        const parapetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(parapetPts, L.balW - 0.028, 0.008, {
            axis: 'x', cornerRadius: 0.012
        }));

        const frontPierGeo = makeRoundedBox(L.balW - 0.020, frontPlinthY + 0.14, 0.30, 0.010, 1, 2.5);
        const frontCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.balW - 0.012, 0.068, 0.33, 0.012, 1, 2.4));
        const upperPierGeo = makeRoundedBox(L.balW - 0.020, upperPierTopY - basePlinthH, 0.30, 0.010, 1, 2.5);
        const upperCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.balW - 0.012, 0.072, 0.33, 0.012, 1, 2.4));
        const copingBarLen = Math.hypot(L.runD - 0.28, (L.stairH + 0.30) - frontPlinthY);
        const copingPitch = Math.atan2((L.stairH + 0.30) - frontPlinthY, L.runD - 0.28);
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.balW - 0.018, 0.056, copingBarLen, 0.010, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xCenter = sgn * (L.tileW * 0.5 - L.balW * 0.5);
            const xInsetCenter = sgn * (L.tileW * 0.5 - L.balW * 0.5 - 0.008);

            const bPlinth = markNamedPart(makeMesh(`balustrade_plinth_${tag}`, basePlinthGeo, matTrim));
            bPlinth.position.set(xCenter, basePlinthH * 0.5, zRearInner + balRunD * 0.5);
            animGroup.add(bPlinth);

            const parapet = markNamedPart(makeMesh(`balustrade_parapet_${tag}`, parapetGeo, matSandstone));
            parapet.position.set(xInsetCenter, 0, 0);
            animGroup.add(parapet);

            const frontPier = markNamedPart(makeMesh(`balustrade_front_pier_${tag}`, frontPierGeo, matTrim));
            frontPier.position.set(xInsetCenter, (frontPlinthY + 0.14) * 0.5, frontPlinthZ);
            animGroup.add(frontPier);

            const frontCap = makeMesh(`balustrade_front_cap_${tag}`, frontCapGeo, matGold);
            frontCap.position.set(xInsetCenter, frontPlinthY + 0.14 + 0.030, frontPlinthZ);
            animGroup.add(frontCap);

            const upperPier = markNamedPart(makeMesh(`balustrade_upper_pier_${tag}`, upperPierGeo, matTrim));
            upperPier.position.set(xInsetCenter, basePlinthH + (upperPierTopY - basePlinthH) * 0.5, upperPierZ);
            animGroup.add(upperPier);

            const upperCap = makeMesh(`balustrade_upper_cap_${tag}`, upperCapGeo, matGold);
            upperCap.position.set(xInsetCenter, upperPierTopY + 0.032, upperPierZ);
            animGroup.add(upperCap);

            const coping = makeMesh(`balustrade_coping_${tag}`, copingGeo, matTrim);
            coping.position.set(
                xInsetCenter,
                (frontPlinthY + L.stairH + 0.30) * 0.5 + 0.024,
                (L.tileD * 0.5 - 0.30 + zLandingFront) * 0.5
            );
            coping.rotation.x = copingPitch;
            animGroup.add(coping);

            mountSurfaceDecal(`decal_pier_front_${tag}`, frontPier, matDecalHieroglyph, [0.14, Math.min(0.28, frontPlinthY * 0.55)], {
                face: '+z', surfaceOffset: 0.0045
            });
        }

        basePlinthGeo.dispose();
        parapetGeo.dispose();
        frontPierGeo.dispose();
        frontCapGeo.dispose();
        upperPierGeo.dispose();
        upperCapGeo.dispose();
        copingGeo.dispose();
    }

    // 6. Optional Twin Golden Temple Lotus Braziers
    if (L.hasBraziers) {
        const bowlProfile = [
            [0.0, 0.0], [0.072, 0.0], [0.068, 0.028], [0.044, 0.056],
            [0.052, 0.095], [0.105, 0.145], [0.118, 0.178], [0.092, 0.184],
            [0.078, 0.148], [0.0, 0.136]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 14);
        const emberGeo = makeFaceted(new THREE.SphereGeometry(0.078, 8, 6));
        emberGeo.scale(1.0, 0.42, 1.0);
        const flameOuterGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        flameOuterGeo.scale(0.82, 1.48, 0.82);
        const flameInnerGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        flameInnerGeo.scale(0.75, 1.35, 0.75);
        const standGeo = makeRoundedBox(0.20, 0.14, 0.20, 0.010, 1, 2.5);

        const brazierX = L.hasBalustrades ? (L.tileW * 0.5 - L.balW * 0.5 - 0.008) : 0.82;
        const brazierZ = L.hasBalustrades ? frontPlinthZ : (L.tileD * 0.5 - 0.18);
        const brazierBaseY = L.hasBalustrades ? (frontPlinthY + 0.196) : (L.stepH + 0.132);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            if (!L.hasBalustrades) {
                const stand = makeMesh(`brazier_stand_${tag}`, standGeo, matTrim);
                stand.position.set(sgn * brazierX, L.stepH + 0.062, brazierZ);
                animGroup.add(stand);
            }
            const bowl = markNamedPart(makeMesh(`temple_brazier_bowl_${tag}`, bowlGeo, matGold));
            bowl.position.set(sgn * brazierX, brazierBaseY, brazierZ);
            animGroup.add(bowl);

            const ember = makeMesh(`temple_brazier_ember_${tag}`, emberGeo, matDarkStone);
            ember.position.set(sgn * brazierX, brazierBaseY + 0.148, brazierZ);
            animGroup.add(ember);

            const flameOuter = markNamedPart(makeMesh(`temple_brazier_flame_${tag}`, flameOuterGeo, matFlame, false));
            flameOuter.position.set(sgn * brazierX, brazierBaseY + 0.235, brazierZ);
            animGroup.add(flameOuter);

            const flameInner = makeMesh(`temple_brazier_core_${tag}`, flameInnerGeo, matFlame, false);
            flameInner.position.set(sgn * brazierX, brazierBaseY + 0.275, brazierZ);
            flameInner.rotation.y = Math.PI * 0.25;
            animGroup.add(flameInner);
        }

        bowlGeo.dispose();
        emberGeo.dispose();
        flameOuterGeo.dispose();
        flameInnerGeo.dispose();
        standGeo.dispose();
    }

    // 7. Standard 2.0m Modular Sockets & Sloped OBB Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.stairH, zRearInner + landingCapD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampPitch = Math.atan2(L.stairH, L.runD);
    const rampLen = Math.hypot(L.runD, L.stairH);
    addCollider({
        name: 'col_stair_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.08, (L.tileD * 0.5 + zLandingFront) * 0.5],
        rot: [rampPitch, 0, 0],
        halfExtents: [L.innerW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_upper_landing', type: 'box', parentNode: animGroup,
        center: [0, L.stairH * 0.5, zRearFace + L.landingD * 0.5],
        halfExtents: [L.tileW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    if (L.hasBalustrades) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_balustrade_${tag}`, type: 'box', parentNode: animGroup,
                center: [sgn * (L.tileW * 0.5 - L.balW * 0.5), (L.stairH + L.parapetBoost) * 0.5, 0],
                halfExtents: [L.balW * 0.5, (L.stairH + L.parapetBoost) * 0.5, L.tileD * 0.5],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}