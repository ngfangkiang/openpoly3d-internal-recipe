// Asset: castle_stone_merlon | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m castle battlement merlon with recessed arrow-slit, rear banquette, coping variants, and wrought-iron brazier.

export const meta = {
    id: 'castle_stone_merlon',
    name: 'Castle Stone Merlon',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_battlement', 'archer_cover'],
    sceneTags: ['castle', 'medieval', 'merlon', 'battlement', 'crenellation', 'stone', 'modular', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_keep', options: ['granite_keep', 'limestone_citadel', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beveled_coping', options: ['beveled_coping', 'gable_cap', 'machicolated'] },
        hasWallBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Keep Merlon', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.4, topTrimStyle: 'beveled_coping', hasWallBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Parapet', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.0, topTrimStyle: 'beveled_coping', hasWallBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Machicolated Bastion', values: { colorway: 'limestone_citadel', accentColor: '', wallHeight: 2.8, topTrimStyle: 'machicolated', hasWallBrazier: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Brazier', values: { colorway: 'granite_keep', accentColor: '#FF9E2C', wallHeight: 2.4, topTrimStyle: 'machicolated', hasWallBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Gable Merlon', values: { colorway: 'mossy_bastion', accentColor: '#3FB950', wallHeight: 2.6, topTrimStyle: 'gable_cap', hasWallBrazier: false, nightMode: false } }
    },
    relatedAssets: ['castle_corner_turret_parapet', 'castle_machicolation_wall', 'castle_wall_walkway_slab', 'castle_iron_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_keep', 'limestone_citadel', 'mossy_bastion'], 'granite_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 2.8, 2.4);
    const topTrimStyle = pick(options.topTrimStyle, ['beveled_coping', 'gable_cap', 'machicolated'], 'beveled_coping');
    const hasWallBrazier = options.hasWallBrazier !== undefined ? Boolean(options.hasWallBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_keep: { stone: '#78808C', trim: '#535B66', recess: '#2A2F38', iron: '#343B44', brass: '#D4A24C', heraldBg: '#8E2934', flame: '#FF9E2C' },
        limestone_citadel: { stone: '#C6B497', trim: '#958268', recess: '#42392E', iron: '#3A4048', brass: '#D9AE56', heraldBg: '#2A5599', flame: '#FF9E2C' },
        mossy_bastion: { stone: '#68776B', trim: '#4A574D', recess: '#262F28', iron: '#2F363C', brass: '#C49A48', heraldBg: '#2F6844', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_keep;
    const flameHex = resolveHex(accentColor, pal.flame);
    const capHeight = topTrimStyle === 'gable_cap' ? 0.30 : 0.16;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.46,
        dadoH: 0.30,
        sillH: 0.14,
        breastworkH: 1.18,
        banquetteH: 0.26,
        banquetteD: 0.22,
        merlonW: 1.16,
        merlonD: 0.44,
        capH: capHeight,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_merlon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_merlon_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matRecess = makeMat('mat_merlon_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.92, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_merlon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_merlon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_merlon_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_merlon_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_keep;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_merlon_stone) matByName.mat_merlon_stone.color.set(p.stone);
        if (matByName.mat_merlon_trim) matByName.mat_merlon_trim.color.set(p.trim);
        if (matByName.mat_merlon_recess) matByName.mat_merlon_recess.color.set(p.recess);
        if (matByName.mat_merlon_iron) matByName.mat_merlon_iron.color.set(p.iron);
        if (matByName.mat_merlon_brass) matByName.mat_merlon_brass.color.set(p.brass);
        if (matByName.mat_merlon_flame) {
            matByName.mat_merlon_flame.color.set(f);
            setDayEmissive(matByName.mat_merlon_flame, f, 0.32);
            setNightEmissive(matByName.mat_merlon_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m seamless parapet tiers (flatAxes: ['x'] for zero tiling seams)
    const dado = markNamedPart(makeMesh(
        'parapet_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const shaftH = L.breastworkH - L.dadoH - L.sillH;
    const shaft = markNamedPart(makeMesh(
        'parapet_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaft);

    const sillDepth = topTrimStyle === 'machicolated' ? L.wallD + 0.14 : L.wallD + 0.07;
    const sillZ = topTrimStyle === 'machicolated' ? 0.035 : 0;
    const stringcourse = markNamedPart(makeMesh(
        'parapet_stringcourse',
        makeRoundedBox(L.wallW, L.sillH, sillDepth, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    stringcourse.position.set(0, L.breastworkH - L.sillH * 0.5, sillZ);
    animGroup.add(stringcourse);

    const banquette = markNamedPart(makeMesh(
        'parapet_banquette_step',
        makeRoundedBox(L.wallW, L.banquetteH, L.banquetteD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    banquette.position.set(0, L.banquetteH * 0.5, -(L.wallD * 0.5 + L.banquetteD * 0.5 - 0.015));
    animGroup.add(banquette);

    // 2. Hero merlon tooth + left/right crenel embrasure sill caps
    const merlonBodyH = L.wallH - L.breastworkH - L.capH;
    const merlonCore = markNamedPart(makeMesh(
        'merlon_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, merlonBodyH, L.merlonD, 0.018, 2, L.smooth)),
        matStone
    ));
    merlonCore.position.set(0, L.breastworkH + merlonBodyH * 0.5, 0);
    animGroup.add(merlonCore);

    const crenelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39, 0.055, L.merlonD + 0.05, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cCap = makeMesh(`crenel_sill_cap_${tag}`, crenelCapGeo, matTrim);
        cCap.position.set(sgn * 0.795, L.breastworkH + 0.024, 0);
        animGroup.add(cCap);
    }
    crenelCapGeo.dispose();

    // 3. Top trim silhouette variants (beveled_coping | gable_cap | machicolated)
    const capBaseY = L.wallH - L.capH;
    if (topTrimStyle === 'gable_cap') {
        const gableW = L.merlonW + 0.14;
        const gablePts = [
            [-gableW * 0.5, 0],
            [gableW * 0.5, 0],
            [gableW * 0.5, 0.06],
            [0.05, L.capH],
            [-0.05, L.capH],
            [-gableW * 0.5, 0.06]
        ];
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.merlonD + 0.10, 0.014, { axis: 'z', cornerRadius: 0.014 }));
        const gableCap = markNamedPart(makeMesh('merlon_gable_cap', gableGeo, matTrim));
        gableCap.position.set(0, capBaseY - 0.01, 0);
        animGroup.add(gableCap);
        gableGeo.dispose();

        const ridge = makeMesh('merlon_gable_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.06, L.merlonD + 0.12, 0.012, 1, 2.5)), matTrim);
        ridge.position.set(0, L.wallH - 0.015, 0);
        animGroup.add(ridge);

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.11, 0.014, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`merlon_gable_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
            fin.position.set(sgn * (gableW * 0.5 - 0.06), capBaseY + 0.075, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else {
        const capW = L.merlonW + 0.12;
        const capD = L.merlonD + 0.10;
        const copingPts = [
            [-capW * 0.5, 0],
            [capW * 0.5, 0],
            [capW * 0.5, L.capH * 0.45],
            [capW * 0.42, L.capH],
            [-capW * 0.42, L.capH],
            [-capW * 0.5, L.capH * 0.45]
        ];
        const copingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(copingPts, capD, 0.014, { axis: 'z', cornerRadius: 0.012 }));
        const copingCap = markNamedPart(makeMesh('merlon_coping_cap', copingGeo, matTrim));
        copingCap.position.set(0, capBaseY - 0.008, 0);
        animGroup.add(copingCap);
        copingGeo.dispose();

        const jointGeo = makeRoundedBox(0.022, 0.018, capD - 0.04, 0.004, 1, 2.5);
        for (const [ji, jx] of [-0.26, 0.26].entries()) {
            const jRib = makeMesh(`coping_joint_rib_${ji + 1}`, jointGeo, matStone);
            jRib.position.set(jx, L.wallH - 0.004, 0);
            animGroup.add(jRib);
        }
        jointGeo.dispose();
    }

    if (topTrimStyle === 'machicolated') {
        const corbelUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, 0.14, 0.012, 1, 2.6));
        const corbelLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.15, 0.09, 0.010, 1, 2.6));
        for (const [ci, cx] of [-0.68, 0, 0.68].entries()) {
            const cUp = makeMesh(`machicolation_corbel_top_${ci + 1}`, corbelUpperGeo, matTrim);
            cUp.position.set(cx, L.breastworkH - L.sillH - 0.06, L.wallD * 0.5 + 0.045);
            const cLow = makeMesh(`machicolation_corbel_bot_${ci + 1}`, corbelLowerGeo, matTrim);
            cLow.position.set(cx, L.breastworkH - L.sillH - 0.19, L.wallD * 0.5 + 0.022);
            animGroup.add(cUp, cLow);
        }
        corbelUpperGeo.dispose();
        corbelLowerGeo.dispose();
    }

    // 4. Recessed front arrow-slit & rear archer niche (back planes strictly proud of host face)
    const slitY = L.breastworkH + merlonBodyH * 0.50;
    const slitH = Math.min(0.66, merlonBodyH * 0.64);
    const arrowFrame = markNamedPart(makeMesh(
        'merlon_arrow_slit_frame',
        makeRecessedPanel(0.28, slitH, 0.056, 0.055, 0.036, 0.010, { face: '+z' }),
        matTrim
    ));
    arrowFrame.position.set(0, slitY, L.merlonD * 0.5 + 0.020);
    animGroup.add(arrowFrame);

    const slitVert = makeMesh('arrow_slit_vertical', makeRoundedBox(0.052, slitH - 0.14, 0.022, 0.005, 1, 2.4), matRecess);
    slitVert.position.set(0, slitY, L.merlonD * 0.5 + 0.024);
    const slitCross = makeMesh('arrow_slit_crossbar', makeRoundedBox(0.15, 0.044, 0.022, 0.005, 1, 2.4), matRecess);
    slitCross.position.set(0, slitY + slitH * 0.12, L.merlonD * 0.5 + 0.024);
    animGroup.add(slitVert, slitCross);

    const rearNiche = markNamedPart(makeMesh(
        'merlon_rear_archer_niche',
        makeRecessedPanel(0.46, Math.min(0.72, merlonBodyH * 0.68), 0.056, 0.065, 0.034, 0.010, { face: '-z' }),
        matTrim
    ));
    rearNiche.position.set(0, slitY, -(L.merlonD * 0.5 + 0.020));
    animGroup.add(rearNiche);

    // 5. Staggered corner quoins & subtle protruding ashlar stones (strictly inboard of |x| <= 0.88)
    const quoinLongGeo = makeRoundedBox(0.16, 0.15, L.merlonD + 0.024, 0.010, 1, 2.5);
    const quoinShortGeo = makeRoundedBox(0.11, 0.15, L.merlonD + 0.024, 0.010, 1, 2.5);
    const qLevels = [0.22, 0.52, 0.80];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let qi = 0; qi < qLevels.length; qi++) {
            const isLong = qi % 2 === 0;
            const qW = isLong ? 0.16 : 0.11;
            const q = makeMesh(`merlon_quoin_${tag}_${qi + 1}`, isLong ? quoinLongGeo : quoinShortGeo, matTrim);
            q.position.set(sgn * (L.merlonW * 0.5 - qW * 0.5 + 0.010), L.breastworkH + merlonBodyH * qLevels[qi], 0);
            animGroup.add(q);
        }
    }
    quoinLongGeo.dispose();
    quoinShortGeo.dispose();

    const ashlarSpecs = [
        [-0.72, 0.56, L.wallD * 0.5 + 0.008, 0.26, 0.14],
        [0.68, 0.78, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [-0.32, 0.84, L.wallD * 0.5 + 0.008, 0.22, 0.12],
        [0.72, 0.54, -(L.wallD * 0.5 + 0.008), 0.25, 0.14],
        [-0.66, 0.82, -(L.wallD * 0.5 + 0.008), 0.24, 0.13],
        [0.24, 0.62, -(L.wallD * 0.5 + 0.008), 0.22, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const st = makeMesh(`parapet_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.5), i % 2 === 0 ? matTrim : matStone);
        st.position.set(ax, ay, az);
        st.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(st);
    }

    // 6. Heraldic iron-rimmed shield plaque & decal on front breastwork
    const shieldW = 0.38;
    const shieldH = 0.42;
    const shieldPlate = markNamedPart(makeMesh(
        'heraldic_shield_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.036, 0.014, 2, 2.5)),
        matIron
    ));
    shieldPlate.position.set(0, L.dadoH + shaftH * 0.50, L.wallD * 0.5 + 0.014);
    animGroup.add(shieldPlate);

    mountSurfaceDecal('heraldic_shield_decal', shieldPlate, matHeraldry, [shieldW * 0.86, shieldH * 0.86], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPos = [[-0.14, 0.16], [0.14, 0.16], [-0.14, -0.16], [0.14, -0.16]];
    for (let ri = 0; ri < rivetPos.length; ri++) {
        const rv = makeMesh(`shield_rivet_${ri + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetPos[ri][0], L.dadoH + shaftH * 0.50 + rivetPos[ri][1], L.wallD * 0.5 + 0.034);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 7. Rear iron hoist/tether ring (back_34 detail & asymmetric balance)
    const ringBoss = makeMesh('rear_iron_ring_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.04, 0.010, 1, 2.6)), matIron);
    ringBoss.position.set(-0.74, 0.82, -(L.wallD * 0.5 + 0.014));
    const ringGeo = new THREE.TorusGeometry(0.055, 0.013, 6, 12);
    const rearRing = makeMesh('rear_iron_ring', ringGeo, matIron);
    rearRing.position.set(-0.74, 0.77, -(L.wallD * 0.5 + 0.042));
    rearRing.rotation.x = 0.22;
    animGroup.add(ringBoss, rearRing);
    ringGeo.dispose();

    // 8. Asymmetric wrought-iron wall brazier (structure toggle)
    if (hasWallBrazier) {
        const bx = 0.40;
        const by = L.breastworkH + merlonBodyH * 0.44;
        const bzWall = L.merlonD * 0.5;

        const wallPlate = markNamedPart(makeMesh('brazier_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.22, 0.032, 0.008, 1, 2.6)), matIron));
        wallPlate.position.set(bx, by, bzWall + 0.010);
        animGroup.add(wallPlate);

        makeStrutBetween('brazier_arm_upper', [bx, by + 0.05, bzWall], [bx, by + 0.07, bzWall + 0.20], 0.016, matIron, { embed: 0.015, parent: animGroup });
        makeStrutBetween('brazier_arm_brace', [bx, by - 0.07, bzWall], [bx, by + 0.05, bzWall + 0.18], 0.013, matIron, { embed: 0.015, parent: animGroup });

        const bowlGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.11, 0.068, 0.12, 8));
        const bowl = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
        bowl.position.set(bx, by + 0.11, bzWall + 0.21);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.112, 0.012, 6, 12);
        rimGeo.rotateX(Math.PI * 0.5);
        const bowlRim = makeMesh('brazier_bowl_rim', rimGeo, matBrass);
        bowlRim.position.set(bx, by + 0.17, bzWall + 0.21);
        animGroup.add(bowlRim);
        rimGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.082, 1));
        emberGeo.scale(1.0, 0.45, 1.0);
        const embers = makeMesh('brazier_embers', emberGeo, matFlame, false);
        embers.position.set(bx, by + 0.175, bzWall + 0.21);
        animGroup.add(embers);
        emberGeo.dispose();

        const flameMainGeo = makeFaceted(new THREE.OctahedronGeometry(0.070, 0));
        flameMainGeo.scale(0.82, 1.55, 0.82);
        const flameMain = markNamedPart(makeMesh('brazier_flame_main', flameMainGeo, matFlame, false));
        flameMain.position.set(bx, by + 0.265, bzWall + 0.21);
        animGroup.add(flameMain);
        flameMainGeo.dispose();

        const flameTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        flameTipGeo.scale(0.75, 1.4, 0.75);
        const flameTip = makeMesh('brazier_flame_tip', flameTipGeo, matFlame, false);
        flameTip.position.set(bx + 0.022, by + 0.325, bzWall + 0.195);
        flameTip.rotation.z = -0.18;
        animGroup.add(flameTip);
        flameTipGeo.dispose();
    }

    // 9. Sockets & Gameplay-Ready Colliders (embrasures left open for projectiles)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + shaftH * 0.50, L.wallD * 0.5 + 0.036], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addCollider({
        name: 'col_parapet_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.breastworkH * 0.5, -0.04],
        halfExtents: [L.wallW * 0.5, L.breastworkH * 0.5, (L.wallD + L.banquetteD) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_merlon_tooth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.breastworkH + (L.wallH - L.breastworkH) * 0.5, 0],
        halfExtents: [(L.merlonW + 0.12) * 0.5, (L.wallH - L.breastworkH) * 0.5, (L.merlonD + 0.10) * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}