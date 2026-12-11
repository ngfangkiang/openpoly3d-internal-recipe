// Asset: modular_metal_roof_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit | Rig: static_diorama | 2.000m Seamless Grid-Locked Sloped Roof Module
// Primary: Sloped corrugated metal deck + ridge/fascia | Secondary: Steel purlin truss + skylight/vent + gutter | Tertiary: Fasteners + stencil decal

export const meta = {
    id: 'modular_metal_roof_panel',
    name: 'Modular Metal Roof Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'roof', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'roof_mount_ready'],
    sceneTags: ['roof', 'metal', 'modular', 'industrial', 'corrugated', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_slate', options: ['galvanized_slate', 'industrial_rust', 'alpine_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchDeg: { type: 'number', group: 'proportion', default: 24, min: 14, max: 34, step: 5 },
        ribCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        roofFeature: { type: 'select', group: 'structure', default: 'skylight', options: ['skylight', 'exhaust_vent', 'plain'] },
        hasGutter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Skylight Slate Roof',
            values: { colorway: 'galvanized_slate', accentColor: '', roofPitchDeg: 24, ribCount: 7, roofFeature: 'skylight', hasGutter: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Plain Utility Panel',
            values: { colorway: 'galvanized_slate', accentColor: '', roofPitchDeg: 14, ribCount: 5, roofFeature: 'plain', hasGutter: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Vent Industrial',
            values: { colorway: 'industrial_rust', accentColor: '', roofPitchDeg: 34, ribCount: 9, roofFeature: 'exhaust_vent', hasGutter: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lit Skylight',
            values: { colorway: 'galvanized_slate', accentColor: '#FF9E2C', roofPitchDeg: 24, ribCount: 9, roofFeature: 'skylight', hasGutter: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Alpine Vent Cabin Roof',
            values: { colorway: 'alpine_green', accentColor: '#00E5FF', roofPitchDeg: 29, ribCount: 7, roofFeature: 'exhaust_vent', hasGutter: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_corrugated_wall_panel', 'modular_steel_corner_pillar', 'modular_industrial_catwalk_tile', 'modular_roof_ridge_cap_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_slate', 'industrial_rust', 'alpine_green'], 'galvanized_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchDeg = clamp(options.roofPitchDeg, 14, 34, 24);
    const ribCount = clampInt(options.ribCount, 5, 9, 7);
    const roofFeature = pick(options.roofFeature, ['skylight', 'exhaust_vent', 'plain'], 'skylight');
    const hasGutter = options.hasGutter !== undefined ? Boolean(options.hasGutter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchDeg, ribCount, roofFeature, hasGutter, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_slate: {
            panel: '#6E7C8A', trim: '#46505C', frame: '#363D47',
            liner: '#2C313A', hardware: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        industrial_rust: {
            panel: '#8F5138', trim: '#593628', frame: '#3A3E46',
            liner: '#2D2927', hardware: '#C49A52', glass: '#9AC6D8', glow: '#FF9E2C'
        },
        alpine_green: {
            panel: '#3B6E57', trim: '#294A3C', frame: '#363D44',
            liner: '#262E2B', hardware: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchRad = (roofPitchDeg * Math.PI) / 180;
    const panelW = 2.0;
    const panelD = 2.0;
    const baseH = 0.14;
    const riseH = panelD * Math.tan(pitchRad);
    const slopeLen = Math.hypot(panelD, riseH);
    const totalH = baseH + riseH + 0.22;

    const L = strictLayout({
        panelW,
        panelD,
        baseH,
        riseH,
        slopeLen,
        totalH,
        pitchRad,
        deckThick: 0.064,
        linerThick: 0.032,
        ribW: 0.056,
        ribH: 0.046,
        beamH: 0.11,
        beamD: 0.12,
        rafterW: 0.088,
        rafterH: 0.11,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        ribCount,
        hasGutter: hasGutter ? 1 : 0
    });

    const matPanel = makeMat('mat_roof_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.50, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_roof_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matFrame = makeMat('mat_roof_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
        aoYRange: [0, L.totalH]
    });
    const matLiner = makeMat('mat_roof_liner', 'stone_mineral', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_roof_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_roof_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_roof_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E5B24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(16 + i * 24, 16);
            ctx.lineTo(28 + i * 24, 16);
            ctx.lineTo(18 + i * 24, 34);
            ctx.lineTo(6 + i * 24, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('MOD-RF2 // 2.0M', 18, 72, w - 36);
        ctx.fillStyle = '#C9D3DF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('LOAD 4.5kN  SN-04', 18, 104, w - 36);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_panel) matByName.mat_roof_panel.color.set(p.panel);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_frame) matByName.mat_roof_frame.color.set(p.frame);
        if (matByName.mat_roof_liner) matByName.mat_roof_liner.color.set(p.liner);
        if (matByName.mat_roof_hardware) matByName.mat_roof_hardware.color.set(p.hardware);
        if (matByName.mat_roof_glass) matByName.mat_roof_glass.color.set(p.glass);
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_glow, g, 0.18);
            setNightEmissive(matByName.mat_roof_glow, g, 1.45);
        }
    });

    const roofYAtZ = (zVal) => L.baseH + ((L.panelD * 0.5 - zVal) / L.panelD) * L.riseH;

    // 1. Primary Sloped Roof Deck Group
    const roofDeckGroup = makeGroup('roof_deck_group');
    roofDeckGroup.position.set(0, L.baseH + L.riseH * 0.5, 0);
    roofDeckGroup.rotation.set(L.pitchRad, 0, 0);
    animGroup.add(roofDeckGroup);

    const deckSlab = markNamedPart(makeMesh(
        'roof_deck_slab',
        makeRoundedBox(L.panelW, L.deckThick, L.slopeLen, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPanel
    ));
    roofDeckGroup.add(deckSlab);

    const linerSlab = markNamedPart(makeMesh(
        'roof_insulation_liner',
        makeRoundedBox(L.panelW - 0.06, L.linerThick, L.slopeLen - 0.08, 0.008, { segments: 1, smoothness: L.smooth }),
        matLiner
    ));
    linerSlab.position.set(0, -(L.deckThick * 0.5 + L.linerThick * 0.5 - 0.006), 0);
    roofDeckGroup.add(linerSlab);

    // Standing-Seam Corrugated Ribs & Caps (strictly inset inside |x| <= 0.96m)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, L.ribH, L.slopeLen - 0.04, 0.010, { segments: 1, smoothness: L.smooth }));
    const ribCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW * 0.64, 0.018, L.slopeLen - 0.05, 0.006, { segments: 1, smoothness: L.smooth }));
    const ribSpan = 1.76;
    for (let i = 0; i < L.ribCount; i++) {
        const u = L.ribCount > 1 ? i / (L.ribCount - 1) : 0.5;
        const rx = -ribSpan * 0.5 + u * ribSpan;
        const rib = makeMesh(`roof_seam_rib_${i + 1}`, ribGeo, matPanel);
        rib.position.set(rx, L.deckThick * 0.5 + L.ribH * 0.5 - 0.010, 0);
        const cap = makeMesh(`roof_seam_cap_${i + 1}`, ribCapGeo, matTrim);
        cap.position.set(rx, L.deckThick * 0.5 + L.ribH - 0.006, 0);
        roofDeckGroup.add(rib, cap);
    }
    ribGeo.dispose();
    ribCapGeo.dispose();

    // Fastener Hex Rivets along Front Eave & Rear Ridge Seams
    const rBolt = 0.016;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.020, 6);
    for (let i = 0; i < L.ribCount; i++) {
        const u = L.ribCount > 1 ? i / (L.ribCount - 1) : 0.5;
        const rx = -ribSpan * 0.5 + u * ribSpan;
        const boltFront = makeMesh(`rivet_eave_${i + 1}`, boltGeo, matHardware);
        boltFront.position.set(rx, L.deckThick * 0.5 + L.ribH + 0.003, L.slopeLen * 0.5 - 0.14);
        const boltRear = makeMesh(`rivet_ridge_${i + 1}`, boltGeo, matHardware);
        boltRear.position.set(rx, L.deckThick * 0.5 + L.ribH + 0.003, -L.slopeLen * 0.5 + 0.16);
        roofDeckGroup.add(boltFront, boltRear);
    }
    boltGeo.dispose();

    // Seamless Ridge Cap Flashing & Front Fascia Drip Edge (flat X mating faces at x = +-1.000m)
    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, 0.072, 0.24, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    ridgeCap.position.set(0, L.baseH + L.riseH + 0.042, -L.panelD * 0.5 + 0.10);
    animGroup.add(ridgeCap);

    const fasciaTrim = markNamedPart(makeMesh(
        'roof_fascia_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, 0.125, 0.068, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    fasciaTrim.position.set(0, L.baseH - 0.012, L.panelD * 0.5 - 0.028);
    animGroup.add(fasciaTrim);

    // Localized Night-Mode Eave Safety Markers (<= 10% accent budget)
    const markerGeo = makeRoundedBox(0.18, 0.026, 0.022, 0.006, { segments: 1, smoothness: 2.4 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const marker = makeMesh(`eave_marker_${tag}`, markerGeo, matGlow, false);
        marker.position.set(sgn * 0.72, L.baseH - 0.012, L.panelD * 0.5 + 0.010);
        animGroup.add(marker);
    }
    markerGeo.dispose();

    // 2. Underside Steel Purlin Frame & Rear Truss Support (Back-3/4 & Underside Detail)
    const frontBeam = markNamedPart(makeMesh(
        'purlin_beam_front',
        makeRoundedBox(L.panelW, L.beamH, L.beamD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    frontBeam.position.set(0, L.beamH * 0.5, L.panelD * 0.5 - 0.16);
    animGroup.add(frontBeam);

    const rearBaseBeam = markNamedPart(makeMesh(
        'purlin_beam_rear_base',
        makeRoundedBox(L.panelW, L.beamH, L.beamD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    rearBaseBeam.position.set(0, L.beamH * 0.5, -L.panelD * 0.5 + 0.16);
    animGroup.add(rearBaseBeam);

    const rearTopBeam = markNamedPart(makeMesh(
        'purlin_beam_rear_ridge',
        makeRoundedBox(L.panelW, L.beamH, L.beamD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    rearTopBeam.position.set(0, L.baseH + L.riseH - L.beamH * 0.55, -L.panelD * 0.5 + 0.16);
    animGroup.add(rearTopBeam);

    const midPurlin = markNamedPart(makeMesh(
        'purlin_beam_mid',
        makeRoundedBox(L.panelW - 0.08, 0.082, 0.088, 0.008, { segments: 1, smoothness: L.smooth }),
        matFrame
    ));
    midPurlin.position.set(0, -(L.deckThick * 0.5 + L.linerThick + 0.036), 0);
    roofDeckGroup.add(midPurlin);

    const rafterGeo = makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen - 0.18, 0.008, { segments: 1, smoothness: L.smooth });
    const postH = Math.max(0.14, L.riseH + 0.04);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, postH, 0.095, 0.010, { segments: 1, smoothness: L.smooth }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.78;
        const rafter = markNamedPart(makeMesh(`rafter_beam_${tag}`, rafterGeo, matFrame));
        rafter.position.set(rx, -(L.deckThick * 0.5 + L.linerThick + L.rafterH * 0.5 - 0.008), 0);
        roofDeckGroup.add(rafter);

        const post = markNamedPart(makeMesh(`truss_post_${tag}`, postGeo, matFrame));
        post.position.set(rx, L.beamH * 0.5 + postH * 0.5, -L.panelD * 0.5 + 0.16);
        animGroup.add(post);

        const midY = roofYAtZ(0.0) - 0.09;
        makeStrutBetween(
            `truss_brace_${tag}`,
            [rx, L.beamH * 0.7, -L.panelD * 0.5 + 0.18],
            [rx, midY, 0.02],
            [0.026, 0.026],
            matHardware,
            { embed: 0.022, radialSeg: 6, parent: animGroup }
        );
    }
    rafterGeo.dispose();
    postGeo.dispose();

    // 3. Optional Front Rain Gutter & Brackets
    if (hasGutter) {
        const gutterZ = L.panelD * 0.5 + 0.056;
        const gutterY = L.baseH - 0.048;
        const gutterBase = markNamedPart(makeMesh(
            'roof_rain_gutter_base',
            makeRoundedBox(L.panelW, 0.024, 0.105, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        ));
        gutterBase.position.set(0, gutterY - 0.036, gutterZ);

        const gutterLipFront = makeMesh(
            'roof_rain_gutter_lip_front',
            makeRoundedBox(L.panelW, 0.078, 0.020, 0.005, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        );
        gutterLipFront.position.set(0, gutterY - 0.006, gutterZ + 0.044);

        const gutterLipBack = makeMesh(
            'roof_rain_gutter_lip_back',
            makeRoundedBox(L.panelW, 0.078, 0.020, 0.005, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        );
        gutterLipBack.position.set(0, gutterY - 0.006, gutterZ - 0.044);
        animGroup.add(gutterBase, gutterLipFront, gutterLipBack);

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.092, 0.128, 0.006, { segments: 1, smoothness: 2.5 }));
        for (const [bi, bx] of [-0.66, 0.0, 0.66].entries()) {
            const bracket = makeMesh(`gutter_bracket_${bi + 1}`, bracketGeo, matHardware);
            bracket.position.set(bx, gutterY - 0.012, gutterZ - 0.012);
            animGroup.add(bracket);
        }
        bracketGeo.dispose();
    }

    // 4. Configurable Roof Feature Assembly (Skylight / Exhaust Vent / Plain Utility Hatch)
    if (roofFeature === 'skylight') {
        const skyY = L.deckThick * 0.5 + 0.056;
        const skyZ = -0.02;
        const skylightCurb = markNamedPart(makeMesh(
            'skylight_curb',
            makeRecessedPanel(0.86, 0.108, 0.74, 0.068, 0.072, 0.010, { upAxis: '+y' }),
            matTrim
        ));
        skylightCurb.position.set(0, skyY, skyZ);
        roofDeckGroup.add(skylightCurb);

        const skyGlowCore = markNamedPart(makeMesh(
            'skylight_glow_core',
            makeRoundedBox(0.70, 0.016, 0.58, 0.004, { segments: 1, smoothness: 2.2 }),
            matGlow,
            false
        ));
        skyGlowCore.position.set(0, skyY - 0.012, skyZ);
        roofDeckGroup.add(skyGlowCore);

        const skyGlass = markNamedPart(makeMesh(
            'skylight_glass',
            makeRoundedBox(0.72, 0.018, 0.60, 0.004, { segments: 1, smoothness: 2.2 }),
            matGlass,
            false
        ));
        skyGlass.position.set(0, skyY + 0.032, skyZ);
        roofDeckGroup.add(skyGlass);

        const mullionZ = makeMesh('skylight_mullion_z', makeRoundedBox(0.032, 0.024, 0.62, 0.006, 1, 2.4), matHardware);
        mullionZ.position.set(0, skyY + 0.046, skyZ);
        const mullionX = makeMesh('skylight_mullion_x', makeRoundedBox(0.74, 0.020, 0.032, 0.006, 1, 2.4), matHardware);
        mullionX.position.set(0, skyY + 0.038, skyZ);
        roofDeckGroup.add(mullionZ, mullionX);
    } else if (roofFeature === 'exhaust_vent') {
        const ventX = 0.24;
        const ventZ = -0.18;
        const ventBaseY = roofYAtZ(ventZ);
        const ventCurb = markNamedPart(makeMesh(
            'vent_base_curb',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, 0.46, 0.014, { segments: 1, smoothness: L.smooth })),
            matTrim
        ));
        ventCurb.position.set(ventX, ventBaseY + 0.04, ventZ);
        animGroup.add(ventCurb);

        const ventHousing = markNamedPart(makeMesh(
            'vent_louver_housing',
            makeRoundedBox(0.38, 0.22, 0.38, 0.014, { segments: 1, smoothness: L.smooth }),
            matFrame
        ));
        ventHousing.position.set(ventX, ventBaseY + 0.24, ventZ);
        animGroup.add(ventHousing);

        const louverGeo = makeRoundedBox(0.42, 0.022, 0.42, 0.006, { segments: 1, smoothness: 2.4 });
        for (let i = 0; i < 3; i++) {
            const louver = makeMesh(`vent_louver_fin_${i + 1}`, louverGeo, matHardware);
            louver.position.set(ventX, ventBaseY + 0.19 + i * 0.056, ventZ);
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const hoodPts = [[-0.28, 0], [0.28, 0], [0.20, 0.09], [-0.20, 0.09]];
        const ventCap = markNamedPart(makeMesh(
            'vent_rain_hood',
            bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.56, 0.012, { axis: 'z', cornerRadius: 0.012 })),
            matPanel
        ));
        ventCap.position.set(ventX, ventBaseY + 0.34, ventZ);
        animGroup.add(ventCap);

        const ventBeacon = makeMesh('vent_status_beacon', new THREE.CylinderGeometry(0.032, 0.036, 0.048, 8), matGlow, false);
        ventBeacon.position.set(ventX + 0.12, ventBaseY + 0.45, ventZ + 0.14);
        animGroup.add(ventBeacon);

        const junctionBox = markNamedPart(makeMesh(
            'roof_junction_box',
            makeRoundedBox(0.24, 0.088, 0.28, 0.012, { segments: 1, smoothness: L.smooth }),
            matFrame
        ));
        junctionBox.position.set(-0.52, L.deckThick * 0.5 + 0.042, -0.16);
        roofDeckGroup.add(junctionBox);
    } else {
        const hatchPlate = markNamedPart(makeMesh(
            'roof_inspection_hatch',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.052, 0.52, 0.012, { segments: 1, smoothness: L.smooth })),
            matTrim
        ));
        hatchPlate.position.set(0, L.deckThick * 0.5 + 0.034, -0.08);
        roofDeckGroup.add(hatchPlate);

        const lugGeo = makeRoundedBox(0.044, 0.068, 0.092, 0.010, { segments: 1, smoothness: 2.4 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lug = makeMesh(`roof_lift_lug_${tag}`, lugGeo, matHardware);
            lug.position.set(sgn * 0.54, L.deckThick * 0.5 + 0.044, -0.34);
            roofDeckGroup.add(lug);
        }
        lugGeo.dispose();
    }

    // Dedicated Unobstructed ID Plate + Stencil Decal
    const idPlate = markNamedPart(makeMesh(
        'roof_id_plate',
        makeRoundedBox(0.38, 0.022, 0.20, 0.006, { segments: 1, smoothness: 2.3 }),
        matFrame
    ));
    idPlate.position.set(-0.56, L.deckThick * 0.5 + 0.038, L.slopeLen * 0.5 - 0.34);
    roofDeckGroup.add(idPlate);

    mountSurfaceDecal('roof_stencil_decal', idPlate, matStencilDecal, [0.34, 0.17], {
        face: '+y', surfaceOffset: 0.0045, parent: roofDeckGroup
    });

    // 5. Modular Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, roofYAtZ(0) + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + L.riseH * 0.5 + 0.03, 0],
        rot: [L.pitchRad, 0, 0],
        halfExtents: [1.0, 0.085, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addAutoCollider([frontBeam, rearBaseBeam], {
        name: 'col_roof_frame_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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