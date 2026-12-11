// Asset: modular_tile_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular straight architectural wall with 3-tier masonry, recessed bays, top trim variants & wall lantern.
export const meta = {
    id: 'modular_tile_wall_straight',
    name: 'Modular Tile Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['modular', 'wall', 'straight', 'architecture', 'masonry', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_civic', options: ['limestone_civic', 'warm_terracotta', 'slate_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'battlement', 'flat_cap'] },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Limestone Wall', values: { colorway: 'limestone_civic', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cornice', hasWallLantern: true, nightMode: false } },
        compact_min: { label: 'Low Flat-Cap Wall', values: { colorway: 'limestone_civic', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cap', hasWallLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Terracotta Battlement', values: { colorway: 'warm_terracotta', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement', hasWallLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Fortress Night', values: { colorway: 'slate_fortress', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement', hasWallLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Cornice Bare', values: { colorway: 'warm_terracotta', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'cornice', hasWallLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_tile_wall_corner', 'modular_tile_wall_window', 'modular_tile_wall_doorway', 'modular_tile_floor_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_civic', 'warm_terracotta', 'slate_fortress'], 'limestone_civic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'battlement', 'flat_cap'], 'cornice');
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_civic: { wall: '#C6C0B4', trim: '#8F8A7E', plinth: '#686A70', wood: '#8B5E38', iron: '#383E47', brass: '#D4A24C', glow: '#FF9E2C' },
        warm_terracotta: { wall: '#C28A68', trim: '#8F5F46', plinth: '#665850', wood: '#6E4726', iron: '#363A40', brass: '#D9A74E', glow: '#FF9E2C' },
        slate_fortress: { wall: '#66707D', trim: '#4A525E', plinth: '#39404A', wood: '#5A3B24', iron: '#2D333B', brass: '#C49A48', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_civic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.48,
        corniceH: 0.22,
        shaftH: wallHeight - 0.48 - 0.22,
        pilasterX: 0.68,
        pilasterW: 0.20,
        alcoveW: 1.04,
        alcoveH: Math.min(1.62, wallHeight - 1.12),
        alcoveY: 0.48 + (wallHeight - 0.48 - 0.22) * 0.50,
        merlonH: 0.34,
        smooth: roleProfile.smoothness || 2.5
    });

    const matWall = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matPlinth = makeMat('mat_wall_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wall_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#383E47';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 18);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,246,229,0.55)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.34);
        ctx.lineTo(w - 42, h * 0.34);
        ctx.moveTo(42, h * 0.68);
        ctx.lineTo(w - 42, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-02', w * 0.5, h * 0.52, w - 56);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_civic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.wall);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_plinth) matByName.mat_wall_plinth.color.set(p.plinth);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.wood);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_brass) matByName.mat_wall_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // Primary 3-tier structural slabs (flush x = ±1.000m, zero Y overlap, stepped Z depth)
    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlinth
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    shaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Secondary dado belt moldings (inboard |x| <= 0.994m)
    const dadoMoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, 0.044, 0.010, 1, L.smooth));
    for (const [tag, sgnZ] of [['f', 1], ['b', -1]]) {
        const mold = makeMesh(`wall_dado_molding_${tag}`, dadoMoldGeo, matTrim);
        mold.position.set(0, L.dadoH + 0.028, sgnZ * (L.wallD * 0.5 + 0.024));
        animGroup.add(mold);
    }
    dadoMoldGeo.dispose();

    // Twin framing pilasters with stepped bases and capitals
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.14, L.wallD + 0.056, 0.012, 1, L.smooth));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.04, 0.08, L.wallD + 0.084, 0.010, 1, L.smooth);
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.05, 0.08, L.wallD + 0.092, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.dadoH + L.shaftH * 0.5, 0);
        const pBase = makeMesh(`pilaster_base_${tag}`, pilBaseGeo, matPlinth);
        pBase.position.set(px, L.dadoH + 0.04, 0);
        const pCap = makeMesh(`pilaster_cap_${tag}`, pilCapGeo, matTrim);
        pCap.position.set(px, L.wallH - L.corniceH - 0.04, 0);
        animGroup.add(pil, pBase, pCap);
    }
    pilasterGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    // Front recessed architectural alcove + sill + keystone
    const frontAlcove = markNamedPart(makeMesh(
        'front_alcove_panel',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.068, 0.075, 0.044, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    frontAlcove.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.030);
    animGroup.add(frontAlcove);

    const alcoveSill = markNamedPart(makeMesh(
        'front_alcove_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.08, 0.068, 0.088, 0.012, 1, L.smooth)),
        matPlinth
    ));
    alcoveSill.position.set(0, L.alcoveY - L.alcoveH * 0.5 - 0.034, L.wallD * 0.5 + 0.036);
    animGroup.add(alcoveSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.11], [0.09, 0.11], [0.062, -0.09], [-0.062, -0.09]],
        0.072, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('front_alcove_keystone', keystoneGeo, matPlinth));
    keystone.position.set(0, L.alcoveY + L.alcoveH * 0.5 + 0.03, L.wallD * 0.5 + 0.046);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Recessed district plaque mounted cleanly inside the upper alcove bay
    const plaqueHost = makeMesh('alcove_plaque_plate', makeRoundedBox(0.46, 0.22, 0.024, 0.006, 1, L.smooth), matIron);
    plaqueHost.position.set(0, L.alcoveY - L.alcoveH * 0.22, L.wallD * 0.5 + 0.022);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('wall_crest_decal', plaqueHost, matCrestDecal, [0.40, 0.19], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    // Rear recessed masonry bay + wrought-iron structural tie-plates (Back-3/4 detail)
    const rearBay = markNamedPart(makeMesh(
        'rear_masonry_bay',
        makeRecessedPanel(L.alcoveW, L.alcoveH * 0.86, 0.056, 0.072, 0.034, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.alcoveY, -(L.wallD * 0.5 + 0.024));
    animGroup.add(rearBay);

    const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.034, 0.022, 0.006, 1, 2.6));
    const tiePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.14, 0.022, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.pilasterX;
        const ty = L.dadoH + L.shaftH * 0.56;
        const tz = -(L.wallD * 0.5 + 0.036);
        const tieH = makeMesh(`rear_tie_plate_h_${tag}`, tieBarGeo, matIron);
        tieH.position.set(tx, ty, tz);
        const tieV = makeMesh(`rear_tie_plate_v_${tag}`, tiePostGeo, matIron);
        tieV.position.set(tx, ty, tz - 0.004);
        animGroup.add(tieH, tieV);
    }
    tieBarGeo.dispose();
    tiePostGeo.dispose();

    // Deterministic anti-tiling ashlar relief blocks (strictly inboard |x| <= 0.88m)
    const ashlarSpecs = [
        [-0.84, L.dadoH + 0.36, 1, 0.19, 0.12],
        [0.83, L.dadoH + 0.88, 1, 0.21, 0.13],
        [-0.82, L.wallH - L.corniceH - 0.42, 1, 0.20, 0.12],
        [0.84, L.dadoH + 0.52, -1, 0.20, 0.12],
        [-0.83, L.wallH - L.corniceH - 0.56, -1, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn, aw, ah] = ashlarSpecs[i];
        const relief = 0.016 + rand() * 0.008;
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, relief * 2, 0.006, 1, L.smooth),
            i % 2 === 0 ? matTrim : matPlinth
        );
        block.position.set(ax, ay, azSgn * (L.wallD * 0.5 + relief * 0.45));
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }

    // Structure Variant: Top Trim (cornice / battlement / flat_cap) — strictly inboard |x| <= 0.992m
    if (topTrimStyle === 'cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.088, 0.072, 0.008, 1, L.smooth));
        for (const [dIdx, dx] of [-0.78, -0.46, -0.14, 0.14, 0.46, 0.78].entries()) {
            const dF = makeMesh(`cornice_dentil_f_${dIdx + 1}`, dentilGeo, matPlinth);
            dF.position.set(dx, L.wallH - L.corniceH - 0.044, L.wallD * 0.5 + 0.022);
            const dB = makeMesh(`cornice_dentil_b_${dIdx + 1}`, dentilGeo, matPlinth);
            dB.position.set(dx, L.wallH - L.corniceH - 0.044, -(L.wallD * 0.5 + 0.022));
            animGroup.add(dF, dB);
        }
        dentilGeo.dispose();

        const capRidge = markNamedPart(makeMesh(
            'cornice_cap_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.085, L.wallD + 0.11, 0.014, 1, L.smooth)),
            matPlinth
        ));
        capRidge.position.set(0, L.wallH + 0.0425, 0);
        animGroup.add(capRidge);
    } else if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.merlonH, L.wallD + 0.02, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.068, L.wallD + 0.06, 0.012, 1, L.smooth));
        for (const [mIdx, mx] of [-0.66, 0.0, 0.66].entries()) {
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${mIdx + 1}`, merlonGeo, matWall));
            merlon.position.set(mx, L.wallH + L.merlonH * 0.5, 0);
            const mCap = makeMesh(`battlement_cap_${mIdx + 1}`, merlonCapGeo, matPlinth);
            mCap.position.set(mx, L.wallH + L.merlonH + 0.034, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.072, L.wallD + 0.10, 0.012, 1, L.smooth));
        for (const [sIdx, sx] of [-0.65, 0.0, 0.65].entries()) {
            const slab = markNamedPart(makeMesh(`flat_cap_slab_${sIdx + 1}`, slabGeo, matPlinth));
            slab.position.set(sx, L.wallH + 0.036, 0);
            animGroup.add(slab);
        }
        slabGeo.dispose();

        const scupperGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.022, 0.07], [0, 0.07]], 8);
        for (const sgn of [-1, 1]) {
            const scupper = makeMesh(`drain_scupper_${sgn > 0 ? 'l' : 'r'}`, scupperGeo, matBrass);
            scupper.rotation.x = Math.PI * 0.5;
            scupper.position.set(sgn * 0.34, L.wallH - 0.07, L.wallD * 0.5 + 0.03);
            animGroup.add(scupper);
        }
        scupperGeo.dispose();
    }

    // Structure Variant: Wrought-Iron Wall Lantern (Front hero focal accent)
    if (hasWallLantern) {
        const lanY = Math.min(L.wallH - L.corniceH - 0.32, L.alcoveY + L.alcoveH * 0.22);
        const wallFaceZ = L.wallD * 0.5 + 0.032;

        const backPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.028, 0.008, 1, 2.6)),
            matIron
        ));
        backPlate.position.set(0, lanY, wallFaceZ);
        animGroup.add(backPlate);

        const arm = makeStrutBetween(
            'lantern_arm_bracket',
            [0, lanY + 0.06, wallFaceZ],
            [0, lanY + 0.06, wallFaceZ + 0.24],
            [0.016, 0.014], matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
        const brace = makeStrutBetween(
            'lantern_brace_strut',
            [0, lanY - 0.08, wallFaceZ],
            [0, lanY + 0.05, wallFaceZ + 0.16],
            [0.012, 0.011], matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
        );

        const lanZ = wallFaceZ + 0.22;
        const capGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.072, 0.048], [0.024, 0.085], [0, 0.095]], 8);
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanCap.position.set(0, lanY - 0.02, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanCore = markNamedPart(makeMesh(
            'lantern_core',
            makeFaceted(makeRoundedBox(0.105, 0.145, 0.105, 0.018, 1, 2.2)),
            matGlow, false
        ));
        lanCore.position.set(0, lanY - 0.095, lanZ);
        animGroup.add(lanCore);

        const baseGeo = makeLatheProfile([[0, 0], [0.018, 0.022], [0.078, 0.055], [0.082, 0.072], [0, 0.072]], 8);
        const lanBase = makeMesh('lantern_base', baseGeo, matBrass);
        lanBase.position.set(0, lanY - 0.235, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        if (arm && brace) {
            const timberTrim = makeMesh('alcove_timber_lintel', makeRoundedBox(L.alcoveW - 0.16, 0.042, 0.040, 0.008, 1, 2.4), matWood);
            timberTrim.position.set(0, L.alcoveY + L.alcoveH * 0.5 - 0.055, L.wallD * 0.5 + 0.036);
            animGroup.add(timberTrim);
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}