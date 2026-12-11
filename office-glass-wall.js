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
    affordances: ['modular_2m_snap', 'transparent_partition', 'tiling_wall'],
    sceneTags: ['office', 'glass', 'wall', 'partition', 'modular', 'modern', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_studio', options: ['graphite_studio', 'brushed_silver', 'warm_oak_office'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionColumns: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTransom: { type: 'boolean', group: 'structure', default: true },
        hasPrivacyBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Graphite Dual-Bay Wall', values: { colorway: 'graphite_studio', accentColor: '', wallHeight: 3.0, mullionColumns: 2, hasTransom: true, hasPrivacyBand: true, nightMode: false } },
        compact_min: { label: 'Compact Single-Pane Silver', values: { colorway: 'brushed_silver', accentColor: '', wallHeight: 2.6, mullionColumns: 1, hasTransom: false, hasPrivacyBand: false, nightMode: false } },
        grand_max: { label: 'Tall Tri-Bay Executive', values: { colorway: 'graphite_studio', accentColor: '', wallHeight: 3.4, mullionColumns: 3, hasTransom: true, hasPrivacyBand: true, nightMode: false } },
        night_or_state: { label: 'After-Hours Cove Glow', values: { colorway: 'graphite_studio', accentColor: '#00E5FF', wallHeight: 3.0, mullionColumns: 2, hasTransom: true, hasPrivacyBand: false, nightMode: true } },
        alt_silhouette: { label: 'Warm Oak Tri-Bay Partition', values: { colorway: 'warm_oak_office', accentColor: '#FF9E2C', wallHeight: 3.2, mullionColumns: 3, hasTransom: false, hasPrivacyBand: true, nightMode: false } }
    },
    relatedAssets: ['office_glass_door', 'office_corner_post', 'modern_office_desk', 'acoustic_ceiling_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_studio', 'brushed_silver', 'warm_oak_office'], 'graphite_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionColumns = clampInt(options.mullionColumns, 1, 3, 2);
    const hasTransom = options.hasTransom !== undefined ? Boolean(options.hasTransom) : true;
    const hasPrivacyBand = options.hasPrivacyBand !== undefined ? Boolean(options.hasPrivacyBand) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionColumns, hasTransom, hasPrivacyBand, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        graphite_studio: {
            dado: '#E6E9EE',
            wood: '#9C6B3F',
            frame: '#343A42',
            hardware: '#B8C4D0',
            glass: '#A4DCF4',
            led: '#00E5FF'
        },
        brushed_silver: {
            dado: '#EEF2F6',
            wood: '#B08962',
            frame: '#8F99A6',
            hardware: '#CBD5E1',
            glass: '#B4E4F8',
            led: '#38BDF8'
        },
        warm_oak_office: {
            dado: '#F3ECE1',
            wood: '#9C6B3F',
            frame: '#4E443B',
            hardware: '#D4A24C',
            glass: '#B8E2EC',
            led: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_studio;
    const ledHex = resolveHex(accentColor, pal.led);

    const wallW = 2.0;
    const baseH = 0.14;
    const headerH = 0.16;
    const dadoTopY = 0.44;
    const sillH = 0.044;
    const jambW = 0.08;
    const transomH = 0.068;
    const transomY = wallHeight - headerH - 0.44;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD: 0.18,
        frameD: 0.152,
        mullionD: 0.116,
        gasketD: 0.044,
        glassD: 0.016,
        baseH,
        headerH,
        dadoTopY,
        dadoCoreH: dadoTopY - baseH - sillH,
        sillH,
        jambW,
        innerW: wallW - jambW * 2,
        innerH: wallHeight - baseH - headerH,
        mullionW: 0.056,
        transomH,
        transomY,
        mainGlassBotY: dadoTopY,
        mainGlassTopY: hasTransom ? transomY - transomH * 0.5 : wallHeight - headerH,
        transomBotY: transomY + transomH * 0.5,
        transomTopY: wallHeight - headerH,
        columns: mullionColumns
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.5);

    const matDado = makeMat('mat_wall_dado', 'primary_surface', {
        color: pal.dado,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'panel_lines',
        normalScale: 0.18,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        normalScale: 0.25,
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_wall_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.36,
        hdrMetalness: 0.72,
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_wall_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_wall_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.09,
        metalness: 0.12,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_wall_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPrivacyDecal = makeCanvasDecal('mat_privacy_band', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(240, 247, 252, 0.52)';
        ctx.fillRect(0, h * 0.22, w, h * 0.56);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.fillRect(0, h * 0.12, w, h * 0.045);
        ctx.fillRect(0, h * 0.835, w, h * 0.045);
        ctx.fillStyle = 'rgba(210, 226, 238, 0.65)';
        for (let x = 16; x < w - 12; x += 24) {
            ctx.beginPath();
            ctx.arc(x, h * 0.5, 4.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.04, transparent: true, alphaTest: 0.02 });

    const matBadgeDecal = makeCanvasDecal('mat_room_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181E27';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#253041';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledHex;
        ctx.fillRect(18, 22, 10, h - 44);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('CONF 04', 44, 72, w - 62);
        ctx.fillStyle = '#9BB0C9';
        ctx.font = '24px sans-serif';
        ctx.fillText('AVAILABLE · 14:00', 44, 108, w - 62);
    }, {
        width: 256,
        height: 128,
        roughness: 0.18,
        metalness: 0.06,
        transparent: false,
        dayEmissive: '#1E2A3A',
        dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_studio;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_wall_dado) matByName.mat_wall_dado.color.set(p.dado);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.wood);
        if (matByName.mat_wall_frame) matByName.mat_wall_frame.color.set(p.frame);
        if (matByName.mat_wall_hardware) matByName.mat_wall_hardware.color.set(p.hardware);
        if (matByName.mat_wall_glass) matByName.mat_wall_glass.color.set(p.glass);
        if (matByName.mat_wall_led) {
            matByName.mat_wall_led.color.set(glow);
            setDayEmissive(matByName.mat_wall_led, glow, 0.25);
            setNightEmissive(matByName.mat_wall_led, glow, 1.45);
        }
        if (matByName.mat_room_badge) {
            setNightEmissive(matByName.mat_room_badge, glow, 0.65);
        }
    });

    // Tier 1: Seamless 2.000m Baseboard Track, Jambs & Dado
    const floorTrack = markNamedPart(makeMesh(
        'wall_floor_track',
        makeRoundedBox(L.wallW, L.baseH, L.wallD, 0.010, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matFrame
    ));
    floorTrack.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(floorTrack);

    const ceilingTrack = markNamedPart(makeMesh(
        'wall_ceiling_track',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.010, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matFrame
    ));
    ceilingTrack.position.set(0, L.wallH - L.headerH * 0.5, 0);
    animGroup.add(ceilingTrack);

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.088, 0.014, 0.005, { segments: 2, smoothness: smooth }));
    for (const [tag, sgnZ] of [['front', 1], ['back', -1]]) {
        const kick = markNamedPart(makeMesh(`kickplate_${tag}`, kickGeo, matHardware));
        kick.position.set(0, 0.056, sgnZ * (L.wallD * 0.5 + 0.007));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    const jambGeo = makeRoundedBox(L.jambW, L.innerH, L.wallD, 0.008, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const jambRevealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.innerH - 0.02, L.wallD + 0.016, 0.005, { segments: 1, smoothness: smooth }));
    for (const [tag, sgnX] of [['l', -1], ['r', 1]]) {
        const jamb = markNamedPart(makeMesh(`wall_jamb_${tag}`, jambGeo, matFrame));
        jamb.position.set(sgnX * (L.wallW * 0.5 - L.jambW * 0.5), L.baseH + L.innerH * 0.5, 0);
        animGroup.add(jamb);

        const reveal = makeMesh(`jamb_reveal_${tag}`, jambRevealGeo, matHardware);
        reveal.position.set(sgnX * (L.wallW * 0.5 - L.jambW + 0.014), L.baseH + L.innerH * 0.5, 0);
        animGroup.add(reveal);
    }
    jambGeo.dispose();
    jambRevealGeo.dispose();

    const dadoCore = markNamedPart(makeMesh(
        'dado_acoustic_core',
        makeRoundedBox(L.innerW, L.dadoCoreH, L.frameD - 0.032, 0.008, { segments: 2, smoothness: smooth }),
        matDado
    ));
    dadoCore.position.set(0, L.baseH + L.dadoCoreH * 0.5, 0);
    animGroup.add(dadoCore);

    const dadoRecessMat = colorway === 'warm_oak_office' ? matWood : matDado;
    for (const [tag, sgnZ, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const panelGeo = makeRecessedPanel(L.innerW - 0.04, L.dadoCoreH - 0.03, 0.026, 0.024, 0.014, 0.006, { upAxis: face });
        const panel = makeMesh(`dado_panel_${tag}`, panelGeo, dadoRecessMat);
        panel.position.set(0, L.baseH + L.dadoCoreH * 0.5, sgnZ * ((L.frameD - 0.032) * 0.5 + 0.013));
        animGroup.add(panel);
        panelGeo.dispose();

        const outlet = makeMesh(`dado_outlet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.072, 0.014, 0.005, 1, smooth)), matHardware);
        outlet.position.set(sgnZ * -0.58, L.baseH + L.dadoCoreH * 0.5, sgnZ * ((L.frameD - 0.032) * 0.5 + 0.025));
        animGroup.add(outlet);
    }

    const sillCap = markNamedPart(makeMesh(
        'dado_sill_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.sillH, L.wallD + 0.024, 0.009, { segments: 2, smoothness: smooth })),
        matWood
    ));
    sillCap.position.set(0, L.dadoTopY - L.sillH * 0.5, 0);
    animGroup.add(sillCap);

    // Tier 2: Glazed Shaft, Vertical Mullions, Spider Clamps & Privacy Decals
    const mainGlassH = L.mainGlassTopY - L.mainGlassBotY;
    const mainGlassCenterY = (L.mainGlassBotY + L.mainGlassTopY) * 0.5;

    const botChannel = makeMesh(
        'glazing_channel_bot',
        makeRoundedBox(L.innerW, 0.032, L.gasketD, 0.005, { segments: 1, smoothness: smooth }),
        matFrame
    );
    botChannel.position.set(0, L.mainGlassBotY + 0.016, 0);
    animGroup.add(botChannel);

    const topChannel = makeMesh(
        'glazing_channel_top',
        makeRoundedBox(L.innerW, 0.032, L.gasketD, 0.005, { segments: 1, smoothness: smooth }),
        matFrame
    );
    topChannel.position.set(0, L.mainGlassTopY - 0.016, 0);
    animGroup.add(topChannel);

    const bayStep = L.innerW / L.columns;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.056, L.gasketD + 0.018, 0.008, { segments: 2, smoothness: smooth }));
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, mainGlassH, L.mullionD, 0.008, { segments: 2, smoothness: smooth }));

    for (let i = 0; i < L.columns; i++) {
        const bayLeft = -L.innerW * 0.5 + i * bayStep;
        const bayCenterX = bayLeft + bayStep * 0.5;
        const paneW = bayStep - (L.columns > 1 ? L.mullionW * 0.65 : 0.016);

        const glassGeo = makeRoundedBox(paneW, mainGlassH - 0.02, L.glassD, 0.003, { segments: 1, smoothness: 2.2 });
        const pane = markNamedPart(makeMesh(`glass_pane_${i + 1}`, glassGeo, matGlass, false));
        pane.position.set(bayCenterX, mainGlassCenterY, 0);
        animGroup.add(pane);
        glassGeo.dispose();

        const clampOffsetX = Math.max(0.08, paneW * 0.5 - 0.075);
        for (const [cxTag, cxSgn] of [['l', -1], ['r', 1]]) {
            for (const [cyTag, cyPos] of [['b', L.mainGlassBotY + 0.044], ['t', L.mainGlassTopY - 0.044]]) {
                const c = makeMesh(`glass_clamp_${i + 1}_${cxTag}${cyTag}`, clampGeo, matHardware);
                c.position.set(bayCenterX + cxSgn * clampOffsetX, cyPos, 0);
                animGroup.add(c);
            }
        }

        if (hasPrivacyBand) {
            const bandW = Math.max(0.24, paneW - 0.06);
            const bandH = 0.28;
            const bandOffsetY = 1.32 - mainGlassCenterY;
            mountSurfaceDecal(`privacy_band_f_${i + 1}`, pane, matPrivacyDecal, [bandW, bandH], {
                face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, bandOffsetY], conformToSurface: 'auto', parent: animGroup
            });
            mountSurfaceDecal(`privacy_band_b_${i + 1}`, pane, matPrivacyDecal, [bandW, bandH], {
                face: '-z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, bandOffsetY], conformToSurface: 'auto', parent: animGroup
            });
        }

        if (i < L.columns - 1) {
            const mx = bayLeft + bayStep;
            const mullion = markNamedPart(makeMesh(`wall_mullion_${i + 1}`, mullionGeo, matFrame));
            mullion.position.set(mx, mainGlassCenterY, 0);
            animGroup.add(mullion);
        }
    }
    clampGeo.dispose();
    mullionGeo.dispose();

    // Tier 3: Optional Upper Transom Bar & Transom Glazing
    if (hasTransom) {
        const transomBar = markNamedPart(makeMesh(
            'wall_transom_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.transomH, L.frameD, 0.009, { segments: 2, smoothness: smooth })),
            matFrame
        ));
        transomBar.position.set(0, L.transomY, 0);
        animGroup.add(transomBar);

        const tGlassH = L.transomTopY - L.transomBotY;
        const tCenterY = (L.transomBotY + L.transomTopY) * 0.5;
        const tMullionGeo = makeRoundedBox(L.mullionW * 0.85, tGlassH, L.mullionD * 0.88, 0.006, { segments: 1, smoothness: smooth });

        for (let i = 0; i < L.columns; i++) {
            const bayLeft = -L.innerW * 0.5 + i * bayStep;
            const bayCenterX = bayLeft + bayStep * 0.5;
            const tPaneW = bayStep - (L.columns > 1 ? L.mullionW * 0.65 : 0.016);
            const tGlassGeo = makeRoundedBox(tPaneW, tGlassH - 0.012, L.glassD, 0.003, { segments: 1, smoothness: 2.2 });
            const tPane = makeMesh(`transom_glass_${i + 1}`, tGlassGeo, matGlass, false);
            tPane.position.set(bayCenterX, tCenterY, 0);
            animGroup.add(tPane);
            tGlassGeo.dispose();

            if (i < L.columns - 1) {
                const tm = makeMesh(`transom_mullion_${i + 1}`, tMullionGeo, matFrame);
                tm.position.set(bayLeft + bayStep, tCenterY, 0);
                animGroup.add(tm);
            }
        }
        tMullionGeo.dispose();
    }

    // Ceiling Cove Trim, Night LED Strips & Top-Down Seismic Mounting Clips
    const coveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, 0.022, 0.006, { segments: 2, smoothness: smooth }));
    const ledGeo = makeRoundedBox(L.wallW - 0.04, 0.014, 0.012, 0.003, { segments: 1, smoothness: 2.2 });
    for (const [tag, sgnZ] of [['f', 1], ['b', -1]]) {
        const cove = makeMesh(`ceiling_cove_${tag}`, coveGeo, matHardware);
        cove.position.set(0, L.wallH - L.headerH + 0.032, sgnZ * (L.wallD * 0.5 + 0.011));
        animGroup.add(cove);

        const led = markNamedPart(makeMesh(`cove_led_${tag}`, ledGeo, matLed, false));
        led.position.set(0, L.wallH - L.headerH + 0.008, sgnZ * (L.wallD * 0.5 + 0.008));
        animGroup.add(led);
    }
    coveGeo.dispose();
    ledGeo.dispose();

    const topClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.024, L.wallD - 0.036, 0.006, { segments: 1, smoothness: smooth }));
    for (const [tag, xPos] of [['l', -0.68], ['r', 0.68]]) {
        const clip = makeMesh(`ceiling_seismic_clip_${tag}`, topClipGeo, matHardware);
        clip.position.set(xPos, L.wallH + 0.004, 0);
        animGroup.add(clip);
    }
    topClipGeo.dispose();

    // Optional Room Status Badge on Right Jamb (Front Asymmetric Accent)
    if (hasPrivacyBand) {
        const badgeHousing = markNamedPart(makeMesh(
            'room_badge_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.092, 0.022, 0.008, { segments: 2, smoothness: smooth })),
            matFrame
        ));
        badgeHousing.position.set(0.86, 1.44, L.wallD * 0.5 + 0.011);
        animGroup.add(badgeHousing);

        mountSurfaceDecal('room_badge_screen', badgeHousing, matBadgeDecal, [0.136, 0.068], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const badgeLed = makeMesh('room_badge_led', makeRoundedBox(0.012, 0.068, 0.026, 0.003, 1, 2.2), matLed, false);
        badgeLed.position.set(0.772, 1.44, L.wallD * 0.5 + 0.012);
        animGroup.add(badgeLed);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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