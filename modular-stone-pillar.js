// Asset: modular_stone_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular colonnade stone pillar with stepped dado, selectable shaft profile, wrought-iron bands & twin brazier sconces.
// Rig: static_diorama | Pivot: bottom-center | Snap: x = ±1.000m flat mating faces.

export const meta = {
    id: 'modular_stone_pillar',
    name: 'Modular Stone Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'load_bearing_column', 'tiling_colonnade'],
    sceneTags: ['dungeon', 'pillar', 'column', 'stone', 'modular', 'architecture', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        shaftStyle: { type: 'select', group: 'structure', default: 'octagonal', options: ['octagonal', 'fluted_round', 'banded_square'] },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Octagonal Pillar', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, shaftStyle: 'octagonal', hasBrazierSconces: true, hasIronBands: true, nightMode: false } },
        compact_min: { label: 'Low Bare Square Pier', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, shaftStyle: 'banded_square', hasBrazierSconces: false, hasIronBands: false, nightMode: false } },
        grand_max: { label: 'Tall Fluted Keep Column', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, shaftStyle: 'fluted_round', hasBrazierSconces: true, hasIronBands: true, nightMode: false } },
        night_or_state: { label: 'Arcane Obsidian Night', values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, shaftStyle: 'octagonal', hasBrazierSconces: true, hasIronBands: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Fluted Ruin', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, shaftStyle: 'fluted_round', hasBrazierSconces: false, hasIronBands: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_stone_wall_plain', 'dungeon_flagstone_floor', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const shaftStyle = pick(options.shaftStyle, ['octagonal', 'fluted_round', 'banded_square'], 'octagonal');
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shaftStyle, hasBrazierSconces, hasIronBands, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7784', trim: '#4E5663', carved: '#838D9B', iron: '#343A44', brass: '#C99846', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C5AA82', trim: '#947B58', carved: '#D8C29F', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#627167', trim: '#455249', carved: '#778A7C', iron: '#2F353C', brass: '#B6944D', flame: '#3FB950' },
        obsidian_vault: { stone: '#3F4452', trim: '#2A2E39', carved: '#565D70', iron: '#262B34', brass: '#C8A252', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const curbH = 0.12;
    const plinthH = 0.18;
    const dadoH = 0.36;
    const torusH = 0.12;
    const copingH = 0.032;
    const corniceH = 0.16;
    const lintelH = 0.24;
    const abacusH = 0.13;
    const capitalH = 0.22;
    const neckH = 0.08;
    const shaftBotY = curbH + plinthH + dadoH + torusH - 0.02;
    const shaftTopY = wallHeight - copingH - corniceH - lintelH - abacusH - capitalH - neckH + 0.02;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH,
        curbD: 0.42,
        plinthW: 0.72,
        plinthH,
        dadoW: 0.56,
        dadoH,
        torusH,
        rShaft: 0.215,
        shaftBotY,
        shaftTopY,
        shaftH: Math.max(0.75, shaftTopY - shaftBotY),
        neckH,
        capitalH,
        abacusW: 0.68,
        abacusH,
        lintelH,
        lintelD: 0.34,
        corniceH,
        corniceD: 0.44,
        copingH
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCarved = makeMat('mat_pillar_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.82, metalness: 0.03,
        aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFlame = makeMat('mat_pillar_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_pillar_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.45;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.carved;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = flameHex;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOut * 0.58);
        ctx2d.lineTo(cx + rOut * 0.44, cy);
        ctx2d.lineTo(cx, cy + rOut * 0.58);
        ctx2d.lineTo(cx - rOut * 0.44, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.16, 0, Math.PI * 2);
        ctx2d.fillStyle = flameHex;
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.72, metalness: 0.08,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.12,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_carved) matByName.mat_pillar_carved.color.set(p.carved);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_flame) {
            matByName.mat_pillar_flame.color.set(f);
            setDayEmissive(matByName.mat_pillar_flame, f, 0.30);
            setNightEmissive(matByName.mat_pillar_flame, f, 1.55);
        }
        if (matByName.mat_pillar_medallion) {
            setDayEmissive(matByName.mat_pillar_medallion, f, 0.12);
            setNightEmissive(matByName.mat_pillar_medallion, f, 0.65);
        }
    });

    // 1. Spanning 2.000m Mating Foundation Curb, Lintel Beam & Top Cornice (flat x = ±1.000m)
    const floorCurb = markNamedPart(makeMesh(
        'pillar_floor_curb',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    floorCurb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(floorCurb);

    const flagGeo = makeRoundedBox(0.54, 0.036, L.curbD - 0.08, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flag = makeMesh(`curb_flagstone_${tag}`, flagGeo, matCarved);
        flag.position.set(sgn * 0.68, L.curbH + 0.008, 0);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const lintelCenterY = L.wallH - L.copingH - L.corniceH - L.lintelH * 0.5;
    const lintelBeam = markNamedPart(makeMesh(
        'pillar_lintel_beam',
        makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    lintelBeam.position.set(0, lintelCenterY, 0);
    animGroup.add(lintelBeam);

    const corniceCenterY = L.wallH - L.copingH - L.corniceH * 0.5;
    const topCornice = markNamedPart(makeMesh(
        'pillar_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    topCornice.position.set(0, corniceCenterY, 0);
    animGroup.add(topCornice);

    const copingGeo = makeRoundedBox(0.88, L.copingH + 0.012, L.corniceD - 0.06, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`top_cap_stone_${tag}`, copingGeo, matCarved);
        cap.position.set(sgn * 0.50, L.wallH - (L.copingH + 0.012) * 0.5, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.09], [0.11, 0.09], [0.11, -0.09], [-0.03, -0.09], [-0.11, -0.01]],
        L.lintelD - 0.04, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`lintel_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.86, lintelCenterY - L.lintelH * 0.5 - 0.06, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 2. Stepped Pedestal Base (Plinth, Dado, Molded Torus Collar & Corner Spurs)
    const plinthY = L.curbH - 0.01 + L.plinthH * 0.5;
    const basePlinth = markNamedPart(makeMesh(
        'pillar_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018, 2, 2.4)),
        matTrim
    ));
    basePlinth.position.set(0, plinthY, 0);
    animGroup.add(basePlinth);

    const dadoY = L.curbH + L.plinthH - 0.02 + L.dadoH * 0.5;
    const baseDado = markNamedPart(makeMesh(
        'pillar_base_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.016, 2, 2.5)),
        matStone
    ));
    baseDado.position.set(0, dadoY, 0);
    animGroup.add(baseDado);

    const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.11, 0.014, 1, 2.5));
    const spurOffsets = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < spurOffsets.length; i++) {
        const [sx, sz] = spurOffsets[i];
        const spur = makeMesh(`base_corner_spur_${i + 1}`, spurGeo, matCarved);
        spur.position.set(sx * 0.285, L.curbH + L.plinthH + 0.04, sz * 0.285);
        spur.rotation.y = Math.PI * 0.25;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const torusSegs = shaftStyle === 'fluted_round' ? 16 : 8;
    const torusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft + 0.075, 0],
        [L.rShaft + 0.082, L.torusH * 0.32],
        [L.rShaft + 0.048, L.torusH * 0.68],
        [L.rShaft + 0.022, L.torusH],
        [0, L.torusH]
    ], torusSegs, null, 28));
    const baseTorus = markNamedPart(makeMesh('pillar_base_torus', torusGeo, matTrim));
    baseTorus.position.set(0, L.curbH + L.plinthH + L.dadoH - 0.03, 0);
    if (torusSegs === 8) baseTorus.rotation.y = Math.PI / 8;
    animGroup.add(baseTorus);
    torusGeo.dispose();

    // Front & Back Carved Rune Medallion Decals on Base Dado
    mountSurfaceDecal('pillar_medallion_f', baseDado, matMedallion, [0.24, 0.24], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('pillar_medallion_b', baseDado, matMedallion, [0.24, 0.24], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Column Shaft (Structure-Driven: octagonal | fluted_round | banded_square)
    const shaftMidY = L.shaftBotY + L.shaftH * 0.5;
    if (shaftStyle === 'octagonal') {
        const octGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rShaft * 1.03, 0],
            [L.rShaft * 1.01, L.shaftH * 0.35],
            [L.rShaft * 0.96, L.shaftH * 0.78],
            [L.rShaft * 0.93, L.shaftH],
            [0, L.shaftH]
        ], 8, null, 35)));
        const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', octGeo, matStone));
        shaftCore.position.set(0, L.shaftBotY, 0);
        shaftCore.rotation.y = Math.PI / 8;
        animGroup.add(shaftCore);
        octGeo.dispose();

        const ashlarGeo = makeRoundedBox(0.15, 0.13, 0.034, 0.008, 1, 2.5);
        const reliefAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (let i = 0; i < 4; i++) {
            const ang = reliefAngles[i];
            const ry = L.shaftBotY + L.shaftH * (0.20 + i * 0.20);
            const block = makeMesh(`pillar_ashlar_${i + 1}`, ashlarGeo, matCarved);
            block.position.set(Math.sin(ang) * (L.rShaft * 0.94), ry, Math.cos(ang) * (L.rShaft * 0.94));
            block.rotation.y = ang;
            block.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(block);
        }
        ashlarGeo.dispose();
    } else if (shaftStyle === 'fluted_round') {
        const cylGeo = makeLatheProfile([
            [0, 0],
            [L.rShaft * 0.99, 0],
            [L.rShaft * 0.98, L.shaftH * 0.38],
            [L.rShaft * 0.92, L.shaftH * 0.80],
            [L.rShaft * 0.89, L.shaftH],
            [0, L.shaftH]
        ], 16, null, 28);
        const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', cylGeo, matStone));
        shaftCore.position.set(0, L.shaftBotY, 0);
        animGroup.add(shaftCore);
        cylGeo.dispose();

        const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.shaftH - 0.08, 0.044, 0.010, 1, 2.5));
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const rib = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matCarved);
            rib.position.set(Math.sin(ang) * (L.rShaft * 0.91), shaftMidY, Math.cos(ang) * (L.rShaft * 0.91));
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        fluteGeo.dispose();
    } else {
        const sqGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.88, L.shaftH, L.rShaft * 1.88, 0.024, { segments: 2, smoothness: 2.5, taper: 0.94 }));
        const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', sqGeo, matStone));
        shaftCore.position.set(0, shaftMidY, 0);
        animGroup.add(shaftCore);
        sqGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.shaftH - 0.06, 0.085, 0.012, 1, 2.5));
        for (let i = 0; i < spurOffsets.length; i++) {
            const [sx, sz] = spurOffsets[i];
            const rib = makeMesh(`pillar_corner_rib_${i + 1}`, cornerGeo, matCarved);
            rib.position.set(sx * (L.rShaft * 0.86), shaftMidY, sz * (L.rShaft * 0.86));
            animGroup.add(rib);
        }
        cornerGeo.dispose();
    }

    // 4. Optional Wrought-Iron Reinforcement Bands & Brass Rivets
    if (hasIronBands) {
        const rCollar = shaftStyle === 'banded_square' ? L.rShaft * 1.12 : L.rShaft * 1.06;
        const bandYList = [L.shaftBotY + L.shaftH * 0.28, L.shaftBotY + L.shaftH * 0.72];
        const bandGeo = shaftStyle === 'banded_square'
            ? bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.02, 0.085, L.rShaft * 2.02, 0.012, 1, 2.6))
            : bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0],
                [rCollar, 0],
                [rCollar + 0.010, 0.02],
                [rCollar + 0.010, 0.065],
                [rCollar, 0.085],
                [0, 0.085]
            ], torusSegs, null, 30));
        const rivetGeo = new THREE.CylinderGeometry(0.016, 0.020, 0.024, 6);

        for (let bi = 0; bi < bandYList.length; bi++) {
            const by = bandYList[bi];
            const bandTag = bi === 0 ? 'low' : 'high';
            const band = markNamedPart(makeMesh(`pillar_iron_band_${bandTag}`, bandGeo, matIron));
            band.position.set(0, shaftStyle === 'banded_square' ? by : by - 0.0425, 0);
            if (shaftStyle !== 'banded_square' && torusSegs === 8) band.rotation.y = Math.PI / 8;
            animGroup.add(band);

            for (let ri = 0; ri < 4; ri++) {
                const ang = (ri * Math.PI) * 0.5;
                const rDist = shaftStyle === 'banded_square' ? L.rShaft * 1.02 : rCollar + 0.012;
                const rivet = makeMesh(`iron_rivet_${bi * 4 + ri + 1}`, rivetGeo, matBrass);
                rivet.position.set(Math.sin(ang) * rDist, by, Math.cos(ang) * rDist);
                rivet.rotation.z = Math.sin(ang) !== 0 ? Math.PI * 0.5 : 0;
                rivet.rotation.x = Math.cos(ang) !== 0 ? Math.PI * 0.5 : 0;
                animGroup.add(rivet);
            }
        }
        bandGeo.dispose();
        rivetGeo.dispose();
    }

    // 5. Optional Twin Wrought-Iron Brazier Sconces on Pillar Flanks (±X, visible front & back)
    if (hasBrazierSconces) {
        const sconceY = L.shaftBotY + L.shaftH * 0.62;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.22, 0.11, 0.010, 1, 2.6));
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.048, 0.0],
            [0.088, 0.07],
            [0.105, 0.115],
            [0.086, 0.115],
            [0.064, 0.045],
            [0, 0.045]
        ], 8, null, 28));
        const rimGeo = new THREE.TorusGeometry(0.096, 0.011, 6, 12);
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hostX = sgn * (L.rShaft * 0.92);
            const cupX = sgn * (L.rShaft + 0.21);

            const plate = markNamedPart(makeMesh(`sconce_wallplate_${tag}`, plateGeo, matIron));
            plate.position.set(hostX, sconceY, 0);
            animGroup.add(plate);

            makeStrutBetween(`sconce_arm_${tag}`, [hostX, sconceY - 0.06, 0], [cupX, sconceY + 0.06, 0], [0.020, 0.016], matIron, {
                embed: 0.020, radialSeg: 6, parent: animGroup
            });

            const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matIron));
            cup.position.set(cupX, sconceY + 0.04, 0);
            animGroup.add(cup);

            const rim = makeMesh(`sconce_rim_${tag}`, rimGeo, matBrass);
            rim.position.set(cupX, sconceY + 0.145, 0);
            rim.rotation.x = Math.PI * 0.5;
            animGroup.add(rim);

            const crystal = markNamedPart(makeMesh(`sconce_crystal_${tag}`, crystalGeo, matFlame, false));
            crystal.position.set(cupX, sconceY + 0.165, 0);
            crystal.scale.set(0.85, 1.35, 0.85);
            animGroup.add(crystal);
        }
        plateGeo.dispose();
        cupGeo.dispose();
        rimGeo.dispose();
        crystalGeo.dispose();
    }

    // 6. Sculpted Capital (Astragal Necking, Flared Bell, Heavy Abacus, Arch Spandrels & Keystones)
    const neckY = L.shaftTopY - 0.02;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.06, 0],
        [L.rShaft * 1.12, L.neckH * 0.5],
        [L.rShaft * 1.06, L.neckH],
        [0, L.neckH]
    ], torusSegs, null, 28));
    const neckRing = markNamedPart(makeMesh('pillar_necking_ring', neckGeo, matTrim));
    neckRing.position.set(0, neckY, 0);
    if (torusSegs === 8) neckRing.rotation.y = Math.PI / 8;
    animGroup.add(neckRing);
    neckGeo.dispose();

    const capBellY = neckY + L.neckH - 0.01;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.16, L.capitalH * 0.42],
        [L.rShaft * 1.44, L.capitalH * 0.82],
        [L.rShaft * 1.52, L.capitalH],
        [0, L.capitalH]
    ], torusSegs, null, 30));
    const capitalBell = markNamedPart(makeMesh('pillar_capital_bell', bellGeo, matCarved));
    capitalBell.position.set(0, capBellY, 0);
    if (torusSegs === 8) capitalBell.rotation.y = Math.PI / 8;
    animGroup.add(capitalBell);
    bellGeo.dispose();

    const abacusY = lintelCenterY - L.lintelH * 0.5 - L.abacusH * 0.5 + 0.012;
    const capitalAbacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.018, 2, 2.4)),
        matTrim
    ));
    capitalAbacus.position.set(0, abacusY, 0);
    animGroup.add(capitalAbacus);

    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.22, 0.14], [0.22, 0.14], [0.22, 0.04], [0.06, -0.02], [-0.10, -0.14], [-0.22, -0.14]],
        L.lintelD - 0.06, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`pillar_arch_spandrel_${tag}`, spandrelGeo, matCarved));
        spandrel.position.set(sgn * 0.48, abacusY - 0.04, 0);
        if (sgn < 0) spandrel.rotation.y = Math.PI;
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.13], [0.12, 0.13], [0.085, -0.13], [-0.085, -0.13]],
        0.065, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
        const ks = markNamedPart(makeMesh(`lintel_keystone_${tag}`, keystoneGeo, matCarved));
        ks.position.set(0, lintelCenterY + 0.01, sgn * (L.lintelD * 0.5 + 0.018));
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    // 7. Standard Modular Snap Sockets & Analytical Walk-Through Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [0, shaftMidY, L.rShaft + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pillar_column', type: 'box', parentNode: animGroup,
        center: [0, (L.wallH - L.lintelH - L.corniceH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.wallH - L.lintelH - L.corniceH) * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_lintel', type: 'box', parentNode: animGroup,
        center: [0, L.wallH - (L.lintelH + L.corniceH + L.copingH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.lintelH + L.corniceH + L.copingH) * 0.5, L.corniceD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_curb', type: 'box', parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.curbH * 0.5, L.curbD * 0.5],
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