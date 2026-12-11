// Asset: carved_stone_balustrade | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular carved stone balustrade with turned balusters, recessed pier reliefs, and optional urn/lantern finials.
export const meta = {
    id: 'carved_stone_balustrade',
    name: 'Carved Stone Balustrade',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balustrade_barrier', 'tiling_railing'],
    sceneTags: ['balustrade', 'stone', 'carved', 'railing', 'fence', 'modular', 'classical', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_ivory', options: ['limestone_ivory', 'slate_castle', 'mossy_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        balusterCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        finialStyle: { type: 'select', group: 'structure', default: 'orb_urn', options: ['none', 'orb_urn', 'lantern_post'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classical Limestone Urn',
            values: { colorway: 'limestone_ivory', accentColor: '', railHeight: 1.04, balusterCount: 5, finialStyle: 'orb_urn', nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Castle Rail',
            values: { colorway: 'slate_castle', accentColor: '', railHeight: 0.90, balusterCount: 4, finialStyle: 'none', nightMode: false }
        },
        grand_max: {
            label: 'Grand Estate Lanterns',
            values: { colorway: 'limestone_ivory', accentColor: '', railHeight: 1.20, balusterCount: 7, finialStyle: 'lantern_post', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Terrace Night',
            values: { colorway: 'slate_castle', accentColor: '#FF9E2C', railHeight: 1.08, balusterCount: 5, finialStyle: 'lantern_post', nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Garden Balustrade',
            values: { colorway: 'mossy_sandstone', accentColor: '#3FB950', railHeight: 0.96, balusterCount: 6, finialStyle: 'orb_urn', nightMode: false }
        }
    },
    relatedAssets: ['carved_stone_corner_pier', 'carved_stone_stair_balustrade', 'wrought_iron_estate_gate', 'ornate_stone_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_ivory', 'slate_castle', 'mossy_sandstone'], 'limestone_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.20, 1.04);
    const balusterCount = clampInt(options.balusterCount, 4, 7, 5);
    const finialStyle = pick(options.finialStyle, ['none', 'orb_urn', 'lantern_post'], 'orb_urn');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, balusterCount, finialStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_ivory: { stone: '#C9C0B1', trim: '#A89E8E', relief: '#B7AD9D', bronze: '#5B4D3E', glass: '#B8DCF2', flame: '#FF9E2C' },
        slate_castle: { stone: '#737C88', trim: '#535B67', relief: '#636C78', bronze: '#383E47', glass: '#9FC8E6', flame: '#FF9E2C' },
        mossy_sandstone: { stone: '#B9A482', trim: '#7D8268', relief: '#9B8F72', bronze: '#474337', glass: '#A7D8C5', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_ivory;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        railH: railHeight,
        plinthH: 0.14,
        plinthD: 0.34,
        ledgeH: 0.068,
        ledgeD: 0.285,
        plinthTopY: 0.20,
        railCopingH: 0.072,
        railCopingD: 0.26,
        railFilletH: 0.044,
        railFilletD: 0.195,
        pierX: 0.83,
        pierW: 0.28,
        pierD: 0.28,
        pierSkirtW: 0.324,
        pierSkirtD: 0.348,
        pierCapW: 0.326,
        pierCapD: 0.326,
        pierCapH: 0.056,
        pierTopY: railHeight + 0.058,
        clearSpanW: 1.38,
        balusterCount,
        balusterFootH: 0.042,
        balusterCapH: 0.038,
        aoTopY: railHeight + 0.32
    });

    const matStone = makeMat('mat_bal_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.aoTopY]
    });
    const matTrim = makeMat('mat_bal_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.aoTopY]
    });
    const matRelief = makeMat('mat_bal_relief', 'stone_mineral', {
        color: pal.relief,
        roughness: 0.80,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.aoTopY]
    });
    const matBronze = makeMat('mat_bal_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_bal_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matFlame = makeMat('mat_bal_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bal_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.stone,
            accentColor: pal.bronze,
            transparentBg: true
        });
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.78, metalness: 0.05, clipCircle: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_ivory;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_bal_stone) matByName.mat_bal_stone.color.set(p.stone);
        if (matByName.mat_bal_trim) matByName.mat_bal_trim.color.set(p.trim);
        if (matByName.mat_bal_relief) matByName.mat_bal_relief.color.set(p.relief);
        if (matByName.mat_bal_bronze) matByName.mat_bal_bronze.color.set(p.bronze);
        if (matByName.mat_bal_glass) matByName.mat_bal_glass.color.set(p.glass);
        if (matByName.mat_bal_flame) {
            matByName.mat_bal_flame.color.set(f);
            setDayEmissive(matByName.mat_bal_flame, f, 0.28);
            setNightEmissive(matByName.mat_bal_flame, f, 1.65);
        }
    });

    // Primary continuous 2.000m plinth base (flat X mating faces for seamless tiling)
    const plinthBase = markNamedPart(makeMesh(
        'balustrade_plinth_base',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthLedge = markNamedPart(makeMesh(
        'balustrade_plinth_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.008, L.ledgeH, L.ledgeD, 0.014, 1, 2.5)),
        matStone
    ));
    plinthLedge.position.set(0, L.plinthTopY - L.ledgeH * 0.5, 0);
    animGroup.add(plinthLedge);

    // Subtle chiseled ashlar relief stones along plinth front & back
    const ashlarGeo = makeRoundedBox(0.24, 0.088, 0.018, 0.006, 1, 2.5);
    const ashlarSpots = [
        [-0.44, 0.072, L.plinthD * 0.5 + 0.004],
        [0.02, 0.068, L.plinthD * 0.5 + 0.004],
        [0.46, 0.074, L.plinthD * 0.5 + 0.004],
        [-0.28, 0.070, -(L.plinthD * 0.5 + 0.004)],
        [0.32, 0.074, -(L.plinthD * 0.5 + 0.004)]
    ];
    for (let i = 0; i < ashlarSpots.length; i++) {
        const ash = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matRelief);
        ash.position.set(ashlarSpots[i][0], ashlarSpots[i][1], ashlarSpots[i][2]);
        ash.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ash);
    }
    ashlarGeo.dispose();

    // Primary continuous 2.000m top coping handrail (flat X mating faces)
    const railCopingY = L.railH - L.railCopingH * 0.5;
    const handrailCoping = markNamedPart(makeMesh(
        'balustrade_handrail_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railCopingH, L.railCopingD, 0.018, { segments: 2, smoothness: 2.5, flatAxes: ['x'] })),
        matStone
    ));
    handrailCoping.position.set(0, railCopingY, 0);
    animGroup.add(handrailCoping);

    const railCrown = markNamedPart(makeMesh(
        'balustrade_handrail_crown',
        makeRoundedBox(L.spanW - 0.008, 0.026, 0.165, 0.010, 2, 2.4),
        matRelief
    ));
    railCrown.position.set(0, L.railH + 0.003, 0);
    animGroup.add(railCrown);

    const railFilletY = L.railH - L.railCopingH - L.railFilletH * 0.5 + 0.008;
    const handrailFillet = markNamedPart(makeMesh(
        'balustrade_handrail_fillet',
        makeRoundedBox(L.clearSpanW + 0.04, L.railFilletH, L.railFilletD, 0.010, 1, 2.5),
        matTrim
    ));
    handrailFillet.position.set(0, railFilletY, 0);
    animGroup.add(handrailFillet);

    // Turned classical balusters between end piers
    const balBottomY = L.plinthTopY - 0.008;
    const balTopY = railFilletY - L.railFilletH * 0.5 + 0.010;
    const balTotalH = Math.max(0.46, balTopY - balBottomY);
    const shaftBottomY = balBottomY + L.balusterFootH - 0.008;
    const shaftTopY = balTopY - L.balusterCapH + 0.008;
    const shaftH = Math.max(0.38, shaftTopY - shaftBottomY);

    const balusterProfile = [
        [0.000, 0.000],
        [0.052, 0.000],
        [0.056, shaftH * 0.06],
        [0.042, shaftH * 0.13],
        [0.062, shaftH * 0.25],
        [0.070, shaftH * 0.37],
        [0.058, shaftH * 0.50],
        [0.036, shaftH * 0.64],
        [0.044, shaftH * 0.72],
        [0.035, shaftH * 0.80],
        [0.054, shaftH * 0.92],
        [0.056, shaftH * 0.98],
        [0.000, shaftH]
    ];
    const balShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(balusterProfile, lodSeg(14, 10), null, 38));
    const balFootGeo = makeRoundedBox(0.118, L.balusterFootH, 0.118, 0.008, 1, 2.5);
    const balCapGeo = makeRoundedBox(0.116, L.balusterCapH, 0.116, 0.008, 1, 2.5);
    const balRingGeo = new THREE.TorusGeometry(0.059, 0.009, 6, lodSeg(12, 8));

    const tieBarY = shaftBottomY + shaftH * 0.44;
    const spanStart = -L.clearSpanW * 0.5;
    const stepX = L.clearSpanW / (L.balusterCount + 1);
    for (let i = 0; i < L.balusterCount; i++) {
        const bx = spanStart + stepX * (i + 1);
        const microYaw = (rand() - 0.5) * 0.06;

        const foot = makeMesh(`baluster_foot_${i + 1}`, balFootGeo, matTrim);
        foot.position.set(bx, balBottomY + L.balusterFootH * 0.5, 0);
        animGroup.add(foot);

        const shaft = markNamedPart(makeMesh(`baluster_shaft_${i + 1}`, balShaftGeo, matStone));
        shaft.position.set(bx, shaftBottomY, 0);
        shaft.rotation.y = microYaw;
        animGroup.add(shaft);

        const cap = makeMesh(`baluster_cap_${i + 1}`, balCapGeo, matTrim);
        cap.position.set(bx, balTopY - L.balusterCapH * 0.5, 0);
        animGroup.add(cap);

        const collar = makeMesh(`baluster_bronze_collar_${i + 1}`, balRingGeo, matBronze);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, tieBarY, 0);
        animGroup.add(collar);
    }
    balShaftGeo.dispose();
    balFootGeo.dispose();
    balCapGeo.dispose();
    balRingGeo.dispose();

    // Forged bronze structural tie-bar threading through balusters
    const tieBar = markNamedPart(makeStrutBetween(
        'balustrade_bronze_tie_bar',
        [-L.pierX + L.pierW * 0.42, tieBarY, 0],
        [L.pierX - L.pierW * 0.42, tieBarY, 0],
        0.011,
        matBronze,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
    ));
    void tieBar;

    // Shared finial geometries
    const urnProfile = [
        [0.000, 0.000],
        [0.072, 0.000],
        [0.076, 0.022],
        [0.044, 0.048],
        [0.092, 0.110],
        [0.096, 0.155],
        [0.070, 0.205],
        [0.030, 0.232],
        [0.036, 0.258],
        [0.000, 0.285]
    ];
    const urnGeo = finialStyle === 'orb_urn' ? bakeConvexEdgeHighlight(makeLatheProfile(urnProfile, lodSeg(16, 10), null, 40)) : null;
    const flatBossGeo = finialStyle === 'none' ? bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.036, 0.21, 0.012, 1, 2.4)) : null;

    // End Newel Piers (strictly inset within x in [-0.995, +0.995])
    const pierShaftBottomY = L.plinthTopY - 0.012;
    const pierShaftTopY = L.railH + 0.008;
    const pierShaftH = pierShaftTopY - pierShaftBottomY;
    const panelH = Math.max(0.32, pierShaftH - 0.22);
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.014, 1, 2.5);
    const pierSkirtGeo = makeRoundedBox(L.pierSkirtW, 0.16, L.pierSkirtD, 0.012, 1, 2.5);
    const pierNeckGeo = makeRoundedBox(L.pierW + 0.028, 0.036, L.pierD + 0.028, 0.008, 1, 2.5);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.014, 1, 2.5));
    const recessPanelGeo = makeRecessedPanel(0.195, panelH, 0.030, 0.032, 0.016, 0.007);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.092, 0.022, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.012, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const skirt = makeMesh(`newel_skirt_${tag}`, pierSkirtGeo, matTrim);
        skirt.position.set(px, 0.08 + 0.05, 0);
        animGroup.add(skirt);

        const shaft = markNamedPart(makeMesh(`newel_pier_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, pierShaftBottomY + pierShaftH * 0.5, 0);
        animGroup.add(shaft);

        const neck = makeMesh(`newel_neck_${tag}`, pierNeckGeo, matTrim);
        neck.position.set(px, pierShaftTopY + 0.006, 0);
        animGroup.add(neck);

        const cap = markNamedPart(makeMesh(`newel_cap_${tag}`, pierCapGeo, matRelief));
        cap.position.set(px, L.pierTopY - L.pierCapH * 0.5, 0);
        animGroup.add(cap);

        // Front (+Z) and Back (-Z) recessed carved relief panels + heraldic medallions
        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'front' : 'back';
            const panel = makeMesh(`newel_relief_${tag}_${faceTag}`, recessPanelGeo, matTrim);
            panel.position.set(px, pierShaftBottomY + pierShaftH * 0.5, zSgn * (L.pierD * 0.5 + 0.012));
            if (zSgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);

            const boss = makeMesh(`newel_medallion_${tag}_${faceTag}`, makeRoundedBox(0.115, 0.115, 0.018, 0.022, 1, 2.4), matRelief);
            boss.position.set(px, pierShaftBottomY + pierShaftH * 0.5, zSgn * (L.pierD * 0.5 + 0.016));
            animGroup.add(boss);

            mountSurfaceDecal(`newel_crest_${tag}_${faceTag}`, boss, matCrestDecal, [0.092, 0.092], {
                face: zSgn > 0 ? '+z' : '-z',
                shape: 'circle',
                surfaceOffset: 0.0045
            });

            // Forged bronze handrail bracket clamps on inward side of pier
            const clampMesh = makeMesh(`rail_clamp_${tag}_${faceTag}`, clampGeo, matBronze);
            clampMesh.position.set(px - sgn * (L.pierW * 0.5 + 0.012), railCopingY - 0.008, zSgn * (L.railCopingD * 0.5 + 0.006));
            animGroup.add(clampMesh);

            for (const ry of [-0.024, 0.024]) {
                const riv = makeMesh(`rail_rivet_${tag}_${faceTag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBronze);
                riv.rotation.x = Math.PI * 0.5;
                riv.position.set(px - sgn * (L.pierW * 0.5 + 0.012), railCopingY - 0.008 + ry, zSgn * (L.railCopingD * 0.5 + 0.016));
                animGroup.add(riv);
            }
        }

        // Top finial variations
        if (finialStyle === 'orb_urn' && urnGeo) {
            const collar = makeMesh(`finial_collar_${tag}`, makeRoundedBox(0.18, 0.026, 0.18, 0.008, 1, 2.5), matBronze);
            collar.position.set(px, L.pierTopY + 0.008, 0);
            animGroup.add(collar);

            const urn = markNamedPart(makeMesh(`finial_urn_${tag}`, urnGeo, matStone));
            urn.position.set(px, L.pierTopY + 0.016, 0);
            animGroup.add(urn);
        } else if (finialStyle === 'lantern_post') {
            const baseY = L.pierTopY - 0.006;
            const lanBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.185, 0.042, 0.185, 0.010, 1, 2.6), matBronze);
            lanBase.position.set(px, baseY + 0.021, 0);
            animGroup.add(lanBase);

            const cageBotY = baseY + 0.036;
            const cageTopY = cageBotY + 0.195;
            for (const cx of [-0.068, 0.068]) {
                for (const cz of [-0.068, 0.068]) {
                    makeStrutBetween(
                        `lantern_rib_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                        [px + cx, cageBotY, cz],
                        [px + cx * 1.12, cageTopY, cz * 1.12],
                        0.009,
                        matBronze,
                        { embed: 0.012, radialSeg: 6, parent: animGroup }
                    );
                }
            }

            const glassBox = markNamedPart(makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.128, 0.185, 0.128, 0.010, 1, 2.4), matGlass, false));
            glassBox.position.set(px, (cageBotY + cageTopY) * 0.5, 0);
            animGroup.add(glassBox);

            const coreFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
            coreFlame.position.set(px, (cageBotY + cageTopY) * 0.5 - 0.008, 0);
            coreFlame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(coreFlame);

            const roofLower = makeMesh(`lantern_roof_${tag}`, makeRoundedBox(0.215, 0.040, 0.215, 0.012, { segments: 1, smoothness: 2.5, taper: 0.72 }), matBronze);
            roofLower.position.set(px, cageTopY + 0.014, 0);
            animGroup.add(roofLower);

            const roofSpire = makeMesh(`lantern_spire_${tag}`, makeRoundedBox(0.115, 0.056, 0.115, 0.010, { segments: 1, smoothness: 2.5, taper: 0.35 }), matBronze);
            roofSpire.position.set(px, cageTopY + 0.052, 0);
            animGroup.add(roofSpire);
        } else if (flatBossGeo) {
            const bossCap = markNamedPart(makeMesh(`newel_flat_boss_${tag}`, flatBossGeo, matTrim));
            bossCap.position.set(px, L.pierTopY + 0.012, 0);
            animGroup.add(bossCap);
        }
    }

    pierShaftGeo.dispose();
    pierSkirtGeo.dispose();
    pierNeckGeo.dispose();
    pierCapGeo.dispose();
    recessPanelGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();
    if (urnGeo) urnGeo.dispose();
    if (flatBossGeo) flatBossGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.railH + 0.014, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_balustrade_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}