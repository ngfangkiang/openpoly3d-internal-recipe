// Asset: minimalist_white_pillar | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Minimalist architectural white pillar with stepped plinth, entasis/fluted/chamfered shaft,
// brushed metal shadow-gap reveals, recessed cove uplight, and gallery plaque.

export const meta = {
    id: 'minimalist_white_pillar',
    name: 'Minimalist White Pillar',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'gallery_pedestal', 'surface_placement'],
    sceneTags: ['pillar', 'column', 'minimalist', 'white', 'gallery', 'modern', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alabaster_white', options: ['alabaster_white', 'warm_travertine', 'gallery_chalk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.40, min: 1.60, max: 3.00, step: 0.20 },
        shaftProfile: { type: 'select', group: 'structure', default: 'fluted_round', options: ['fluted_round', 'smooth_round', 'chamfered_square'] },
        hasCoveAccent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fluted Alabaster Pillar', values: { colorway: 'alabaster_white', accentColor: '', pillarHeight: 2.40, shaftProfile: 'fluted_round', hasCoveAccent: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Smooth Plinth', values: { colorway: 'gallery_chalk', accentColor: '', pillarHeight: 1.60, shaftProfile: 'smooth_round', hasCoveAccent: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Travertine Column', values: { colorway: 'warm_travertine', accentColor: '', pillarHeight: 3.00, shaftProfile: 'fluted_round', hasCoveAccent: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Gallery Night Uplight', values: { colorway: 'alabaster_white', accentColor: '#FFE4B5', pillarHeight: 2.20, shaftProfile: 'fluted_round', hasCoveAccent: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Square Monolith Pillar', values: { colorway: 'warm_travertine', accentColor: '#00E5FF', pillarHeight: 2.60, shaftProfile: 'chamfered_square', hasCoveAccent: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['minimalist_gallery_bench', 'museum_glass_vitrine', 'modern_track_spotlight', 'sculptural_art_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alabaster_white', 'warm_travertine', 'gallery_chalk'], 'alabaster_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.60, 3.00, 2.40);
    const shaftProfile = pick(options.shaftProfile, ['fluted_round', 'smooth_round', 'chamfered_square'], 'fluted_round');
    const hasCoveAccent = options.hasCoveAccent !== undefined ? Boolean(options.hasCoveAccent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, shaftProfile, hasCoveAccent, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alabaster_white: { primary: '#F4F5F7', trim: '#E4E7EC', metal: '#C8B08A', dark: '#3A404A', inlay: '#DCE2EA', glow: '#FFE4B5' },
        warm_travertine: { primary: '#EFEAE0', trim: '#DDD5C7', metal: '#D4A24C', dark: '#4A433B', inlay: '#D5CBB8', glow: '#FFB85C' },
        gallery_chalk: { primary: '#F8F9FA', trim: '#E8ECEF', metal: '#B8C4D0', dark: '#2E343E', inlay: '#CFD7E0', glow: '#D8F3FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alabaster_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalH: pillarHeight * S,
        plinthW: 0.56 * S,
        plinthUpperW: 0.48 * S,
        shoeW: 0.50 * S,
        shoeH: 0.032 * S,
        plinthLowH: 0.150 * S,
        plinthUpH: 0.100 * S,
        baseTorusH: 0.092 * S,
        collarH: 0.036 * S,
        rShaft: 0.168 * S,
        shaftW: 0.312 * S,
        abacusW: 0.52 * S,
        abacusLowW: 0.45 * S,
        abacusLowH: 0.082 * S,
        abacusTopH: 0.090 * S,
        inlayH: 0.016 * S,
        capitalStartY: (pillarHeight - 0.34) * S,
        shaftStartY: 0.360 * S,
        smoothness: clamp(roleProfile.smoothness, 2.35, 2.65, 2.55)
    });

    const matPlaster = makeMat('mat_pillar_plaster', 'stone_mineral', {
        color: pal.primary, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', normalScale: 0.22, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04,
        aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_pillar_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
    });
    const matInlay = makeMat('mat_pillar_inlay', 'primary_surface', {
        color: pal.inlay, roughness: 0.36, metalness: 0.08
    });
    const matGlow = makeMat('mat_pillar_cove', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pillar_plaque_ui', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F4F5F7';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY 01', w * 0.5, h * 0.38, w - 52);
        ctx.fillStyle = pal.metal;
        ctx.font = '600 24px sans-serif';
        ctx.fillText('MINIMALIST ORDER', w * 0.5, h * 0.68, w - 52);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alabaster_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_plaster) matByName.mat_pillar_plaster.color.set(p.primary);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
        if (matByName.mat_pillar_dark) matByName.mat_pillar_dark.color.set(p.dark);
        if (matByName.mat_pillar_inlay) matByName.mat_pillar_inlay.color.set(p.inlay);
        if (matByName.mat_pillar_cove) {
            matByName.mat_pillar_cove.color.set(g);
            setDayEmissive(matByName.mat_pillar_cove, g, 0.20);
            setNightEmissive(matByName.mat_pillar_cove, g, 1.55);
        }
    });

    // 1. Floor Shadow-Gap Shoe & Leveling Feet
    const floorShoe = markNamedPart(makeMesh(
        'pillar_floor_shoe',
        makeRoundedBox(L.shoeW, L.shoeH, L.shoeW, 0.008 * S, 2, L.smoothness),
        matDark
    ));
    floorShoe.position.set(0, L.shoeH * 0.5, 0);
    animGroup.add(floorShoe);

    const footGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    const footOff = L.shoeW * 0.5 - 0.014 * S;
    for (const [fx, fz, tag] of [[-1, 1, 'fr'], [1, 1, 'fl'], [-1, -1, 'br'], [1, -1, 'bl']]) {
        const foot = makeMesh(`pillar_foot_${tag}`, footGeo, matMetal);
        foot.position.set(fx * footOff, 0.014 * S, fz * footOff);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Stepped Lower & Upper Plinth
    const plinthLowerY = L.shoeH - 0.008 * S + L.plinthLowH * 0.5;
    const plinthLower = markNamedPart(makeMesh(
        'pillar_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthW, 0.014 * S, 2, L.smoothness)),
        matPlaster
    ));
    plinthLower.position.set(0, plinthLowerY, 0);
    animGroup.add(plinthLower);

    const plinthUpperY = L.shoeH - 0.008 * S + L.plinthLowH - 0.010 * S + L.plinthUpH * 0.5;
    const plinthUpper = markNamedPart(makeMesh(
        'pillar_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpH, L.plinthUpperW, 0.014 * S, 2, L.smoothness)),
        matTrim
    ));
    plinthUpper.position.set(0, plinthUpperY, 0);
    animGroup.add(plinthUpper);

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.6));
    const clipOff = L.plinthUpperW * 0.5 - 0.012 * S;
    const clipY = plinthUpperY + L.plinthUpH * 0.5 - 0.004 * S;
    for (const [cx, cz, idx] of [[-1, 1, 1], [1, 1, 2], [-1, -1, 3], [1, -1, 4]]) {
        const clip = makeMesh(`pillar_plinth_clip_${idx}`, clipGeo, matMetal);
        clip.position.set(cx * clipOff, clipY, cz * clipOff);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    // Rear Recessed Service Access Plate (-Z for 4-view back detail)
    const rearPanel = markNamedPart(makeMesh(
        'pillar_rear_access_panel',
        makeRecessedPanel(0.18 * S, 0.088 * S, 0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S),
        matTrim
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, plinthLowerY, -L.plinthW * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    const studGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.014 * S, 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (const [sx, tag] of [[-0.068 * S, 'l'], [0.068 * S, 'r']]) {
        const stud = makeMesh(`pillar_rear_stud_${tag}`, studGeo, matMetal);
        stud.position.set(sx, plinthLowerY, -L.plinthW * 0.5 - 0.014 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 3. Base Torus Molding & Brushed Metal Reveal Collar
    const torusBaseY = plinthUpperY + L.plinthUpH * 0.5 - 0.010 * S;
    const baseTorusGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft + 0.052 * S, 0],
        [L.rShaft + 0.056 * S, 0.022 * S],
        [L.rShaft + 0.044 * S, 0.046 * S],
        [L.rShaft + 0.022 * S, 0.068 * S],
        [L.rShaft + 0.014 * S, L.baseTorusH],
        [0, L.baseTorusH]
    ], 24);
    const baseTorus = markNamedPart(makeMesh('pillar_base_torus', baseTorusGeo, matPlaster));
    baseTorus.position.set(0, torusBaseY, 0);
    animGroup.add(baseTorus);
    baseTorusGeo.dispose();

    const collarBaseY = torusBaseY + L.baseTorusH - 0.008 * S;
    const rCollar = L.rShaft - 0.008 * S;
    const baseCollarGeo = makeLatheProfile([
        [0, 0],
        [rCollar, 0],
        [rCollar, L.collarH],
        [0, L.collarH]
    ], 24);
    const baseCollar = markNamedPart(makeMesh('pillar_base_collar', baseCollarGeo, matMetal));
    baseCollar.position.set(0, collarBaseY, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    // 4. Primary Shaft (3 Structural Modes)
    const shaftStartY = collarBaseY + L.collarH - 0.008 * S;
    const shaftEndY = L.capitalStartY + 0.012 * S;
    const shaftH = Math.max(0.55 * S, shaftEndY - shaftStartY);

    if (shaftProfile === 'chamfered_square') {
        const sqShaft = markNamedPart(makeMesh(
            'pillar_shaft_core',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, shaftH, L.shaftW, 0.032 * S, { segments: 3, smoothness: L.smoothness, taper: 0.96 })),
            matPlaster
        ));
        sqShaft.position.set(0, shaftStartY + shaftH * 0.5, 0);
        animGroup.add(sqShaft);

        const recessH = shaftH - 0.14 * S;
        const recessW = L.shaftW * 0.48;
        const recessGeo = makeRecessedPanel(recessW, recessH, 0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S);
        const faceOffset = L.shaftW * 0.49 - 0.004 * S;
        const faceSpecs = [
            ['front', [0, shaftStartY + shaftH * 0.5, faceOffset], [0, 0, 0]],
            ['back', [0, shaftStartY + shaftH * 0.5, -faceOffset], [0, Math.PI, 0]],
            ['left', [faceOffset, shaftStartY + shaftH * 0.5, 0], [0, Math.PI * 0.5, 0]],
            ['right', [-faceOffset, shaftStartY + shaftH * 0.5, 0], [0, -Math.PI * 0.5, 0]]
        ];
        for (const [tag, pos, rot] of faceSpecs) {
            const panel = makeMesh(`pillar_shaft_channel_${tag}`, recessGeo, matTrim);
            panel.position.set(pos[0], pos[1], pos[2]);
            panel.rotation.set(rot[0], rot[1], rot[2]);
            animGroup.add(panel);
        }
        recessGeo.dispose();
    } else {
        const rBot = L.rShaft;
        const rMid = L.rShaft * 1.014;
        const rTop = L.rShaft * 0.945;
        const shaftGeo = makeLatheProfile([
            [0, 0],
            [rBot, 0],
            [rMid, shaftH * 0.34],
            [L.rShaft * 0.985, shaftH * 0.72],
            [rTop, shaftH],
            [0, shaftH]
        ], 28);
        const cylShaft = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matPlaster));
        cylShaft.position.set(0, shaftStartY, 0);
        animGroup.add(cylShaft);
        shaftGeo.dispose();

        if (shaftProfile === 'fluted_round') {
            const fluteCount = 12;
            const fluteH = shaftH - 0.10 * S;
            const fluteGeo = makeRoundedBox(0.026 * S, fluteH, 0.022 * S, 0.007 * S, { segments: 1, smoothness: 2.5, taper: 0.94 });
            for (let i = 0; i < fluteCount; i++) {
                const ang = (i / fluteCount) * Math.PI * 2;
                const rPlace = L.rShaft * 0.975;
                const rib = makeMesh(`pillar_flute_rib_${i + 1}`, fluteGeo, matTrim);
                rib.position.set(Math.sin(ang) * rPlace, shaftStartY + shaftH * 0.5, Math.cos(ang) * rPlace);
                rib.rotation.y = ang;
                animGroup.add(rib);
            }
            fluteGeo.dispose();
        } else {
            const bandCount = 4;
            for (let i = 0; i < bandCount; i++) {
                const frac = (i + 1) / (bandCount + 1);
                const rBand = rBot * (1 - frac) + rTop * frac + 0.009 * S;
                const bandGeo = makeLatheProfile([
                    [0, 0],
                    [rBand, 0],
                    [rBand + 0.003 * S, 0.010 * S],
                    [rBand, 0.020 * S],
                    [0, 0.020 * S]
                ], 24);
                const band = makeMesh(`pillar_shaft_ring_${i + 1}`, bandGeo, matMetal);
                band.position.set(0, shaftStartY + shaftH * frac - 0.010 * S, 0);
                animGroup.add(band);
                bandGeo.dispose();
            }
        }
    }

    // 5. Necking Astragal, Flared Echinus Capital & Stepped Abacus
    const rNeck = L.rShaft * 0.945;
    const astragalY = L.capitalStartY - 0.006 * S;
    const astragalGeo = makeLatheProfile([
        [0, 0],
        [rNeck + 0.012 * S, 0],
        [rNeck + 0.022 * S, 0.018 * S],
        [rNeck + 0.010 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 24);
    const astragal = markNamedPart(makeMesh('pillar_neck_astragal', astragalGeo, matMetal));
    astragal.position.set(0, astragalY, 0);
    animGroup.add(astragal);
    astragalGeo.dispose();

    const echinusStartY = astragalY + 0.028 * S;
    const abacusLowBotY = L.totalH - L.inlayH - L.abacusTopH - L.abacusLowH + 0.016 * S;
    const echinusH = Math.max(0.11 * S, abacusLowBotY + 0.012 * S - echinusStartY);
    const echinusGeo = makeLatheProfile([
        [0, 0],
        [rNeck, 0],
        [rNeck + 0.024 * S, echinusH * 0.38],
        [L.abacusLowW * 0.44, echinusH * 0.78],
        [L.abacusLowW * 0.48, echinusH],
        [0, echinusH]
    ], 24);
    const echinus = markNamedPart(makeMesh('pillar_capital_echinus', echinusGeo, matPlaster));
    echinus.position.set(0, echinusStartY, 0);
    animGroup.add(echinus);
    echinusGeo.dispose();

    const abacusLowY = abacusLowBotY + L.abacusLowH * 0.5;
    const abacusLower = markNamedPart(makeMesh(
        'pillar_abacus_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusLowW, L.abacusLowH, L.abacusLowW, 0.014 * S, 2, L.smoothness)),
        matTrim
    ));
    abacusLower.position.set(0, abacusLowY, 0);
    animGroup.add(abacusLower);

    const corbelGeo = makeRoundedBox(0.052 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    const corbelOff = L.abacusLowW * 0.5 - 0.042 * S;
    for (const [cx, cz, idx] of [[-1, 1, 1], [1, 1, 2], [-1, -1, 3], [1, -1, 4]]) {
        const corbel = makeMesh(`pillar_corbel_${idx}`, corbelGeo, matTrim);
        corbel.position.set(cx * corbelOff, abacusLowBotY - 0.018 * S, cz * corbelOff);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const abacusTopY = L.totalH - L.inlayH * 0.5 - L.abacusTopH * 0.5;
    const abacusTop = markNamedPart(makeMesh(
        'pillar_abacus_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusTopH, L.abacusW, 0.016 * S, 2, L.smoothness)),
        matPlaster
    ));
    abacusTop.position.set(0, abacusTopY, 0);
    animGroup.add(abacusTop);

    const topInlay = markNamedPart(makeMesh(
        'pillar_top_inlay',
        makeRoundedBox(L.abacusW - 0.076 * S, L.inlayH, L.abacusW - 0.076 * S, 0.006 * S, 2, 2.6),
        matInlay
    ));
    topInlay.position.set(0, L.totalH - L.inlayH * 0.5, 0);
    animGroup.add(topInlay);

    // 6. Optional Indirect Architectural Cove Lights & Gallery Plaque
    if (hasCoveAccent) {
        const rBaseCove = L.rShaft + 0.004 * S;
        const baseCoveGeo = makeLatheProfile([
            [0, 0],
            [rBaseCove, 0],
            [rBaseCove, 0.016 * S],
            [0, 0.016 * S]
        ], 24);
        const baseCove = markNamedPart(makeMesh('pillar_cove_ring_base', baseCoveGeo, matGlow, false));
        baseCove.position.set(0, collarBaseY + L.collarH * 0.5 - 0.008 * S, 0);
        animGroup.add(baseCove);
        baseCoveGeo.dispose();

        const rCapCove = rNeck + 0.016 * S;
        const capCoveGeo = makeLatheProfile([
            [0, 0],
            [rCapCove, 0],
            [rCapCove, 0.016 * S],
            [0, 0.016 * S]
        ], 24);
        const capCove = markNamedPart(makeMesh('pillar_cove_ring_capital', capCoveGeo, matGlow, false));
        capCove.position.set(0, astragalY + 0.024 * S, 0);
        animGroup.add(capCove);
        capCoveGeo.dispose();

        const plaqueW = 0.21 * S;
        const plaqueH = 0.095 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'pillar_gallery_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, 2.6)),
            matMetal
        ));
        mountOnBounds(plaqueFrame, plinthLower, '+z', 0.004 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('pillar_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 8);
        pinGeo.rotateX(Math.PI * 0.5);
        for (const [px, tag] of [[-plaqueW * 0.44, 'l'], [plaqueW * 0.44, 'r']]) {
            const pin = makeMesh(`pillar_plaque_pin_${tag}`, pinGeo, matDark);
            pin.position.set(px, plinthLowerY, L.plinthW * 0.5 + 0.015 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // 7. Sockets & Physics Collider
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pillar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}