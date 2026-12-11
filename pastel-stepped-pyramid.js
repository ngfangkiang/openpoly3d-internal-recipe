// Asset: pastel_stepped_pyramid | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Monument Valley / vinyl_chibi pastel stepped pyramid diorama with tiered cornices,
// grand front staircase, rear water cascade, optional summit sanctuary, and plinth accents.

export const meta = {
    id: 'pastel_stepped_pyramid',
    name: 'Pastel Stepped Pyramid',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pyramid', 'stepped_pyramid', 'pastel', 'temple', 'monument', 'candy_fairytale', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peach_mint', options: ['peach_mint', 'lavender_butter', 'sakura_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasSanctuaryAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Peach Mint Sanctuary',
            values: { colorway: 'peach_mint', accentColor: '', tierCount: 4, footprintWidth: 5.4, hasSanctuaryAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sakura Altar',
            values: { colorway: 'sakura_sky', accentColor: '', tierCount: 3, footprintWidth: 4.6, hasSanctuaryAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lavender Ziggurat',
            values: { colorway: 'lavender_butter', accentColor: '', tierCount: 5, footprintWidth: 6.2, hasSanctuaryAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Lantern Temple',
            values: { colorway: 'lavender_butter', accentColor: '#00E5FF', tierCount: 4, footprintWidth: 5.4, hasSanctuaryAndLanterns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Open Sun Pyramid',
            values: { colorway: 'sakura_sky', accentColor: '#FF9E2C', tierCount: 5, footprintWidth: 5.0, hasSanctuaryAndLanterns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'pastel_cloud_arch_gate',
        'pastel_crystal_fountain',
        'pastel_floating_observatory',
        'pastel_stepping_stone_bridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeFaceted,
        makeSmoothBlob, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peach_mint', 'lavender_butter', 'sakura_sky'], 'peach_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const footprintWidth = clamp(options.footprintWidth, 4.6, 6.2, 5.4);
    const hasSanctuaryAndLanterns = options.hasSanctuaryAndLanterns !== undefined ? Boolean(options.hasSanctuaryAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, footprintWidth, hasSanctuaryAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        peach_mint: {
            primary: '#F6C8B8',
            secondary: '#BCE3D4',
            plinth: '#FAF0E2',
            steps: '#E89A9A',
            metal: '#E2C078',
            foliage: '#7EC8A0',
            glow: '#FFD27D'
        },
        lavender_butter: {
            primary: '#D8C6F0',
            secondary: '#F8E8B8',
            plinth: '#EFEAF8',
            steps: '#A6B4E8',
            metal: '#E5C57A',
            foliage: '#76C4B8',
            glow: '#00E5FF'
        },
        sakura_sky: {
            primary: '#F7C6D6',
            secondary: '#BFE2F7',
            plinth: '#F7F4F2',
            steps: '#F2B496',
            metal: '#E2B094',
            foliage: '#92CC8C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peach_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = footprintWidth * S;
    const tierH = 0.78 * S;
    const topTierW = Math.max(1.85 * S, baseW * 0.38);
    const tierStepW = (baseW - topTierW) / Math.max(1, tierCount - 1);
    const plinthH = 0.30 * S;
    const summitY = plinthH - 0.02 * S + tierCount * (tierH - 0.02 * S);
    const stairW = Math.min(1.48 * S, topTierW * 0.68);
    const stairFootZ = baseW * 0.5 + 0.56 * S;
    const stairTopZ = topTierW * 0.5 - 0.04 * S;

    const L = strictLayout({
        S,
        tierCount,
        plinthW: baseW + 1.85 * S,
        plinthH,
        plinthD: baseW + 1.85 * S,
        baseW,
        topTierW,
        tierH,
        tierStepW,
        summitY,
        stairW,
        stairFootZ,
        stairTopZ,
        sancW: Math.min(1.56 * S, topTierW * 0.72),
        sancH: 1.24 * S,
        sancD: Math.min(1.44 * S, topTierW * 0.68),
        sancRoofW: Math.min(2.04 * S, topTierW * 0.94),
        sancRoofD: Math.min(1.92 * S, topTierW * 0.88),
        sancRoofH: 0.78 * S,
        rOrb: 0.17 * S
    });

    const matPrimary = makeMat('mat_pyr_primary', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.86,
        metalness: 0.02,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_pyr_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.50,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_pyr_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matSteps = makeMat('mat_pyr_steps', 'primary_surface', {
        color: pal.steps,
        roughness: 0.62,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_pyr_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_pyr_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.82,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matGlow = makeMat('mat_pyr_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peach_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyr_primary) matByName.mat_pyr_primary.color.set(p.primary);
        if (matByName.mat_pyr_secondary) matByName.mat_pyr_secondary.color.set(p.secondary);
        if (matByName.mat_pyr_plinth) matByName.mat_pyr_plinth.color.set(p.plinth);
        if (matByName.mat_pyr_steps) matByName.mat_pyr_steps.color.set(p.steps);
        if (matByName.mat_pyr_metal) matByName.mat_pyr_metal.color.set(p.metal);
        if (matByName.mat_pyr_foliage) matByName.mat_pyr_foliage.color.set(p.foliage);
        if (matByName.mat_pyr_glow) {
            matByName.mat_pyr_glow.color.set(g);
            setDayEmissive(matByName.mat_pyr_glow, g, 0.28);
            setNightEmissive(matByName.mat_pyr_glow, g, 1.55);
        }
    });

    // 1. Rounded Miniature Diorama Plinth
    const plinth = markNamedPart(makeMesh(
        'pyramid_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthLip = makeMesh(
        'pyramid_plinth_trim',
        makeRoundedBox(L.plinthW - 0.18 * S, 0.08 * S, L.plinthD - 0.18 * S, 0.04 * S, 1, 2.5),
        matSecondary
    );
    plinthLip.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(plinthLip);

    // 2. Stepped Pyramid Tiers & Overhanging Pastel Cornices
    const tierMeshes = [];
    for (let i = 0; i < L.tierCount; i++) {
        const tw = L.baseW - i * L.tierStepW;
        const yBot = L.plinthH - 0.02 * S + i * (L.tierH - 0.02 * S);
        const tierMat = i % 2 === 0 ? matPrimary : matSecondary;
        const capMat = i % 2 === 0 ? matSecondary : matPlinth;

        const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, L.tierH, tw, 0.09 * S, 2, 2.45, 0.92));
        const block = markNamedPart(makeMesh(`pyramid_tier_${i + 1}`, blockGeo, tierMat));
        block.position.set(0, yBot + L.tierH * 0.5, 0);
        animGroup.add(block);
        tierMeshes.push({ mesh: block, w: tw, yBot, yTop: yBot + L.tierH });

        const capGeo = makeRoundedBox(tw * 0.92 + 0.16 * S, 0.11 * S, tw * 0.92 + 0.16 * S, 0.04 * S, 1, 2.5);
        const cap = makeMesh(`pyramid_tier_cornice_${i + 1}`, capGeo, capMat);
        cap.position.set(0, yBot + L.tierH - 0.03 * S, 0);
        animGroup.add(cap);

        if (i < 2) {
            const pilW = 0.28 * S;
            const pilGeo = makeRoundedBox(pilW, L.tierH - 0.12 * S, pilW, 0.05 * S, 1, 2.5);
            const cornerOff = tw * 0.48;
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const pil = makeMesh(`tier${i + 1}_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matPlinth);
                    pil.position.set(sx * cornerOff, yBot + L.tierH * 0.48, sz * cornerOff);
                    animGroup.add(pil);
                }
            }
            pilGeo.dispose();
        }
    }

    // 3. Grand Front Staircase (+Z) with Sculpted Balustrades & Individual Treads
    const balThick = 0.22 * S;
    const balHalfX = L.stairW * 0.5 + balThick * 0.5 + 0.015 * S;
    const balPts = [
        [L.stairTopZ - 0.16 * S, L.plinthH - 0.02 * S],
        [L.stairFootZ + 0.14 * S, L.plinthH - 0.02 * S],
        [L.stairFootZ + 0.14 * S, L.plinthH + 0.34 * S],
        [L.stairTopZ + 0.08 * S, L.summitY + 0.22 * S],
        [L.stairTopZ - 0.16 * S, L.summitY + 0.22 * S]
    ];
    const balGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(balPts, balThick, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const newelCapGeo = makeRoundedBox(balThick + 0.08 * S, 0.12 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    const orbGeo = new THREE.SphereGeometry(0.095 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bal = markNamedPart(makeMesh(`pyramid_stair_balustrade_${tag}`, balGeo, matSteps));
        bal.position.set(sgn * balHalfX, 0, 0);
        animGroup.add(bal);

        const capBot = makeMesh(`stair_newel_cap_${tag}`, newelCapGeo, matMetal);
        capBot.position.set(sgn * balHalfX, L.plinthH + 0.36 * S, L.stairFootZ - 0.02 * S);
        animGroup.add(capBot);

        const orbBot = makeMesh(`stair_newel_orb_${tag}`, orbGeo, matGlow, false);
        orbBot.position.set(sgn * balHalfX, L.plinthH + 0.49 * S, L.stairFootZ - 0.02 * S);
        animGroup.add(orbBot);
    }
    balGeo.dispose();
    newelCapGeo.dispose();
    orbGeo.dispose();

    const stepCount = L.tierCount * 3;
    const stepRise = (L.summitY - L.plinthH) / stepCount;
    const stepRun = (L.stairFootZ - L.stairTopZ) / stepCount;
    const treadGeo = makeRoundedBox(L.stairW, stepRise * 1.15, stepRun + 0.22 * S, 0.028 * S, 1, 2.5);
    for (let s = 0; s < stepCount; s++) {
        const sy = L.plinthH + (s + 0.5) * stepRise;
        const sz = L.stairFootZ - (s + 0.5) * stepRun - 0.04 * S;
        const tread = makeMesh(`pyramid_stair_tread_${s + 1}`, treadGeo, s % 2 === 0 ? matPlinth : matSecondary);
        tread.position.set(0, sy, sz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    // 4. Rear (-Z) Ceremonial Water Cascade & Relief Panels (Back-3/4 Polish)
    const rearTier1 = tierMeshes[0];
    const rearRecess = markNamedPart(makeMesh(
        'pyramid_rear_cascade_frame',
        makeRecessedPanel(1.36 * S, L.tierH * 0.86, 0.24 * S, 0.14 * S, 0.14 * S, 0.025 * S),
        matPlinth
    ));
    rearRecess.position.set(0, rearTier1.yBot + L.tierH * 0.44, -(rearTier1.w * 0.48 + 0.04 * S));
    rearRecess.rotation.y = Math.PI;
    animGroup.add(rearRecess);

    const rearGlowStrip = makeMesh(
        'pyramid_rear_cascade_glow',
        makeRoundedBox(0.76 * S, L.tierH * 0.58, 0.06 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    rearGlowStrip.position.set(0, rearTier1.yBot + L.tierH * 0.44, -(rearTier1.w * 0.48 + 0.08 * S));
    animGroup.add(rearGlowStrip);

    const rearBasin = makeMesh(
        'pyramid_rear_pool_basin',
        makeRoundedBox(1.85 * S, 0.22 * S, 0.72 * S, 0.05 * S, 2, 2.5),
        matSecondary
    );
    rearBasin.position.set(0, L.plinthH + 0.09 * S, -(rearTier1.w * 0.5 + 0.34 * S));
    animGroup.add(rearBasin);

    const rearWater = makeMesh(
        'pyramid_rear_pool_water',
        makeRoundedBox(1.52 * S, 0.06 * S, 0.46 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    rearWater.position.set(0, L.plinthH + 0.19 * S, -(rearTier1.w * 0.5 + 0.34 * S));
    animGroup.add(rearWater);

    // 5. 512px Civilization Motif Decals (Front & Rear Focal Anchors)
    const motifMat = makeCanvasDecal('mat_pyr_motif_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.steps,
            primaryColor: pal.metal,
            accentColor: pal.plinth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    const rearTopTier = tierMeshes[L.tierCount - 1];
    mountSurfaceDecal('pyramid_rear_medallion', rearTopTier.mesh, motifMat, [0.56 * S, 0.56 * S], {
        face: '-z',
        offsetUV: [0, 0],
        surfaceOffset: 0.014 * S,
        parent: animGroup
    });

    // 6. Summit Dais + Conditional Sanctuary Pavilion OR Open Sun-Altar
    const daisW = L.topTierW * 0.84;
    const daisH = 0.20 * S;
    const dais = markNamedPart(makeMesh(
        'pyramid_summit_dais',
        makeRoundedBox(daisW, daisH, daisW, 0.05 * S, 2, 2.45),
        matPlinth
    ));
    dais.position.set(0, L.summitY + daisH * 0.5 - 0.01 * S, 0);
    animGroup.add(dais);

    const daisTopY = L.summitY + daisH - 0.01 * S;
    let roofMountY = daisTopY + 1.05 * S;

    if (hasSanctuaryAndLanterns) {
        const sancBody = markNamedPart(makeMesh(
            'pyramid_summit_sanctuary',
            bakeConvexEdgeHighlight(makeRoundedBox(L.sancW, L.sancH, L.sancD, 0.07 * S, 2, 2.45, 0.93)),
            matPrimary
        ));
        sancBody.position.set(0, daisTopY + L.sancH * 0.5 - 0.02 * S, 0);
        animGroup.add(sancBody);

        const sancDoor = markNamedPart(makeMesh(
            'sanctuary_front_portal',
            makeRecessedPanel(0.68 * S, 0.86 * S, 0.24 * S, 0.09 * S, 0.18 * S, 0.02 * S),
            matSteps
        ));
        sancDoor.position.set(0, daisTopY + 0.43 * S, L.sancD * 0.5 + 0.02 * S);
        animGroup.add(sancDoor);

        const doorGlow = makeMesh(
            'sanctuary_portal_glow',
            makeRoundedBox(0.42 * S, 0.62 * S, 0.05 * S, 0.015 * S, 1, 2.5),
            matGlow,
            false
        );
        doorGlow.position.set(0, daisTopY + 0.43 * S, L.sancD * 0.5 - 0.01 * S);
        animGroup.add(doorGlow);

        mountSurfaceDecal('sanctuary_lintel_crest', sancDoor, motifMat, [0.34 * S, 0.34 * S], {
            face: '+z',
            offsetUV: [0, 0.28 * S],
            surfaceOffset: 0.012 * S,
            parent: animGroup
        });

        const roofBaseY = daisTopY + L.sancH - 0.05 * S;
        const roofMesh = markNamedPart(makeMesh(
            'sanctuary_flared_roof',
            makeFlaredRoof(L.sancRoofW, L.sancRoofH, L.sancRoofD, 0.11 * S, 0.08 * S, { ridgeAxis: 'x' }),
            matSecondary
        ));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const gHalfD = L.sancD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.sancW * 0.46, gz, L.sancRoofW, L.sancRoofH, L.sancRoofD, 0.08 * S, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const gable = makeMesh(`sanctuary_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlinth);
            gable.position.set(sgn * (L.sancW * 0.44), roofBaseY, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh(
            'sanctuary_ridge_beam',
            makeRoundedBox(L.sancRoofW + 0.08 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5),
            matMetal
        );
        ridgeBeam.position.set(0, roofBaseY + L.sancRoofH + 0.03 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0.06 * S, 0.24 * S], [0.09 * S, 0.36 * S], [0, 0.48 * S]
        ], 12);
        const finial = markNamedPart(makeMesh('sanctuary_roof_finial', finialGeo, matMetal));
        finial.position.set(0, roofBaseY + L.sancRoofH + 0.08 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();

        const summitOrb = makeMesh('sanctuary_summit_orb', new THREE.SphereGeometry(L.rOrb, 12, 10), matGlow, false);
        summitOrb.position.set(0, roofBaseY + L.sancRoofH + 0.66 * S, 0);
        animGroup.add(summitOrb);

        roofMountY = roofBaseY + L.sancRoofH + 0.88 * S;

        // Corner Obelisk Lanterns clamped inside Plinth
        const lantPostGeo = makeRoundedBox(0.32 * S, 0.92 * S, 0.32 * S, 0.05 * S, 1, 2.5, 0.84);
        const lantCapGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5);
        const lantCoreGeo = makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.03 * S, 1, 2.5);
        for (const [li, rx, rz] of [
            [1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]
        ]) {
            const post = makeMesh(`plinth_lantern_post_${li}`, lantPostGeo, matPlinth);
            placeOnPlinth(post, plinth, { xRatio: rx, zRatio: rz, margin: 0.28 * S, embed: 0.03 * S });
            animGroup.add(post);

            const core = makeMesh(`plinth_lantern_core_${li}`, lantCoreGeo, matGlow, false);
            core.position.set(post.position.x, post.position.y + 0.56 * S, post.position.z);
            animGroup.add(core);

            const lCap = makeMesh(`plinth_lantern_cap_${li}`, lantCapGeo, matMetal);
            lCap.position.set(post.position.x, post.position.y + 0.74 * S, post.position.z);
            animGroup.add(lCap);
        }
        lantPostGeo.dispose();
        lantCapGeo.dispose();
        lantCoreGeo.dispose();

        // Hero Asymmetry (+X Side Pastel Arch Pergola, -X Side Twin-Chain Hanging Crest Banner)
        const archX = L.baseW * 0.5 + 0.48 * S;
        const archColGeo = makeRoundedBox(0.20 * S, 1.18 * S, 0.20 * S, 0.04 * S, 1, 2.5);
        for (const dz of [-0.42 * S, 0.42 * S]) {
            const col = makeMesh(`side_pergola_col_${dz > 0 ? 'f' : 'b'}`, archColGeo, matPlinth);
            col.position.set(archX, L.plinthH + 0.56 * S, dz);
            animGroup.add(col);
        }
        archColGeo.dispose();
        const archBeam = markNamedPart(makeMesh(
            'side_pergola_lintel',
            makeRoundedBox(0.32 * S, 0.18 * S, 1.24 * S, 0.04 * S, 2, 2.5),
            matSteps
        ));
        archBeam.position.set(archX, L.plinthH + 1.18 * S, 0);
        animGroup.add(archBeam);

        const bannerX = -(L.baseW * 0.5 + 0.48 * S);
        const bannerPost = makeMesh('side_banner_post', makeRoundedBox(0.18 * S, 1.52 * S, 0.18 * S, 0.03 * S, 1, 2.5), matPlinth);
        bannerPost.position.set(bannerX, L.plinthH + 0.73 * S, 0.28 * S);
        animGroup.add(bannerPost);

        makeStrutBetween('side_banner_arm', [bannerX, L.plinthH + 1.42 * S, 0.28 * S], [bannerX, L.plinthH + 1.42 * S, -0.34 * S], 0.028 * S, matMetal, { parent: animGroup, embed: 0.025 * S });
        const signBoard = markNamedPart(makeMesh('side_banner_plaque', makeRoundedBox(0.08 * S, 0.48 * S, 0.46 * S, 0.02 * S, 1, 2.5), matSecondary));
        signBoard.position.set(bannerX, L.plinthH + 1.02 * S, -0.06 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`side_banner_chain_${dz > 0 ? 'f' : 'b'}`, [bannerX, L.plinthH + 1.42 * S, -0.06 * S + dz], [bannerX, L.plinthH + 1.24 * S, -0.06 * S + dz], 0.012 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        }
    } else {
        const altarPed = markNamedPart(makeMesh(
            'pyramid_sun_altar_pedestal',
            makeRoundedBox(0.76 * S, 0.46 * S, 0.76 * S, 0.06 * S, 2, 2.5, 0.85),
            matSteps
        ));
        altarPed.position.set(0, daisTopY + 0.22 * S, 0);
        animGroup.add(altarPed);

        const altarRing = makeMesh('pyramid_sun_altar_ring', makeRoundedBox(0.84 * S, 0.10 * S, 0.84 * S, 0.03 * S, 1, 2.5), matMetal);
        altarRing.position.set(0, daisTopY + 0.46 * S, 0);
        animGroup.add(altarRing);

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.32 * S, 0)));
        const crystal = markNamedPart(makeMesh('pyramid_summit_crystal', crystalGeo, matGlow, false));
        crystal.scale.set(0.85, 1.45, 0.85);
        crystal.position.set(0, daisTopY + 0.88 * S, 0);
        animGroup.add(crystal);
        crystalGeo.dispose();

        roofMountY = daisTopY + 1.42 * S;
    }

    // 7. Pastel Cloud-Puff Vinyl Bushes seated cleanly inside Plinth
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.12 });
    for (const [bi, bx, bz, bScale] of [
        [1, L.stairW * 0.5 + 0.72 * S, L.baseW * 0.5 + 0.36 * S, 1.05],
        [2, -(L.stairW * 0.5 + 0.78 * S), L.baseW * 0.5 + 0.32 * S, 0.92],
        [3, L.baseW * 0.5 + 0.44 * S, -0.78 * S, 1.12]
    ]) {
        const bush = makeMesh(`pyramid_cloud_bush_${bi}`, bushGeo, matFoliage);
        bush.scale.setScalar(bScale);
        bush.position.set(bx, L.plinthH + 0.17 * S * bScale, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.stairFootZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const lowerH = L.plinthH + L.tierH * 2;
    addCollider({
        name: 'col_pyramid_lower',
        type: 'box',
        parentNode: animGroup,
        center: [0, lowerH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, lowerH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const upperH = Math.max(0.8 * S, roofMountY - lowerH);
    addCollider({
        name: 'col_pyramid_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, lowerH + upperH * 0.5, 0],
        halfExtents: [L.baseW * 0.34, upperH * 0.5, L.baseW * 0.34],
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