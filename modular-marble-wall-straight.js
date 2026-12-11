// Asset: modular_marble_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama | 3-Tier Classical Marble Wall
export const meta = {
    id: 'modular_marble_wall_straight',
    name: 'Modular Marble Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_sconce_mount'],
    sceneTags: ['marble', 'wall', 'modular', 'classical', 'royal', 'palace', 'gilded', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'nero_marquina', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'balustrade_parapet', 'clean_coping'] },
        hasSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Carrara Gilded Hall', values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 3.0, topTrimStyle: 'dentil_cornice', hasSconces: true, nightMode: false } },
        compact_min: { label: 'Low Clean Gallery Wall', values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 2.6, topTrimStyle: 'clean_coping', hasSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Nero Balustrade', values: { colorway: 'nero_marquina', accentColor: '', wallHeight: 3.4, topTrimStyle: 'balustrade_parapet', hasSconces: true, nightMode: false } },
        night_or_state: { label: 'Lit Obsidian Corridor', values: { colorway: 'nero_marquina', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'dentil_cornice', hasSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Palace Parapet', values: { colorway: 'emerald_jade', accentColor: '#D4A24C', wallHeight: 3.0, topTrimStyle: 'balustrade_parapet', hasSconces: false, nightMode: false } }
    },
    relatedAssets: ['modular_marble_wall_corner', 'modular_marble_archway_gate', 'modular_marble_pillar_column', 'modular_marble_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'nero_marquina', 'emerald_jade'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'balustrade_parapet', 'clean_coping'], 'dentil_cornice');
    const hasSconces = options.hasSconces !== undefined ? Boolean(options.hasSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { marble: '#EAE6DF', trim: '#D6CFC4', dark: '#9B9488', brass: '#D4A24C', bronze: '#6E5A3C', glow: '#FF9E2C' },
        nero_marquina: { marble: '#2E323A', trim: '#464C58', dark: '#1F2329', brass: '#D8A954', bronze: '#52493D', glow: '#FF9E2C' },
        emerald_jade: { marble: '#355A4D', trim: '#537A6B', dark: '#233D34', brass: '#D4A24C', bronze: '#4F4432', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const brassHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasParapet = topTrimStyle === 'balustrade_parapet';
    const parapetH = hasParapet ? 0.44 : 0.0;
    const corniceH = 0.22;
    const baseH = 0.22;
    const dadoTopY = 0.72;
    const railH = 0.06;
    const shaftBotY = dadoTopY + railH * 0.5;
    const shaftTopY = wallHeight - parapetH - corniceH;
    const shaftH = shaftTopY - shaftBotY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        baseH,
        dadoTopY,
        railH,
        dadoCoreH: dadoTopY - railH * 0.5 - baseH,
        shaftBotY,
        shaftTopY,
        shaftH,
        corniceH,
        parapetH,
        pilasterX: 0.76,
        pilasterW: 0.20,
        bayW: 1.12,
        bayH: Math.max(0.92, shaftH - 0.36),
        bayD: 0.056,
        rMedallion: 0.125,
        rGlobe: 0.068
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matMarble = makeMat('mat_marble_main', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_marble_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_marble_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_brass_gold', 'metal_hardware', {
        color: brassHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_bronze_dark', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRosetteMat = makeCanvasDecal('decal_marble_rosette', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.dark;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = brassHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = brassHex;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.36, r * 0.09, r * 0.22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const b = rHex(applied.accentColor, p.brass);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marble_main) matByName.mat_marble_main.color.set(p.marble);
        if (matByName.mat_marble_trim) matByName.mat_marble_trim.color.set(p.trim);
        if (matByName.mat_marble_dark) matByName.mat_marble_dark.color.set(p.dark);
        if (matByName.mat_brass_gold) matByName.mat_brass_gold.color.set(b);
        if (matByName.mat_bronze_dark) matByName.mat_bronze_dark.color.set(p.bronze);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(g);
            setDayEmissive(matByName.mat_sconce_glow, g, 0.22);
            setNightEmissive(matByName.mat_sconce_glow, g, 1.65);
        }
    });

    // Tier 1: Mating Base Plinth, Dado Core, Dado Panels & Chair Rail (exact 2.000m flat X mating)
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.baseH, L.wallD + 0.064, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDark
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, L.dadoCoreH, L.wallD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matMarble
    ));
    dadoCore.position.set(0, L.baseH + L.dadoCoreH * 0.5, 0);
    animGroup.add(dadoCore);

    const dadoRecessGeoF = makeRecessedPanel(1.16, L.dadoCoreH - 0.08, 0.044, 0.045, 0.022, 0.008, { face: '+z' });
    const dadoPanelFront = markNamedPart(makeMesh('wall_dado_panel_front', dadoRecessGeoF, matTrim));
    dadoPanelFront.position.set(0, L.baseH + L.dadoCoreH * 0.5, L.wallD * 0.5 + 0.012);
    animGroup.add(dadoPanelFront);

    const dadoRecessGeoB = makeRecessedPanel(1.16, L.dadoCoreH - 0.08, 0.044, 0.045, 0.022, 0.008, { face: '-z' });
    const dadoPanelBack = markNamedPart(makeMesh('wall_dado_panel_back', dadoRecessGeoB, matTrim));
    dadoPanelBack.position.set(0, L.baseH + L.dadoCoreH * 0.5, -(L.wallD * 0.5 + 0.012));
    animGroup.add(dadoPanelBack);

    const chairRail = markNamedPart(makeMesh(
        'wall_chair_rail',
        makeRoundedBox(L.wallW, L.railH, L.wallD + 0.056, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    chairRail.position.set(0, L.dadoTopY, 0);
    animGroup.add(chairRail);

    // Tier 2: Main Wall Shaft & Dual-Sided Recessed Classical Bays
    const shaftMain = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matMarble
    ));
    shaftMain.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMain);

    const bayCenterY = L.shaftBotY + L.shaftH * 0.48;
    const bayFront = markNamedPart(makeMesh(
        'wall_bay_recess_front',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.062, 0.032, 0.010, { face: '+z' }),
        matTrim
    ));
    bayFront.position.set(0, bayCenterY, L.wallD * 0.5 + 0.016);
    animGroup.add(bayFront);

    const bayBack = markNamedPart(makeMesh(
        'wall_bay_recess_back',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.062, 0.032, 0.010, { face: '-z' }),
        matTrim
    ));
    bayBack.position.set(0, bayCenterY, -(L.wallD * 0.5 + 0.016));
    animGroup.add(bayBack);

    // Subtle Brass Inlay Trim Bars inside Front/Back Bays & Marble Ashlar Relief Strips
    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.16, 0.022, 0.016, 0.004, 1, 2.6));
    for (const [ti, ty] of [[1, bayCenterY + L.bayH * 0.5 + 0.048], [2, bayCenterY - L.bayH * 0.5 - 0.048]]) {
        const barF = makeMesh(`marble_course_trim_f_${ti}`, trimBarGeo, matBrass);
        barF.position.set(0, ty, L.wallD * 0.5 + 0.014);
        animGroup.add(barF);
    }
    const barB = makeMesh('marble_course_trim_b_1', trimBarGeo, matBrass);
    barB.position.set(0, bayCenterY + L.bayH * 0.5 + 0.048, -(L.wallD * 0.5 + 0.014));
    animGroup.add(barB);
    trimBarGeo.dispose();

    // Twin Fluted Classical Pilasters (Front & Back, strictly inside |x| <= 0.92)
    const pilasterBaseH = 0.12;
    const pilasterCapH = 0.13;
    const pilasterShaftH = L.shaftH - pilasterBaseH - pilasterCapH;
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, pilasterBaseH, 0.088, 0.010, 1, smoothVal));
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterShaftH, 0.068, 0.010, 1, smoothVal));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.048, pilasterCapH, 0.096, 0.012, 1, smoothVal));
    const pilNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.024, 0.026, 0.082, 0.006, 1, 2.6));
    const fluteGeo = makeRoundedBox(0.024, pilasterShaftH - 0.08, 0.020, 0.006, 1, 2.5);
    const backPilGeo = makeRoundedBox(L.pilasterW - 0.02, L.shaftH - 0.04, 0.056, 0.010, 1, smoothVal);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pBase = markNamedPart(makeMesh(`pilaster_base_${tag}`, pilBaseGeo, matDark));
        pBase.position.set(px, L.shaftBotY + pilasterBaseH * 0.5, L.wallD * 0.5 + 0.026);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pilaster_shaft_${tag}`, pilShaftGeo, matTrim));
        pShaft.position.set(px, L.shaftBotY + pilasterBaseH + pilasterShaftH * 0.5, L.wallD * 0.5 + 0.020);
        animGroup.add(pShaft);

        for (const [fi, fxOff] of [[1, -0.046], [2, 0.046]]) {
            const flute = makeMesh(`pilaster_flute_${tag}_${fi}`, fluteGeo, matDark);
            flute.position.set(px + fxOff, L.shaftBotY + pilasterBaseH + pilasterShaftH * 0.5, L.wallD * 0.5 + 0.052);
            animGroup.add(flute);
        }

        const pNeck = makeMesh(`pilaster_neck_brass_${tag}`, pilNeckGeo, matBrass);
        pNeck.position.set(px, L.shaftTopY - pilasterCapH - 0.013, L.wallD * 0.5 + 0.028);
        animGroup.add(pNeck);

        const pCap = markNamedPart(makeMesh(`pilaster_capital_${tag}`, pilCapGeo, matTrim));
        pCap.position.set(px, L.shaftTopY - pilasterCapH * 0.5, L.wallD * 0.5 + 0.032);
        animGroup.add(pCap);

        const pBack = markNamedPart(makeMesh(`pilaster_back_${tag}`, backPilGeo, matTrim));
        pBack.position.set(px, L.shaftBotY + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.016));
        animGroup.add(pBack);
    }
    pilBaseGeo.dispose();
    pilShaftGeo.dispose();
    pilCapGeo.dispose();
    pilNeckGeo.dispose();
    fluteGeo.dispose();
    backPilGeo.dispose();

    // Central Sculpted Frieze Medallion + Circular Classical Rosette Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 0.96, 0], [L.rMedallion, 0.012],
        [L.rMedallion * 0.96, 0.032], [L.rMedallion * 0.86, 0.038], [0, 0.038]
    ], 20);
    medGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('frieze_medallion_frame', medGeo, matBrass));
    medallion.position.set(0, bayCenterY + L.bayH * 0.22, L.wallD * 0.5 + 0.012);
    animGroup.add(medallion);
    mountSurfaceDecal('frieze_medallion_decal', medallion, decalRosetteMat, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Frieze Architrave Bands (Front & Back, strictly inside |x| <= 0.98)
    const friezeGeo = makeRoundedBox(1.96, 0.072, 0.036, 0.008, 1, smoothVal);
    const friezeF = markNamedPart(makeMesh('frieze_band_front', friezeGeo, matDark));
    friezeF.position.set(0, L.shaftTopY - 0.036, L.wallD * 0.5 + 0.010);
    const friezeB = markNamedPart(makeMesh('frieze_band_back', friezeGeo, matDark));
    friezeB.position.set(0, L.shaftTopY - 0.036, -(L.wallD * 0.5 + 0.010));
    animGroup.add(friezeF, friezeB);
    friezeGeo.dispose();

    // Tier 3: Crown Cornice & Structure-Selectable Top Trim (Dentils / Balustrade Parapet / Clean Coping)
    const corniceY = L.shaftTopY + L.corniceH * 0.5;
    const cornice = markNamedPart(makeMesh(
        'wall_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.096, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.068, 0.044, 0.006, 1, 2.6));
        for (let i = 0; i < 7; i++) {
            const dx = -0.84 + i * 0.28;
            const dF = makeMesh(`cornice_dentil_f_${i + 1}`, dentilGeo, matMarble);
            dF.position.set(dx, L.shaftTopY + 0.032, L.wallD * 0.5 + 0.050);
            const dB = makeMesh(`cornice_dentil_b_${i + 1}`, dentilGeo, matMarble);
            dB.position.set(dx, L.shaftTopY + 0.032, -(L.wallD * 0.5 + 0.050));
            animGroup.add(dF, dB);
        }
        dentilGeo.dispose();

        const capCrown = markNamedPart(makeMesh(
            'wall_crown_cap',
            makeRoundedBox(1.988, 0.036, L.wallD + 0.116, 0.008, 1, smoothVal),
            matDark
        ));
        capCrown.position.set(0, L.wallH - 0.018, 0);
        animGroup.add(capCrown);
    } else if (topTrimStyle === 'balustrade_parapet') {
        const parapetBotY = L.shaftTopY + L.corniceH;
        const railTopH = 0.076;
        const balusterH = L.parapetH - railTopH;

        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.parapetH - 0.01, L.wallD + 0.02, 0.012, 1, smoothVal));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pier = markNamedPart(makeMesh(`parapet_pier_${tag}`, pierGeo, matDark));
            pier.position.set(sgn * 0.86, parapetBotY + (L.parapetH - 0.01) * 0.5, 0);
            animGroup.add(pier);
        }
        pierGeo.dispose();

        const balGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.056, 0.04], [0.034, 0.08],
            [0.052, balusterH * 0.42], [0.028, balusterH * 0.78],
            [0.054, balusterH - 0.03], [0.054, balusterH], [0, balusterH]
        ], 12);
        for (let i = 0; i < 5; i++) {
            const bx = -0.56 + i * 0.28;
            const bal = makeMesh(`parapet_baluster_${i + 1}`, balGeo, matMarble);
            bal.position.set(bx, parapetBotY, 0);
            animGroup.add(bal);
        }
        balGeo.dispose();

        const topRail = markNamedPart(makeMesh(
            'parapet_top_rail',
            makeRoundedBox(L.wallW, railTopH, L.wallD + 0.068, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        topRail.position.set(0, L.wallH - railTopH * 0.5, 0);
        animGroup.add(topRail);

        const railInlay = makeMesh('parapet_brass_inlay', makeRoundedBox(1.984, 0.018, 0.068, 0.005, 1, 2.6), matBrass);
        railInlay.position.set(0, L.wallH + 0.002, 0);
        animGroup.add(railInlay);
    } else {
        const copingCap = markNamedPart(makeMesh(
            'wall_coping_cap',
            makeRoundedBox(1.988, 0.052, L.wallD + 0.112, 0.012, 1, smoothVal),
            matDark
        ));
        copingCap.position.set(0, L.wallH - 0.026, 0);
        animGroup.add(copingCap);

        const copingInlay = makeMesh('wall_coping_inlay', makeRoundedBox(1.980, 0.016, 0.064, 0.004, 1, 2.6), matBrass);
        copingInlay.position.set(0, L.wallH - 0.004, 0);
        animGroup.add(copingInlay);
    }

    // Optional Twin Brass Wall Sconces with Frosted Glass Globes & Localized Warm Glow
    if (hasSconces) {
        const sconceY = L.shaftBotY + L.shaftH * 0.54;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.20, 0.032, 0.010, 1, 2.6));
        const armGeo = makeRoundedBox(0.030, 0.032, 0.13, 0.006, 1, 2.5);
        const cupGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.056, 0.038], [0.050, 0.044], [0, 0.044]], 12);
        const globeGeo = new THREE.SphereGeometry(L.rGlobe, 12, 10);
        const coreGeo = new THREE.SphereGeometry(L.rGlobe * 0.48, 10, 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;
            const sz = L.wallD * 0.5 + 0.056;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matBronze));
            plate.position.set(sx, sconceY, sz);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            arm.position.set(sx, sconceY - 0.02, sz + 0.065);

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sconceY - 0.006, sz + 0.118);

            const core = makeMesh(`sconce_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(sx, sconceY + 0.066, sz + 0.118);

            const globe = markNamedPart(makeMesh(`sconce_globe_${tag}`, globeGeo, matGlass, false));
            globe.position.set(sx, sconceY + 0.068, sz + 0.118);

            animGroup.add(plate, arm, cup, core, globe);
        }
        plateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        globeGeo.dispose();
        coreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, bayCenterY - L.bayH * 0.12, L.wallD * 0.5 + 0.024], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}