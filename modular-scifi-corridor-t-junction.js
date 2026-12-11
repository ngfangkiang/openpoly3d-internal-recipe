// Asset: modular_scifi_corridor_t_junction | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2m x 2m grid-locked sci-fi corridor T-junction with 3-tier bulkheads, recessed deck grates,
// chamfered portal arches, toggleable ceiling truss, conduit variants, and localized night-mode LEDs.

export const meta = {
    id: 'modular_scifi_corridor_t_junction',
    name: 'Modular Sci-Fi Corridor T-Junction',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_corridor', 't_junction_branch', 'tiling_wall'],
    sceneTags: ['scifi', 'corridor', 't-junction', 'modular', 'bulkhead', 'station', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'quarantine_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCeilingDeck: { type: 'boolean', group: 'structure', default: true },
        conduitStyle: { type: 'select', group: 'structure', default: 'overhead_pipes', options: ['overhead_pipes', 'wall_cables', 'minimal'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Station T-Junction',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasCeilingDeck: true, conduitStyle: 'overhead_pipes', nightMode: false }
        },
        compact_min: {
            label: 'Low Cutaway Minimal',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasCeilingDeck: false, conduitStyle: 'minimal', nightMode: false }
        },
        grand_max: {
            label: 'Tall Industrial Mainline',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.4, hasCeilingDeck: true, conduitStyle: 'overhead_pipes', nightMode: false }
        },
        night_or_state: {
            label: 'Night Emergency Corridor',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasCeilingDeck: true, conduitStyle: 'wall_cables', nightMode: true }
        },
        alt_silhouette: {
            label: 'Quarantine Cutaway Conduit',
            values: { colorway: 'quarantine_amber', accentColor: '#FF9E2C', wallHeight: 3.2, hasCeilingDeck: false, conduitStyle: 'wall_cables', nightMode: false }
        }
    },
    relatedAssets: [
        'modular_scifi_corridor_straight',
        'modular_scifi_corridor_corner_90',
        'modular_scifi_bulkhead_airlock',
        'modular_scifi_corridor_cross_4way'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'quarantine_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasCeilingDeck = options.hasCeilingDeck !== undefined ? Boolean(options.hasCeilingDeck) : true;
    const conduitStyle = pick(options.conduitStyle, ['overhead_pipes', 'wall_cables', 'minimal'], 'overhead_pipes');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCeilingDeck, conduitStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#D8E0E8',
            trim: '#4A5564',
            floor: '#373F4A',
            metal: '#9BA8B6',
            glass: '#8FD3F4',
            emissive: '#00E5FF',
            hazard: '#E8A838'
        },
        industrial_slate: {
            hull: '#687382',
            trim: '#3D4450',
            floor: '#2C313A',
            metal: '#8A96A4',
            glass: '#7CC6EA',
            emissive: '#00E5FF',
            hazard: '#E0922C'
        },
        quarantine_amber: {
            hull: '#C4B79E',
            trim: '#4A463E',
            floor: '#34363C',
            metal: '#8E949C',
            glass: '#9CD8D0',
            emissive: '#FF9E2C',
            hazard: '#D97B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        floorH: 0.14,
        dadoH: 0.44,
        corniceH: 0.24,
        ceilingH: 0.14,
        wallThick: 0.24,
        cornerSize: 0.26,
        backWallZ: -0.86,
        frontCornerZ: 0.87,
        portalHeaderH: 0.34,
        smooth: roleProfile.smoothness || 2.4,
        bevelSeg: roleProfile.bevelSegments || 2,
        rPipe: 0.042,
        rCable: 0.024,
        rBolt: 0.016,
        rValve: 0.068
    });

    const matHull = makeMat('mat_corridor_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.56,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corridor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matFloor = makeMat('mat_corridor_floor', 'stone_mineral', {
        color: pal.floor,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'knurled_grip',
        weathering: 'subtle'
    });
    const matMetal = makeMat('mat_corridor_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_corridor_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_corridor_emissive', 'emissive_core', {
        color: emissiveHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emissiveHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_corridor_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillStyle = '#1E252E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx + 4, h * 0.16);
            ctx.lineTo(sx - 16, h * 0.16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = emissiveHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, h * 0.22, w - 20, h * 0.70);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // T-JCT', w * 0.5, h * 0.48, w - 48);
        ctx.fillStyle = emissiveHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('<-- BAY A   |   BAY B -->', w * 0.5, h * 0.76, w - 48);
    }, {
        width: 512,
        height: 256,
        roughness: 0.36,
        metalness: 0.08,
        transparent: false,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matFloorDecal = makeCanvasDecal('mat_corridor_floor_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JCT-04', w * 0.5, h * 0.36, w - 72);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.36, h * 0.62);
        ctx.lineTo(w * 0.64, h * 0.62);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.78,
        metalness: 0.04,
        alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const em = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_corridor_hull) matByName.mat_corridor_hull.color.set(p.hull);
        if (matByName.mat_corridor_trim) matByName.mat_corridor_trim.color.set(p.trim);
        if (matByName.mat_corridor_floor) matByName.mat_corridor_floor.color.set(p.floor);
        if (matByName.mat_corridor_metal) matByName.mat_corridor_metal.color.set(p.metal);
        if (matByName.mat_corridor_glass) matByName.mat_corridor_glass.color.set(p.glass);
        if (matByName.mat_corridor_emissive) {
            matByName.mat_corridor_emissive.color.set(em);
            setDayEmissive(matByName.mat_corridor_emissive, em, 0.35);
            setNightEmissive(matByName.mat_corridor_emissive, em, 1.65);
        }
        if (matByName.mat_corridor_sign_decal) {
            setDayEmissive(matByName.mat_corridor_sign_decal, em, 0.12);
            setNightEmissive(matByName.mat_corridor_sign_decal, em, 0.55);
        }
    });

    // 1. Primary Floor Deck (2.000m x 2.000m exact flat mating faces)
    const floorBase = markNamedPart(makeMesh(
        'corridor_floor_base',
        makeRoundedBox(L.tileW, L.floorH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matFloor
    ));
    floorBase.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorBase);

    const centralDeckPad = markNamedPart(makeMesh(
        'corridor_center_deck_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.016, 0.92, 0.006, 1, L.smooth)),
        matTrim
    ));
    centralDeckPad.position.set(0, L.floorH + 0.008, 0.08);
    animGroup.add(centralDeckPad);
    mountSurfaceDecal('corridor_floor_stencil', centralDeckPad, matFloorDecal, [0.58, 0.58], {
        face: '+y',
        surfaceOffset: 0.0045
    });

    const grateBarGeo = makeRoundedBox(0.36, 0.014, 0.048, 0.004, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const grateFrame = makeMesh(
            `floor_grate_frame_${tag}`,
            makeRoundedBox(0.42, 0.012, 0.68, 0.005, 1, L.smooth),
            matTrim
        );
        grateFrame.position.set(sgn * 0.74, L.floorH + 0.006, 0.08);
        animGroup.add(grateFrame);

        for (let gi = 0; gi < 4; gi++) {
            const gz = -0.15 + gi * 0.15;
            const slat = makeMesh(`floor_grate_slat_${tag}_${gi + 1}`, grateBarGeo, matMetal);
            slat.position.set(sgn * 0.74, L.floorH + 0.015, 0.08 + gz);
            animGroup.add(slat);
        }
    }
    grateBarGeo.dispose();

    const stemGrateFrame = makeMesh(
        'floor_grate_frame_front',
        makeRoundedBox(0.68, 0.012, 0.34, 0.005, 1, L.smooth),
        matTrim
    );
    stemGrateFrame.position.set(0, L.floorH + 0.006, 0.78);
    animGroup.add(stemGrateFrame);

    const stemSlatGeo = makeRoundedBox(0.048, 0.014, 0.28, 0.004, 1, L.smooth);
    for (let si = 0; si < 4; si++) {
        const sx = -0.225 + si * 0.15;
        const slat = makeMesh(`floor_grate_slat_front_${si + 1}`, stemSlatGeo, matMetal);
        slat.position.set(sx, L.floorH + 0.015, 0.78);
        animGroup.add(slat);
    }
    stemSlatGeo.dispose();

    const stripXGeo = makeRoundedBox(1.86, 0.010, 0.028, 0.004, 1, 2.2);
    const floorLedBack = makeMesh('floor_led_strip_back', stripXGeo, matEmissive, false);
    floorLedBack.position.set(0, L.floorH + 0.005, -0.58);
    animGroup.add(floorLedBack);
    stripXGeo.dispose();

    const stripZGeo = makeRoundedBox(0.028, 0.010, 0.42, 0.004, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const strip = makeMesh(`floor_led_strip_stem_${tag}`, stripZGeo, matEmissive, false);
        strip.position.set(sgn * 0.56, L.floorH + 0.005, 0.74);
        animGroup.add(strip);
    }
    stripZGeo.dispose();

    // 2. Back Bulkhead Wall (3-Tier Architecture: Dado + Main Shaft + Cornice, flush at x = +-1.000m)
    const wallShaftH = L.wallH - L.floorH - L.corniceH;
    const backWallShaft = markNamedPart(makeMesh(
        'back_bulkhead_shaft',
        makeRoundedBox(L.tileW, wallShaftH, L.wallThick, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matHull
    ));
    backWallShaft.position.set(0, L.floorH + wallShaftH * 0.5, L.backWallZ);
    animGroup.add(backWallShaft);

    const backWallMatingRim = makeMesh(
        'back_bulkhead_outer_frame',
        makeRoundedBox(L.tileW, L.wallH - L.floorH, 0.04, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    );
    backWallMatingRim.position.set(0, L.floorH + (L.wallH - L.floorH) * 0.5, -0.98);
    animGroup.add(backWallMatingRim);

    const backDado = markNamedPart(makeMesh(
        'back_bulkhead_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.008, L.dadoH, 0.056, 0.012, 1, L.smooth)),
        matTrim
    ));
    backDado.position.set(0, L.floorH + L.dadoH * 0.5, L.backWallZ + L.wallThick * 0.5 + 0.024);
    animGroup.add(backDado);

    const backCornice = markNamedPart(makeMesh(
        'back_bulkhead_cornice',
        makeRoundedBox(L.tileW, L.corniceH, L.wallThick + 0.06, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    backCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.backWallZ + 0.01);
    animGroup.add(backCornice);

    // Interior Back Wall Recessed Diagnostic Console & Signage
    const alcoveY = L.floorH + L.dadoH + 0.72;
    const backAlcove = markNamedPart(makeMesh(
        'back_wall_console_alcove',
        makeRecessedPanel(0.92, 0.82, 0.09, 0.065, 0.055, 0.010, { face: '+z' }),
        matTrim
    ));
    backAlcove.position.set(0, alcoveY, L.backWallZ + L.wallThick * 0.5 + 0.042);
    animGroup.add(backAlcove);

    const viewportGlass = makeMesh(
        'back_wall_console_glass',
        makeRoundedBox(0.76, 0.30, 0.014, 0.004, 1, 2.2),
        matGlass,
        false
    );
    viewportGlass.position.set(0, alcoveY - 0.14, L.backWallZ + L.wallThick * 0.5 + 0.055);
    animGroup.add(viewportGlass);

    const consoleLedBar = makeMesh(
        'back_wall_status_led',
        makeRoundedBox(0.68, 0.032, 0.016, 0.006, 1, 2.2),
        matEmissive,
        false
    );
    consoleLedBar.position.set(0, alcoveY - 0.34, L.backWallZ + L.wallThick * 0.5 + 0.058);
    animGroup.add(consoleLedBar);

    const signPlate = markNamedPart(makeMesh(
        'back_wall_sign_plate',
        makeRoundedBox(0.78, 0.36, 0.024, 0.008, 1, L.smooth),
        matTrim
    ));
    signPlate.position.set(0, alcoveY + 0.62, L.backWallZ + L.wallThick * 0.5 + 0.014);
    animGroup.add(signPlate);
    mountSurfaceDecal('back_wall_sector_sign', signPlate, matSignDecal, [0.72, 0.32], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Sculpted Interior Structural Ribs flanking back wall
    const ribPts = [
        [0, 0],
        [0.09, 0],
        [0.09, 0.35],
        [0.055, 0.52],
        [0.055, wallShaftH - 0.32],
        [0.095, wallShaftH - 0.12],
        [0.095, wallShaftH],
        [0, wallShaftH]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.12, 0.010, { axis: 'x', cornerRadius: 0.012 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const rib = markNamedPart(makeMesh(`back_wall_rib_${tag}`, ribGeo, matTrim));
        rib.position.set(sgn * 0.66, L.floorH, L.backWallZ + L.wallThick * 0.5 - 0.005);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Exterior (-Z) Back Bulkhead Armor Detailing (back_34 view polish, strictly inside z >= -0.996m)
    const extBay = markNamedPart(makeMesh(
        'back_exterior_armor_bay',
        makeRecessedPanel(1.18, 1.24, 0.036, 0.08, 0.022, 0.008, { face: '-z' }),
        matHull
    ));
    extBay.position.set(0, L.floorH + wallShaftH * 0.52, -0.976);
    animGroup.add(extBay);

    const extRibGeo = makeRoundedBox(0.08, wallShaftH - 0.18, 0.028, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const extRib = makeMesh(`back_exterior_rib_${tag}`, extRibGeo, matMetal);
        extRib.position.set(sgn * 0.74, L.floorH + wallShaftH * 0.5, -0.980);
        animGroup.add(extRib);
    }
    extRibGeo.dispose();

    // 3. Front-Left & Front-Right Corner Pillars (framing the +Z T-stem opening)
    const cornerH = L.wallH - L.floorH;
    const cornerGeo = makeRoundedBox(L.cornerSize, cornerH, L.cornerSize, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const cornerDadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize + 0.02, L.dadoH, L.cornerSize + 0.02, 0.010, 1, L.smooth));
    const cornerLedGeo = makeRoundedBox(0.026, cornerH * 0.52, 0.026, 0.006, 1, 2.2);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 8);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const cx = sgn * (L.tileW * 0.5 - L.cornerSize * 0.5);
        const pillar = markNamedPart(makeMesh(`front_corner_pillar_${tag}`, cornerGeo, matHull));
        pillar.position.set(cx, L.floorH + cornerH * 0.5, L.frontCornerZ);
        animGroup.add(pillar);

        const cDado = makeMesh(`front_corner_dado_${tag}`, cornerDadoGeo, matTrim);
        cDado.position.set(sgn * (L.tileW * 0.5 - L.cornerSize * 0.5 - 0.012), L.floorH + L.dadoH * 0.5, L.frontCornerZ - 0.012);
        animGroup.add(cDado);

        const cLed = makeMesh(`front_corner_led_${tag}`, cornerLedGeo, matEmissive, false);
        cLed.position.set(sgn * (L.tileW * 0.5 - L.cornerSize - 0.006), L.floorH + cornerH * 0.46, L.frontCornerZ - L.cornerSize * 0.5 + 0.012);
        animGroup.add(cLed);

        for (const [bi, by] of [[1, 0.85], [2, 1.95]]) {
            const bolt = makeMesh(`corner_bolt_${tag}_${bi}`, boltGeo, matMetal);
            bolt.position.set(cx, by, L.frontCornerZ + L.cornerSize * 0.5 - 0.012);
            animGroup.add(bolt);
        }
    }
    cornerGeo.dispose();
    cornerDadoGeo.dispose();
    cornerLedGeo.dispose();
    boltGeo.dispose();

    // 4. Three Chamfered Sci-Fi Portal Arch Headers (-X, +X, +Z)
    const archSpanZ = L.tileD - L.wallThick - L.cornerSize;
    const archCenterZ = (L.backWallZ + L.wallThick * 0.5 + (L.frontCornerZ - L.cornerSize * 0.5)) * 0.5;
    const sideArchPts = [
        [-archSpanZ * 0.5, 0],
        [-archSpanZ * 0.5, -0.26],
        [-archSpanZ * 0.5 + 0.24, -0.02],
        [archSpanZ * 0.5 - 0.24, -0.02],
        [archSpanZ * 0.5, -0.26],
        [archSpanZ * 0.5, 0],
        [archSpanZ * 0.5, L.portalHeaderH],
        [-archSpanZ * 0.5, L.portalHeaderH]
    ];
    const sideArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideArchPts, 0.18, 0.008, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const arch = markNamedPart(makeMesh(`portal_arch_${tag}`, sideArchGeo, matTrim));
        arch.position.set(sgn * (L.tileW * 0.5 - 0.095), L.wallH - L.portalHeaderH, archCenterZ);
        animGroup.add(arch);
    }
    sideArchGeo.dispose();

    const frontSpanX = L.tileW - L.cornerSize * 2;
    const frontArchPts = [
        [-frontSpanX * 0.5, 0],
        [-frontSpanX * 0.5, -0.26],
        [-frontSpanX * 0.5 + 0.24, -0.02],
        [frontSpanX * 0.5 - 0.24, -0.02],
        [frontSpanX * 0.5, -0.26],
        [frontSpanX * 0.5, 0],
        [frontSpanX * 0.5, L.portalHeaderH],
        [-frontSpanX * 0.5, L.portalHeaderH]
    ];
    const frontArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontArchPts, 0.18, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    const frontArch = markNamedPart(makeMesh('portal_arch_front', frontArchGeo, matTrim));
    frontArch.position.set(0, L.wallH - L.portalHeaderH, L.tileD * 0.5 - 0.095);
    animGroup.add(frontArch);
    frontArchGeo.dispose();

    // 5. Conditional Overhead Ceiling Deck & Roof Utility Module (hasCeilingDeck)
    if (hasCeilingDeck) {
        const ceilingSlab = markNamedPart(makeMesh(
            'corridor_ceiling_deck',
            makeRoundedBox(L.tileW, L.ceilingH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
            matHull
        ));
        ceilingSlab.position.set(0, L.wallH - L.ceilingH * 0.5, 0);
        animGroup.add(ceilingSlab);

        const roofVentHousing = markNamedPart(makeMesh(
            'roof_vent_housing',
            makeRecessedPanel(1.06, 0.075, 1.06, 0.11, 0.045, 0.008, { face: '+y' }),
            matTrim
        ));
        roofVentHousing.position.set(0, L.wallH - 0.036, 0.06);
        animGroup.add(roofVentHousing);

        const louverGeo = makeRoundedBox(0.76, 0.016, 0.08, 0.004, 1, L.smooth);
        for (let li = 0; li < 4; li++) {
            const lz = -0.27 + li * 0.18;
            const louver = makeMesh(`roof_vent_louver_${li + 1}`, louverGeo, matMetal);
            louver.position.set(0, L.wallH - 0.022, 0.06 + lz);
            louver.rotation.x = 0.24;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const ceilingLightBar = makeMesh(
            'ceiling_light_strip',
            makeRoundedBox(1.12, 0.022, 0.10, 0.006, 1, 2.2),
            matEmissive,
            false
        );
        ceilingLightBar.position.set(0, L.wallH - L.ceilingH - 0.010, 0.04);
        animGroup.add(ceilingLightBar);
    } else {
        const cutawayCapGeo = makeRoundedBox(L.tileW - 0.012, 0.036, L.wallThick + 0.04, 0.008, 1, L.smooth);
        const backTopCap = markNamedPart(makeMesh('cutaway_wall_cap_back', cutawayCapGeo, matMetal));
        backTopCap.position.set(0, L.wallH - 0.018, L.backWallZ);
        animGroup.add(backTopCap);
        cutawayCapGeo.dispose();
    }

    // 6. Conditional Conduit & Utility Structure (conduitStyle)
    if (conduitStyle === 'overhead_pipes') {
        const pipeY = L.wallH - L.corniceH - 0.14;
        const pipeZ = L.backWallZ + L.wallThick * 0.5 + 0.095;
        const mainPipeGeo = makeTaperedTube([[-0.98, pipeY, pipeZ], [0, pipeY, pipeZ], [0.98, pipeY, pipeZ]], L.rPipe, 12, 10);
        const upperPipe = markNamedPart(makeMesh('overhead_coolant_pipe_main', mainPipeGeo, matMetal));
        animGroup.add(upperPipe);
        mainPipeGeo.dispose();

        const subPipeGeo = makeTaperedTube([[-0.98, pipeY - 0.11, pipeZ - 0.02], [0.98, pipeY - 0.11, pipeZ - 0.02]], L.rPipe * 0.72, 10, 8);
        const lowerPipe = makeMesh('overhead_coolant_pipe_sub', subPipeGeo, matTrim);
        animGroup.add(lowerPipe);
        subPipeGeo.dispose();

        const collarGeo = new THREE.CylinderGeometry(L.rPipe * 1.38, L.rPipe * 1.38, 0.048, 10);
        collarGeo.rotateZ(Math.PI * 0.5);
        for (const [ci, cx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const collar = makeMesh(`pipe_flange_collar_${ci}`, collarGeo, matTrim);
            collar.position.set(cx, pipeY, pipeZ);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        const valveRing = makeMesh('pipe_pressure_valve', new THREE.TorusGeometry(L.rValve, 0.012, 6, 12), matMetal);
        valveRing.position.set(0.42, pipeY - 0.11, pipeZ + 0.048);
        animGroup.add(valveRing);
    } else if (conduitStyle === 'wall_cables') {
        const cableY = L.floorH + L.dadoH + 0.08;
        const cableZ = L.backWallZ + L.wallThick * 0.5 + 0.056;
        for (const [ci, dy] of [[1, 0], [2, 0.07]]) {
            const cGeo = makeTaperedTube([
                [-0.96, cableY + dy, cableZ],
                [-0.45, cableY + dy - 0.02, cableZ + 0.012],
                [0.45, cableY + dy - 0.02, cableZ + 0.012],
                [0.96, cableY + dy, cableZ]
            ], L.rCable, 16, 8);
            const cable = markNamedPart(makeMesh(`wall_power_cable_${ci}`, cGeo, ci === 1 ? matTrim : matMetal));
            animGroup.add(cable);
            cGeo.dispose();
        }

        const jBox = markNamedPart(makeMesh(
            'wall_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.34, 0.095, 0.012, 1, L.smooth)),
            matTrim
        ));
        jBox.position.set(-0.56, L.floorH + L.dadoH + 0.52, L.backWallZ + L.wallThick * 0.5 + 0.045);
        animGroup.add(jBox);

        const jBoxLed = makeMesh('wall_junction_box_led', makeRoundedBox(0.12, 0.026, 0.016, 0.005, 1, 2.2), matEmissive, false);
        jBoxLed.position.set(-0.56, L.floorH + L.dadoH + 0.61, L.backWallZ + L.wallThick * 0.5 + 0.095);
        animGroup.add(jBoxLed);
    } else {
        const trimRailGeo = makeRoundedBox(1.88, 0.038, 0.026, 0.008, 1, L.smooth);
        const minimalRail = markNamedPart(makeMesh('minimal_reveal_rail', trimRailGeo, matMetal));
        minimalRail.position.set(0, L.wallH - L.corniceH - 0.10, L.backWallZ + L.wallThick * 0.5 + 0.010);
        animGroup.add(minimalRail);
        trimRailGeo.dispose();
    }

    // 7. Modular Snap Sockets & Walkable Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('wall_mount', animGroup, [0, alcoveY, L.backWallZ + L.wallThick * 0.5 + 0.088], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_floor_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0],
        halfExtents: [1.0, L.floorH * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_back_bulkhead',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH + (L.wallH - L.floorH) * 0.5, -0.87],
        halfExtents: [1.0, (L.wallH - L.floorH) * 0.5, 0.13],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corner_pillar_l',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.tileW * 0.5 - L.cornerSize * 0.5), L.floorH + cornerH * 0.5, L.frontCornerZ],
        halfExtents: [L.cornerSize * 0.5, cornerH * 0.5, L.cornerSize * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corner_pillar_r',
        type: 'box',
        parentNode: animGroup,
        center: [L.tileW * 0.5 - L.cornerSize * 0.5, L.floorH + cornerH * 0.5, L.frontCornerZ],
        halfExtents: [L.cornerSize * 0.5, cornerH * 0.5, L.cornerSize * 0.5],
        layer: 'architecture'
    });
    if (hasCeilingDeck) {
        addCollider({
            name: 'col_ceiling_deck',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.wallH - L.ceilingH * 0.5, 0],
            halfExtents: [1.0, L.ceilingH * 0.5, 1.0],
            layer: 'architecture'
        });
    }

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