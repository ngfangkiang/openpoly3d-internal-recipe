// Asset: office_glass_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'office_glass_wall',
    name: 'Office Glass Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'glass_partition', 'night_illuminated'],
    sceneTags: ['office', 'glass', 'wall', 'modular', 'interior', 'modern', 'partition', 'corporate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_aluminum', options: ['nordic_aluminum', 'obsidian_loft', 'warm_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionCols: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPrivacyBand: { type: 'boolean', group: 'structure', default: true },
        hasRoomTablet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Nordic Dual-Bay Wall', values: { colorway: 'nordic_aluminum', accentColor: '', wallHeight: 3.0, mullionCols: 2, hasPrivacyBand: true, hasRoomTablet: true, nightMode: false } },
        compact_min: { label: 'Compact Clear Partition', values: { colorway: 'nordic_aluminum', accentColor: '', wallHeight: 2.6, mullionCols: 1, hasPrivacyBand: false, hasRoomTablet: false, nightMode: false } },
        grand_max: { label: 'Executive Walnut Tri-Bay', values: { colorway: 'warm_walnut', accentColor: '', wallHeight: 3.4, mullionCols: 3, hasPrivacyBand: true, hasRoomTablet: true, nightMode: false } },
        night_or_state: { label: 'Night Mode Smart Wall', values: { colorway: 'obsidian_loft', accentColor: '#00E5FF', wallHeight: 2.8, mullionCols: 2, hasPrivacyBand: true, hasRoomTablet: true, nightMode: true } },
        alt_silhouette: { label: 'Obsidian Loft Tri-Bay', values: { colorway: 'obsidian_loft', accentColor: '#FF9E2C', wallHeight: 3.2, mullionCols: 3, hasPrivacyBand: false, hasRoomTablet: true, nightMode: false } }
    },
    relatedAssets: ['office_glass_door_wall', 'office_corner_mullion_post', 'office_acoustic_solid_wall', 'office_ceiling_grid_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_aluminum', 'obsidian_loft', 'warm_walnut'], 'nordic_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionCols = clampInt(options.mullionCols, 1, 3, 2);
    const hasPrivacyBand = options.hasPrivacyBand !== undefined ? Boolean(options.hasPrivacyBand) : true;
    const hasRoomTablet = options.hasRoomTablet !== undefined ? Boolean(options.hasRoomTablet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionCols, hasPrivacyBand, hasRoomTablet, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_aluminum: {
            frame: '#B8C4D0', trim: '#8F9BA8', dado: '#D9DFE6', acoustic: '#9AA8B8',
            gasket: '#2F353D', hardware: '#CFD8E3', glass: '#8FD3F4', frosted: '#DCEEF8', accent: '#00E5FF'
        },
        obsidian_loft: {
            frame: '#3A414A', trim: '#292F36', dado: '#4B525D', acoustic: '#383F48',
            gasket: '#1F2328', hardware: '#B8C4D0', glass: '#7FC5E8', frosted: '#C8DFEC', accent: '#00E5FF'
        },
        warm_walnut: {
            frame: '#7D5434', trim: '#5B3A21', dado: '#E4DCD0', acoustic: '#9C8D7B',
            gasket: '#342B24', hardware: '#D4A24C', glass: '#95D6F0', frosted: '#E4EFF5', accent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_aluminum;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.24,
        plinthH: 0.14,
        dadoH: 0.28,
        dadoD: 0.216,
        sillTopY: 0.42,
        headerH: 0.26,
        headerBotY: wallHeight - 0.26,
        openingH: wallHeight - 0.68,
        stileW: 0.11,
        stileD: 0.192,
        innerW: 1.78,
        mullionW: 0.068,
        mullionD: 0.152,
        transomH: 0.064,
        transomD: 0.128,
        transomY: wallHeight - 0.72,
        glassD: 0.026,
        frostedD: 0.036,
        gasketD: 0.056,
        privacyBandH: 0.48,
        privacyBandY: 0.42 + (wallHeight - 0.72 - 0.42) * 0.45,
        rClamp: 0.022,
        rBolt: 0.008,
        rPuck: 0.034
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const isWoodFrame = colorway === 'warm_walnut';

    const matFrame = makeMat('mat_office_frame', isWoodFrame ? 'wood_natural' : 'metal_hardware', {
        color: pal.frame,
        roughness: isWoodFrame ? 0.68 : 0.30,
        metalness: isWoodFrame ? 0.04 : 0.56,
        hdrMetalness: isWoodFrame ? 0.06 : 0.88,
        microKind: isWoodFrame ? 'wood' : 'metal',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_office_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.34,
        hdrMetalness: 0.62,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_office_dado', 'primary_surface', {
        color: pal.dado,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matAcoustic = makeMat('mat_office_acoustic', 'cloth_accent', {
        color: pal.acoustic,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'cloth_fold',
        aoYRange: [0, L.wallH]
    });
    const matGasket = makeMat('mat_office_gasket', 'secondary_trim', {
        color: pal.gasket,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_office_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_office_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer'
    });
    const matFrosted = makeMat('mat_office_frosted', 'glass_clear', {
        color: pal.frosted,
        roughness: 0.38,
        metalness: 0.06,
        transparent: true,
        opacity: 0.66,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'inner'
    });
    const matLed = makeMat('mat_office_led', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_suite_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(26, 26, w - 52, 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('402', w * 0.5, 118, w - 40);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('STUDIO', w * 0.5, 168, w - 40);
        ctx.fillStyle = '#8FA0B2';
        ctx.font = '18px sans-serif';
        ctx.fillText('MEETING ZONE', w * 0.5, 212, w - 40);
    }, { size: 256, roughness: 0.32, metalness: 0.25, transparent: false });

    const matOutletDecal = makeCanvasDecal('decal_floor_outlet', (ctx, w, h) => {
        ctx.fillStyle = '#CFD6DE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525964';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(36, 48, 72, 92);
        ctx.fillRect(148, 48, 72, 92);
        ctx.fillStyle = '#525964';
        ctx.fillRect(52, 68, 12, 34);
        ctx.fillRect(80, 68, 12, 34);
        ctx.fillRect(64, 110, 16, 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(166, 74, 36, 26);
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AC / LAN', w * 0.5, 198, w - 28);
    }, { size: 256, roughness: 0.42, metalness: 0.18, transparent: false });

    const matTabletScreen = makeCanvasDecal('decal_room_tablet', (ctx, w, h) => {
        ctx.fillStyle = '#121821';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B2533';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(16, 16, w - 32, 18);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ROOM 4B', 38, 102, w - 76);
        ctx.fillStyle = '#3FB950';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('AVAILABLE', 38, 152, w - 76);
        ctx.fillStyle = '#243245';
        ctx.fillRect(36, 186, w - 72, 74);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NEXT: 14:00', 52, 222, w - 104);
        ctx.fillStyle = '#CFD8E3';
        ctx.font = '22px sans-serif';
        ctx.fillText('Design Sync', 52, 250, w - 104);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(36, 290, w - 72, 46);
        ctx.fillStyle = '#121821';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOOK NOW', w * 0.5, 321, w - 96);
    }, {
        width: 256, height: 384, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_aluminum;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_office_frame) matByName.mat_office_frame.color.set(p.frame);
        if (matByName.mat_office_trim) matByName.mat_office_trim.color.set(p.trim);
        if (matByName.mat_office_dado) matByName.mat_office_dado.color.set(p.dado);
        if (matByName.mat_office_acoustic) matByName.mat_office_acoustic.color.set(p.acoustic);
        if (matByName.mat_office_gasket) matByName.mat_office_gasket.color.set(p.gasket);
        if (matByName.mat_office_hardware) matByName.mat_office_hardware.color.set(p.hardware);
        if (matByName.mat_office_glass) matByName.mat_office_glass.color.set(p.glass);
        if (matByName.mat_office_frosted) matByName.mat_office_frosted.color.set(p.frosted);
        if (matByName.mat_office_led) {
            matByName.mat_office_led.color.set(acc);
            setDayEmissive(matByName.mat_office_led, acc, 0.35);
            setNightEmissive(matByName.mat_office_led, acc, 1.55);
        }
        if (matByName.decal_room_tablet) {
            setDayEmissive(matByName.decal_room_tablet, acc, 0.35);
            setNightEmissive(matByName.decal_room_tablet, acc, 1.15);
        }
    });

    // --- 1. Base Plinth & Kickplates (Exact 2.000m X-Mating) ---
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.072, 0.014, 0.004, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const kick = makeMesh(`wall_kickplate_${sgn > 0 ? 'front' : 'back'}`, kickGeo, matHardware);
        kick.position.set(0, 0.052, sgn * (L.wallD * 0.5 + 0.005));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    // --- 2. Lower Acoustic Dado & Sill Cap ---
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDado
    ));
    dadoCore.position.set(0, L.plinthH + L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const dadoPanelGeo = makeRecessedPanel(1.70, 0.20, 0.024, 0.026, 0.012, 0.004);
    for (const sgn of [-1, 1]) {
        const dp = markNamedPart(makeMesh(`wall_dado_panel_${sgn > 0 ? 'front' : 'back'}`, dadoPanelGeo, matAcoustic));
        dp.position.set(0, L.plinthH + L.dadoH * 0.5, sgn * (L.dadoD * 0.5 + 0.006));
        if (sgn < 0) dp.rotation.y = Math.PI;
        animGroup.add(dp);
    }
    dadoPanelGeo.dispose();

    const sillCap = markNamedPart(makeMesh(
        'wall_sill_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.026, L.dadoD + 0.018, 0.006, 1, 2.5)),
        matFrame
    ));
    sillCap.position.set(0, L.sillTopY + 0.005, 0);
    animGroup.add(sillCap);

    // --- 3. Header Beam, Cornice Trim, Cove LED & Ceiling Tracks ---
    const headerBeam = markNamedPart(makeMesh(
        'wall_header_beam',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDado
    ));
    headerBeam.position.set(0, L.wallH - L.headerH * 0.5, 0);
    animGroup.add(headerBeam);

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.056, 0.020, 0.006, 1, 2.5));
    const coveLedGeo = makeRoundedBox(L.wallW - 0.048, 0.018, 0.016, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'back';
        const cor = makeMesh(`wall_cornice_${sideTag}`, corniceGeo, matFrame);
        cor.position.set(0, L.headerBotY + 0.036, sgn * (L.wallD * 0.5 + 0.006));
        animGroup.add(cor);

        const led = markNamedPart(makeMesh(`wall_cove_led_${sideTag}`, coveLedGeo, matLed, false));
        led.position.set(0, L.headerBotY + 0.074, sgn * (L.wallD * 0.5 + 0.004));
        animGroup.add(led);
    }
    corniceGeo.dispose();
    coveLedGeo.dispose();

    const trackGeo = makeRoundedBox(L.wallW - 0.024, 0.024, 0.036, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const track = makeMesh(`wall_ceiling_track_${sgn > 0 ? 'front' : 'back'}`, trackGeo, matTrim);
        track.position.set(0, L.wallH - 0.004, sgn * 0.068);
        animGroup.add(track);
    }
    trackGeo.dispose();

    // --- 4. End Stiles, Transom Bar & Corner Gussets ---
    const stileGeo = makeRoundedBox(L.stileW, L.openingH, L.stileD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`wall_stile_${tag}`, stileGeo, matFrame));
        stile.position.set(sgn * (L.wallW * 0.5 - L.stileW * 0.5), L.sillTopY + L.openingH * 0.5, 0);
        animGroup.add(stile);
    }
    stileGeo.dispose();

    const transomBar = markNamedPart(makeMesh(
        'wall_transom_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012, L.transomH, L.transomD, 0.007, 1, 2.5)),
        matFrame
    ));
    transomBar.position.set(0, L.transomY, 0);
    animGroup.add(transomBar);

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.064, 0.016, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 8);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gName = `wall_gusset_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const gMesh = makeMesh(gName, gussetGeo, matHardware);
            gMesh.position.set(sx * (L.wallW * 0.5 - L.stileW * 0.5), L.headerBotY - 0.052, sz * (L.stileD * 0.5 + 0.004));
            animGroup.add(gMesh);

            const bMesh = makeMesh(`${gName}_bolt`, boltGeo, matTrim);
            bMesh.position.set(sx * (L.wallW * 0.5 - L.stileW * 0.5), L.headerBotY - 0.052, sz * (L.stileD * 0.5 + 0.010));
            animGroup.add(bMesh);
        }
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    // --- 5. Mullions, Glazing Gaskets, Tempered Glass & Privacy Band ---
    const baySpan = (L.innerW - (mullionCols - 1) * L.mullionW) / mullionCols;
    const lowerGlassH = (L.transomY - L.transomH * 0.5) - L.sillTopY;
    const lowerGlassY = L.sillTopY + lowerGlassH * 0.5;
    const upperGlassH = L.headerBotY - (L.transomY + L.transomH * 0.5);
    const upperGlassY = (L.transomY + L.transomH * 0.5) + upperGlassH * 0.5;

    if (mullionCols > 1) {
        const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.openingH, L.mullionD, 0.008, 1, 2.5));
        for (let m = 1; m < mullionCols; m++) {
            const mx = -L.innerW * 0.5 + m * baySpan + (m - 0.5) * L.mullionW;
            const mullion = markNamedPart(makeMesh(`wall_mullion_${m}`, mullionGeo, matFrame));
            mullion.position.set(mx, L.sillTopY + L.openingH * 0.5, 0);
            animGroup.add(mullion);
        }
        mullionGeo.dispose();
    }

    const clampGeo = makeLatheProfile([
        [0, -0.014], [L.rClamp, -0.014], [L.rClamp, 0.008], [L.rClamp * 0.78, 0.014], [0, 0.014]
    ], 12);
    clampGeo.rotateX(Math.PI * 0.5);

    const lowerGlassGeo = new THREE.BoxGeometry(baySpan + 0.016, lowerGlassH + 0.016, L.glassD);
    const upperGlassGeo = new THREE.BoxGeometry(baySpan + 0.016, upperGlassH + 0.016, L.glassD);
    const hGasketGeo = makeRoundedBox(baySpan + 0.004, 0.018, L.gasketD, 0.004, 1, 2.4);
    const vGasketGeo = makeRoundedBox(0.018, lowerGlassH + 0.004, L.gasketD, 0.004, 1, 2.4);

    for (let i = 0; i < mullionCols; i++) {
        const bx = -L.innerW * 0.5 + i * (baySpan + L.mullionW) + baySpan * 0.5;
        const idx = i + 1;

        const gMain = markNamedPart(makeMesh(`wall_glass_main_${idx}`, lowerGlassGeo, matGlass, false));
        gMain.position.set(bx, lowerGlassY, 0);
        animGroup.add(gMain);

        const gTop = makeMesh(`wall_glass_transom_${idx}`, upperGlassGeo, matGlass, false);
        gTop.position.set(bx, upperGlassY, 0);
        animGroup.add(gTop);

        const gSill = makeMesh(`wall_gasket_sill_${idx}`, hGasketGeo, matGasket);
        gSill.position.set(bx, L.sillTopY + 0.016, 0);
        const gTransBot = makeMesh(`wall_gasket_transom_bot_${idx}`, hGasketGeo, matGasket);
        gTransBot.position.set(bx, L.transomY - L.transomH * 0.5 - 0.004, 0);
        const gTransTop = makeMesh(`wall_gasket_transom_top_${idx}`, hGasketGeo, matGasket);
        gTransTop.position.set(bx, L.transomY + L.transomH * 0.5 + 0.004, 0);
        const gHead = makeMesh(`wall_gasket_head_${idx}`, hGasketGeo, matGasket);
        gHead.position.set(bx, L.headerBotY - 0.006, 0);
        animGroup.add(gSill, gTransBot, gTransTop, gHead);

        for (const sgn of [-1, 1]) {
            const gv = makeMesh(`wall_gasket_v_${idx}_${sgn < 0 ? 'l' : 'r'}`, vGasketGeo, matGasket);
            gv.position.set(bx + sgn * (baySpan * 0.5 - 0.006), lowerGlassY, 0);
            animGroup.add(gv);
        }

        if (hasPrivacyBand) {
            const frostPane = markNamedPart(makeMesh(
                `wall_privacy_frost_${idx}`,
                new THREE.BoxGeometry(baySpan - 0.012, L.privacyBandH, L.frostedD),
                matFrosted,
                false
            ));
            frostPane.position.set(bx, L.privacyBandY, 0);
            animGroup.add(frostPane);

            const railGeo = makeRoundedBox(baySpan - 0.008, 0.016, L.frostedD + 0.014, 0.004, 1, 2.5);
            for (const sy of [-1, 1]) {
                const rail = makeMesh(`wall_privacy_rail_${idx}_${sy > 0 ? 't' : 'b'}`, railGeo, matHardware);
                rail.position.set(bx, L.privacyBandY + sy * (L.privacyBandH * 0.5 + 0.006), 0);
                animGroup.add(rail);
            }
            railGeo.dispose();

            const clampOffX = Math.max(0.08, baySpan * 0.5 - 0.075);
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const puck = makeMesh(`wall_privacy_clamp_${idx}_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matHardware);
                    puck.position.set(bx + sx * clampOffX, L.privacyBandY, sz * (L.frostedD * 0.5 + 0.004));
                    if (sz < 0) puck.rotation.y = Math.PI;
                    animGroup.add(puck);
                }
            }
        }
    }
    lowerGlassGeo.dispose();
    upperGlassGeo.dispose();
    hGasketGeo.dispose();
    vGasketGeo.dispose();
    clampGeo.dispose();

    // --- 6. Suite Plaque (Front Left Stile) & Interior Floor Outlet (Back Dado) ---
    const plaqueHost = markNamedPart(makeMesh(
        'wall_suite_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.115, 0.016, 0.004, 1, 2.5)),
        matHardware
    ));
    plaqueHost.position.set(-(L.wallW * 0.5 - L.stileW * 0.5), 1.56, L.stileD * 0.5 + 0.004);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('wall_suite_plaque_decal', plaqueHost, matPlaqueDecal, [0.068, 0.102], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const outletHost = markNamedPart(makeMesh(
        'wall_interior_outlet',
        makeRoundedBox(0.14, 0.095, 0.018, 0.005, 1, 2.5),
        matHardware
    ));
    outletHost.position.set(-0.56, L.plinthH + L.dadoH * 0.5, -(L.dadoD * 0.5 + 0.014));
    animGroup.add(outletHost);
    mountSurfaceDecal('wall_interior_outlet_decal', outletHost, matOutletDecal, [0.122, 0.078], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 7. Optional Smart Room-Booking Tablet & Interior Occupancy Sensor ---
    if (hasRoomTablet) {
        const tabletBracket = makeMesh(
            'room_tablet_bracket',
            makeRoundedBox(0.09, 0.06, 0.036, 0.006, 1, 2.5),
            matTrim
        );
        tabletBracket.position.set(0.895, 1.38, L.stileD * 0.5 + 0.008);
        animGroup.add(tabletBracket);

        const tabletBody = markNamedPart(makeMesh(
            'room_tablet_body',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.16, 0.22, 0.032, 0.014, 0.008, 0.005)),
            matTrim
        ));
        tabletBody.position.set(0.855, 1.38, L.stileD * 0.5 + 0.026);
        animGroup.add(tabletBody);

        const tabletBackplane = makeMesh(
            'room_tablet_screen_plate',
            new THREE.BoxGeometry(0.132, 0.192, 0.008),
            matGasket
        );
        tabletBackplane.position.set(0.855, 1.38, L.stileD * 0.5 + 0.034);
        animGroup.add(tabletBackplane);
        mountSurfaceDecal('room_tablet_screen_decal', tabletBackplane, matTabletScreen, [0.128, 0.188], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const statusLedGeo = makeRoundedBox(0.010, 0.175, 0.012, 0.003, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const sLed = makeMesh(`room_tablet_led_${sgn < 0 ? 'l' : 'r'}`, statusLedGeo, matLed, false);
            sLed.position.set(0.855 + sgn * 0.082, 1.38, L.stileD * 0.5 + 0.028);
            animGroup.add(sLed);
        }
        statusLedGeo.dispose();

        const sensorPuck = makeMesh(
            'interior_occupancy_sensor',
            makeLatheProfile([[0, -0.010], [L.rPuck, -0.010], [L.rPuck * 0.92, 0.008], [L.rPuck * 0.65, 0.014], [0, 0.014]], 14),
            matHardware
        );
        sensorPuck.rotation.x = -Math.PI * 0.5;
        sensorPuck.position.set(L.wallW * 0.5 - L.stileW * 0.5, 1.48, -(L.stileD * 0.5 + 0.006));
        animGroup.add(sensorPuck);

        const sensorRing = makeMesh(
            'interior_occupancy_led',
            new THREE.TorusGeometry(L.rPuck * 0.52, 0.004, 6, 14),
            matLed,
            false
        );
        sensorRing.position.set(L.wallW * 0.5 - L.stileW * 0.5, 1.48, -(L.stileD * 0.5 + 0.018));
        animGroup.add(sensorRing);
    }

    // --- 8. Modular 2m Snap Sockets & Physics Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-(L.wallW * 0.5 - L.stileW * 0.5), 1.24, L.stileD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_office_glass_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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