// Asset: charred_stone_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m charred stone wall segment with 3-tier masonry, recessed scorch alcove, top trim variants & ember brazier.

export const meta = {
    id: 'charred_stone_wall',
    name: 'Charred Stone Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'charred_masonry'],
    sceneTags: ['dungeon', 'wall', 'charred', 'stone', 'modular', 'ruin', 'volcanic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scorched_basalt', options: ['scorched_basalt', 'ash_granite', 'obsidian_cinder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'cornice', 'broken_parapet'] },
        hasEmberBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Scorched Fortress Wall',
            values: { colorway: 'scorched_basalt', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasEmberBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cinder Wall',
            values: { colorway: 'scorched_basalt', accentColor: '', wallHeight: 2.6, topTrimStyle: 'cornice', hasEmberBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ash Battlement',
            values: { colorway: 'ash_granite', accentColor: '', wallHeight: 3.4, topTrimStyle: 'crenellated', hasEmberBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Smoldering Night Ruin',
            values: { colorway: 'obsidian_cinder', accentColor: '#FF5E1A', wallHeight: 3.0, topTrimStyle: 'broken_parapet', hasEmberBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Shattered Ash Parapet',
            values: { colorway: 'ash_granite', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'broken_parapet', hasEmberBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['charred_stone_archway', 'charred_stone_corner_pillar', 'iron_ember_brazier_stand', 'cracked_basalt_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scorched_basalt', 'ash_granite', 'obsidian_cinder'], 'scorched_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'cornice', 'broken_parapet'], 'crenellated');
    const hasEmberBrazier = options.hasEmberBrazier !== undefined ? Boolean(options.hasEmberBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasEmberBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        scorched_basalt: { stone: '#4E535C', charred: '#2B2D33', trim: '#3D424B', iron: '#2F353E', brass: '#9E7B42', ember: '#FF6B1A' },
        ash_granite: { stone: '#767B82', charred: '#383A40', trim: '#5B6068', iron: '#343A44', brass: '#B68C49', ember: '#FF9E2C' },
        obsidian_cinder: { stone: '#363A44', charred: '#1E2026', trim: '#474B58', iron: '#282E36', brass: '#A67A3C', ember: '#FF4E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.scorched_basalt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const topCapH = topTrimStyle === 'cornice' ? 0.08 : 0.28;
    const dadoH = 0.44;
    const corniceH = 0.20;
    const shaftH = wallHeight - dadoH - corniceH - topCapH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        shaftH,
        corniceH,
        topCapH,
        corniceY: dadoH + shaftH,
        alcoveW: 0.90,
        alcoveH: Math.min(1.26, shaftH - 0.34),
        alcoveD: 0.09,
        alcoveRecess: 0.055,
        rearRecessD: 0.08,
        rearRecessDepth: 0.048,
        buttressX: 0.78,
        buttressW: 0.22,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_charred_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matCharred = makeMat('mat_charred_soot', 'stone_mineral', {
        color: pal.charred, roughness: 0.92, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_charred_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_charred_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_charred_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matEmber = makeMat('mat_charred_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.40,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScorchDecal = makeCanvasDecal('mat_scorch_plume', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.72, w * 0.05, w * 0.5, h * 0.45, w * 0.52);
        grad.addColorStop(0, 'rgba(18, 16, 18, 0.88)');
        grad.addColorStop(0.5, 'rgba(32, 28, 30, 0.52)');
        grad.addColorStop(1, 'rgba(32, 28, 30, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(14, 12, 14, 0.78)';
        ctx.lineWidth = Math.max(3, w * 0.018);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.48, h * 0.84);
        ctx.lineTo(w * 0.42, h * 0.56);
        ctx.lineTo(w * 0.52, h * 0.32);
        ctx.lineTo(w * 0.46, h * 0.14);
        ctx.stroke();

        ctx.lineWidth = Math.max(2, w * 0.010);
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.42);
        ctx.moveTo(w * 0.52, h * 0.32);
        ctx.lineTo(w * 0.68, h * 0.22);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.92, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scorched_basalt;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_charred_stone) matByName.mat_charred_stone.color.set(p.stone);
        if (matByName.mat_charred_soot) matByName.mat_charred_soot.color.set(p.charred);
        if (matByName.mat_charred_trim) matByName.mat_charred_trim.color.set(p.trim);
        if (matByName.mat_charred_iron) matByName.mat_charred_iron.color.set(p.iron);
        if (matByName.mat_charred_brass) matByName.mat_charred_brass.color.set(p.brass);
        if (matByName.mat_charred_ember) {
            matByName.mat_charred_ember.color.set(eHex);
            setDayEmissive(matByName.mat_charred_ember, eHex, 0.40);
            setNightEmissive(matByName.mat_charred_ember, eHex, 1.65);
        }
    });

    // Tier 1: Seamless 2.0m Dado Base & Chamfered Plinth Rails
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matCharred
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const plinthRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.075, 0.036, 0.010, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const rail = makeMesh(`wall_dado_rail_${tag}`, plinthRailGeo, matTrim);
        rail.position.set(0, L.dadoH - 0.045, sgn * (L.wallD * 0.5 + 0.026));
        animGroup.add(rail);
    }
    plinthRailGeo.dispose();

    // Tier 2: Seamless 2.0m Core Shaft & Stepped Buttress Pilasters
    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const buttressH = L.shaftH - 0.016;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, buttressH, L.wallD + 0.072, 0.014, 1, L.smoothness));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.04, 0.095, L.wallD + 0.10, 0.014, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * L.buttressX, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, buttressCapGeo, matCharred);
        cap.position.set(sgn * L.buttressX, L.corniceY - 0.056, 0);
        animGroup.add(cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // Front & Rear Recessed Charred Alcoves
    const alcoveCenterY = L.dadoH + L.shaftH * 0.50;
    const frontAlcove = markNamedPart(makeMesh(
        'wall_front_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, L.alcoveRecess, 0.010, { face: '+z' }),
        matCharred
    ));
    frontAlcove.position.set(0, alcoveCenterY, L.wallD * 0.5 + L.alcoveD * 0.5 - 0.012);
    animGroup.add(frontAlcove);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.11], [0.11, 0.11], [0.075, -0.10], [-0.075, -0.10]],
        0.095, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('wall_alcove_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, alcoveCenterY + L.alcoveH * 0.5 + 0.02, L.wallD * 0.5 + 0.036);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rearAlcove = markNamedPart(makeMesh(
        'wall_rear_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH * 0.86, L.rearRecessD, 0.072, L.rearRecessDepth, 0.010, { face: '-z' }),
        matCharred
    ));
    rearAlcove.position.set(0, alcoveCenterY, -(L.wallD * 0.5 + L.rearRecessD * 0.5 - 0.012));
    animGroup.add(rearAlcove);

    mountSurfaceDecal('wall_scorch_decal_front', frontAlcove, matScorchDecal, [0.58, 0.68], {
        face: '+z', insideRecess: true, recessDepth: L.alcoveRecess, surfaceOffset: 0.005, offsetUV: [0, 0.12]
    });
    mountSurfaceDecal('wall_scorch_decal_back', rearAlcove, matScorchDecal, [0.56, 0.62], {
        face: '-z', insideRecess: true, recessDepth: L.rearRecessDepth, surfaceOffset: 0.005, offsetUV: [0, 0.06]
    });

    // Protruding Charred Ashlar Relief Stones (Front & Back, strictly inboard of |x| <= 0.84)
    const ashlarSpecs = [
        [-0.56, L.dadoH + 0.28, L.wallD * 0.5 + 0.008, 0.22, 0.13, matCharred],
        [0.57, L.dadoH + 0.56, L.wallD * 0.5 + 0.008, 0.20, 0.14, matTrim],
        [-0.58, L.corniceY - 0.34, L.wallD * 0.5 + 0.008, 0.21, 0.12, matTrim],
        [0.56, L.corniceY - 0.26, L.wallD * 0.5 + 0.008, 0.23, 0.13, matCharred],
        [-0.56, L.dadoH + 0.44, -(L.wallD * 0.5 + 0.008), 0.22, 0.14, matCharred],
        [0.57, L.corniceY - 0.38, -(L.wallD * 0.5 + 0.008), 0.21, 0.13, matTrim]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, aMat] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.032, 0.008, 1, L.smoothness);
        const stone = makeMesh(`wall_ashlar_${i + 1}`, aGeo, aMat);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.055;
        animGroup.add(stone);
        aGeo.dispose();
    }

    // Charred Basalt Fracture Ribs & Localized Ember Fissures (<= 10% accent area)
    const fissureSpecs = [
        [-0.58, L.dadoH + L.shaftH * 0.46, 0.18],
        [0.58, L.dadoH + L.shaftH * 0.58, -0.22]
    ];
    for (let i = 0; i < fissureSpecs.length; i++) {
        const [fx, fy, fRotZ] = fissureSpecs[i];
        const crackGeo = makeFaceted(makeRoundedBox(0.052, 0.28, 0.024, 0.006, 1, 2.2));
        const crack = makeMesh(`wall_charred_crack_${i + 1}`, crackGeo, matCharred);
        crack.position.set(fx, fy, L.wallD * 0.5 + 0.006);
        crack.rotation.z = fRotZ;
        animGroup.add(crack);
        crackGeo.dispose();

        const veinGeo = makeFaceted(makeRoundedBox(0.018, 0.19, 0.016, 0.004, 1, 2.2));
        const vein = makeMesh(`wall_ember_fissure_${i + 1}`, veinGeo, matEmber, false);
        vein.position.set(fx, fy, L.wallD * 0.5 + 0.015);
        vein.rotation.z = fRotZ;
        animGroup.add(vein);
        veinGeo.dispose();
    }

    // Wrought Iron Masonry Tie-Bars & Rivet Bosses (Front & Back)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.068, 0.032, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.026, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clampY = L.dadoH + L.shaftH * 0.78;
        const clampFront = markNamedPart(makeMesh(`wall_iron_clamp_${tag}`, clampGeo, matIron));
        clampFront.position.set(sgn * L.buttressX, clampY, L.wallD * 0.5 + 0.040);
        animGroup.add(clampFront);

        const clampBack = makeMesh(`wall_iron_clamp_back_${tag}`, clampGeo, matIron);
        clampBack.position.set(sgn * L.buttressX, clampY, -(L.wallD * 0.5 + 0.040));
        animGroup.add(clampBack);

        const rivetFront = makeMesh(`wall_iron_rivet_${tag}`, rivetGeo, matBrass);
        rivetFront.position.set(sgn * L.buttressX, clampY, L.wallD * 0.5 + 0.056);
        animGroup.add(rivetFront);

        const rivetBack = makeMesh(`wall_iron_rivet_back_${tag}`, rivetGeo, matBrass);
        rivetBack.position.set(sgn * L.buttressX, clampY, -(L.wallD * 0.5 + 0.056));
        animGroup.add(rivetBack);
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // Tier 3: Seamless 2.0m Cornice, Dentil Corbels & Top Trim Silhouette
    const cornice = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.corniceY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.085, 0.052, 0.008, 1, L.smoothness));
    const dentilXs = [-0.78, -0.39, 0.0, 0.39, 0.78];
    for (let i = 0; i < dentilXs.length; i++) {
        const dentil = makeMesh(`wall_dentil_${i + 1}`, dentilGeo, matCharred);
        dentil.position.set(dentilXs[i], L.corniceY - 0.036, L.wallD * 0.5 + 0.032);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    const topBaseY = L.corniceY + L.corniceH;
    if (topTrimStyle === 'crenellated') {
        const merlonXs = [-0.66, 0.0, 0.66];
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.topCapH - 0.055, L.wallD + 0.02, 0.014, 1, L.smoothness));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.065, L.wallD + 0.06, 0.012, 1, L.smoothness));
        for (let i = 0; i < merlonXs.length; i++) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(merlonXs[i], topBaseY + (L.topCapH - 0.055) * 0.5 - 0.008, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`wall_merlon_cap_${i + 1}`, merlonCapGeo, matCharred);
            mCap.position.set(merlonXs[i], L.wallH - 0.0325, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'broken_parapet') {
        const brokenSpecs = [
            [-0.70, 0.36, L.topCapH * 0.92, -0.04, matStone],
            [-0.24, 0.32, L.topCapH * 0.54, 0.07, matCharred],
            [0.28, 0.34, L.topCapH * 0.42, -0.09, matCharred],
            [0.72, 0.36, L.topCapH * 0.82, 0.05, matTrim]
        ];
        for (let i = 0; i < brokenSpecs.length; i++) {
            const [bx, bw, bh, bRot, bMat] = brokenSpecs[i];
            const bGeo = makeFaceted(makeRoundedBox(bw, bh, L.wallD + 0.01, 0.014, 1, 2.2));
            const block = markNamedPart(makeMesh(`wall_broken_stone_${i + 1}`, bGeo, bMat));
            block.position.set(bx, topBaseY + bh * 0.5 - 0.012, (rand() - 0.5) * 0.018);
            block.rotation.z = bRot;
            animGroup.add(block);
            bGeo.dispose();
        }
        const rubbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.068, 0));
        for (const [ri, rx, rz] of [[1, -0.02, 0.04], [2, 0.48, -0.05]]) {
            const rub = makeMesh(`wall_top_rubble_${ri}`, rubbleGeo, matCharred);
            rub.position.set(rx, topBaseY + 0.042, rz);
            rub.rotation.set(rand() * 0.5, rand() * 1.2, rand() * 0.4);
            animGroup.add(rub);
        }
        rubbleGeo.dispose();
    } else {
        const capSlab = markNamedPart(makeMesh(
            'wall_cap_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(1.94, L.topCapH, L.wallD + 0.04, 0.014, 1, L.smoothness)),
            matCharred
        ));
        capSlab.position.set(0, topBaseY + L.topCapH * 0.5 - 0.004, 0);
        animGroup.add(capSlab);

        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.042, L.wallD - 0.04, 0.010, 1, L.smoothness));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const coping = makeMesh(`wall_coping_${tag}`, copingGeo, matTrim);
            coping.position.set(sgn * 0.46, L.wallH + 0.012, 0);
            animGroup.add(coping);
        }
        copingGeo.dispose();
    }

    // Optional Wall-Mounted Iron Ember Brazier (Structure Knob)
    if (hasEmberBrazier) {
        const brazierY = alcoveCenterY - L.alcoveH * 0.24;
        const brazierZ = L.wallD * 0.5 + 0.16;

        const plate = markNamedPart(makeMesh(
            'brazier_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        plate.position.set(0, brazierY - 0.04, L.wallD * 0.5 + 0.030);
        animGroup.add(plate);

        makeStrutBetween('brazier_arm_l', [-0.06, brazierY - 0.12, L.wallD * 0.5 + 0.032], [-0.09, brazierY + 0.02, brazierZ], 0.018, matIron, { parent: animGroup, embed: 0.015 });
        makeStrutBetween('brazier_arm_r', [0.06, brazierY - 0.12, L.wallD * 0.5 + 0.032], [0.09, brazierY + 0.02, brazierZ], 0.018, matIron, { parent: animGroup, embed: 0.015 });

        const bowlGeo = makeLatheProfile([
            [0, -0.055], [0.045, -0.052], [0.105, -0.020], [0.145, 0.045], [0.155, 0.068], [0.125, 0.068], [0.095, 0.018], [0, 0.012]
        ], 12);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        bowl.position.set(0, brazierY + 0.04, brazierZ);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(0.148, 0.014, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('brazier_cage_ring', cageRingGeo, matBrass);
        cageRing.position.set(0, brazierY + 0.135, brazierZ);
        animGroup.add(cageRing);
        cageRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const bx = Math.cos(ang) * 0.138;
            const bz = Math.sin(ang) * 0.138;
            makeStrutBetween(
                `brazier_bar_${i + 1}`,
                [bx * 0.85, brazierY + 0.06, brazierZ + bz * 0.85],
                [bx, brazierY + 0.14, brazierZ + bz],
                0.010, matIron, { parent: animGroup, embed: 0.012 }
            );
        }

        const coalGeo = makeFaceted(new THREE.DodecahedronGeometry(0.105, 0));
        coalGeo.scale(1.0, 0.52, 1.0);
        const coalBed = makeMesh('brazier_coal_bed', coalGeo, matCharred);
        coalBed.position.set(0, brazierY + 0.085, brazierZ);
        animGroup.add(coalBed);
        coalGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const emberOffsets = [[0, 0.125, 0], [-0.048, 0.112, 0.032], [0.045, 0.114, -0.028]];
        for (let i = 0; i < emberOffsets.length; i++) {
            const emb = makeMesh(`brazier_ember_${i + 1}`, emberGeo, matEmber, false);
            emb.position.set(emberOffsets[i][0], brazierY + emberOffsets[i][1], brazierZ + emberOffsets[i][2]);
            emb.rotation.set(rand(), rand(), rand());
            animGroup.add(emb);
        }
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, alcoveCenterY + L.alcoveH * 0.18, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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