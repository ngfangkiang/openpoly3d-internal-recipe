// Asset: roast_turkey | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'roast_turkey',
    name: 'Roast Turkey',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_feast'],
    sceneTags: ['food', 'roast', 'turkey', 'feast', 'banquet', 'platter', 'holiday', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'golden_honey', options: ['golden_honey', 'maple_crimson', 'herb_butter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        garnishDensity: { type: 'select', group: 'structure', default: 'feast', options: ['minimal', 'classic', 'feast'] },
        hasCarvingSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Feast Turkey', values: { glazeStyle: 'golden_honey', accentColor: '', plumpness: 1.0, garnishDensity: 'feast', hasCarvingSet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Half-Platter', values: { glazeStyle: 'herb_butter', accentColor: '', plumpness: 0.84, garnishDensity: 'minimal', hasCarvingSet: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Banquet Sovereign Roast', values: { glazeStyle: 'maple_crimson', accentColor: '', plumpness: 1.20, garnishDensity: 'feast', hasCarvingSet: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Candlelit Banquet Roast', values: { glazeStyle: 'golden_honey', accentColor: '#FF9E2C', plumpness: 1.05, garnishDensity: 'classic', hasCarvingSet: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic Herb Roast', values: { glazeStyle: 'herb_butter', accentColor: '#C93B4B', plumpness: 0.94, garnishDensity: 'classic', hasCarvingSet: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['festive_gravy_boat', 'artisan_sourdough_loaf', 'spiced_pumpkin_pie', 'wooden_banquet_goblet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['golden_honey', 'maple_crimson', 'herb_butter'], 'golden_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.82, 1.22, 1.0);
    const garnishDensity = pick(options.garnishDensity, ['minimal', 'classic', 'feast'], 'feast');
    const hasCarvingSet = options.hasCarvingSet !== undefined ? Boolean(options.hasCarvingSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, plumpness, garnishDensity, hasCarvingSet, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_honey: { skin: '#B85E24', wing: '#944318', platter: '#F7EFE2', metal: '#D4A24C', berry: '#C93B4B', flame: '#FF9E2C' },
        maple_crimson: { skin: '#9E3E1C', wing: '#7A2A12', platter: '#EFE5D5', metal: '#C98A42', berry: '#B3243B', flame: '#FF8A2B' },
        herb_butter: { skin: '#C97B32', wing: '#A65D20', platter: '#FAF6EE', metal: '#B8C4D0', berry: '#D6424E', flame: '#FFB347' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.golden_honey;
    const berryHex = resolveHex(accentColor, pal.berry);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        P: plumpness,
        platterRx: 0.275 * S,
        platterRz: 0.188 * S,
        platterAspect: 0.188 / 0.275,
        standH: 0.036 * S,
        rTrivetX: 0.195 * S,
        rTrivetZ: 0.132 * S,
        rFoot: 0.012 * S,
        platterY: 0.033 * S,
        wellY: 0.045 * S,
        bodyRx: 0.122 * S * plumpness,
        bodyRy: 0.072 * S * plumpness,
        bodyRz: 0.084 * S * plumpness,
        bodyCenterX: 0.014 * S,
        bodyCenterY: 0.045 * S + 0.072 * S * plumpness * 0.78,
        rBone: 0.010 * S * plumpness,
        rBerry: 0.012 * S,
        rPotato: 0.022 * S
    });

    const matSkin = makeMat('mat_turkey_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.26, metalness: 0.04, aoMode: 'warm',
        clearcoat: 0.48, clearcoatRoughness: 0.22
    });
    const matWing = makeMat('mat_turkey_crisp', 'organic_skin', {
        color: pal.wing, roughness: 0.34, metalness: 0.03, aoMode: 'warm',
        clearcoat: 0.30, clearcoatRoughness: 0.28
    });
    const matStuffing = makeMat('mat_turkey_stuffing', 'wood_natural', {
        color: '#C79B58', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matBone = makeMat('mat_turkey_bone', 'stone_mineral', {
        color: '#F2E7D3', roughness: 0.46, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matPaper = makeMat('mat_paper_frill', 'cloth_accent', {
        color: '#FFF8EE', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlatter = makeMat('mat_platter_porcelain', 'primary_surface', {
        color: pal.platter, roughness: 0.28, metalness: 0.06, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_platter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_carving_steel', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_carving_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGreens = makeMat('mat_garnish_greens', 'cloth_accent', {
        color: '#3E8E46', roughness: 0.64, metalness: 0.0, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_garnish_herb', 'cloth_accent', {
        color: '#2E6F40', roughness: 0.70, metalness: 0.0
    });
    const matPotato = makeMat('mat_garnish_potato', 'organic_skin', {
        color: '#D9A05B', roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matCarrot = makeMat('mat_garnish_carrot', 'organic_skin', {
        color: '#E57A2E', roughness: 0.36, metalness: 0.03, aoMode: 'warm'
    });
    const matCitrus = makeMat('mat_garnish_citrus', 'secondary_trim', {
        color: '#F59B23', roughness: 0.30, metalness: 0.04, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_garnish_berry', 'secondary_trim', {
        color: berryHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matWax = makeMat('mat_warmer_wax', 'primary_surface', {
        color: '#FFF3DC', roughness: 0.62, metalness: 0.0
    });
    const matFlame = makeMat('mat_warmer_flame', 'emissive_core', {
        color: flameHex, roughness: 0.16, metalness: 0.0,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_feast_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF2C6';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.fillStyle = '#FFF2C6';
        ctx.beginPath();
        ctx.arc(w * 0.22, h * 0.5, h * 0.12, 0, Math.PI * 2);
        ctx.arc(w * 0.78, h * 0.5, h * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.38)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FEAST', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, alphaTest: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.golden_honey;
        const bHex = rHex(applied.accentColor, p.berry);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_turkey_skin) matByName.mat_turkey_skin.color.set(p.skin);
        if (matByName.mat_turkey_crisp) matByName.mat_turkey_crisp.color.set(p.wing);
        if (matByName.mat_platter_porcelain) matByName.mat_platter_porcelain.color.set(p.platter);
        if (matByName.mat_platter_metal) matByName.mat_platter_metal.color.set(p.metal);
        if (matByName.mat_garnish_berry) matByName.mat_garnish_berry.color.set(bHex);
        if (matByName.mat_warmer_flame) {
            matByName.mat_warmer_flame.color.set(fHex);
            setDayEmissive(matByName.mat_warmer_flame, fHex, 0.28);
            setNightEmissive(matByName.mat_warmer_flame, fHex, 1.85);
        }
    });

    // 1. Brass Warming Trivet Stand & Localized Candle Warmer
    const trivetPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        trivetPts.push([Math.cos(a) * L.rTrivetX, L.standH, Math.sin(a) * L.rTrivetZ]);
    }
    const trivetRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(trivetPts, 0.0065 * S, 24, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('platter_trivet_rail', trivetRailGeo, matMetal)));
    trivetRailGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.82, 0], [L.rFoot, L.rFoot * 0.72],
        [L.rFoot * 0.74, L.rFoot * 1.45], [0, L.rFoot * 1.45]
    ], 10);
    const footAngles = [0.62, Math.PI - 0.62, Math.PI + 0.62, Math.PI * 2 - 0.62];
    for (let i = 0; i < footAngles.length; i++) {
        const a = footAngles[i];
        const fx = Math.cos(a) * L.rTrivetX;
        const fz = Math.sin(a) * L.rTrivetZ;
        const foot = makeMesh(`platter_trivet_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
        makeStrutBetween(`platter_trivet_post_${i + 1}`, [fx, L.rFoot * 1.0, fz], [fx, L.standH, fz], 0.0055 * S, matMetal, { embed: 0.004 * S, radialSeg: 8, parent: animGroup });
    }
    footGeo.dispose();

    makeStrutBetween('platter_trivet_cross_x', [-L.rTrivetX * 0.96, 0.011 * S, 0], [L.rTrivetX * 0.96, 0.011 * S, 0], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('platter_trivet_cross_z', [0, 0.011 * S, -L.rTrivetZ * 0.96], [0, 0.011 * S, L.rTrivetZ * 0.96], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('platter_trivet_drop_l', [-L.rTrivetX * 0.96, 0.011 * S, 0], [-L.rTrivetX * 0.96, L.standH, 0], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('platter_trivet_drop_r', [L.rTrivetX * 0.96, 0.011 * S, 0], [L.rTrivetX * 0.96, L.standH, 0], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('platter_trivet_drop_f', [0, 0.011 * S, L.rTrivetZ * 0.96], [0, L.standH, L.rTrivetZ * 0.96], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('platter_trivet_drop_b', [0, 0.011 * S, -L.rTrivetZ * 0.96], [0, L.standH, -L.rTrivetZ * 0.96], 0.004 * S, matMetal, { embed: 0.003 * S, radialSeg: 6, parent: animGroup });

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S], [0.026 * S, 0.006 * S], [0.030 * S, 0.018 * S],
        [0.026 * S, 0.018 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('warmer_candle_cup', saucerGeo, matMetal)));
    saucerGeo.dispose();

    const waxGeo = makeLatheProfile([
        [0, 0.009 * S], [0.022 * S, 0.009 * S], [0.022 * S, 0.017 * S], [0, 0.017 * S]
    ], 12);
    animGroup.add(makeMesh('warmer_candle_wax', waxGeo, matWax));
    waxGeo.dispose();

    const flameGeo = makeLatheProfile([
        [0, 0.016 * S], [0.0065 * S, 0.020 * S], [0.0045 * S, 0.026 * S], [0, 0.030 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('warmer_candle_flame', flameGeo, matFlame, false)));
    flameGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.009 * S, 0.003 * S, 2, 2.4));
    const plaqueMesh = makeMesh('platter_front_plaque', plaqueGeo, matMetal);
    plaqueMesh.position.set(0, L.standH * 0.62, L.rTrivetZ + 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('platter_plaque_crest', plaqueMesh, plaqueDecalMat, [0.056 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Oval Porcelain Serving Platter + Brass Rim + Twin Handles
    const platterGeo = makeLatheProfile([
        [0, L.platterY],
        [L.platterRx * 0.72, L.platterY],
        [L.platterRx * 0.80, L.platterY + 0.011 * S],
        [L.platterRx * 1.00, L.platterY + 0.022 * S],
        [L.platterRx * 0.99, L.platterY + 0.028 * S],
        [L.platterRx * 0.86, L.platterY + 0.027 * S],
        [L.platterRx * 0.75, L.platterY + 0.014 * S],
        [0, L.wellY]
    ], 28, [1.0, 1.0, L.platterAspect]);
    animGroup.add(markNamedPart(makeMesh('serving_platter_body', platterGeo, matPlatter)));
    platterGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.platterRx * 0.995, L.platterY + 0.026 * S, Math.sin(a) * L.platterRz * 0.995]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.0052 * S, 32, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('serving_platter_rim', rimGeo, matMetal)));
    rimGeo.dispose();

    const collarGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const hx = sgn * L.platterRx;
        const hPts = [
            [hx * 0.96, L.platterY + 0.025 * S, -0.044 * S],
            [hx * 1.08, L.platterY + 0.032 * S, -0.030 * S],
            [hx * 1.12, L.platterY + 0.036 * S, 0],
            [hx * 1.08, L.platterY + 0.032 * S, 0.030 * S],
            [hx * 0.96, L.platterY + 0.025 * S, 0.044 * S]
        ];
        const hGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, [0.0055 * S, 0.0072 * S, 0.0082 * S, 0.0072 * S, 0.0055 * S], 14, 8));
        animGroup.add(markNamedPart(makeMesh(`platter_handle_${sideTag}`, hGeo, matMetal)));
        hGeo.dispose();
        for (const [ci, cz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
            const col = makeMesh(`platter_handle_collar_${sideTag}_${ci}`, collarGeo, matMetal);
            col.position.set(hx * 0.98, L.platterY + 0.026 * S, cz);
            animGroup.add(col);
        }
    }
    collarGeo.dispose();

    // 3. Sculpted Hero Roast Turkey Anatomy
    const turkeyGroup = makeGroup('roast_turkey_hero');
    animGroup.add(turkeyGroup);

    const P = L.P;
    const torsoGeo = makeImplicitBlob([
        { pos: [0, 0, 0], rx: L.bodyRx, ry: L.bodyRy, rz: L.bodyRz },
        { pos: [0.036 * S * P, 0.028 * S * P, 0.030 * S * P], rx: 0.068 * S * P, ry: 0.054 * S * P, rz: 0.052 * S * P },
        { pos: [0.036 * S * P, 0.028 * S * P, -0.030 * S * P], rx: 0.068 * S * P, ry: 0.054 * S * P, rz: 0.052 * S * P },
        { pos: [0.082 * S * P, 0.005 * S * P, 0], rx: 0.048 * S * P, ry: 0.044 * S * P, rz: 0.050 * S * P },
        { pos: [-0.084 * S * P, -0.008 * S * P, 0], rx: 0.062 * S * P, ry: 0.050 * S * P, rz: 0.056 * S * P }
    ], { resolution: 22, blend: 0.036 * S * P, noiseAmp: 0.0022 * S, noiseFreq: 16, creaseAO: 0.16, seed: 42 });
    const torsoMesh = markNamedPart(makeMesh('turkey_roasted_body', torsoGeo, matSkin));
    torsoMesh.position.set(L.bodyCenterX, L.bodyCenterY, 0);
    turkeyGroup.add(torsoMesh);
    torsoGeo.dispose();

    // Golden Herb Stuffing at Rear Cavity (-X)
    const stuffingGeo = makeSmoothBlob(0.044 * S * P, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 4.2, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.05, seed: 11 });
    const stuffingMesh = markNamedPart(makeMesh('turkey_cavity_stuffing', stuffingGeo, matStuffing));
    stuffingMesh.position.set(L.bodyCenterX - L.bodyRx * 0.94, L.bodyCenterY - 0.008 * S * P, 0);
    turkeyGroup.add(stuffingMesh);
    stuffingGeo.dispose();

    const crumbGeo = makeRoundedBox(0.015 * S, 0.013 * S, 0.015 * S, 0.003 * S, 1, 2.2);
    for (const [ci, cx, cy, cz] of [
        [1, -0.022, 0.014, 0.016],
        [2, -0.028, -0.006, -0.018],
        [3, -0.025, 0.004, 0.002]
    ]) {
        const crumb = makeMesh(`turkey_stuffing_crumb_${ci}`, crumbGeo, matStuffing);
        crumb.position.set(L.bodyCenterX - L.bodyRx * 0.96 + cx * S * P, L.bodyCenterY - 0.008 * S * P + cy * S * P, cz * S * P);
        crumb.rotation.set((rand() - 0.5) * 0.6, (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.5);
        turkeyGroup.add(crumb);
    }
    crumbGeo.dispose();

    // Twin Drumsticks, Thighs, Ivory Bones & Paper Frill Cuffs
    const showFrills = hasCarvingSet || garnishDensity !== 'minimal';
    const drumLen = 0.112 * S * P;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [0.038 * S * P, 0.012 * S * P],
        [0.044 * S * P, 0.036 * S * P],
        [0.034 * S * P, 0.072 * S * P],
        [0.018 * S * P, 0.098 * S * P],
        [0.013 * S * P, drumLen],
        [0, drumLen]
    ], 14);
    const boneGeo = makeLatheProfile([
        [0, drumLen - 0.010 * S * P],
        [L.rBone, drumLen - 0.010 * S * P],
        [L.rBone * 0.86, drumLen + 0.022 * S * P],
        [L.rBone * 1.28, drumLen + 0.038 * S * P],
        [0, drumLen + 0.042 * S * P]
    ], 10);
    const knuckleGeo = new THREE.SphereGeometry(L.rBone * 0.95, 8, 6);
    const frillGeo = makeLatheProfile([
        [L.rBone * 0.92, drumLen + 0.006 * S * P],
        [L.rBone * 1.18, drumLen + 0.014 * S * P],
        [L.rBone * 2.15, drumLen + 0.052 * S * P],
        [L.rBone * 1.88, drumLen + 0.056 * S * P],
        [L.rBone * 1.05, drumLen + 0.018 * S * P],
        [L.rBone * 0.92, drumLen + 0.010 * S * P]
    ], 14);
    const bandGeo = makeLatheProfile([
        [L.rBone * 0.95, drumLen + 0.008 * S * P],
        [L.rBone * 1.26, drumLen + 0.011 * S * P],
        [L.rBone * 1.26, drumLen + 0.018 * S * P],
        [L.rBone * 0.95, drumLen + 0.019 * S * P]
    ], 12);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const thighGeo = makeSmoothBlob(0.046 * S * P, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.22, scaleY: 0.88, scaleZ: 0.78, seed: sgn > 0 ? 21 : 22 });
        const thigh = markNamedPart(makeMesh(`turkey_thigh_${sideTag}`, thighGeo, matSkin));
        thigh.position.set(L.bodyCenterX - 0.038 * S * P, L.bodyCenterY - 0.008 * S * P, sgn * L.bodyRz * 0.78);
        thigh.rotation.y = sgn * -0.18;
        turkeyGroup.add(thigh);
        thighGeo.dispose();

        const legGroup = makeGroup(`turkey_drumstick_group_${sideTag}`);
        legGroup.position.set(L.bodyCenterX - 0.052 * S * P, L.bodyCenterY - 0.002 * S * P, sgn * L.bodyRz * 0.80);
        legGroup.rotation.set(sgn * 0.26, sgn * 0.14, 0.78);
        turkeyGroup.add(legGroup);

        legGroup.add(markNamedPart(makeMesh(`turkey_drumstick_${sideTag}`, drumGeo, matSkin)));
        legGroup.add(makeMesh(`turkey_drum_bone_${sideTag}`, boneGeo, matBone));
        for (const [ki, kz] of [[1, -0.006 * S * P], [2, 0.006 * S * P]]) {
            const kn = makeMesh(`turkey_bone_knuckle_${sideTag}_${ki}`, knuckleGeo, matBone);
            kn.position.set(0, drumLen + 0.039 * S * P, kz);
            legGroup.add(kn);
        }
        if (showFrills) {
            legGroup.add(markNamedPart(makeMesh(`turkey_paper_frill_${sideTag}`, frillGeo, matPaper)));
            legGroup.add(makeMesh(`turkey_frill_tie_${sideTag}`, bandGeo, matBerry));
        }

        // Folded Crispy Wings
        const wingPts = [
            [L.bodyCenterX + 0.044 * S * P, L.bodyCenterY + 0.012 * S * P, sgn * L.bodyRz * 0.82],
            [L.bodyCenterX + 0.062 * S * P, L.bodyCenterY - 0.016 * S * P, sgn * (L.bodyRz * 1.02)],
            [L.bodyCenterX + 0.012 * S * P, L.bodyCenterY - 0.024 * S * P, sgn * (L.bodyRz * 0.98)],
            [L.bodyCenterX - 0.024 * S * P, L.bodyCenterY - 0.014 * S * P, sgn * (L.bodyRz * 0.84)]
        ];
        const wingGeo = makeTaperedTube(wingPts, [0.020 * S * P, 0.024 * S * P, 0.018 * S * P, 0.010 * S * P], 12, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
        turkeyGroup.add(markNamedPart(makeMesh(`turkey_wing_${sideTag}`, wingGeo, matWing)));
        wingGeo.dispose();
    }
    drumGeo.dispose();
    boneGeo.dispose();
    knuckleGeo.dispose();
    frillGeo.dispose();
    bandGeo.dispose();

    // Butcher's Truss Twine around Lower Ankles
    const twinePts = [
        [L.bodyCenterX - 0.118 * S * P, L.bodyCenterY + 0.042 * S * P, 0.072 * S * P],
        [L.bodyCenterX - 0.124 * S * P, L.bodyCenterY + 0.026 * S * P, 0],
        [L.bodyCenterX - 0.118 * S * P, L.bodyCenterY + 0.042 * S * P, -0.072 * S * P]
    ];
    const twineGeo = makeTaperedTube(twinePts, 0.0032 * S, 10, 6);
    turkeyGroup.add(makeMesh('turkey_truss_twine', twineGeo, matPaper));
    twineGeo.dispose();

    // 4. Garnish Bed, Roasted Vegetables, Cranberries & Hero Rosemary Accent
    const garnishGroup = makeGroup('platter_garnishes');
    animGroup.add(garnishGroup);

    if (garnishDensity !== 'minimal') {
        const leafCount = garnishDensity === 'feast' ? 10 : 6;
        const leafGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 4.5, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.92, seed: 33 });
        for (let i = 0; i < leafCount; i++) {
            const a = (i / leafCount) * Math.PI * 2 + 0.18;
            const lx = Math.cos(a) * L.platterRx * 0.68;
            const lz = Math.sin(a) * L.platterRz * 0.68;
            if (hasCarvingSet && lx > 0.03 * S && lz > 0.07 * S) continue;
            const leaf = makeMesh(`garnish_lettuce_${i + 1}`, leafGeo, matGreens);
            leaf.position.set(lx, L.wellY + 0.007 * S, lz);
            leaf.rotation.set((rand() - 0.5) * 0.16, -a + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.16);
            garnishGroup.add(leaf);
        }
        leafGeo.dispose();

        // Roasted Baby Potatoes
        const potGeo = makeSmoothBlob(L.rPotato, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.0, scaleX: 1.18, scaleY: 0.82, scaleZ: 0.94, seed: 51 });
        const potSpots = [
            [0.145, -0.065], [0.162, 0.005], [-0.145, -0.072], [-0.158, 0.068], [0.025, -0.118]
        ];
        const potLimit = garnishDensity === 'feast' ? potSpots.length : 3;
        for (let i = 0; i < potLimit; i++) {
            const [px, pz] = potSpots[i];
            const pot = makeMesh(`garnish_potato_${i + 1}`, potGeo, matPotato);
            pot.position.set(px * S, L.wellY + L.rPotato * 0.68, pz * S);
            pot.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.25);
            garnishGroup.add(pot);
        }
        potGeo.dispose();

        // Glazed Baby Carrots
        const carrotGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.006 * S], [0.009 * S, 0.036 * S], [0.004 * S, 0.062 * S], [0, 0.068 * S]
        ], 10);
        const carrotSpots = [
            [-0.085, -0.110, 0.45], [-0.048, -0.118, 0.72], [0.092, -0.098, -0.55], [-0.132, 0.092, 2.35]
        ];
        const carLimit = garnishDensity === 'feast' ? carrotSpots.length : 2;
        for (let i = 0; i < carLimit; i++) {
            const [cx, cz, cyaw] = carrotSpots[i];
            const car = makeMesh(`garnish_carrot_${i + 1}`, carrotGeo, matCarrot);
            car.position.set(cx * S, L.wellY + 0.011 * S, cz * S);
            car.rotation.set(0, cyaw, Math.PI * 0.48);
            garnishGroup.add(car);
        }
        carrotGeo.dispose();
    }

    if (garnishDensity === 'feast') {
        // Glossy Cranberries
        const berryGeo = new THREE.SphereGeometry(L.rBerry, 10, 8);
        const berrySpots = [
            [0.125, -0.088], [0.138, -0.072], [0.118, -0.070],
            [-0.122, -0.088], [-0.136, -0.074],
            [-0.088, 0.108], [-0.072, 0.116], [-0.068, 0.098]
        ];
        for (let i = 0; i < berrySpots.length; i++) {
            const [bx, bz] = berrySpots[i];
            const b = makeMesh(`garnish_cranberry_${i + 1}`, berryGeo, matBerry);
            b.position.set(bx * S, L.wellY + L.rBerry * 0.88, bz * S);
            garnishGroup.add(b);
        }
        berryGeo.dispose();

        // Citrus Wedges
        const wedgePts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI;
            wedgePts.push([Math.cos(a) * 0.026 * S, Math.sin(a) * 0.026 * S]);
        }
        const wedgeGeo = makeBeveledExtrude(wedgePts, 0.008 * S, 0.002 * S, { bevelSegments: 2 });
        for (const [wi, wx, wz, wyaw] of [
            [1, 0.168, -0.032, -0.5],
            [2, -0.168, -0.022, 2.4]
        ]) {
            const w = makeMesh(`garnish_citrus_slice_${wi}`, wedgeGeo, matCitrus);
            w.position.set(wx * S, L.wellY + 0.014 * S, wz * S);
            w.rotation.set(-0.32, wyaw, 0.18);
            garnishGroup.add(w);
        }
        wedgeGeo.dispose();

        // Asymmetric Hero Rosemary Sprig perched on Breast Crown + Platter Side Sprig
        const sprigStemGeo = makeTaperedTube([
            [0, 0, 0], [0.024 * S, 0.006 * S, 0.008 * S], [0.052 * S, 0.003 * S, 0.016 * S]
        ], [0.0026 * S, 0.0020 * S, 0.0012 * S], 8, 6);
        const needleGeo = makeRoundedBox(0.012 * S, 0.0028 * S, 0.0038 * S, 0.001 * S, 1, 2.2);
        const makeSprig = (prefix) => {
            const g = makeGroup(prefix);
            g.add(makeMesh(`${prefix}_stem`, sprigStemGeo, matHerb));
            for (let k = 0; k < 5; k++) {
                const u = 0.16 + k * 0.18;
                for (const sgn of [-1, 1]) {
                    const nd = makeMesh(`${prefix}_leaf_${k + 1}_${sgn > 0 ? 'l' : 'r'}`, needleGeo, matHerb);
                    nd.position.set(u * 0.052 * S, 0.004 * S, u * 0.016 * S + sgn * 0.005 * S);
                    nd.rotation.set(0, sgn * 0.65, 0.18);
                    g.add(nd);
                }
            }
            return g;
        };
        const heroSprig = makeSprig('garnish_rosemary_crown');
        heroSprig.position.set(L.bodyCenterX + 0.012 * S * P, L.bodyCenterY + L.bodyRy * 1.02, 0.014 * S * P);
        heroSprig.rotation.set(0.14, -0.45, -0.22);
        garnishGroup.add(heroSprig);

        const sideSprig = makeSprig('garnish_rosemary_platter');
        sideSprig.position.set(-0.025 * S, L.wellY + 0.012 * S, 0.106 * S);
        sideSprig.rotation.set(0, 0.35, 0.08);
        garnishGroup.add(sideSprig);
        sprigStemGeo.dispose();
        needleGeo.dispose();
    }

    // 5. Optional Sculpted Carving Knife & Two-Prong Carving Fork on Front-Right Rim
    if (hasCarvingSet) {
        const carveGroup = makeGroup('carving_utensils');
        carveGroup.position.set(0.088 * S, L.wellY + 0.014 * S, 0.118 * S);
        carveGroup.rotation.y = 0.32;
        animGroup.add(carveGroup);

        // Carving Knife
        const knifeGroup = makeGroup('carving_knife');
        carveGroup.add(knifeGroup);
        const kHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.013 * S, 0.015 * S, 0.004 * S, 2, 2.3));
        const kHandle = markNamedPart(makeMesh('carving_knife_handle', kHandleGeo, matWood));
        kHandle.position.set(0.042 * S, 0, 0);
        knifeGroup.add(kHandle);
        kHandleGeo.dispose();

        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.016 * S, 0.002 * S, 1, 2.4));
        const kBolster = makeMesh('carving_knife_bolster', bolsterGeo, matMetal);
        kBolster.position.set(0.006 * S, 0, 0);
        knifeGroup.add(kBolster);

        const bladePts = [
            [0.002 * S, -0.007 * S],
            [-0.072 * S, -0.006 * S],
            [-0.098 * S, 0.002 * S],
            [-0.082 * S, 0.007 * S],
            [0.002 * S, 0.007 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.003 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }));
        const kBlade = markNamedPart(makeMesh('carving_knife_blade', bladeGeo, matSteel));
        kBlade.position.set(0, -0.001 * S, 0);
        knifeGroup.add(kBlade);
        bladeGeo.dispose();

        // Carving Fork
        const forkGroup = makeGroup('carving_fork');
        forkGroup.position.set(-0.006 * S, 0.001 * S, 0.022 * S);
        forkGroup.rotation.y = -0.10;
        carveGroup.add(forkGroup);

        const fHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.012 * S, 0.013 * S, 0.004 * S, 2, 2.3));
        const fHandle = markNamedPart(makeMesh('carving_fork_handle', fHandleGeo, matWood));
        fHandle.position.set(0.038 * S, 0, 0);
        forkGroup.add(fHandle);
        fHandleGeo.dispose();

        const fBolster = makeMesh('carving_fork_bolster', bolsterGeo, matMetal);
        fBolster.position.set(0.005 * S, 0, 0);
        forkGroup.add(fBolster);
        bolsterGeo.dispose();

        makeStrutBetween('carving_fork_shank', [0.004 * S, 0, 0], [-0.042 * S, 0, 0], 0.0028 * S, matSteel, { embed: 0.002 * S, radialSeg: 6, parent: forkGroup });
        for (const [ti, tz] of [['l', 0.0065 * S], ['r', -0.0065 * S]]) {
            const tinePts = [
                [-0.038 * S, 0, 0],
                [-0.052 * S, 0.002 * S, tz],
                [-0.084 * S, 0.005 * S, tz]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.0024 * S, 0.0020 * S, 0.0009 * S], 8, 6);
            forkGroup.add(makeMesh(`carving_fork_tine_${ti}`, tineGeo, matSteel));
            tineGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_roast_turkey_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}