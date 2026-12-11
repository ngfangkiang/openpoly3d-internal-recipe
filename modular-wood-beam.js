// Asset: modular_wood_beam | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-locked 2.000m seamless timber beam module

export const meta = {
    id: 'modular_wood_beam',
    name: 'Modular Wood Beam',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stackable_beam', 'tiling_beam'],
    sceneTags: ['wood', 'beam', 'timber', 'modular', 'building', 'truss', 'medieval', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        beamDepth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        trussStyle: { type: 'select', group: 'structure', default: 'king_post', options: ['plain', 'king_post', 'double_brace'] },
        hasLanternHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak King-Post Beam', values: { colorway: 'warm_oak', accentColor: '', beamHeight: 0.36, beamDepth: 0.34, trussStyle: 'king_post', hasLanternHook: true, nightMode: false } },
        compact_min: { label: 'Slim Plain Joist', values: { colorway: 'warm_oak', accentColor: '', beamHeight: 0.28, beamDepth: 0.26, trussStyle: 'plain', hasLanternHook: false, nightMode: false } },
        grand_max: { label: 'Heavy Walnut Truss', values: { colorway: 'dark_walnut', accentColor: '', beamHeight: 0.46, beamDepth: 0.44, trussStyle: 'double_brace', hasLanternHook: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Beam', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', beamHeight: 0.38, beamDepth: 0.36, trussStyle: 'king_post', hasLanternHook: true, nightMode: true } },
        alt_silhouette: { label: 'Pine Queen-Post Span', values: { colorway: 'weathered_pine', accentColor: '#00E5FF', beamHeight: 0.34, beamDepth: 0.32, trussStyle: 'double_brace', hasLanternHook: false, nightMode: false } }
    },
    relatedAssets: ['modular_timber_wall', 'modular_wood_pillar', 'modular_roof_truss', 'modular_wood_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'weathered_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamHeight = clamp(options.beamHeight, 0.28, 0.46, 0.36);
    const beamDepth = clamp(options.beamDepth, 0.26, 0.44, 0.34);
    const trussStyle = pick(options.trussStyle, ['plain', 'king_post', 'double_brace'], 'king_post');
    const hasLanternHook = options.hasLanternHook !== undefined ? Boolean(options.hasLanternHook) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, beamHeight, beamDepth, trussStyle, hasLanternHook, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', peg: '#C89862', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6A4428', woodDark: '#472B17', peg: '#9A6C42', iron: '#2F353E', brass: '#C9953E', glow: '#FF9E2C' },
        weathered_pine: { wood: '#B39368', woodDark: '#7D6344', peg: '#D6BE96', iron: '#444C56', brass: '#BFA054', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ledgerH = beamHeight * 0.16;
    const capH = beamHeight * 0.17;
    const coreH = beamHeight - ledgerH - capH;
    const trussH = trussStyle === 'plain' ? 0 : (trussStyle === 'double_brace' ? 0.56 : 0.48);
    const strainBeamH = trussStyle === 'double_brace' ? 0.13 : 0;

    const L = strictLayout({
        spanW: 2.0,
        beamH: beamHeight,
        beamD: beamDepth,
        ledgerH,
        capH,
        coreH,
        coreY: ledgerH + coreH * 0.5,
        capY: ledgerH + coreH + capH * 0.5,
        trussH,
        strainBeamH,
        totalH: beamHeight + trussH + strainBeamH * 0.5,
        rRivet: 0.014,
        rDowel: 0.017,
        rRing: 0.019,
        smooth: roleProfile.smoothness || 2.35
    });

    const aoRange = [0, L.totalH];
    const matWood = makeMat('mat_beam_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_beam_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange, weathering: 'subtle'
    });
    const matPeg = makeMat('mat_beam_peg', 'wood_natural', {
        color: pal.peg, roughness: 0.70, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_beam_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_beam_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_beam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStamp = makeCanvasDecal('mat_beam_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 24, 12, 0.78)';
        ctx.lineWidth = 7;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 32, w - 56, h - 64);
        ctx.fillStyle = 'rgba(42, 24, 12, 0.82)';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 46);
        ctx.lineTo(w * 0.5 + 18, 72);
        ctx.lineTo(w * 0.5, 98);
        ctx.lineTo(w * 0.5 - 18, 72);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBER-2M', w * 0.5, h * 0.68, w - 76);
    }, { width: 256, height: 160, roughness: 0.82, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
        if (matByName.mat_beam_wood_dark) matByName.mat_beam_wood_dark.color.set(p.woodDark);
        if (matByName.mat_beam_peg) matByName.mat_beam_peg.color.set(p.peg);
        if (matByName.mat_beam_iron) matByName.mat_beam_iron.color.set(p.iron);
        if (matByName.mat_beam_brass) matByName.mat_beam_brass.color.set(p.brass);
        if (matByName.mat_beam_glow) {
            matByName.mat_beam_glow.color.set(g);
            setDayEmissive(matByName.mat_beam_glow, g, 0.30);
            setNightEmissive(matByName.mat_beam_glow, g, 1.65);
        }
    });

    // Primary 2.000m flat-mating timber courses (strictly flat on X for seamless tiling)
    const ledgerGeo = makeRoundedBox(L.spanW, L.ledgerH, L.beamD - 0.024, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const lowerLedger = markNamedPart(makeMesh('beam_lower_ledger', ledgerGeo, matWoodDark));
    lowerLedger.position.set(0, L.ledgerH * 0.5, 0);
    animGroup.add(lowerLedger);
    ledgerGeo.dispose();

    const mainSpanGeo = makeRoundedBox(L.spanW, L.coreH, L.beamD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const mainSpan = markNamedPart(makeMesh('beam_main_span', mainSpanGeo, matWood));
    mainSpan.position.set(0, L.coreY, 0);
    animGroup.add(mainSpan);
    mainSpanGeo.dispose();

    const capGeo = makeRoundedBox(L.spanW, L.capH, L.beamD + 0.024, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const upperCap = markNamedPart(makeMesh('beam_upper_cap', capGeo, matWoodDark));
    upperCap.position.set(0, L.capY, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    // Top-down joinery detail: twin recessed mortise pockets strictly inboard of x = ±0.990m
    const mortiseGeo = makeRecessedPanel(0.22, 0.024, L.beamD * 0.46, 0.026, 0.016, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mortise = markNamedPart(makeMesh(`top_mortise_pocket_${tag}`, mortiseGeo, matWood));
        mortise.position.set(sgn * 0.64, L.beamH + 0.002, 0);
        animGroup.add(mortise);
    }
    mortiseGeo.dispose();

    // Anti-tiling hand-hewn side relief planks (both +Z front and -Z back, avoiding decal zone at x = -0.52)
    const plankSpecs = [
        { x: 0.48, yOff: 0.018, zSgn: 1, w: 0.36, h: L.coreH * 0.34 },
        { x: -0.24, yOff: -0.022, zSgn: 1, w: 0.24, h: L.coreH * 0.28 },
        { x: -0.46, yOff: 0.016, zSgn: -1, w: 0.38, h: L.coreH * 0.34 },
        { x: 0.34, yOff: -0.018, zSgn: -1, w: 0.32, h: L.coreH * 0.30 }
    ];
    for (let i = 0; i < plankSpecs.length; i++) {
        const ps = plankSpecs[i];
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(ps.w, ps.h, 0.022, 0.007, 1, 2.5));
        const plank = makeMesh(`beam_relief_plank_${i + 1}`, pGeo, matWoodDark);
        plank.position.set(ps.x, L.coreY + ps.yOff, ps.zSgn * (L.beamD * 0.5 + 0.004));
        plank.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
        pGeo.dispose();
    }

    // Timber mortise dowel pegs (front + back symmetry)
    const dowelGeo = new THREE.CylinderGeometry(L.rDowel, L.rDowel * 1.06, 0.036, 7);
    dowelGeo.rotateX(Math.PI * 0.5);
    const dowelXs = [-0.74, 0.26, 0.74];
    let dowelIdx = 1;
    for (const zSgn of [1, -1]) {
        for (const dx of dowelXs) {
            const peg = makeMesh(`beam_dowel_peg_${dowelIdx++}`, dowelGeo, matPeg);
            peg.position.set(dx, L.coreY + (dowelIdx % 2 === 0 ? 0.028 : -0.024), zSgn * (L.beamD * 0.5 + 0.006));
            animGroup.add(peg);
        }
    }
    dowelGeo.dispose();

    // Forged iron structural collars (strictly inboard of |x| <= 0.990m to prevent inter-tile Z-fighting)
    const endCollarW = 0.092;
    const endCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(endCollarW, L.coreH + 0.026, L.beamD + 0.032, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const collar = markNamedPart(makeMesh(`iron_end_collar_${tag}`, endCollarGeo, matIron));
        collar.position.set(sgn * 0.91, L.coreY, 0);
        animGroup.add(collar);
    }
    endCollarGeo.dispose();

    const centerCollarW = 0.13;
    const centerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(centerCollarW, L.coreH + 0.032, L.beamD + 0.038, 0.012, 2, 2.5));
    const centerCollar = markNamedPart(makeMesh('iron_center_collar', centerCollarGeo, matIron));
    centerCollar.position.set(0, L.coreY, 0);
    animGroup.add(centerCollar);
    centerCollarGeo.dispose();

    // Beveled iron gusset plates on front and back of center splice
    const gussetPts = [[-0.14, 0.06], [0.14, 0.06], [0.11, -0.06], [-0.11, -0.06]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018, 0.006, { axis: 'z', cornerRadius: 0.012 }));
    for (const zSgn of [1, -1]) {
        const sideTag = zSgn > 0 ? 'front' : 'back';
        const gusset = markNamedPart(makeMesh(`iron_gusset_${sideTag}`, gussetGeo, matIron));
        gusset.position.set(0, L.coreY, zSgn * (L.beamD * 0.5 + 0.020));
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Chunky 1.5x brass bolts & iron rivets on all collars (front & back)
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.020, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPositions = [
        [-0.91, L.coreY + L.coreH * 0.28], [-0.91, L.coreY - L.coreH * 0.28],
        [0.91, L.coreY + L.coreH * 0.28], [0.91, L.coreY - L.coreH * 0.28],
        [-0.085, L.coreY], [0.085, L.coreY]
    ];
    let rivetIdx = 1;
    for (const zSgn of [1, -1]) {
        for (const [rx, ry] of rivetPositions) {
            const isCenter = Math.abs(rx) < 0.2;
            const zFace = L.beamD * 0.5 + (isCenter ? 0.032 : 0.020);
            const rv = makeMesh(`iron_rivet_${rivetIdx++}`, rivetGeo, isCenter ? matBrass : matIron);
            rv.position.set(rx, ry, zSgn * zFace);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Carpenter's grade stamp decal on unobstructed front face
    mountSurfaceDecal('beam_stamp_decal', mainSpan, matStamp, [0.24, Math.min(0.15, L.coreH * 0.72)], {
        face: '+z', offsetUV: [-0.52, 0], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Optional upper architectural truss assemblies (structure knob: trussStyle)
    const trussNodes = [];
    if (trussStyle === 'king_post') {
        const postW = 0.16;
        const postD = L.beamD * 0.72;
        const kingPostGeo = makeRoundedBox(postW, L.trussH + 0.02, postD, 0.014, 2, L.smooth);
        const kingPost = markNamedPart(makeMesh('truss_king_post', kingPostGeo, matWood));
        kingPost.position.set(0, L.beamH + L.trussH * 0.5 - 0.01, 0);
        animGroup.add(kingPost);
        trussNodes.push(kingPost);
        kingPostGeo.dispose();

        const capCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.032, 0.068, postD + 0.032, 0.010, 1, 2.5));
        const topCollar = markNamedPart(makeMesh('truss_king_cap', capCollarGeo, matIron));
        topCollar.position.set(0, L.beamH + L.trussH - 0.03, 0);
        const baseCollar = makeMesh('truss_king_base_collar', capCollarGeo, matIron);
        baseCollar.position.set(0, L.beamH + 0.034, 0);
        animGroup.add(topCollar, baseCollar);
        trussNodes.push(topCollar);
        capCollarGeo.dispose();

        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.072, postD + 0.024, 0.010, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strut = markNamedPart(makeStrutBetween(
                `truss_knee_strut_${tag}`,
                [sgn * 0.05, L.beamH + L.trussH - 0.10, 0],
                [sgn * 0.66, L.beamH - 0.01, 0],
                [0.048, 0.054], matWoodDark, { embed: 0.024, radialSeg: 8, parent: animGroup }
            ));
            const shoe = makeMesh(`truss_iron_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(sgn * 0.66, L.beamH + 0.026, 0);
            animGroup.add(shoe);
            trussNodes.push(strut, shoe);
        }
        shoeGeo.dispose();
    } else if (trussStyle === 'double_brace') {
        const postW = 0.14;
        const postD = L.beamD * 0.70;
        const qPostGeo = makeRoundedBox(postW, L.trussH + 0.02, postD, 0.012, 2, L.smooth);
        const qCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.028, 0.062, postD + 0.028, 0.010, 1, 2.5));
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.068, postD + 0.022, 0.010, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const qPost = markNamedPart(makeMesh(`truss_queen_post_${tag}`, qPostGeo, matWood));
            qPost.position.set(sgn * 0.42, L.beamH + L.trussH * 0.5 - 0.01, 0);
            const qCollar = makeMesh(`truss_queen_collar_${tag}`, qCollarGeo, matIron);
            qCollar.position.set(sgn * 0.42, L.beamH + 0.030, 0);
            const strut = markNamedPart(makeStrutBetween(
                `truss_outer_brace_${tag}`,
                [sgn * 0.42, L.beamH + L.trussH - 0.10, 0],
                [sgn * 0.82, L.beamH - 0.01, 0],
                [0.044, 0.050], matWoodDark, { embed: 0.022, radialSeg: 8, parent: animGroup }
            ));
            const shoe = makeMesh(`truss_outer_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(sgn * 0.82, L.beamH + 0.024, 0);
            animGroup.add(qPost, qCollar, shoe);
            trussNodes.push(qPost, strut, shoe);
        }
        qPostGeo.dispose();
        qCollarGeo.dispose();
        shoeGeo.dispose();

        const strainGeo = makeRoundedBox(1.14, L.strainBeamH, postD + 0.018, 0.014, 2, L.smooth);
        const strainBeam = markNamedPart(makeMesh('truss_straining_beam', strainGeo, matWoodDark));
        strainBeam.position.set(0, L.beamH + L.trussH, 0);
        animGroup.add(strainBeam);
        trussNodes.push(strainBeam);
        strainGeo.dispose();

        const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.strainBeamH + 0.024, postD + 0.040, 0.008, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tie = makeMesh(`truss_strain_tie_${tag}`, tieGeo, matIron);
            tie.position.set(sgn * 0.42, L.beamH + L.trussH, 0);
            animGroup.add(tie);
        }
        tieGeo.dispose();
    }

    // Optional forged iron lantern hook & hanging beam lantern (structure knob: hasLanternHook)
    if (hasLanternHook) {
        const hookY = L.beamH * 0.72;
        const hookZBase = L.beamD * 0.5 + 0.012;
        const armPts = [[0.0, 0.036], [0.16, 0.026], [0.175, -0.012], [0.145, -0.022], [0.135, 0.004], [0.0, -0.018]];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.034, 0.005, { axis: 'x', cornerRadius: 0.006 }));
        const hookArm = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matIron));
        hookArm.position.set(0, hookY, hookZBase);
        animGroup.add(hookArm);
        armGeo.dispose();

        const lanternZ = hookZBase + 0.155;
        const ringY = hookY - 0.022;
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055, 6, 12);
        const hookRing = makeMesh('lantern_hook_ring', ringGeo, matBrass);
        hookRing.position.set(0, ringY, lanternZ);
        animGroup.add(hookRing);
        ringGeo.dispose();

        const lanternH = Math.min(0.15, L.beamH * 0.42);
        const lTopY = ringY - L.rRing + 0.006;
        const lBotY = lTopY - lanternH;

        const capProf = [[0, 0.024], [0.018, 0.022], [0.054, 0.006], [0.060, -0.008], [0, -0.008]];
        const lCapGeo = makeLatheProfile(capProf, 8);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matIron));
        lanternCap.position.set(0, lTopY, lanternZ);
        animGroup.add(lanternCap);
        lCapGeo.dispose();

        const coreHVal = lanternH * 0.68;
        const coreProf = [[0, 0], [0.034, 0.006], [0.040, coreHVal * 0.5], [0.034, coreHVal - 0.006], [0, coreHVal]];
        const lCoreGeo = makeLatheProfile(coreProf, 8);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lCoreGeo, matGlow, false));
        lanternCore.position.set(0, lBotY + 0.016, lanternZ);
        animGroup.add(lanternCore);
        lCoreGeo.dispose();

        const baseProf = [[0, 0.018], [0.048, 0.018], [0.052, 0.006], [0.032, -0.006], [0, -0.006]];
        const lBaseGeo = makeLatheProfile(baseProf, 8);
        const lanternBase = markNamedPart(makeMesh('lantern_base', lBaseGeo, matIron));
        lanternBase.position.set(0, lBotY, lanternZ);
        animGroup.add(lanternBase);
        lBaseGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const cx = Math.cos(ang) * 0.046;
            const cz = lanternZ + Math.sin(ang) * 0.046;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [cx, lTopY - 0.002, cz],
                [cx, lBotY + 0.012, cz],
                0.0055, matIron, { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Standard 2.000m modular snap sockets + top stacking anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.beamH + (trussStyle === 'double_brace' ? L.trussH + L.strainBeamH * 0.5 : 0), 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical colliders (1 primary beam box + optional upper truss box)
    addAutoCollider([lowerLedger, mainSpan, upperCap], { name: 'col_beam_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (trussNodes.length > 0) {
        addAutoCollider(trussNodes, { name: 'col_beam_truss', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}