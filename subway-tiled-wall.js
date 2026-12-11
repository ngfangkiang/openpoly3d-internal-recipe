// Asset: subway_tiled_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular subway station tiled wall with 3-tier ceramic facade,
// recessed transit map lightbox, upper industrial conduit, and rear utility hatch.

export const meta = {
    id: 'subway_tiled_wall',
    name: 'Subway Tiled Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_signage'],
    sceneTags: ['subway', 'metro', 'wall', 'tile', 'modular', 'urban', 'station', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_metro_white', options: ['classic_metro_white', 'vintage_cream_emerald', 'midnight_transit_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasAdFrame: { type: 'boolean', group: 'structure', default: true },
        hasConduitPipe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Metro Wall', values: { colorway: 'classic_metro_white', accentColor: '', wallHeight: 3.0, hasAdFrame: true, hasConduitPipe: true, nightMode: false } },
        compact_min: { label: 'Low Bare Tunnel Tile', values: { colorway: 'classic_metro_white', accentColor: '', wallHeight: 2.6, hasAdFrame: false, hasConduitPipe: false, nightMode: false } },
        grand_max: { label: 'Tall Emerald Station', values: { colorway: 'vintage_cream_emerald', accentColor: '', wallHeight: 3.4, hasAdFrame: true, hasConduitPipe: true, nightMode: false } },
        night_or_state: { label: 'Night Transit Glow', values: { colorway: 'midnight_transit_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasAdFrame: true, hasConduitPipe: false, nightMode: true } },
        alt_silhouette: { label: 'Service Conduit Bay', values: { colorway: 'vintage_cream_emerald', accentColor: '#D4A24C', wallHeight: 3.2, hasAdFrame: false, hasConduitPipe: true, nightMode: false } }
    },
    relatedAssets: ['subway_turnstile_gate', 'subway_platform_bench', 'subway_ceiling_light_beam', 'subway_route_map_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_metro_white', 'vintage_cream_emerald', 'midnight_transit_slate'], 'classic_metro_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasAdFrame = options.hasAdFrame !== undefined ? Boolean(options.hasAdFrame) : true;
    const hasConduitPipe = options.hasConduitPipe !== undefined ? Boolean(options.hasConduitPipe) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasAdFrame, hasConduitPipe, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_metro_white: {
            tile: '#EEF3F7',
            dado: '#DCE4EC',
            stripe: '#2F6FD6',
            baseboard: '#3E454F',
            cornice: '#7A828E',
            steel: '#B8C4D0',
            darkIron: '#3A414A',
            glow: '#FF9E2C',
            plaqueBg: '#1D2939'
        },
        vintage_cream_emerald: {
            tile: '#FFF6E5',
            dado: '#E8DEC8',
            stripe: '#2E6F40',
            baseboard: '#4A433C',
            cornice: '#8C857B',
            steel: '#C4B69C',
            darkIron: '#3D3935',
            glow: '#FF9E2C',
            plaqueBg: '#1E3A2A'
        },
        midnight_transit_slate: {
            tile: '#CFD8E3',
            dado: '#9AA6B5',
            stripe: '#C93B4B',
            baseboard: '#2E333B',
            cornice: '#525964',
            steel: '#A8B5C4',
            darkIron: '#2B313A',
            glow: '#00E5FF',
            plaqueBg: '#161E29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_metro_white;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperSpanH = wallHeight - 0.20 - 1.02;
    const adFrameH = Math.min(1.02, upperSpanH * 0.60);
    const adFrameY = 1.02 + 0.08 + adFrameH * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        baseboardH: 0.22,
        dadoH: 0.88,
        stripeH: 0.14,
        corniceH: 0.20,
        upperCoreY0: 1.02,
        upperCoreH: upperSpanH,
        adFrameW: 1.02,
        adFrameH,
        adFrameY,
        plaqueW: 0.92,
        plaqueH: 0.15,
        plaqueY: wallHeight - 0.20 - 0.24,
        conduitY: wallHeight - 0.20 - 0.075,
        rConduit: 0.022,
        sconceY: adFrameY + 0.12,
        hasAdFrame,
        hasConduitPipe
    });

    const matTileMain = makeMat('mat_subway_tile', 'primary_surface', {
        color: pal.tile,
        roughness: 0.34,
        metalness: 0.04,
        clearcoat: 0.35,
        clearcoatRoughness: 0.18,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTileDado = makeMat('mat_subway_dado', 'primary_surface', {
        color: pal.dado,
        roughness: 0.38,
        metalness: 0.04,
        clearcoat: 0.28,
        clearcoatRoughness: 0.22,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matStripe = makeMat('mat_subway_stripe', 'secondary_trim', {
        color: stripeHex,
        roughness: 0.30,
        metalness: 0.06,
        clearcoat: 0.42,
        clearcoatRoughness: 0.16,
        aoYRange: [0, L.wallH]
    });
    const matBaseboard = makeMat('mat_subway_baseboard', 'stone_mineral', {
        color: pal.baseboard,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matCornice = makeMat('mat_subway_cornice', 'stone_mineral', {
        color: pal.cornice,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_subway_iron', 'metal_hardware', {
        color: pal.darkIron,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_subway_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matSconceGlow = makeMat('mat_subway_sconce_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_station_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF3F7';
        ctx.lineWidth = Math.max(4, h * 0.045);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(18, 18, w * 0.14, h - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M2', 18 + w * 0.07, h * 0.52, w * 0.12);
        ctx.textAlign = 'left';
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.fillText('CENTRAL METRO', 28 + w * 0.16, h * 0.39, w * 0.76);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = `600 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('PLATFORM 2  ·  CITY LOOP', 28 + w * 0.16, h * 0.72, w * 0.76);
    }, { width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.08 });

    const posterDecalMat = makeCanvasDecal('mat_transit_map_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.062)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO NETWORK MAP', w * 0.06, h * 0.082, w * 0.88);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 2;
        for (let gx = 1; gx < 6; gx++) {
            ctx.beginPath();
            ctx.moveTo((w * gx) / 6, h * 0.18);
            ctx.lineTo((w * gx) / 6, h * 0.86);
            ctx.stroke();
        }
        const drawLine = (pts, col) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = Math.max(8, w * 0.022);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px * w, py * h) : ctx.lineTo(px * w, py * h)));
            ctx.stroke();
            pts.forEach(([px, py]) => {
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(px * w, py * h, w * 0.022, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#1D2939';
                ctx.lineWidth = 3;
                ctx.stroke();
            });
        };
        drawLine([[0.14, 0.34], [0.36, 0.34], [0.56, 0.50], [0.84, 0.50]], stripeHex);
        drawLine([[0.22, 0.76], [0.42, 0.62], [0.56, 0.50], [0.74, 0.30]], '#C93B4B');
        drawLine([[0.16, 0.56], [0.42, 0.62], [0.68, 0.74], [0.86, 0.74]], '#2E6F40');
        ctx.fillStyle = '#3A414A';
        ctx.font = `bold ${Math.round(h * 0.036)}px sans-serif`;
        ctx.fillText('YOU ARE HERE · CENTRAL', w * 0.06, h * 0.92, w * 0.88);
    }, {
        width: 512,
        height: 512,
        transparent: false,
        roughness: 0.30,
        metalness: 0.04,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.10,
        nightEmissive: '#FFF5E4',
        nightEmissiveIntensity: 0.78
    });

    const utilityDecalMat = makeCanvasDecal('mat_utility_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(16, 16, w - 32, h * 0.24);
        ctx.fillStyle = '#1F242D';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UTILITY ACCESS', w * 0.5, 16 + h * 0.12, w - 48);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('SEC-04 · 240V', w * 0.5, h * 0.64, w - 36);
    }, { width: 256, height: 128, transparent: true, roughness: 0.55, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_metro_white;
        const sHex = rHex(applied.accentColor, p.stripe);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_subway_tile) matByName.mat_subway_tile.color.set(p.tile);
        if (matByName.mat_subway_dado) matByName.mat_subway_dado.color.set(p.dado);
        if (matByName.mat_subway_stripe) matByName.mat_subway_stripe.color.set(sHex);
        if (matByName.mat_subway_baseboard) matByName.mat_subway_baseboard.color.set(p.baseboard);
        if (matByName.mat_subway_cornice) matByName.mat_subway_cornice.color.set(p.cornice);
        if (matByName.mat_subway_steel) matByName.mat_subway_steel.color.set(p.steel);
        if (matByName.mat_subway_iron) matByName.mat_subway_iron.color.set(p.darkIron);
        if (matByName.mat_subway_sconce_glow) {
            matByName.mat_subway_sconce_glow.color.set(gHex);
            setDayEmissive(matByName.mat_subway_sconce_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_subway_sconce_glow, gHex, 1.45);
        }
        if (matByName.mat_transit_map_decal) {
            setDayEmissive(matByName.mat_transit_map_decal, '#FFFFFF', 0.10);
            setNightEmissive(matByName.mat_transit_map_decal, '#FFF5E4', 0.78);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Wall Courses (Flat x = ±1.000m Mating Faces) ----
    const baseboard = markNamedPart(makeMesh(
        'wall_baseboard',
        makeRoundedBox(L.wallW, L.baseboardH, L.wallD + 0.024, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matBaseboard
    ));
    baseboard.position.set(0, L.baseboardH * 0.5, 0);
    animGroup.add(baseboard);

    const dadoH = L.dadoH - L.baseboardH;
    const wallDado = markNamedPart(makeMesh(
        'wall_core_dado',
        makeRoundedBox(L.wallW, dadoH, L.wallD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTileDado
    ));
    wallDado.position.set(0, L.baseboardH + dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const stripeBand = markNamedPart(makeMesh(
        'wall_stripe_band',
        makeRoundedBox(L.wallW, L.stripeH, L.wallD + 0.016, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matStripe
    ));
    stripeBand.position.set(0, L.dadoH + L.stripeH * 0.5, 0);
    animGroup.add(stripeBand);

    const wallUpper = markNamedPart(makeMesh(
        'wall_core_upper',
        makeRoundedBox(L.wallW, L.upperCoreH, L.wallD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTileMain
    ));
    wallUpper.position.set(0, L.upperCoreY0 + L.upperCoreH * 0.5, 0);
    animGroup.add(wallUpper);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matCornice
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // ---- 2. Secondary Ceramic Bullnose Rails & Running-Bond Subway Tile Relief (Inset |x| <= 0.994m) ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.032, 0.022, 0.008, 1, 2.5));
    for (const [rTag, rz] of [['front', L.wallD * 0.5 + 0.006], ['back', -(L.wallD * 0.5 + 0.006)]]) {
        const rail = makeMesh(`wall_bullnose_rail_${rTag}`, railGeo, matTileMain);
        rail.position.set(0, L.upperCoreY0 + 0.022, rz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.042], [0.056, 0], [0, -0.042], [-0.056, 0]],
        0.016,
        0.004,
        { axis: 'z', cornerRadius: 0.004 }
    ));
    for (const [di, dx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const dMesh = makeMesh(`mosaic_diamond_${di + 1}`, diamondGeo, matTileMain);
        dMesh.position.set(dx, L.dadoH + L.stripeH * 0.5, L.wallD * 0.5 + 0.008);
        animGroup.add(dMesh);
    }
    diamondGeo.dispose();

    const tileBrickGeo = makeRoundedBox(0.24, 0.11, 0.014, 0.005, 1, 2.4);
    const tileSlots = [
        [-0.74, 0.42], [-0.24, 0.42], [0.28, 0.42], [0.76, 0.42],
        [-0.50, 0.64], [0.02, 0.64], [0.52, 0.64],
        [-0.74, L.adFrameY - 0.34], [0.74, L.adFrameY - 0.34],
        [-0.74, L.adFrameY + 0.42], [0.74, L.adFrameY + 0.42]
    ];
    for (let i = 0; i < tileSlots.length; i++) {
        const [tx, ty] = tileSlots[i];
        const isDado = ty < L.dadoH;
        const brick = makeMesh(`subway_tile_relief_${i + 1}`, tileBrickGeo, isDado ? matTileDado : matTileMain);
        brick.position.set(tx, ty, L.wallD * 0.5 + 0.003 + rand() * 0.004);
        animGroup.add(brick);
    }
    tileBrickGeo.dispose();

    // ---- 3. Enameled Station Nameplate & Flanking Linear Sconces ----
    const plaque = markNamedPart(makeMesh(
        'station_name_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.028, 0.006, 1, 2.5)),
        matDarkIron
    ));
    plaque.position.set(0, L.plaqueY, L.wallD * 0.5 + 0.010);
    animGroup.add(plaque);
    mountSurfaceDecal('station_name_decal', plaque, plaqueDecalMat, [L.plaqueW * 0.94, L.plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const sconceHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.056, 0.010, 1, 2.5));
    const sconceLensGeo = makeRoundedBox(0.054, 0.18, 0.026, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const housing = markNamedPart(makeMesh(`wall_sconce_housing_${tag}`, sconceHousingGeo, matSteel));
        housing.position.set(sgn * 0.74, L.sconceY, L.wallD * 0.5 + 0.024);
        const lens = makeMesh(`wall_sconce_lens_${tag}`, sconceLensGeo, matSconceGlow, false);
        lens.position.set(sgn * 0.74, L.sconceY, L.wallD * 0.5 + 0.044);
        animGroup.add(housing, lens);
    }
    sconceHousingGeo.dispose();
    sconceLensGeo.dispose();

    // ---- 4. Optional Recessed Transit Map Lightbox (Structure Knob: hasAdFrame) ----
    if (L.hasAdFrame) {
        const frameDepth = 0.068;
        const adFrame = markNamedPart(makeMesh(
            'ad_frame_housing',
            makeRecessedPanel(L.adFrameW, L.adFrameH, frameDepth, 0.054, 0.036, 0.008, { upAxis: '+z' }),
            matSteel
        ));
        adFrame.position.set(0, L.adFrameY, L.wallD * 0.5 + frameDepth * 0.5 - 0.008);
        animGroup.add(adFrame);

        const posterBacking = makeMesh(
            'ad_poster_backing',
            makeRoundedBox(L.adFrameW - 0.116, L.adFrameH - 0.116, 0.014, 0.002, 1, 2.2),
            matDarkIron
        );
        posterBacking.position.set(0, L.adFrameY, L.wallD * 0.5 + 0.026);
        animGroup.add(posterBacking);

        mountSurfaceDecal('ad_poster_decal', posterBacking, posterDecalMat, [L.adFrameW - 0.128, L.adFrameH - 0.128], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const adGlass = makeMesh(
            'ad_glass_cover',
            makeRoundedBox(L.adFrameW - 0.112, L.adFrameH - 0.112, 0.006, 0.002, 1, 2.2),
            matGlass,
            false
        );
        adGlass.position.set(0, L.adFrameY, L.wallD * 0.5 + 0.048);
        animGroup.add(adGlass);

        const rRivet = 0.012;
        const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.012, 6);
        rivetGeo.rotateX(Math.PI * 0.5);
        const rx = L.adFrameW * 0.5 - 0.027;
        const ry = L.adFrameH * 0.5 - 0.027;
        for (const [ri, [px, py]] of [[-rx, ry], [rx, ry], [-rx, -ry], [rx, -ry]].entries()) {
            const bolt = makeMesh(`ad_frame_bolt_${ri + 1}`, rivetGeo, matDarkIron);
            bolt.position.set(px, L.adFrameY + py, L.wallD * 0.5 + frameDepth - 0.006);
            animGroup.add(bolt);
        }
        rivetGeo.dispose();
    }

    // ---- 5. Optional Upper Industrial Conduit & Junction Box (Structure Knob: hasConduitPipe) ----
    if (L.hasConduitPipe) {
        const pipeLen = 1.988;
        const pipeGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, pipeLen, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        const pipe = markNamedPart(makeMesh('conduit_pipe_main', pipeGeo, matSteel));
        pipe.position.set(0, L.conduitY, L.wallD * 0.5 + L.rConduit + 0.014);
        animGroup.add(pipe);
        pipeGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.rConduit * 2 + 0.026, L.rConduit * 2 + 0.028, 0.006, 1, 2.5));
        for (const [ci, cx] of [-0.82, 0.0, 0.82].entries()) {
            const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matDarkIron);
            clampMesh.position.set(cx, L.conduitY, L.wallD * 0.5 + L.rConduit + 0.008);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.072, 0.010, 1, 2.5)),
            matDarkIron
        ));
        jBox.position.set(-0.56, L.conduitY, L.wallD * 0.5 + 0.032);
        animGroup.add(jBox);

        const dropH = (L.wallH - L.corniceH) - L.conduitY + 0.02;
        const dropGeo = new THREE.CylinderGeometry(L.rConduit * 0.85, L.rConduit * 0.85, dropH, 8);
        const dropPipe = makeMesh('conduit_drop_riser', dropGeo, matSteel);
        dropPipe.position.set(-0.56, L.conduitY + dropH * 0.5, L.wallD * 0.5 + L.rConduit + 0.014);
        animGroup.add(dropPipe);
        dropGeo.dispose();
    }

    // ---- 6. Back-3/4 Service Corridor & Top-Down Architectural Polish ----
    const ribH = L.wallH - L.baseboardH - L.corniceH;
    const ribGeo = makeRoundedBox(0.14, ribH - 0.012, 0.044, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`rear_structural_rib_${tag}`, ribGeo, matCornice);
        rib.position.set(sgn * 0.68, L.baseboardH + ribH * 0.5, -(L.wallD * 0.5 + 0.016));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hatchFrame = markNamedPart(makeMesh(
        'rear_service_hatch',
        makeRecessedPanel(0.68, 0.86, 0.052, 0.046, 0.024, 0.008, { upAxis: '-z' }),
        matDarkIron
    ));
    hatchFrame.position.set(0, 1.48, -(L.wallD * 0.5 + 0.018));
    animGroup.add(hatchFrame);

    const hatchPanel = makeMesh('rear_hatch_door', makeRoundedBox(0.58, 0.76, 0.018, 0.004, 1, 2.4), matSteel);
    hatchPanel.position.set(0, 1.48, -(L.wallD * 0.5 + 0.020));
    animGroup.add(hatchPanel);
    mountSurfaceDecal('rear_hatch_decal', hatchPanel, utilityDecalMat, [0.46, 0.22], {
        face: '-z', offsetUV: [0, 0.14], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const hatchHandle = makeMesh('rear_hatch_handle', makeRoundedBox(0.032, 0.12, 0.036, 0.006, 1, 2.5), matDarkIron);
    hatchHandle.position.set(-0.20, 1.48, -(L.wallD * 0.5 + 0.040));
    animGroup.add(hatchHandle);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.12, 0.006, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`top_anchor_lug_${tag}`, lugGeo, matDarkIron);
        lug.position.set(sgn * 0.58, L.wallH + 0.010, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 7. Modular 2m Snap Sockets & Architecture Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.adFrameY, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_subway_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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