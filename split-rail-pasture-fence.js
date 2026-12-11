// Asset: split_rail_pasture_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m grid-locked rustic split-rail pasture fence with fieldstone footings, forged iron straps, pasture sign decal, and optional post lantern.

export const meta = {
    id: 'split_rail_pasture_fence',
    name: 'Split Rail Pasture Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pasture_boundary', 'tiling_fence'],
    sceneTags: ['fence', 'pasture', 'farm', 'wood', 'modular', 'rural', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_ranch', options: ['cedar_ranch', 'weathered_ash', 'whitewash_paddock'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.0, max: 1.48, step: 0.12 },
        railCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        postCapStyle: { type: 'select', group: 'structure', default: 'beveled_cap', options: ['beveled_cap', 'chamfered_peak', 'lantern_post'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Ranch 3-Rail', values: { colorway: 'cedar_ranch', accentColor: '', fenceHeight: 1.24, railCount: 3, postCapStyle: 'beveled_cap', nightMode: false } },
        compact_min: { label: 'Low Ash 2-Rail', values: { colorway: 'weathered_ash', accentColor: '', fenceHeight: 1.0, railCount: 2, postCapStyle: 'chamfered_peak', nightMode: false } },
        grand_max: { label: 'Tall Paddock Lantern', values: { colorway: 'whitewash_paddock', accentColor: '', fenceHeight: 1.48, railCount: 4, postCapStyle: 'lantern_post', nightMode: false } },
        night_or_state: { label: 'Dusk Pasture Lantern', values: { colorway: 'cedar_ranch', accentColor: '#FF9E2C', fenceHeight: 1.36, railCount: 3, postCapStyle: 'lantern_post', nightMode: true } },
        alt_silhouette: { label: 'Weathered 4-Rail', values: { colorway: 'weathered_ash', accentColor: '#56A846', fenceHeight: 1.12, railCount: 4, postCapStyle: 'beveled_cap', nightMode: false } }
    },
    relatedAssets: ['pasture_swing_gate', 'wooden_watering_trough', 'hay_bale_stack', 'farmhouse_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_ranch', 'weathered_ash', 'whitewash_paddock'], 'cedar_ranch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.0, 1.48, 1.24);
    const railCount = clampInt(options.railCount, 2, 4, 3);
    const postCapStyle = pick(options.postCapStyle, ['beveled_cap', 'chamfered_peak', 'lantern_post'], 'beveled_cap');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railCount, postCapStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_ranch: {
            wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7C828B',
            iron: '#383F48', brass: '#D4A24C', grassBase: '#3B7A37', grassTip: '#64B34E',
            flame: '#FF9E2C', signBg: '#8A5B32', signInk: '#FFF2D6'
        },
        weathered_ash: {
            wood: '#887D70', woodDark: '#5B534A', stone: '#727A76',
            iron: '#2F353C', brass: '#B89552', grassBase: '#456E3A', grassTip: '#769F4E',
            flame: '#FF9E2C', signBg: '#6B6258', signInk: '#F0EAD8'
        },
        whitewash_paddock: {
            wood: '#DFD8CC', woodDark: '#A89B89', stone: '#868C94',
            iron: '#323840', brass: '#D8AB56', grassBase: '#3E853B', grassTip: '#6AC456',
            flame: '#FFB347', signBg: '#4A5D46', signInk: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_ranch;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.80,
        postW: 0.148,
        postD: 0.144,
        footingH: 0.14,
        footingW: 0.215,
        footingD: 0.210,
        railH: railCount >= 4 ? 0.082 : 0.096,
        railD: 0.056,
        railBotY: 0.28,
        railTopY: fenceHeight - 0.18,
        stayW: 0.072,
        stayD: 0.048,
        capH: 0.052,
        postTopY: fenceHeight + (postCapStyle === 'chamfered_peak' ? 0.092 : 0.052),
        smoothness: Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.38))
    });

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.fenceH]
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microKind: 'bark', aoYRange: [0, L.fenceH]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, 0.32]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_fence_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrass = makeMat('mat_fence_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide, aoBottom: 0.52
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.signInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PASTURE', w * 0.5, h * 0.36, w - 44);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('LOT 04', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_ranch;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_flame) {
            matByName.mat_fence_flame.color.set(f);
            setDayEmissive(matByName.mat_fence_flame, f, 0.25);
            setNightEmissive(matByName.mat_fence_flame, f, 1.65);
        }
    });

    // Primary timber posts + fieldstone footings (strictly inboard of |x| <= 0.94m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.fenceH, L.postD, 0.018, { segments: 2, smoothness: L.smoothness, taper: 0.93 }));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.022, { segments: 2, smoothness: 2.3, taper: 0.88 }));
    const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11, 0.085, 0.095, 0.024, 1, 2.2)));
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.028, L.postD + 0.024, 0.008, 1, 2.5));
    const bevelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, L.capH, L.postD + 0.036, 0.014, { segments: 2, smoothness: 2.4, taper: 0.84 }));
    const peakCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.112, 0], [0.112, 0.022], [0.072, 0.068], [0, 0.096]
    ], 4)));
    const rBolt = 0.011;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.fenceH * 0.5, 0);
        animGroup.add(post);

        const footing = markNamedPart(makeMesh(`post_footing_${tag}`, footingGeo, matStone));
        footing.position.set(px, L.footingH * 0.5, 0);
        animGroup.add(footing);

        const cobble = makeMesh(`post_cobble_${tag}`, cobbleGeo, matStone);
        cobble.position.set(px - sgn * 0.088, 0.042, sgn * 0.078);
        cobble.rotation.set(0, sgn * 0.42, sgn * 0.06);
        animGroup.add(cobble);

        const neckCollar = makeMesh(`post_neck_collar_${tag}`, neckCollarGeo, matWoodDark);
        neckCollar.position.set(px, L.fenceH - 0.034, 0);
        animGroup.add(neckCollar);

        if (postCapStyle === 'chamfered_peak') {
            const peak = markNamedPart(makeMesh(`post_cap_${tag}`, peakCapGeo, matWoodDark));
            peak.position.set(px, L.fenceH - 0.006, 0);
            peak.rotation.y = Math.PI * 0.25;
            animGroup.add(peak);
        } else {
            const cap = markNamedPart(makeMesh(`post_cap_${tag}`, bevelCapGeo, matWoodDark));
            cap.position.set(px, L.fenceH + L.capH * 0.5 - 0.006, 0);
            animGroup.add(cap);

            if (postCapStyle === 'beveled_cap' || sgn > 0) {
                const capNail = makeMesh(`post_cap_nail_${tag}`, boltGeo, matBrass);
                capNail.position.set(px, L.fenceH + L.capH - 0.004, 0);
                animGroup.add(capNail);
            }
        }
    }
    postGeo.dispose();
    footingGeo.dispose();
    cobbleGeo.dispose();
    neckCollarGeo.dispose();
    bevelCapGeo.dispose();
    peakCapGeo.dispose();

    // Horizontal split rails locked strictly to exact 2.000m mating width (flatAxes: ['x'])
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, L.railH + 0.024, L.postD + 0.020, 0.008, 1, 2.6));
    const railYs = [];
    for (let i = 0; i < railCount; i++) {
        const t = railCount === 1 ? 0.5 : i / (railCount - 1);
        const ry = L.railBotY + t * (L.railTopY - L.railBotY);
        railYs.push(ry);

        const rail = markNamedPart(makeMesh(`split_rail_${i + 1}`, railGeo, i % 2 === 0 ? matWood : matWoodDark));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const strap = makeMesh(`rail_iron_strap_${tag}_${i + 1}`, strapGeo, matIron);
            strap.position.set(sgn * L.postX, ry, 0);
            animGroup.add(strap);

            const boltF = makeMesh(`rail_bolt_f_${tag}_${i + 1}`, boltGeo, matBrass);
            boltF.rotation.x = Math.PI * 0.5;
            boltF.position.set(sgn * L.postX, ry, (L.postD + 0.020) * 0.5 + 0.004);
            const boltB = makeMesh(`rail_bolt_b_${tag}_${i + 1}`, boltGeo, matBrass);
            boltB.rotation.x = Math.PI * 0.5;
            boltB.position.set(sgn * L.postX, ry, -(L.postD + 0.020) * 0.5 - 0.004);
            animGroup.add(boltF, boltB);
        }
    }
    railGeo.dispose();
    strapGeo.dispose();

    // Center vertical stay dropper (+Z face) + iron U-clips + asymmetric back diagonal timber brace (-Z face)
    const stayH = (L.railTopY - L.railBotY) + L.railH + 0.14;
    const stayCenterY = (L.railBotY + L.railTopY) * 0.5;
    const stayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stayW, stayH, L.stayD, 0.010, { segments: 2, smoothness: L.smoothness }));
    const centerStay = markNamedPart(makeMesh('center_stay_post', stayGeo, matWoodDark));
    centerStay.position.set(0.02, stayCenterY, L.railD * 0.5 + L.stayD * 0.5 - 0.010);
    centerStay.rotation.z = (rand() - 0.5) * 0.035;
    animGroup.add(centerStay);
    stayGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stayW + 0.020, 0.026, L.stayD + 0.022, 0.005, 1, 2.6));
    for (let i = 0; i < railYs.length; i++) {
        const clip = makeMesh(`stay_u_clip_${i + 1}`, clipGeo, matIron);
        clip.position.set(0.02, railYs[i], L.railD * 0.5 + L.stayD * 0.5 - 0.008);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    const diagBrace = markNamedPart(makeStrutBetween(
        'back_diagonal_brace',
        [-L.postX + 0.04, L.railBotY, -0.042],
        [0.02, L.railTopY, -0.024],
        [0.028, 0.026],
        matWoodDark,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
    ));
    void diagBrace;

    // Rustic pasture lot sign plaque on right post front face (+Z) with 256px canvas decal
    const signBoard = markNamedPart(makeMesh('pasture_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, 0.024, 0.008, 1, 2.5)), matWoodDark));
    signBoard.position.set(L.postX, L.fenceH - 0.30, L.postD * 0.5 + 0.006);
    signBoard.rotation.z = -0.04;
    animGroup.add(signBoard);
    mountSurfaceDecal('pasture_sign_decal', signBoard, matSignDecal, [0.21, 0.135], { face: '+z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const stud = makeMesh(`sign_stud_${sgn < 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(L.postX + sgn * 0.088, L.fenceH - 0.30 + 0.052, L.postD * 0.5 + 0.018);
        animGroup.add(stud);
    }
    boltGeo.dispose();

    // Optional hero asymmetric pasture lantern mounted centered on left post top (strictly inside |x| <= 0.92m)
    if (postCapStyle === 'lantern_post') {
        const lx = -L.postX;
        const lBaseY = L.fenceH + L.capH - 0.008;
        const rLantern = 0.072;

        const baseCup = markNamedPart(makeMesh('lantern_base_cup', makeLatheProfile([
            [0, 0], [rLantern * 0.78, 0], [rLantern * 0.92, 0.036], [rLantern * 0.65, 0.052], [0, 0.052]
        ], 8), matIron));
        baseCup.position.set(lx, lBaseY, 0);
        animGroup.add(baseCup);

        const glassGlobe = markNamedPart(makeMesh('lantern_glass_globe', makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0], [rLantern * 0.84, 0.078], [rLantern * 0.74, 0.152], [0, 0.152]
        ], 10), matGlass, false));
        glassGlobe.position.set(lx, lBaseY + 0.048, 0);
        animGroup.add(glassGlobe);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(makeLatheProfile([
            [0, 0], [0.024, 0.018], [0.028, 0.046], [0.014, 0.078], [0, 0.092]
        ], 6)), matFlame, false));
        flameCore.position.set(lx, lBaseY + 0.068, 0);
        animGroup.add(flameCore);

        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rLantern * 1.24, 0], [rLantern * 1.12, 0.026], [rLantern * 0.42, 0.084], [0.022, 0.106], [0, 0.118]
        ], 8));
        const roofHood = markNamedPart(makeMesh('lantern_roof_hood', hoodGeo, matIron));
        roofHood.position.set(lx, lBaseY + 0.194, 0);
        animGroup.add(roofHood);
        hoodGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
            const cx = lx + Math.cos(ang) * rLantern * 0.88;
            const cz = Math.sin(ang) * rLantern * 0.88;
            makeStrutBetween(
                `lantern_cage_bar_${k + 1}`,
                [cx, lBaseY + 0.036, cz],
                [cx, lBaseY + 0.200, cz],
                0.008,
                matIron,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Grounded understory pasture grass tufts tucked inside post footings
    const grassL = markNamedPart(makeGroundFoliageClump('pasture_grass_l', matGrass, { blades: 6, width: 0.22, height: 0.19, tiltDeg: 28 }));
    grassL.position.set(-0.56, 0, 0.07);
    const grassR = markNamedPart(makeGroundFoliageClump('pasture_grass_r', matGrass, { blades: 5, width: 0.18, height: 0.16, tiltDeg: 26 }));
    grassR.position.set(0.54, 0, -0.06);
    grassR.rotation.y = 1.1;
    animGroup.add(grassL, grassR);

    // Modular 2.000m snap sockets + optional top-of-post prop mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('post_top_r', animGroup, [L.postX, L.postTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}