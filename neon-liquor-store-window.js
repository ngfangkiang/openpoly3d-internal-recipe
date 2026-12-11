// Asset: neon_liquor_store_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular urban storefront window with backlit liquor display shelves, 3D neon tubes, marquee lightbox, optional awning & security grille.

export const meta = {
    id: 'neon_liquor_store_window',
    name: 'Neon Liquor Store Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'neon_signage', 'storefront_display'],
    sceneTags: ['urban', 'neon', 'liquor_store', 'storefront', 'window', 'modular', 'nightlife'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_neon', options: ['midnight_neon', 'retro_brick', 'cyber_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        shelfRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasAwning: { type: 'boolean', group: 'structure', default: true },
        hasSecurityGrille: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Midnight Neon Storefront', values: { colorway: 'midnight_neon', accentColor: '', wallHeight: 3.0, shelfRows: 2, hasAwning: true, hasSecurityGrille: false, nightMode: false } },
        compact_min: { label: 'Compact Brick Window', values: { colorway: 'retro_brick', accentColor: '', wallHeight: 2.6, shelfRows: 1, hasAwning: false, hasSecurityGrille: false, nightMode: false } },
        grand_max: { label: 'Tall Fortified Spirits Bay', values: { colorway: 'midnight_neon', accentColor: '', wallHeight: 3.4, shelfRows: 3, hasAwning: true, hasSecurityGrille: true, nightMode: false } },
        night_or_state: { label: 'Late Night Neon Glow', values: { colorway: 'midnight_neon', accentColor: '#FF2E88', wallHeight: 3.0, shelfRows: 3, hasAwning: true, hasSecurityGrille: false, nightMode: true } },
        alt_silhouette: { label: 'Cyber Jade Barred Window', values: { colorway: 'cyber_jade', accentColor: '#00E5FF', wallHeight: 3.2, shelfRows: 2, hasAwning: false, hasSecurityGrille: true, nightMode: false } }
    },
    relatedAssets: ['neon_liquor_store_door', 'corner_bodega_pillar', 'alley_dumpster_station', 'street_neon_sign_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_neon', 'retro_brick', 'cyber_jade'], 'midnight_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const shelfRows = clampInt(options.shelfRows, 1, 3, 2);
    const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
    const hasSecurityGrille = options.hasSecurityGrille !== undefined ? Boolean(options.hasSecurityGrille) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shelfRows, hasAwning, hasSecurityGrille, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_neon: {
            wall: '#3B4252', trim: '#252A34', dado: '#1E2D3B', wood: '#5A3A24',
            metal: '#2F3540', brass: '#D4A24C', awning: '#9E2A3B', awningAlt: '#E9DFCE',
            neonA: '#FF2E88', neonB: '#00E5FF', shelfLed: '#FF9E2C'
        },
        retro_brick: {
            wall: '#8B4A3C', trim: '#4F4A46', dado: '#2E403B', wood: '#6E4726',
            metal: '#363A40', brass: '#D8A64A', awning: '#2C5E43', awningAlt: '#F0E4CC',
            neonA: '#FF5E3A', neonB: '#FFD166', shelfLed: '#FFAC41'
        },
        cyber_jade: {
            wall: '#2D3A40', trim: '#1D262B', dado: '#16353B', wood: '#43362E',
            metal: '#3C4A54', brass: '#C8A458', awning: '#1E5B6B', awningAlt: '#D6EEF2',
            neonA: '#00E5FF', neonB: '#FF3B6B', shelfLed: '#38F2AF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_neon;
    const neonPrimaryHex = resolveHex(accentColor, pal.neonA);
    const neonSecondaryHex = pal.neonB;
    const shelfLedHex = pal.shelfLed;

    const winHVal = clamp(wallHeight - 1.40, 1.20, 1.72, 1.54);
    const dadoHVal = 0.62;
    const corniceHVal = 0.20;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: dadoHVal,
        corniceH: corniceHVal,
        winW: 1.48,
        winH: winHVal,
        windowTopY: dadoHVal + winHVal,
        sidePierW: (2.0 - 1.48) * 0.5,
        recessDepth: 0.28,
        shelfRows,
        hasAwning: hasAwning ? 1 : 0,
        hasSecurityGrille: hasSecurityGrille ? 1 : 0,
        rTube: 0.011,
        rBar: 0.0085
    });

    const matWall = makeMat('mat_store_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_store_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_store_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.44, metalness: 0.06, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_store_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matMetal = makeMat('mat_store_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_store_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matAwning = makeMat('mat_store_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matAwningAlt = makeMat('mat_store_awning_alt', 'cloth_accent', {
        color: pal.awningAlt, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_store_glass', 'glass_clear', {
        color: '#9ADBF5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
    });
    const matBottleAmber = makeMat('mat_bottle_amber', 'primary_surface', {
        color: '#B85C1C', roughness: 0.12, metalness: 0.16
    });
    const matBottleEmerald = makeMat('mat_bottle_emerald', 'primary_surface', {
        color: '#1E7A46', roughness: 0.12, metalness: 0.16
    });
    const matBottleRuby = makeMat('mat_bottle_ruby', 'primary_surface', {
        color: '#9C1F3B', roughness: 0.13, metalness: 0.16
    });
    const matBottleClear = makeMat('mat_bottle_clear', 'primary_surface', {
        color: '#C8E6F5', roughness: 0.10, metalness: 0.20
    });
    const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
        color: neonPrimaryHex, roughness: 0.14, metalness: 0.05,
        emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.45,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
        color: neonSecondaryHex, roughness: 0.14, metalness: 0.05,
        emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.40,
        nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.75
    });
    const matShelfLed = makeMat('mat_shelf_led', 'emissive_core', {
        color: shelfLedHex, roughness: 0.18, metalness: 0.04,
        emissive: shelfLedHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: shelfLedHex, dayEmissiveIntensity: 0.25,
        nightEmissive: shelfLedHex, nightEmissiveIntensity: 1.45
    });

    const marqueeDecal = makeCanvasDecal('decal_liquor_marquee', (ctx, w, h) => {
        ctx.fillStyle = '#141720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonPrimaryHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = neonSecondaryHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = neonPrimaryHex;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIQUOR & SPIRITS', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = neonSecondaryHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('FINE WINE  •  CRAFT BEER  •  OPEN LATE', w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const windowSignDecal = makeCanvasDecal('decal_window_open', (ctx, w, h) => {
        ctx.fillStyle = '#10131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonSecondaryHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = neonPrimaryHex;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPEN 24H', w * 0.5, h * 0.40, w - 44);
        ctx.fillStyle = '#FFE4A8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('COLD DRINKS', w * 0.5, h * 0.76, w - 44);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_neon;
        const nA = rHex(applied.accentColor, p.neonA);
        if (matByName.mat_store_wall) matByName.mat_store_wall.color.set(p.wall);
        if (matByName.mat_store_trim) matByName.mat_store_trim.color.set(p.trim);
        if (matByName.mat_store_dado) matByName.mat_store_dado.color.set(p.dado);
        if (matByName.mat_store_wood) matByName.mat_store_wood.color.set(p.wood);
        if (matByName.mat_store_metal) matByName.mat_store_metal.color.set(p.metal);
        if (matByName.mat_store_brass) matByName.mat_store_brass.color.set(p.brass);
        if (matByName.mat_store_awning) matByName.mat_store_awning.color.set(p.awning);
        if (matByName.mat_store_awning_alt) matByName.mat_store_awning_alt.color.set(p.awningAlt);
        if (matByName.mat_neon_primary) {
            matByName.mat_neon_primary.color.set(nA);
            setDayEmissive(matByName.mat_neon_primary, nA, 0.45);
            setNightEmissive(matByName.mat_neon_primary, nA, 1.85);
        }
        if (matByName.mat_neon_secondary) {
            matByName.mat_neon_secondary.color.set(p.neonB);
            setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.40);
            setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.75);
        }
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(p.shelfLed);
            setDayEmissive(matByName.mat_shelf_led, p.shelfLed, 0.25);
            setNightEmissive(matByName.mat_shelf_led, p.shelfLed, 1.45);
        }
        if (matByName.decal_liquor_marquee) {
            setDayEmissive(matByName.decal_liquor_marquee, '#FFFFFF', 0.30);
            setNightEmissive(matByName.decal_liquor_marquee, '#FFFFFF', 1.25);
        }
        if (matByName.decal_window_open) {
            setDayEmissive(matByName.decal_window_open, '#FFFFFF', 0.35);
            setNightEmissive(matByName.decal_window_open, '#FFFFFF', 1.35);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;

    // 1. Primary 2.000m Structural Shell (flat x = ±1.000m mating faces, non-overlapping Y courses)
    const dadoBase = markNamedPart(makeMesh(
        'store_dado_wall',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoTilePanel = markNamedPart(makeMesh(
        'store_dado_tile_panel',
        makeRecessedPanel(1.92, L.dadoH - 0.14, 0.036, 0.045, 0.020, 0.008),
        matDado
    ));
    dadoTilePanel.position.set(0, L.dadoH * 0.5 - 0.01, L.wallD * 0.5 + 0.018);
    animGroup.add(dadoTilePanel);

    const baseboard = makeMesh(
        'store_baseboard_plinth',
        makeRoundedBox(1.988, 0.09, L.wallD + 0.045, 0.010, 1, 2.6),
        matTrim
    );
    baseboard.position.set(0, 0.045, 0.005);
    animGroup.add(baseboard);

    const pierGeo = makeRoundedBox(L.sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.winH + 0.06, 0.042, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`store_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + L.winH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(`store_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.winW * 0.5 + 0.085), L.dadoH + L.winH * 0.5, L.wallD * 0.5 + 0.021);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.windowTopY;
    const headerWall = markNamedPart(makeMesh(
        'store_header_wall',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerWall.position.set(0, L.windowTopY + headerH * 0.5, 0);
    animGroup.add(headerWall);

    const cornice = markNamedPart(makeMesh(
        'store_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0.012);
    animGroup.add(cornice);

    const copingCap = makeMesh(
        'store_parapet_coping',
        makeRoundedBox(1.988, 0.042, L.wallD + 0.095, 0.010, 1, 2.6),
        matMetal
    );
    copingCap.position.set(0, L.wallH + 0.021 - 0.012, 0.012);
    animGroup.add(copingCap);

    // Subtle protruding brick relief accents inboard of x = ±0.85m
    const brickGeo = makeRoundedBox(0.18, 0.085, 0.018, 0.006, 1, 2.5);
    const brickCoords = [
        [-0.86, L.dadoH + 0.34, L.wallD * 0.5 + 0.009],
        [0.86, L.dadoH + 0.88, L.wallD * 0.5 + 0.009],
        [-0.86, L.dadoH + 1.18, -L.wallD * 0.5 - 0.009],
        [0.84, L.dadoH + 0.44, -L.wallD * 0.5 - 0.009]
    ];
    for (let i = 0; i < brickCoords.length; i++) {
        const b = makeMesh(`store_brick_relief_${i + 1}`, brickGeo, matTrim);
        b.position.set(brickCoords[i][0], brickCoords[i][1], brickCoords[i][2]);
        animGroup.add(b);
    }
    brickGeo.dispose();

    // Window sill ledge (proud of front dado, inset from x = ±1.0)
    const sillMesh = markNamedPart(makeMesh(
        'store_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.068, L.wallD + 0.11, 0.012, 1, 2.6)),
        matTrim
    ));
    sillMesh.position.set(0, L.dadoH, 0.025);
    animGroup.add(sillMesh);

    // 2. Recessed Display Window Bay & Glazing
    const windowBay = markNamedPart(makeMesh(
        'store_window_bay',
        makeRecessedPanel(L.winW, L.winH, L.wallD, 0.055, L.recessDepth, 0.010),
        matMetal
    ));
    windowBay.position.set(0, L.dadoH + L.winH * 0.5, 0);
    windowBay.userData.aoOccluder = false;
    animGroup.add(windowBay);

    const interiorBackZ = L.wallD * 0.5 - L.recessDepth + 0.012;
    const innerW = L.winW - 0.13;
    const innerH = L.winH - 0.13;
    const backPanel = makeMesh(
        'display_back_panel',
        makeRoundedBox(innerW, innerH, 0.018, 0.005, 1, 2.5),
        matWood
    );
    backPanel.position.set(0, L.dadoH + L.winH * 0.5, interiorBackZ);
    animGroup.add(backPanel);

    const windowGlass = markNamedPart(makeMesh(
        'store_window_glass',
        makeRoundedBox(innerW + 0.02, innerH + 0.02, 0.012, 0.002, 1, 2.4),
        matGlass,
        false
    ));
    windowGlass.position.set(0, L.dadoH + L.winH * 0.5, L.wallD * 0.5 - 0.024);
    animGroup.add(windowGlass);

    // Anodized brass-trimmed vertical mullions stepped cleanly in front of glass
    const mullionGeo = makeRoundedBox(0.028, innerH + 0.04, 0.024, 0.005, 1, 2.6);
    for (const [mi, mx] of [-0.46, 0.46].entries()) {
        const mullion = makeMesh(`window_mullion_${mi + 1}`, mullionGeo, matBrass);
        mullion.position.set(mx, L.dadoH + L.winH * 0.5, L.wallD * 0.5 - 0.008);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    // 3. Tiered Liquor Display Shelves, Backlit LEDs & Sculpted Bottles
    const bottleMats = [matBottleAmber, matBottleEmerald, matBottleRuby, matBottleClear];
    const tallBottleGeo = makeLatheProfile([
        [0.0, 0.0], [0.030, 0.0], [0.032, 0.016], [0.031, 0.135],
        [0.026, 0.165], [0.012, 0.195], [0.012, 0.245], [0.014, 0.252], [0.0, 0.252]
    ], 8);
    const stoutBottleGeo = makeLatheProfile([
        [0.0, 0.0], [0.038, 0.0], [0.040, 0.018], [0.039, 0.110],
        [0.030, 0.145], [0.014, 0.165], [0.014, 0.205], [0.016, 0.212], [0.0, 0.212]
    ], 8);
    const capGeo = makeLatheProfile([
        [0.0, 0.0], [0.014, 0.0], [0.014, 0.022], [0.012, 0.026], [0.0, 0.026]
    ], 8);

    const shelfSpanW = innerW - 0.06;
    const shelfD = 0.145;
    const shelfZ = interiorBackZ + 0.010 + shelfD * 0.5;
    const shelfBaseY = L.dadoH + 0.14;
    const shelfStepY = Math.min(0.32, (L.winH - 0.56) / Math.max(1, L.shelfRows));
    const shelfGeo = makeRoundedBox(shelfSpanW, 0.022, shelfD, 0.005, 1, 2.5);
    const ledStripGeo = makeRoundedBox(shelfSpanW - 0.08, 0.010, 0.012, 0.003, 1, 2.4);
    const bracketGeo = makeRoundedBox(0.020, 0.065, shelfD * 0.72, 0.004, 1, 2.6);

    for (let r = 0; r < L.shelfRows; r++) {
        const sy = shelfBaseY + r * shelfStepY;
        const shelf = markNamedPart(makeMesh(`display_shelf_${r + 1}`, shelfGeo, matWood));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);

        const led = makeMesh(`display_shelf_led_${r + 1}`, ledStripGeo, matShelfLed, false);
        led.position.set(0, sy - 0.014, interiorBackZ + 0.022);
        animGroup.add(led);

        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`shelf_bracket_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
            brk.position.set(sgn * (shelfSpanW * 0.38), sy - 0.036, interiorBackZ + 0.052);
            animGroup.add(brk);
        }

        const bottlesPerRow = 5;
        for (let bi = 0; bi < bottlesPerRow; bi++) {
            const u = (bi + 0.5) / bottlesPerRow;
            const jitterX = (rand() - 0.5) * 0.024;
            const jitterZ = (rand() - 0.5) * 0.022;
            const bx = -shelfSpanW * 0.44 + u * shelfSpanW * 0.88 + jitterX;
            const bz = shelfZ + jitterZ;
            const isStout = (r + bi) % 3 === 1;
            const bMat = bottleMats[(r * 2 + bi) % bottleMats.length];
            const bMesh = makeMesh(`liquor_bottle_${r + 1}_${bi + 1}`, isStout ? stoutBottleGeo : tallBottleGeo, bMat);
            bMesh.position.set(bx, sy + 0.010, bz);
            bMesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(bMesh);

            const capMesh = makeMesh(`liquor_cap_${r + 1}_${bi + 1}`, capGeo, matBrass);
            capMesh.position.set(bx, sy + (isStout ? 0.214 : 0.254), bz);
            animGroup.add(capMesh);
        }
    }
    shelfGeo.dispose();
    ledStripGeo.dispose();
    bracketGeo.dispose();
    tallBottleGeo.dispose();
    stoutBottleGeo.dispose();
    capGeo.dispose();

    // 4. Suspended 3D Neon Sign Assembly (Upper Display Window)
    const neonCenterY = L.windowTopY - 0.30;
    const neonZ = L.wallD * 0.5 - 0.072;
    const neonFrameW = 1.12;
    const neonFrameH = 0.30;

    // Hanging rods anchored into top of window recess
    for (const [hi, hx] of [-0.42, 0.42].entries()) {
        makeStrutBetween(
            `neon_hanger_${hi + 1}`,
            [hx, L.windowTopY - 0.04, neonZ],
            [hx, neonCenterY + neonFrameH * 0.5 - 0.01, neonZ],
            0.006, matMetal, { embed: 0.014, radialSeg: 6, parent: animGroup }
        );
    }

    const neonBacker = markNamedPart(makeMesh(
        'neon_sign_backer',
        makeRoundedBox(neonFrameW, neonFrameH, 0.022, 0.010, 1, 2.5),
        matMetal
    ));
    neonBacker.position.set(0, neonCenterY, neonZ - 0.012);
    animGroup.add(neonBacker);

    // Glowing "OPEN 24H" plaque on left side of backer
    const openPlaqueHost = makeMesh(
        'neon_open_plaque',
        makeRoundedBox(0.52, 0.24, 0.018, 0.008, 1, 2.5),
        matMetal
    );
    openPlaqueHost.position.set(-0.24, neonCenterY, neonZ + 0.006);
    animGroup.add(openPlaqueHost);
    mountSurfaceDecal('decal_open_24h', openPlaqueHost, windowSignDecal, [0.49, 0.215], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Sculpted 3D Neon Cocktail Glass Icon on right side of backer
    const gx = 0.28;
    const gy = neonCenterY;
    const gz = neonZ + 0.018;
    const glassCupTube = makeTaperedTube([
        [gx - 0.11, gy + 0.095, gz],
        [gx + 0.11, gy + 0.095, gz],
        [gx, gy - 0.015, gz],
        [gx - 0.11, gy + 0.095, gz]
    ], L.rTube, 20, 8, { closed: false });
    const neonGlassCup = markNamedPart(makeMesh('neon_cocktail_cup', glassCupTube, matNeonPrimary, false));
    animGroup.add(neonGlassCup);

    const glassStemTube = makeTaperedTube([
        [gx, gy - 0.015, gz],
        [gx, gy - 0.105, gz]
    ], L.rTube * 0.92, 8, 8);
    const glassBaseTube = makeTaperedTube([
        [gx - 0.068, gy - 0.105, gz],
        [gx + 0.068, gy - 0.105, gz]
    ], L.rTube * 0.92, 8, 8);
    animGroup.add(
        makeMesh('neon_cocktail_stem', glassStemTube, matNeonSecondary, false),
        makeMesh('neon_cocktail_base', glassBaseTube, matNeonSecondary, false)
    );

    const neonOlive = makeMesh('neon_cocktail_olive', new THREE.SphereGeometry(0.020, 8, 8), matShelfLed, false);
    neonOlive.position.set(gx + 0.024, gy + 0.056, gz + 0.004);
    animGroup.add(neonOlive);

    // Outer neon border rail framing the upper display sign
    const borderLoop = makeTaperedTube([
        [-neonFrameW * 0.48, neonCenterY - neonFrameH * 0.44, gz - 0.004],
        [neonFrameW * 0.48, neonCenterY - neonFrameH * 0.44, gz - 0.004],
        [neonFrameW * 0.48, neonCenterY + neonFrameH * 0.44, gz - 0.004],
        [-neonFrameW * 0.48, neonCenterY + neonFrameH * 0.44, gz - 0.004]
    ], L.rTube * 0.85, 28, 8, { closed: true });
    animGroup.add(makeMesh('neon_border_tube', borderLoop, matNeonSecondary, false));

    // 5. Exterior Marquee Lightbox Signboard (strictly above awning clearance)
    const marqueeY = L.windowTopY + 0.32;
    const marqueeW = 1.76;
    const marqueeH = 0.32;
    const marqueeBox = markNamedPart(makeMesh(
        'store_marquee_box',
        makeRecessedPanel(marqueeW, marqueeH, 0.10, 0.028, 0.032, 0.008),
        matMetal
    ));
    marqueeBox.position.set(0, marqueeY, L.wallD * 0.5 + 0.05);
    animGroup.add(marqueeBox);

    const marqueeFace = makeMesh(
        'store_marquee_face',
        makeRoundedBox(marqueeW - 0.06, marqueeH - 0.06, 0.016, 0.003, 1, 2.4),
        matTrim
    );
    marqueeFace.position.set(0, marqueeY, L.wallD * 0.5 + 0.072);
    animGroup.add(marqueeFace);
    mountSurfaceDecal('decal_marquee_front', marqueeFace, marqueeDecal, [marqueeW - 0.07, marqueeH - 0.07], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Twin exterior bullet downlights illuminating the marquee
    const lampHoodGeo = makeLatheProfile([
        [0.0, 0.0], [0.022, 0.0], [0.044, -0.055], [0.040, -0.060], [0.0, -0.048]
    ], 10);
    for (const [li, lx] of [-0.56, 0.56].entries()) {
        makeStrutBetween(
            `marquee_lamp_arm_${li + 1}`,
            [lx, marqueeY + marqueeH * 0.5 + 0.05, L.wallD * 0.5 - 0.01],
            [lx, marqueeY + marqueeH * 0.5 + 0.07, L.wallD * 0.5 + 0.22],
            0.010, matMetal, { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
        const hood = makeMesh(`marquee_lamp_hood_${li + 1}`, lampHoodGeo, matMetal);
        hood.position.set(lx, marqueeY + marqueeH * 0.5 + 0.07, L.wallD * 0.5 + 0.22);
        hood.rotation.x = 0.28;
        animGroup.add(hood);
    }
    lampHoodGeo.dispose();

    // 6. Optional Sloped Storefront Awning (structure knob)
    if (hasAwning) {
        const awningW = 1.84;
        const awningBackY = L.windowTopY + 0.08;
        const awningFrontY = L.windowTopY - 0.14;
        const awningBackZ = L.wallD * 0.5 + 0.01;
        const awningFrontZ = L.wallD * 0.5 + 0.44;

        const awningBar = makeMesh(
            'awning_wall_bar',
            makeRoundedBox(awningW + 0.04, 0.044, 0.044, 0.008, 1, 2.5),
            matMetal
        );
        awningBar.position.set(0, awningBackY, awningBackZ + 0.014);
        animGroup.add(awningBar);

        const stripeCount = 7;
        const stripeW = awningW / stripeCount;
        const slopeLen = Math.hypot(awningFrontZ - awningBackZ, awningBackY - awningFrontY);
        const slopeAng = Math.atan2(awningBackY - awningFrontY, awningFrontZ - awningBackZ);
        const stripeGeo = makeRoundedBox(stripeW - 0.004, 0.032, slopeLen, 0.008, 1, 2.4);
        const valanceGeo = makeBeveledExtrude([
            [-stripeW * 0.48, 0.045], [stripeW * 0.48, 0.045],
            [stripeW * 0.48, -0.025], [0, -0.055], [-stripeW * 0.48, -0.025]
        ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.005 });

        for (let si = 0; si < stripeCount; si++) {
            const sx = -awningW * 0.5 + (si + 0.5) * stripeW;
            const sMat = si % 2 === 0 ? matAwning : matAwningAlt;
            const panel = makeMesh(`awning_stripe_${si + 1}`, stripeGeo, sMat);
            panel.position.set(sx, (awningBackY + awningFrontY) * 0.5, (awningBackZ + awningFrontZ) * 0.5);
            panel.rotation.x = slopeAng;
            animGroup.add(panel);

            const val = makeMesh(`awning_valance_${si + 1}`, valanceGeo, sMat);
            val.position.set(sx, awningFrontY - 0.048, awningFrontZ - 0.012);
            animGroup.add(val);
        }
        stripeGeo.dispose();
        valanceGeo.dispose();

        // Twin diagonal iron support struts anchoring awning to piers
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `awning_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (awningW * 0.46), L.windowTopY - 0.36, L.wallD * 0.5 - 0.01],
                [sgn * (awningW * 0.46), awningFrontY + 0.02, awningFrontZ - 0.05],
                0.012, matMetal, { embed: 0.016, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 7. Optional Exterior Steel Security Grille (structure knob)
    if (hasSecurityGrille) {
        const grilleW = L.winW + 0.06;
        const grilleH = L.winH - 0.06;
        const grilleZ = L.wallD * 0.5 + 0.036;
        const grilleCY = L.dadoH + L.winH * 0.5;

        const hRailGeo = makeRoundedBox(grilleW, 0.028, 0.024, 0.005, 1, 2.6);
        for (const [ri, ry] of [L.dadoH + 0.09, grilleCY, L.windowTopY - 0.09].entries()) {
            const rail = makeMesh(`security_rail_${ri + 1}`, hRailGeo, matMetal);
            rail.position.set(0, ry, grilleZ);
            animGroup.add(rail);
        }
        hRailGeo.dispose();

        const barCount = 9;
        const vBarGeo = makeRoundedBox(L.rBar * 2, grilleH, L.rBar * 2, 0.003, 1, 2.6);
        for (let bi = 0; bi < barCount; bi++) {
            const bx = -grilleW * 0.46 + (bi / (barCount - 1)) * grilleW * 0.92;
            const bar = makeMesh(`security_bar_${bi + 1}`, vBarGeo, matMetal);
            bar.position.set(bx, grilleCY, grilleZ + 0.006);
            animGroup.add(bar);
        }
        vBarGeo.dispose();

        for (const sgn of [-1, 1]) {
            for (const [bi, by] of [L.dadoH + 0.09, L.windowTopY - 0.09].entries()) {
                makeStrutBetween(
                    `security_anchor_${sgn > 0 ? 'l' : 'r'}_${bi + 1}`,
                    [sgn * (grilleW * 0.5 - 0.02), by, L.wallD * 0.5 - 0.01],
                    [sgn * (grilleW * 0.5 - 0.02), by, grilleZ + 0.005],
                    0.010, matBrass, { embed: 0.010, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // 8. Back-3/4 Utility Detail (breaker box, neon transformer & conduit pipes on -Z face)
    const backFaceZ = -L.wallD * 0.5;
    const breakerBox = markNamedPart(makeMesh(
        'back_breaker_box',
        makeRoundedBox(0.32, 0.44, 0.11, 0.012, 1, 2.6),
        matMetal
    ));
    breakerBox.position.set(-0.56, 1.32, backFaceZ - 0.052);
    animGroup.add(breakerBox);

    const transformerBox = makeMesh(
        'back_neon_transformer',
        makeRoundedBox(0.26, 0.18, 0.10, 0.010, 1, 2.6),
        matTrim
    );
    transformerBox.position.set(0.48, L.windowTopY + 0.24, backFaceZ - 0.048);
    animGroup.add(transformerBox);

    const conduitPathA = makeTaperedTube([
        [-0.56, 1.52, backFaceZ - 0.032],
        [-0.56, L.windowTopY + 0.24, backFaceZ - 0.032],
        [0.36, L.windowTopY + 0.24, backFaceZ - 0.032]
    ], 0.012, 18, 8);
    const conduitPathB = makeTaperedTube([
        [-0.48, 1.12, backFaceZ - 0.032],
        [-0.48, 0.06, backFaceZ - 0.032]
    ], 0.012, 10, 8);
    animGroup.add(
        makeMesh('back_conduit_upper', conduitPathA, matBrass),
        makeMesh('back_conduit_lower', conduitPathB, matBrass)
    );

    const backVent = makeMesh(
        'back_vent_louver',
        makeRecessedPanel(0.42, 0.24, 0.048, 0.032, 0.024, 0.006, { face: '-z' }),
        matMetal
    );
    backVent.position.set(0.46, 0.34, backFaceZ - 0.024);
    animGroup.add(backVent);

    // 9. Sockets & Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.dadoH + 0.034, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_storefront_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}