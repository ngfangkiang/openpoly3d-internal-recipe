// Asset: modular_egyptian_sandstone_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked Egyptian sandstone temple wall with 3-tier dado-pilaster-cornice massing, recessed hieroglyphic stele & twin lotus braziers.

export const meta = {
    id: 'modular_egyptian_sandstone_wall',
    name: 'Modular Egyptian Sandstone Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'architectural_facade'],
    sceneTags: ['egyptian', 'sandstone', 'temple', 'wall', 'modular', 'ancient', 'hieroglyph', 'gilded'],
    region: ['egypt', 'mena'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_sandstone', options: ['gilded_sandstone', 'sunset_ochre', 'limestone_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cavetto_cornice', options: ['cavetto_cornice', 'stepped_battlement', 'flat_cap'] },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Gilded Temple Wall', values: { colorway: 'gilded_sandstone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cavetto_cornice', hasBrazierSconces: true, nightMode: false } },
        compact_min: { label: 'Low Limestone Wall', values: { colorway: 'limestone_temple', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cap', hasBrazierSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Sanctuary Wall', values: { colorway: 'gilded_sandstone', accentColor: '#2EC4B6', wallHeight: 3.4, topTrimStyle: 'cavetto_cornice', hasBrazierSconces: true, nightMode: false } },
        night_or_state: { label: 'Lit Torch Parapet', values: { colorway: 'sunset_ochre', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'stepped_battlement', hasBrazierSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Ochre Fortified Wall', values: { colorway: 'sunset_ochre', accentColor: '#D4A24C', wallHeight: 3.2, topTrimStyle: 'stepped_battlement', hasBrazierSconces: false, nightMode: false } }
    },
    relatedAssets: ['modular_egyptian_temple_arch', 'modular_egyptian_corner_pillar', 'modular_egyptian_sandstone_floor', 'egyptian_lotus_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_sandstone', 'sunset_ochre', 'limestone_temple'], 'gilded_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cavetto_cornice', 'stepped_battlement', 'flat_cap'], 'cavetto_cornice');
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gilded_sandstone: { stone: '#D7B57E', trim: '#B98E54', dark: '#8A673B', gold: '#D8A642', bronze: '#5A422B', faience: '#2A9D8F', flame: '#FF9E2C' },
        sunset_ochre: { stone: '#C98A55', trim: '#9F6237', dark: '#734424', gold: '#DFAA46', bronze: '#4C3625', faience: '#287D9C', flame: '#FF8A2B' },
        limestone_temple: { stone: '#DFD2B8', trim: '#B8A88A', dark: '#887B65', gold: '#CCA047', bronze: '#574A3A', faience: '#3A86A8', flame: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_sandstone;
    const accentHex = resolveHex(accentColor, pal.faience);
    const flameHex = resolveHex(accentColor, pal.flame);

    const corniceH = topTrimStyle === 'flat_cap' ? 0.18 : (topTrimStyle === 'stepped_battlement' ? 0.34 : 0.28);
    const dadoH = 0.56;
    const shaftTopY = wallHeight - corniceH;
    const shaftH = shaftTopY - dadoH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        shaftTopY,
        shaftH,
        pilasterX: 0.76,
        pilasterW: 0.21,
        alcoveW: 1.04,
        alcoveH: Math.min(1.56, shaftH * 0.68),
        alcoveCenterY: dadoH + shaftH * 0.48,
        sconceY: dadoH + shaftH * 0.56
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_egypt_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_egypt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matDark = makeMat('mat_egypt_recess', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matGold = makeMat('mat_egypt_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_egypt_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFaience = makeMat('mat_egypt_faience', 'cloth_accent', {
        color: accentHex, roughness: 0.18, metalness: 0.12
    });
    const matFlame = makeMat('mat_egypt_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalSteleFront = makeCanvasDecal('decal_egypt_stele_front', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.stone, primaryColor: pal.dark, accentColor: pal.gold, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = pal.faience;
        ctx.lineWidth = 5;
        ctx.strokeRect(42, 42, w - 84, h - 84);
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.22, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.dark;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(w * 0.32, h * 0.36, w * 0.36, h * 0.46, w * 0.16);
        ctx.stroke();
        ctx.fillStyle = pal.dark;
        for (let r = 0; r < 3; r++) {
            const ry = h * (0.46 + r * 0.12);
            ctx.fillRect(w * 0.41, ry, w * 0.18, 8);
            ctx.beginPath();
            ctx.arc(w * 0.5, ry - 12, 10, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.08, transparent: false });

    const decalSteleBack = makeCanvasDecal('decal_egypt_stele_back', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.trim, primaryColor: pal.dark, accentColor: pal.gold, transparentBg: false
        });
        ctx.strokeStyle = pal.dark;
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 28, w - 56, h - 56);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_sandstone;
        const aHex = rHex(applied.accentColor, p.faience);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_egypt_sandstone) matByName.mat_egypt_sandstone.color.set(p.stone);
        if (matByName.mat_egypt_trim) matByName.mat_egypt_trim.color.set(p.trim);
        if (matByName.mat_egypt_recess) matByName.mat_egypt_recess.color.set(p.dark);
        if (matByName.mat_egypt_gold) matByName.mat_egypt_gold.color.set(p.gold);
        if (matByName.mat_egypt_bronze) matByName.mat_egypt_bronze.color.set(p.bronze);
        if (matByName.mat_egypt_faience) matByName.mat_egypt_faience.color.set(aHex);
        if (matByName.mat_egypt_flame) {
            matByName.mat_egypt_flame.color.set(fHex);
            setDayEmissive(matByName.mat_egypt_flame, fHex, 0.32);
            setNightEmissive(matByName.mat_egypt_flame, fHex, 1.65);
        }
    });

    // Primary 3-tier 2.000m grid-locked masonry (flat X mating faces at x = ±1.000m)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.062, L.wallD + 0.084, 0.012, 1, smoothVal)),
        matTrim
    ));
    dadoLedge.position.set(0, L.dadoH + 0.031, 0);
    animGroup.add(dadoLedge);

    const dadoInlayGeo = makeRoundedBox(L.wallW - 0.04, 0.032, 0.016, 0.005, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const inlay = makeMesh(`wall_dado_inlay_${sgn > 0 ? 'front' : 'back'}`, dadoInlayGeo, matFaience);
        inlay.position.set(0, L.dadoH * 0.52, sgn * (L.wallD * 0.5 + 0.025 + 0.004));
        animGroup.add(inlay);
    }
    dadoInlayGeo.dispose();

    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const torusRoll = markNamedPart(makeMesh(
        'wall_torus_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.072, L.wallD + 0.068, 0.024, 2, 2.2)),
        matGold
    ));
    torusRoll.position.set(0, L.shaftTopY - 0.036, 0);
    animGroup.add(torusRoll);

    // Top trim structure knob (cavetto_cornice | stepped_battlement | flat_cap)
    if (topTrimStyle === 'cavetto_cornice') {
        const lowerH = L.corniceH * 0.44;
        const upperH = L.corniceH - lowerH;
        const corniceLower = markNamedPart(makeMesh(
            'wall_cavetto_lower',
            makeRoundedBox(L.wallW, lowerH, L.wallD + 0.09, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        corniceLower.position.set(0, L.shaftTopY + lowerH * 0.5, 0);
        animGroup.add(corniceLower);

        const corniceUpper = markNamedPart(makeMesh(
            'wall_cavetto_upper',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, upperH, L.wallD + 0.16, 0.016, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] })),
            matStone
        ));
        corniceUpper.position.set(0, L.shaftTopY + lowerH + upperH * 0.5, 0);
        animGroup.add(corniceUpper);

        const reedGeo = makeRoundedBox(0.065, upperH * 0.72, 0.022, 0.008, 1, 2.4);
        for (let i = 0; i < 7; i++) {
            const rx = -0.84 + i * 0.28;
            const reedMat = i % 2 === 0 ? matGold : matFaience;
            const reedF = makeMesh(`cornice_reed_front_${i + 1}`, reedGeo, reedMat);
            reedF.position.set(rx, L.shaftTopY + lowerH + upperH * 0.5, (L.wallD + 0.16) * 0.5 + 0.006);
            const reedB = makeMesh(`cornice_reed_back_${i + 1}`, reedGeo, matTrim);
            reedB.position.set(rx, L.shaftTopY + lowerH + upperH * 0.5, -((L.wallD + 0.16) * 0.5 + 0.006));
            animGroup.add(reedF, reedB);
        }
        reedGeo.dispose();
    } else if (topTrimStyle === 'stepped_battlement') {
        const baseH = L.corniceH * 0.42;
        const merlonH = L.corniceH - baseH;
        const parapetBase = markNamedPart(makeMesh(
            'wall_parapet_base',
            makeRoundedBox(L.wallW, baseH, L.wallD + 0.09, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        parapetBase.position.set(0, L.shaftTopY + baseH * 0.5, 0);
        animGroup.add(parapetBase);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, merlonH * 0.65, L.wallD + 0.05, 0.012, 1, smoothVal));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, merlonH * 0.35, L.wallD + 0.01, 0.010, 1, smoothVal));
        for (const [idx, mx] of [-0.64, 0.0, 0.64].entries()) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${idx + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.shaftTopY + baseH + merlonH * 0.325, 0);
            const cap = makeMesh(`wall_merlon_cap_${idx + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.shaftTopY + baseH + merlonH * 0.825, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const flatCap = markNamedPart(makeMesh(
            'wall_flat_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
            matTrim
        ));
        flatCap.position.set(0, L.shaftTopY + L.corniceH * 0.5, 0);
        animGroup.add(flatCap);

        const capBandGeo = makeRoundedBox(L.wallW - 0.04, 0.036, 0.016, 0.005, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const band = makeMesh(`wall_cap_band_${sgn > 0 ? 'front' : 'back'}`, capBandGeo, matGold);
            band.position.set(0, L.shaftTopY + L.corniceH * 0.5, sgn * ((L.wallD + 0.07) * 0.5 + 0.004));
            animGroup.add(band);
        }
        capBandGeo.dispose();
    }

    // Top-down architectural capstone ribs (strictly inset within x in [-0.96, +0.96])
    const topRibGeo = makeRoundedBox(0.08, 0.018, L.wallD + 0.02, 0.006, 1, 2.4);
    for (const [ti, tx] of [-0.52, 0.52].entries()) {
        const rib = makeMesh(`wall_top_joint_${ti + 1}`, topRibGeo, matGold);
        rib.position.set(tx, L.wallH - 0.004, 0);
        animGroup.add(rib);
    }
    topRibGeo.dispose();

    // Engaged twin lotus pilasters (strictly inboard of x = ±1.000m)
    const pilasterH = L.shaftH - 0.34;
    const plinthGeo = makeRoundedBox(L.pilasterW + 0.04, 0.14, L.wallD + 0.11, 0.012, 1, smoothVal);
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.08, 0.016, 2, 2.4));
    const collarGeo = makeRoundedBox(L.pilasterW + 0.03, 0.075, L.wallD + 0.105, 0.012, 1, 2.4);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, 0.18, L.wallD + 0.10, 0.016, { segments: 2, smoothness: 2.3, taper: 1.22, taperAnchor: 'bottom' }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const plinth = makeMesh(`pilaster_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(px, L.dadoH + 0.062 + 0.065, 0);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`pilaster_shaft_${tag}`, shaftGeo, matStone));
        shaft.position.set(px, L.dadoH + 0.18 + pilasterH * 0.5, 0);
        animGroup.add(shaft);

        const collar = makeMesh(`pilaster_collar_${tag}`, collarGeo, matGold);
        collar.position.set(px, L.shaftTopY - 0.25, 0);
        animGroup.add(collar);

        const capital = markNamedPart(makeMesh(`pilaster_capital_${tag}`, capGeo, matTrim));
        capital.position.set(px, L.shaftTopY - 0.14, 0);
        animGroup.add(capital);
    }
    plinthGeo.dispose();
    shaftGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();

    // Central recessed hieroglyphic stele alcove (front +Z) & blind architectural niche (back -Z)
    const frontStele = markNamedPart(makeMesh(
        'wall_stele_recess_front',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.082, 0.072, 0.052, 0.010),
        matTrim
    ));
    frontStele.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.024);
    animGroup.add(frontStele);

    mountSurfaceDecal('decal_hieroglyph_front', frontStele, decalSteleFront, [L.alcoveW - 0.16, L.alcoveH - 0.16], {
        face: '+z', insideRecess: true, recessDepth: 0.052, surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backNiche = markNamedPart(makeMesh(
        'wall_niche_back',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.072, 0.078, 0.044, 0.010, { face: '-z' }),
        matDark
    ));
    backNiche.position.set(0, L.alcoveCenterY, -(L.wallD * 0.5 + 0.020));
    animGroup.add(backNiche);

    mountSurfaceDecal('decal_hieroglyph_back', backNiche, decalSteleBack, [L.alcoveW - 0.18, L.alcoveH - 0.18], {
        face: '-z', insideRecess: true, recessDepth: 0.044, surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Winged sun-disk lintel crowning the front stele alcove
    const lintelY = L.alcoveCenterY + L.alcoveH * 0.5 + 0.095;
    const sunLintel = markNamedPart(makeMesh(
        'winged_sun_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.12, 0.14, 0.076, 0.012, 1, smoothVal)),
        matTrim
    ));
    sunLintel.position.set(0, lintelY, L.wallD * 0.5 + 0.034);
    animGroup.add(sunLintel);

    const rSun = 0.056;
    const sunOrb = markNamedPart(makeMesh('winged_sun_orb', new THREE.SphereGeometry(rSun, 14, 12), matGold));
    sunOrb.scale.set(1.0, 1.0, 0.55);
    sunOrb.position.set(0, lintelY, L.wallD * 0.5 + 0.078);
    animGroup.add(sunOrb);

    const wingPts = [[0.04, 0.036], [0.42, 0.046], [0.48, 0.012], [0.36, -0.036], [0.05, -0.028]];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.024, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`winged_sun_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matFaience);
        wing.scale.set(sgn > 0 ? 1 : -1, 1, 1);
        wing.position.set(0, lintelY, L.wallD * 0.5 + 0.068);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    // Deterministic chiseled ashlar relief blocks inboard of x = ±0.88m (anti-tiling rhythm on front & back)
    const ashlarSpecs = [
        [-0.36, L.dadoH + 0.22, 1, 0.26, 0.13],
        [0.34, L.dadoH + 0.24, 1, 0.22, 0.12],
        [-0.44, L.dadoH + 0.26, -1, 0.28, 0.14],
        [0.42, L.shaftTopY - 0.26, -1, 0.26, 0.13],
        [-0.32, L.shaftTopY - 0.28, -1, 0.24, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSign, aw, ah] = ashlarSpecs[i];
        const blockGeo = makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.5);
        const block = makeMesh(`wall_ashlar_relief_${i + 1}`, blockGeo, i % 2 === 0 ? matTrim : matStone);
        block.position.set(ax, ay, zSign * (L.wallD * 0.5 + 0.006));
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // Twin lotus wall brazier sconces (structure knob: hasBrazierSconces)
    if (hasBrazierSconces) {
        const bowlProfile = [
            [0.0, 0.0], [0.036, 0.0], [0.048, 0.032], [0.095, 0.085],
            [0.115, 0.118], [0.098, 0.122], [0.072, 0.075], [0.0, 0.068]
        ];
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 14));
        const plateGeo = makeRoundedBox(0.088, 0.18, 0.032, 0.010, 1, 2.5);
        const armGeo = makeTaperedTube(
            [[0, 0, -0.01], [0, -0.01, 0.075], [0, 0.045, 0.145]],
            [0.022, 0.018, 0.020], 10, 8
        );
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;
            const sz = (L.wallD + 0.08) * 0.5;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, plateGeo, matBronze));
            plate.position.set(sx, L.sconceY, sz + 0.010);
            animGroup.add(plate);

            const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matBronze);
            arm.position.set(sx, L.sconceY, sz + 0.018);
            animGroup.add(arm);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matGold));
            bowl.position.set(sx, L.sconceY + 0.035, sz + 0.163);
            animGroup.add(bowl);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false));
            flame.scale.set(0.85, 1.35, 0.85);
            flame.position.set(sx, L.sconceY + 0.175, sz + 0.163);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        plateGeo.dispose();
        armGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}