// Asset: modular_wooden_dock_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m waterfront wooden dock post & mooring barrier kit (grid-locked, static_diorama)

export const meta = {
    id: 'modular_wooden_dock_post',
    name: 'Modular Wooden Dock Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'mooring_post', 'waterfront_barrier'],
    sceneTags: ['dock', 'pier', 'wooden', 'post', 'harbor', 'modular', 'fence', 'nautical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'tarred_harbor', 'sunbleached_driftwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.4, min: 1.1, max: 1.8, step: 0.1 },
        railStyle: { type: 'select', group: 'structure', default: 'rope_sag', options: ['rope_sag', 'timber_beam', 'double_rope'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Rope Post',
            values: { colorway: 'weathered_cedar', accentColor: '', postHeight: 1.4, railStyle: 'rope_sag', hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Pier Post',
            values: { colorway: 'weathered_cedar', accentColor: '', postHeight: 1.1, railStyle: 'rope_sag', hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Double-Rope Dock',
            values: { colorway: 'tarred_harbor', accentColor: '', postHeight: 1.8, railStyle: 'double_rope', hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Harbor Beacon',
            values: { colorway: 'tarred_harbor', accentColor: '#FF9E2C', postHeight: 1.5, railStyle: 'double_rope', hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Timber Rail',
            values: { colorway: 'sunbleached_driftwood', accentColor: '#00E5FF', postHeight: 1.3, railStyle: 'timber_beam', hasLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_dock_plank', 'harbor_mooring_bollard', 'cozy_wooden_rowboat', 'pier_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'tarred_harbor', 'sunbleached_driftwood'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.1, 1.8, 1.4);
    const railStyle = pick(options.railStyle, ['rope_sag', 'timber_beam', 'double_rope'], 'rope_sag');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, railStyle, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: {
            woodMain: '#94653E', woodDark: '#624026', rope: '#CBB186',
            iron: '#39404A', brass: '#D4A24C', rubber: '#2C3138',
            signBg: '#243447', flame: '#FF9E2C'
        },
        tarred_harbor: {
            woodMain: '#5C4636', woodDark: '#3E2E24', rope: '#B89E72',
            iron: '#2E343C', brass: '#C9963F', rubber: '#23282E',
            signBg: '#1D2938', flame: '#FF9E2C'
        },
        sunbleached_driftwood: {
            woodMain: '#B29B82', woodDark: '#826E5A', rope: '#DAC7A4',
            iron: '#4A525C', brass: '#D6AE60', rubber: '#383E46',
            signBg: '#2B4254', flame: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const L = strictLayout({
        moduleW: 2.0,
        curbH: 0.18,
        curbD: 0.28,
        apronH: 0.10,
        apronD: 0.34,
        plankH: 0.042,
        plankD: 0.34,
        postLX: -0.66,
        postRX: 0.66,
        postHL: postHeight + 0.14,
        postHR: postHeight,
        rPostL: 0.132,
        rPostR: 0.122,
        rRope: 0.026,
        railTopY: postHeight * 0.76,
        railBotY: postHeight * 0.42,
        fenderH: 0.42,
        rFender: 0.068,
        signY: postHeight * 0.56,
        topMaxY: postHeight + 0.46
    });

    const matWoodMain = makeMat('mat_dock_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.02,
        aoYRange: [0, L.topMaxY], microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_dock_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.03,
        aoYRange: [0, L.topMaxY], microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_dock_fender', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber', weathering: 'subtle'
    });
    const matGlass = makeMat('mat_dock_lantern_glass', 'glass_clear', {
        color: '#D8EEFF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matFlame = makeMat('mat_dock_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_dock_berth_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.signBg, primaryColor: '#F3E8D2', accentColor: pal.brass
        });
        ctx.fillStyle = 'rgba(18, 26, 36, 0.72)';
        ctx.fillRect(w * 0.10, h * 0.68, w * 0.80, h * 0.22);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.5, h * 0.79, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_dock_wood_main) matByName.mat_dock_wood_main.color.set(p.woodMain);
        if (matByName.mat_dock_wood_dark) matByName.mat_dock_wood_dark.color.set(p.woodDark);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_fender) matByName.mat_dock_fender.color.set(p.rubber);
        if (matByName.mat_dock_lantern_flame) {
            matByName.mat_dock_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_dock_lantern_flame, f, 0.35);
            setNightEmissive(matByName.mat_dock_lantern_flame, f, 1.65);
        }
    });

    // --- 1. Grid-Locked 2.000m Dock Curb & Plank Walkway ---
    const curbBeam = markNamedPart(makeMesh(
        'dock_curb_beam',
        makeRoundedBox(L.moduleW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    curbBeam.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBeam);

    const apronBeam = markNamedPart(makeMesh(
        'dock_apron_beam',
        makeRoundedBox(L.moduleW, L.apronH, L.apronD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    apronBeam.position.set(0, L.apronH * 0.5, -(L.curbD * 0.5 + L.apronD * 0.5 - 0.012));
    animGroup.add(apronBeam);

    const plankCount = 6;
    const plankStep = 1.94 / plankCount;
    const plankW = plankStep - 0.022;
    const plankZ = -(L.curbD * 0.5 + L.plankD * 0.5 - 0.008);
    const plankGeo = makeRoundedBox(plankW, L.plankH, L.plankD, 0.008, 1, smooth);
    for (let i = 0; i < plankCount; i++) {
        const px = -0.97 + plankStep * (i + 0.5);
        const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWoodMain : matWoodDark);
        plank.position.set(px, L.apronH + L.plankH * 0.5 - 0.008, plankZ + (rand() - 0.5) * 0.008);
        plank.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.02, (rand() - 0.5) * 0.014);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, 0.026, 0.006, 1, 2.5));
    const boltXs = [-0.88, 0.0, 0.88];
    for (let i = 0; i < boltXs.length; i++) {
        const bx = boltXs[i];
        const bFront = makeMesh(`curb_bolt_f_${i + 1}`, boltGeo, matIron);
        bFront.position.set(bx, L.curbH * 0.54, L.curbD * 0.5 + 0.005);
        const bBack = makeMesh(`curb_bolt_b_${i + 1}`, boltGeo, matIron);
        bBack.position.set(bx, L.curbH * 0.54, -(L.curbD * 0.5 + 0.005));
        animGroup.add(bFront, bBack);
    }
    boltGeo.dispose();

    // --- 2. Sculpted Timber Pilings, Caps & Iron Reinforcing Bands ---
    const buildPiling = (tag, xPos, hPost, rPost) => {
        const postProfile = [
            [0, 0],
            [rPost * 1.07, 0],
            [rPost * 1.05, 0.16],
            [rPost * 0.96, hPost * 0.48],
            [rPost * 1.01, hPost - 0.07],
            [rPost * 0.90, hPost],
            [0, hPost]
        ];
        const post = markNamedPart(makeMesh(`post_main_${tag}`, makeLatheProfile(postProfile, 14), matWoodMain));
        post.position.set(xPos, 0, 0);
        animGroup.add(post);

        const rCap = rPost * 1.08;
        const capProfile = [
            [0, 0],
            [rCap, 0],
            [rCap * 1.02, 0.024],
            [rCap * 0.78, 0.056],
            [rCap * 0.28, 0.074],
            [0, 0.078]
        ];
        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 14)), matIron));
        cap.position.set(xPos, hPost - 0.012, 0);
        animGroup.add(cap);

        const rBand = rPost + 0.012;
        const bandH = 0.056;
        const bandProfile = [[0, 0], [rBand, 0], [rBand, bandH], [0, bandH]];
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, 14));
        const bandYs = [0.24, hPost - 0.18];
        for (let bi = 0; bi < bandYs.length; bi++) {
            const band = makeMesh(`post_band_${tag}_${bi + 1}`, bandGeo, matIron);
            band.position.set(xPos, bandYs[bi], 0);
            animGroup.add(band);
        }
        bandGeo.dispose();
    };

    buildPiling('l', L.postLX, L.postHL, L.rPostL);
    buildPiling('r', L.postRX, L.postHR, L.rPostR);

    // --- 3. Modular Spanning Rails / Draped Mooring Ropes ---
    const addRopeSpan = (suffix, yAnchor, sagAmt) => {
        const yEdge = yAnchor - sagAmt * 0.36;
        const centerPts = [
            [L.postLX, yAnchor, 0],
            [L.postLX * 0.48, yAnchor - sagAmt * 0.72, 0.014],
            [0, yAnchor - sagAmt, 0.022],
            [L.postRX * 0.48, yAnchor - sagAmt * 0.72, 0.014],
            [L.postRX, yAnchor, 0]
        ];
        const leftPts = [
            [-0.996, yEdge, 0],
            [-0.84, yAnchor - sagAmt * 0.24, 0.006],
            [L.postLX, yAnchor, 0]
        ];
        const rightPts = [
            [L.postRX, yAnchor, 0],
            [0.84, yAnchor - sagAmt * 0.24, 0.006],
            [0.996, yEdge, 0]
        ];
        animGroup.add(
            markNamedPart(makeMesh(`rope_span_center_${suffix}`, makeTaperedTube(centerPts, L.rRope, 18, 8), matRope)),
            makeMesh(`rope_span_l_${suffix}`, makeTaperedTube(leftPts, L.rRope, 10, 8), matRope),
            makeMesh(`rope_span_r_${suffix}`, makeTaperedTube(rightPts, L.rRope, 10, 8), matRope)
        );
    };

    if (railStyle === 'timber_beam') {
        const topRail = markNamedPart(makeMesh(
            'dock_timber_rail_top',
            makeRoundedBox(L.moduleW, 0.095, 0.11, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matWoodDark
        ));
        topRail.position.set(0, L.railTopY, 0);
        const botRail = markNamedPart(makeMesh(
            'dock_timber_rail_bot',
            makeRoundedBox(L.moduleW, 0.078, 0.092, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matWoodMain
        ));
        botRail.position.set(0, L.railBotY, 0);
        animGroup.add(topRail, botRail);

        makeStrutBetween('dock_knee_brace_l', [L.postLX, L.railBotY + 0.06, 0], [L.postLX + 0.28, L.railTopY - 0.02, 0], 0.032, matWoodDark, { embed: 0.02, parent: animGroup });
        makeStrutBetween('dock_knee_brace_r', [L.postRX, L.railBotY + 0.06, 0], [L.postRX - 0.28, L.railTopY - 0.02, 0], 0.032, matWoodDark, { embed: 0.02, parent: animGroup });
    } else {
        addRopeSpan('top', L.railTopY, 0.16);
        if (railStyle === 'double_rope') {
            addRopeSpan('bot', L.railBotY, 0.11);
        }
    }

    const wrapL = markNamedPart(makeMesh(
        'post_rope_wrap_l',
        wrapRibbonOnSurface(L.rPostL + 0.008, L.railTopY - 0.075, L.railTopY + 0.065, {
            turns: 3.5, samples: 44, thickness: 0.024, width: 0.026, embed: 0.004, profile: 'round'
        }),
        matRope
    ));
    wrapL.position.set(L.postLX, 0, 0);
    const wrapR = markNamedPart(makeMesh(
        'post_rope_wrap_r',
        wrapRibbonOnSurface(L.rPostR + 0.008, L.railTopY - 0.055, L.railTopY + 0.055, {
            turns: 2.5, samples: 36, thickness: 0.022, width: 0.024, embed: 0.004, profile: 'round'
        }),
        matRope
    ));
    wrapR.position.set(L.postRX, 0, 0);
    animGroup.add(wrapL, wrapR);

    // --- 4. Cast-Iron Mooring Cleat, Berth Plaque & Water-Facing Fender ---
    const cleatBase = markNamedPart(makeMesh(
        'mooring_cleat_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.032, 0.092, 0.008, 1, 2.5)),
        matIron
    ));
    cleatBase.position.set(-0.08, L.curbH + 0.010, 0.02);
    const cleatPts = [
        [-0.17, 0.068], [0.17, 0.068], [0.13, 0.036], [0.052, 0.036],
        [0.044, -0.02], [-0.044, -0.02], [-0.052, 0.036], [-0.13, 0.036]
    ];
    const cleatHorn = markNamedPart(makeMesh(
        'mooring_cleat_horn',
        bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPts, 0.046, 0.008, { axis: 'z', cornerRadius: 0.008 })),
        matIron
    ));
    cleatHorn.position.set(-0.08, L.curbH + 0.032, 0.02);
    animGroup.add(cleatBase, cleatHorn);

    const signBoard = markNamedPart(makeMesh(
        'berth_sign_board',
        makeRoundedBox(0.22, 0.16, 0.028, 0.006, 1, 2.5),
        matWoodDark
    ));
    signBoard.position.set(L.postLX, L.signY, L.rPostL + 0.004);
    animGroup.add(signBoard);
    mountSurfaceDecal('berth_sign_decal', signBoard, matSignDecal, [0.195, 0.136], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const fenderZ = L.rPostR + L.rFender + 0.012;
    const fenderBaseY = L.curbH + 0.08;
    const fenderProfile = [
        [0, 0], [L.rFender * 0.82, 0.018], [L.rFender, 0.072],
        [L.rFender, L.fenderH - 0.072], [L.rFender * 0.82, L.fenderH - 0.018], [0, L.fenderH]
    ];
    const fenderBody = markNamedPart(makeMesh('dock_fender_body', makeLatheProfile(fenderProfile, 12), matRubber));
    fenderBody.position.set(L.postRX, fenderBaseY, fenderZ);
    const fenderRingGeo = new THREE.TorusGeometry(L.rFender * 0.96, 0.011, 6, 12);
    const fenderRingTop = makeMesh('dock_fender_ring_top', fenderRingGeo, matRope);
    fenderRingTop.rotation.x = Math.PI * 0.5;
    fenderRingTop.position.set(L.postRX, fenderBaseY + L.fenderH - 0.085, fenderZ);
    const fenderRingBot = makeMesh('dock_fender_ring_bot', fenderRingGeo, matRope);
    fenderRingBot.rotation.x = Math.PI * 0.5;
    fenderRingBot.position.set(L.postRX, fenderBaseY + 0.085, fenderZ);
    fenderRingGeo.dispose();
    animGroup.add(fenderBody, fenderRingTop, fenderRingBot);

    makeStrutBetween(
        'dock_fender_lanyard',
        [L.postRX, fenderBaseY + L.fenderH - 0.01, fenderZ],
        [L.postRX, L.railTopY, L.rPostR * 0.72],
        0.012, matRope, { embed: 0.016, parent: animGroup }
    );

    // --- 5. Back-3/4 & Top-Down Details (Spare Rope Coil & Mooring Ring) ---
    const spareCoil = markNamedPart(makeMesh(
        'spare_rope_coil',
        wrapRibbonOnSurface(0.11, 0, 0.086, {
            turns: 3.0, samples: 40, thickness: 0.024, width: 0.026, embed: 0.0, profile: 'round'
        }),
        matRope
    ));
    spareCoil.position.set(0.28, L.apronH + L.plankH - 0.014, plankZ - 0.01);
    animGroup.add(spareCoil);

    const ringPlate = makeMesh('mooring_ring_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.022, 0.006, 1, 2.5)), matBrass);
    ringPlate.position.set(L.postLX, L.curbH + 0.24, -(L.rPostL + 0.002));
    const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 14);
    const ringTorus = markNamedPart(makeMesh('mooring_ring_torus', ringGeo, matBrass));
    ringTorus.position.set(L.postLX, L.curbH + 0.195, -(L.rPostL + 0.018));
    ringTorus.rotation.x = 0.22;
    ringGeo.dispose();
    animGroup.add(ringPlate, ringTorus);

    // --- 6. Optional Harbor Lantern Assembly (Structure Knob) ---
    if (hasLantern) {
        const lanX = L.postLX + 0.23;
        const lanY = L.postHL - 0.14;
        const lanArm = markNamedPart(makeMesh('lantern_bracket_arm', makeRoundedBox(0.26, 0.036, 0.036, 0.006, 1, 2.5), matIron));
        lanArm.position.set(L.postLX + 0.12, lanY + 0.15, 0);
        animGroup.add(lanArm);

        makeStrutBetween(
            'lantern_bracket_brace',
            [L.postLX + L.rPostL * 0.72, lanY - 0.02, 0],
            [lanX - 0.03, lanY + 0.14, 0],
            0.014, matIron, { embed: 0.016, parent: animGroup }
        );

        const rLan = 0.082;
        const lanH = 0.18;
        const capProf = [
            [0, 0], [rLan * 1.18, 0], [rLan * 0.94, 0.032],
            [rLan * 0.42, 0.072], [rLan * 0.18, 0.095], [0, 0.102]
        ];
        const lanCap = markNamedPart(makeMesh('lantern_cap', bakeConvexEdgeHighlight(makeLatheProfile(capProf, 8)), matBrass));
        lanCap.position.set(lanX, lanY + 0.045, 0);

        const baseProf = [[0, 0], [rLan * 0.72, 0], [rLan * 1.05, 0.028], [rLan * 0.96, 0.042], [0, 0.042]];
        const lanBase = markNamedPart(makeMesh('lantern_base', bakeConvexEdgeHighlight(makeLatheProfile(baseProf, 8)), matIron));
        lanBase.position.set(lanX, lanY - lanH + 0.015, 0);

        const glassProf = [
            [0, 0], [rLan * 0.74, 0], [rLan * 0.84, lanH * 0.5],
            [rLan * 0.76, lanH], [0, lanH]
        ];
        const lanGlass = markNamedPart(makeMesh('lantern_glass', makeLatheProfile(glassProf, 10), matGlass, false));
        lanGlass.position.set(lanX, lanY - lanH + 0.048, 0);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
        flameCore.scale.set(0.85, 1.35, 0.85);
        flameCore.position.set(lanX, lanY - lanH * 0.45 + 0.04, 0);
        animGroup.add(lanCap, lanBase, lanGlass, flameCore);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const cx = lanX + Math.cos(ang) * (rLan * 0.92);
            const cz = Math.sin(ang) * (rLan * 0.92);
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [cx, lanY - lanH + 0.04, cz],
                [cx, lanY + 0.055, cz],
                0.007, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // --- 7. Modular Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('post_top_mount', animGroup, [L.postRX, L.postHR + 0.068, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_dock_post_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}