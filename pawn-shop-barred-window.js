// Asset: pawn_shop_barred_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m modular storefront wall with recessed showcase bay, hinged wrought-iron security grille & 3-ball pawn emblem.

export const meta = {
    id: 'pawn_shop_barred_window',
    name: 'Pawn Shop Barred Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_security_grille', 'tiling_wall', 'night_neon_sign'],
    sceneTags: ['pawn_shop', 'window', 'barred', 'security_grille', 'storefront', 'modular', 'urban', 'retro'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brick', options: ['vintage_brick', 'emerald_tile', 'noir_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasPawnSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vintage Brick Pawn', values: { colorway: 'vintage_brick', accentColor: '', wallHeight: 3.0, barCount: 5, hasPawnSign: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Grate', values: { colorway: 'noir_concrete', accentColor: '', wallHeight: 2.6, barCount: 3, hasPawnSign: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Emerald Open', values: { colorway: 'emerald_tile', accentColor: '', wallHeight: 3.4, barCount: 7, hasPawnSign: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Neon Night Shift', values: { colorway: 'vintage_brick', accentColor: '#FF3B6B', wallHeight: 3.0, barCount: 6, hasPawnSign: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Green Tile Unbarred', values: { colorway: 'emerald_tile', accentColor: '#00E5FF', wallHeight: 3.2, barCount: 4, hasPawnSign: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['pawn_shop_security_door', 'vintage_display_counter', 'street_neon_signboard', 'modular_brick_corner_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brick', 'emerald_tile', 'noir_concrete'], 'vintage_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 3, 7, 5);
    const hasPawnSign = options.hasPawnSign !== undefined ? Boolean(options.hasPawnSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasPawnSign, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_brick: { wall: '#9A4B3A', dado: '#3D4B4A', trim: '#C6B9A6', iron: '#2F353D', brass: '#D4A24C', wood: '#6E4726', velvet: '#8C2636', glow: '#FF9E2C', neon: '#FF3B6B' },
        emerald_tile: { wall: '#2E6B5E', dado: '#233F3A', trim: '#D6CEBC', iron: '#2A3038', brass: '#DFB056', wood: '#7C512D', velvet: '#7A2232', glow: '#FFB03B', neon: '#00E5FF' },
        noir_concrete: { wall: '#666E78', dado: '#3C434D', trim: '#98A0AA', iron: '#282D34', brass: '#C99844', wood: '#583A22', velvet: '#6B2430', glow: '#FF9E2C', neon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brick;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        sillY: 0.86,
        winW: 1.24,
        winH: 1.18,
        lintelY: 2.04,
        corniceH: 0.20,
        barCount,
        hasPawnSign
    });

    const matWall = makeMat('mat_pawn_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_pawn_dado', 'wood_natural', {
        color: pal.dado, roughness: 0.72, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pawn_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_pawn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWoodInt = makeMat('mat_pawn_wood_int', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matVelvet = makeMat('mat_pawn_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_pawn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pawn_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });
    const matNeonGem = makeMat('mat_pawn_neon_gem', 'emissive_core', {
        color: neonHex, roughness: 0.12, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matSignDecal = makeCanvasDecal('mat_pawn_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('PAWN SHOP', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CASH  •  LOANS  •  GOLD', w * 0.5, h * 0.78, w - 72);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.36, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.16,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brick;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_pawn_wall) matByName.mat_pawn_wall.color.set(p.wall);
        if (matByName.mat_pawn_dado) matByName.mat_pawn_dado.color.set(p.dado);
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trim);
        if (matByName.mat_pawn_iron) matByName.mat_pawn_iron.color.set(p.iron);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brass);
        if (matByName.mat_pawn_wood_int) matByName.mat_pawn_wood_int.color.set(p.wood);
        if (matByName.mat_pawn_velvet) matByName.mat_pawn_velvet.color.set(p.velvet);
        if (matByName.mat_pawn_glow) {
            matByName.mat_pawn_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_pawn_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_pawn_glow, p.glow, 1.45);
        }
        if (matByName.mat_pawn_neon_gem) {
            matByName.mat_pawn_neon_gem.color.set(nHex);
            setDayEmissive(matByName.mat_pawn_neon_gem, nHex, 0.32);
            setNightEmissive(matByName.mat_pawn_neon_gem, nHex, 1.6);
        }
        if (matByName.mat_pawn_sign_decal) {
            setDayEmissive(matByName.mat_pawn_sign_decal, nHex, 0.16);
            setNightEmissive(matByName.mat_pawn_sign_decal, nHex, 1.15);
        }
    });

    const smooth = roleProfile.smoothness || 2.55;
    const halfD = L.wallD * 0.5;
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const corniceBotY = L.wallH - L.corniceH;
    const headerH = corniceBotY - L.lintelY;

    // 1. Primary 2.000m Grid-Locked Wall Shell (Flat X Mating Faces)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDado
    ));
    dadoBase.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(dadoBase);

    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.sillY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.lintelY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0.01);
    animGroup.add(cornice);

    const corniceCap = makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.045, L.wallD + 0.12, 0.010, 1, smooth)),
        matTrim
    );
    corniceCap.position.set(0, L.wallH - 0.022, 0.018);
    animGroup.add(corniceCap);

    // 2. Architectural Trim, Dado Panel, Corbels, Lintel & Masonry Relief
    const dadoRecess = markNamedPart(makeMesh(
        'front_dado_panel',
        makeRecessedPanel(L.winW + 0.12, L.sillY - 0.22, 0.045, 0.075, 0.028, 0.008),
        matDado
    ));
    dadoRecess.position.set(0, L.sillY * 0.5 - 0.02, halfD + 0.022);
    animGroup.add(dadoRecess);

    const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
    for (const [ri, rx, ry] of [[1, -0.58, 0.18], [2, 0.58, 0.18], [3, -0.58, 0.64], [4, 0.58, 0.64]]) {
        const rv = makeMesh(`dado_rivet_${ri}`, rivetGeo, matBrass);
        rv.position.set(rx, ry, halfD + 0.044);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const sill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.16, 0.085, L.wallD + 0.12, 0.012, 1, smooth)),
        matTrim
    ));
    sill.position.set(0, L.sillY - 0.036, 0.03);
    animGroup.add(sill);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.15, 0.10, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const corbel = makeMesh(`sill_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matTrim);
        corbel.position.set(sgn * (L.winW * 0.5 - 0.04), L.sillY - 0.14, halfD + 0.035);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'window_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.18, 0.11, L.wallD + 0.09, 0.012, 1, smooth)),
        matTrim
    ));
    lintel.position.set(0, L.lintelY + 0.055, 0.02);
    animGroup.add(lintel);

    const brickGeo = makeRoundedBox(0.22, 0.09, 0.022, 0.006, 1, 2.5);
    const brickPos = [[-0.80, 1.18, halfD + 0.008], [0.80, 1.54, halfD + 0.008], [-0.79, 1.82, halfD + 0.008], [0.79, 1.06, -halfD - 0.008]];
    for (let i = 0; i < brickPos.length; i++) {
        const b = makeMesh(`wall_brick_${i + 1}`, brickGeo, matTrim);
        b.position.set(brickPos[i][0], brickPos[i][1], brickPos[i][2]);
        animGroup.add(b);
    }
    brickGeo.dispose();

    // 3. Recessed Window Display Bay, Showcase Items & Glass
    const windowBay = markNamedPart(makeMesh(
        'window_display_bay',
        makeRecessedPanel(L.winW - 0.016, L.winH - 0.016, L.wallD - 0.02, 0.052, 0.24, 0.008),
        matWoodInt
    ));
    windowBay.position.set(0, L.sillY + L.winH * 0.5, -0.01);
    windowBay.userData.aoOccluder = false;
    animGroup.add(windowBay);

    const displayShelf = makeMesh(
        'window_display_shelf',
        makeRoundedBox(L.winW - 0.13, 0.045, 0.22, 0.008, 1, 2.5),
        matWoodInt
    );
    displayShelf.position.set(0, L.sillY + 0.072, -0.005);
    animGroup.add(displayShelf);

    const velvetPad = makeMesh(
        'window_velvet_runner',
        makeRoundedBox(L.winW - 0.18, 0.018, 0.18, 0.006, 1, 2.4),
        matVelvet
    );
    velvetPad.position.set(0, L.sillY + 0.10, -0.005);
    animGroup.add(velvetPad);

    const shelfTopY = L.sillY + 0.105;
    const trophyGeo = makeLatheProfile([
        [0, 0], [0.055, 0], [0.052, 0.022], [0.022, 0.042], [0.018, 0.095],
        [0.068, 0.145], [0.074, 0.215], [0.062, 0.225], [0, 0.225]
    ], 14);
    const trophy = markNamedPart(makeMesh('display_brass_chalice', trophyGeo, matBrass));
    trophy.position.set(-0.33, shelfTopY - 0.008, -0.01);
    animGroup.add(trophy);
    trophyGeo.dispose();

    const jewelBox = makeMesh('display_jewel_box', makeRoundedBox(0.18, 0.085, 0.12, 0.010, 1, 2.5), matVelvet);
    jewelBox.position.set(0.02, shelfTopY + 0.036, -0.01);
    const jewelGem = makeMesh('display_center_gem', makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matNeonGem, false);
    jewelGem.position.set(0.02, shelfTopY + 0.112, -0.01);
    animGroup.add(jewelBox, jewelGem);

    const camBody = makeMesh('display_retro_camera', makeRoundedBox(0.17, 0.11, 0.09, 0.012, 1, 2.5), matIron);
    camBody.position.set(0.35, shelfTopY + 0.048, -0.01);
    const camLensGeo = new THREE.CylinderGeometry(0.036, 0.040, 0.045, 12);
    const camLens = makeMesh('display_camera_lens', camLensGeo, matBrass);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.set(0.35, shelfTopY + 0.048, 0.048);
    animGroup.add(camBody, camLens);
    camLensGeo.dispose();

    const interiorLamp = makeMesh('window_interior_lamp', makeRoundedBox(L.winW - 0.24, 0.028, 0.045, 0.006, 1, 2.4), matGlow, false);
    interiorLamp.position.set(0, L.lintelY - 0.072, -0.01);
    animGroup.add(interiorLamp);

    const glassPane = markNamedPart(makeMesh('window_glass', makeRoundedBox(L.winW - 0.12, L.winH - 0.12, 0.012, 0.002, 1, 2.6), matGlass, false));
    glassPane.position.set(0, L.sillY + L.winH * 0.5, 0.096);
    animGroup.add(glassPane);

    const sashBar = makeMesh('window_mullion_transom', makeRoundedBox(L.winW - 0.12, 0.032, 0.022, 0.004, 1, 2.5), matWoodInt);
    sashBar.position.set(0, L.sillY + L.winH * 0.68, 0.112);
    animGroup.add(sashBar);

    // 4. Back-3/4 Interior Detail (Baseboard, Casing & Service Access Handle)
    const backBase = makeMesh('back_interior_baseboard', makeRoundedBox(L.wallW - 0.016, 0.18, 0.024, 0.006, 1, 2.5), matWoodInt);
    backBase.position.set(0, 0.09, -halfD - 0.012);
    animGroup.add(backBase);

    const backCasingTop = makeMesh('back_window_casing_top', makeRoundedBox(L.winW + 0.10, 0.07, 0.026, 0.006, 1, 2.5), matWoodInt);
    backCasingTop.position.set(0, L.lintelY + 0.035, -halfD - 0.013);
    const backCasingBot = makeMesh('back_window_casing_bot', makeRoundedBox(L.winW + 0.10, 0.07, 0.026, 0.006, 1, 2.5), matWoodInt);
    backCasingBot.position.set(0, L.sillY - 0.035, -halfD - 0.013);
    const backHandle = makeMesh('back_service_handle', makeRoundedBox(0.03, 0.14, 0.035, 0.008, 1, 2.5), matBrass);
    backHandle.position.set(0.42, L.sillY + L.winH * 0.5, -halfD - 0.018);
    animGroup.add(backCasingTop, backCasingBot, backHandle);

    // 5. Hinged Wrought-Iron Security Grille (Zeroed Rest Pose)
    const grilleHingeX = -L.winW * 0.5 - 0.015;
    const grilleMidY = L.sillY + L.winH * 0.5;
    const grilleZ = halfD + 0.044;

    const grillePivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [grilleHingeX, grilleMidY, grilleZ], {
        role: 'security_grille_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const grilleOff = makeOffsetGroup(grillePivot, 'grille_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    for (const [hi, hy] of [[1, grilleMidY + L.winH * 0.34], [2, grilleMidY - L.winH * 0.34]]) {
        makeStrutBetween(
            `grille_hinge_bridge_${hi}`,
            [grilleHingeX - 0.025, hy, halfD - 0.02],
            [grilleHingeX + 0.01, hy, grilleZ],
            0.018, matIron, { parent: animGroup }
        );
    }

    const grilleW = L.winW + 0.03;
    const grilleH = L.winH + 0.02;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, grilleH, 0.032, 0.006, 1, 2.6));
    const stileL = markNamedPart(makeMesh('grille_stile_l', stileGeo, matIron));
    stileL.position.set(0.016, 0, 0);
    const stileR = markNamedPart(makeMesh('grille_stile_r', stileGeo, matIron));
    stileR.position.set(grilleW - 0.016, 0, 0);
    grilleOff.add(stileL, stileR);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW, 0.036, 0.040, 0.006, 1, 2.6));
    for (const [ri, ry] of [[1, grilleH * 0.5 - 0.018], [2, 0], [3, -grilleH * 0.5 + 0.018]]) {
        const rail = makeMesh(`grille_cross_rail_${ri}`, railGeo, matIron);
        rail.position.set(grilleW * 0.5, ry, 0);
        grilleOff.add(rail);
    }
    railGeo.dispose();

    const rBar = 0.011;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, grilleH - 0.04, 8);
    const collarGeo = makeRoundedBox(0.032, 0.048, 0.048, 0.006, 1, 2.5);
    const innerSpan = grilleW - 0.14;
    for (let i = 0; i < L.barCount; i++) {
        const frac = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
        const bx = 0.07 + frac * innerSpan;
        const bar = makeMesh(`grille_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, 0, 0);
        const collar = makeMesh(`grille_bar_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(bx, 0, 0);
        grilleOff.add(bar, collar);
    }
    barGeo.dispose();
    collarGeo.dispose();

    const padlockBody = markNamedPart(makeMesh('grille_brass_padlock', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.082, 0.036, 0.010, 1, 2.5)), matBrass));
    padlockBody.position.set(grilleW - 0.018, -0.14, 0.032);
    const shackleGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 10, Math.PI);
    const padlockShackle = makeMesh('grille_padlock_shackle', shackleGeo, matIron);
    padlockShackle.position.set(grilleW - 0.018, -0.095, 0.032);
    grilleOff.add(padlockBody, padlockShackle);
    shackleGeo.dispose();

    // 6. Optional Iconic Pawn Shop Signboard & 3-Ball Golden Emblem
    if (L.hasPawnSign) {
        const signBotLimit = L.lintelY + 0.115;
        const availHeaderH = Math.max(0.22, corniceBotY - signBotLimit);
        const signH = Math.min(0.36, availHeaderH - 0.03);
        const signY = signBotLimit + availHeaderH * 0.5;
        const signW = 1.24;

        const signBox = markNamedPart(makeMesh(
            'pawn_neon_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.075, 0.012, 1, 2.6)),
            matIron
        ));
        signBox.position.set(0, signY, halfD + 0.032);
        animGroup.add(signBox);

        mountSurfaceDecal('pawn_sign_face', signBox, matSignDecal, [signW - 0.06, signH - 0.05], {
            face: '+z', surfaceOffset: 0.0045
        });

        const bracketX = 0.80;
        const bracketY = L.lintelY - 0.16;
        const wallPlate = makeMesh('pawn_emblem_plate', makeRoundedBox(0.07, 0.24, 0.026, 0.008, 1, 2.5), matIron);
        wallPlate.position.set(bracketX, bracketY, halfD + 0.012);
        animGroup.add(wallPlate);

        makeStrutBetween('pawn_emblem_arm', [bracketX, bracketY + 0.08, halfD - 0.01], [bracketX, bracketY + 0.08, halfD + 0.28], 0.014, matIron, { parent: animGroup });
        makeStrutBetween('pawn_emblem_brace', [bracketX, bracketY - 0.08, halfD - 0.01], [bracketX, bracketY + 0.08, halfD + 0.20], 0.011, matIron, { parent: animGroup });

        const rBall = 0.056;
        const ballGeo = new THREE.SphereGeometry(rBall, 12, 10);
        const ballCoords = [
            [bracketX, bracketY - 0.01, halfD + 0.16],
            [bracketX, bracketY - 0.01, halfD + 0.28],
            [bracketX, bracketY - 0.11, halfD + 0.22]
        ];
        for (let bi = 0; bi < ballCoords.length; bi++) {
            const [bx, by, bz] = ballCoords[bi];
            const ball = makeMesh(`pawn_gold_ball_${bi + 1}`, ballGeo, matBrass);
            ball.position.set(bx, by, bz);
            animGroup.add(ball);
            makeStrutBetween(`pawn_ball_stem_${bi + 1}`, [bx, bracketY + 0.08, bz], [bx, by + rBall * 0.6, bz], 0.008, matBrass, { parent: animGroup });
        }
        ballGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.008, halfD + 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.sillY + 0.105, -0.01], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_pawn_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(grilleOff, { name: 'col_security_grille', type: 'box', parentNode: grillePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}