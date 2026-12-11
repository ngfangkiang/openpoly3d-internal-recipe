// Asset: wooden_balcony_railing | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_balcony_railing',
    name: 'Wooden Balcony Railing',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balcony_barrier', 'tiling_railing'],
    sceneTags: ['balcony', 'railing', 'wood', 'modular', 'cottage', 'architecture', 'fence'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'weathered_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        balusterCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'turned_finial', options: ['flat_cap', 'turned_finial', 'lantern_post'] },
        hasPlanterBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak Balustrade', values: { colorway: 'warm_oak', accentColor: '', railHeight: 1.05, balusterCount: 7, topTrimStyle: 'turned_finial', hasPlanterBox: true, nightMode: false } },
        compact_min: { label: 'Low Bare Cedar Rail', values: { colorway: 'weathered_cedar', accentColor: '', railHeight: 0.90, balusterCount: 5, topTrimStyle: 'flat_cap', hasPlanterBox: false, nightMode: false } },
        grand_max: { label: 'Tall Walnut Lantern Rail', values: { colorway: 'dark_walnut', accentColor: '', railHeight: 1.25, balusterCount: 9, topTrimStyle: 'lantern_post', hasPlanterBox: true, nightMode: false } },
        night_or_state: { label: 'Evening Lantern Balcony', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', railHeight: 1.10, balusterCount: 7, topTrimStyle: 'lantern_post', hasPlanterBox: true, nightMode: true } },
        alt_silhouette: { label: 'Rose Box Flat-Cap Rail', values: { colorway: 'weathered_cedar', accentColor: '#E85D75', railHeight: 1.00, balusterCount: 9, topTrimStyle: 'flat_cap', hasPlanterBox: true, nightMode: false } }
    },
    relatedAssets: ['wooden_balcony_corner_post', 'timber_porch_staircase', 'cottage_window_shutter_wall', 'hanging_wrought_iron_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'weathered_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.25, 1.05);
    const balusterCount = clampInt(options.balusterCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cap', 'turned_finial', 'lantern_post'], 'turned_finial');
    const hasPlanterBox = options.hasPlanterBox !== undefined ? Boolean(options.hasPlanterBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, balusterCount, topTrimStyle, hasPlanterBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodTrim: '#6E4726', iron: '#3A414A', brass: '#D4A24C', foliage: '#4B8B46', blossom: '#E0624C', flame: '#FF9E2C', soil: '#4A3628' },
        dark_walnut: { woodMain: '#634128', woodTrim: '#442B1A', iron: '#2F353D', brass: '#C99842', foliage: '#3B7843', blossom: '#E8A838', flame: '#FF9E2C', soil: '#3E2D22' },
        weathered_cedar: { woodMain: '#8C7561', woodTrim: '#635345', iron: '#41474F', brass: '#C49A52', foliage: '#579452', blossom: '#D96B78', flame: '#FFB347', soil: '#4F3E32' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        railH: railHeight,
        sillH: 0.082,
        sillD: 0.24,
        postW: 0.130,
        postD: 0.130,
        postCenterX: 0.905,
        plinthW: 0.164,
        plinthH: 0.068,
        capW: 0.172,
        capH: 0.052,
        handrailH: 0.066,
        handrailD: 0.152,
        subRailH: 0.044,
        subRailD: 0.096,
        botRailY: 0.175,
        botRailH: 0.056,
        botRailD: 0.102,
        planterW: 0.96,
        planterH: 0.21,
        planterD: 0.22,
        aoTopY: railHeight + 0.30,
        sm: roleProfile.smoothness || 2.35
    });

    const matWoodMain = makeMat('mat_rail_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoTopY]
    });
    const matWoodTrim = makeMat('mat_rail_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoTopY]
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSoil = makeMat('mat_rail_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0,
        microTexture: true, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_rail_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matBlossom = makeMat('mat_rail_blossom', 'primary_surface', {
        color: blossomHex, roughness: 0.44, metalness: 0.02
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: '#FFF3DC', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_rail_flame', 'emissive_core', {
        color: flameHex, roughness: 0.10, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlanterCrest = makeCanvasDecal('mat_planter_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#4A2E19';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E19';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
        ctx.fill();
        for (const sx of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sx * 32, h * 0.5);
            ctx.quadraticCurveTo(w * 0.5 + sx * 68, h * 0.26, w * 0.5 + sx * 96, h * 0.5);
            ctx.quadraticCurveTo(w * 0.5 + sx * 68, h * 0.74, w * 0.5 + sx * 32, h * 0.5);
            ctx.fillStyle = '#D4A24C';
            ctx.fill();
        }
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const bHex = rHex(applied.accentColor, p.blossom);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_rail_wood_main) matByName.mat_rail_wood_main.color.set(p.woodMain);
        if (matByName.mat_rail_wood_trim) matByName.mat_rail_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_rail_brass) matByName.mat_rail_brass.color.set(p.brass);
        if (matByName.mat_rail_soil) matByName.mat_rail_soil.color.set(p.soil);
        if (matByName.mat_rail_foliage) matByName.mat_rail_foliage.color.set(p.foliage);
        if (matByName.mat_rail_blossom) matByName.mat_rail_blossom.color.set(bHex);
        if (matByName.mat_rail_flame) {
            matByName.mat_rail_flame.color.set(fHex);
            setDayEmissive(matByName.mat_rail_flame, fHex, 0.25);
            setNightEmissive(matByName.mat_rail_flame, fHex, 1.65);
        }
    });

    // 1. Base Deck Curb / Sill (strictly 2.000m flat-X mating slab)
    const sillMesh = markNamedPart(makeMesh(
        'rail_base_sill',
        makeRoundedBox(L.spanW, L.sillH, L.sillD, 0.012, { segments: 2, smoothness: L.sm, flatAxes: ['x'] }),
        matWoodTrim
    ));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const dripTrim = makeMesh(
        'sill_drip_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.008, 0.032, 0.028, 0.006, 1, L.sm)),
        matWoodMain
    );
    dripTrim.position.set(0, L.sillH * 0.55, L.sillD * 0.5 + 0.006);
    animGroup.add(dripTrim);

    const kickStrip = makeMesh(
        'sill_kick_strip',
        makeRoundedBox(L.spanW - 0.008, 0.034, 0.022, 0.005, 1, L.sm),
        matIron
    );
    kickStrip.position.set(0, 0.026, -L.sillD * 0.5 - 0.004);
    animGroup.add(kickStrip);

    const corbelPts = [[-0.045, 0.036], [0.045, 0.036], [0.045, -0.022], [0.014, -0.036], [-0.045, -0.036]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.075, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matWoodTrim);
        corbel.position.set(sgn * 0.56, 0.038, L.sillD * 0.5 + 0.018);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.018, 6);
    for (const [bi, bx] of [-0.62, -0.22, 0.22, 0.62].entries()) {
        const bolt = makeMesh(`sill_anchor_bolt_${bi + 1}`, boltGeo, matBrass);
        bolt.position.set(bx, L.sillH + 0.004, -L.sillD * 0.34);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Continuous Horizontal Rails (2.000m flat-X mating faces)
    const handrailY = L.railH - L.handrailH * 0.5;
    const handrailMesh = markNamedPart(makeMesh(
        'rail_handrail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.handrailH, L.handrailD, 0.018, { segments: 2, smoothness: L.sm, flatAxes: ['x'] })),
        matWoodTrim
    ));
    handrailMesh.position.set(0, handrailY, 0);
    animGroup.add(handrailMesh);

    const subRailY = handrailY - L.handrailH * 0.5 - L.subRailH * 0.5 + 0.006;
    const subRailMesh = markNamedPart(makeMesh(
        'rail_subrail_top',
        makeRoundedBox(L.spanW, L.subRailH, L.subRailD, 0.008, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matWoodMain
    ));
    subRailMesh.position.set(0, subRailY, 0);
    animGroup.add(subRailMesh);

    const botRailMesh = markNamedPart(makeMesh(
        'rail_bottom_beam',
        makeRoundedBox(L.spanW, L.botRailH, L.botRailD, 0.010, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matWoodMain
    ));
    botRailMesh.position.set(0, L.botRailY, 0);
    animGroup.add(botRailMesh);

    // 3. Twin Corner Newel Posts (strictly inset within |x| <= 0.992m)
    const postBotY = L.sillH - 0.008;
    const postTopY = L.railH + 0.055;
    const postH = postTopY - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, L.sm));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.012, 2, L.sm));
    const collarGeo = makeRoundedBox(L.postW + 0.026, 0.032, L.postD + 0.026, 0.008, 1, L.sm);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.012, 2, L.sm, 0.86));
    const panelInsetGeo = makeRoundedBox(0.068, Math.max(0.28, postH * 0.46), 0.016, 0.005, 1, L.sm);

    const finialPairs = [
        [0, 0.0], [0.048, 0.0], [0.052, 0.016], [0.030, 0.038],
        [0.054, 0.072], [0.060, 0.104], [0.048, 0.136], [0.024, 0.160], [0, 0.172]
    ];
    const finialGeo = makeLatheProfile(finialPairs, lodSeg(14, 10));
    const brassRingGeo = new THREE.TorusGeometry(0.046, 0.009, 6, lodSeg(14, 10));
    const bossGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.016, 8);
    const lanternRoofGeo = makeLatheProfile([
        [0, 0.0], [0.082, 0.0], [0.078, 0.016], [0.042, 0.062], [0.018, 0.088], [0, 0.098]
    ], 4);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.044, 0.038, 0.124, lodSeg(8, 6));
    const lanternPillarGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.132, 6);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postCenterX;

        const post = markNamedPart(makeMesh(`newel_post_${tag}`, postGeo, matWoodMain));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const plinth = makeMesh(`newel_plinth_${tag}`, plinthGeo, matWoodTrim);
        plinth.position.set(px, L.sillH + L.plinthH * 0.5 - 0.008, 0);
        animGroup.add(plinth);

        const collar = makeMesh(`newel_collar_${tag}`, collarGeo, matWoodTrim);
        collar.position.set(px, postTopY - 0.022, 0);
        animGroup.add(collar);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const panel = makeMesh(`newel_panel_${tag}_${zTag}`, panelInsetGeo, matWoodTrim);
            panel.position.set(px, L.botRailY + (subRailY - L.botRailY) * 0.5, zSgn * (L.postD * 0.5 + 0.002));
            animGroup.add(panel);
        }

        const cap = markNamedPart(makeMesh(`newel_cap_${tag}`, capGeo, matWoodTrim));
        cap.position.set(px, postTopY + L.capH * 0.5 - 0.006, 0);
        animGroup.add(cap);

        const capTopY = postTopY + L.capH - 0.012;
        if (topTrimStyle === 'flat_cap') {
            const boss = makeMesh(`newel_cap_boss_${tag}`, bossGeo, matBrass);
            boss.position.set(px, capTopY + 0.008, 0);
            animGroup.add(boss);
        } else if (topTrimStyle === 'turned_finial') {
            const ring = makeMesh(`newel_finial_ring_${tag}`, brassRingGeo, matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(px, capTopY + 0.008, 0);
            const finial = markNamedPart(makeMesh(`newel_finial_${tag}`, finialGeo, matWoodMain));
            finial.position.set(px, capTopY, 0);
            animGroup.add(ring, finial);
        } else {
            const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.118, 0.024, 0.118, 0.006, 1, L.sm), matIron);
            lBase.position.set(px, capTopY + 0.010, 0);
            const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(px, capTopY + 0.082, 0);
            const lFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
            lFlame.position.set(px, capTopY + 0.078, 0);
            const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, lanternRoofGeo, matIron));
            lRoof.rotation.y = Math.PI * 0.25;
            lRoof.position.set(px, capTopY + 0.140, 0);
            const lLoop = makeMesh(`lantern_loop_${tag}`, brassRingGeo, matBrass);
            lLoop.scale.set(0.45, 0.45, 0.45);
            lLoop.position.set(px, capTopY + 0.244, 0);
            animGroup.add(lBase, lGlass, lFlame, lRoof, lLoop);

            for (const [pi, [ox, oz]] of [[-0.046, -0.046], [0.046, -0.046], [-0.046, 0.046], [0.046, 0.046]].entries()) {
                const lPillar = makeMesh(`lantern_pillar_${tag}_${pi + 1}`, lanternPillarGeo, matIron);
                lPillar.position.set(px + ox, capTopY + 0.082, oz);
                animGroup.add(lPillar);
            }
        }
    }
    postGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    panelInsetGeo.dispose();
    finialGeo.dispose();
    brassRingGeo.dispose();
    bossGeo.dispose();
    lanternRoofGeo.dispose();
    lanternGlassGeo.dispose();
    lanternPillarGeo.dispose();
    flameGeo.dispose();

    // 4. Turned Wooden Balusters (seated cleanly into bottom & sub-top rails)
    const balBotY = L.botRailY + L.botRailH * 0.5 - 0.012;
    const balTopY = subRailY - L.subRailH * 0.5 + 0.012;
    const balH = Math.max(0.40, balTopY - balBotY);
    const balPairs = [
        [0, 0],
        [0.024, 0],
        [0.026, balH * 0.08],
        [0.018, balH * 0.16],
        [0.032, balH * 0.30],
        [0.034, balH * 0.42],
        [0.020, balH * 0.56],
        [0.026, balH * 0.68],
        [0.017, balH * 0.80],
        [0.026, balH * 0.90],
        [0.024, balH],
        [0, balH]
    ];
    const balGeo = makeLatheProfile(balPairs, lodSeg(12, 8));
    const innerSpan = (L.postCenterX - L.postW * 0.5) * 2.0;
    const balStep = innerSpan / (balusterCount + 1);
    for (let i = 0; i < balusterCount; i++) {
        const bx = -innerSpan * 0.5 + balStep * (i + 1);
        const bal = makeMesh(`baluster_${i + 1}`, balGeo, matWoodMain);
        bal.position.set(bx, balBotY, 0);
        bal.rotation.y = (rand() - 0.5) * 0.12;
        bal.rotation.z = (rand() - 0.5) * 0.022;
        animGroup.add(bal);
    }
    balGeo.dispose();

    // 5. Wrought-Iron Corner Gusset Straps & Rivets (Front + Back 4-View Polish)
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.014, 0.004, 1, L.sm));
    const rivetGeo = new THREE.SphereGeometry(0.0085, 6, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.postCenterX - L.postW * 0.5 - 0.052);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const [ryTag, ry] of [['top', subRailY], ['bot', L.botRailY]]) {
                const strap = makeMesh(`iron_strap_${tag}_${zTag}_${ryTag}`, strapGeo, matIron);
                strap.position.set(sx, ry, zSgn * (L.botRailD * 0.5 + 0.006));
                animGroup.add(strap);

                const rivet = makeMesh(`iron_rivet_${tag}_${zTag}_${ryTag}`, rivetGeo, matBrass);
                rivet.position.set(sx - sgn * 0.036, ry, zSgn * (L.botRailD * 0.5 + 0.014));
                animGroup.add(rivet);
            }
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    // 6. Optional Hanging Balcony Flower Planter Box
    if (hasPlanterBox) {
        const planterZ = L.handrailD * 0.5 + L.planterD * 0.5 + 0.018;
        const planterY = handrailY - 0.19;

        const trough = markNamedPart(makeMesh(
            'planter_box_body',
            bakeConvexEdgeHighlight(makeRoundedBox(L.planterW, L.planterH, L.planterD, 0.016, 2, L.sm, 1.12)),
            matWoodTrim
        ));
        trough.position.set(0, planterY, planterZ);
        animGroup.add(trough);

        const soilMesh = makeMesh(
            'planter_soil_bed',
            makeRoundedBox(L.planterW * 0.94, 0.036, L.planterD * 0.88, 0.010, 1, L.sm),
            matSoil
        );
        soilMesh.position.set(0, planterY + L.planterH * 0.5 - 0.010, planterZ);
        animGroup.add(soilMesh);

        const bandTop = makeMesh('planter_band_top', makeRoundedBox(L.planterW * 1.045, 0.020, L.planterD * 1.07, 0.005, 1, L.sm), matIron);
        bandTop.position.set(0, planterY + L.planterH * 0.34, planterZ);
        const bandBot = makeMesh('planter_band_bot', makeRoundedBox(L.planterW * 0.965, 0.020, L.planterD * 0.97, 0.005, 1, L.sm), matIron);
        bandBot.position.set(0, planterY - L.planterH * 0.34, planterZ);
        animGroup.add(bandTop, bandBot);

        mountSurfaceDecal('planter_front_crest', trough, matPlanterCrest, [0.34, 0.095], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
        });

        const hookPts = [
            [-L.handrailD * 0.5 - 0.014, handrailY - 0.042],
            [-L.handrailD * 0.5 - 0.014, handrailY + L.handrailH * 0.5 + 0.014],
            [L.handrailD * 0.5 + 0.022, handrailY + L.handrailH * 0.5 + 0.014],
            [L.handrailD * 0.5 + 0.022, planterY - L.planterH * 0.42],
            [planterZ + L.planterD * 0.42, planterY - L.planterH * 0.42],
            [planterZ + L.planterD * 0.42, planterY - L.planterH * 0.52],
            [L.handrailD * 0.5 + 0.002, planterY - L.planterH * 0.52],
            [L.handrailD * 0.5 + 0.002, handrailY + L.handrailH * 0.5 - 0.004],
            [-L.handrailD * 0.5 + 0.004, handrailY + L.handrailH * 0.5 - 0.004],
            [-L.handrailD * 0.5 + 0.004, handrailY - 0.042]
        ];
        const hookGeo = makeBeveledExtrude(hookPts, 0.028, 0.004, { axis: 'x', cornerRadius: 0.004 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hook = makeMesh(`planter_hook_${tag}`, hookGeo, matIron);
            hook.position.set(sgn * 0.32, 0, 0);
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const bushOffsets = [-0.34, -0.17, 0.0, 0.17, 0.34];
        const flowerTopY = planterY + L.planterH * 0.5 + 0.036;
        for (let i = 0; i < bushOffsets.length; i++) {
            const rBush = 0.072 + (i % 2) * 0.014;
            const bush = makeMesh(
                `planter_foliage_${i + 1}`,
                makeSmoothBlob(rBush, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05, seed: i * 17 + 5 }),
                matFoliage
            );
            bush.position.set(bushOffsets[i], flowerTopY, planterZ + (rand() - 0.5) * 0.035);
            animGroup.add(bush);
        }

        const blossomGeo = makeFaceted(new THREE.DodecahedronGeometry(0.030, 0));
        const blossomPos = [
            [-0.36, 0.048, 0.028], [-0.20, 0.056, -0.018], [-0.04, 0.052, 0.034],
            [0.12, 0.058, -0.020], [0.28, 0.048, 0.026], [0.39, 0.042, -0.012]
        ];
        for (let i = 0; i < blossomPos.length; i++) {
            const fl = makeMesh(`planter_blossom_${i + 1}`, blossomGeo, matBlossom);
            fl.position.set(blossomPos[i][0], flowerTopY + blossomPos[i][1], planterZ + blossomPos[i][2]);
            fl.rotation.set(rand() * 0.8, rand() * 3.14, rand() * 0.8);
            animGroup.add(fl);
        }
        blossomGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('rail_top_mount', animGroup, [0, L.railH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_railing_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}