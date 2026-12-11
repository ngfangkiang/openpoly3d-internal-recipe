// Asset: square_display_plinth | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'square_display_plinth',
    name: 'Square Display Plinth',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['artifact_display', 'openable_service_bay', 'surface_placement'],
    sceneTags: ['plinth', 'pedestal', 'museum', 'gallery', 'vitrine', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_brass', options: ['carrara_brass', 'mahogany_gilded', 'obsidian_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.05 },
        hasVitrineHood: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Vitrine Plinth', values: { colorway: 'carrara_brass', accentColor: '', plinthHeight: 1.05, hasVitrineHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Mahogany Pedestal', values: { colorway: 'mahogany_gilded', accentColor: '', plinthHeight: 0.80, hasVitrineHood: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Showcase', values: { colorway: 'obsidian_gallery', accentColor: '', plinthHeight: 1.30, hasVitrineHood: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', plinthHeight: 1.05, hasVitrineHood: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Curator Plinth', values: { colorway: 'mahogany_gilded', accentColor: '#FFF2A6', plinthHeight: 1.15, hasVitrineHood: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_velvet_stanchion', 'gallery_wall_frame', 'museum_glass_vitrine', 'curator_info_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_brass', 'mahogany_gilded', 'obsidian_gallery'], 'carrara_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.80, 1.30, 1.05);
    const hasVitrineHood = options.hasVitrineHood !== undefined ? Boolean(options.hasVitrineHood) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasVitrineHood, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_brass: { body: '#EAE5DC', trim: '#C9C1B4', velvet: '#8C2332', brass: '#D4A24C', darkMetal: '#3A414A', glow: '#FFBE55' },
        mahogany_gilded: { body: '#6B3E26', trim: '#4E2B19', velvet: '#1F4B3E', brass: '#DFB154', darkMetal: '#2E2622', glow: '#FF9E2C' },
        obsidian_gallery: { body: '#2C313A', trim: '#1F232A', velvet: '#283E6B', brass: '#C8A355', darkMetal: '#1B1E24', glow: '#FFF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseSubH = 0.055 * S;
    const baseStepH = 0.055 * S;
    const shadowGapH = 0.022 * S;
    const baseTotalH = baseSubH + baseStepH + shadowGapH;
    const crownStepH = 0.045 * S;
    const crownCapH = 0.050 * S;
    const crownTotalH = crownStepH + crownCapH;
    const deckY = plinthHeight * S;
    const shaftH = deckY - baseTotalH - crownTotalH;
    const riserH = 0.045 * S;

    const L = strictLayout({
        S,
        baseW: 0.62 * S,
        baseSubH,
        baseStepW: 0.56 * S,
        baseStepH,
        shadowGapW: 0.48 * S,
        shadowGapH,
        baseTotalH,
        shaftW: 0.50 * S,
        shaftH,
        shaftCenterY: baseTotalH + shaftH * 0.5,
        crownStepW: 0.55 * S,
        crownStepH,
        crownCapW: 0.60 * S,
        crownCapH,
        deckY,
        riserW: 0.34 * S,
        riserH,
        riserTopY: deckY + 0.008 * S + riserH,
        vitrineW: 0.52 * S,
        vitrineH: 0.54 * S,
        panelW: 0.36 * S,
        panelH: shaftH - 0.10 * S,
        panelD: 0.032 * S,
        plaqueW: 0.24 * S,
        plaqueH: 0.11 * S,
        plaqueD: 0.016 * S,
        doorW: 0.28 * S,
        doorH: shaftH * 0.62,
        doorThick: 0.018 * S,
        bayDepth: 0.068 * S,
        maxDoorDeg: 110
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const matBody = makeMat('mat_plinth_body', 'primary_surface', {
        color: pal.body, roughness: 0.58, metalness: 0.04,
        microKind: colorway === 'mahogany_gilded' ? 'wood' : 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_plinth_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04,
        microKind: colorway === 'mahogany_gilded' ? 'wood' : 'stone'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_plinth_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_plinth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('plinth_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#201A15';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#DFB154';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = 'rgba(223,177,84,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#F3D283';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('COLLECTION NO. 04', w * 0.5, 92, w - 96);
        ctx.fillStyle = '#D9C7A7';
        ctx.font = '22px Georgia, serif';
        ctx.fillText('ROYAL GALLERY ARCHIVE', w * 0.5, 144, w - 96);
        ctx.fillStyle = '#A89474';
        ctx.font = '18px sans-serif';
        ctx.fillText('CURATORIAL SERIES  •  MUSEUM', w * 0.5, 192, w - 96);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.42, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.body);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.trim);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
        if (matByName.mat_plinth_dark_metal) matByName.mat_plinth_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_plinth_glow) {
            matByName.mat_plinth_glow.color.set(g);
            setDayEmissive(matByName.mat_plinth_glow, g, 0.20);
            setNightEmissive(matByName.mat_plinth_glow, g, 1.65);
        }
    });

    // Stepped Base & Shadow Reveal
    const baseFoot = markNamedPart(makeMesh('plinth_base_foot', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseSubH, L.baseW, 0.012 * S, 2, smooth)), matTrim));
    baseFoot.position.set(0, L.baseSubH * 0.5, 0);
    const baseStep = markNamedPart(makeMesh('plinth_base_step', bakeConvexEdgeHighlight(makeRoundedBox(L.baseStepW, L.baseStepH + 0.008 * S, L.baseStepW, 0.011 * S, 2, smooth)), matBody));
    baseStep.position.set(0, L.baseSubH + L.baseStepH * 0.5 - 0.004 * S, 0);
    const brassReveal = markNamedPart(makeMesh('plinth_base_reveal', makeRoundedBox(L.shadowGapW, L.shadowGapH + 0.012 * S, L.shadowGapW, 0.006 * S, 2, smooth), matBrass));
    brassReveal.position.set(0, L.baseSubH + L.baseStepH + L.shadowGapH * 0.5 - 0.002 * S, 0);
    animGroup.add(baseFoot, baseStep, brassReveal);

    // Main Square Column Shaft & Corner Pilasters
    const shaftCore = markNamedPart(makeMesh('plinth_shaft_core', makeRoundedBox(L.shaftW, L.shaftH + 0.018 * S, L.shaftW, 0.014 * S, 2, smooth), matBody));
    shaftCore.position.set(0, L.shaftCenterY, 0);
    animGroup.add(shaftCore);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.shaftH - 0.008 * S, 0.056 * S, 0.010 * S, 2, smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.068 * S, 0.006 * S, 2, smooth));
    const pOff = L.shaftW * 0.5 - 0.018 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pilaster = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matTrim);
            pilaster.position.set(sx * pOff, L.shaftCenterY, sz * pOff);
            const brBot = makeMesh(`plinth_corner_shoe_${tag}`, bracketGeo, matBrass);
            brBot.position.set(sx * pOff, L.baseTotalH + 0.018 * S, sz * pOff);
            const brTop = makeMesh(`plinth_corner_cap_${tag}`, bracketGeo, matBrass);
            brTop.position.set(sx * pOff, L.deckY - L.crownCapH - L.crownStepH - 0.018 * S, sz * pOff);
            animGroup.add(pilaster, brBot, brTop);
        }
    }
    pilasterGeo.dispose();
    bracketGeo.dispose();

    // Wainscoting Recessed Panels (Front +Z, Left +X, Right -X)
    const panelOutOffset = L.shaftW * 0.5 + 0.008 * S;
    const frontPanel = markNamedPart(makeMesh('plinth_panel_front', makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
    frontPanel.position.set(0, L.shaftCenterY, panelOutOffset);
    const leftPanel = makeMesh('plinth_panel_left', makeRecessedPanel(L.panelD, L.panelH, L.panelW, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
    leftPanel.position.set(panelOutOffset, L.shaftCenterY, 0);
    const rightPanel = makeMesh('plinth_panel_right', makeRecessedPanel(L.panelD, L.panelH, L.panelW, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    rightPanel.position.set(-panelOutOffset, L.shaftCenterY, 0);
    animGroup.add(frontPanel, leftPanel, rightPanel);

    // Front Brass Museum Plaque Mounted Proud of Front Panel
    const plaqueFrame = markNamedPart(makeMesh('plinth_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, L.shaftH * 0.14, 0], animGroup);
    mountSurfaceDecal('plinth_plaque_face', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rStud = 0.006 * S;
    const studGeo = makeLatheProfile([[0, 0], [rStud, 0], [rStud * 0.85, 0.005 * S], [0, 0.007 * S]], 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matDarkMetal);
            stud.position.set(sx * (L.plaqueW * 0.44), sy * (L.plaqueH * 0.39), L.plaqueD * 0.5 - 0.001 * S);
            plaqueFrame.add(stud);
        }
    }
    studGeo.dispose();

    // Rear (-Z) Recessed Curator Service Bay & Outward-Swinging Door
    const bayCenterZ = -L.shaftW * 0.5 - 0.018 * S;
    const rearBay = markNamedPart(makeMesh('plinth_rear_service_bay', makeRecessedPanel(L.doorW + 0.056 * S, L.doorH + 0.056 * S, L.bayDepth, 0.026 * S, 0.044 * S, 0.005 * S, { upAxis: '-z' }), matTrim));
    rearBay.position.set(0, L.shaftCenterY, bayCenterZ);
    const ctrlBox = makeMesh('curator_ctrl_box', makeRoundedBox(L.doorW * 0.56, L.doorH * 0.34, 0.022 * S, 0.005 * S, 2, 2.5), matDarkMetal);
    ctrlBox.position.set(0, L.shaftCenterY, bayCenterZ - 0.002 * S);
    const ctrlLed = makeMesh('curator_ctrl_led', makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    ctrlLed.position.set(L.doorW * 0.14, L.shaftCenterY + L.doorH * 0.06, bayCenterZ - 0.014 * S);
    animGroup.add(rearBay, ctrlBox, ctrlLed);

    const doorHingeZ = bayCenterZ - L.bayDepth * 0.5 - 0.003 * S;
    const openRad = openAmount * (L.maxDoorDeg * Math.PI / 180);
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.shaftCenterY, doorHingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, L.maxDoorDeg] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openRad, 0] });
    const doorLeaf = markNamedPart(makeMesh('rear_service_door', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.006 * S, 2, smooth)), matBody));
    doorLeaf.position.set(L.doorW * 0.5, 0, -L.doorThick * 0.5);
    const doorInset = makeMesh('rear_door_trim', makeRoundedBox(L.doorW - 0.045 * S, L.doorH - 0.045 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
    doorInset.position.set(L.doorW * 0.5, 0, -L.doorThick - 0.001 * S);
    const lockPlate = makeMesh('rear_door_lock_plate', makeRoundedBox(0.024 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    lockPlate.position.set(L.doorW - 0.032 * S, 0, -L.doorThick - 0.002 * S);
    const rKnob = 0.011 * S;
    const knobGeo = makeLatheProfile([[0, 0], [rKnob * 0.55, 0], [rKnob * 0.55, 0.010 * S], [rKnob, 0.016 * S], [rKnob * 0.85, 0.024 * S], [0, 0.026 * S]], 10);
    knobGeo.rotateX(-Math.PI * 0.5);
    const doorKnob = makeMesh('rear_door_knob', knobGeo, matBrass);
    doorKnob.position.set(L.doorW - 0.032 * S, 0.008 * S, -L.doorThick - 0.004 * S);
    knobGeo.dispose();
    doorOff.add(doorLeaf, doorInset, lockPlate, doorKnob);

    // Crown Molding, Velvet Display Deck, Riser & Perimeter LED Strips
    const crownStep = markNamedPart(makeMesh('plinth_crown_step', bakeConvexEdgeHighlight(makeRoundedBox(L.crownStepW, L.crownStepH + 0.008 * S, L.crownStepW, 0.011 * S, 2, smooth)), matTrim));
    crownStep.position.set(0, L.deckY - L.crownCapH - L.crownStepH * 0.5 + 0.004 * S, 0);
    const crownCap = markNamedPart(makeMesh('plinth_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.crownCapW, L.crownCapH, L.crownCapW, 0.013 * S, 2, smooth)), matBody));
    crownCap.position.set(0, L.deckY - L.crownCapH * 0.5, 0);
    const velvetDeck = markNamedPart(makeMesh('plinth_velvet_deck', makeRoundedBox(L.vitrineW - 0.032 * S, 0.016 * S, L.vitrineW - 0.032 * S, 0.006 * S, 2, 2.4), matVelvet));
    velvetDeck.position.set(0, L.deckY + 0.002 * S, 0);
    const riserCollar = makeMesh('plinth_riser_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.riserW + 0.020 * S, 0.014 * S, L.riserW + 0.020 * S, 0.004 * S, 2, 2.5)), matBrass);
    riserCollar.position.set(0, L.deckY + 0.012 * S, 0);
    const velvetRiser = markNamedPart(makeMesh('plinth_velvet_riser', makeRoundedBox(L.riserW, L.riserH, L.riserW, 0.010 * S, 2, 2.35), matVelvet));
    velvetRiser.position.set(0, L.deckY + 0.008 * S + L.riserH * 0.5, 0);
    animGroup.add(crownStep, crownCap, velvetDeck, riserCollar, velvetRiser);

    const ledSpan = L.riserW + 0.044 * S;
    const ledOff = L.riserW * 0.5 + 0.022 * S;
    const ledThick = 0.008 * S;
    const ledGeoZ = makeRoundedBox(ledSpan - 0.016 * S, ledThick, ledThick, 0.002 * S, 1, 2.5);
    const ledGeoX = makeRoundedBox(ledThick, ledThick, ledSpan - 0.034 * S, 0.002 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const stripZ = makeMesh(`plinth_led_${sgn > 0 ? 'f' : 'b'}`, ledGeoZ, matGlow, false);
        stripZ.position.set(0, L.deckY + 0.011 * S, sgn * ledOff);
        const stripX = makeMesh(`plinth_led_${sgn > 0 ? 'l' : 'r'}`, ledGeoX, matGlow, false);
        stripX.position.set(sgn * ledOff, L.deckY + 0.011 * S, 0);
        animGroup.add(stripZ, stripX);
    }
    ledGeoZ.dispose();
    ledGeoX.dispose();

    // Optional Framed Glass Vitrine Hood
    if (hasVitrineHood) {
        const frameT = 0.018 * S;
        const postOff = L.vitrineW * 0.5 - frameT * 0.5;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.vitrineH + 0.012 * S, frameT, 0.004 * S, 1, 2.5));
        const spotBodyGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.5);
        const spotLensGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const post = makeMesh(`vitrine_post_${tag}`, postGeo, matBrass);
                post.position.set(sx * postOff, L.deckY + L.vitrineH * 0.5 - 0.004 * S, sz * postOff);
                const spot = makeMesh(`vitrine_spot_${tag}`, spotBodyGeo, matDarkMetal);
                spot.position.set(sx * (postOff - 0.020 * S), L.deckY + L.vitrineH - 0.020 * S, sz * (postOff - 0.020 * S));
                const lens = makeMesh(`vitrine_spot_lens_${tag}`, spotLensGeo, matGlow, false);
                lens.position.set(sx * (postOff - 0.020 * S), L.deckY + L.vitrineH - 0.030 * S, sz * (postOff - 0.020 * S));
                animGroup.add(post, spot, lens);
            }
        }
        postGeo.dispose();
        spotBodyGeo.dispose();
        spotLensGeo.dispose();

        const innerSpan = L.vitrineW - frameT * 2.0;
        const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, frameT, frameT, 0.004 * S, 1, 2.5));
        const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(frameT, frameT, innerSpan, 0.004 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const topZ = makeMesh(`vitrine_top_${sgn > 0 ? 'f' : 'b'}`, railGeoZ, matBrass);
            topZ.position.set(0, L.deckY + L.vitrineH - frameT * 0.5, sgn * postOff);
            const topX = makeMesh(`vitrine_top_${sgn > 0 ? 'l' : 'r'}`, railGeoX, matBrass);
            topX.position.set(sgn * postOff, L.deckY + L.vitrineH - frameT * 0.5, 0);
            const botZ = makeMesh(`vitrine_bot_${sgn > 0 ? 'f' : 'b'}`, railGeoZ, matBrass);
            botZ.position.set(0, L.deckY + frameT * 0.4, sgn * postOff);
            const botX = makeMesh(`vitrine_bot_${sgn > 0 ? 'l' : 'r'}`, railGeoX, matBrass);
            botX.position.set(sgn * postOff, L.deckY + frameT * 0.4, 0);
            animGroup.add(topZ, topX, botZ, botX);
        }
        railGeoZ.dispose();
        railGeoX.dispose();

        const glassInnerW = L.vitrineW - frameT * 1.4;
        const glassInnerH = L.vitrineH - frameT * 1.4;
        const vitrineGlass = markNamedPart(makeMesh('vitrine_glass_hood', makeRoundedBox(glassInnerW, glassInnerH, glassInnerW, 0.006 * S, 2, 2.6), matGlass, false));
        vitrineGlass.position.set(0, L.deckY + L.vitrineH * 0.5, 0);
        animGroup.add(vitrineGlass);
    }

    // Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, hasVitrineHood ? L.deckY + L.vitrineH : L.riserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shaftCenterY - L.doorH * 0.18, bayCenterZ - 0.008 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_plinth_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}