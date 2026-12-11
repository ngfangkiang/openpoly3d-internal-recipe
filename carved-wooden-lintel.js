// Asset: carved_wooden_lintel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular architectural carved wooden lintel with 3-tier relief frieze, corbels & crest options
// All presets enforce exact 2.000m width, flat x=+-1.0 mating faces, and continuous vertical AO

export const meta = {
    id: 'carved_wooden_lintel',
    name: 'Carved Wooden Lintel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'carved_architectural_header'],
    sceneTags: ['lintel', 'wood', 'carved', 'modular', 'architecture', 'beam', 'artisan', 'doorway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_walnut', 'gilded_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lintelHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.72, step: 0.04 },
        carvingDensity: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'scrolled_crest', options: ['scrolled_crest', 'stepped_dentil', 'gabled_canopy'] },
        hasCorbelBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Artisan Oak Crest Lintel',
            values: { colorway: 'warm_oak', accentColor: '', lintelHeight: 0.58, carvingDensity: 4, topTrimStyle: 'scrolled_crest', hasCorbelBrackets: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Timber Header',
            values: { colorway: 'warm_oak', accentColor: '', lintelHeight: 0.48, carvingDensity: 2, topTrimStyle: 'stepped_dentil', hasCorbelBrackets: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Canopied Cedar Lintel',
            values: { colorway: 'gilded_cedar', accentColor: '', lintelHeight: 0.72, carvingDensity: 6, topTrimStyle: 'gabled_canopy', hasCorbelBrackets: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Dusk Lintel',
            values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', lintelHeight: 0.62, carvingDensity: 4, topTrimStyle: 'scrolled_crest', hasCorbelBrackets: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Walnut Dentil Hall Lintel',
            values: { colorway: 'aged_walnut', accentColor: '#E5B454', lintelHeight: 0.64, carvingDensity: 6, topTrimStyle: 'stepped_dentil', hasCorbelBrackets: true, nightMode: false }
        }
    },
    relatedAssets: ['carved_wooden_door_frame', 'timber_corbel_pillar', 'ornate_wooden_double_door', 'half_timber_modular_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_walnut', 'gilded_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lintelHeight = clamp(options.lintelHeight, 0.48, 0.72, 0.58);
    const carvingDensity = clampInt(options.carvingDensity, 2, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['scrolled_crest', 'stepped_dentil', 'gabled_canopy'], 'scrolled_crest');
    const hasCorbelBrackets = options.hasCorbelBrackets !== undefined ? Boolean(options.hasCorbelBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, lintelHeight, carvingDensity, topTrimStyle, hasCorbelBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodDark: '#6A4424', woodCarve: '#B4804E', iron: '#383E47', brass: '#D4A24C', glow: '#FF9E2C' },
        aged_walnut: { woodMain: '#63432C', woodDark: '#3F2818', woodCarve: '#7D583B', iron: '#2E343D', brass: '#C89844', glow: '#FF9E2C' },
        gilded_cedar: { woodMain: '#A65B3A', woodDark: '#6B341E', woodCarve: '#C4774E', iron: '#353A44', brass: '#E2B452', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soffitH = 0.085;
    const corniceH = 0.095;
    const capH = 0.042;
    const coreH = lintelHeight - soffitH - corniceH - capH;

    const L = strictLayout({
        wallW: 2.0,
        totalH: lintelHeight,
        soffitH,
        coreH,
        corniceH,
        capH,
        beamD: 0.34,
        soffitD: 0.376,
        corniceD: 0.44,
        friezeW: 1.54,
        friezeH: coreH * 0.78,
        friezeCenterY: soffitH + coreH * 0.5,
        rMed: Math.min(0.092, coreH * 0.30),
        rRivet: 0.014,
        rPeg: 0.015,
        rJewel: 0.022,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.totalH + 0.16];
    const matWoodMain = makeMat('mat_lintel_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_lintel_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange, weathering: 'subtle'
    });
    const matWoodCarve = makeMat('mat_lintel_wood_carve', 'primary_surface', {
        color: pal.woodCarve, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matIron = makeMat('mat_lintel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_lintel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_lintel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matMedDecal = makeCanvasDecal('mat_lintel_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.woodDark,
            primaryColor: pal.woodCarve,
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.58, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lintel_wood_main) matByName.mat_lintel_wood_main.color.set(p.woodMain);
        if (matByName.mat_lintel_wood_dark) matByName.mat_lintel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lintel_wood_carve) matByName.mat_lintel_wood_carve.color.set(p.woodCarve);
        if (matByName.mat_lintel_iron) matByName.mat_lintel_iron.color.set(p.iron);
        if (matByName.mat_lintel_brass) matByName.mat_lintel_brass.color.set(p.brass);
        if (matByName.mat_lintel_glow) {
            matByName.mat_lintel_glow.color.set(g);
            setDayEmissive(matByName.mat_lintel_glow, g, 0.22);
            setNightEmissive(matByName.mat_lintel_glow, g, 1.50);
        }
    });

    // 1. Primary 3-Tier Structural Timber Massing (Exact 2.000m locked width, flat x=+-1.0 mating faces)
    const soffitBeam = markNamedPart(makeMesh(
        'lintel_soffit_beam',
        makeRoundedBox(L.wallW, L.soffitH, L.soffitD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    soffitBeam.position.set(0, L.soffitH * 0.5, 0);
    animGroup.add(soffitBeam);

    const coreBeam = markNamedPart(makeMesh(
        'lintel_core_beam',
        makeRoundedBox(L.wallW, L.coreH, L.beamD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matWoodMain
    ));
    coreBeam.position.set(0, L.friezeCenterY, 0);
    animGroup.add(coreBeam);

    const corniceY = L.soffitH + L.coreH + L.corniceH * 0.5;
    const corniceCap = markNamedPart(makeMesh(
        'lintel_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matWoodDark
    ));
    corniceCap.position.set(0, corniceY, 0);
    animGroup.add(corniceCap);

    const topWeatherCap = markNamedPart(makeMesh(
        'lintel_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.capH, L.corniceD - 0.028, 0.012, { segments: 2, smoothness: L.smooth, taper: 0.94 })),
        matWoodMain
    ));
    topWeatherCap.position.set(0, L.totalH - L.capH * 0.5, 0);
    animGroup.add(topWeatherCap);

    // 2. Recessed Carved Frieze Beds (Front +Z and Back -Z, proud of core beam for zero Z-fighting)
    const friezePanelD = 0.048;
    const friezePanelZ = L.beamD * 0.5 + 0.008;
    const friezeFront = markNamedPart(makeMesh(
        'frieze_recess_front',
        makeRecessedPanel(L.friezeW, L.friezeH, friezePanelD, 0.036, 0.022, 0.008, { face: '+z' }),
        matWoodDark
    ));
    friezeFront.position.set(0, L.friezeCenterY, friezePanelZ);
    animGroup.add(friezeFront);

    const friezeBack = markNamedPart(makeMesh(
        'frieze_recess_back',
        makeRecessedPanel(L.friezeW, L.friezeH, friezePanelD, 0.036, 0.022, 0.008, { face: '-z' }),
        matWoodDark
    ));
    friezeBack.position.set(0, L.friezeCenterY, -friezePanelZ);
    animGroup.add(friezeBack);

    // 3. Center Carved Hero Medallion Cartouche (Front +Z with 512px Motif Decal + Back -Z Rosette)
    const cartouchePts = [
        [-0.145, 0.085], [-0.075, 0.125], [0.075, 0.125], [0.145, 0.085],
        [0.145, -0.085], [0.075, -0.125], [-0.075, -0.125], [-0.145, -0.085]
    ];
    const cartoucheGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cartouchePts, 0.044, 0.010, { axis: 'z', cornerRadius: 0.014 }));
    const cartoucheFront = markNamedPart(makeMesh('center_medallion_frame', cartoucheGeo, matWoodCarve));
    cartoucheFront.position.set(0, L.friezeCenterY, L.beamD * 0.5 + 0.020);
    animGroup.add(cartoucheFront);

    const cartoucheBack = makeMesh('back_medallion_frame', cartoucheGeo, matWoodCarve);
    cartoucheBack.position.set(0, L.friezeCenterY, -(L.beamD * 0.5 + 0.020));
    animGroup.add(cartoucheBack);
    cartoucheGeo.dispose();

    const bossProfile = [
        [0, -0.014], [L.rMed, -0.014], [L.rMed, 0.012], [L.rMed * 0.88, 0.022], [0, 0.022]
    ];
    const bossGeo = makeLatheProfile(bossProfile, 20);
    const medBossFront = markNamedPart(makeMesh('center_medallion_boss', bossGeo, matWoodCarve));
    medBossFront.rotation.x = Math.PI * 0.5;
    medBossFront.position.set(0, L.friezeCenterY, L.beamD * 0.5 + 0.036);
    animGroup.add(medBossFront);

    const decalDiam = L.rMed * 0.88 * 2 * 0.88;
    mountSurfaceDecal('center_medallion_decal', medBossFront, matMedDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const medRingGeo = new THREE.TorusGeometry(L.rMed * 0.94, 0.010, 8, 20);
    const medRingFront = makeMesh('center_medallion_brass_ring', medRingGeo, matBrass);
    medRingFront.position.set(0, L.friezeCenterY, L.beamD * 0.5 + 0.048);
    animGroup.add(medRingFront);

    const medBossBack = makeMesh('back_medallion_boss', bossGeo, matWoodCarve);
    medBossBack.rotation.x = -Math.PI * 0.5;
    medBossBack.position.set(0, L.friezeCenterY, -(L.beamD * 0.5 + 0.036));
    animGroup.add(medBossBack);

    const medRingBack = makeMesh('back_medallion_brass_ring', medRingGeo, matBrass);
    medRingBack.position.set(0, L.friezeCenterY, -(L.beamD * 0.5 + 0.048));
    animGroup.add(medRingBack);
    bossGeo.dispose();
    medRingGeo.dispose();

    // 4. Repeating Carved Botanical Scroll Relief Panels (Front + Back, driven by carvingDensity)
    const halfCount = Math.max(1, Math.floor(carvingDensity * 0.5));
    const scrollSpanStart = 0.24;
    const scrollSpanEnd = 0.66;
    const scrollW = Math.min(0.16, (scrollSpanEnd - scrollSpanStart) / halfCount * 0.74);
    const scrollH = L.friezeH * 0.56;
    const scrollPts = [
        [-scrollW * 0.5, -scrollH * 0.42],
        [-scrollW * 0.34, -scrollH * 0.5],
        [scrollW * 0.34, -scrollH * 0.5],
        [scrollW * 0.5, -scrollH * 0.22],
        [scrollW * 0.46, scrollH * 0.42],
        [scrollW * 0.22, scrollH * 0.5],
        [-scrollW * 0.22, scrollH * 0.5],
        [-scrollW * 0.46, scrollH * 0.22]
    ];
    const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.030, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    const pinGeo = new THREE.SphereGeometry(0.013, 8, 6);
    const bedZ = L.beamD * 0.5 + 0.016;

    for (let i = 0; i < halfCount; i++) {
        const u = halfCount === 1 ? 0.5 : i / (halfCount - 1);
        const xPos = scrollSpanStart + u * (scrollSpanEnd - scrollSpanStart);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (const fz of [1, -1]) {
                const faceTag = fz > 0 ? 'f' : 'b';
                const scroll = makeMesh(`carving_scroll_${sideTag}_${faceTag}_${i + 1}`, scrollGeo, matWoodCarve);
                scroll.position.set(sgn * xPos, L.friezeCenterY, fz * bedZ);
                scroll.rotation.z = sgn * (rand() - 0.5) * 0.03;
                animGroup.add(scroll);

                const pin = makeMesh(`carving_pin_${sideTag}_${faceTag}_${i + 1}`, pinGeo, matBrass);
                pin.position.set(sgn * xPos, L.friezeCenterY, fz * (bedZ + 0.014));
                animGroup.add(pin);
            }
        }
    }
    scrollGeo.dispose();
    pinGeo.dispose();

    // 5. Under-Cornice Carved Dentil Molding Row (Front + Back, strictly inboard of x=+-0.96)
    const dentilCount = 4 + carvingDensity;
    const dentilGeo = makeRoundedBox(0.056, 0.038, 0.044, 0.007, 1, 2.5);
    const dentilY = L.soffitH + L.coreH - 0.016;
    for (let i = 0; i < dentilCount; i++) {
        const dx = -0.88 + (i / (dentilCount - 1)) * 1.76;
        for (const fz of [1, -1]) {
            const dTag = fz > 0 ? 'f' : 'b';
            const dentil = makeMesh(`lintel_dentil_${dTag}_${i + 1}`, dentilGeo, matWoodCarve);
            dentil.position.set(dx, dentilY, fz * (L.beamD * 0.5 + 0.022));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // 6. Forged Wrought-Iron Joinery Straps, Chunky Rivets & Top Timber Dowel Pegs
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.coreH + 0.024, L.beamD + 0.042, 0.010, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg * 1.08, 0.034, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.865;
        const strap = markNamedPart(makeMesh(`iron_joinery_strap_${tag}`, strapGeo, matIron));
        strap.position.set(sx, L.friezeCenterY, 0);
        animGroup.add(strap);

        for (const fz of [1, -1]) {
            const fTag = fz > 0 ? 'f' : 'b';
            for (const [ri, ryOff] of [[1, -L.coreH * 0.28], [2, L.coreH * 0.28]]) {
                const rivet = makeMesh(`iron_rivet_${tag}_${fTag}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(sx, L.friezeCenterY + ryOff, fz * (L.beamD * 0.5 + 0.022));
                animGroup.add(rivet);
            }
        }

        const topPeg = makeMesh(`timber_dowel_peg_${tag}`, pegGeo, matWoodDark);
        topPeg.position.set(sgn * 0.72, L.totalH + 0.008, 0);
        animGroup.add(topPeg);
    }
    strapGeo.dispose();
    rivetGeo.dispose();
    pegGeo.dispose();

    // 7. Localized Warm Accent Sconce Jewels (<= 10% surface area, glows in nightMode)
    const bezelGeo = new THREE.TorusGeometry(L.rJewel + 0.008, 0.008, 6, 12);
    const jewelGeo = new THREE.OctahedronGeometry(L.rJewel, 1);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jx = sgn * 0.765;
        const bezel = makeMesh(`sconce_bezel_${tag}`, bezelGeo, matBrass);
        bezel.position.set(jx, L.friezeCenterY, L.beamD * 0.5 + 0.026);
        animGroup.add(bezel);

        const jewel = markNamedPart(makeMesh(`sconce_ember_${tag}`, jewelGeo, matGlow, false));
        jewel.scale.set(1, 1, 0.6);
        jewel.position.set(jx, L.friezeCenterY, L.beamD * 0.5 + 0.032);
        animGroup.add(jewel);
    }
    bezelGeo.dispose();
    jewelGeo.dispose();

    // 8. Optional Carved S-Scroll Corbel Cheek Brackets (Structure Knob)
    if (hasCorbelBrackets) {
        const corbH = L.soffitH + L.coreH * 0.62;
        const corbPts = [
            [-0.015, 0.0], [0.095, 0.0], [0.115, corbH * 0.34],
            [0.072, corbH * 0.62], [0.125, corbH * 0.86], [0.125, corbH],
            [-0.015, corbH]
        ];
        const corbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbPts, 0.096, 0.010, { axis: 'x', cornerRadius: 0.012 }));
        const collarGeo = makeRoundedBox(0.112, 0.034, 0.116, 0.006, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * 0.865;
            const corbF = markNamedPart(makeMesh(`corbel_bracket_f_${tag}`, corbGeo, matWoodCarve));
            corbF.position.set(cx, 0.004, L.beamD * 0.5 - 0.004);
            animGroup.add(corbF);

            const corbB = makeMesh(`corbel_bracket_b_${tag}`, corbGeo, matWoodCarve);
            corbB.rotation.y = Math.PI;
            corbB.position.set(cx, 0.004, -(L.beamD * 0.5 - 0.004));
            animGroup.add(corbB);

            const collarF = makeMesh(`corbel_collar_f_${tag}`, collarGeo, matIron);
            collarF.position.set(cx, corbH * 0.48, L.beamD * 0.5 + 0.056);
            animGroup.add(collarF);
        }
        corbGeo.dispose();
        collarGeo.dispose();
    }

    // 9. Top Trim Architectural Silhouette (Structure Knob: scrolled_crest | stepped_dentil | gabled_canopy)
    let crownTopY = L.totalH;
    if (topTrimStyle === 'scrolled_crest') {
        const crestPts = [
            [-0.56, 0.0], [-0.46, 0.058], [-0.26, 0.072], [-0.14, 0.145],
            [0.0, 0.185], [0.14, 0.145], [0.26, 0.072], [0.46, 0.058], [0.56, 0.0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.11, 0.012, { axis: 'z', cornerRadius: 0.016 }));
        const crest = markNamedPart(makeMesh('lintel_scrolled_crest', crestGeo, matWoodCarve));
        crest.position.set(0, L.totalH - 0.010, 0);
        animGroup.add(crest);
        crestGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.042, 0.006], [0.026, 0.036], [0.046, 0.068], [0.024, 0.098], [0, 0.118]], 14);
        const centerFinial = markNamedPart(makeMesh('crest_center_finial', finialGeo, matBrass));
        centerFinial.position.set(0, L.totalH + 0.165, 0);
        animGroup.add(centerFinial);
        for (const sgn of [-1, 1]) {
            const sideFinial = makeMesh(`crest_side_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            sideFinial.scale.set(0.75, 0.72, 0.75);
            sideFinial.position.set(sgn * 0.44, L.totalH + 0.042, 0);
            animGroup.add(sideFinial);
        }
        finialGeo.dispose();
        crownTopY = L.totalH + 0.28;
    } else if (topTrimStyle === 'stepped_dentil') {
        const atticBase = markNamedPart(makeMesh(
            'lintel_attic_tier',
            makeRoundedBox(1.88, 0.068, L.corniceD - 0.09, 0.012, 2, L.smooth),
            matWoodDark
        ));
        atticBase.position.set(0, L.totalH + 0.024, 0);
        animGroup.add(atticBase);

        const atticRidge = markNamedPart(makeMesh(
            'lintel_attic_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.056, L.corniceD - 0.18, 0.012, 2, L.smooth)),
            matWoodCarve
        ));
        atticRidge.position.set(0, L.totalH + 0.080, 0);
        animGroup.add(atticRidge);

        const blockGeo = makeRoundedBox(0.085, 0.042, 0.085, 0.008, 1, 2.5);
        for (const bx of [-0.78, -0.38, 0.0, 0.38, 0.78]) {
            const blk = makeMesh(`attic_crown_block_${Math.round((bx + 1) * 10)}`, blockGeo, matBrass);
            blk.position.set(bx, L.totalH + 0.062, 0);
            animGroup.add(blk);
        }
        blockGeo.dispose();
        crownTopY = L.totalH + 0.11;
    } else {
        const roofGeo = makeFlaredRoof(1.96, 0.16, L.corniceD + 0.14, 0.036, 0.026, { ridgeAxis: 'x' });
        const roof = markNamedPart(makeMesh('lintel_gabled_canopy', roofGeo, matWoodDark));
        roof.position.set(0, L.totalH - 0.010, 0);
        animGroup.add(roof);
        roofGeo.dispose();

        const ridgeBeam = markNamedPart(makeMesh(
            'canopy_ridge_pole',
            bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.048, 0.068, 0.012, 2, 2.4)),
            matWoodCarve
        ));
        ridgeBeam.position.set(0, L.totalH + 0.155, 0);
        animGroup.add(ridgeBeam);

        const endCapGeo = makeRoundedBox(0.054, 0.068, 0.088, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`canopy_ridge_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
            cap.position.set(sgn * 0.94, L.totalH + 0.162, 0);
            animGroup.add(cap);
        }
        endCapGeo.dispose();
        crownTopY = L.totalH + 0.19;
    }

    // 10. Modular 2m Snap Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_lintel_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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