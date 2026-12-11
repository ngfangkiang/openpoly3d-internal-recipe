// Asset: subway_graffiti_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Subway Graffiti Wall | static_diorama | 3-Tier Glazed Tile & Concrete Facade
// Procedural 512px Graffiti Mural + Transit Line Sign + Modular Conduit & Bulkhead Lamp

export const meta = {
    id: 'subway_graffiti_wall',
    name: 'Subway Graffiti Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_signage'],
    sceneTags: ['subway', 'metro', 'graffiti', 'wall', 'urban', 'modular', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nyc_classic', options: ['nyc_classic', 'tokyo_metro', 'cyber_underground'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        wallThickness: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'caged_lamp', options: ['caged_lamp', 'vent_grille', 'bare_beam'] },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Metro Wall',
            values: { colorway: 'nyc_classic', accentColor: '', wallHeight: 3.0, wallThickness: 0.34, topTrimStyle: 'caged_lamp', hasConduitPipes: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Tunnel Wall',
            values: { colorway: 'nyc_classic', accentColor: '', wallHeight: 2.6, wallThickness: 0.28, topTrimStyle: 'bare_beam', hasConduitPipes: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Station Platform Wall',
            values: { colorway: 'tokyo_metro', accentColor: '', wallHeight: 3.4, wallThickness: 0.42, topTrimStyle: 'caged_lamp', hasConduitPipes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Neon Subway',
            values: { colorway: 'cyber_underground', accentColor: '#00E5FF', wallHeight: 3.0, wallThickness: 0.36, topTrimStyle: 'caged_lamp', hasConduitPipes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Vent Shaft Corridor',
            values: { colorway: 'tokyo_metro', accentColor: '#FF9E2C', wallHeight: 3.2, wallThickness: 0.34, topTrimStyle: 'vent_grille', hasConduitPipes: false, nightMode: false }
        }
    },
    relatedAssets: ['subway_turnstile_gate', 'metro_platform_bench', 'urban_ticket_kiosk', 'subway_entrance_stair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nyc_classic', 'tokyo_metro', 'cyber_underground'], 'nyc_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const wallThickness = clamp(options.wallThickness, 0.28, 0.42, 0.34);
    const topTrimStyle = pick(options.topTrimStyle, ['caged_lamp', 'vent_grille', 'bare_beam'], 'caged_lamp');
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallThickness, topTrimStyle, hasConduitPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nyc_classic: {
            tile: '#E5E2D8',
            concrete: '#69707A',
            dado: '#4B525C',
            band: '#2F6FD6',
            steel: '#9DA8B4',
            iron: '#363C45',
            lamp: '#FF9E2C',
            sprayA: '#FF3B6B',
            sprayB: '#00E5FF',
            sprayC: '#FFD43B',
            lineText: 'LINE 4 · EXPRESS',
            graffitiWord: 'METRO'
        },
        tokyo_metro: {
            tile: '#EFF3F6',
            concrete: '#77808A',
            dado: '#545D68',
            band: '#E0483E',
            steel: '#B2BDC8',
            iron: '#3A414A',
            lamp: '#FFF3D6',
            sprayA: '#FF6B35',
            sprayB: '#2F6FD6',
            sprayC: '#4CD964',
            lineText: 'M-08 · SHIBUYA',
            graffitiWord: 'SUB-08'
        },
        cyber_underground: {
            tile: '#434A56',
            concrete: '#313640',
            dado: '#242830',
            band: '#FF3B6B',
            steel: '#7E8A99',
            iron: '#262B33',
            lamp: '#00E5FF',
            sprayA: '#00E5FF',
            sprayB: '#FF3B6B',
            sprayC: '#C8FF2E',
            lineText: 'SECTOR 9 · DEEP',
            graffitiWord: 'NEON'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nyc_classic;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const bandHex = resolveHex(accentColor, pal.band);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: wallThickness,
        plinthH: 0.16,
        dadoH: 0.62,
        corniceH: 0.26,
        mosaicH: 0.14,
        muralW: 1.50,
        muralH: Math.min(1.24, wallHeight - 1.38),
        muralY: 0.62 + (wallHeight - 0.88) * 0.44,
        pilasterX: 0.89,
        pilasterW: 0.14,
        rPipe: 0.022,
        rCan: 0.036,
        canH: 0.17,
        smooth: roleProfile.smoothness || 2.45
    });

    const matTile = makeMat('mat_subway_tile', 'primary_surface', {
        color: pal.tile,
        roughness: 0.36,
        metalness: 0.04,
        microTexture: true,
        microKind: 'panel_lines',
        normalScale: 0.28,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_subway_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.36,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_subway_dado', 'stone_mineral', {
        color: pal.dado,
        roughness: 0.84,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.30,
        aoYRange: [0, L.wallH]
    });
    const matBand = makeMat('mat_metro_band', 'secondary_trim', {
        color: bandHex,
        roughness: 0.34,
        metalness: 0.06,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_conduit_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        normalScale: 0.18
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matSprayA = makeMat('mat_spray_can_a', 'cloth_accent', {
        color: pal.sprayA,
        roughness: 0.34,
        metalness: 0.18
    });
    const matSprayB = makeMat('mat_spray_can_b', 'cloth_accent', {
        color: pal.sprayB,
        roughness: 0.34,
        metalness: 0.18
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#D8F1FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matLampCore = makeMat('mat_lamp_emissive', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGraffitiDecal = makeCanvasDecal('mat_graffiti_mural', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        // Subway ceramic tile grid underlay
        ctx.fillStyle = pal.tile;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 48, 56, 0.24)';
        ctx.lineWidth = 2;
        const rows = 10;
        const cols = 12;
        const rowH = h / rows;
        const colW = w / cols;
        for (let r = 0; r <= rows; r++) {
            const y = r * rowH;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
            const stagger = (r % 2) * (colW * 0.5);
            for (let c = 0; c <= cols; c++) {
                const x = c * colW + stagger;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + rowH);
                ctx.stroke();
            }
        }

        // Spray mist clouds
        const mistSpots = [
            [w * 0.24, h * 0.48, h * 0.44, pal.sprayB],
            [w * 0.52, h * 0.52, h * 0.50, pal.sprayA],
            [w * 0.78, h * 0.46, h * 0.40, pal.sprayC]
        ];
        for (const [mx, my, mr, col] of mistSpots) {
            const grad = ctx.createRadialGradient(mx, my, mr * 0.1, mx, my, mr);
            grad.addColorStop(0, col);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 0.52;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1.0;

        // Dynamic wildstyle arrow ribbon behind lettering
        ctx.save();
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.72);
        ctx.quadraticCurveTo(w * 0.46, h * 0.16, w * 0.90, h * 0.34);
        ctx.stroke();
        ctx.strokeStyle = pal.sprayC;
        ctx.lineWidth = 7;
        ctx.stroke();

        // Arrowhead
        ctx.fillStyle = pal.sprayC;
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.94, h * 0.36);
        ctx.lineTo(w * 0.85, h * 0.26);
        ctx.lineTo(w * 0.87, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Crown motif top-left
        ctx.save();
        ctx.translate(w * 0.18, h * 0.22);
        ctx.rotate(-0.18);
        ctx.fillStyle = pal.sprayC;
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-28, 16);
        ctx.lineTo(-34, -14);
        ctx.lineTo(-12, 2);
        ctx.lineTo(0, -20);
        ctx.lineTo(12, 2);
        ctx.lineTo(34, -14);
        ctx.lineTo(28, 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Bold 3D graffiti throw-up lettering
        ctx.save();
        ctx.translate(w * 0.50, h * 0.58);
        ctx.rotate(-0.04);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 104px Impact, Arial Black, sans-serif';

        // Extruded 3D drop shadow
        ctx.fillStyle = '#14171C';
        for (let d = 10; d >= 2; d -= 2) {
            ctx.fillText(pal.graffitiWord, d, d + 4, w * 0.84);
        }

        // Gradient fill
        const textGrad = ctx.createLinearGradient(0, -52, 0, 52);
        textGrad.addColorStop(0, pal.sprayC);
        textGrad.addColorStop(0.48, pal.sprayA);
        textGrad.addColorStop(1, pal.sprayB);
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#14171C';
        ctx.strokeText(pal.graffitiWord, 0, 0, w * 0.84);
        ctx.fillStyle = textGrad;
        ctx.fillText(pal.graffitiWord, 0, 0, w * 0.84);

        // White glossy spray highlights
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 3;
        ctx.strokeText(pal.graffitiWord, -2, -3, w * 0.84);
        ctx.restore();

        // Paint drips
        const drips = [
            [w * 0.26, h * 0.69, 34, pal.sprayA],
            [w * 0.31, h * 0.71, 22, pal.sprayB],
            [w * 0.58, h * 0.70, 42, pal.sprayB],
            [w * 0.72, h * 0.68, 28, pal.sprayC]
        ];
        for (const [dx, dy, len, col] of drips) {
            ctx.strokeStyle = col;
            ctx.lineWidth = 5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(dx, dy);
            ctx.lineTo(dx, dy + len);
            ctx.stroke();
        }

        // Starburst accents
        ctx.fillStyle = '#FFFFFF';
        for (const [sx, sy, sr] of [[w * 0.14, h * 0.42, 10], [w * 0.86, h * 0.64, 12], [w * 0.68, h * 0.20, 9]]) {
            ctx.beginPath();
            ctx.moveTo(sx, sy - sr);
            ctx.lineTo(sx + sr * 0.3, sy - sr * 0.3);
            ctx.lineTo(sx + sr, sy);
            ctx.lineTo(sx + sr * 0.3, sy + sr * 0.3);
            ctx.lineTo(sx, sy + sr);
            ctx.lineTo(sx - sr * 0.3, sy + sr * 0.3);
            ctx.lineTo(sx - sr, sy);
            ctx.lineTo(sx - sr * 0.3, sy - sr * 0.3);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, transparent: false });

    const matSignDecal = makeCanvasDecal('mat_station_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE3EC';
        ctx.lineWidth = 5;
        ctx.strokeRect(6, 6, w - 12, h - 12);

        // Circular transit badge
        ctx.fillStyle = bandHex;
        ctx.beginPath();
        ctx.arc(46, h * 0.5, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', 46, h * 0.5 + 1, 40);

        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 24px Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.lineText, 86, h * 0.5 + 1, w - 102);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.08, transparent: false });

    const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#E8ECF0';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUNNEL SEC-B2', w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nyc_classic;
        const lHex = rHex(applied.accentColor, p.lamp);
        const bHex = rHex(applied.accentColor, p.band);
        if (matByName.mat_subway_tile) matByName.mat_subway_tile.color.set(p.tile);
        if (matByName.mat_subway_concrete) matByName.mat_subway_concrete.color.set(p.concrete);
        if (matByName.mat_subway_dado) matByName.mat_subway_dado.color.set(p.dado);
        if (matByName.mat_metro_band) matByName.mat_metro_band.color.set(bHex);
        if (matByName.mat_conduit_steel) matByName.mat_conduit_steel.color.set(p.steel);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_spray_can_a) matByName.mat_spray_can_a.color.set(p.sprayA);
        if (matByName.mat_spray_can_b) matByName.mat_spray_can_b.color.set(p.sprayB);
        if (matByName.mat_lamp_emissive) {
            matByName.mat_lamp_emissive.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_emissive, lHex, 0.30);
            setNightEmissive(matByName.mat_lamp_emissive, lHex, 1.65);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Wall Structure ----
    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.048, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matIron
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dadoBodyH = L.dadoH - L.plinthH;
    const dadoCourse = markNamedPart(makeMesh(
        'wall_dado_course',
        makeRoundedBox(L.wallW, dadoBodyH, L.wallD + 0.024, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDado
    ));
    dadoCourse.position.set(0, L.plinthH + dadoBodyH * 0.5, 0);
    animGroup.add(dadoCourse);

    const dadoBullnose = markNamedPart(makeMesh(
        'wall_dado_bullnose',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.044, L.wallD + 0.056, 0.012, { segments: 2, smoothness: L.smooth })),
        matConcrete
    ));
    dadoBullnose.position.set(0, L.dadoH, 0);
    animGroup.add(dadoBullnose);

    const shaftH = L.wallH - L.corniceH - L.dadoH;
    const tileCore = markNamedPart(makeMesh(
        'wall_tile_core',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTile
    ));
    tileCore.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(tileCore);

    const mosaicY = L.wallH - L.corniceH - L.mosaicH * 0.5 - 0.04;
    const mosaicBand = markNamedPart(makeMesh(
        'wall_mosaic_band',
        makeRoundedBox(L.wallW - 0.008, L.mosaicH, 0.018, 0.005, { segments: 1, smoothness: L.smooth }),
        matBand
    ));
    mosaicBand.position.set(0, mosaicY, L.wallD * 0.5 + 0.009);
    animGroup.add(mosaicBand);

    const corniceBeam = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    corniceBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBeam);

    // ---- 2. Secondary Framing: Inboard Steel Pilasters & Rivets ----
    const pilasterH = shaftH - 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.042, 0.012, { segments: 2, smoothness: L.smooth }));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matIron));
        pilaster.position.set(sgn * L.pilasterX, L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pilaster);

        for (const [bi, by] of [[1, L.dadoH + 0.24], [2, L.wallH - L.corniceH - 0.22]]) {
            const bolt = makeMesh(`pilaster_bolt_${tag}_${bi}`, boltGeo, matSteel);
            bolt.position.set(sgn * L.pilasterX, by, (L.wallD + 0.042) * 0.5 + 0.006);
            animGroup.add(bolt);
        }
    }
    pilasterGeo.dispose();
    boltGeo.dispose();

    // ---- 3. Recessed Graffiti Mural Frame & Procedural 512px Street-Art Decal ----
    const frameD = 0.048;
    const muralFrame = markNamedPart(makeMesh(
        'mural_recess_frame',
        makeRecessedPanel(L.muralW, L.muralH, frameD, 0.055, 0.024, 0.008),
        matConcrete
    ));
    muralFrame.position.set(0, L.muralY, L.wallD * 0.5 + frameD * 0.5 - 0.006);
    animGroup.add(muralFrame);

    const muralPlate = markNamedPart(makeMesh(
        'mural_canvas_plate',
        makeRoundedBox(L.muralW - 0.12, L.muralH - 0.12, 0.016, 0.004, { segments: 1, smoothness: 2.2 }),
        matTile
    ));
    muralPlate.position.set(0, L.muralY, L.wallD * 0.5 + 0.026);
    animGroup.add(muralPlate);

    mountSurfaceDecal('graffiti_mural_decal', muralPlate, matGraffitiDecal, [L.muralW - 0.14, L.muralH - 0.14], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Subway Station Line Plaque
    const signY = Math.min(mosaicY, L.muralY + L.muralH * 0.5 + 0.13);
    const signPlate = markNamedPart(makeMesh(
        'station_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.22, 0.026, 0.008, { segments: 1, smoothness: L.smooth })),
        matIron
    ));
    signPlate.position.set(0, signY, L.wallD * 0.5 + 0.024);
    animGroup.add(signPlate);

    mountSurfaceDecal('station_sign_decal', signPlate, matSignDecal, [0.71, 0.18], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Subtle protruding ceramic tile relief bricks inboard for anti-tiling rhythm
    const reliefGeo = makeRoundedBox(0.20, 0.085, 0.018, 0.005, { segments: 1, smoothness: 2.3 });
    const reliefCoords = [
        [-0.64, L.dadoH + 0.16, L.wallD * 0.5 + 0.005],
        [0.62, L.dadoH + 0.26, L.wallD * 0.5 + 0.005],
        [-0.58, L.wallH - L.corniceH - 0.34, L.wallD * 0.5 + 0.005]
    ];
    for (let i = 0; i < reliefCoords.length; i++) {
        const tile = makeMesh(`tile_relief_${i + 1}`, reliefGeo, matTile);
        tile.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
        tile.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(tile);
    }
    reliefGeo.dispose();

    // ---- 4. Top Trim Structure Variants (caged_lamp | vent_grille | bare_beam) ----
    if (topTrimStyle === 'caged_lamp') {
        const lampY = L.wallH - L.corniceH * 0.5;
        const lampZ = (L.wallD + 0.064) * 0.5;
        const lampBase = markNamedPart(makeMesh(
            'bulkhead_lamp_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.14, 0.065, 0.014, { segments: 2, smoothness: L.smooth })),
            matIron
        ));
        lampBase.position.set(0, lampY, lampZ + 0.028);
        animGroup.add(lampBase);

        const lampCore = markNamedPart(makeMesh(
            'bulkhead_lamp_tube',
            makeRoundedBox(0.42, 0.062, 0.042, 0.016, { segments: 2, smoothness: 2.4 }),
            matLampCore,
            false
        ));
        lampCore.position.set(0, lampY, lampZ + 0.062);
        animGroup.add(lampCore);

        const lampGlass = markNamedPart(makeMesh(
            'bulkhead_lamp_lens',
            makeRoundedBox(0.47, 0.095, 0.062, 0.020, { segments: 2, smoothness: 2.4 }),
            matGlass,
            false
        ));
        lampGlass.position.set(0, lampY, lampZ + 0.068);
        animGroup.add(lampGlass);

        const cageBarGeo = makeRoundedBox(0.014, 0.115, 0.072, 0.004, { segments: 1, smoothness: 2.2 });
        for (const [ci, cx] of [[1, -0.18], [2, 0.0], [3, 0.18]]) {
            const bar = makeMesh(`bulkhead_cage_bar_${ci}`, cageBarGeo, matSteel);
            bar.position.set(cx, lampY, lampZ + 0.074);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();
    } else if (topTrimStyle === 'vent_grille') {
        const ventY = L.wallH - L.corniceH * 0.5;
        const ventZ = (L.wallD + 0.064) * 0.5;
        const ventFrame = markNamedPart(makeMesh(
            'exhaust_vent_frame',
            makeRecessedPanel(0.92, 0.18, 0.064, 0.032, 0.042, 0.008),
            matIron
        ));
        ventFrame.position.set(0, ventY, ventZ + 0.024);
        animGroup.add(ventFrame);

        const slatGeo = makeRoundedBox(0.82, 0.018, 0.032, 0.004, { segments: 1, smoothness: 2.2 });
        for (let s = 0; s < 3; s++) {
            const slat = makeMesh(`exhaust_vent_slat_${s + 1}`, slatGeo, matSteel);
            slat.position.set(0, ventY + (s - 1) * 0.038, ventZ + 0.036);
            slat.rotation.x = 0.34;
            animGroup.add(slat);
        }
        slatGeo.dispose();
    } else {
        const pocketGeo = makeRoundedBox(0.18, 0.08, 0.022, 0.006, { segments: 1, smoothness: 2.4 });
        for (const [pi, px] of [[1, -0.52], [2, 0.0], [3, 0.52]]) {
            const pocket = makeMesh(`beam_tie_pocket_${pi}`, pocketGeo, matDado);
            pocket.position.set(px, L.wallH - L.corniceH * 0.5, (L.wallD + 0.064) * 0.5 + 0.006);
            animGroup.add(pocket);
        }
        pocketGeo.dispose();
    }

    // ---- 5. Optional Galvanized Conduit Pipes & Junction Box ----
    if (hasConduitPipes) {
        const pipeSpan = L.wallW - 0.016;
        const hPipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeSpan, 10);
        hPipeGeo.rotateZ(Math.PI * 0.5);
        const pipeZ = L.wallD * 0.5 + 0.036;
        const pipeY1 = L.wallH - L.corniceH - 0.06;
        const pipeY2 = pipeY1 - 0.062;

        const pipeTop = markNamedPart(makeMesh('conduit_pipe_upper', hPipeGeo, matSteel));
        pipeTop.position.set(0, pipeY1, pipeZ);
        const pipeBot = markNamedPart(makeMesh('conduit_pipe_lower', hPipeGeo, matSteel));
        pipeBot.position.set(0, pipeY2, pipeZ);
        animGroup.add(pipeTop, pipeBot);
        hPipeGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.115, 0.056, 0.008, { segments: 1, smoothness: 2.4 }));
        for (const [ci, cx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const clampMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matIron);
            clampMesh.position.set(cx, (pipeY1 + pipeY2) * 0.5, pipeZ - 0.006);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        // Vertical riser conduit on left pier + junction box
        const riserH = pipeY2 - L.plinthH;
        const riserGeo = new THREE.CylinderGeometry(L.rPipe * 1.1, L.rPipe * 1.1, riserH, 10);
        const riserPipe = markNamedPart(makeMesh('conduit_riser_l', riserGeo, matSteel));
        riserPipe.position.set(-0.79, L.plinthH + riserH * 0.5, pipeZ);
        animGroup.add(riserPipe);
        riserGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.072, 0.012, { segments: 2, smoothness: L.smooth })),
            matIron
        ));
        jBox.position.set(-0.79, L.dadoH + 0.36, pipeZ + 0.004);
        animGroup.add(jBox);
    }

    // ---- 6. Asymmetric Ground Story Accent: Twin Aerosol Spray Cans ----
    const canBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rCan, 0],
        [L.rCan, L.canH * 0.78],
        [L.rCan * 0.62, L.canH * 0.90],
        [L.rCan * 0.32, L.canH * 0.92],
        [L.rCan * 0.32, L.canH],
        [0, L.canH]
    ], 12);
    const canCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCan * 0.88, 0],
        [L.rCan * 0.84, 0.036],
        [0, 0.038]
    ], 10);

    const can1 = markNamedPart(makeMesh('spray_can_body_1', canBodyGeo, matSprayA));
    can1.position.set(0.64, 0, L.wallD * 0.5 + 0.088);
    const cap1 = makeMesh('spray_can_cap_1', canCapGeo, matSteel);
    cap1.position.set(0.64, L.canH * 0.80, L.wallD * 0.5 + 0.088);

    const can2 = markNamedPart(makeMesh('spray_can_body_2', canBodyGeo, matSprayB));
    can2.position.set(0.73, 0, L.wallD * 0.5 + 0.068);
    can2.rotation.y = 0.6;
    const cap2 = makeMesh('spray_can_cap_2', canCapGeo, matIron);
    cap2.position.set(0.73, L.canH * 0.80, L.wallD * 0.5 + 0.068);
    animGroup.add(can1, cap1, can2, cap2);
    canBodyGeo.dispose();
    canCapGeo.dispose();

    // ---- 7. Back-3/4 (-Z) Service Tunnel Detail & Top-Down (+Y) Utility Channels ----
    const rearHatch = markNamedPart(makeMesh(
        'rear_service_hatch',
        makeRecessedPanel(0.74, 0.96, 0.046, 0.048, 0.024, 0.008, { face: '-z' }),
        matIron
    ));
    rearHatch.position.set(0.14, L.dadoH + 0.56, -(L.wallD * 0.5 + 0.018));
    animGroup.add(rearHatch);

    const rearBrace = markNamedPart(makeMesh(
        'rear_brace_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.085, 0.044, 0.008, { segments: 1, smoothness: L.smooth })),
        matConcrete
    ));
    rearBrace.position.set(0, L.wallH - L.corniceH - 0.18, -(L.wallD * 0.5 + 0.018));
    animGroup.add(rearBrace);

    mountSurfaceDecal('rear_stencil_decal', rearHatch, matRearStencil, [0.58, 0.22], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.18],
        conformToSurface: 'auto',
        parent: animGroup
    });

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, 0.048, 0.008, { segments: 1, smoothness: L.smooth }));
    for (const [ti, tz] of [['f', L.wallD * 0.34], ['b', -L.wallD * 0.34]]) {
        const rail = markNamedPart(makeMesh(`top_channel_rail_${ti}`, topRailGeo, matSteel));
        rail.position.set(0, L.wallH + 0.014, tz);
        animGroup.add(rail);
    }
    topRailGeo.dispose();

    // ---- 8. Modular 2m Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 0.85, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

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