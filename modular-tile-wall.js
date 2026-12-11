// Asset: modular_tile_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.0m 3-tier modular ceramic-tile architectural wall with dado, recessed tile bay, and configurable cornice.
// Rig: static_diorama | Grid-locked 2.000m width (flatAxes: ['x']) | 4-view studio polish.

export const meta = {
    id: 'modular_tile_wall',
    name: 'Modular Tile Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['modular', 'wall', 'tile', 'ceramic', 'architecture', 'building', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_ivory', options: ['ceramic_ivory', 'slate_metro', 'terracotta_courtyard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        tileRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'clean_parapet', 'lantern_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ivory Tile Wall', values: { colorway: 'ceramic_ivory', accentColor: '', wallHeight: 3.0, tileRows: 4, topTrimStyle: 'dentil_cornice', nightMode: false } },
        compact_min: { label: 'Compact Metro Wall', values: { colorway: 'slate_metro', accentColor: '', wallHeight: 2.6, tileRows: 3, topTrimStyle: 'clean_parapet', nightMode: false } },
        grand_max: { label: 'Grand Courtyard Wall', values: { colorway: 'terracotta_courtyard', accentColor: '', wallHeight: 3.4, tileRows: 5, topTrimStyle: 'lantern_crown', nightMode: false } },
        night_or_state: { label: 'Metro Night Sconce', values: { colorway: 'slate_metro', accentColor: '#00E5FF', wallHeight: 3.0, tileRows: 4, topTrimStyle: 'lantern_crown', nightMode: true } },
        alt_silhouette: { label: 'Terracotta Dentil Wall', values: { colorway: 'terracotta_courtyard', accentColor: '#FF9E2C', wallHeight: 3.2, tileRows: 3, topTrimStyle: 'dentil_cornice', nightMode: false } }
    },
    relatedAssets: ['modular_tile_corner_pillar', 'modular_tile_archway', 'modular_tile_window_wall', 'modular_tile_floor_slab'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_ivory', 'slate_metro', 'terracotta_courtyard'], 'ceramic_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const tileRows = clampInt(options.tileRows, 3, 5, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'clean_parapet', 'lantern_crown'], 'dentil_cornice');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, tileRows, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ceramic_ivory: {
            tile: '#E9E2D2',
            tileAlt: '#DDD3BE',
            stone: '#7A828E',
            trim: '#565F6B',
            metal: '#D4A24C',
            lamp: '#FF9E2C',
            plaqueBg: '#2E343D',
            plaqueInk: '#FFF6E5'
        },
        slate_metro: {
            tile: '#CFD8E3',
            tileAlt: '#B8C4D0',
            stone: '#4E5663',
            trim: '#353C47',
            metal: '#B8C4D0',
            lamp: '#00E5FF',
            plaqueBg: '#1F242D',
            plaqueInk: '#D8F6FF'
        },
        terracotta_courtyard: {
            tile: '#D98E6C',
            tileAlt: '#C67855',
            stone: '#9C8772',
            trim: '#6E5A47',
            metal: '#C79248',
            lamp: '#FF9E2C',
            plaqueBg: '#3A2B22',
            plaqueInk: '#FFF1DE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_ivory;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const dadoH = 0.54;
    const corniceH = 0.24;
    const copingH = 0.06;
    const shaftH = wallHeight - dadoH - corniceH - copingH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        dadoD: 0.34,
        corniceH,
        corniceD: 0.36,
        copingH,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        pilasterW: 0.16,
        pilasterX: 0.88,
        pilasterD: 0.355,
        bayW: 1.54,
        bayH: shaftH - 0.10,
        bayD: 0.056,
        bayRecess: 0.026,
        bayZ: 0.30 * 0.5 + 0.014,
        tileRows,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matTile = makeMat('mat_tile_primary', 'primary_surface', {
        color: pal.tile,
        roughness: 0.44,
        metalness: 0.04,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matTileAlt = makeMat('mat_tile_alt', 'primary_surface', {
        color: pal.tileAlt,
        roughness: 0.48,
        metalness: 0.03,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_wall_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matLamp = makeMat('mat_emissive_lamp', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-2M', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TILE WALL // 01', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_ivory;
        const cLamp = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_tile_primary) matByName.mat_tile_primary.color.set(p.tile);
        if (matByName.mat_tile_alt) matByName.mat_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_emissive_lamp) {
            matByName.mat_emissive_lamp.color.set(cLamp);
            setDayEmissive(matByName.mat_emissive_lamp, cLamp, 0.28);
            setNightEmissive(matByName.mat_emissive_lamp, cLamp, 1.55);
        }
    });

    // 1. Primary 3-tier structural stack (flush flatAxes: ['x'] at x = ±1.000m, zero vertical overlap)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreMesh = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreMesh.position.set(0, L.shaftCenterY, 0);
    animGroup.add(coreMesh);

    const corniceY = L.dadoH + L.shaftH + L.corniceH * 0.5;
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, corniceY, 0);
    animGroup.add(corniceMesh);

    const copingMesh = markNamedPart(makeMesh(
        'wall_top_coping',
        makeRoundedBox(L.wallW - 0.012, L.copingH, L.corniceD + 0.024, 0.012, 1, L.smoothness),
        matStone
    ));
    copingMesh.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingMesh);

    // 2. Kickplates & dado rails (inset <= 0.994m to prevent inter-tile Z-fighting)
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.09, 0.022, 0.006, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.044, 0.036, 0.008, 1, 2.5));
    for (const sgn of [1, -1]) {
        const faceTag = sgn > 0 ? 'f' : 'b';
        const kick = makeMesh(`wall_kickplate_${faceTag}`, kickGeo, matMetal);
        kick.position.set(0, 0.052, sgn * (L.dadoD * 0.5 + 0.004));
        animGroup.add(kick);

        const rail = makeMesh(`wall_dado_rail_${faceTag}`, railGeo, matTrim);
        rail.position.set(0, L.dadoH + 0.008, sgn * (L.dadoD * 0.5 + 0.006));
        animGroup.add(rail);
    }
    kickGeo.dispose();
    railGeo.dispose();

    // 3. Framing pilasters (strictly inboard |x| <= 0.96m) with plinths and capitals
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.02, L.pilasterD, 0.014, 1, L.smoothness));
    const plinthGeo = makeRoundedBox(L.pilasterW + 0.03, 0.10, L.pilasterD + 0.024, 0.010, 1, 2.5);
    const capGeo = makeRoundedBox(L.pilasterW + 0.036, 0.09, L.pilasterD + 0.03, 0.010, 1, 2.5);
    const rivetGeo = makeRoundedBox(0.036, 0.036, 0.024, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.shaftCenterY, 0);
        animGroup.add(pilaster);

        const plinth = makeMesh(`pilaster_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(px, L.dadoH + 0.055, 0);
        animGroup.add(plinth);

        const cap = makeMesh(`pilaster_capital_${tag}`, capGeo, matTrim);
        cap.position.set(px, L.dadoH + L.shaftH - 0.05, 0);
        animGroup.add(cap);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const [ri, ry] of [[1, L.dadoH + 0.24], [2, L.dadoH + L.shaftH - 0.24]]) {
                const rivet = makeMesh(`pilaster_rivet_${tag}_${zTag}_${ri}`, rivetGeo, matMetal);
                rivet.position.set(px, ry, zSgn * (L.pilasterD * 0.5 + 0.004));
                animGroup.add(rivet);
            }
        }
    }
    pilasterGeo.dispose();
    plinthGeo.dispose();
    capGeo.dispose();
    rivetGeo.dispose();

    // 4. Front (+Z) & Back (-Z) recessed bays (recess inner plane >= wallD*0.5 + 0.014m)
    const frontBay = markNamedPart(makeMesh(
        'tile_bay_front',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.055, L.bayRecess, 0.010, { face: '+z' }),
        matTrim
    ));
    frontBay.position.set(0, L.shaftCenterY, L.bayZ);
    animGroup.add(frontBay);

    const backBay = markNamedPart(makeMesh(
        'tile_bay_back',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.06, L.bayRecess, 0.010, { face: '-z' }),
        matTrim
    ));
    backBay.position.set(0, L.shaftCenterY, -L.bayZ);
    animGroup.add(backBay);

    // 5. Front modular beveled ceramic tiles (running-bond staggered courses + subtle tactile relief)
    const innerBayW = L.bayW - 0.13;
    const innerBayH = L.bayH - 0.13;
    const rowPitch = innerBayH / L.tileRows;
    const tileH = rowPitch - 0.018;
    const tileCols = 4;
    const colPitch = innerBayW / tileCols;
    const tileW = colPitch - 0.018;
    const frontRecessPlaneZ = L.bayZ + L.bayD * 0.5 - L.bayRecess;

    const fullTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, tileH, 0.032, 0.008, 1, L.smoothness));
    const halfTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW * 0.48, tileH, 0.032, 0.008, 1, L.smoothness));

    for (let r = 0; r < L.tileRows; r++) {
        const yRow = L.shaftCenterY - innerBayH * 0.5 + (r + 0.5) * rowPitch;
        const staggered = r % 2 === 1;
        if (!staggered) {
            for (let c = 0; c < tileCols; c++) {
                const xCol = -innerBayW * 0.5 + (c + 0.5) * colPitch;
                const zJitter = (rand() - 0.5) * 0.006;
                const matUse = (r + c) % 2 === 0 ? matTile : matTileAlt;
                const tile = makeMesh(`wall_tile_r${r + 1}_c${c + 1}`, fullTileGeo, matUse);
                tile.position.set(xCol, yRow, frontRecessPlaneZ + 0.006 + zJitter);
                animGroup.add(tile);
            }
        } else {
            for (let c = 0; c < tileCols - 1; c++) {
                const xCol = -innerBayW * 0.5 + (c + 1.0) * colPitch;
                const zJitter = (rand() - 0.5) * 0.006;
                const matUse = (r + c) % 2 === 0 ? matTile : matTileAlt;
                const tile = makeMesh(`wall_tile_r${r + 1}_c${c + 1}`, fullTileGeo, matUse);
                tile.position.set(xCol, yRow, frontRecessPlaneZ + 0.006 + zJitter);
                animGroup.add(tile);
            }
            for (const sgn of [-1, 1]) {
                const endTag = sgn < 0 ? 'l' : 'r';
                const xEnd = sgn * (innerBayW * 0.5 - tileW * 0.24 - 0.006);
                const halfTile = makeMesh(`wall_tile_r${r + 1}_end_${endTag}`, halfTileGeo, matTileAlt);
                halfTile.position.set(xEnd, yRow, frontRecessPlaneZ + 0.005);
                animGroup.add(halfTile);
            }
        }
    }
    fullTileGeo.dispose();
    halfTileGeo.dispose();

    // 6. Back (-Z) architectural tile bands + vertical structural stiffeners
    const backRecessPlaneZ = -(L.bayZ + L.bayD * 0.5 - L.bayRecess);
    const backBandGeo = makeRoundedBox(innerBayW - 0.02, tileH * 0.72, 0.028, 0.008, 1, 2.5);
    for (let r = 0; r < L.tileRows; r++) {
        const yRow = L.shaftCenterY - innerBayH * 0.5 + (r + 0.5) * rowPitch;
        const band = makeMesh(`back_tile_band_${r + 1}`, backBandGeo, r % 2 === 0 ? matTileAlt : matTile);
        band.position.set(0, yRow, backRecessPlaneZ - 0.004);
        animGroup.add(band);
    }
    backBandGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, innerBayH - 0.04, 0.032, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const brace = makeMesh(`back_stiffener_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matMetal);
        brace.position.set(sgn * 0.42, L.shaftCenterY, backRecessPlaneZ - 0.014);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 7. Localized under-cornice accent strip (<= 3% surface area, controlled night glow)
    const accentStrip = markNamedPart(makeMesh(
        'cornice_accent_strip',
        makeRoundedBox(L.bayW - 0.10, 0.022, 0.022, 0.006, 1, 2.4),
        matLamp,
        false
    ));
    accentStrip.position.set(0, L.dadoH + L.shaftH + 0.016, L.corniceD * 0.5 - 0.006);
    animGroup.add(accentStrip);

    // 8. Top trim structural variants (strictly within |x| <= 0.94m)
    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.085, 0.048, 0.008, 1, 2.6));
        const count = 8;
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < count; i++) {
                const xPos = -0.77 + (i / (count - 1)) * 1.54;
                const dentil = makeMesh(`cornice_dentil_${zTag}_${i + 1}`, dentilGeo, matStone);
                dentil.position.set(xPos, corniceY - 0.02, zSgn * (L.corniceD * 0.5 + 0.008));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'clean_parapet') {
        const revealGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.034, 0.036, 0.006, 1, 2.5));
        for (const zSgn of [1, -1]) {
            const reveal = makeMesh(`parapet_reveal_${zSgn > 0 ? 'f' : 'b'}`, revealGeo, matMetal);
            reveal.position.set(0, corniceY + 0.03, zSgn * (L.corniceD * 0.5 + 0.004));
            animGroup.add(reveal);
        }
        revealGeo.dispose();

        const topChannel = makeMesh('parapet_top_channel', makeRoundedBox(L.wallW - 0.04, 0.028, 0.14, 0.008, 1, 2.5), matTrim);
        topChannel.position.set(0, L.wallH + 0.002 - L.copingH * 0.25, 0);
        animGroup.add(topChannel);
    } else if (topTrimStyle === 'lantern_crown') {
        const bracketGeo = makeBeveledExtrude(
            [[-0.045, -0.10], [0.045, -0.10], [0.055, 0.09], [-0.055, 0.09]],
            0.10, 0.008, { axis: 'z', cornerRadius: 0.008 }
        );
        const capCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.14, 0.008, 1, 2.5));
        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.56;
            const sy = L.dadoH + L.shaftH - 0.22;
            const sz = L.bayZ + L.bayD * 0.5 + 0.036;

            const bracket = markNamedPart(makeMesh(`sconce_bracket_${tag}`, bracketGeo, matMetal));
            bracket.position.set(sx, sy, sz - 0.015);
            animGroup.add(bracket);

            const cap = makeMesh(`sconce_hood_${tag}`, capCrownGeo, matTrim);
            cap.position.set(sx, sy + 0.115, sz + 0.025);
            animGroup.add(cap);

            const bulb = markNamedPart(makeMesh(`sconce_lamp_${tag}`, bulbGeo, matLamp, false));
            bulb.position.set(sx, sy + 0.04, sz + 0.028);
            animGroup.add(bulb);
        }
        bracketGeo.dispose();
        capCrownGeo.dispose();
        bulbGeo.dispose();
    }

    // 9. Surface decal plaque on front dado
    mountSurfaceDecal('wall_sector_plaque', dadoMesh, matPlaque, [0.32, 0.16], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.02],
        conformToSurface: 'auto'
    });

    // 10. Mandatory 2m modular sockets, wall_mount socket, and analytical box collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.shaftCenterY, frontRecessPlaneZ + 0.026], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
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