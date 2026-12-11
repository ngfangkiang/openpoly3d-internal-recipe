// Asset: subway_tiled_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Subway Station Ceramic Tiled Wall Module (3-Tier Facade + 3D Running-Bond Relief)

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
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount'],
    sceneTags: ['subway', 'metro', 'tile', 'wall', 'modular', 'urban', 'station', 'ceramic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_metro', options: ['classic_metro', 'green_line_tile', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        tileReliefRows: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasStationSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Metro Wall',
            values: { colorway: 'classic_metro', accentColor: '', wallHeight: 3.0, tileReliefRows: 4, hasStationSign: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Tunnel Tile',
            values: { colorway: 'classic_metro', accentColor: '', wallHeight: 2.6, tileReliefRows: 2, hasStationSign: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Green Line Station',
            values: { colorway: 'green_line_tile', accentColor: '', wallHeight: 3.4, tileReliefRows: 6, hasStationSign: true, nightMode: false }
        },
        night_or_state: {
            label: 'Late Night Platform',
            values: { colorway: 'classic_metro', accentColor: '#FF9E2C', wallHeight: 3.0, tileReliefRows: 5, hasStationSign: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Slate Corridor',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.2, tileReliefRows: 3, hasStationSign: false, nightMode: false }
        }
    },
    relatedAssets: ['subway_platform_bench', 'metro_turnstile_gate', 'subway_ceiling_light_beam', 'metro_ticket_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_metro', 'green_line_tile', 'industrial_slate'], 'classic_metro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const tileReliefRows = clampInt(options.tileReliefRows, 2, 6, 4);
    const hasStationSign = options.hasStationSign !== undefined ? Boolean(options.hasStationSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, tileReliefRows, hasStationSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_metro: {
            tile: '#EEF1F4',
            grout: '#AEB6BF',
            concrete: '#6E757F',
            trim: '#2458A6',
            steel: '#B8C4D0',
            iron: '#3A414A',
            light: '#FFF3D1',
            signBg: '#1D2530',
            lineTag: '#2F6FD6',
            stationLabel: 'CENTRAL LINE'
        },
        green_line_tile: {
            tile: '#E8EFEA',
            grout: '#96A69B',
            concrete: '#5E6862',
            trim: '#2B7A4B',
            steel: '#C0C9C4',
            iron: '#343D38',
            light: '#FFF6DC',
            signBg: '#1B2A22',
            lineTag: '#3B8C5A',
            stationLabel: 'PARKWAY LINE'
        },
        industrial_slate: {
            tile: '#C7D0D8',
            grout: '#7D8792',
            concrete: '#4F5660',
            trim: '#C96A2B',
            steel: '#A7B3BF',
            iron: '#2E343C',
            light: '#D9F7FF',
            signBg: '#1E242B',
            lineTag: '#D48A2C',
            stationLabel: 'SECTOR 04'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_metro;
    const lightHex = resolveHex(accentColor, pal.light);
    const trimHex = resolveHex(accentColor, pal.trim);

    const L = strictLayout({
        wallW: 2.0,
        trimW: 1.992,
        wallH: wallHeight,
        wallD: 0.32,
        shaftD: 0.30,
        corniceD: 0.34,
        dadoH: 0.44,
        corniceH: 0.26,
        shaftH: wallHeight - 0.44 - 0.26,
        shaftCenterY: 0.44 + (wallHeight - 0.44 - 0.26) * 0.5,
        railY: 0.47,
        mosaicBandY: wallHeight - 0.26 - 0.14,
        signY: 0.44 + (wallHeight - 0.44 - 0.26) * 0.62,
        signW: 1.14,
        signH: 0.40,
        lampY: wallHeight - 0.26 - 0.055,
        ventX: -0.58,
        ventY: 0.78,
        rPipe: 0.018,
        rBolt: 0.011
    });

    const matTile = makeMat('mat_subway_tile', 'stone_mineral', {
        color: pal.tile,
        roughness: 0.34,
        metalness: 0.04,
        clearcoat: 0.32,
        clearcoatRoughness: 0.18,
        aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_subway_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matMosaic = makeMat('mat_subway_mosaic', 'secondary_trim', {
        color: trimHex,
        roughness: 0.30,
        metalness: 0.06,
        clearcoat: 0.28,
        clearcoatRoughness: 0.20,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_subway_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_subway_diffuser', 'glass_clear', {
        color: '#DDEFF8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matLight = makeMat('mat_subway_light', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const groutDecalMat = makeCanvasDecal('mat_tile_grout_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const rows = 14;
        const cols = 7;
        const rowH = h / rows;
        const colW = w / cols;
        ctx.strokeStyle = pal.grout;
        ctx.lineWidth = 3;
        for (let r = 0; r <= rows; r++) {
            const y = Math.round(r * rowH) + 0.5;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }
        for (let r = 0; r < rows; r++) {
            const y0 = r * rowH;
            const y1 = (r + 1) * rowH;
            const offset = (r % 2 === 0) ? 0 : colW * 0.5;
            for (let c = 0; c <= cols; c++) {
                const x = Math.round((c * colW + offset) % w) + 0.5;
                ctx.beginPath();
                ctx.moveTo(x, y0);
                ctx.lineTo(x, y1);
                ctx.stroke();
            }
            ctx.fillStyle = 'rgba(255,255,255,0.16)';
            ctx.fillRect(0, y0 + 3, w, 4);
            ctx.fillStyle = 'rgba(40,50,65,0.08)';
            ctx.fillRect(0, y1 - 5, w, 3);
        }
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.02, transparent: true });

    const signDecalMat = makeCanvasDecal('mat_station_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.lineTag;
        ctx.fillRect(0, 0, w, Math.round(h * 0.16));
        ctx.fillRect(0, Math.round(h * 0.86), w, Math.round(h * 0.14));

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.14, h * 0.52, h * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.lineTag;
        ctx.beginPath();
        ctx.arc(w * 0.14, h * 0.52, h * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', w * 0.14, h * 0.53, w * 0.14);

        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.stationLabel, w * 0.26, h * 0.45, w * 0.68);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('PLATFORM 02  ->  DOWNTOWN', w * 0.26, h * 0.68, w * 0.68);
    }, {
        width: 512,
        height: 256,
        roughness: 0.24,
        metalness: 0.06,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.08,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 0.42
    });

    const backStencilMat = makeCanvasDecal('mat_back_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UTIL-2M', w * 0.5, h * 0.42, w * 0.8);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ACCESS PANEL', w * 0.5, h * 0.72, w * 0.8);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_metro;
        const lHex = rHex(applied.accentColor, p.light);
        const tHex = rHex(applied.accentColor, p.trim);
        if (matByName.mat_subway_tile) matByName.mat_subway_tile.color.set(p.tile);
        if (matByName.mat_subway_concrete) matByName.mat_subway_concrete.color.set(p.concrete);
        if (matByName.mat_subway_mosaic) matByName.mat_subway_mosaic.color.set(tHex);
        if (matByName.mat_subway_steel) matByName.mat_subway_steel.color.set(p.steel);
        if (matByName.mat_subway_iron) matByName.mat_subway_iron.color.set(p.iron);
        if (matByName.mat_subway_light) {
            matByName.mat_subway_light.color.set(lHex);
            setDayEmissive(matByName.mat_subway_light, lHex, 0.28);
            setNightEmissive(matByName.mat_subway_light, lHex, 1.55);
        }
        if (matByName.mat_station_sign_decal) {
            setDayEmissive(matByName.mat_station_sign_decal, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_station_sign_decal, lHex, 0.42);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;

    // Tier 1: Concrete Base Plinth / Dado (flush at x = ±1.000m)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    // Tier 2: Main Glazed Subway Tile Shaft (flush at x = ±1.000m, stepped in Z by 10mm per side)
    const shaftMesh = markNamedPart(makeMesh(
        'wall_tile_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.shaftD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTile
    ));
    shaftMesh.position.set(0, L.shaftCenterY, 0);
    animGroup.add(shaftMesh);

    // Tier 3: Upper Concrete Cornice / Structural Beam (flush at x = ±1.000m, stepped out Z by 10mm)
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Brushed Steel Kickplates (front & back, strictly inset |x| <= 0.996m)
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.12, 0.018, 0.005, 1, 2.6));
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const kick = markNamedPart(makeMesh(`wall_kickplate_${tag}`, kickGeo, matSteel));
        kick.position.set(0, 0.06, zSgn * (L.wallD * 0.5 + 0.004));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    // Glazed Bullnose Chair-Rail Molding & Colored Mosaic Accent Band (inset |x| <= 0.996m)
    const bullnoseRail = markNamedPart(makeMesh(
        'wall_bullnose_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.068, L.wallD + 0.018, 0.018, 2, 2.4)),
        matMosaic
    ));
    bullnoseRail.position.set(0, L.railY, 0);
    animGroup.add(bullnoseRail);

    const mosaicBand = markNamedPart(makeMesh(
        'wall_mosaic_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.11, L.shaftD + 0.022, 0.010, 1, 2.5)),
        matMosaic
    ));
    mosaicBand.position.set(0, L.mosaicBandY, 0);
    animGroup.add(mosaicBand);

    // Subtle Stainless Trim Strips framing the Mosaic Band
    const stripGeo = makeRoundedBox(L.trimW, 0.018, L.shaftD + 0.028, 0.004, 1, 2.6);
    for (const [si, dy] of [['top', 0.062], ['bot', -0.062]]) {
        const strip = makeMesh(`mosaic_trim_strip_${si}`, stripGeo, matSteel);
        strip.position.set(0, L.mosaicBandY + dy, 0);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // Grout Line Canvas Decal on Front Ceramic Field
    mountSurfaceDecal('decal_front_grout', shaftMesh, groutDecalMat, [L.wallW - 0.02, L.shaftH - 0.18], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Sculptural 3D Running-Bond Beveled Subway Tiles (tileReliefRows controls count & visual rhythm)
    const reliefTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.105, 0.016, 0.006, 1, 2.4));
    const frontZ = L.shaftD * 0.5 + 0.004;
    const minRowY = L.dadoH + 0.18;
    const maxRowY = L.mosaicBandY - 0.16;
    const rowSpan = maxRowY - minRowY;
    let tileIdx = 0;
    for (let r = 0; r < tileReliefRows; r++) {
        const t = tileReliefRows > 1 ? r / (tileReliefRows - 1) : 0.5;
        const yPos = minRowY + t * rowSpan;
        const stagger = (r % 2 === 0) ? -0.08 : 0.08;
        const xSlots = [-0.66 + stagger, 0.0 + stagger, 0.66 + stagger];
        for (let c = 0; c < xSlots.length; c++) {
            const xPos = xSlots[c];
            if (Math.abs(xPos) > 0.84) continue;
            if (hasStationSign && Math.abs(xPos) < L.signW * 0.5 + 0.14 && Math.abs(yPos - L.signY) < L.signH * 0.5 + 0.09) {
                continue;
            }
            if (Math.abs(xPos - L.ventX) < 0.34 && Math.abs(yPos - L.ventY) < 0.22) {
                continue;
            }
            tileIdx++;
            const useAccentTile = (r === tileReliefRows - 1 && c === 1);
            const tileMesh = makeMesh(`subway_relief_tile_${tileIdx}`, reliefTileGeo, useAccentTile ? matMosaic : matTile);
            tileMesh.position.set(xPos, yPos, frontZ + (rand() - 0.5) * 0.003);
            animGroup.add(tileMesh);
        }
    }
    reliefTileGeo.dispose();

    // Recessed Stainless Ventilation Louver Grille (always present for architectural depth)
    const ventW = 0.42;
    const ventH = 0.26;
    const ventD = 0.044;
    const ventFrame = markNamedPart(makeMesh(
        'wall_vent_grille',
        makeRecessedPanel(ventW, ventH, ventD, 0.032, 0.026, 0.006, { face: '+z' }),
        matSteel
    ));
    ventFrame.position.set(L.ventX, L.ventY, L.shaftD * 0.5 + ventD * 0.5 - 0.008);
    animGroup.add(ventFrame);

    const slatGeo = makeRoundedBox(ventW - 0.072, 0.022, 0.018, 0.003, 1, 2.6);
    for (let s = 0; s < 4; s++) {
        const sy = L.ventY - 0.068 + s * 0.045;
        const slat = makeMesh(`vent_louver_slat_${s + 1}`, slatGeo, matIron);
        slat.position.set(L.ventX, sy, L.shaftD * 0.5 + 0.018);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const ventBoltCoords = [
        [-ventW * 0.5 + 0.018, ventH * 0.5 - 0.018],
        [ventW * 0.5 - 0.018, ventH * 0.5 - 0.018],
        [-ventW * 0.5 + 0.018, -ventH * 0.5 + 0.018],
        [ventW * 0.5 - 0.018, -ventH * 0.5 + 0.018]
    ];
    for (let bi = 0; bi < ventBoltCoords.length; bi++) {
        const b = makeMesh(`vent_bolt_${bi + 1}`, boltGeo, matIron);
        b.position.set(L.ventX + ventBoltCoords[bi][0], L.ventY + ventBoltCoords[bi][1], L.shaftD * 0.5 + ventD - 0.004);
        animGroup.add(b);
    }

    // Optional Hero Station Nameplate, Overhead Fluorescent Luminaire & Exposed Conduit
    if (hasStationSign) {
        const signFrameD = 0.052;
        const signFrame = markNamedPart(makeMesh(
            'station_sign_frame',
            makeRecessedPanel(L.signW, L.signH, signFrameD, 0.036, 0.022, 0.008, { face: '+z' }),
            matSteel
        ));
        signFrame.position.set(0, L.signY, L.shaftD * 0.5 + signFrameD * 0.5 - 0.008);
        animGroup.add(signFrame);

        const signPlate = markNamedPart(makeMesh(
            'station_sign_plate',
            makeRoundedBox(L.signW - 0.076, L.signH - 0.076, 0.014, 0.003, 1, 2.6),
            matIron
        ));
        signPlate.position.set(0, L.signY, L.shaftD * 0.5 + signFrameD - 0.022);
        animGroup.add(signPlate);

        mountSurfaceDecal('decal_station_sign', signPlate, signDecalMat, [L.signW - 0.088, L.signH - 0.088], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        // Overhead Linear Fluorescent Hood + Localized Emissive Tube + Diffuser
        const hoodW = 1.22;
        const hood = markNamedPart(makeMesh(
            'station_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.056, 0.105, 0.010, 1, 2.6)),
            matIron
        ));
        hood.position.set(0, L.lampY + 0.022, L.shaftD * 0.5 + 0.044);
        animGroup.add(hood);

        const tube = markNamedPart(makeMesh(
            'station_lamp_tube',
            makeRoundedBox(hoodW - 0.08, 0.026, 0.036, 0.010, 2, 2.2),
            matLight,
            false
        ));
        tube.position.set(0, L.lampY - 0.008, L.shaftD * 0.5 + 0.048);
        animGroup.add(tube);

        const diffuser = makeMesh(
            'station_lamp_diffuser',
            makeRoundedBox(hoodW - 0.04, 0.036, 0.068, 0.012, 2, 2.2),
            matGlass,
            false
        );
        diffuser.position.set(0, L.lampY - 0.012, L.shaftD * 0.5 + 0.052);
        animGroup.add(diffuser);

        // Asymmetric Exposed Steel Conduit Pipe + Junction Box on Right (+X)
        const conduitX = 0.78;
        const conduitZ = L.shaftD * 0.5 + 0.024;
        const conduitPath = [
            [conduitX, L.dadoH + 0.14, conduitZ],
            [conduitX, L.lampY, conduitZ],
            [hoodW * 0.5 - 0.02, L.lampY + 0.016, conduitZ + 0.014]
        ];
        const conduitMesh = markNamedPart(makeMesh(
            'station_conduit_pipe',
            makeTaperedTube(conduitPath, L.rPipe, 12, 8, { capEnds: true }),
            matSteel
        ));
        animGroup.add(conduitMesh);

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.062, 0.008, 1, 2.6)),
            matIron
        ));
        jBox.position.set(conduitX, L.dadoH + 0.14, L.shaftD * 0.5 + 0.022);
        animGroup.add(jBox);

        const clampGeo = makeRoundedBox(0.068, 0.026, 0.044, 0.005, 1, 2.5);
        for (const [ci, cy] of [[1, L.dadoH + 0.52], [2, L.shaftCenterY + 0.18], [3, L.lampY - 0.24]]) {
            const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matIron);
            cMesh.position.set(conduitX, cy, L.shaftD * 0.5 + 0.020);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();
    }

    // Back-3/4 (-Z) Service Corridor Architecture (Pilasters, Maintenance Hatch, Utility Pipe)
    const backZ = -L.shaftD * 0.5;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH - 0.04, 0.048, 0.008, 1, 2.6));
    for (const [tag, px] of [['l', 0.72], ['r', -0.72]]) {
        const pil = markNamedPart(makeMesh(`back_pilaster_${tag}`, pilasterGeo, matConcrete));
        pil.position.set(px, L.shaftCenterY, backZ - 0.016);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const serviceHatch = markNamedPart(makeMesh(
        'back_service_panel',
        makeRecessedPanel(0.62, 0.84, 0.046, 0.038, 0.022, 0.008, { face: '-z' }),
        matIron
    ));
    serviceHatch.position.set(0, L.shaftCenterY - 0.06, backZ - 0.016);
    animGroup.add(serviceHatch);

    mountSurfaceDecal('decal_back_stencil', serviceHatch, backStencilMat, [0.42, 0.21], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const backPipeY = L.wallH - L.corniceH - 0.22;
    const backPipe = markNamedPart(makeMesh(
        'back_utility_pipe',
        makeTaperedTube([[-0.96, backPipeY, backZ - 0.036], [0.96, backPipeY, backZ - 0.036]], L.rPipe * 1.15, 6, 8, { capEnds: true }),
        matSteel
    ));
    animGroup.add(backPipe);

    const pipeBracketGeo = makeRoundedBox(0.036, 0.064, 0.056, 0.005, 1, 2.6);
    for (const [bi, bx] of [[1, -0.42], [2, 0.42]]) {
        const brk = makeMesh(`back_pipe_bracket_${bi}`, pipeBracketGeo, matIron);
        brk.position.set(bx, backPipeY, backZ - 0.024);
        animGroup.add(brk);
    }
    pipeBracketGeo.dispose();

    // Top-Down (+Y) Cornice Utility Channel & Structural Anchor Bolts (strictly inset |x| <= 0.88m)
    const topChannel = markNamedPart(makeMesh(
        'top_utility_channel',
        makeRecessedPanel(1.76, 0.036, 0.16, 0.028, 0.018, 0.005, { face: '+y' }),
        matIron
    ));
    topChannel.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(topChannel);

    const topBoltGeo = new THREE.CylinderGeometry(L.rBolt * 1.35, L.rBolt * 1.35, 0.024, 6);
    for (const [bi, bx] of [[1, -0.78], [2, -0.26], [3, 0.26], [4, 0.78]]) {
        const tb = makeMesh(`top_anchor_bolt_${bi}`, topBoltGeo, matSteel);
        tb.position.set(bx, L.wallH + 0.018, 0);
        animGroup.add(tb);
    }
    topBoltGeo.dispose();
    boltGeo.dispose();

    // Modular 2m Snap Sockets + Wall Mount Socket + Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.shaftCenterY, L.shaftD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_subway_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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