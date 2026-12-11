// Asset: museum_display_plinth | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Role: Royal Curator Gilded museum pedestal with hinged glass vitrine, velvet riser & archive drawer.
// Rig: hinge_mechanism (lid_pivot -X vitrine hood + drawer_archive_pivot +Z prismatic slide).

export const meta = {
    id: 'museum_display_plinth',
    name: 'Museum Display Plinth',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_vitrine', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'plinth', 'pedestal', 'display', 'vitrine', 'gallery', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_gold', options: ['mahogany_gold', 'carrara_marble', 'obsidian_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        hasGlassVitrine: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Vitrine', values: { colorway: 'mahogany_gold', accentColor: '', plinthHeight: 1.05, hasGlassVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Marble Pedestal', values: { colorway: 'carrara_marble', accentColor: '', plinthHeight: 0.85, hasGlassVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Showcase', values: { colorway: 'obsidian_gallery', accentColor: '', plinthHeight: 1.25, hasGlassVitrine: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Spotlight', values: { colorway: 'mahogany_gold', accentColor: '#FF9E2C', plinthHeight: 1.15, hasGlassVitrine: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sculpture Plinth', values: { colorway: 'carrara_marble', accentColor: '#00E5FF', plinthHeight: 1.05, hasGlassVitrine: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_stanchion_rope', 'museum_gallery_bench', 'museum_info_kiosk', 'museum_artifact_bust'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_gold', 'carrara_marble', 'obsidian_gallery'], 'mahogany_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.85, 1.25, 1.05);
    const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasGlassVitrine, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_gold: { body: '#6B3A26', trim: '#462316', brass: '#D4A24C', darkMetal: '#322B28', velvet: '#8E2434', plaqueBg: '#241712', glow: '#FF9E2C' },
        carrara_marble: { body: '#E5E0D6', trim: '#C3BDB2', brass: '#C9A45C', darkMetal: '#484E58', velvet: '#2A4A6B', plaqueBg: '#1F2630', glow: '#FFF1C1' },
        obsidian_gallery: { body: '#353B45', trim: '#22262E', brass: '#B8C4D0', darkMetal: '#1B1F26', velvet: '#2E6F5E', plaqueBg: '#161A20', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.08 * S;
    const stepH = 0.055 * S;
    const crownH = 0.065 * S;
    const rimH = 0.018 * S;
    const deckH = 0.024 * S;
    const riserH = 0.040 * S;
    const deckY = plinthHeight * S;
    const colBottomY = baseH + stepH;
    const colTopY = deckY - crownH;
    const colH = Math.max(0.42 * S, colTopY - colBottomY);
    const vitrineBaseY = deckY + rimH;
    const riserTopY = vitrineBaseY + deckH + riserH;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        baseW: 0.76 * S, baseD: 0.76 * S, baseH,
        stepW: 0.68 * S, stepD: 0.68 * S, stepH,
        colW: 0.60 * S, colD: 0.60 * S, colH, colBottomY, colTopY,
        crownW: 0.70 * S, crownD: 0.70 * S, crownH,
        rimW: 0.66 * S, rimD: 0.66 * S, rimH,
        deckW: 0.60 * S, deckD: 0.60 * S, deckH,
        riserW: 0.36 * S, riserD: 0.36 * S, riserH,
        deckY, vitrineBaseY, riserTopY,
        vitrineW: 0.62 * S, vitrineD: 0.62 * S, vitrineH: 0.58 * S,
        mullionThick: 0.024 * S, glassThick: 0.008 * S,
        drawerW: 0.42 * S, drawerH: 0.145 * S, drawerD: 0.44 * S, drawerStroke: 0.26 * S,
        plaqueW: 0.28 * S, plaqueH: 0.13 * S, plaqueD: 0.016 * S,
        hasGlassVitrine
    });

    const matPlinth = makeMat('mat_plinth_body', 'wood_natural', {
        color: pal.body, roughness: 0.72, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_plinth_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.02
    });
    const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_plinth_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matFolio = makeMat('mat_plinth_folio', 'secondary_trim', {
        color: '#EDE3CE', roughness: 0.82, metalness: 0.01, microKind: 'leather'
    });
    const matGlass = makeMat('mat_plinth_glass', 'glass_clear', {
        color: '#B8E4F8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_plinth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 32px Georgia, serif';
        ctx.fillText('ROYAL GALLERY IV', w * 0.5, h * 0.34, w - 96);
        ctx.fillStyle = '#F2E7CF';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('ARTIFACT NO. 042 · ARCHIVE', w * 0.5, h * 0.64, w - 96);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.45, transparent: false });

    const matRearTagDecal = makeCanvasDecal('mat_plinth_rear_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E6EDF5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 26px monospace';
        ctx.fillText('CLIMATE BAY', w * 0.5, h * 0.34, w - 56);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = '600 20px monospace';
        ctx.fillText('RH 48% · 20C', w * 0.5, h * 0.66, w - 56);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.40, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.body);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.trim);
        if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
        if (matByName.mat_plinth_dark_metal) matByName.mat_plinth_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_glow) {
            matByName.mat_plinth_glow.color.set(g);
            setDayEmissive(matByName.mat_plinth_glow, g, 0.22);
            setNightEmissive(matByName.mat_plinth_glow, g, 1.65);
        }
    });

    const pedestalGroup = makeGroup('plinth_pedestal_group');
    animGroup.add(pedestalGroup);

    // 1. Stepped Base & Corner Shoes
    const footBase = markNamedPart(makeMesh('plinth_foot_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, L.smooth), matTrim));
    footBase.position.set(0, L.baseH * 0.5, 0);
    const stepTier = markNamedPart(makeMesh('plinth_step_tier', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.014 * S, 2, L.smooth), matPlinth));
    stepTier.position.set(0, L.baseH + L.stepH * 0.5, 0);
    pedestalGroup.add(footBase, stepTier);

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.064 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const shoe = makeMesh(`plinth_corner_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matBrass);
            shoe.position.set(sx * (L.baseW * 0.5 - 0.022 * S), 0.020 * S, sz * (L.baseD * 0.5 - 0.022 * S));
            pedestalGroup.add(shoe);
        }
    }
    shoeGeo.dispose();

    // 2. Main Pedestal Column & Corner Pilasters
    const colMidY = L.colBottomY + L.colH * 0.5;
    const colCore = markNamedPart(makeMesh('plinth_column_core', makeRoundedBox(L.colW, L.colH, L.colD, 0.014 * S, 2, L.smooth), matPlinth));
    colCore.position.set(0, colMidY, 0);
    pedestalGroup.add(colCore);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.colH - 0.02 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pilaster = makeMesh(`plinth_corner_strip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
            pilaster.position.set(sx * (L.colW * 0.5 - 0.004 * S), colMidY, sz * (L.colD * 0.5 - 0.004 * S));
            pedestalGroup.add(pilaster);
        }
    }
    pilasterGeo.dispose();

    // 3. Left & Right Recessed Wainscoting Panels
    const sidePanelH = L.colH * 0.80;
    const sidePanelD = L.colD * 0.74;
    const sidePanelThick = 0.028 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWainscot = markNamedPart(makeMesh(
            `plinth_wainscot_side_${tag}`,
            makeRecessedPanel(sidePanelThick, sidePanelH, sidePanelD, 0.042 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        ));
        sideWainscot.position.set(sgn * (L.colW * 0.5 + sidePanelThick * 0.5 - 0.006 * S), colMidY, 0);
        pedestalGroup.add(sideWainscot);
    }

    // 4. Front Upper Wainscot + Brass Plaque (strictly proud via mountOnBounds + mountSurfaceDecal)
    const frontUpperH = L.colH * 0.44;
    const frontUpperY = L.colTopY - frontUpperH * 0.5 - 0.04 * S;
    const frontWainscot = markNamedPart(makeMesh(
        'plinth_front_wainscot',
        makeRecessedPanel(L.colW * 0.78, frontUpperH, 0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    frontWainscot.position.set(0, frontUpperY, L.colD * 0.5 + 0.008 * S);
    pedestalGroup.add(frontWainscot);

    const plaqueFrame = markNamedPart(makeMesh(
        'plinth_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.005 * S, 1, 2.6)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0, 0], pedestalGroup);
    mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Front Lower Archive Drawer Alcove + Prismatic Slide Drawer
    const drawerCenterY = L.colBottomY + L.drawerH * 0.5 + 0.075 * S;
    const drawerAlcove = markNamedPart(makeMesh(
        'plinth_drawer_alcove',
        makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.05 * S, 0.036 * S, 0.028 * S, 0.024 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    drawerAlcove.position.set(0, drawerCenterY, L.colD * 0.5 + 0.006 * S);
    pedestalGroup.add(drawerAlcove);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, drawerCenterY, L.colD * 0.5 + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'plinth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matPlinth
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'plinth_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matPlinth
    ));
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh('plinth_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0.012 * S, 0.024 * S);

    const keyhole = makeMesh('plinth_drawer_keyhole', makeRoundedBox(0.022 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6), matDarkMetal);
    keyhole.position.set(0, -0.028 * S, 0.018 * S);

    const folio = makeMesh('plinth_drawer_folio', makeRoundedBox(L.drawerW * 0.68, 0.024 * S, L.drawerD * 0.58, 0.004 * S, 1, 2.5), matFolio);
    folio.position.set(-0.02 * S, -L.drawerH * 0.34 + 0.014 * S, -L.drawerD * 0.48);
    folio.rotation.y = 0.06;

    drawerOff.add(drawerBox, drawerFront, drawerPull, keyhole, folio);

    // 6. Rear (-Z) Climate-Control Service Bay, Louvers, Asset Plate & Status LED
    const rearBayH = L.colH * 0.80;
    const rearBayW = L.colW * 0.76;
    const rearBay = markNamedPart(makeMesh(
        'plinth_rear_service_bay',
        makeRecessedPanel(rearBayW, rearBayH, 0.028 * S, 0.038 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, colMidY, -L.colD * 0.5 - 0.008 * S);
    pedestalGroup.add(rearBay);

    const louverGeo = makeRoundedBox(rearBayW * 0.72, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`plinth_rear_louver_${i}`, louverGeo, matDarkMetal);
        louver.position.set(0, L.colBottomY + 0.14 * S + i * 0.044 * S, -L.colD * 0.5 - 0.016 * S);
        louver.rotation.x = 0.28;
        pedestalGroup.add(louver);
    }
    louverGeo.dispose();

    const rearTag = makeMesh('plinth_rear_tag', makeRoundedBox(0.18 * S, 0.09 * S, 0.012 * S, 0.003 * S, 1, 2.6), matDarkMetal);
    mountOnBounds(rearTag, rearBay, '-z', 0.002 * S, [0, rearBayH * 0.22, 0], pedestalGroup);
    mountSurfaceDecal('plinth_rear_tag_decal', rearTag, matRearTagDecal, [0.16 * S, 0.076 * S], { face: '-z', surfaceOffset: 0.0045 });

    const conduit = makeMesh('plinth_rear_conduit', makeRoundedBox(0.055 * S, 0.055 * S, 0.026 * S, 0.006 * S, 1, 2.5), matDarkMetal);
    conduit.position.set(-rearBayW * 0.24, L.colBottomY + 0.05 * S, -L.colD * 0.5 - 0.018 * S);
    const rearLed = makeMesh('plinth_rear_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    rearLed.position.set(rearBayW * 0.26, colMidY + rearBayH * 0.30, -L.colD * 0.5 - 0.020 * S);
    pedestalGroup.add(conduit, rearLed);

    // 7. Flared Crown Cornice, Brass Rim, Velvet Deck & Artifact Riser
    const crown = markNamedPart(makeMesh('plinth_crown_molding', makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.016 * S, 2, L.smooth, 1.06), matPlinth));
    crown.position.set(0, L.deckY - L.crownH * 0.5, 0);

    const brassRim = markNamedPart(makeMesh('plinth_brass_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.rimD, 0.006 * S, 1, 2.5)), matBrass));
    brassRim.position.set(0, L.deckY + L.rimH * 0.5, 0);

    const velvetDeck = markNamedPart(makeMesh('plinth_velvet_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.008 * S, 2, 2.3), matVelvet));
    velvetDeck.position.set(0, L.vitrineBaseY + L.deckH * 0.5, 0);

    const velvetRiser = markNamedPart(makeMesh('plinth_velvet_riser', makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.012 * S, 2, 2.25), matVelvet));
    velvetRiser.position.set(0, L.vitrineBaseY + L.deckH + L.riserH * 0.5, 0);

    const ringGeo = makeLatheProfile([[0.095 * S, 0], [0.115 * S, 0], [0.115 * S, 0.007 * S], [0.095 * S, 0.007 * S], [0.095 * S, 0]], 16);
    const centerRing = makeMesh('plinth_center_ring', ringGeo, matBrass);
    centerRing.position.set(0, L.riserTopY - 0.002 * S, 0);
    ringGeo.dispose();

    const pinGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`plinth_riser_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
            pin.position.set(sx * (L.riserW * 0.5 - 0.028 * S), L.riserTopY - 0.004 * S, sz * (L.riserD * 0.5 - 0.028 * S));
            pedestalGroup.add(pin);
        }
    }
    pinGeo.dispose();
    pedestalGroup.add(crown, brassRim, velvetDeck, velvetRiser, centerRing);

    // 8. Hinged Glass Vitrine Hood (lid_pivot at rear rim, opens -X)
    let lidOff = null;
    if (L.hasGlassVitrine) {
        const rHinge = 0.012 * S;
        const hingeGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.07 * S], [0, 0.07 * S]], 10);
        for (const sgn of [-1, 1]) {
            const hinge = makeMesh(`plinth_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
            hinge.rotation.z = Math.PI * 0.5;
            hinge.position.set(sgn * 0.17 * S + 0.035 * S, L.vitrineBaseY + 0.006 * S, -L.vitrineD * 0.5 - 0.006 * S);
            pedestalGroup.add(hinge);
        }
        hingeGeo.dispose();

        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vitrineBaseY, -L.vitrineD * 0.5], {
            role: 'vitrine_lid', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
        }));
        lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (72 * Math.PI / 180), 0, 0] });

        const mT = L.mullionThick;
        const vW = L.vitrineW;
        const vD = L.vitrineD;
        const vH = L.vitrineH;
        const midZ = vD * 0.5;

        // Bottom & Top Perimeter Brass Frames
        const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(vW, mT, mT, 0.004 * S, 1, 2.5));
        const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(mT, mT, vD - mT * 2 + 0.008 * S, 0.004 * S, 1, 2.5));
        for (const [yTag, yPos] of [['bot', mT * 0.5], ['top', vH - mT * 0.5]]) {
            const rBack = makeMesh(`vitrine_rail_${yTag}_back`, railXGeo, matBrass);
            rBack.position.set(0, yPos, mT * 0.5);
            const rFront = makeMesh(`vitrine_rail_${yTag}_front`, railXGeo, matBrass);
            rFront.position.set(0, yPos, vD - mT * 0.5);
            const rLeft = makeMesh(`vitrine_rail_${yTag}_l`, railZGeo, matBrass);
            rLeft.position.set(vW * 0.5 - mT * 0.5, yPos, midZ);
            const rRight = makeMesh(`vitrine_rail_${yTag}_r`, railZGeo, matBrass);
            rRight.position.set(-vW * 0.5 + mT * 0.5, yPos, midZ);
            lidOff.add(rBack, rFront, rLeft, rRight);
        }
        railXGeo.dispose();
        railZGeo.dispose();

        // 4 Corner Vertical Mullions & Top Finial Studs
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(mT * 0.92, vH - mT * 2 + 0.012 * S, mT * 0.92, 0.004 * S, 1, 2.5));
        const finialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0.005 * S, 0.022 * S], [0, 0.024 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const [zTag, zPos] of [['b', mT * 0.5], ['f', vD - mT * 0.5]]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${zTag}`;
                const post = makeMesh(`vitrine_post_${tag}`, postGeo, matBrass);
                post.position.set(sx * (vW * 0.5 - mT * 0.5), vH * 0.5, zPos);
                const finial = makeMesh(`vitrine_finial_${tag}`, finialGeo, matBrass);
                finial.position.set(sx * (vW * 0.5 - mT * 0.5), vH - 0.002 * S, zPos);
                lidOff.add(post, finial);
            }
        }
        postGeo.dispose();
        finialGeo.dispose();

        // 5 FrontSide Clear Glass Panes (inset inside mullions to avoid Z-fighting)
        const paneW = vW - mT * 2 - 0.004 * S;
        const paneD = vD - mT * 2 - 0.004 * S;
        const paneH = vH - mT * 2 - 0.004 * S;
        const glassFront = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(paneW, paneH, L.glassThick, 0.002 * S, 1, 2.6), matGlass, false));
        glassFront.position.set(0, vH * 0.5, vD - mT * 0.5);
        const glassBack = makeMesh('vitrine_glass_back', makeRoundedBox(paneW, paneH, L.glassThick, 0.002 * S, 1, 2.6), matGlass, false);
        glassBack.position.set(0, vH * 0.5, mT * 0.5);
        const glassL = makeMesh('vitrine_glass_l', makeRoundedBox(L.glassThick, paneH, paneD, 0.002 * S, 1, 2.6), matGlass, false);
        glassL.position.set(vW * 0.5 - mT * 0.5, vH * 0.5, midZ);
        const glassR = makeMesh('vitrine_glass_r', makeRoundedBox(L.glassThick, paneH, paneD, 0.002 * S, 1, 2.6), matGlass, false);
        glassR.position.set(-vW * 0.5 + mT * 0.5, vH * 0.5, midZ);
        const glassTop = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(paneW, L.glassThick, paneD, 0.002 * S, 1, 2.6), matGlass, false));
        glassTop.position.set(0, vH - mT * 0.5, midZ);
        lidOff.add(glassFront, glassBack, glassL, glassR, glassTop);

        // Front Security Clasp
        const clasp = markNamedPart(makeMesh('vitrine_front_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass));
        clasp.position.set(0, mT * 0.55, vD + 0.006 * S);
        lidOff.add(clasp);

        // Twin Interior Gallery Corner Spotlights
        const spotCowlGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 10);
        const spotLensGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const spotGroup = makeGroup(`vitrine_spot_${sgn > 0 ? 'l' : 'r'}`);
            spotGroup.position.set(sgn * (vW * 0.5 - mT * 1.45), vH - mT * 1.25, vD - mT * 1.45);
            spotGroup.rotation.set(0.62, 0, sgn * 0.55);
            const cowl = makeMesh(`vitrine_spot_cowl_${sgn > 0 ? 'l' : 'r'}`, spotCowlGeo, matDarkMetal);
            cowl.position.set(0, -0.022 * S, 0);
            const lens = makeMesh(`vitrine_spot_lens_${sgn > 0 ? 'l' : 'r'}`, spotLensGeo, matGlow, false);
            lens.position.set(0, -0.040 * S, 0);
            spotGroup.add(cowl, lens);
            lidOff.add(spotGroup);
        }
        spotCowlGeo.dispose();
        spotLensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (L.hasGlassVitrine && lidOff) {
        addSocket('top_stack', lidOff, [0, L.vitrineH, L.vitrineD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        addSocket('top_stack', animGroup, [0, L.riserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(pedestalGroup, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasGlassVitrine && lidOff) {
        addAutoCollider(lidOff, { name: 'col_vitrine_hood', type: 'box', parentNode: lidOff, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}