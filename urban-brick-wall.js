// Asset: urban_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, static_diorama, shared world-Y AO)
// Features: 3-tier urban masonry, recessed arch bay, configurable parapet/railing, utility lamp & conduit

export const meta = {
    id: 'urban_brick_wall',
    name: 'Urban Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_facade'],
    sceneTags: ['urban', 'brick', 'wall', 'modular', 'city', 'street', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'classic_red_brick',
            options: ['classic_red_brick', 'weathered_ochre', 'charcoal_loft']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        brickReliefRows: { type: 'integer', group: 'proportion', default: 4, min: 2, max: 6, step: 1 },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'coping_stone',
            options: ['coping_stone', 'cast_iron_railing', 'parapet_dentil']
        },
        hasUtilityFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Brick',
            values: {
                colorway: 'classic_red_brick',
                accentColor: '',
                wallHeight: 3.0,
                brickReliefRows: 4,
                topTrimStyle: 'coping_stone',
                hasUtilityFixtures: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Wall',
            values: {
                colorway: 'classic_red_brick',
                accentColor: '',
                wallHeight: 2.4,
                brickReliefRows: 2,
                topTrimStyle: 'coping_stone',
                hasUtilityFixtures: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Parapet Facade',
            values: {
                colorway: 'weathered_ochre',
                accentColor: '',
                wallHeight: 3.6,
                brickReliefRows: 6,
                topTrimStyle: 'parapet_dentil',
                hasUtilityFixtures: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Alley Loft',
            values: {
                colorway: 'charcoal_loft',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                brickReliefRows: 4,
                topTrimStyle: 'cast_iron_railing',
                hasUtilityFixtures: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Ochre Railing Wall',
            values: {
                colorway: 'weathered_ochre',
                accentColor: '#00E5FF',
                wallHeight: 2.8,
                brickReliefRows: 3,
                topTrimStyle: 'cast_iron_railing',
                hasUtilityFixtures: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'urban_brick_corner_pillar',
        'urban_alley_iron_gate',
        'urban_street_lamp_post',
        'urban_brick_window_wall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(
        options.colorway,
        ['classic_red_brick', 'weathered_ochre', 'charcoal_loft'],
        'classic_red_brick'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const brickReliefRows = clampInt(options.brickReliefRows, 2, 6, 4);
    const topTrimStyle = pick(
        options.topTrimStyle,
        ['coping_stone', 'cast_iron_railing', 'parapet_dentil'],
        'coping_stone'
    );
    const hasUtilityFixtures = options.hasUtilityFixtures !== undefined ? Boolean(options.hasUtilityFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        wallHeight,
        brickReliefRows,
        topTrimStyle,
        hasUtilityFixtures,
        nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_red_brick: {
            brick: '#9B483B',
            brickAccent: '#7C352B',
            concrete: '#8A8F98',
            mortar: '#645955',
            iron: '#323842',
            brass: '#C99B49',
            lamp: '#FF9E2C',
            plaqueBg: '#27303C',
            plaqueText: '#F4EDE1'
        },
        weathered_ochre: {
            brick: '#B47D4E',
            brickAccent: '#8F5E38',
            concrete: '#9C9486',
            mortar: '#6F6354',
            iron: '#3A3E46',
            brass: '#D4A24C',
            lamp: '#FFB44C',
            plaqueBg: '#3A3229',
            plaqueText: '#FFF4E0'
        },
        charcoal_loft: {
            brick: '#4D525B',
            brickAccent: '#393E46',
            concrete: '#777E89',
            mortar: '#2F343C',
            iron: '#242931',
            brass: '#C49A52',
            lamp: '#FF9E2C',
            plaqueBg: '#1D222B',
            plaqueText: '#E6EDF3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_brick;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const dadoH = 0.46;
    const corniceH = 0.18;
    const shaftH = wallHeight - dadoH - corniceH;
    const bayH = Math.min(1.52, Math.max(0.96, shaftH * 0.62));
    const bayCenterY = dadoH + shaftH * 0.50;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH,
        corniceH,
        shaftH,
        bayW: 1.06,
        bayH,
        bayCenterY,
        recessDepth: 0.044,
        panelD: 0.072,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5),
        rConduit: 0.018,
        rLamp: 0.068,
        railH: 0.42
    });

    const aoRange = [0, L.wallH];
    const matBrick = makeMat('mat_urban_brick', 'stone_mineral', {
        color: pal.brick,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: aoRange,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matBrickAccent = makeMat('mat_urban_brick_accent', 'stone_mineral', {
        color: pal.brickAccent,
        roughness: 0.86,
        metalness: 0.02,
        aoYRange: aoRange,
        microTexture: true,
        microKind: 'stone'
    });
    const matConcrete = makeMat('mat_urban_concrete', 'secondary_trim', {
        color: pal.concrete,
        roughness: 0.84,
        metalness: 0.03,
        aoYRange: aoRange,
        microTexture: true,
        microKind: 'stone'
    });
    const matMortar = makeMat('mat_urban_mortar', 'secondary_trim', {
        color: pal.mortar,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: aoRange
    });
    const matIron = makeMat('mat_urban_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_urban_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matLampGlow = makeMat('mat_urban_lamp_glow', 'emissive_core', {
        color: lampHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal(
        'mat_urban_plaque_decal',
        (ctx, w, h) => {
            ctx.fillStyle = pal.plaqueBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 8;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = pal.plaqueText;
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('BLK 04', w * 0.5, h * 0.38, w - 36);
            ctx.font = 'bold 20px sans-serif';
            ctx.fillStyle = pal.brass;
            ctx.fillText('EAST MILL ST.', w * 0.5, h * 0.72, w - 36);
        },
        { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false }
    );

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_brick;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_urban_brick) matByName.mat_urban_brick.color.set(p.brick);
        if (matByName.mat_urban_brick_accent) matByName.mat_urban_brick_accent.color.set(p.brickAccent);
        if (matByName.mat_urban_concrete) matByName.mat_urban_concrete.color.set(p.concrete);
        if (matByName.mat_urban_mortar) matByName.mat_urban_mortar.color.set(p.mortar);
        if (matByName.mat_urban_iron) matByName.mat_urban_iron.color.set(p.iron);
        if (matByName.mat_urban_brass) matByName.mat_urban_brass.color.set(p.brass);
        if (matByName.mat_urban_lamp_glow) {
            matByName.mat_urban_lamp_glow.color.set(lHex);
            setDayEmissive(matByName.mat_urban_lamp_glow, lHex, 0.25);
            setNightEmissive(matByName.mat_urban_lamp_glow, lHex, 1.65);
        }
    });

    // 1. Primary 3-tier seamless 2.000m wall body (flat x = ±1.000m mating faces, zero Y-overlap)
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.014, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matConcrete));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const shaftMesh = markNamedPart(makeMesh('wall_brick_core', shaftGeo, matBrick));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_band', corniceGeo, matConcrete));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // 2. Front architectural recessed brick bay (recess back plane strictly proud of wall outer face)
    const frontBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.panelD, 0.075, L.recessDepth, 0.010, { face: '+z' });
    const frontBay = markNamedPart(makeMesh('wall_front_recess_bay', frontBayGeo, matBrickAccent));
    frontBay.position.set(0, L.bayCenterY, L.wallD * 0.5 + 0.022);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.14, 0.088, 0.092, 0.012, 1, L.smoothness));
    const sillMesh = markNamedPart(makeMesh('wall_bay_sill', sillGeo, matConcrete));
    sillMesh.position.set(0, L.bayCenterY - L.bayH * 0.5 - 0.044, L.wallD * 0.5 + 0.032);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.16, 0.105, 0.096, 0.012, 1, L.smoothness));
    const lintelMesh = markNamedPart(makeMesh('wall_bay_lintel', lintelGeo, matConcrete));
    lintelMesh.position.set(0, L.bayCenterY + L.bayH * 0.5 + 0.052, L.wallD * 0.5 + 0.034);
    animGroup.add(lintelMesh);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            [[-0.085, 0.095], [0.085, 0.095], [0.058, -0.095], [-0.058, -0.095]],
            0.106,
            0.010,
            { axis: 'z', cornerRadius: 0.010 }
        )
    );
    const keystoneMesh = markNamedPart(makeMesh('wall_lintel_keystone', keystoneGeo, matConcrete));
    keystoneMesh.position.set(0, L.bayCenterY + L.bayH * 0.5 + 0.068, L.wallD * 0.5 + 0.042);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    // 3. Soldier brick accents along dado cap (inboard |x| <= 0.88)
    const soldierGeo = makeRoundedBox(0.082, 0.135, 0.028, 0.006, 1, 2.4);
    const soldierXs = [-0.82, -0.68, 0.68, 0.82];
    for (let i = 0; i < soldierXs.length; i++) {
        const sb = makeMesh(`wall_soldier_brick_${i + 1}`, soldierGeo, matBrickAccent);
        sb.position.set(soldierXs[i], L.dadoH + 0.075, L.wallD * 0.5 + 0.008);
        sb.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(sb);
    }
    soldierGeo.dispose();

    // 4. Seed-driven protruding masonry relief bricks on front & back (inboard |x| <= 0.84)
    const reliefGeo = makeRoundedBox(0.21, 0.074, 0.026, 0.006, 1, 2.4);
    const ySpanMin = L.dadoH + 0.24;
    const ySpanMax = L.wallH - L.corniceH - 0.18;
    for (let row = 0; row < brickReliefRows; row++) {
        const t = brickReliefRows > 1 ? row / (brickReliefRows - 1) : 0.5;
        const rowY = ySpanMin + t * (ySpanMax - ySpanMin);
        const sideSign = row % 2 === 0 ? -1 : 1;
        const frontX = sideSign * (0.68 + rand() * 0.13);
        const frontBrick = makeMesh(`brick_relief_front_${row + 1}`, reliefGeo, matBrickAccent);
        frontBrick.position.set(frontX, rowY, L.wallD * 0.5 + 0.007);
        frontBrick.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
        animGroup.add(frontBrick);

        const backX = -sideSign * (0.58 + rand() * 0.22);
        const backBrick = makeMesh(`brick_relief_back_${row + 1}`, reliefGeo, matBrickAccent);
        backBrick.position.set(backX, rowY, -L.wallD * 0.5 - 0.007);
        backBrick.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
        animGroup.add(backBrick);
    }
    reliefGeo.dispose();

    // 5. Rear facade urban alley detailing (stringcourse, service niche, structural tie-plates)
    const backBandGeo = makeRoundedBox(1.988, 0.072, 0.036, 0.008, 1, L.smoothness);
    const backBand = markNamedPart(makeMesh('wall_back_stringcourse', backBandGeo, matConcrete));
    backBand.position.set(0, L.dadoH + L.shaftH * 0.52, -L.wallD * 0.5 - 0.008);
    animGroup.add(backBand);
    backBandGeo.dispose();

    const backNicheGeo = makeRecessedPanel(0.76, 0.62, 0.064, 0.055, 0.038, 0.008, { face: '-z' });
    const backNiche = markNamedPart(makeMesh('wall_back_service_niche', backNicheGeo, matMortar));
    backNiche.position.set(0, L.dadoH + 0.44, -L.wallD * 0.5 - 0.020);
    animGroup.add(backNiche);
    backNicheGeo.dispose();

    const patressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.026, 0.008, 1, 2.4));
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.034, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const patress = makeMesh(`wall_back_tieplate_${tag}`, patressGeo, matIron);
        patress.position.set(sgn * 0.66, L.wallH - L.corniceH - 0.34, -L.wallD * 0.5 - 0.008);
        patress.rotation.z = Math.PI * 0.25;
        animGroup.add(patress);

        const bolt = makeMesh(`wall_back_tiebolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(sgn * 0.66, L.wallH - L.corniceH - 0.34, -L.wallD * 0.5 - 0.018);
        animGroup.add(bolt);
    }
    patressGeo.dispose();
    boltGeo.dispose();

    // 6. Configurable top trim structure (strictly inboard |x| <= 0.994m)
    if (topTrimStyle === 'coping_stone') {
        const slabW = 0.472;
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, 0.072, L.wallD + 0.096, 0.012, 1, L.smoothness));
        for (let i = 0; i < 4; i++) {
            const sx = -0.735 + i * 0.49;
            const slab = markNamedPart(makeMesh(`top_coping_slab_${i + 1}`, slabGeo, matConcrete));
            slab.position.set(sx, L.wallH + 0.032, 0);
            animGroup.add(slab);
        }
        slabGeo.dispose();

        const anchorGeo = makeRoundedBox(0.08, 0.036, 0.08, 0.008, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const anchor = makeMesh(`top_roof_anchor_${tag}`, anchorGeo, matIron);
            anchor.position.set(sgn * 0.49, L.wallH + 0.074, 0);
            animGroup.add(anchor);
        }
        anchorGeo.dispose();
    } else if (topTrimStyle === 'cast_iron_railing') {
        const curbGeo = makeRoundedBox(1.988, 0.048, L.wallD + 0.02, 0.008, 1, L.smoothness);
        const curb = markNamedPart(makeMesh('top_railing_curb', curbGeo, matConcrete));
        curb.position.set(0, L.wallH + 0.020, 0);
        animGroup.add(curb);
        curbGeo.dispose();

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH + 0.05, 0.056, 0.008, 1, 2.4));
        const capGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`top_rail_post_${tag}`, postGeo, matIron));
            post.position.set(sgn * 0.88, L.wallH + (L.railH + 0.05) * 0.5 + 0.02, 0);
            animGroup.add(post);

            const cap = makeMesh(`top_rail_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sgn * 0.88, L.wallH + L.railH + 0.086, 0);
            animGroup.add(cap);
        }
        postGeo.dispose();
        capGeo.dispose();

        const barGeo = makeRoundedBox(1.96, 0.028, 0.032, 0.005, 1, 2.4);
        for (const [ri, ry] of [[1, L.wallH + 0.11], [2, L.wallH + L.railH]]) {
            const bar = markNamedPart(makeMesh(`top_rail_bar_${ri}`, barGeo, matIron));
            bar.position.set(0, ry, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const picketGeo = makeRoundedBox(0.020, L.railH - 0.02, 0.020, 0.004, 1, 2.4);
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
        for (let i = 0; i < 7; i++) {
            const px = -0.66 + i * 0.22;
            const picket = makeMesh(`top_rail_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, L.wallH + L.railH * 0.5 + 0.04, 0);
            animGroup.add(picket);

            const finial = makeMesh(`top_rail_finial_${i + 1}`, finialGeo, matIron);
            finial.position.set(px, L.wallH + L.railH + 0.044, 0);
            animGroup.add(finial);
        }
        picketGeo.dispose();
        finialGeo.dispose();
    } else {
        const parapetGeo = makeRoundedBox(1.988, 0.24, L.wallD - 0.02, 0.012, 1, L.smoothness);
        const parapet = markNamedPart(makeMesh('top_parapet_course', parapetGeo, matBrick));
        parapet.position.set(0, L.wallH + 0.11, 0);
        animGroup.add(parapet);
        parapetGeo.dispose();

        const capBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.992, 0.064, L.wallD + 0.056, 0.010, 1, L.smoothness));
        const capBand = markNamedPart(makeMesh('top_parapet_cap', capBandGeo, matConcrete));
        capBand.position.set(0, L.wallH + 0.256, 0);
        animGroup.add(capBand);
        capBandGeo.dispose();

        const dentilGeo = makeRoundedBox(0.11, 0.085, 0.048, 0.008, 1, 2.4);
        for (let i = 0; i < 7; i++) {
            const dx = -0.78 + i * 0.26;
            const dentil = makeMesh(`top_parapet_dentil_${i + 1}`, dentilGeo, matConcrete);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.042, L.wallD * 0.5 + 0.018);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(
                [[-0.24, 0], [0.24, 0], [0.16, 0.14], [-0.16, 0.14]],
                L.wallD + 0.02,
                0.012,
                { axis: 'z', cornerRadius: 0.012 }
            )
        );
        const crest = markNamedPart(makeMesh('top_parapet_crest', crestGeo, matConcrete));
        crest.position.set(0, L.wallH + 0.28, 0);
        animGroup.add(crest);
        crestGeo.dispose();
    }

    // 7. Optional urban street utility fixtures (bulkhead lamp, electrical conduit, junction box, street plaque)
    if (hasUtilityFixtures) {
        const lampX = -0.72;
        const lampY = L.wallH - L.corniceH - 0.34;
        const wallFrontZ = L.wallD * 0.5;

        const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.06, 0.012, 1, 2.5));
        const lampBase = markNamedPart(makeMesh('utility_lamp_housing', lampBaseGeo, matIron));
        lampBase.position.set(lampX, lampY, wallFrontZ + 0.022);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const lampLensGeo = new THREE.SphereGeometry(L.rLamp, 12, 10);
        lampLensGeo.scale(0.85, 1.15, 0.72);
        const lampLens = markNamedPart(makeMesh('utility_lamp_lens', lampLensGeo, matLampGlow, false));
        lampLens.position.set(lampX, lampY, wallFrontZ + 0.056);
        animGroup.add(lampLens);
        lampLensGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(L.rLamp * 0.96, 0.009, 6, 14);
        const cageV = makeMesh('utility_lamp_cage_v', cageRingGeo, matIron);
        cageV.position.set(lampX, lampY, wallFrontZ + 0.060);
        cageV.rotation.y = Math.PI * 0.5;
        animGroup.add(cageV);

        const cageH = makeMesh('utility_lamp_cage_h', cageRingGeo, matIron);
        cageH.position.set(lampX, lampY, wallFrontZ + 0.060);
        cageH.rotation.x = Math.PI * 0.5;
        animGroup.add(cageH);
        cageRingGeo.dispose();

        const boxY = L.dadoH + 0.52;
        const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.20, 0.088, 0.010, 1, 2.5));
        const jBox = markNamedPart(makeMesh('utility_junction_box', jBoxGeo, matIron));
        jBox.position.set(lampX, boxY, wallFrontZ + 0.036);
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const conduitGeo = makeTaperedTube(
            [
                [lampX, L.dadoH - 0.04, wallFrontZ + 0.026],
                [lampX, boxY, wallFrontZ + 0.026],
                [lampX, lampY - 0.08, wallFrontZ + 0.026]
            ],
            L.rConduit,
            10,
            8
        );
        const conduit = markNamedPart(makeMesh('utility_conduit_pipe', conduitGeo, matIron));
        animGroup.add(conduit);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.068, 0.026, 0.052, 0.005, 1, 2.4);
        for (const [ci, cy] of [
            [1, L.dadoH + 0.18],
            [2, boxY + (lampY - boxY) * 0.42],
            [3, lampY - 0.22]
        ]) {
            const cMesh = makeMesh(`utility_conduit_clamp_${ci}`, clampGeo, matBrass);
            cMesh.position.set(lampX, cy, wallFrontZ + 0.022);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.19, 0.024, 0.008, 1, 2.4));
        const plaquePlate = markNamedPart(makeMesh('street_plaque_plate', plaqueGeo, matIron));
        plaquePlate.position.set(0.68, L.wallH - L.corniceH - 0.36, wallFrontZ + 0.008);
        animGroup.add(plaquePlate);
        plaqueGeo.dispose();

        mountSurfaceDecal('street_plaque_decal', plaquePlate, matPlaqueDecal, [0.34, 0.155], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.wallD * 0.5 + 0.06], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_urban_brick_wall',
        type: 'box',
        parentNode: animGroup,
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