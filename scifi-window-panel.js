// Asset: scifi_window_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked sci-fi bulkhead viewport with dual prismatic sliding blast shutters, chamfered octagonal pressure bezel, recessed telemetry console, and 4-view corridor detailing.

export const meta = {
    id: 'scifi_window_panel',
    name: 'Sci-Fi Window Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_blast_shutter', 'observation_viewport', 'tiling_wall'],
    sceneTags: ['scifi', 'window', 'panel', 'modular', 'bulkhead', 'corridor', 'viewport'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        windowStyle: { type: 'select', group: 'structure', default: 'octagonal', options: ['octagonal', 'dual_bay', 'reinforced_grid'] },
        hasStatusConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Viewport',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, windowStyle: 'octagonal', hasStatusConsole: true, openAmount: 0.85, nightMode: false }
        },
        compact_min: {
            label: 'Sealed Bulkhead',
            values: { colorway: 'titanium_slate', accentColor: '', wallHeight: 2.6, windowStyle: 'octagonal', hasStatusConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Dual-Bay Deck',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.4, windowStyle: 'dual_bay', hasStatusConsole: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Grid',
            values: { colorway: 'titanium_slate', accentColor: '#00E5FF', wallHeight: 3.0, windowStyle: 'reinforced_grid', hasStatusConsole: true, openAmount: 0.55, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Outpost',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', wallHeight: 3.2, windowStyle: 'reinforced_grid', hasStatusConsole: false, openAmount: 0.7, nightMode: false }
        }
    },
    relatedAssets: ['scifi_bulkhead_door', 'scifi_corridor_wall', 'scifi_control_console', 'scifi_airlock_hatch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'industrial_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const windowStyle = pick(options.windowStyle, ['octagonal', 'dual_bay', 'reinforced_grid'], 'octagonal');
    const hasStatusConsole = options.hasStatusConsole !== undefined ? Boolean(options.hasStatusConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, windowStyle, hasStatusConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#DCE3EC',
            frame: '#495464',
            shutter: '#6D7A8C',
            metal: '#B8C4D0',
            gasket: '#2B313A',
            glass: '#8FD3F4',
            accent: '#00E5FF'
        },
        titanium_slate: {
            hull: '#586475',
            frame: '#333B47',
            shutter: '#455060',
            metal: '#A6B4C4',
            gasket: '#242931',
            glass: '#7CC6EE',
            accent: '#00E5FF'
        },
        industrial_amber: {
            hull: '#7A8087',
            frame: '#3D424A',
            shutter: '#C9892C',
            metal: '#B5BCC4',
            gasket: '#282C32',
            glass: '#9AD4E8',
            accent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.88,
        corniceH: 0.22,
        winW: 1.06,
        winH: 1.18,
        winBotY: 0.94,
        winCenterY: 1.53,
        winTopY: 2.12,
        frameW: 1.24,
        frameH: 1.32,
        pierW: 0.47,
        rearWallD: 0.22,
        rearWallZ: -0.06,
        frontFasciaD: 0.058,
        frontFasciaZ: 0.141,
        shutterZ: 0.081,
        shutterW: 0.535,
        shutterH: 1.14,
        shutterD: 0.030,
        shutterSlideMax: 0.41,
        glassZ: -0.030,
        rPipe: 0.022,
        rRail: 0.018
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matHull = makeMat('mat_scifi_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.52,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_scifi_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.72,
        metalness: 0.12,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_scifi_shutter', 'secondary_trim', {
        color: pal.shutter,
        roughness: 0.48,
        metalness: 0.28,
        hdrMetalness: 0.65,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_scifi_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matGasket = makeMat('mat_scifi_gasket', 'secondary_trim', {
        color: pal.gasket,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scifi_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_scifi_emissive', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_scifi_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('DECK 04', 24, 52, w - 48);
        ctx.fillStyle = '#DCE8F5';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('PRESSURE: 101kPa', 24, 92, w - 48);
        ctx.fillText('SEAL: NOMINAL', 24, 124, w - 48);
        for (let i = 0; i < 4; i++) {
            const barW = Math.round((w - 56) * (0.45 + i * 0.14));
            ctx.fillStyle = i === 3 ? accentHex : '#3A6B8C';
            ctx.fillRect(24, 148 + i * 22, barW, 13);
        }
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.16,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.1 : 0.3,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_scifi_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A12E';
        const stripe = 36;
        for (let x = -h; x < w + h; x += stripe * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripe, h);
            ctx.lineTo(x + stripe + h, 0);
            ctx.lineTo(x + h, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C222A';
        ctx.fillRect(w * 0.30, 8, w * 0.40, h - 16);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BULKHEAD 04', w * 0.5, h * 0.66, w * 0.36);
    }, {
        width: 512,
        height: 96,
        transparent: false,
        roughness: 0.58,
        metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scifi_hull) matByName.mat_scifi_hull.color.set(p.hull);
        if (matByName.mat_scifi_frame) matByName.mat_scifi_frame.color.set(p.frame);
        if (matByName.mat_scifi_shutter) matByName.mat_scifi_shutter.color.set(p.shutter);
        if (matByName.mat_scifi_metal) matByName.mat_scifi_metal.color.set(p.metal);
        if (matByName.mat_scifi_gasket) matByName.mat_scifi_gasket.color.set(p.gasket);
        if (matByName.mat_scifi_glass) matByName.mat_scifi_glass.color.set(p.glass);
        if (matByName.mat_scifi_emissive) {
            matByName.mat_scifi_emissive.color.set(aHex);
            setDayEmissive(matByName.mat_scifi_emissive, aHex, 0.35);
            setNightEmissive(matByName.mat_scifi_emissive, aHex, 1.55);
        }
        if (matByName.mat_scifi_screen_decal) {
            setDayEmissive(matByName.mat_scifi_screen_decal, aHex, 0.3);
            setNightEmissive(matByName.mat_scifi_screen_decal, aHex, 1.1);
        }
    });

    // Tier 1: Lower Dado Bulkhead (2.000m flush X mating)
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matHull
    ));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const kickGeo = makeRoundedBox(L.wallW - 0.012, 0.12, 0.022, 0.006, 1, smooth);
    for (const [tag, zPos] of [['f', L.wallD * 0.5 + 0.008], ['b', -(L.wallD * 0.5 + 0.008)]]) {
        const kick = makeMesh(`wall_kickplate_${tag}`, kickGeo, matMetal);
        kick.position.set(0, 0.06, zPos);
        animGroup.add(kick);
    }
    kickGeo.dispose();

    const dadoBayF = markNamedPart(makeMesh(
        'dado_recess_f',
        makeRecessedPanel(1.24, 0.48, 0.044, 0.055, 0.028, 0.008, { upAxis: '+z' }),
        matFrame
    ));
    dadoBayF.position.set(0, 0.44, L.wallD * 0.5 + 0.016);
    animGroup.add(dadoBayF);

    const louverGeo = makeRoundedBox(1.06, 0.036, 0.020, 0.005, 1, smooth);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`dado_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, 0.34 + i * 0.095, L.wallD * 0.5 + 0.026);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const bumperBar = makeMesh('dado_bumper_rail', makeRoundedBox(1.44, 0.044, 0.036, 0.010, 1, smooth), matMetal);
    bumperBar.position.set(0, 0.76, L.wallD * 0.5 + 0.052);
    animGroup.add(bumperBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeStrutBetween(
            `dado_bumper_post_${tag}`,
            [sgn * 0.62, 0.76, L.wallD * 0.5 - 0.01],
            [sgn * 0.62, 0.76, L.wallD * 0.5 + 0.052],
            L.rRail,
            matFrame,
            { parent: animGroup, radialSeg: 8 }
        );
        post.castShadow = true;
    }

    const dadoBayB = makeMesh(
        'dado_recess_b',
        makeRecessedPanel(1.36, 0.54, 0.040, 0.055, 0.024, 0.008, { upAxis: '-z' }),
        matFrame
    );
    dadoBayB.position.set(0, 0.46, -(L.wallD * 0.5 + 0.014));
    animGroup.add(dadoBayB);

    // Tier 2: Split Side Piers Forming Mechanical Shutter Pockets
    const shaftH = L.winTopY - L.dadoH + 0.08;
    const shaftCenterY = L.dadoH + shaftH * 0.5;
    const pierRearGeo = makeRoundedBox(L.pierW, shaftH, L.rearWallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const pierFrontGeo = makeRoundedBox(L.pierW, shaftH, L.frontFasciaD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const trimRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, shaftH - 0.14, 0.026, 0.008, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const rearPier = markNamedPart(makeMesh(`wall_pier_rear_${tag}`, pierRearGeo, matHull));
        rearPier.position.set(px, shaftCenterY, L.rearWallZ);
        animGroup.add(rearPier);

        const frontPier = markNamedPart(makeMesh(`wall_pier_front_${tag}`, pierFrontGeo, matHull));
        frontPier.position.set(px, shaftCenterY, L.frontFasciaZ);
        animGroup.add(frontPier);

        const ribB = makeMesh(`wall_back_rib_${tag}`, trimRibGeo, matFrame);
        ribB.position.set(sgn * 0.80, shaftCenterY, -(L.wallD * 0.5 + 0.008));
        animGroup.add(ribB);
    }
    pierRearGeo.dispose();
    pierFrontGeo.dispose();
    trimRibGeo.dispose();

    // Octagonal Viewport Pressure Frame (Hollow via holes, split around shutter slot)
    const makeOctagonPath = (hw, hh, ch) => [
        [-hw + ch, -hh],
        [-hw, -hh + ch],
        [-hw, hh - ch],
        [-hw + ch, hh],
        [hw - ch, hh],
        [hw, hh - ch],
        [hw, -hh + ch],
        [hw - ch, -hh]
    ];
    const outerFramePts = makeOctagonPath(L.frameW * 0.5, L.frameH * 0.5, 0.14);
    const innerCutoutPts = makeOctagonPath(L.winW * 0.5, L.winH * 0.5, 0.16);
    const gasketOuterPts = makeOctagonPath(L.winW * 0.5 + 0.032, L.winH * 0.5 + 0.032, 0.16);
    const gasketInnerPts = makeOctagonPath(L.winW * 0.5 - 0.018, L.winH * 0.5 - 0.018, 0.15);

    const bezelRearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerFramePts, 0.24, 0.012, {
        axis: 'z', cornerRadius: 0.014, bevelSegments: 2, holes: [innerCutoutPts]
    }));
    const bezelRear = markNamedPart(makeMesh('viewport_bezel_rear', bezelRearGeo, matFrame));
    bezelRear.position.set(0, L.winCenterY, -0.070);
    animGroup.add(bezelRear);
    bezelRearGeo.dispose();

    const bezelFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerFramePts, 0.080, 0.012, {
        axis: 'z', cornerRadius: 0.014, bevelSegments: 2, holes: [innerCutoutPts]
    }));
    const bezelFront = markNamedPart(makeMesh('viewport_bezel_front', bezelFrontGeo, matFrame));
    bezelFront.position.set(0, L.winCenterY, 0.152);
    animGroup.add(bezelFront);
    bezelFrontGeo.dispose();

    const gasketGeo = makeBeveledExtrude(gasketOuterPts, 0.060, 0.006, {
        axis: 'z', cornerRadius: 0.008, bevelSegments: 1, holes: [gasketInnerPts]
    });
    const gasket = markNamedPart(makeMesh('viewport_gasket', gasketGeo, matGasket));
    gasket.position.set(0, L.winCenterY, L.glassZ);
    animGroup.add(gasket);
    gasketGeo.dispose();

    const glassGeo = makeRoundedBox(L.winW - 0.01, L.winH - 0.01, 0.020, 0.004, 1, 2.0);
    const glassPane = markNamedPart(makeMesh('viewport_glass', glassGeo, matGlass, false));
    glassPane.position.set(0, L.winCenterY, L.glassZ);
    animGroup.add(glassPane);
    glassGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.055, 0.11, 0.010, 1, smooth));
    const sillF = markNamedPart(makeMesh('viewport_sill_f', sillGeo, matMetal));
    sillF.position.set(0, L.winBotY - 0.055, L.wallD * 0.5 + 0.036);
    const sillB = makeMesh('viewport_sill_b', sillGeo, matMetal);
    sillB.position.set(0, L.winBotY - 0.055, -(L.wallD * 0.5 + 0.032));
    animGroup.add(sillF, sillB);
    sillGeo.dispose();

    // Structural Window Style Variations
    if (windowStyle === 'octagonal') {
        const gussetGeo = makeRoundedBox(0.14, 0.052, 0.032, 0.008, 1, smooth);
        const corners = [[-0.44, 0.50, 0.785], [0.44, 0.50, -0.785], [-0.44, -0.50, -0.785], [0.44, -0.50, 0.785]];
        for (let i = 0; i < corners.length; i++) {
            const g = makeMesh(`viewport_corner_gusset_${i + 1}`, gussetGeo, matMetal);
            g.position.set(corners[i][0], L.winCenterY + corners[i][1], 0.194);
            g.rotation.z = corners[i][2];
            animGroup.add(g);
        }
        gussetGeo.dispose();
    } else if (windowStyle === 'dual_bay') {
        const centerMullion = markNamedPart(makeMesh(
            'viewport_mullion_center',
            bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.winH + 0.04, 0.088, 0.010, 1, smooth)),
            matFrame
        ));
        centerMullion.position.set(0, L.winCenterY, L.glassZ);
        const clampGeo = makeRoundedBox(0.12, 0.06, 0.11, 0.008, 1, smooth);
        const clampTop = makeMesh('viewport_mullion_clamp_top', clampGeo, matMetal);
        clampTop.position.set(0, L.winTopY - 0.03, L.glassZ);
        const clampBot = makeMesh('viewport_mullion_clamp_bot', clampGeo, matMetal);
        clampBot.position.set(0, L.winBotY + 0.03, L.glassZ);
        animGroup.add(centerMullion, clampTop, clampBot);
        clampGeo.dispose();
    } else if (windowStyle === 'reinforced_grid') {
        const vBarGeo = makeRoundedBox(0.056, L.winH + 0.02, 0.042, 0.008, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vBar = markNamedPart(makeMesh(`viewport_grid_rib_${tag}`, vBarGeo, matFrame));
            vBar.position.set(sgn * 0.24, L.winCenterY, L.glassZ + 0.022);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();
        const hBar = markNamedPart(makeMesh(
            'viewport_grid_crossbar',
            makeRoundedBox(L.winW + 0.02, 0.058, 0.040, 0.008, 1, smooth),
            matMetal
        ));
        hBar.position.set(0, L.winCenterY, L.glassZ - 0.022);
        animGroup.add(hBar);
    }

    // Dual Prismatic Sliding Armored Blast Shutters (door_l_pivot & door_r_pivot)
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.008, 1, smooth));
    const ribGeo = makeRoundedBox(L.shutterW - 0.06, 0.044, 0.010, 0.004, 1, smooth);
    const lockGeo = makeRoundedBox(0.042, 0.24, 0.014, 0.006, 1, smooth);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.winCenterY, L.shutterZ], {
            role: 'blast_shutter_slide',
            kind: 'prismatic_slide',
            order: 'XYZ',
            axes: ['x'],
            slideAxis: [sgn, 0, 0],
            limitsMeters: { x: sgn > 0 ? [0, L.shutterSlideMax] : [-L.shutterSlideMax, 0] },
            defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `door_${tag}_slide_offset`, {
            pos: [sgn * openAmount * L.shutterSlideMax, 0, 0]
        });

        const leafCenterX = sgn * (L.shutterW * 0.5 + 0.004);
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, leafGeo, matShutter));
        leaf.position.set(leafCenterX, 0, 0);
        shutterOff.add(leaf);

        for (const [ri, ry] of [[1, -0.30], [2, 0.30]]) {
            const rib = makeMesh(`shutter_rib_${tag}_${ri}`, ribGeo, matFrame);
            rib.position.set(leafCenterX, ry, L.shutterD * 0.5 + 0.003);
            shutterOff.add(rib);
        }

        const lockBar = makeMesh(`shutter_lock_${tag}`, lockGeo, matMetal);
        lockBar.position.set(sgn * 0.042, 0, L.shutterD * 0.5 + 0.005);
        shutterOff.add(lockBar);
    }
    leafGeo.dispose();
    ribGeo.dispose();
    lockGeo.dispose();

    // Tier 3: Header Lintel, Stepped Cornice, Corridor Light Strips & Top Cable Trays
    const headerBotY = L.dadoH + shaftH;
    const headerH = L.wallH - L.corniceH - headerBotY;
    if (headerH > 0.04) {
        const header = markNamedPart(makeMesh(
            'wall_header',
            makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matHull
        ));
        header.position.set(0, headerBotY + headerH * 0.5, 0);
        animGroup.add(header);
    }

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matFrame
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lightStripGeo = makeRoundedBox(1.48, 0.032, 0.018, 0.006, 1, smooth);
    for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
        const strip = markNamedPart(makeMesh(`cornice_light_${tag}`, lightStripGeo, matEmissive, false));
        strip.position.set(0, L.wallH - L.corniceH * 0.52, zSign * ((L.wallD + 0.072) * 0.5 + 0.004));
        animGroup.add(strip);
    }
    lightStripGeo.dispose();

    // Top-Down Architectural Detailing (Inset inside x in [-0.96, +0.96])
    const trayRailGeo = makeRoundedBox(1.88, 0.038, 0.044, 0.006, 1, smooth);
    for (const [tag, zPos] of [['f', 0.11], ['b', -0.11]]) {
        const rail = makeMesh(`top_cable_tray_${tag}`, trayRailGeo, matMetal);
        rail.position.set(0, L.wallH + 0.012, zPos);
        animGroup.add(rail);
    }
    trayRailGeo.dispose();
    const topConduit = makeMesh('top_conduit_bar', makeRoundedBox(1.82, 0.026, 0.072, 0.008, 1, smooth), matGasket);
    topConduit.position.set(0, L.wallH + 0.008, 0);
    animGroup.add(topConduit);

    // Back-3/4 Corridor Conduit Pipes & Clamps
    const pipeClampGeo = makeRoundedBox(0.076, 0.048, 0.056, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.88;
        const pipeZ = -(L.wallD * 0.5 + 0.032);
        const pipeGeo = makeTaperedTube(
            [[px, 0.12, pipeZ], [px, L.wallH - L.corniceH, pipeZ]],
            L.rPipe,
            6,
            8
        );
        const pipe = makeMesh(`back_conduit_${tag}`, pipeGeo, matMetal);
        animGroup.add(pipe);
        pipeGeo.dispose();

        for (const [ci, cy] of [[1, 0.65], [2, 2.05]]) {
            const clampMesh = makeMesh(`back_pipe_clamp_${tag}_${ci}`, pipeClampGeo, matGasket);
            clampMesh.position.set(px, cy, pipeZ + 0.014);
            animGroup.add(clampMesh);
        }
    }
    pipeClampGeo.dispose();

    // Optional Bulkhead Diagnostic Telemetry Console & Caution Stencil
    if (hasStatusConsole) {
        const consoleBody = markNamedPart(makeMesh(
            'status_console_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.34, 0.062, 0.012, 1, smooth)),
            matFrame
        ));
        consoleBody.position.set(0.79, 1.44, L.wallD * 0.5 + 0.024);
        animGroup.add(consoleBody);

        mountSurfaceDecal('status_console_screen', consoleBody, matScreenDecal, [0.20, 0.22], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.02],
            parent: animGroup
        });

        const statusLed = makeMesh('status_console_led', makeRoundedBox(0.16, 0.022, 0.016, 0.004, 1, smooth), matEmissive, false);
        statusLed.position.set(0.79, 1.30, L.wallD * 0.5 + 0.056);
        animGroup.add(statusLed);

        const hazardPlate = makeMesh('dado_hazard_plate', makeRoundedBox(0.92, 0.11, 0.014, 0.004, 1, smooth), matFrame);
        hazardPlate.position.set(0, 0.165, L.wallD * 0.5 + 0.010);
        animGroup.add(hazardPlate);

        mountSurfaceDecal('dado_hazard_decal', hazardPlate, matHazardDecal, [0.88, 0.092], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    // Standard Modular 2m Sockets & Interactive Sill Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY - 0.025, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_scifi_window_panel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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