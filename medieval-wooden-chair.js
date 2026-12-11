// Asset: medieval_wooden_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'medieval_wooden_chair',
    name: 'Medieval Wooden Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'tavern_furniture', 'medieval_decor'],
    sceneTags: ['chair', 'medieval', 'wooden', 'furniture', 'tavern', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'walnut_brass', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.44, max: 0.58, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Oak Armchair', values: { colorway: 'oak_iron', accentColor: '', seatWidth: 0.50, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Humble Peasant Chair', values: { colorway: 'weathered_pine', accentColor: '', seatWidth: 0.44, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Lord High-Back Armchair', values: { colorway: 'walnut_brass', accentColor: '', seatWidth: 0.58, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Hearthside Runic Chair', values: { colorway: 'oak_iron', accentColor: '#FF9E2C', seatWidth: 0.52, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Banquet Hall Side Chair', values: { colorway: 'walnut_brass', accentColor: '#C93B4B', seatWidth: 0.48, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_banquet_table', 'medieval_tavern_stool', 'medieval_wooden_bench', 'medieval_oak_cupboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'walnut_brass', 'weathered_pine'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.44, 0.58, 0.50);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cushion: '#C93B4B', glow: '#FF9E2C' },
        walnut_brass: { wood: '#70482A', darkWood: '#4A2E1A', iron: '#444B54', brass: '#DFB054', cushion: '#2F6FD6', glow: '#FFAD3B' },
        weathered_pine: { wood: '#B98E5C', darkWood: '#825F38', iron: '#4B525B', brass: '#B89A58', cushion: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const cushionHex = resolveHex(accentColor, pal.cushion);
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.48 * S;
    const seatH = 0.45 * S;
    const seatThick = 0.044 * S;
    const apronH = 0.072 * S;
    const backH = 0.54 * S;
    const cushionH = hasCushion ? 0.048 * S : 0;

    const L = strictLayout({
        S,
        seatW,
        seatD,
        seatH,
        seatThick,
        seatBottomY: seatH - seatThick,
        seatTopY: seatH + cushionH,
        apronH,
        apronY: seatH - seatThick - apronH * 0.5 + 0.008 * S,
        stretcherY: 0.14 * S,
        backH,
        topY: seatH + backH,
        legHalfX: seatW * 0.5 - 0.048 * S,
        frontLegZ: seatD * 0.5 - 0.052 * S,
        rearLegZ: -seatD * 0.5 + 0.048 * S,
        rLeg: 0.026 * S,
        rPost: 0.028 * S,
        rSpindle: 0.014 * S,
        rRivet: 0.008 * S,
        armY: seatH + 0.215 * S,
        cushionH,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', { color: cushionHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_chair_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: cushionHex, transparentBg: false
        });
    }, { size: 256, roughness: 0.52, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const cHex = rHex(applied.accentColor, p.cushion);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.darkWood);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(cHex);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(gHex);
            setDayEmissive(matByName.mat_chair_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_chair_glow, gHex, 1.45);
        }
    });

    // 1. Turned Front Legs, Continuous Rear Stile Posts, Iron Ferrules & Carved Finials
    const frontLegH = L.seatBottomY + 0.022 * S;
    const frontLegGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.86, 0],
        [L.rLeg * 0.94, 0.045 * S],
        [L.rLeg * 0.78, 0.085 * S],
        [L.rLeg * 1.16, L.stretcherY],
        [L.rLeg * 0.82, L.stretcherY + 0.055 * S],
        [L.rLeg * 1.12, L.seatBottomY - 0.095 * S],
        [L.rLeg * 1.04, frontLegH],
        [0, frontLegH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.96, 0],
        [L.rLeg * 1.04, 0.048 * S],
        [L.rLeg * 0.90, 0.054 * S],
        [0, 0.054 * S]
    ], 10);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.05, 0],
        [L.rPost * 0.78, 0.020 * S],
        [L.rPost * 1.26, 0.052 * S],
        [L.rPost * 0.92, 0.082 * S],
        [L.rPost * 0.36, 0.102 * S],
        [0, 0.112 * S]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 7, 5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legHalfX;

        const frontLeg = markNamedPart(makeMesh(`chair_leg_front_${tag}`, frontLegGeo, matWoodDark));
        frontLeg.position.set(lx, 0, L.frontLegZ);
        const frontFerrule = makeMesh(`chair_ferrule_front_${tag}`, ferruleGeo, matIron);
        frontFerrule.position.set(lx, 0, L.frontLegZ);
        animGroup.add(frontLeg, frontFerrule);

        const rearPost = markNamedPart(makeMesh(
            `chair_post_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.0, L.topY, L.rPost * 2.0, 0.008 * S, 2, L.smooth)),
            matWoodDark
        ));
        rearPost.position.set(lx, L.topY * 0.5, L.rearLegZ);
        const rearFerrule = makeMesh(`chair_ferrule_rear_${tag}`, ferruleGeo, matIron);
        rearFerrule.position.set(lx, 0, L.rearLegZ);

        const finialCollar = makeMesh(`chair_finial_collar_${tag}`, makeRoundedBox(L.rPost * 2.24, 0.018 * S, L.rPost * 2.24, 0.005 * S, 1, 2.5), matBrass);
        finialCollar.position.set(lx, L.topY + 0.002 * S, L.rearLegZ);
        const finial = markNamedPart(makeMesh(`chair_finial_${tag}`, finialGeo, matWood));
        finial.position.set(lx, L.topY + 0.006 * S, L.rearLegZ);
        animGroup.add(rearPost, rearFerrule, finialCollar, finial);

        // Rear joinery dowel pegs on -Z face for Back 3/4 authenticity
        for (const pegY of [L.apronY, L.seatH + 0.10 * S, L.topY - 0.06 * S]) {
            const peg = makeMesh(`chair_rear_dowel_${tag}_${Math.round(pegY * 100)}`, rivetGeo, matWood);
            peg.position.set(lx, pegY, L.rearLegZ - L.rPost - 0.002 * S);
            animGroup.add(peg);
        }
    }
    frontLegGeo.dispose();
    ferruleGeo.dispose();
    finialGeo.dispose();

    // 2. Structural Apron Frame & H-Stretcher Rails (Zero Orphaned Legs)
    const apronFront = markNamedPart(makeMesh('chair_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(L.legHalfX * 2.0, L.apronH, 0.032 * S, 0.007 * S, 2, L.smooth)), matWoodDark));
    apronFront.position.set(0, L.apronY, L.frontLegZ);
    const apronRear = makeMesh('chair_apron_rear', makeRoundedBox(L.legHalfX * 2.0, L.apronH, 0.032 * S, 0.007 * S, 2, L.smooth), matWoodDark);
    apronRear.position.set(0, L.apronY, L.rearLegZ);
    animGroup.add(apronFront, apronRear);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legHalfX;
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.032 * S, L.apronH, L.frontLegZ - L.rearLegZ, 0.007 * S, 2, L.smooth), matWoodDark);
        sideApron.position.set(lx, L.apronY, (L.frontLegZ + L.rearLegZ) * 0.5);
        animGroup.add(sideApron);

        makeStrutBetween(`chair_stretcher_side_${tag}`, [lx, L.stretcherY, L.rearLegZ], [lx, L.stretcherY, L.frontLegZ], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

        // Forged iron corner brackets + rivets on front corners
        const bracket = makeMesh(`chair_iron_bracket_${tag}`, makeRoundedBox(0.056 * S, 0.044 * S, 0.058 * S, 0.005 * S, 1, 2.5), matIron);
        bracket.position.set(lx, L.apronY, L.frontLegZ);
        const rivetF = makeMesh(`chair_rivet_front_${tag}`, rivetGeo, matBrass);
        rivetF.position.set(lx, L.apronY, L.frontLegZ + 0.030 * S);
        const rivetS = makeMesh(`chair_rivet_side_${tag}`, rivetGeo, matBrass);
        rivetS.position.set(lx + sgn * 0.030 * S, L.apronY, L.frontLegZ);
        animGroup.add(bracket, rivetF, rivetS);
    }

    makeStrutBetween('chair_stretcher_front', [-L.legHalfX, L.stretcherY + 0.025 * S, L.frontLegZ], [L.legHalfX, L.stretcherY + 0.025 * S, L.frontLegZ], 0.016 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    makeStrutBetween('chair_stretcher_rear', [-L.legHalfX, L.stretcherY, L.rearLegZ], [L.legHalfX, L.stretcherY, L.rearLegZ], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    makeStrutBetween('chair_stretcher_center', [-L.legHalfX, L.stretcherY, 0], [L.legHalfX, L.stretcherY, 0], 0.015 * S, matWood, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

    // 3. Multi-Plank Sculpted Oak Seat
    const plankCount = 3;
    const plankGap = 0.006 * S;
    const plankD = (L.seatD - plankGap * (plankCount - 1)) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.seatD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(
            `chair_seat_plank_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, plankD, 0.011 * S, 2, L.smooth)),
            matWood
        ));
        plank.position.set(0, L.seatH - L.seatThick * 0.5, pz);
        plank.rotation.set((rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.010);
        animGroup.add(plank);
    }

    // Iron side seat trim straps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`chair_seat_strap_${tag}`, makeRoundedBox(0.014 * S, 0.026 * S, L.seatD * 0.86, 0.004 * S, 1, 2.5), matIron);
        strap.position.set(sgn * (L.seatW * 0.5 + 0.001 * S), L.seatH - L.seatThick * 0.5, 0);
        animGroup.add(strap);
    }

    // 4. Medieval Wainscot Backrest (Crest Rail, Recessed Panel, Turned Spindles, Rear Brace & Heraldry)
    const innerSpanW = L.legHalfX * 2.0 - L.rPost * 1.4;
    const crestPts = [
        [-innerSpanW * 0.54, 0],
        [innerSpanW * 0.54, 0],
        [innerSpanW * 0.54, 0.070 * S],
        [innerSpanW * 0.30, 0.092 * S],
        [0, 0.126 * S],
        [-innerSpanW * 0.30, 0.092 * S],
        [-innerSpanW * 0.54, 0.070 * S]
    ];
    const crestRail = markNamedPart(makeMesh(
        'chair_back_crest_rail',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 })),
        matWood
    ));
    crestRail.position.set(0, L.topY - 0.115 * S, L.rearLegZ);
    animGroup.add(crestRail);

    const lowBackRailY = L.seatH + 0.095 * S;
    const lowBackRail = makeMesh('chair_back_lower_rail', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.02 * S, 0.056 * S, 0.034 * S, 0.007 * S, 2, L.smooth)), matWoodDark);
    lowBackRail.position.set(0, lowBackRailY, L.rearLegZ);
    animGroup.add(lowBackRail);

    const panelW = innerSpanW * 0.54;
    const panelH = (L.topY - 0.110 * S) - (lowBackRailY + 0.022 * S);
    const panelCenterY = (lowBackRailY + 0.022 * S) + panelH * 0.5;
    const wainscotPanel = markNamedPart(makeMesh(
        'chair_back_wainscot_panel',
        makeRecessedPanel(panelW, panelH, 0.034 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    wainscotPanel.position.set(0, panelCenterY, L.rearLegZ);
    animGroup.add(wainscotPanel);

    // Back 3/4 Detail: Rear recessed timber brace & forged iron cross-straps on -Z face
    const rearBrace = markNamedPart(makeMesh(
        'chair_back_rear_brace',
        makeRecessedPanel(panelW * 0.88, panelH * 0.82, 0.014 * S, 0.018 * S, 0.007 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearBrace.position.set(0, panelCenterY, L.rearLegZ - 0.020 * S);
    const rearIronTop = makeMesh('chair_back_rear_strap_top', makeRoundedBox(innerSpanW + 0.048 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
    rearIronTop.position.set(0, L.topY - 0.088 * S, L.rearLegZ - L.rPost - 0.001 * S);
    const rearIronBot = makeMesh('chair_back_rear_strap_bot', makeRoundedBox(innerSpanW + 0.048 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
    rearIronBot.position.set(0, lowBackRailY, L.rearLegZ - L.rPost - 0.001 * S);
    animGroup.add(rearBrace, rearIronTop, rearIronBot);

    // Flanking turned backrest spindles
    const spindleLen = panelH + 0.024 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle * 0.82, 0],
        [L.rSpindle * 1.15, spindleLen * 0.28],
        [L.rSpindle * 0.72, spindleLen * 0.50],
        [L.rSpindle * 1.15, spindleLen * 0.72],
        [L.rSpindle * 0.82, spindleLen],
        [0, spindleLen]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (panelW * 0.5 + (innerSpanW * 0.5 - panelW * 0.5) * 0.52);
        const spindle = markNamedPart(makeMesh(`chair_back_spindle_${tag}`, spindleGeo, matWoodDark));
        spindle.position.set(sx, lowBackRailY + 0.010 * S, L.rearLegZ);
        animGroup.add(spindle);
    }
    spindleGeo.dispose();

    // Heraldic Medallion Plaque + Circular Canvas Decal + Subtle Night Hearth Inlay
    const rMedallion = Math.min(panelW * 0.34, panelH * 0.28);
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [rMedallion, 0],
        [rMedallion * 0.96, 0.012 * S],
        [rMedallion * 0.84, 0.016 * S],
        [0, 0.016 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('chair_heraldic_medallion', medallionGeo, matBrass));
    mountOnBounds(medallion, wainscotPanel, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);
    medallionGeo.dispose();

    mountSurfaceDecal('chair_heraldry_decal', medallion, crestDecalMat, [rMedallion * 1.56, rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const crestGem = makeMesh('chair_crest_hearth_gem', new THREE.OctahedronGeometry(0.018 * S, 1), matGlow);
    crestGem.scale.set(1.0, 1.25, 0.55);
    crestGem.position.set(0, L.topY - 0.042 * S, L.rearLegZ + 0.020 * S);
    const crestBezel = makeMesh('chair_crest_bezel', makeRoundedBox(0.052 * S, 0.060 * S, 0.018 * S, 0.010 * S, 2, 2.4), matBrass);
    crestBezel.position.set(0, L.topY - 0.042 * S, L.rearLegZ + 0.012 * S);
    animGroup.add(crestBezel, crestGem);

    // 5. Optional Sculpted Armrests (Structure Knob 1)
    if (hasArmrests) {
        const armPostH = L.armY - L.seatH + 0.026 * S;
        const armPostGeo = makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.024 * S, armPostH * 0.30],
            [0.017 * S, armPostH * 0.58],
            [0.025 * S, armPostH * 0.82],
            [0.020 * S, armPostH],
            [0, armPostH]
        ], 10);
        const armLen = (L.frontLegZ - L.rearLegZ) + 0.055 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.legHalfX;
            const armBar = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.034 * S, armLen, 0.012 * S, 2, L.smooth)),
                matWood
            ));
            armBar.position.set(ax, L.armY, (L.frontLegZ + L.rearLegZ) * 0.5 + 0.024 * S);

            const armScroll = makeMesh(`chair_arm_scroll_${tag}`, makeRoundedBox(0.068 * S, 0.042 * S, 0.056 * S, 0.016 * S, 2, 2.2), matWoodDark);
            armScroll.position.set(ax, L.armY - 0.004 * S, L.frontLegZ + 0.036 * S);

            const armPost = markNamedPart(makeMesh(`chair_arm_support_${tag}`, armPostGeo, matWoodDark));
            armPost.position.set(ax, L.seatH - 0.018 * S, L.frontLegZ);

            const armIron = makeMesh(`chair_arm_gusset_${tag}`, makeRoundedBox(0.068 * S, 0.020 * S, 0.048 * S, 0.004 * S, 1, 2.5), matIron);
            armIron.position.set(ax, L.armY - 0.018 * S, L.rearLegZ + 0.034 * S);
            animGroup.add(armBar, armScroll, armPost, armIron);
        }
        armPostGeo.dispose();
    }

    // 6. Optional Plump Tufted Seat Cushion (Structure Knob 2)
    if (hasCushion) {
        const cW = L.seatW - (hasArmrests ? 0.115 * S : 0.055 * S);
        const cD = L.seatD - 0.075 * S;
        const cY = L.seatH + L.cushionH * 0.5 - 0.006 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cW, L.cushionH, cD, 0.022 * S, 3, 2.15),
            matCushion
        ));
        cushion.position.set(0, cY, 0.015 * S);
        animGroup.add(cushion);

        const btnGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const btn = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, btnGeo, matBrass);
                btn.scale.set(1.0, 0.45, 1.0);
                btn.position.set(sx * cW * 0.24, cY + L.cushionH * 0.46, 0.015 * S + sz * cD * 0.22);
                animGroup.add(btn);
            }
        }
        btnGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `chair_cushion_tie_${tag}`,
                [sgn * (cW * 0.44), cY, L.rearLegZ + 0.06 * S],
                [sgn * L.legHalfX, cY, L.rearLegZ],
                0.009 * S,
                matCushion,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }
    }

    rivetGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addCollider({
        name: 'col_chair_seat_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.seatW * 0.52, L.seatTopY * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup,
        center: [0, L.seatH + (L.topY - L.seatH) * 0.55, L.rearLegZ],
        halfExtents: [L.seatW * 0.52, (L.topY - L.seatH) * 0.55, 0.045 * S],
        layer: 'prop'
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