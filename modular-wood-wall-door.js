// Asset: modular_wood_wall_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular timber wall with recessed vestibule, hinged plank door, and cozy artisan hardware.
// Supports 3 wood colorways, 3 top trim silhouettes, optional porch lantern/canopy, and night emissive state.

export const meta = {
    id: 'modular_wood_wall_door',
    name: 'Modular Wood Wall Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall'],
    sceneTags: ['modular', 'wood', 'wall', 'door', 'cabin', 'cottage', 'timber', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'cedar_cabin', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'timber_eave', options: ['timber_eave', 'beam_crown', 'flush_cap'] },
        hasLanternAndCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Cottage Door',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, topTrimStyle: 'timber_eave', hasLanternAndCanopy: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Door',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flush_cap', hasLanternAndCanopy: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Cedar Entry',
            values: { colorway: 'cedar_cabin', accentColor: '', wallHeight: 3.4, topTrimStyle: 'timber_eave', hasLanternAndCanopy: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening Entry',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'beam_crown', hasLanternAndCanopy: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Pine Beam Entry',
            values: { colorway: 'weathered_pine', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'beam_crown', hasLanternAndCanopy: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_wood_wall_plain', 'modular_wood_wall_window', 'modular_wood_wall_corner', 'modular_wood_floor_deck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'cedar_cabin', 'weathered_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['timber_eave', 'beam_crown', 'flush_cap'], 'timber_eave');
    const hasLanternAndCanopy = options.hasLanternAndCanopy !== undefined ? Boolean(options.hasLanternAndCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternAndCanopy, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wallWood: '#9C6B3F', timber: '#6E4726', doorWood: '#875731', stone: '#7C828B', iron: '#383F48', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#4C311B', plaqueInk: '#FFF2D6' },
        cedar_cabin: { wallWood: '#A85C3A', timber: '#69341F', doorWood: '#8F4A2B', stone: '#76706A', iron: '#353942', brass: '#D9A74E', glow: '#FFAA3B', plaqueBg: '#472214', plaqueInk: '#FFEED4' },
        weathered_pine: { wallWood: '#8B7B65', timber: '#594E40', doorWood: '#75644E', stone: '#6F787B', iron: '#323A42', brass: '#C69E57', glow: '#7DE2FF', plaqueBg: '#3D362D', plaqueInk: '#EFF5F7' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.42,
        corniceH: 0.18,
        doorW: 1.04,
        doorH: 2.04,
        thresholdH: 0.045,
        leafThick: 0.064,
        jambW: 0.11,
        lintelH: 0.14,
        rKnuckle: 0.018,
        rRivet: 0.011,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const headerH = pierH - L.doorH;

    const matWallWood = makeMat('mat_wood_wall', 'wood_natural', {
        color: pal.wallWood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_wood_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matDoorWood = makeMat('mat_wood_door', 'wood_natural', {
        color: pal.doorWood, roughness: 0.66, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_stone_dado', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_door_glass', 'glass_clear', {
        color: '#9AD4EE', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.48, depthWrite: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 78px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', w * 0.5, h * 0.44, w - 56);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = pal.brass;
        ctx.fillText('TIMBER HALL', w * 0.5, h * 0.77, w - 52);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_wall) matByName.mat_wood_wall.color.set(p.wallWood);
        if (matByName.mat_wood_timber) matByName.mat_wood_timber.color.set(p.timber);
        if (matByName.mat_wood_door) matByName.mat_wood_door.color.set(p.doorWood);
        if (matByName.mat_stone_dado) matByName.mat_stone_dado.color.set(p.stone);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_door_glass) {
            setDayEmissive(matByName.mat_door_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_door_glass, g, 0.45);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 2, L.smooth));
    const dadoCapGeo = makeRoundedBox(sidePierW - 0.010, 0.048, L.wallD + 0.064, 0.010, 1, L.smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.04, L.wallD + 0.056, 0.012, 2, L.smooth));
    const cornerBattenGeo = makeRoundedBox(0.068, pierH - L.dadoH - 0.06, L.wallD + 0.032, 0.008, 1, L.smooth);
    const plankW = sidePierW - L.jambW - 0.06;
    const plankGeo = makeRoundedBox(plankW, 0.135, 0.020, 0.006, 1, L.smooth);

    const colPierL = makeGroup('wall_pier_l_grp');
    const colPierR = makeGroup('wall_pier_r_grp');
    animGroup.add(colPierL, colPierR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hostGrp = sgn > 0 ? colPierL : colPierR;
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWallWood));
        pier.position.set(pierX, pierH * 0.5, 0);
        hostGrp.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matStone));
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        hostGrp.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTimber);
        dadoCap.position.set(pierX - sgn * 0.004, L.dadoH + 0.018, 0);
        hostGrp.add(dadoCap);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTimber));
        jamb.position.set(sgn * (L.doorW * 0.5 + L.jambW * 0.5), (L.doorH + 0.04) * 0.5, 0);
        hostGrp.add(jamb);

        const cornerBatten = makeMesh(`wall_corner_batten_${tag}`, cornerBattenGeo, matTimber);
        cornerBatten.position.set(sgn * (L.wallW * 0.5 - 0.042), L.dadoH + (pierH - L.dadoH) * 0.5, 0);
        hostGrp.add(cornerBatten);

        const plankX = sgn * (L.doorW * 0.5 + L.jambW + plankW * 0.5 + 0.006);
        const plankRows = Math.max(4, Math.floor((pierH - L.dadoH - 0.18) / 0.24));
        for (const zSgn of [-1, 1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            for (let r = 0; r < plankRows; r++) {
                const py = L.dadoH + 0.16 + r * ((pierH - L.dadoH - 0.26) / Math.max(1, plankRows - 1));
                const plank = makeMesh(`wall_plank_${tag}_${faceTag}_${r + 1}`, plankGeo, matWallWood);
                plank.position.set(plankX, py, zSgn * (L.wallD * 0.5 + 0.006));
                plank.rotation.x = zSgn * (0.045 + (rand() - 0.5) * 0.018);
                hostGrp.add(plank);
            }
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    jambGeo.dispose();
    cornerBattenGeo.dispose();
    plankGeo.dispose();

    const headerGrp = makeGroup('wall_header_grp');
    animGroup.add(headerGrp);

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWallWood));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    headerGrp.add(headerMesh);

    const lintelMesh = markNamedPart(makeMesh('door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.jambW * 2 + 0.08, L.lintelH, L.wallD + 0.072, 0.014, 2, L.smooth)), matTimber));
    lintelMesh.position.set(0, L.doorH + L.lintelH * 0.42, 0);
    headerGrp.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.085, 0.095], [0.085, 0.095], [0.062, -0.095], [-0.062, -0.095]], L.wallD + 0.092, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = makeMesh('door_lintel_keystone', keystoneGeo, matTimber);
    keystone.position.set(0, L.doorH + L.lintelH * 0.42, 0);
    headerGrp.add(keystone);
    keystoneGeo.dispose();

    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        const braceZ = zSgn * (L.wallD * 0.5 + 0.014);
        const yBot = L.doorH + L.lintelH * 0.85;
        const yTop = pierH - 0.03;
        if (yTop - yBot > 0.14) {
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const brace = makeStrutBetween(`header_brace_${sTag}_${fTag}`, [sgn * 0.06, yBot, braceZ], [sgn * (L.doorW * 0.44), yTop, braceZ], 0.026, matTimber, { embed: 0.015, radialSeg: 6, parent: headerGrp });
                brace.scale.set(1, 1, 0.65);
            }
        }
    }

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.048, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTimber));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    headerGrp.add(cornice);

    if (topTrimStyle === 'timber_eave') {
        const eaveRoof = markNamedPart(makeMesh('wall_eave_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.062, L.wallD + 0.28, 0.012, 2, L.smooth)), matTimber));
        eaveRoof.position.set(0, L.wallH - 0.034, 0.02);
        eaveRoof.rotation.x = 0.10;
        headerGrp.add(eaveRoof);

        const corbelGeo = makeBeveledExtrude([[0, 0], [0.12, 0], [0.12, -0.04], [0.03, -0.15], [0, -0.15]], 0.056, 0.008, { axis: 'x', cornerRadius: 0.008 });
        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            for (const [ci, cx] of [-0.74, 0.0, 0.74].entries()) {
                const corbel = makeMesh(`eave_corbel_${fTag}_${ci + 1}`, corbelGeo, matTimber);
                corbel.position.set(cx, L.wallH - L.corniceH + 0.01, zSgn * (L.wallD * 0.5 + 0.01));
                if (zSgn < 0) corbel.rotation.y = Math.PI;
                headerGrp.add(corbel);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'beam_crown') {
        const crownRail = markNamedPart(makeMesh('wall_beam_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.078, L.wallD + 0.092, 0.012, 2, L.smooth)), matTimber));
        crownRail.position.set(0, L.wallH - 0.042, 0);
        headerGrp.add(crownRail);

        const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.092, L.wallD + 0.24, 0.012, 1, L.smooth));
        for (const [ri, rx] of [-0.76, -0.26, 0.26, 0.76].entries()) {
            const rafter = makeMesh(`crown_rafter_${ri + 1}`, rafterGeo, matTimber);
            rafter.position.set(rx, L.wallH - L.corniceH * 0.55, 0);
            headerGrp.add(rafter);
        }
        rafterGeo.dispose();
    } else {
        const flushCap = markNamedPart(makeMesh('wall_flush_cap', makeRoundedBox(L.wallW - 0.008, 0.042, L.wallD + 0.072, 0.008, 1, L.smooth), matTimber));
        flushCap.position.set(0, L.wallH - 0.022, 0);
        headerGrp.add(flushCap);
    }

    const threshold = markNamedPart(makeMesh('door_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, L.thresholdH, L.wallD + 0.08, 0.010, 2, L.smooth)), matStone));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const vestibule = markNamedPart(makeMesh('door_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH - L.thresholdH, 0.24, 0.052, 0.20, 0.008), matTimber));
    vestibule.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, -0.025);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.042, L.thresholdH, L.wallD * 0.5 - 0.040], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const leafW = L.doorW - 0.088;
    const leafH = L.doorH - L.thresholdH - 0.036;
    const doorCore = markNamedPart(makeMesh('door_leaf_core', makeRoundedBox(leafW, leafH, L.leafThick, 0.010, 2, L.smooth), matDoorWood));
    doorCore.position.set(leafW * 0.5, leafH * 0.5 + 0.012, 0);
    doorOff.add(doorCore);

    const plankCount = 5;
    const vPlankW = (leafW - 0.08) / plankCount;
    const vPlankGeo = makeRoundedBox(vPlankW - 0.010, leafH - 0.14, L.leafThick + 0.014, 0.006, 1, L.smooth);
    for (let i = 0; i < plankCount; i++) {
        const px = 0.04 + vPlankW * (i + 0.5);
        const vp = makeMesh(`door_vplank_${i + 1}`, vPlankGeo, matDoorWood);
        vp.position.set(px, leafH * 0.5 + 0.012, 0);
        doorOff.add(vp);
    }
    vPlankGeo.dispose();

    const stileGeo = makeRoundedBox(0.088, leafH - 0.012, L.leafThick + 0.026, 0.008, 1, L.smooth);
    for (const [si, sx] of [0.046, leafW - 0.046].entries()) {
        const stile = makeMesh(`door_stile_${si + 1}`, stileGeo, matTimber);
        stile.position.set(sx, leafH * 0.5 + 0.012, 0);
        doorOff.add(stile);
    }
    stileGeo.dispose();

    const railGeo = makeRoundedBox(leafW - 0.02, 0.105, L.leafThick + 0.028, 0.008, 1, L.smooth);
    for (const [ri, ry] of [0.09, leafH * 0.48, leafH - 0.06].entries()) {
        const rail = makeMesh(`door_rail_${ri + 1}`, railGeo, matTimber);
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const zBrace = makeStrutBetween('door_back_zbrace', [0.09, 0.14, -(L.leafThick * 0.5 + 0.010)], [leafW - 0.09, leafH * 0.46, -(L.leafThick * 0.5 + 0.010)], 0.032, matTimber, { embed: 0.016, radialSeg: 6, parent: doorOff });
    zBrace.scale.set(1, 1, 0.55);

    const winY = leafH * 0.72;
    const winW = 0.34;
    const winH = 0.42;
    const winFrame = markNamedPart(makeMesh('door_window_frame', bakeConvexEdgeHighlight(makeRecessedPanel(winW, winH, L.leafThick + 0.038, 0.042, 0.028, 0.008)), matTimber));
    winFrame.position.set(leafW * 0.5, winY, 0);
    doorOff.add(winFrame);

    const winGlass = makeMesh('door_window_glass', makeRoundedBox(winW - 0.076, winH - 0.076, 0.018, 0.004, 1, 2.2), matGlass, false);
    winGlass.position.set(leafW * 0.5, winY, 0);
    doorOff.add(winGlass);

    const mullionV = makeMesh('door_window_mullion_v', makeRoundedBox(0.024, winH - 0.068, L.leafThick + 0.046, 0.004, 1, 2.4), matIron);
    mullionV.position.set(leafW * 0.5, winY, 0);
    const mullionH = makeMesh('door_window_mullion_h', makeRoundedBox(winW - 0.068, 0.024, L.leafThick + 0.044, 0.004, 1, 2.4), matIron);
    mullionH.position.set(leafW * 0.5, winY, 0);
    doorOff.add(mullionV, mullionH);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.72, 0.064, L.leafThick + 0.040, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.095, 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [hi, hy] of [0.34, leafH - 0.34].entries()) {
        const strap = makeMesh(`door_hinge_strap_${hi + 1}`, strapGeo, matIron);
        strap.position.set(leafW * 0.36, hy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${hi + 1}`, knuckleGeo, matIron);
        knuckle.position.set(0, hy, 0);
        doorOff.add(knuckle);

        for (const [rvi, rx] of [0.16, 0.38, 0.60].entries()) {
            const rvF = makeMesh(`door_rivet_${hi + 1}_f_${rvi + 1}`, rivetGeo, matBrass);
            rvF.position.set(rx, hy, L.leafThick * 0.5 + 0.020);
            const rvB = makeMesh(`door_rivet_${hi + 1}_b_${rvi + 1}`, rivetGeo, matBrass);
            rvB.position.set(rx, hy, -(L.leafThick * 0.5 + 0.020));
            doorOff.add(rvF, rvB);
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    const handleX = leafW * 0.85;
    const handleY = 0.94;
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.21, 0.016, 0.008, 1, 2.5));
    const pullGeo = new THREE.TorusGeometry(0.048, 0.012, 8, 14, Math.PI);
    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const esc = makeMesh(`door_escutcheon_${fTag}`, escutcheonGeo, matIron);
        esc.position.set(handleX, handleY, zSgn * (L.leafThick * 0.5 + 0.018));
        doorOff.add(esc);

        const pull = markNamedPart(makeMesh(`door_handle_${fTag}`, pullGeo, matBrass));
        pull.position.set(handleX, handleY, zSgn * (L.leafThick * 0.5 + 0.024));
        pull.rotation.y = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        pull.rotation.z = -Math.PI * 0.5;
        doorOff.add(pull);
    }
    escutcheonGeo.dispose();
    pullGeo.dispose();

    if (hasLanternAndCanopy) {
        const canopyY = L.doorH + L.lintelH + 0.08;
        const canopyRoof = markNamedPart(makeMesh('door_canopy_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34, 0.056, 0.42, 0.012, 2, L.smooth)), matTimber));
        canopyRoof.position.set(0, canopyY, L.wallD * 0.5 + 0.18);
        canopyRoof.rotation.x = 0.22;
        animGroup.add(canopyRoof);

        const canopyTrim = makeMesh('door_canopy_fascia', makeRoundedBox(L.doorW + 0.36, 0.054, 0.036, 0.008, 1, L.smooth), matTimber);
        canopyTrim.position.set(0, canopyY - 0.052, L.wallD * 0.5 + 0.37);
        animGroup.add(canopyTrim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`door_canopy_strut_${tag}`, [sgn * (L.doorW * 0.5 + 0.08), L.doorH - 0.14, L.wallD * 0.5 + 0.01], [sgn * (L.doorW * 0.5 + 0.08), canopyY - 0.03, L.wallD * 0.5 + 0.32], 0.026, matTimber, { embed: 0.018, radialSeg: 6, parent: animGroup });
        }

        const lanternX = 0.74;
        const lanternY = 1.78;
        const lanternZ = L.wallD * 0.5 + 0.18;
        const backPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.082, 0.18, 0.024, 0.008, 1, 2.5), matIron);
        backPlate.position.set(lanternX, lanternY + 0.06, L.wallD * 0.5 + 0.014);
        animGroup.add(backPlate);

        makeStrutBetween('lantern_arm_top', [lanternX, lanternY + 0.11, L.wallD * 0.5 + 0.01], [lanternX, lanternY + 0.11, lanternZ], 0.012, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lanternX, lanternY - 0.01, L.wallD * 0.5 + 0.01], [lanternX, lanternY + 0.10, lanternZ - 0.04], 0.010, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });

        const capGeo = makeLatheProfile([[0, 0.09], [0.025, 0.08], [0.082, 0.02], [0.088, 0], [0, 0]], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matIron));
        lanternCap.position.set(lanternX, lanternY + 0.01, lanternZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.096, 0.145, 0.096, 0.014, 1, 2.4), matGlow, false));
        lanternCore.position.set(lanternX, lanternY - 0.065, lanternZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('lantern_base_cup', makeRoundedBox(0.115, 0.032, 0.115, 0.008, 1, 2.4), matIron);
        lanternBase.position.set(lanternX, lanternY - 0.148, lanternZ);
        animGroup.add(lanternBase);

        const plaqueBoard = markNamedPart(makeMesh('door_plaque_board', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, 0.028, 0.008, 1, 2.5)), matTimber));
        plaqueBoard.position.set(-0.74, 1.66, L.wallD * 0.5 + 0.016);
        animGroup.add(plaqueBoard);
        mountSurfaceDecal('door_plaque_decal', plaqueBoard, matPlaqueDecal, [0.20, 0.145], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.74, 1.78, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(colPierL, { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colPierR, { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerGrp, { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}