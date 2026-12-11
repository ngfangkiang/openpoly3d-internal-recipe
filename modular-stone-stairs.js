// Asset: modular_stone_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Walkable Dungeon Stair Module

export const meta = {
    id: 'modular_stone_stairs',
    name: 'Modular Stone Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_module'],
    sceneTags: ['dungeon', 'stairs', 'stone', 'modular', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'full_both', options: ['full_both', 'left_only', 'open_sides'] },
        hasTorchBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Stone Stairs', values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'full_both', hasTorchBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Open Steps', values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.0, stepCount: 4, balustradeStyle: 'open_sides', hasTorchBraziers: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Ascent', values: { colorway: 'sandstone_keep', accentColor: '', stairHeight: 2.0, stepCount: 8, balustradeStyle: 'full_both', hasTorchBraziers: true, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Night', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', stairHeight: 1.5, stepCount: 7, balustradeStyle: 'full_both', hasTorchBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Half-Rail Ruin', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stairHeight: 1.75, stepCount: 6, balustradeStyle: 'left_only', hasTorchBraziers: false, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_stone_floor', 'dungeon_corner_pillar', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const balustradeStyle = pick(options.balustradeStyle, ['full_both', 'left_only', 'open_sides'], 'full_both');
    const hasTorchBraziers = options.hasTorchBraziers !== undefined ? Boolean(options.hasTorchBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, balustradeStyle, hasTorchBraziers, nightMode });

    const profile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7784', trim: '#4B5360', darkStone: '#3B424D', iron: '#343A44', brass: '#CFA049', flame: '#FF9E2C', crest: '#9DA7B4' },
        sandstone_keep: { stone: '#C4A87E', trim: '#927856', darkStone: '#6E593E', iron: '#3A3E46', brass: '#D6A84E', flame: '#FF9E2C', crest: '#E3CBA5' },
        mossy_ruin: { stone: '#606F65', trim: '#455249', darkStone: '#343F38', iron: '#2F363D', brass: '#B6944A', flame: '#3FB950', crest: '#7A967E' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const hasLeftWall = balustradeStyle === 'full_both' || balustradeStyle === 'left_only';
    const hasRightWall = balustradeStyle === 'full_both';
    const cheekW = 0.22;
    const leftCheekW = hasLeftWall ? cheekW : 0;
    const rightCheekW = hasRightWall ? cheekW : 0;
    const basePlinthH = 0.08;
    const landingD = 0.44;
    const stairRunD = 2.0 - landingD;
    const riserH = (stairHeight - basePlinthH) / stepCount;
    const treadD = stairRunD / stepCount;
    const newelH = 0.62;
    const maxH = stairHeight + newelH + (hasTorchBraziers ? 0.34 : 0.12);

    const L = strictLayout({
        modW: 2.0,
        modD: 2.0,
        stairH: stairHeight,
        stepCount,
        basePlinthH,
        landingD,
        stairRunD,
        riserH,
        treadD,
        cheekW,
        leftCheekW,
        rightCheekW,
        treadSpanW: 2.0 - leftCheekW - rightCheekW,
        treadCenterX: (rightCheekW - leftCheekW) * 0.5,
        parapetRise: 0.44,
        newelW: 0.23,
        newelH,
        maxH
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.maxH], weathering: profile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.maxH], weathering: profile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_stair_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.maxH]
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_stair_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.crest;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.74, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.26, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.crest;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.1, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.82, metalness: 0.06, alphaTest: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_dark) matByName.mat_stair_dark.color.set(p.darkStone);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.35);
            setNightEmissive(matByName.mat_stair_flame, f, 1.6);
        }
    });

    const smooth = profile.smoothness || 2.5;

    // 1. Foundation Plinth (strictly 2.000m x 2.000m, flat mating X faces)
    const plinthGeo = makeRoundedBox(L.modW, L.basePlinthH, L.modD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('stair_foundation_plinth', plinthGeo, matTrim));
    plinthMesh.position.set(0, L.basePlinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // 2. Solid Sloped Carriage Core (inset from cheek inner faces to avoid coplanar X clashes)
    const coreW = L.treadSpanW - (hasLeftWall || hasRightWall ? 0.016 : 0.0);
    const corePts = [
        [-0.992, L.basePlinthH - 0.008],
        [0.985, L.basePlinthH - 0.008],
        [0.985, L.basePlinthH + L.riserH * 0.65],
        [-1.0 + L.landingD + 0.04, L.stairH - 0.04],
        [-0.992, L.stairH - 0.04]
    ];
    const coreGeo = makeBeveledExtrude(corePts, coreW, 0.006, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 });
    const coreMesh = markNamedPart(makeMesh('stair_carriage_core', coreGeo, matStone));
    coreMesh.position.set(L.treadCenterX, 0, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 3. Individual Chiseled Steps (non-overlapping risers + proud beveled nosing treads)
    const isFlushOpen = !hasLeftWall && !hasRightWall;
    const treadW = isFlushOpen ? L.modW : (L.treadSpanW - 0.008);
    const treadFlatOpts = isFlushOpen
        ? { segments: 2, smoothness: smooth, flatAxes: ['x'] }
        : { segments: 2, smoothness: smooth };
    const nosingH = Math.min(0.055, L.riserH * 0.34);
    const riserBlockH = Math.max(0.04, L.riserH - nosingH);

    for (let i = 0; i < L.stepCount; i++) {
        const zFront = 1.0 - i * L.treadD;
        const zCenter = zFront - L.treadD * 0.5;
        const yStepBot = L.basePlinthH + i * L.riserH;
        const yStepTop = yStepBot + L.riserH;

        const riserGeo = makeRoundedBox(treadW - (isFlushOpen ? 0.0 : 0.006), riserBlockH + 0.010, L.treadD - 0.012, 0.008, treadFlatOpts);
        const riserMesh = makeMesh(`stair_riser_${i + 1}`, riserGeo, matStone);
        riserMesh.position.set(L.treadCenterX, yStepBot + riserBlockH * 0.5 - 0.005, zCenter - 0.006);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const nosingD = L.treadD + 0.024;
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, nosingH, nosingD, 0.012, treadFlatOpts));
        const treadMesh = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, i % 2 === 0 ? matTrim : matStone));
        treadMesh.position.set(L.treadCenterX, yStepTop - nosingH * 0.5, zCenter + 0.008);
        animGroup.add(treadMesh);
        treadGeo.dispose();
    }

    // 4. Top Landing Deck & Curb Cap (flush at rear z = -1.000m, y = L.stairH)
    const landingSlabH = Math.min(0.09, L.riserH * 0.55);
    const landingGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, landingSlabH, L.landingD + 0.022, 0.012, treadFlatOpts));
    const landingMesh = markNamedPart(makeMesh('stair_top_landing', landingGeo, matTrim));
    landingMesh.position.set(L.treadCenterX, L.stairH - landingSlabH * 0.5, -1.0 + L.landingD * 0.5 + 0.011);
    animGroup.add(landingMesh);
    landingGeo.dispose();

    const curbGeo = makeRoundedBox(treadW - (isFlushOpen ? 0.0 : 0.012), 0.045, 0.06, 0.008, treadFlatOpts);
    const curbMesh = makeMesh('stair_landing_curb', curbGeo, matDarkStone);
    curbMesh.position.set(L.treadCenterX, L.stairH - landingSlabH - 0.022, -1.0 + 0.032);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    // 5. Rear Abutment Wall, Recessed Vaulted Alcove, Keystone & Iron Grate (Back-3/4 Polish)
    const alcoveW = Math.min(0.86, L.treadSpanW * 0.58);
    const alcoveH = Math.max(0.56, L.stairH - L.basePlinthH - 0.26);
    const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, 0.20, 0.075, 0.14, 0.012, { face: '-z' });
    const alcoveMesh = markNamedPart(makeMesh('stair_rear_alcove', alcoveGeo, matTrim));
    alcoveMesh.position.set(L.treadCenterX, L.basePlinthH + alcoveH * 0.5 + 0.02, -0.905);
    animGroup.add(alcoveMesh);
    alcoveGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.09], [0.11, 0.09], [0.075, -0.09], [-0.075, -0.09]],
        0.055, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('stair_rear_keystone', keystoneGeo, matTrim));
    keystoneMesh.position.set(L.treadCenterX, L.basePlinthH + alcoveH + 0.04, -0.992);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('decal_rear_crest', keystoneMesh, matCrestDecal, [0.11, 0.11], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Iron ventilation grate recessed cleanly inside rear alcove (offset Z bars prevent Z-fighting)
    const grateBarH = alcoveH - 0.15;
    const grateBarW = alcoveW - 0.15;
    const grateY = L.basePlinthH + alcoveH * 0.5 + 0.02;
    const vBarGeo = makeRoundedBox(0.024, grateBarH, 0.024, 0.005, 1, 2.4);
    for (let bi = -1; bi <= 1; bi++) {
        const vBar = makeMesh(`rear_grate_vbar_${bi + 2}`, vBarGeo, matIron);
        vBar.position.set(L.treadCenterX + bi * (grateBarW * 0.30), grateY, -0.932);
        animGroup.add(vBar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(grateBarW, 0.026, 0.022, 0.005, 1, 2.4);
    for (const [hi, hyOff] of [[-0.22], [0.22]].map((arr, idx) => [idx + 1, arr[0]])) {
        const hBar = makeMesh(`rear_grate_hbar_${hi}`, hBarGeo, matIron);
        hBar.position.set(L.treadCenterX, grateY + grateBarH * hyOff, -0.956);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    // 6. Protruding Ashlar Masonry Accent Blocks (deterministic anti-tiling relief, strictly inboard of x = ±0.92m)
    const ashlarSpecs = [
        [L.treadCenterX - alcoveW * 0.5 - 0.15, L.basePlinthH + alcoveH * 0.35, -0.995, 0.20, 0.12],
        [L.treadCenterX + alcoveW * 0.5 + 0.15, L.basePlinthH + alcoveH * 0.68, -0.995, 0.19, 0.11],
        [L.treadCenterX - alcoveW * 0.5 - 0.13, L.basePlinthH + alcoveH * 0.78, -0.995, 0.17, 0.10],
        [L.treadCenterX + alcoveW * 0.5 + 0.14, L.basePlinthH + alcoveH * 0.24, -0.995, 0.21, 0.12]
    ];
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[ai];
        if (Math.abs(ax) + aw * 0.5 <= 0.96 && ay + ah * 0.5 < L.stairH - 0.10) {
            const aGeo = makeRoundedBox(aw, ah, 0.024, 0.006, 1, 2.4);
            const aMesh = makeMesh(`rear_ashlar_${ai + 1}`, aGeo, ai % 2 === 0 ? matTrim : matDarkStone);
            aMesh.position.set(ax, ay, az);
            aMesh.rotation.z = (rand() - 0.5) * 0.03;
            animGroup.add(aMesh);
            aGeo.dispose();
        }
    }

    // 7. Stone Cheek Parapets, Sloped Coping, Newel Posts & Wrought-Iron Handrails
    const activeSides = [];
    if (hasLeftWall) activeSides.push(1);
    if (hasRightWall) activeSides.push(-1);

    const cheekPts = [
        [-0.992, L.basePlinthH - 0.008],
        [0.992, L.basePlinthH - 0.008],
        [0.992, L.basePlinthH + L.parapetRise],
        [-1.0 + L.landingD, L.stairH + L.parapetRise * 0.62],
        [-0.992, L.stairH + L.parapetRise * 0.62]
    ];
    const copingPts = [
        [-0.990, L.stairH + L.parapetRise * 0.62 - 0.006],
        [-1.0 + L.landingD, L.stairH + L.parapetRise * 0.62 - 0.006],
        [0.990, L.basePlinthH + L.parapetRise - 0.006],
        [0.990, L.basePlinthH + L.parapetRise + 0.068],
        [-1.0 + L.landingD - 0.02, L.stairH + L.parapetRise * 0.62 + 0.068],
        [-0.990, L.stairH + L.parapetRise * 0.62 + 0.068]
    ];

    const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekW, 0.008, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 });
    const copingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(copingPts, L.cheekW - 0.012, 0.010, { axis: 'x', cornerRadius: 0.010, bevelSegments: 2 }));

    const rRail = 0.020;
    const rCollar = 0.032;
    const brazierAnchors = [];

    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (1.0 - L.cheekW * 0.5);

        const cheekMesh = markNamedPart(makeMesh(`stair_cheek_wall_${tag}`, cheekGeo, matStone));
        cheekMesh.position.set(wallX, 0, 0);
        animGroup.add(cheekMesh);

        const copingMesh = makeMesh(`stair_cheek_coping_${tag}`, copingGeo, matTrim);
        copingMesh.position.set(sgn * (1.0 - L.cheekW * 0.5 - 0.006), 0, 0);
        animGroup.add(copingMesh);

        // Front & Rear Square Newel Posts (caps inset <= 0.994m so total width remains strictly 2.000m)
        const newelX = sgn * (1.0 - L.newelW * 0.5 - 0.006);
        const frontNewelBaseY = L.basePlinthH;
        const frontNewelTopY = frontNewelBaseY + L.newelH;
        const rearNewelBaseY = L.stairH - 0.08;
        const rearNewelTopY = L.stairH + L.newelH;

        const frontPostGeo = makeRoundedBox(L.newelW - 0.010, L.newelH, L.newelW - 0.010, 0.012, 2, smooth);
        const frontPost = markNamedPart(makeMesh(`newel_front_${tag}`, frontPostGeo, matTrim));
        frontPost.position.set(newelX, frontNewelBaseY + L.newelH * 0.5, 0.86);
        animGroup.add(frontPost);
        frontPostGeo.dispose();

        const frontCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, 0.068, L.newelW, 0.012, 2, smooth));
        const frontCap = makeMesh(`newel_front_cap_${tag}`, frontCapGeo, matDarkStone);
        frontCap.position.set(newelX, frontNewelTopY + 0.028, 0.86);
        animGroup.add(frontCap);
        frontCapGeo.dispose();

        const rearPostH = rearNewelTopY - rearNewelBaseY;
        const rearPostGeo = makeRoundedBox(L.newelW - 0.010, rearPostH, L.newelW - 0.010, 0.012, 2, smooth);
        const rearPost = markNamedPart(makeMesh(`newel_rear_${tag}`, rearPostGeo, matTrim));
        rearPost.position.set(newelX, rearNewelBaseY + rearPostH * 0.5, -0.84);
        animGroup.add(rearPost);
        rearPostGeo.dispose();

        const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, 0.068, L.newelW, 0.012, 2, smooth));
        const rearCap = makeMesh(`newel_rear_cap_${tag}`, rearCapGeo, matDarkStone);
        rearCap.position.set(newelX, rearNewelTopY + 0.028, -0.84);
        animGroup.add(rearCap);
        rearCapGeo.dispose();

        // Wrought-Iron Handrail + Vertical Balusters + Brass Collars
        const pFront = [newelX, frontNewelTopY - 0.05, 0.82];
        const pRear = [newelX, rearNewelTopY - 0.05, -0.80];
        makeStrutBetween(`handrail_bar_${tag}`, pFront, pRear, [rRail, rRail], matIron, {
            embed: 0.04, radialSeg: 8, parent: animGroup
        });

        for (let bi = 1; bi <= 3; bi++) {
            const t = bi / 4;
            const bz = pFront[2] + (pRear[2] - pFront[2]) * t;
            const byTop = pFront[1] + (pRear[1] - pFront[1]) * t;
            const byBot = L.basePlinthH + L.parapetRise + (L.stairH + L.parapetRise * 0.62 - (L.basePlinthH + L.parapetRise)) * t;
            makeStrutBetween(`baluster_${tag}_${bi}`, [newelX, byBot - 0.01, bz], [newelX, byTop, bz], [0.012, 0.012], matIron, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });
            const collarGeo = new THREE.CylinderGeometry(rCollar * 0.72, rCollar * 0.72, 0.026, 8);
            const collar = makeMesh(`baluster_collar_${tag}_${bi}`, collarGeo, matBrass);
            collar.position.set(newelX, byBot + 0.055, bz);
            animGroup.add(collar);
            collarGeo.dispose();
        }

        // Outer side relief blocks on cheek wall (inset strictly inside |x| <= 0.996m)
        const sideRelGeo = makeRoundedBox(0.016, 0.14, 0.26, 0.005, 1, 2.4);
        const sideRel = makeMesh(`cheek_relief_${tag}`, sideRelGeo, matDarkStone);
        sideRel.position.set(sgn * (1.0 - 0.012), L.basePlinthH + 0.24, -0.35);
        animGroup.add(sideRel);
        sideRelGeo.dispose();

        brazierAnchors.push({ tag, x: newelX, y: frontNewelTopY + 0.056, z: 0.86 });
    }
    cheekGeo.dispose();
    copingGeo.dispose();

    // 8. Optional Iron Torch Braziers (mounted on front newels, or low corner plinths if open_sides)
    if (hasTorchBraziers) {
        if (brazierAnchors.length === 0) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const px = sgn * 0.84;
                const pedH = 0.26;
                const pedGeo = makeRoundedBox(0.18, pedH, 0.18, 0.012, 2, smooth);
                const ped = makeMesh(`brazier_plinth_${tag}`, pedGeo, matDarkStone);
                ped.position.set(px, L.basePlinthH + L.riserH + pedH * 0.5 - 0.02, 0.84);
                animGroup.add(ped);
                pedGeo.dispose();
                brazierAnchors.push({ tag, x: px, y: L.basePlinthH + L.riserH + pedH - 0.02, z: 0.84 });
            }
        }

        const rBowl = 0.095;
        const rStem = 0.032;
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.058, 0.0],
            [0.062, 0.018],
            [rStem, 0.032],
            [rStem * 0.85, 0.075],
            [rBowl * 0.68, 0.105],
            [rBowl, 0.165],
            [rBowl + 0.012, 0.182],
            [rBowl * 0.86, 0.186],
            [rBowl * 0.70, 0.135],
            [0.0, 0.125]
        ], 12);

        const rFlame = 0.058;
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(rFlame, 0));

        for (const anchor of brazierAnchors) {
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${anchor.tag}`, bowlGeo, matIron));
            bowl.position.set(anchor.x, anchor.y - 0.008, anchor.z);
            animGroup.add(bowl);

            const ringGeo = new THREE.TorusGeometry(rBowl * 0.96, 0.011, 6, 12);
            const ring = makeMesh(`brazier_band_${anchor.tag}`, ringGeo, matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(anchor.x, anchor.y + 0.165, anchor.z);
            animGroup.add(ring);
            ringGeo.dispose();

            const flame = markNamedPart(makeMesh(`brazier_flame_${anchor.tag}`, flameGeo, matFlame, false));
            flame.scale.set(0.85, 1.35, 0.85);
            flame.position.set(anchor.x, anchor.y + 0.195, anchor.z);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders (OBB Sloped Walkable Ramp + Rear Landing + Optional Parapets)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    const slopeRad = Math.atan2(L.stairH - L.basePlinthH, L.stairRunD);
    const rampLen = Math.hypot(L.stairRunD, L.stairH - L.basePlinthH);
    addCollider({
        name: 'col_stairs_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [L.treadCenterX, (L.basePlinthH + L.stairH) * 0.5 - 0.12, L.landingD * 0.5],
        rot: [slopeRad, 0, 0],
        halfExtents: [L.treadSpanW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stairs_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -1.0 + L.landingD * 0.5],
        halfExtents: [L.modW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_balustrade_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (1.0 - L.cheekW * 0.5), (L.stairH + L.newelH) * 0.5, 0],
            halfExtents: [L.cheekW * 0.5, (L.stairH + L.newelH) * 0.5, L.modD * 0.5],
            layer: 'architecture'
        });
    }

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