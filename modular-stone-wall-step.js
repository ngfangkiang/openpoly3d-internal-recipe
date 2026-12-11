// Asset: modular_stone_wall_step | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular stone wall with integrated stepped stone treads, recessed sigil alcove,
// rear buttress detailing, optional wrought-iron handrail & wall lantern sconce.

export const meta = {
    id: 'modular_stone_wall_step',
    name: 'Modular Stone Wall Step',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stepped_traversal', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'wall', 'step', 'stairs', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_merlon', options: ['stepped_merlon', 'flat_coping', 'beveled_parapet'] },
        hasHandrailAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Stepped Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, stepCount: 4, topTrimStyle: 'stepped_merlon', hasHandrailAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Wall Step',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, stepCount: 3, topTrimStyle: 'flat_coping', hasHandrailAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Keep Battlement',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, stepCount: 5, topTrimStyle: 'stepped_merlon', hasHandrailAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Crypt',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, stepCount: 4, topTrimStyle: 'beveled_parapet', hasHandrailAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Parapet',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, stepCount: 3, topTrimStyle: 'beveled_parapet', hasHandrailAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_stone_wall_corner',
        'modular_stone_wall_arch',
        'modular_stone_floor_tile',
        'dungeon_wall_torch_sconce'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_merlon', 'flat_coping', 'beveled_parapet'], 'stepped_merlon');
    const hasHandrailAndLantern = options.hasHandrailAndLantern !== undefined ? Boolean(options.hasHandrailAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stepCount, topTrimStyle, hasHandrailAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B5260', step: '#7B8492', iron: '#343A44', brass: '#C99A49', flame: '#FF9E2C', sigilBg: '#3E4552' },
        sandstone_keep: { stone: '#C4A87E', trim: '#8F7655', step: '#D2B991', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C', sigilBg: '#7A6345' },
        mossy_ruin: { stone: '#5F6E64', trim: '#445048', step: '#708075', iron: '#2F353C', brass: '#B6944B', flame: '#3FB950', sigilBg: '#38453D' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        stairSpanX: 1.64,
        stepDepth: 0.52,
        treadH: 0.075,
        stepRise: 0.22,
        totalRise: stepCount * 0.22,
        alcoveW: 0.84,
        alcoveH: 0.72,
        alcoveCenterY: Math.max(stepCount * 0.22 + 0.68, wallHeight - 0.96),
        rPost: 0.024,
        rRail: 0.020,
        rBolt: 0.015,
        rCore: 0.048,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStep = makeMat('mat_step_stone', 'stone_mineral', {
        color: pal.step, roughness: 0.80, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_wall_sigil_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.sigilBg,
            primaryColor: pal.step,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.78,
        metalness: 0.08,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_step_stone) matByName.mat_step_stone.color.set(p.step);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.30);
            setNightEmissive(matByName.mat_lantern_core, f, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked 3-Tier Masonry Wall (Flat X Mating Faces, Shared aoYRange)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftMesh = markNamedPart(makeMesh(
        'wall_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Side framing pilasters inset strictly inside |x| <= 0.992m
    const pilasterH = shaftH - 0.016;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, pilasterH, L.wallD + 0.055, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * 0.915, L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    // 2. Top Trim Structure Variants (Strictly inside |x| <= 0.992m)
    const topY = L.wallH;
    if (topTrimStyle === 'stepped_merlon') {
        const merlonPositions = [-0.66, 0, 0.66];
        const merlonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.20, L.wallD + 0.03, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.10, L.wallD + 0.05, 0.012, 1, L.smooth));
        for (let i = 0; i < merlonPositions.length; i++) {
            const mx = merlonPositions[i];
            const mBase = markNamedPart(makeMesh(`wall_merlon_base_${i + 1}`, merlonBaseGeo, matStone));
            mBase.position.set(mx, topY + 0.10, 0);
            const mCap = makeMesh(`wall_merlon_cap_${i + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, topY + 0.25, 0);
            animGroup.add(mBase, mCap);
        }
        merlonBaseGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'beveled_parapet') {
        const parapetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.96, 0], [0.96, 0], [0.88, 0.18], [-0.88, 0.18]],
            L.wallD + 0.02, 0.014, { axis: 'z', cornerRadius: 0.014 }
        ));
        const parapet = markNamedPart(makeMesh('wall_beveled_parapet', parapetGeo, matTrim));
        parapet.position.set(0, topY, 0);
        animGroup.add(parapet);
        parapetGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, L.wallD + 0.06, 0.014, 1, L.smooth));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`wall_parapet_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matStep);
            fin.position.set(sgn * 0.88, topY + 0.20, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.08, L.wallD + 0.09, 0.012, 1, L.smooth));
        for (const [ci, cx] of [[1, -0.64], [2, 0], [3, 0.64]]) {
            const cap = markNamedPart(makeMesh(`top_coping_cap_${ci}`, copingGeo, matStep));
            cap.position.set(cx, topY + 0.04, 0);
            animGroup.add(cap);
        }
        copingGeo.dispose();
    }

    // 3. Upper Recessed Alcove + Keystone + Carved Sigil Plaque Decal (+Z Front)
    const alcoveD = 0.12;
    const alcoveRecess = 0.075;
    const alcoveMesh = markNamedPart(makeMesh(
        'wall_alcove_frame',
        makeRecessedPanel(L.alcoveW, L.alcoveH, alcoveD, 0.075, alcoveRecess, 0.012),
        matTrim
    ));
    alcoveMesh.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.045);
    animGroup.add(alcoveMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.068, -0.10], [-0.068, -0.10]],
        0.13, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matStep));
    keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.02, L.wallD * 0.5 + 0.06);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const plaqueW = L.alcoveW - 0.24;
    const plaqueH = L.alcoveH - 0.22;
    const plaqueMesh = markNamedPart(makeMesh(
        'wall_sigil_plaque',
        makeRoundedBox(plaqueW, plaqueH, 0.036, 0.008, 1, L.smooth),
        matTrim
    ));
    plaqueMesh.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.045 + alcoveD * 0.5 - alcoveRecess + 0.020);
    animGroup.add(plaqueMesh);

    mountSurfaceDecal('wall_sigil_decal', plaqueMesh, matSigilDecal, [plaqueW * 0.86, plaqueH * 0.86], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 4. Integrated Stepped Stone Stairs Along +Z Face (Zero Coplanar Z-Fighting)
    const stepW = L.stairSpanX / stepCount;
    const startX = -L.stairSpanX * 0.5;
    const wallFrontZ = L.wallD * 0.5;
    const stepTopAnchors = [];

    for (let i = 0; i < stepCount; i++) {
        const sx = startX + (i + 0.5) * stepW;
        const stepTopY = (i + 1) * L.stepRise;
        const riserH = Math.max(0.06, stepTopY - L.treadH);
        const riserD = L.stepDepth - 0.035;

        const riserGeo = makeRoundedBox(stepW - 0.008, riserH, riserD, 0.010, 1, L.smooth);
        const riser = markNamedPart(makeMesh(`step_riser_${i + 1}`, riserGeo, matStone));
        riser.position.set(sx, riserH * 0.5, wallFrontZ - 0.015 + riserD * 0.5);
        animGroup.add(riser);
        riserGeo.dispose();

        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW - 0.002, L.treadH, L.stepDepth, 0.014, 2, L.smooth));
        const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matStep));
        tread.position.set(sx, stepTopY - L.treadH * 0.5, wallFrontZ - 0.010 + L.stepDepth * 0.5);
        tread.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(tread);
        treadGeo.dispose();

        stepTopAnchors.push([sx, stepTopY, wallFrontZ + L.stepDepth - 0.075]);
    }

    // Flanking stone stair cheek buttresses inset cleanly inside |x| <= 0.990m
    const cheekLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.stepRise + 0.14, L.stepDepth + 0.04, 0.014, 1, L.smooth));
    const cheekLow = markNamedPart(makeMesh('stair_buttress_r', cheekLowGeo, matTrim));
    cheekLow.position.set(-0.90, (L.stepRise + 0.14) * 0.5, wallFrontZ - 0.010 + (L.stepDepth + 0.04) * 0.5);
    animGroup.add(cheekLow);
    cheekLowGeo.dispose();

    const cheekHighH = L.totalRise + 0.14;
    const cheekHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, cheekHighH, L.stepDepth + 0.04, 0.014, 1, L.smooth));
    const cheekHigh = markNamedPart(makeMesh('stair_buttress_l', cheekHighGeo, matTrim));
    cheekHigh.position.set(0.90, cheekHighH * 0.5, wallFrontZ - 0.010 + (L.stepDepth + 0.04) * 0.5);
    animGroup.add(cheekHigh);
    cheekHighGeo.dispose();

    // 5. Seed-Driven Protruding Ashlar Stone Relief (Front & Back, Inboard of |x| <= 0.84m)
    const frontAshlars = [
        [-0.72, L.alcoveCenterY + 0.12, 0.24, 0.13],
        [0.72, L.alcoveCenterY - 0.10, 0.22, 0.14],
        [-0.68, L.alcoveCenterY - 0.34, 0.20, 0.12],
        [0.68, L.alcoveCenterY + 0.32, 0.25, 0.12]
    ];
    for (let i = 0; i < frontAshlars.length; i++) {
        const [ax, ay, aw, ah] = frontAshlars[i];
        if (ay < L.totalRise + 0.20 || ay > L.wallH - L.corniceH - 0.12) continue;
        const aGeo = makeRoundedBox(aw, ah, 0.026, 0.007, 1, L.smooth);
        const aMesh = makeMesh(`front_ashlar_${i + 1}`, aGeo, matStep);
        aMesh.position.set(ax, ay, wallFrontZ + 0.006);
        aMesh.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 6. Back-3/4 Architectural Detailing (-Z Rear Face)
    const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, shaftH * 0.86, 0.11, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const rb = markNamedPart(makeMesh(`rear_buttress_${sgn > 0 ? 'l' : 'r'}`, rearButtressGeo, matTrim));
        rb.position.set(sgn * 0.62, L.dadoH + shaftH * 0.43, -L.wallD * 0.5 - 0.042);
        animGroup.add(rb);
    }
    rearButtressGeo.dispose();

    const rearStringcourse = markNamedPart(makeMesh(
        'rear_stringcourse',
        makeRoundedBox(1.86, 0.10, 0.08, 0.010, 1, L.smooth),
        matTrim
    ));
    rearStringcourse.position.set(0, L.dadoH + shaftH * 0.56, -L.wallD * 0.5 - 0.028);
    animGroup.add(rearStringcourse);

    const rearAshlars = [
        [-0.24, L.dadoH + 0.44, 0.28, 0.14],
        [0.26, L.dadoH + 0.86, 0.26, 0.13],
        [0.0, L.dadoH + shaftH * 0.78, 0.30, 0.14]
    ];
    for (let i = 0; i < rearAshlars.length; i++) {
        const [rx, ry, rw, rh] = rearAshlars[i];
        const rGeo = makeRoundedBox(rw, rh, 0.024, 0.007, 1, L.smooth);
        const rMesh = makeMesh(`rear_ashlar_${i + 1}`, rGeo, matStep);
        rMesh.position.set(rx, ry, -L.wallD * 0.5 - 0.006);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.24, 0.028, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = markNamedPart(makeMesh(`rear_tieplate_${tag}`, tiePlateGeo, matIron));
        plate.position.set(sgn * 0.62, L.dadoH + shaftH * 0.56, -L.wallD * 0.5 - 0.096);
        const bolt = makeMesh(`rear_tiebolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(sgn * 0.62, L.dadoH + shaftH * 0.56, -L.wallD * 0.5 - 0.102);
        animGroup.add(plate, bolt);
    }
    tiePlateGeo.dispose();
    boltGeo.dispose();

    // 7. Optional Wrought-Iron Handrail & Wall Lantern Sconce (Structure Toggle)
    if (hasHandrailAndLantern) {
        const railH = 0.72;
        const firstAnchor = stepTopAnchors[0];
        const lastAnchor = stepTopAnchors[stepTopAnchors.length - 1];
        const midAnchor = stepTopAnchors[Math.floor(stepTopAnchors.length * 0.5)];
        const postBases = [
            [firstAnchor[0] - stepW * 0.25, firstAnchor[1], firstAnchor[2]],
            [midAnchor[0], midAnchor[1], midAnchor[2]],
            [lastAnchor[0] + stepW * 0.25, lastAnchor[1], lastAnchor[2]]
        ];

        const baseFlangeGeo = makeRoundedBox(0.085, 0.032, 0.085, 0.006, 1, 2.5);
        const finialBallGeo = new THREE.SphereGeometry(L.rPost * 1.35, 8, 6);
        const railTopPts = [];

        for (let i = 0; i < postBases.length; i++) {
            const [px, py, pz] = postBases[i];
            const topPt = [px, py + railH, pz];
            railTopPts.push(topPt);

            const flange = makeMesh(`handrail_flange_${i + 1}`, baseFlangeGeo, matIron);
            flange.position.set(px, py + 0.012, pz);
            animGroup.add(flange);

            makeStrutBetween(`handrail_post_${i + 1}`, [px, py - 0.015, pz], topPt, L.rPost, matIron, {
                embed: 0.01, radialSeg: 8, parent: animGroup
            });

            const finial = makeMesh(`handrail_finial_${i + 1}`, finialBallGeo, matBrass);
            finial.position.set(topPt[0], topPt[1] + 0.022, topPt[2]);
            animGroup.add(finial);
        }
        baseFlangeGeo.dispose();
        finialBallGeo.dispose();

        const pStart = railTopPts[0];
        const pEnd = railTopPts[railTopPts.length - 1];
        makeStrutBetween('handrail_top_bar', pStart, pEnd, L.rRail, matIron, {
            embed: 0.025, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween(
            'handrail_mid_bar',
            [pStart[0], pStart[1] - 0.28, pStart[2]],
            [pEnd[0], pEnd[1] - 0.28, pEnd[2]],
            L.rRail * 0.72,
            matIron,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        // Mounted Iron Wall Lantern Sconce on the upper-left pier (+X)
        const lx = 0.66;
        const ly = L.alcoveCenterY + 0.14;
        const lz = wallFrontZ + 0.16;

        const sconcePlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.5)),
            matIron
        ));
        sconcePlate.position.set(lx, ly, wallFrontZ + 0.012);
        animGroup.add(sconcePlate);

        makeStrutBetween('lantern_arm_top', [lx, ly + 0.07, wallFrontZ], [lx, ly + 0.07, lz + 0.02], 0.016, matIron, {
            embed: 0.012, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween('lantern_arm_brace', [lx, ly - 0.08, wallFrontZ + 0.01], [lx, ly + 0.06, lz - 0.02], 0.013, matIron, {
            embed: 0.012, radialSeg: 6, parent: animGroup
        });

        const lanternCap = makeMesh('lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.045, 0.15, 0.010, 1, 2.5)), matIron);
        lanternCap.position.set(lx, ly + 0.045, lz);
        const lanternBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.038, 0.13, 0.008, 1, 2.5)), matIron);
        lanternBase.position.set(lx, ly - 0.135, lz);
        const lanternGlass = makeMesh('lantern_glass', makeRoundedBox(0.115, 0.145, 0.115, 0.008, 1, 2.6), matGlass, false);
        lanternGlass.position.set(lx, ly - 0.045, lz);
        const lanternCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matFlame, false));
        lanternCore.position.set(lx, ly - 0.045, lz);
        animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    }

    // 8. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, wallFrontZ + 0.105], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, (L.wallD + 0.04) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_steps',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalRise * 0.5, wallFrontZ + L.stepDepth * 0.5],
        halfExtents: [0.96, L.totalRise * 0.5, L.stepDepth * 0.5],
        layer: 'architecture'
    });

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