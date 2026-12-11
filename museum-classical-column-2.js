// Asset: museum_classical_column | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded classical museum column with stepped wainscoted plinth, entasis fluted shaft,
// parametric Doric/Ionic/Corinthian capitals, brass museum plaque, and optional gallery uplights.

export const meta = {
    id: 'museum_classical_column',
    name: 'Museum Classical Column',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_pedestal', 'architectural_column', 'surface_placement', 'plaque_inspect'],
    sceneTags: ['museum', 'gallery', 'column', 'classical', 'marble', 'ionic', 'plinth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gilded', options: ['carrara_gilded', 'travertine_bronze', 'obsidian_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 2.60, min: 1.80, max: 3.40, step: 0.20 },
        capitalOrder: { type: 'select', group: 'structure', default: 'ionic_volute', options: ['doric_classic', 'ionic_volute', 'corinthian_gilded'] },
        hasGallerySconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara Ionic Gallery',
            values: { colorway: 'carrara_gilded', accentColor: '', columnHeight: 2.60, capitalOrder: 'ionic_volute', hasGallerySconce: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Doric Pedestal',
            values: { colorway: 'travertine_bronze', accentColor: '', columnHeight: 1.80, capitalOrder: 'doric_classic', hasGallerySconce: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Corinthian Column',
            values: { colorway: 'carrara_gilded', accentColor: '#FF9E2C', columnHeight: 3.40, capitalOrder: 'corinthian_gilded', hasGallerySconce: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Exhibit Uplight',
            values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', columnHeight: 2.80, capitalOrder: 'ionic_volute', hasGallerySconce: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Travertine Corinthian Solo',
            values: { colorway: 'travertine_bronze', accentColor: '#00E5FF', columnHeight: 2.40, capitalOrder: 'corinthian_gilded', hasGallerySconce: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['museum_glass_vitrine', 'museum_velvet_stanchion', 'museum_marble_bust_pedestal', 'museum_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gilded', 'travertine_bronze', 'obsidian_gallery'], 'carrara_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 1.80, 3.40, 2.60);
    const capitalOrder = pick(options.capitalOrder, ['doric_classic', 'ionic_volute', 'corinthian_gilded'], 'ionic_volute');
    const hasGallerySconce = options.hasGallerySconce !== undefined ? Boolean(options.hasGallerySconce) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, capitalOrder, hasGallerySconce, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gilded: {
            marble: '#F2ECE1', stone: '#6E747E', wood: '#5A3624',
            brass: '#D4A24C', velvet: '#8C2232', glow: '#FF9E2C', plaqueBg: '#2B2218', plaqueInk: '#F4D896'
        },
        travertine_bronze: {
            marble: '#DFCFAF', stone: '#635C52', wood: '#4D3322',
            brass: '#B87D4B', velvet: '#274C3B', glow: '#FFB85C', plaqueBg: '#2A2018', plaqueInk: '#F0CFA0'
        },
        obsidian_gallery: {
            marble: '#3A404B', stone: '#262A33', wood: '#352620',
            brass: '#D8AD58', velvet: '#243C6E', glow: '#FF9E2C', plaqueBg: '#1C1E24', plaqueInk: '#F5D68E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gilded;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = columnHeight * S;
    const subPlinthH = 0.10 * S;
    const dadoH = 0.56 * S;
    const corniceH = 0.085 * S;
    const pedestalTopY = subPlinthH + dadoH + corniceH;
    const atticBaseH = 0.16 * S;
    const capitalH = (capitalOrder === 'corinthian_gilded' ? 0.34 : (capitalOrder === 'ionic_volute' ? 0.25 : 0.22)) * S;
    const abacusH = 0.075 * S;
    const shaftH = Math.max(0.65 * S, totalH - pedestalTopY - atticBaseH - capitalH - abacusH);
    const shaftStartY = pedestalTopY + atticBaseH;
    const shaftTopY = shaftStartY + shaftH;
    const capTopY = shaftTopY + capitalH;

    const L = strictLayout({
        S, totalH, subPlinthH, dadoH, corniceH, pedestalTopY,
        atticBaseH, shaftH, shaftStartY, shaftTopY, capitalH, capTopY, abacusH,
        subPlinthW: 0.78 * S,
        dadoW: 0.64 * S,
        corniceW: 0.72 * S,
        rShaftBot: 0.215 * S,
        rShaftMid: 0.224 * S,
        rShaftTop: 0.184 * S,
        abacusW: (capitalOrder === 'corinthian_gilded' ? 0.58 : 0.54) * S,
        plaqueW: 0.30 * S,
        plaqueH: 0.15 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matMarble = makeMat('mat_col_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.44, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_col_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_col_mahogany', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matBrass = makeMat('mat_col_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_col_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_col_lens_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_col_uplight_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const orderTitle = capitalOrder === 'doric_classic'
        ? 'DORIC ORDER'
        : (capitalOrder === 'corinthian_gilded' ? 'CORINTHIAN ORDER' : 'IONIC ORDER');

    const matPlaqueDecal = makeCanvasDecal('mat_col_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 2;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.fillText(orderTitle, w * 0.5, h * 0.36, w - 92);
        ctx.fillRect(w * 0.24, h * 0.52, w * 0.52, 3);
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('GALLERY OF ANTIQUITIES', w * 0.5, h * 0.67, w - 92);
        ctx.font = 'italic 18px Georgia, serif';
        ctx.fillText('CLASSICAL ARCHITECTURAL STUDY', w * 0.5, h * 0.80, w - 92);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gilded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_plinth_stone) matByName.mat_col_plinth_stone.color.set(p.stone);
        if (matByName.mat_col_mahogany) matByName.mat_col_mahogany.color.set(p.wood);
        if (matByName.mat_col_brass) matByName.mat_col_brass.color.set(p.brass);
        if (matByName.mat_col_velvet) matByName.mat_col_velvet.color.set(p.velvet);
        if (matByName.mat_col_uplight_glow) {
            matByName.mat_col_uplight_glow.color.set(g);
            setDayEmissive(matByName.mat_col_uplight_glow, g, 0.22);
            setNightEmissive(matByName.mat_col_uplight_glow, g, 1.55);
        }
    });

    // 1. Stepped Architectural Pedestal Base (4-sided wainscot detail + front plaque + rear plate)
    const subPlinth = markNamedPart(makeMesh(
        'column_sub_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthW, 0.016 * S, 2, L.smooth)),
        matStone
    ));
    subPlinth.position.set(0, L.subPlinthH * 0.5, 0);
    animGroup.add(subPlinth);

    const dadoBaseStep = makeMesh(
        'column_dado_step_trim',
        makeRoundedBox(L.dadoW + 0.056 * S, 0.038 * S, L.dadoW + 0.056 * S, 0.010 * S, 2, L.smooth),
        matMarble
    );
    dadoBaseStep.position.set(0, L.subPlinthH + 0.014 * S, 0);
    animGroup.add(dadoBaseStep);

    const dadoCore = markNamedPart(makeMesh(
        'column_pedestal_dado',
        makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.014 * S, 2, L.smooth),
        matMarble
    ));
    dadoCore.position.set(0, L.subPlinthH + L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const panelW = L.dadoW * 0.72;
    const panelH = L.dadoH * 0.68;
    const panelD = 0.036 * S;
    const panelY = L.subPlinthH + L.dadoH * 0.52;
    let frontWainscot = null;
    let rearWainscot = null;
    const panelFaces = [
        { tag: 'front', pos: [0, panelY, L.dadoW * 0.5 + 0.008 * S], rotY: 0 },
        { tag: 'back', pos: [0, panelY, -L.dadoW * 0.5 - 0.008 * S], rotY: Math.PI },
        { tag: 'left', pos: [L.dadoW * 0.5 + 0.008 * S, panelY, 0], rotY: Math.PI * 0.5 },
        { tag: 'right', pos: [-L.dadoW * 0.5 - 0.008 * S, panelY, 0], rotY: -Math.PI * 0.5 }
    ];
    for (const pf of panelFaces) {
        const panelMesh = makeMesh(
            `column_wainscot_${pf.tag}`,
            makeRecessedPanel(panelW, panelH, panelD, 0.042 * S, 0.018 * S, 0.006 * S),
            matWood
        );
        panelMesh.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        panelMesh.rotation.y = pf.rotY;
        animGroup.add(panelMesh);
        if (pf.tag === 'front') frontWainscot = panelMesh;
        if (pf.tag === 'back') rearWainscot = panelMesh;
    }

    // Front Museum Brass Plaque mounted strictly IN FRONT of front wainscoting panel
    const plaqueFrame = markNamedPart(makeMesh(
        'column_museum_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('column_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`column_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(
                plaqueFrame.position.x + sx * (L.plaqueW * 0.43),
                plaqueFrame.position.y + sy * (L.plaqueH * 0.39),
                plaqueFrame.position.z + 0.009 * S
            );
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Rear curator service & power conduit plate (-Z back_34 polish)
    const rearPlate = makeMesh(
        'column_rear_service_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matStone
    );
    mountOnBounds(rearPlate, rearWainscot, '-z', 0.003 * S, [0, -0.02 * S, 0], animGroup);
    const rearTag = makeMesh(
        'column_rear_brass_tag',
        makeRoundedBox(0.11 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    mountOnBounds(rearTag, rearPlate, '-z', 0.002 * S, [0, 0.025 * S, 0], animGroup);

    // Pedestal Molded Cornice Cap + Gilded Transition Collar
    const corniceCap = markNamedPart(makeMesh(
        'column_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.016 * S, 2, L.smooth)),
        matMarble
    ));
    corniceCap.position.set(0, L.subPlinthH + L.dadoH + L.corniceH * 0.5 - 0.004 * S, 0);
    animGroup.add(corniceCap);

    const plinthBrassTrim = makeMesh(
        'column_pedestal_brass_trim',
        makeRoundedBox(L.dadoW + 0.036 * S, 0.022 * S, L.dadoW + 0.036 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    plinthBrassTrim.position.set(0, L.subPlinthH + L.dadoH - 0.010 * S, 0);
    animGroup.add(plinthBrassTrim);

    // 2. Attic Molded Column Base (Torus - Scotia - Torus)
    const atticPts = [
        [0, 0],
        [0.305 * S, 0],
        [0.312 * S, 0.024 * S],
        [0.292 * S, 0.048 * S],
        [0.252 * S, 0.074 * S],
        [0.258 * S, 0.098 * S],
        [0.278 * S, 0.122 * S],
        [0.260 * S, 0.146 * S],
        [0.228 * S, L.atticBaseH + 0.012 * S],
        [0, L.atticBaseH + 0.012 * S]
    ];
    const atticBase = markNamedPart(makeMesh('column_attic_base', makeLatheProfile(atticPts, 18), matMarble));
    atticBase.position.set(0, L.pedestalTopY - 0.010 * S, 0);
    animGroup.add(atticBase);

    const baseRingPts = [
        [0, 0],
        [0.244 * S, 0],
        [0.252 * S, 0.014 * S],
        [0.244 * S, 0.028 * S],
        [0, 0.028 * S]
    ];
    const baseBrassRing = makeMesh('column_base_brass_ring', makeLatheProfile(baseRingPts, 18), matBrass);
    baseBrassRing.position.set(0, L.shaftStartY - 0.018 * S, 0);
    animGroup.add(baseBrassRing);

    // 3. Classical Entasis Shaft + 12 Sculpted Fluting Ribs
    const shaftPts = [
        [0, -0.015 * S],
        [L.rShaftBot * 1.03, -0.015 * S],
        [L.rShaftBot, 0.04 * S],
        [L.rShaftMid, L.shaftH * 0.34],
        [(L.rShaftMid + L.rShaftTop) * 0.51, L.shaftH * 0.68],
        [L.rShaftTop, L.shaftH - 0.03 * S],
        [L.rShaftTop * 1.04, L.shaftH + 0.015 * S],
        [0, L.shaftH + 0.015 * S]
    ];
    const shaftCore = markNamedPart(makeMesh('column_fluted_shaft_core', makeLatheProfile(shaftPts, 20), matMarble));
    shaftCore.position.set(0, L.shaftStartY, 0);
    animGroup.add(shaftCore);

    const fluteCount = 12;
    const fluteStartY = L.shaftStartY + 0.032 * S;
    const fluteEndY = L.shaftTopY - 0.036 * S;
    const flutePts = [
        [0, 0, L.rShaftBot - 0.008 * S],
        [0, (fluteEndY - fluteStartY) * 0.34, L.rShaftMid - 0.006 * S],
        [0, (fluteEndY - fluteStartY) * 0.68, (L.rShaftMid + L.rShaftTop) * 0.51 - 0.007 * S],
        [0, fluteEndY - fluteStartY, L.rShaftTop - 0.008 * S]
    ];
    const fluteGeo = makeTaperedTube(flutePts, [0.024 * S, 0.025 * S, 0.023 * S, 0.020 * S], 10, 6, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const rib = makeMesh(`column_flute_rib_${i + 1}`, fluteGeo, matMarble);
        rib.position.set(0, fluteStartY, 0);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    fluteGeo.dispose();

    // Astragal Brass Necking Collar at Top of Shaft
    const neckPts = [
        [0, 0],
        [L.rShaftTop * 1.06, 0],
        [L.rShaftTop * 1.15, 0.018 * S],
        [L.rShaftTop * 1.08, 0.038 * S],
        [0, 0.038 * S]
    ];
    const neckCollar = markNamedPart(makeMesh('column_astragal_collar', makeLatheProfile(neckPts, 18), matBrass));
    neckCollar.position.set(0, L.shaftTopY - 0.018 * S, 0);
    animGroup.add(neckCollar);

    // 4. Parametric Classical Capital (Doric / Ionic / Corinthian)
    if (capitalOrder === 'doric_classic') {
        const echinusPts = [
            [0, 0],
            [L.rShaftTop * 1.02, 0],
            [L.rShaftTop * 1.14, L.capitalH * 0.30],
            [L.rShaftTop * 1.38, L.capitalH * 0.72],
            [L.rShaftTop * 1.46, L.capitalH + 0.01 * S],
            [0, L.capitalH + 0.01 * S]
        ];
        const echinus = markNamedPart(makeMesh('column_doric_echinus', makeLatheProfile(echinusPts, 18), matMarble));
        echinus.position.set(0, L.shaftTopY + 0.01 * S, 0);
        animGroup.add(echinus);

        for (let a = 0; a < 2; a++) {
            const annPts = [
                [0, 0],
                [L.rShaftTop * (1.10 + a * 0.07), 0],
                [L.rShaftTop * (1.13 + a * 0.07), 0.012 * S],
                [L.rShaftTop * (1.10 + a * 0.07), 0.022 * S],
                [0, 0.022 * S]
            ];
            const ann = makeMesh(`column_doric_annulet_${a + 1}`, makeLatheProfile(annPts, 16), matBrass);
            ann.position.set(0, L.shaftTopY + (0.038 + a * 0.028) * S, 0);
            animGroup.add(ann);
        }
    } else if (capitalOrder === 'ionic_volute') {
        const echinusPts = [
            [0, 0],
            [L.rShaftTop * 1.04, 0],
            [L.rShaftTop * 1.24, L.capitalH * 0.45],
            [L.rShaftTop * 1.32, L.capitalH * 0.88],
            [0, L.capitalH * 0.88]
        ];
        const echinus = markNamedPart(makeMesh('column_ionic_echinus', makeLatheProfile(echinusPts, 18), matMarble));
        echinus.position.set(0, L.shaftTopY + 0.01 * S, 0);
        animGroup.add(echinus);

        // Horizontal Bolster Cushion spanning X
        const bolster = markNamedPart(makeMesh(
            'column_ionic_bolster',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.04, L.capitalH * 0.48, L.rShaftTop * 1.92, 0.036 * S, 2, 2.3)),
            matMarble
        ));
        bolster.position.set(0, L.shaftTopY + L.capitalH * 0.68, 0);
        animGroup.add(bolster);

        // 4 Sculpted Ionic Spiral Volute Scrolls (Front & Back, Left & Right)
        const rVolute = 0.092 * S;
        const volutePts = [
            [0, 0],
            [rVolute, 0],
            [rVolute * 1.03, 0.028 * S],
            [rVolute * 0.78, 0.044 * S],
            [rVolute * 0.56, 0.048 * S],
            [rVolute * 0.36, 0.056 * S],
            [0, 0.058 * S]
        ];
        const voluteGeo = makeLatheProfile(volutePts, 16);
        const bossGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        const volY = L.shaftTopY + L.capitalH * 0.56;
        const volX = L.abacusW * 0.45;
        const volZ = L.rShaftTop * 0.92;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const scroll = markNamedPart(makeMesh(`column_ionic_volute_${tag}`, voluteGeo, matMarble));
                scroll.position.set(sx * volX, volY, sz * volZ);
                scroll.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                const boss = makeMesh(`column_ionic_boss_${tag}`, bossGeo, matBrass);
                boss.position.set(sx * volX, volY, sz * (volZ + 0.052 * S));
                animGroup.add(scroll, boss);
            }
        }
        voluteGeo.dispose();
        bossGeo.dispose();

        // Gilded Egg-and-Dart Collar Band
        const eggBand = makeMesh(
            'column_ionic_gilded_band',
            makeRoundedBox(L.abacusW * 0.72, 0.028 * S, L.rShaftTop * 2.02, 0.008 * S, 1, 2.5),
            matBrass
        );
        eggBand.position.set(0, L.shaftTopY + L.capitalH * 0.88, 0);
        animGroup.add(eggBand);
    } else {
        // Corinthian Gilded Bell (Kalathos) + 2 Tiers of Acanthus Leaves + 4 Corner Scrolls
        const bellPts = [
            [0, 0],
            [L.rShaftTop * 1.00, 0],
            [L.rShaftTop * 1.10, L.capitalH * 0.35],
            [L.rShaftTop * 1.28, L.capitalH * 0.76],
            [L.rShaftTop * 1.44, L.capitalH + 0.01 * S],
            [0, L.capitalH + 0.01 * S]
        ];
        const bell = markNamedPart(makeMesh('column_corinthian_kalathos', makeLatheProfile(bellPts, 18), matMarble));
        bell.position.set(0, L.shaftTopY + 0.01 * S, 0);
        animGroup.add(bell);

        const leafGeoLow = makeCurvedPatch(0.105 * S, L.capitalH * 0.46, 0.022 * S, 1.4, -0.8, { segX: 4, segY: 5, oval: 0.72 });
        const leafGeoHigh = makeCurvedPatch(0.115 * S, L.capitalH * 0.52, 0.022 * S, 1.3, -1.0, { segX: 4, segY: 5, oval: 0.76 });
        for (let i = 0; i < 8; i++) {
            const angL = (i / 8) * Math.PI * 2;
            const rL = L.rShaftTop * 1.06;
            const leafL = makeMesh(`column_acanthus_low_${i + 1}`, leafGeoLow, i % 2 === 0 ? matMarble : matBrass);
            leafL.position.set(Math.sin(angL) * rL, L.shaftTopY + L.capitalH * 0.28, Math.cos(angL) * rL);
            leafL.rotation.y = angL;
            leafL.rotation.x = 0.16;
            animGroup.add(leafL);

            const angH = angL + Math.PI / 8;
            const rH = L.rShaftTop * 1.20;
            const leafH = makeMesh(`column_acanthus_high_${i + 1}`, leafGeoHigh, i % 2 === 0 ? matBrass : matMarble);
            leafH.position.set(Math.sin(angH) * rH, L.shaftTopY + L.capitalH * 0.56, Math.cos(angH) * rH);
            leafH.rotation.y = angH;
            leafH.rotation.x = 0.22;
            animGroup.add(leafH);
        }
        leafGeoLow.dispose();
        leafGeoHigh.dispose();

        // 4 Diagonal Corinthian Corner Volute Scrolls
        const cornerScrollPts = [
            [0, 0, 0],
            [0, 0.055 * S, 0.048 * S],
            [0, 0.085 * S, 0.095 * S],
            [0, 0.058 * S, 0.112 * S]
        ];
        const cornerScrollGeo = makeTaperedTube(cornerScrollPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.015 * S], 8, 6, { capEnds: true });
        for (let c = 0; c < 4; c++) {
            const angC = Math.PI * 0.25 + c * Math.PI * 0.5;
            const rC = L.rShaftTop * 1.12;
            const scrollC = makeMesh(`column_corinthian_scroll_${c + 1}`, cornerScrollGeo, matBrass);
            scrollC.position.set(Math.sin(angC) * rC, L.shaftTopY + L.capitalH * 0.72, Math.cos(angC) * rC);
            scrollC.rotation.y = angC;
            animGroup.add(scrollC);
        }
        cornerScrollGeo.dispose();
    }

    // 5. Abacus Crown + Top-Down Museum Medallion & Velvet Display Pad
    const abacus = markNamedPart(makeMesh(
        'column_abacus_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.014 * S, 2, L.smooth)),
        matMarble
    ));
    abacus.position.set(0, L.capTopY + L.abacusH * 0.5 - 0.006 * S, 0);
    animGroup.add(abacus);

    const topPlatePts = [
        [0, 0],
        [L.abacusW * 0.38, 0],
        [L.abacusW * 0.36, 0.014 * S],
        [0, 0.014 * S]
    ];
    const topBrassMedallion = markNamedPart(makeMesh('column_top_brass_medallion', makeLatheProfile(topPlatePts, 18), matBrass));
    topBrassMedallion.position.set(0, L.capTopY + L.abacusH - 0.008 * S, 0);
    animGroup.add(topBrassMedallion);

    const topVelvetPts = [
        [0, 0],
        [L.abacusW * 0.30, 0],
        [L.abacusW * 0.28, 0.010 * S],
        [0, 0.010 * S]
    ];
    const topVelvetPad = makeMesh('column_top_velvet_pad', makeLatheProfile(topVelvetPts, 16), matVelvet);
    topVelvetPad.position.set(0, L.capTopY + L.abacusH + 0.002 * S, 0);
    animGroup.add(topVelvetPad);

    // 6. Optional Gallery Floor Uplights & Velvet Stanchion Accent
    if (hasGallerySconce) {
        const lampBasePts = [
            [0, 0],
            [0.052 * S, 0],
            [0.044 * S, 0.022 * S],
            [0, 0.022 * S]
        ];
        const lampHoodPts = [
            [0, 0],
            [0.030 * S, 0],
            [0.044 * S, 0.088 * S],
            [0.036 * S, 0.088 * S],
            [0.024 * S, 0.014 * S],
            [0, 0.014 * S]
        ];
        const lampBaseGeo = makeLatheProfile(lampBasePts, 12);
        const lampHoodGeo = makeLatheProfile(lampHoodPts, 12);
        const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5);
        const bulbGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

        const lampConfigs = [
            { tag: 'front_l', x: L.corniceW * 0.38, z: L.corniceW * 0.38, yaw: -Math.PI * 0.75 },
            { tag: 'front_r', x: -L.corniceW * 0.38, z: L.corniceW * 0.38, yaw: Math.PI * 0.75 },
            { tag: 'rear_c', x: 0, z: -L.corniceW * 0.40, yaw: 0 }
        ];
        for (const lc of lampConfigs) {
            const baseY = L.pedestalTopY - 0.008 * S;
            const base = makeMesh(`column_uplight_base_${lc.tag}`, lampBaseGeo, matBrass);
            base.position.set(lc.x, baseY, lc.z);
            animGroup.add(base);

            makeStrutBetween(
                `column_uplight_stem_${lc.tag}`,
                [lc.x, baseY + 0.016 * S, lc.z],
                [lc.x * 0.92, baseY + 0.068 * S, lc.z * 0.92],
                0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
            );

            const hood = markNamedPart(makeMesh(`column_uplight_hood_${lc.tag}`, lampHoodGeo, matBrass));
            hood.position.set(lc.x * 0.92, baseY + 0.056 * S, lc.z * 0.92);
            hood.rotation.order = 'YXZ';
            hood.rotation.set(0.42, lc.yaw, 0);
            animGroup.add(hood);

            const bulb = makeMesh(`column_uplight_bulb_${lc.tag}`, bulbGeo, matGlow, false);
            bulb.position.set(0, 0.062 * S, 0);
            hood.add(bulb);

            const lens = makeMesh(`column_uplight_lens_${lc.tag}`, lensGeo, matGlass, false);
            lens.position.set(0, 0.072 * S, 0);
            hood.add(lens);
        }
        lampBaseGeo.dispose();
        lampHoodGeo.dispose();
        lensGeo.dispose();
        bulbGeo.dispose();

        // Twin side brass hitch rings + draped gallery velvet cord across lower front dado
        const hitchX = L.dadoW * 0.5 + 0.014 * S;
        const hitchY = L.subPlinthH + 0.14 * S;
        const hitchZ = L.dadoW * 0.38;
        const hitchGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const hitch = makeMesh(`column_velvet_hitch_${sx > 0 ? 'l' : 'r'}`, hitchGeo, matBrass);
            hitch.position.set(sx * hitchX, hitchY, hitchZ);
            animGroup.add(hitch);
        }
        hitchGeo.dispose();

        const cordPts = [
            [-hitchX, hitchY, hitchZ],
            [-L.dadoW * 0.42, hitchY - 0.045 * S, L.dadoW * 0.5 + 0.048 * S],
            [0, hitchY - 0.072 * S, L.dadoW * 0.5 + 0.056 * S],
            [L.dadoW * 0.42, hitchY - 0.045 * S, L.dadoW * 0.5 + 0.048 * S],
            [hitchX, hitchY, hitchZ]
        ];
        const velvetCord = markNamedPart(makeMesh(
            'column_velvet_drape_cord',
            makeTaperedTube(cordPts, 0.016 * S, 16, 8, { capEnds: true }),
            matVelvet
        ));
        animGroup.add(velvetCord);
    }

    // 7. Standard Sockets & Analytical Colliders
    const topMountY = L.capTopY + L.abacusH + 0.012 * S;
    addSocket('tabletop_center', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, panelY, L.dadoW * 0.5 + 0.045 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([subPlinth, dadoCore, corniceCap], {
        name: 'col_column_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([atticBase, shaftCore, abacus], {
        name: 'col_column_shaft', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}