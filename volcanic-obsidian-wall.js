// Asset: volcanic_obsidian_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Modular Volcanic Basalt & Obsidian Wall with Recessed Magma Vent
// Archetype: modular_2m_kit | Rig: static_diorama | Alignment: locked

export const meta = {
    id: 'volcanic_obsidian_wall',
    name: 'Volcanic Obsidian Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'lava_light_source'],
    sceneTags: ['volcanic', 'lava', 'obsidian', 'basalt', 'wall', 'dungeon', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_violet', 'ashen_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'spired', 'flat_cap'] },
        hasMagmaBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Basalt Magma Bastion', values: { colorway: 'basalt_magma', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasMagmaBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Basalt Wall', values: { colorway: 'basalt_magma', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cap', hasMagmaBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Obsidian Spire Wall', values: { colorway: 'obsidian_violet', accentColor: '', wallHeight: 3.4, topTrimStyle: 'spired', hasMagmaBrazier: true, nightMode: false } },
        night_or_state: { label: 'Volcanic Night Glow', values: { colorway: 'basalt_magma', accentColor: '#FF5E1A', wallHeight: 3.0, topTrimStyle: 'spired', hasMagmaBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Ashen Sulfur Rampart', values: { colorway: 'ashen_sulfur', accentColor: '#F5C518', wallHeight: 2.8, topTrimStyle: 'crenellated', hasMagmaBrazier: false, nightMode: false } }
    },
    relatedAssets: ['volcanic_obsidian_gate', 'volcanic_lava_floor_tile', 'volcanic_magma_pillar', 'volcanic_obsidian_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_violet', 'ashen_sulfur'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'spired', 'flat_cap'], 'crenellated');
    const hasMagmaBrazier = options.hasMagmaBrazier !== undefined ? Boolean(options.hasMagmaBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasMagmaBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_magma: { basalt: '#3D3B40', obsidian: '#232229', iron: '#34373E', brass: '#C89242', magma: '#FF5E1A' },
        obsidian_violet: { basalt: '#353142', obsidian: '#1E1B2B', iron: '#2F3240', brass: '#B68CE8', magma: '#D946EF' },
        ashen_sulfur: { basalt: '#54504A', obsidian: '#2F2C28', iron: '#3A3A36', brass: '#D4A843', magma: '#F5B700' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        pilasterX: 0.78,
        pilasterW: 0.24,
        alcoveW: 0.90,
        alcoveH: Math.min(1.36, wallHeight - 1.30),
        alcoveD: 0.14,
        alcoveCenterY: 0.44 + 0.08 + Math.min(1.36, wallHeight - 1.30) * 0.5,
        brazierY: Math.min(1.76, wallHeight - 1.05),
        smooth: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.45))
    });

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.28,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_volc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_volc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.12, metalness: 0.05,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.48,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_volc_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C89242';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 40);
        ctx.lineTo(w * 0.5 + 52, h * 0.5);
        ctx.lineTo(w * 0.5, h - 40);
        ctx.lineTo(w * 0.5 - 52, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        for (const sgn of [-1, 1]) {
            const cx = w * 0.5 + sgn * 140;
            ctx.beginPath();
            ctx.moveTo(cx - 26, h * 0.5 - 24);
            ctx.lineTo(cx, h * 0.5 - 44);
            ctx.lineTo(cx + 26, h * 0.5 - 24);
            ctx.lineTo(cx, h * 0.5 + 42);
            ctx.closePath();
            ctx.stroke();
        }
    }, {
        width: 512, height: 192, roughness: 0.35, metalness: 0.3,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.2 : 0.35,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_iron) matByName.mat_volc_iron.color.set(p.iron);
        if (matByName.mat_volc_brass) matByName.mat_volc_brass.color.set(p.brass);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(mHex);
            setDayEmissive(matByName.mat_volc_magma, mHex, 0.48);
            setNightEmissive(matByName.mat_volc_magma, mHex, 1.65);
        }
        if (matByName.mat_volc_rune_decal) {
            setDayEmissive(matByName.mat_volc_rune_decal, mHex, 0.35);
            setNightEmissive(matByName.mat_volc_rune_decal, mHex, 1.2);
        }
    });

    const coreH = L.wallH - L.corniceH;
    const wallCore = markNamedPart(makeMesh(
        'wall_basalt_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBasalt
    ));
    wallCore.position.set(0, coreH * 0.5, 0);
    animGroup.add(wallCore);

    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matObsidian
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.056, L.wallD + 0.088, 0.010, 1, 2.4)),
        matObsidian
    );
    dadoCap.position.set(0, L.dadoH + 0.024, 0);
    animGroup.add(dadoCap);

    const corniceBand = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matObsidian
    ));
    corniceBand.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);

    const corniceMold = makeMesh(
        'wall_cornice_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.054, L.wallD + 0.112, 0.010, 1, 2.4)),
        matBasalt
    );
    corniceMold.position.set(0, L.wallH - L.corniceH - 0.022, 0);
    animGroup.add(corniceMold);

    const pilasterH = L.wallH - L.corniceH - L.dadoH - 0.08;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.095, 0.016, 1, 2.4));
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.04, 0.12, L.wallD + 0.125, 0.012, 1, 2.4);
    const pilCapGeo = makeRoundedBox(L.pilasterW + 0.05, 0.11, L.wallD + 0.135, 0.012, 1, 2.4);
    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.024, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matObsidian));
        pil.position.set(px, L.dadoH + 0.05 + pilasterH * 0.5, 0);
        animGroup.add(pil);

        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matBasalt);
        pBase.position.set(px, L.dadoH + 0.09, 0);
        animGroup.add(pBase);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matBasalt);
        pCap.position.set(px, L.wallH - L.corniceH - 0.08, 0);
        animGroup.add(pCap);

        for (const [ri, ry] of [[1, L.dadoH + 0.24], [2, L.wallH - L.corniceH - 0.24]]) {
            const riv = makeMesh(`pilaster_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(px, ry, (L.wallD + 0.095) * 0.5 + 0.006);
            animGroup.add(riv);
        }
    }
    pilasterGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();
    rivetGeo.dispose();

    const alcoveZ = L.wallD * 0.5 + 0.05;
    const magmaAlcove = markNamedPart(makeMesh(
        'wall_magma_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, 0.095, 0.012),
        matObsidian
    ));
    magmaAlcove.position.set(0, L.alcoveCenterY, alcoveZ);
    animGroup.add(magmaAlcove);

    const magmaCore = markNamedPart(makeMesh(
        'magma_vent_core',
        makeRoundedBox(L.alcoveW - 0.19, L.alcoveH - 0.19, 0.026, 0.008, 1, 2.3),
        matMagma,
        false
    ));
    magmaCore.position.set(0, L.alcoveCenterY, alcoveZ - 0.012);
    animGroup.add(magmaCore);

    const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.alcoveH - 0.16, 0.032, 0.006, 1, 2.5));
    for (const [bi, bx] of [[1, -0.22], [2, 0], [3, 0.22]]) {
        const bar = makeMesh(`vent_grate_bar_${bi}`, grateBarGeo, matIron);
        bar.position.set(bx, L.alcoveCenterY, alcoveZ + 0.028);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const grateCross = makeMesh(
        'vent_grate_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.16, 0.042, 0.028, 0.006, 1, 2.5)),
        matIron
    );
    grateCross.position.set(0, L.alcoveCenterY, alcoveZ + 0.050);
    animGroup.add(grateCross);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.13], [0.13, 0.13], [0.085, -0.12], [-0.085, -0.12]],
        0.11, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matObsidian));
    keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.04, L.wallD * 0.5 + 0.055);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const friezeY = L.wallH - L.corniceH - 0.22;
    const friezePlaque = markNamedPart(makeMesh(
        'wall_frieze_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.24, 0.052, 0.010, 1, 2.4)),
        matObsidian
    ));
    friezePlaque.position.set(0, friezeY, L.wallD * 0.5 + 0.022);
    animGroup.add(friezePlaque);
    mountSurfaceDecal('wall_frieze_rune_decal', friezePlaque, matRuneDecal, [0.74, 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const veinGeo = makeRoundedBox(0.026, L.alcoveH * 0.68, 0.018, 0.005, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vein = makeMesh(`magma_fissure_vein_${tag}`, veinGeo, matMagma, false);
        vein.position.set(sgn * 0.56, L.alcoveCenterY + sgn * 0.06, L.wallD * 0.5 + 0.004);
        vein.rotation.z = sgn * 0.08;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    const rearNicheZ = -(L.wallD * 0.5 + 0.032);
    const rearNiche = markNamedPart(makeMesh(
        'wall_rear_niche',
        makeRecessedPanel(0.84, L.alcoveH * 0.88, 0.095, 0.075, 0.062, 0.010),
        matObsidian
    ));
    rearNiche.position.set(0, L.alcoveCenterY, rearNicheZ);
    rearNiche.rotation.y = Math.PI;
    animGroup.add(rearNiche);

    const rearVein = makeMesh(
        'magma_rear_vein',
        makeRoundedBox(0.038, L.alcoveH * 0.64, 0.020, 0.006, 1, 2.2),
        matMagma,
        false
    );
    rearVein.position.set(0, L.alcoveCenterY, rearNicheZ + 0.005);
    animGroup.add(rearVein);

    makeStrutBetween(
        'rear_iron_brace_l',
        [-0.34, L.alcoveCenterY - L.alcoveH * 0.34, rearNicheZ - 0.03],
        [0.34, L.alcoveCenterY + L.alcoveH * 0.34, rearNicheZ - 0.03],
        [0.016, 0.016], matIron, { embed: 0.01, parent: animGroup }
    );
    makeStrutBetween(
        'rear_iron_brace_r',
        [0.34, L.alcoveCenterY - L.alcoveH * 0.34, rearNicheZ - 0.048],
        [-0.34, L.alcoveCenterY + L.alcoveH * 0.34, rearNicheZ - 0.048],
        [0.016, 0.016], matIron, { embed: 0.01, parent: animGroup }
    );

    const ashlarSpecs = [
        [-0.56, L.dadoH + 0.24, L.wallD * 0.5 + 0.010, 0.22, 0.13],
        [0.57, L.alcoveCenterY + 0.44, L.wallD * 0.5 + 0.010, 0.20, 0.12],
        [-0.54, L.alcoveCenterY + 0.38, -(L.wallD * 0.5 + 0.010), 0.23, 0.13],
        [0.56, L.dadoH + 0.28, -(L.wallD * 0.5 + 0.010), 0.21, 0.14],
        [-0.55, L.alcoveCenterY - 0.12, -(L.wallD * 0.5 + 0.010), 0.19, 0.12],
        [0.55, L.wallH - L.corniceH - 0.26, -(L.wallD * 0.5 + 0.010), 0.22, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(
            `wall_basalt_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.030, 0.008, 1, 2.3)),
            i % 2 === 0 ? matBasalt : matObsidian
        );
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.07;
        animGroup.add(stone);
    }

    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.30, L.wallD + 0.04, 0.016, 1, 2.4));
        const merlonCapGeo = makeRoundedBox(0.50, 0.064, L.wallD + 0.08, 0.012, 1, 2.4);
        for (const [mi, mx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matBasalt));
            merlon.position.set(mx, L.wallH + 0.14, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`wall_merlon_cap_${mi}`, merlonCapGeo, matObsidian);
            mCap.position.set(mx, L.wallH + 0.30, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'spired') {
        const spireBaseGeo = makeRoundedBox(0.32, 0.10, L.wallD + 0.04, 0.012, 1, 2.4);
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.12, 0], [0.095, 0.14], [0.055, 0.36], [0.018, 0.50], [0, 0.54]
        ], 6)));
        const collarGeo = new THREE.TorusGeometry(0.105, 0.018, 6, 8);
        collarGeo.rotateX(Math.PI * 0.5);
        for (const [si, sx, syScale] of [[1, -0.70, 0.92], [2, 0.0, 1.12], [3, 0.70, 0.92]]) {
            const sBase = makeMesh(`wall_spire_base_${si}`, spireBaseGeo, matBasalt);
            sBase.position.set(sx, L.wallH + 0.04, 0);
            animGroup.add(sBase);

            const spire = markNamedPart(makeMesh(`wall_obsidian_spire_${si}`, spireGeo, matObsidian));
            spire.position.set(sx, L.wallH + 0.08, 0);
            spire.scale.set(1, syScale, 1);
            animGroup.add(spire);

            const collar = makeMesh(`wall_spire_glow_${si}`, collarGeo, matMagma, false);
            collar.position.set(sx, L.wallH + 0.11, 0);
            animGroup.add(collar);
        }
        spireBaseGeo.dispose();
        spireGeo.dispose();
        collarGeo.dispose();
    } else {
        const coping = markNamedPart(makeMesh(
            'wall_flat_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.095, L.wallD + 0.10, 0.014, 1, 2.4)),
            matObsidian
        ));
        coping.position.set(0, L.wallH + 0.042, 0);
        animGroup.add(coping);

        const clampGeo = makeRoundedBox(0.09, 0.05, L.wallD + 0.13, 0.008, 1, 2.4);
        for (const [ci, cx] of [[1, -0.66], [2, -0.22], [3, 0.22], [4, 0.66]]) {
            const cl = makeMesh(`wall_coping_clamp_${ci}`, clampGeo, matBrass);
            cl.position.set(cx, L.wallH + 0.075, 0);
            animGroup.add(cl);
        }
        clampGeo.dispose();
    }

    if (hasMagmaBrazier) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.055, 0.0], [0.095, 0.05], [0.118, 0.12], [0.102, 0.135], [0.072, 0.09], [0, 0.075]
        ], 10);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.036, 0.008, 1, 2.4));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.pilasterX;
            const plateZ = (L.wallD + 0.095) * 0.5 + 0.010;
            const bowlZ = plateZ + 0.155;

            const plate = makeMesh(`brazier_plate_${tag}`, plateGeo, matIron);
            plate.position.set(bx, L.brazierY, plateZ);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_strut_${tag}`,
                [bx, L.brazierY - 0.08, plateZ],
                [bx, L.brazierY + 0.02, bowlZ],
                [0.018, 0.016], matIron, { embed: 0.015, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, L.brazierY + 0.01, bowlZ);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matMagma, false));
            ember.position.set(bx, L.brazierY + 0.135, bowlZ);
            ember.rotation.set(0.25, sgn * 0.4, 0.18);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        plateGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.11], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_volcanic_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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