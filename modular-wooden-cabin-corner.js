// Asset: modular_wooden_cabin_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.0m Grid-Locked Interlocking Log Cabin Corner

export const meta = {
    id: 'modular_wooden_cabin_corner',
    name: 'Modular Wooden Cabin Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_module'],
    sceneTags: ['cabin', 'wood', 'log', 'corner', 'modular', 'village', 'cozy', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_lodge', options: ['pine_lodge', 'cedar_nordic', 'weathered_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        logRows: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'timber_eaves', options: ['timber_eaves', 'flat_parapet', 'snow_eaves'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Pine Lodge Corner',
            values: { colorway: 'pine_lodge', accentColor: '', wallHeight: 3.0, logRows: 8, topTrimStyle: 'timber_eaves', hasCornerLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Stockade Corner',
            values: { colorway: 'pine_lodge', accentColor: '', wallHeight: 2.6, logRows: 6, topTrimStyle: 'flat_parapet', hasCornerLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cedar Lodge Corner',
            values: { colorway: 'cedar_nordic', accentColor: '', wallHeight: 3.4, logRows: 10, topTrimStyle: 'timber_eaves', hasCornerLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Snowy Cabin Night',
            values: { colorway: 'pine_lodge', accentColor: '#FF9E2C', wallHeight: 3.0, logRows: 8, topTrimStyle: 'snow_eaves', hasCornerLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Birch Parapet Corner',
            values: { colorway: 'weathered_birch', accentColor: '#FFB84D', wallHeight: 3.2, logRows: 7, topTrimStyle: 'flat_parapet', hasCornerLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_cabin_wall', 'modular_wooden_cabin_doorway', 'modular_wooden_cabin_window', 'modular_wooden_cabin_roof_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_lodge', 'cedar_nordic', 'weathered_birch'], 'pine_lodge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const logRows = clampInt(options.logRows, 6, 10, 8);
    const topTrimStyle = pick(options.topTrimStyle, ['timber_eaves', 'flat_parapet', 'snow_eaves'], 'timber_eaves');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, logRows, topTrimStyle, hasCornerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_lodge: {
            log: '#9C6B3F', timber: '#664022', chink: '#D9CDB8', stone: '#757D88',
            shingle: '#5A3A28', iron: '#353C46', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', snow: '#EEF5FB'
        },
        cedar_nordic: {
            log: '#8C4E32', timber: '#4E2C1B', chink: '#CFC2AC', stone: '#68707A',
            shingle: '#463128', iron: '#2F353E', brass: '#D8A64E', glass: '#89CCE8', glow: '#FF9A2E', snow: '#EDF4FA'
        },
        weathered_birch: {
            log: '#B09878', timber: '#6F5B44', chink: '#E2DACB', stone: '#7E848C',
            shingle: '#5B534A', iron: '#3C424B', brass: '#C99B49', glass: '#95D6F0', glow: '#FFB84D', snow: '#F0F6FC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_lodge;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const corniceH = topTrimStyle === 'flat_parapet' ? 0.24 : 0.30;
    const logZoneH = wallHeight - dadoH - corniceH;
    const logStep = logZoneH / logRows;
    const rLog = clamp(logStep * 0.56, 0.085, 0.145, 0.11);

    const L = strictLayout({
        wallW: 2.0,
        wallD: 2.0,
        wallH: wallHeight,
        wingCenter: 0.72,
        wallThick: 0.32,
        dadoH,
        corniceH,
        logZoneH,
        logRows,
        logStep,
        rLog,
        smooth: roleProfile.smoothness || 2.45,
        winCenterX: -0.22,
        winCenterY: dadoH + logZoneH * 0.52,
        winW: 0.74,
        winH: clamp(logZoneH * 0.42, 0.72, 0.96, 0.84)
    });

    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matChink = makeMat('mat_cabin_chink', 'secondary_trim', {
        color: pal.chink, roughness: 0.86, metalness: 0.01, aoYRange: [0, L.wallH]
    });
    const matLog = makeMat('mat_cabin_log', 'wood_natural', {
        color: pal.log, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTimber = makeMat('mat_cabin_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.03, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'wood'
    });
    const matShingle = makeMat('mat_cabin_shingle', 'primary_surface', {
        color: pal.shingle, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles'
    });
    const matSnow = makeMat('mat_cabin_snow', 'cloth_accent', {
        color: pal.snow, roughness: 0.89, metalness: 0.01
    });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cabin_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#52341D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E8D5B0';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.62, 92);
        ctx.lineTo(w * 0.38, 92);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.48, 92, w * 0.04, 24);
        ctx.fillStyle = '#F5E8CC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PINE RIDGE', w * 0.5, h * 0.62, w - 48);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('CABIN NO. 04', w * 0.5, h * 0.82, w - 48);
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_lodge;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_timber) matByName.mat_cabin_timber.color.set(p.timber);
        if (matByName.mat_cabin_chink) matByName.mat_cabin_chink.color.set(p.chink);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_shingle) matByName.mat_cabin_shingle.color.set(p.shingle);
        if (matByName.mat_cabin_snow) matByName.mat_cabin_snow.color.set(p.snow);
        if (matByName.mat_cabin_iron) matByName.mat_cabin_iron.color.set(p.iron);
        if (matByName.mat_cabin_brass) matByName.mat_cabin_brass.color.set(p.brass);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_glow, g, 0.22);
            setNightEmissive(matByName.mat_cabin_glow, g, 1.55);
        }
    });

    // 1. Stone Foundation Plinth (non-overlapping L-segments, flush at x=-1.0 & z=-1.0)
    const foundXLen = 1.54;
    const foundX = markNamedPart(makeMesh(
        'foundation_wing_x',
        makeRoundedBox(foundXLen, L.dadoH, 0.36, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    foundX.position.set(-1.0 + foundXLen * 0.5, L.dadoH * 0.5, L.wingCenter);
    animGroup.add(foundX);

    const foundZLen = 1.54;
    const foundZ = markNamedPart(makeMesh(
        'foundation_wing_z',
        makeRoundedBox(0.36, L.dadoH, foundZLen, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    foundZ.position.set(L.wingCenter, L.dadoH * 0.5, -1.0 + foundZLen * 0.5);
    animGroup.add(foundZ);

    const cornerPlinthW = 0.41;
    const foundCorner = markNamedPart(makeMesh(
        'foundation_corner_pier',
        bakeConvexEdgeHighlight(makeRoundedBox(cornerPlinthW, L.dadoH + 0.02, cornerPlinthW, 0.014, 1, L.smooth)),
        matStone
    ));
    foundCorner.position.set(0.745, (L.dadoH + 0.02) * 0.5, 0.745);
    animGroup.add(foundCorner);

    // Sculpted foundation quoins & sill cap
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, 0.032, 0.008, 1, 2.4));
    const quoinPlacements = [
        [0.86, 0.13, 0.954, 0],
        [0.64, 0.30, 0.954, 0],
        [0.954, 0.13, 0.64, Math.PI * 0.5],
        [0.954, 0.30, 0.86, Math.PI * 0.5]
    ];
    for (let i = 0; i < quoinPlacements.length; i++) {
        const qp = quoinPlacements[i];
        const q = makeMesh(`foundation_quoin_${i + 1}`, quoinGeo, matStone);
        q.position.set(qp[0], qp[1], qp[2]);
        q.rotation.y = qp[3];
        animGroup.add(q);
    }
    quoinGeo.dispose();

    const sillCapX = makeMesh(
        'foundation_sill_x',
        makeRoundedBox(1.52, 0.042, 0.39, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTimber
    );
    sillCapX.position.set(-1.0 + 0.76, L.dadoH + 0.012, L.wingCenter);
    animGroup.add(sillCapX);

    const sillCapZ = makeMesh(
        'foundation_sill_z',
        makeRoundedBox(0.39, 0.042, 1.52, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTimber
    );
    sillCapZ.position.set(L.wingCenter, L.dadoH + 0.012, -1.0 + 0.76);
    animGroup.add(sillCapZ);

    // 2. Watertight Inset Chinking Cores (non-overlapping butt joints)
    const chinkH = L.logZoneH;
    const chinkMidY = L.dadoH + chinkH * 0.5;
    const chinkXLen = 1.58;
    const chinkCoreX = markNamedPart(makeMesh(
        'chinking_core_x',
        makeRoundedBox(chinkXLen, chinkH, 0.22, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matChink
    ));
    chinkCoreX.position.set(-1.0 + chinkXLen * 0.5, chinkMidY, L.wingCenter);
    animGroup.add(chinkCoreX);

    const chinkZLen = 1.58;
    const chinkCoreZ = markNamedPart(makeMesh(
        'chinking_core_z',
        makeRoundedBox(0.22, chinkH, chinkZLen, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matChink
    ));
    chinkCoreZ.position.set(L.wingCenter, chinkMidY, -1.0 + chinkZLen * 0.5);
    animGroup.add(chinkCoreZ);

    const chinkCorner = makeMesh(
        'chinking_core_corner',
        makeRoundedBox(0.24, chinkH, 0.24, 0.006, 1, 2.6),
        matChink
    );
    chinkCorner.position.set(0.71, chinkMidY, 0.71);
    animGroup.add(chinkCorner);

    // 3. Interlocking Saddle-Notched Round Cabin Logs (flush at -1.000, notched tails at +0.996)
    const logLen = 1.996;
    const halfLogLen = logLen * 0.5;
    const logRadialSeg = lodSeg(10, 6);
    const buildLogGeo = (rVal) => makeLatheProfile([
        [0, -halfLogLen],
        [rVal, -halfLogLen],
        [rVal, halfLogLen - 0.022],
        [rVal * 0.84, halfLogLen],
        [0, halfLogLen]
    ], logRadialSeg);

    const baseLogGeo = buildLogGeo(L.rLog);
    const altLogGeo = buildLogGeo(L.rLog * 0.96);

    for (let i = 0; i < L.logRows; i++) {
        const yX = L.dadoH + (i + 0.5) * L.logStep;
        const jitterX = (rand() - 0.5) * 0.008;
        const logX = makeMesh(`cabin_log_x_${i + 1}`, i % 2 === 0 ? baseLogGeo : altLogGeo, matLog);
        logX.position.set(-1.0 + halfLogLen, yX, L.wingCenter + jitterX);
        logX.rotation.z = -Math.PI * 0.5;
        if (i === 0) markNamedPart(logX);
        animGroup.add(logX);

        // Stagger Z-courses by +0.5*logStep for authentic saddle-notch corner interlocking
        const yZ = L.dadoH + (i + 1.0) * L.logStep;
        if (yZ + L.rLog * 0.5 <= L.wallH - L.corniceH + 0.04) {
            const jitterZ = (rand() - 0.5) * 0.008;
            const logZ = makeMesh(`cabin_log_z_${i + 1}`, i % 2 === 1 ? baseLogGeo : altLogGeo, matLog);
            logZ.position.set(L.wingCenter + jitterZ, yZ, -1.0 + halfLogLen);
            logZ.rotation.x = Math.PI * 0.5;
            if (i === 0) markNamedPart(logZ);
            animGroup.add(logZ);
        }
    }
    baseLogGeo.dispose();
    altLogGeo.dispose();

    // Bottom half-log starter course on Z-wing so Z-wall meets foundation cleanly
    const starterLogZ = makeMesh(
        'cabin_log_z_starter',
        makeRoundedBox(L.rLog * 1.9, L.logStep * 0.52, logLen - 0.04, 0.022, { segments: 1, smoothness: 2.3, flatAxes: ['z'] }),
        matLog
    );
    starterLogZ.position.set(L.wingCenter, L.dadoH + L.logStep * 0.26, -1.0 + (logLen - 0.04) * 0.5);
    animGroup.add(starterLogZ);

    // 4. Recessed Cabin Window on Front (+Z) Wing
    const winRecess = markNamedPart(makeMesh(
        'cabin_window_frame',
        makeRecessedPanel(L.winW, L.winH, 0.14, 0.075, 0.095, 0.010, { upAxis: '+z' }),
        matTimber
    ));
    winRecess.position.set(L.winCenterX, L.winCenterY, L.wingCenter + L.wallThick * 0.5 - 0.01);
    animGroup.add(winRecess);

    const winBacking = markNamedPart(makeMesh(
        'cabin_window_glow',
        makeRoundedBox(L.winW - 0.16, L.winH - 0.16, 0.018, 0.004, 1, 2.5),
        matGlow,
        false
    ));
    winBacking.position.set(L.winCenterX, L.winCenterY, L.wingCenter + L.wallThick * 0.5 - 0.028);
    animGroup.add(winBacking);

    const winGlass = markNamedPart(makeMesh(
        'cabin_window_glass',
        makeRoundedBox(L.winW - 0.15, L.winH - 0.15, 0.012, 0.003, 1, 2.6),
        matGlass,
        false
    ));
    winGlass.position.set(L.winCenterX, L.winCenterY, L.wingCenter + L.wallThick * 0.5 + 0.012);
    animGroup.add(winGlass);

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.036, L.winH - 0.13, 0.026, 0.005, 1, 2.6), matTimber);
    mullionV.position.set(L.winCenterX, L.winCenterY, L.wingCenter + L.wallThick * 0.5 + 0.026);
    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.13, 0.036, 0.022, 0.005, 1, 2.6), matTimber);
    mullionH.position.set(L.winCenterX, L.winCenterY, L.wingCenter + L.wallThick * 0.5 + 0.036);
    animGroup.add(mullionV, mullionH);

    const winSill = makeMesh('window_exterior_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.056, 0.12, 0.010, 1, 2.4)), matTimber);
    winSill.position.set(L.winCenterX, L.winCenterY - L.winH * 0.5 - 0.018, L.wingCenter + L.wallThick * 0.5 + 0.048);
    const winLintel = makeMesh('window_exterior_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.072, 0.10, 0.010, 1, 2.4)), matTimber);
    winLintel.position.set(L.winCenterX, L.winCenterY + L.winH * 0.5 + 0.026, L.wingCenter + L.wallThick * 0.5 + 0.038);
    animGroup.add(winSill, winLintel);

    // Interior (-Z) window surround & corner post for rich back_34 view
    const innerWinTrim = makeMesh(
        'interior_window_trim',
        makeRecessedPanel(L.winW, L.winH, 0.06, 0.07, 0.035, 0.008, { upAxis: '-z' }),
        matTimber
    );
    innerWinTrim.position.set(L.winCenterX, L.winCenterY, L.wingCenter - L.wallThick * 0.5 + 0.01);
    animGroup.add(innerWinTrim);

    const innerCornerPost = markNamedPart(makeMesh(
        'interior_corner_post',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.wallH - L.corniceH, 0.15, 0.016, 1, 2.4)),
        matTimber
    ));
    innerCornerPost.position.set(0.55, (L.wallH - L.corniceH) * 0.5, 0.55);
    animGroup.add(innerCornerPost);

    const innerShelf = markNamedPart(makeMesh(
        'interior_corner_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.046, 0.20, 0.008, 1, 2.5)),
        matTimber
    ));
    innerShelf.position.set(0.22, 1.24, 0.50);
    animGroup.add(innerShelf);

    const shelfBracketGeo = makeBeveledExtrude([[0, 0], [0.14, 0], [0, -0.14]], 0.034, 0.005, { axis: 'x', cornerRadius: 0.005 });
    for (const bx of [0.04, 0.40]) {
        const sb = makeMesh(`interior_shelf_brace_${bx > 0.2 ? 'l' : 'r'}`, shelfBracketGeo, matIron);
        sb.position.set(bx, 1.22, 0.56);
        sb.rotation.y = Math.PI;
        animGroup.add(sb);
    }
    shelfBracketGeo.dispose();

    // 5. Right (+X) Wing Exterior Trail Plaque + Iron Corner Reinforcement Straps
    const signBoard = markNamedPart(makeMesh(
        'cabin_trail_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.34, 0.42, 0.008, 1, 2.5)),
        matTimber
    ));
    signBoard.position.set(L.wingCenter + L.wallThick * 0.5 + 0.014, L.dadoH + L.logZoneH * 0.56, -0.22);
    animGroup.add(signBoard);

    mountSurfaceDecal('cabin_plaque_art', signBoard, matPlaqueDecal, [0.36, 0.28], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const strapCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.052, 0.022, 0.005, 1, 2.7));
    const rivetGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6);
    for (const [si, sy] of [[1, L.dadoH + 0.14], [2, L.wallH - L.corniceH - 0.14]]) {
        const sx = makeMesh(`corner_iron_strap_x_${si}`, strapCornerGeo, matIron);
        sx.position.set(0.76, sy, 0.896);
        const sz = makeMesh(`corner_iron_strap_z_${si}`, strapCornerGeo, matIron);
        sz.position.set(0.896, sy, 0.76);
        sz.rotation.y = Math.PI * 0.5;
        animGroup.add(sx, sz);

        const r1 = makeMesh(`corner_rivet_x_${si}`, rivetGeo, matBrass);
        r1.position.set(0.68, sy, 0.908);
        r1.rotation.x = Math.PI * 0.5;
        const r2 = makeMesh(`corner_rivet_z_${si}`, rivetGeo, matBrass);
        r2.position.set(0.908, sy, 0.68);
        r2.rotation.z = Math.PI * 0.5;
        animGroup.add(r1, r2);
    }
    strapCornerGeo.dispose();
    rivetGeo.dispose();

    // 6. Top Trim / Roof Eaves / Parapet (strictly clamped within x,z in [-1.000, +0.998])
    const topBaseY = L.wallH - L.corniceH;
    const plateX = markNamedPart(makeMesh(
        'top_plate_x',
        makeRoundedBox(1.56, 0.12, 0.36, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTimber
    ));
    plateX.position.set(-1.0 + 0.78, topBaseY + 0.06, L.wingCenter);
    animGroup.add(plateX);

    const plateZ = markNamedPart(makeMesh(
        'top_plate_z',
        makeRoundedBox(0.36, 0.12, 1.56, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTimber
    ));
    plateZ.position.set(L.wingCenter, topBaseY + 0.06, -1.0 + 0.78);
    animGroup.add(plateZ);

    const plateCorner = makeMesh(
        'top_plate_corner',
        makeRoundedBox(0.40, 0.135, 0.40, 0.012, 1, 2.5),
        matTimber
    );
    plateCorner.position.set(0.75, topBaseY + 0.068, 0.75);
    animGroup.add(plateCorner);

    if (topTrimStyle === 'flat_parapet') {
        const parapetX = markNamedPart(makeMesh(
            'parapet_beam_x',
            makeRoundedBox(1.54, 0.11, 0.30, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matLog
        ));
        parapetX.position.set(-1.0 + 0.77, L.wallH - 0.055, L.wingCenter);
        const parapetZ = markNamedPart(makeMesh(
            'parapet_beam_z',
            makeRoundedBox(0.30, 0.11, 1.54, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matLog
        ));
        parapetZ.position.set(L.wingCenter, L.wallH - 0.055, -1.0 + 0.77);
        const parapetCap = markNamedPart(makeMesh(
            'parapet_corner_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.13, 0.38, 0.014, 1, 2.4)),
            matTimber
        ));
        parapetCap.position.set(0.75, L.wallH - 0.065, 0.75);
        animGroup.add(parapetX, parapetZ, parapetCap);
    } else {
        // Pitched Timber Eaves & Shingle Fascia (strictly inside x,z <= 0.996)
        const eaveX = markNamedPart(makeMesh(
            'roof_eave_x',
            makeRoundedBox(1.56, 0.15, 0.48, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matShingle
        ));
        eaveX.position.set(-1.0 + 0.78, L.wallH - 0.095, 0.75);
        const eaveZ = markNamedPart(makeMesh(
            'roof_eave_z',
            makeRoundedBox(0.48, 0.15, 1.56, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matShingle
        ));
        eaveZ.position.set(0.75, L.wallH - 0.095, -1.0 + 0.78);
        const eaveCorner = markNamedPart(makeMesh(
            'roof_eave_corner',
            bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.17, 0.48, 0.016, 1, 2.4)),
            matShingle
        ));
        eaveCorner.position.set(0.754, L.wallH - 0.09, 0.754);
        animGroup.add(eaveX, eaveZ, eaveCorner);

        // Sculpted timber knee-brace corbels under eaves
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0, -0.20]], 0.056, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        for (const cx of [-0.68, 0.24]) {
            const c = makeMesh(`eave_corbel_x_${cx < 0 ? 'l' : 'r'}`, corbelGeo, matTimber);
            c.position.set(cx, topBaseY + 0.02, 0.87);
            animGroup.add(c);
        }
        for (const cz of [-0.68, 0.24]) {
            const c = makeMesh(`eave_corbel_z_${cz < 0 ? 'l' : 'r'}`, corbelGeo, matTimber);
            c.position.set(0.87, topBaseY + 0.02, cz);
            c.rotation.y = Math.PI * 0.5;
            animGroup.add(c);
        }
        corbelGeo.dispose();

        if (topTrimStyle === 'snow_eaves') {
            const snowX = markNamedPart(makeMesh(
                'eave_snow_x',
                makeRoundedBox(1.52, 0.068, 0.44, 0.022, { segments: 2, smoothness: 2.2, flatAxes: ['x'] }),
                matSnow
            ));
            snowX.position.set(-1.0 + 0.76, L.wallH - 0.012, 0.75);
            const snowZ = markNamedPart(makeMesh(
                'eave_snow_z',
                makeRoundedBox(0.44, 0.068, 1.52, 0.022, { segments: 2, smoothness: 2.2, flatAxes: ['z'] }),
                matSnow
            ));
            snowZ.position.set(0.75, L.wallH - 0.012, -1.0 + 0.76);
            const snowDrift = makeMesh('eave_snow_corner', makeSmoothBlob(0.24, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0, seed: 42 }), matSnow);
            snowDrift.position.set(0.74, L.wallH - 0.005, 0.74);
            animGroup.add(snowX, snowZ, snowDrift);
        }
    }

    // 7. Optional Exterior Wrought-Iron Cabin Lantern (strictly inside z <= 0.994)
    if (hasCornerLantern) {
        const lanX = 0.42;
        const lanY = topBaseY - 0.34;
        const lanBackZ = L.wingCenter + L.wallThick * 0.5;

        const lanPlate = markNamedPart(makeMesh('lantern_wall_plate', makeRoundedBox(0.08, 0.22, 0.024, 0.006, 1, 2.5), matIron));
        lanPlate.position.set(lanX, lanY + 0.04, lanBackZ + 0.01);

        const lanArmGeo = makeTaperedTube([
            [lanX, lanY + 0.10, lanBackZ + 0.01],
            [lanX, lanY + 0.14, lanBackZ + 0.055],
            [lanX, lanY + 0.10, lanBackZ + 0.072]
        ], [0.014, 0.012, 0.010], 8, 6);
        const lanArm = makeMesh('lantern_arm', lanArmGeo, matIron);
        lanArmGeo.dispose();

        const lanCenterZ = lanBackZ + 0.066;
        const lanCapGeo = makeLatheProfile([
            [0, 0.08], [0.018, 0.06], [0.056, 0.01], [0.046, 0], [0, 0]
        ], lodSeg(10, 6));
        const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanY + 0.02, lanCenterZ);
        lanCapGeo.dispose();

        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.082, 0.026, 0.082, 0.006, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.11, lanCenterZ);

        const lanGlass = makeMesh('lantern_glass', makeRoundedBox(0.074, 0.115, 0.074, 0.010, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.04, lanCenterZ);

        const lanFlame = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.026, 0)), matGlow, false));
        lanFlame.position.set(lanX, lanY - 0.04, lanCenterZ);

        animGroup.add(lanPlate, lanArm, lanCap, lanBase, lanGlass, lanFlame);
    }

    // Standard 2m Modular Snap Sockets + Exterior Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wingCenter + L.wallThick * 0.5 + 0.01, L.dadoH + L.logZoneH * 0.55, -0.68], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    // Dual L-Shape Analytical Colliders (preserves walkable cabin interior!)
    addCollider({
        name: 'col_cabin_wing_x', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.wingCenter],
        halfExtents: [1.0, L.wallH * 0.5, 0.22],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_cabin_wing_z', type: 'box', parentNode: animGroup,
        center: [L.wingCenter, L.wallH * 0.5, 0],
        halfExtents: [0.22, L.wallH * 0.5, 1.0],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}