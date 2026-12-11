// Asset: peeling_wallpaper_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'peeling_wallpaper_wall',
    name: 'Peeling Wallpaper Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'interior_facade'],
    sceneTags: ['wall', 'wallpaper', 'peeling', 'abandoned', 'vintage', 'interior', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_damask', options: ['sage_damask', 'burgundy_manor', 'ochre_parlor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        peelSeverity: { type: 'select', group: 'structure', default: 'moderate', options: ['light', 'moderate', 'heavy'] },
        hasWallProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sage Parlor Wall', values: { colorway: 'sage_damask', accentColor: '', wallHeight: 3.0, peelSeverity: 'moderate', hasWallProps: true, nightMode: false } },
        compact_min: { label: 'Low Lightly Peeled', values: { colorway: 'sage_damask', accentColor: '', wallHeight: 2.6, peelSeverity: 'light', hasWallProps: false, nightMode: false } },
        grand_max: { label: 'Tall Decayed Manor', values: { colorway: 'burgundy_manor', accentColor: '', wallHeight: 3.4, peelSeverity: 'heavy', hasWallProps: true, nightMode: false } },
        night_or_state: { label: 'Dim Sconce Night', values: { colorway: 'burgundy_manor', accentColor: '#FF9E2C', wallHeight: 3.0, peelSeverity: 'heavy', hasWallProps: true, nightMode: true } },
        alt_silhouette: { label: 'Ochre Bare Parlor', values: { colorway: 'ochre_parlor', accentColor: '#E8B85A', wallHeight: 3.2, peelSeverity: 'moderate', hasWallProps: false, nightMode: false } }
    },
    relatedAssets: ['cracked_plaster_doorway', 'creaking_floorboard_tile', 'antique_wainscot_corner', 'dusty_chandelier_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeSubdividedSheet, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_damask', 'burgundy_manor', 'ochre_parlor'], 'sage_damask');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const peelSeverity = pick(options.peelSeverity, ['light', 'moderate', 'heavy'], 'moderate');
    const hasWallProps = options.hasWallProps !== undefined ? Boolean(options.hasWallProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, peelSeverity, hasWallProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_damask: {
            paper: '#7C947C', motif: '#566D58', paperBack: '#D8CCB4',
            plaster: '#B9B0A0', brick: '#9C5642', wood: '#6E4C32',
            woodDark: '#4D3320', trim: '#C9BFA8', brass: '#C89B4B', glow: '#FFAD42'
        },
        burgundy_manor: {
            paper: '#85464D', motif: '#5C2C32', paperBack: '#D6C6AE',
            plaster: '#B5ACA0', brick: '#8E4B3B', wood: '#5A3A26',
            woodDark: '#3E2618', trim: '#BFB39E', brass: '#D4A24C', glow: '#FF9E2C'
        },
        ochre_parlor: {
            paper: '#C29F5E', motif: '#93723A', paperBack: '#DFD3BC',
            plaster: '#BEB6A4', brick: '#A25C44', wood: '#7A5436',
            woodDark: '#553822', trim: '#CFC5B0', brass: '#C49444', glow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_damask;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.78;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const peelLevel = peelSeverity === 'heavy' ? 3 : (peelSeverity === 'moderate' ? 2 : 1);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        dadoH,
        dadoD: 0.316,
        corniceH,
        corniceD: 0.34,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        frontZ: 0.14,
        backZ: -0.14,
        peelLevel,
        hasWallProps: hasWallProps ? 1 : 0,
        rPipe: 0.018,
        rCurl: 0.022,
        rBulb: 0.042
    });

    const matPlaster = makeMat('mat_raw_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matBrick = makeMat('mat_exposed_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matWallpaper = makeMat('mat_wallpaper_front', 'cloth_accent', {
        color: pal.paper, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', aoYRange: [0, L.wallH]
    });
    const matPaperBack = makeMat('mat_wallpaper_back', 'primary_surface', {
        color: pal.paperBack, roughness: 0.84, metalness: 0.01, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_wainscot_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_stud_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_plaster_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_antique_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
        color: '#FFF3DC', roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_sconce_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matDamaskDecal = makeCanvasDecal('mat_damask_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.motif;
        ctx.fillStyle = pal.motif;
        ctx.globalAlpha = 0.55;
        const cols = 4;
        const rows = 6;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = (c + 0.5) * cw;
                const cy = (r + 0.5) * ch;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(cx, cy - ch * 0.34);
                ctx.quadraticCurveTo(cx + cw * 0.28, cy, cx, cy + ch * 0.34);
                ctx.quadraticCurveTo(cx - cw * 0.28, cy, cx, cy - ch * 0.34);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(cx, cy, cw * 0.1, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.globalAlpha = 0.25;
        for (let c = 0; c < cols; c++) {
            ctx.fillRect(c * cw + cw * 0.06, 0, 4, h);
        }
        ctx.globalAlpha = 0.22;
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#3D3122');
        grad.addColorStop(0.25, 'rgba(61,49,34,0)');
        grad.addColorStop(0.75, 'rgba(61,49,34,0)');
        grad.addColorStop(1, '#3D3122');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
    }, { size: 256, roughness: 0.84, metalness: 0.0, transparent: true });

    const matPaintingDecal = makeCanvasDecal('mat_painting_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3532';
        ctx.fillRect(0, 0, w, h);
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
        sky.addColorStop(0, '#4E615E');
        sky.addColorStop(1, '#C7A97C');
        ctx.fillStyle = sky;
        ctx.fillRect(10, 10, w - 20, h * 0.6);
        ctx.fillStyle = '#3B4A3E';
        ctx.beginPath();
        ctx.moveTo(10, h * 0.65);
        ctx.quadraticCurveTo(w * 0.35, h * 0.42, w * 0.68, h * 0.58);
        ctx.lineTo(w - 10, h * 0.52);
        ctx.lineTo(w - 10, h - 10);
        ctx.lineTo(10, h - 10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EFE3C2';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.26, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.55, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_damask;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wallpaper_front) matByName.mat_wallpaper_front.color.set(p.paper);
        if (matByName.mat_wallpaper_back) matByName.mat_wallpaper_back.color.set(p.paperBack);
        if (matByName.mat_raw_plaster) matByName.mat_raw_plaster.color.set(p.plaster);
        if (matByName.mat_exposed_brick) matByName.mat_exposed_brick.color.set(p.brick);
        if (matByName.mat_wainscot_wood) matByName.mat_wainscot_wood.color.set(p.wood);
        if (matByName.mat_stud_wood) matByName.mat_stud_wood.color.set(p.woodDark);
        if (matByName.mat_plaster_trim) matByName.mat_plaster_trim.color.set(p.trim);
        if (matByName.mat_antique_brass) matByName.mat_antique_brass.color.set(p.brass);
        if (matByName.mat_sconce_bulb) {
            matByName.mat_sconce_bulb.color.set(g);
            setDayEmissive(matByName.mat_sconce_bulb, g, 0.25);
            setNightEmissive(matByName.mat_sconce_bulb, g, 1.6);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Structure (flat x = ±1.000, zero overlap)
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const plasterShaft = markNamedPart(makeMesh(
        'wall_plaster_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matPlaster
    ));
    plasterShaft.position.set(0, L.shaftCenterY, 0);
    animGroup.add(plasterShaft);

    const corniceCore = markNamedPart(makeMesh(
        'wall_cornice_core',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCore.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCore);

    // 2. Secondary Architectural Trim (strictly inset |x| <= 0.996m)
    const skirting = markNamedPart(makeMesh(
        'dado_skirting_front',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.12, 0.026, 0.008, 1, 2.5)),
        matWoodDark
    ));
    skirting.position.set(0, 0.06, L.dadoD * 0.5 + 0.006);
    animGroup.add(skirting);

    const chairRail = markNamedPart(makeMesh(
        'dado_chair_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.068, 0.044, 0.010, 1, 2.5)),
        matWoodDark
    ));
    chairRail.position.set(0, L.dadoH - 0.024, L.dadoD * 0.5 + 0.012);
    animGroup.add(chairRail);

    const panelGeo = makeRecessedPanel(0.54, 0.48, 0.028, 0.055, 0.016, 0.008);
    for (let i = 0; i < 3; i++) {
        const px = -0.62 + i * 0.62;
        const wPanel = makeMesh(`wainscot_panel_${i + 1}`, panelGeo, matWood);
        wPanel.position.set(px, 0.42, L.dadoD * 0.5 + 0.006);
        animGroup.add(wPanel);
    }
    panelGeo.dispose();

    const crownStepF = makeMesh(
        'cornice_molding_front',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.085, 0.042, 0.010, 1, 2.5)),
        matTrim
    );
    crownStepF.position.set(0, L.wallH - 0.055, L.corniceD * 0.5 + 0.012);
    animGroup.add(crownStepF);

    const crownStepB = makeMesh(
        'cornice_molding_back',
        makeRoundedBox(1.988, 0.075, 0.032, 0.008, 1, 2.5),
        matWoodDark
    );
    crownStepB.position.set(0, L.wallH - 0.045, -(L.corniceD * 0.5 + 0.008));
    animGroup.add(crownStepB);

    // 3. Intact Wallpaper Panels + Vintage Damask Surface Decals
    const wpThick = 0.016;
    const wpZ = L.frontZ + 0.004;

    const wpLeft = markNamedPart(makeMesh(
        'wallpaper_panel_left',
        makeRoundedBox(0.76, L.shaftH - 0.04, wpThick, 0.004, 1, 2.4),
        matWallpaper
    ));
    wpLeft.position.set(-0.60, L.shaftCenterY, wpZ);
    animGroup.add(wpLeft);
    mountSurfaceDecal('decal_damask_left', wpLeft, matDamaskDecal, [0.72, L.shaftH - 0.08], {
        face: '+z', surfaceOffset: 0.0045
    });

    const wpRight = markNamedPart(makeMesh(
        'wallpaper_panel_right',
        makeRoundedBox(0.62, L.shaftH - 0.04, wpThick, 0.004, 1, 2.4),
        matWallpaper
    ));
    wpRight.position.set(0.67, L.shaftCenterY, wpZ);
    animGroup.add(wpRight);
    mountSurfaceDecal('decal_damask_right', wpRight, matDamaskDecal, [0.58, L.shaftH - 0.08], {
        face: '+z', surfaceOffset: 0.0045
    });

    const upperGapH = L.shaftH * 0.36;
    const wpCenterTop = makeMesh(
        'wallpaper_panel_center_top',
        makeRoundedBox(0.58, upperGapH, wpThick, 0.004, 1, 2.4),
        matWallpaper
    );
    wpCenterTop.position.set(0.06, L.wallH - L.corniceH - upperGapH * 0.5 - 0.02, wpZ);
    animGroup.add(wpCenterTop);

    // 4. Sculpted 3D Peeling & Curling Wallpaper Strips (Structure Knob Driven)
    const peelSpecs = [
        { x: -0.14, yTop: L.dadoH + L.shaftH * 0.74, w: 0.24, h: 0.68, curveZ: 0.15, tiltZ: -0.09 },
        { x: 0.24, yTop: L.dadoH + L.shaftH * 0.62, w: 0.20, h: 0.56, curveZ: 0.13, tiltZ: 0.11 },
        { x: 0.04, yTop: L.dadoH + L.shaftH * 0.54, w: 0.18, h: 0.48, curveZ: 0.11, tiltZ: -0.05 },
        { x: -0.34, yTop: L.dadoH + L.shaftH * 0.88, w: 0.19, h: 0.52, curveZ: 0.14, tiltZ: 0.08 },
        { x: 0.46, yTop: L.dadoH + L.shaftH * 0.82, w: 0.21, h: 0.60, curveZ: 0.16, tiltZ: -0.12 },
        { x: -0.78, yTop: L.dadoH + L.shaftH * 0.46, w: 0.17, h: 0.42, curveZ: 0.10, tiltZ: 0.07 }
    ];
    const activePeels = L.peelLevel === 3 ? 6 : (L.peelLevel === 2 ? 4 : 2);
    const curlGeo = makeLatheProfile([
        [0, -0.5], [L.rCurl, -0.5], [L.rCurl * 0.92, 0], [L.rCurl, 0.5], [0, 0.5]
    ], 10);

    for (let i = 0; i < activePeels; i++) {
        const s = peelSpecs[i];
        const sheetGeo = makeSubdividedSheet(s.w, s.h, 0.010, {
            segX: 5, segY: 9, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: s.curveZ, slopeZ: s.curveZ * 0.55, pleatAmp: 0.014, pleatCount: 2, centered: false
        });
        const strip = markNamedPart(makeMesh(`peel_strip_${i + 1}`, sheetGeo, i % 2 === 0 ? matPaperBack : matWallpaper));
        strip.position.set(s.x, s.yTop, L.frontZ - 0.004);
        strip.rotation.z = s.tiltZ;
        animGroup.add(strip);
        sheetGeo.dispose();

        const curl = makeMesh(`peel_curl_roll_${i + 1}`, curlGeo, matPaperBack);
        curl.scale.set(1, s.w * 0.82, 1);
        curl.rotation.z = Math.PI * 0.5 + s.tiltZ;
        curl.position.set(
            s.x + Math.sin(s.tiltZ) * s.h * 0.88,
            s.yTop - Math.cos(s.tiltZ) * s.h * 0.92,
            L.frontZ + s.curveZ * 0.68
        );
        animGroup.add(curl);
    }
    curlGeo.dispose();

    // 5. Exposed Bricks & Wooden Lath Slats Behind Torn Wallpaper
    const brickPositions = [
        [-0.08, L.dadoH + 0.44], [0.14, L.dadoH + 0.44], [0.02, L.dadoH + 0.56],
        [-0.14, L.dadoH + 0.68], [0.12, L.dadoH + 0.68], [0.28, L.dadoH + 0.56],
        [-0.02, L.dadoH + 0.82], [0.22, L.dadoH + 0.82], [-0.22, L.dadoH + 0.56]
    ];
    const brickCount = L.peelLevel === 3 ? 9 : (L.peelLevel === 2 ? 6 : 3);
    const brickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.082, 0.032, 0.008, 1, 2.4));
    for (let i = 0; i < brickCount; i++) {
        const bp = brickPositions[i];
        const brick = makeMesh(`exposed_brick_${i + 1}`, brickGeo, matBrick);
        brick.position.set(bp[0], bp[1], L.frontZ - 0.004);
        brick.rotation.z = (rand() - 0.5) * 0.07;
        brick.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(brick);
    }
    brickGeo.dispose();

    const lathCount = L.peelLevel === 3 ? 4 : (L.peelLevel === 2 ? 3 : 2);
    const lathGeo = makeRoundedBox(0.46, 0.038, 0.018, 0.004, 1, 2.4);
    for (let i = 0; i < lathCount; i++) {
        const lath = makeMesh(`exposed_lath_${i + 1}`, lathGeo, matWoodDark);
        lath.position.set(0.06 + (i % 2 === 0 ? -0.04 : 0.05), L.dadoH + 0.96 + i * 0.13, L.frontZ - 0.002);
        lath.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(lath);
    }
    lathGeo.dispose();

    // 6. Optional Asymmetric Hero Props (Crooked Painting, Brass Sconce, Copper Conduit)
    if (hasWallProps) {
        const picY = L.dadoH + L.shaftH * 0.54;
        const picX = -0.60;
        const frameOuter = markNamedPart(makeMesh(
            'vintage_picture_frame',
            makeRecessedPanel(0.42, 0.52, 0.036, 0.045, 0.016, 0.008),
            matBrass
        ));
        frameOuter.position.set(picX, picY, wpZ + 0.022);
        frameOuter.rotation.z = 0.085;
        animGroup.add(frameOuter);

        mountSurfaceDecal('decal_vintage_painting', frameOuter, matPaintingDecal, [0.32, 0.42], {
            face: '+z', insideRecess: true, recessDepth: 0.016, surfaceOffset: 0.0045
        });

        const nail = makeMesh('picture_hook_nail', makeRoundedBox(0.022, 0.022, 0.028, 0.005, 1, 2.5), matBrass);
        nail.position.set(picX + 0.02, picY + 0.34, wpZ + 0.012);
        animGroup.add(nail);

        const wireL = makeStrutBetween(
            'picture_wire_l',
            [picX + 0.02, picY + 0.34, wpZ + 0.016],
            [picX - 0.14, picY + 0.22, wpZ + 0.018],
            0.004, matBrass, { parent: animGroup }
        );
        const wireR = makeStrutBetween(
            'picture_wire_r',
            [picX + 0.02, picY + 0.34, wpZ + 0.016],
            [picX + 0.14, picY + 0.25, wpZ + 0.018],
            0.004, matBrass, { parent: animGroup }
        );
        void wireL;
        void wireR;

        // Antique Brass Wall Sconce (right side)
        const scX = 0.68;
        const scY = L.dadoH + L.shaftH * 0.56;
        const backplate = markNamedPart(makeMesh(
            'sconce_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.028, 0.012, 1, 2.6)),
            matBrass
        ));
        backplate.position.set(scX, scY, wpZ + 0.016);
        animGroup.add(backplate);

        makeStrutBetween(
            'sconce_arm',
            [scX, scY - 0.02, wpZ + 0.020],
            [scX, scY + 0.03, wpZ + 0.155],
            [0.014, 0.011], matBrass, { parent: animGroup }
        );

        const cupGeo = makeLatheProfile([
            [0, 0], [0.036, 0.008], [0.048, 0.036], [0.034, 0.048], [0, 0.048]
        ], 12);
        const sconceCup = makeMesh('sconce_cup', cupGeo, matBrass);
        sconceCup.position.set(scX, scY + 0.028, wpZ + 0.155);
        animGroup.add(sconceCup);
        cupGeo.dispose();

        const bulb = markNamedPart(makeMesh('sconce_bulb', new THREE.SphereGeometry(L.rBulb, 12, 10), matGlow, false));
        bulb.position.set(scX, scY + 0.105, wpZ + 0.155);
        animGroup.add(bulb);

        const shadeGeo = makeLatheProfile([
            [0.036, 0], [0.068, 0.04], [0.074, 0.12], [0.056, 0.175], [0.048, 0.175], [0.064, 0.115], [0.030, 0.008]
        ], 14);
        const sconceShade = makeMesh('sconce_glass_shade', shadeGeo, matGlass, false);
        sconceShade.position.set(scX, scY + 0.046, wpZ + 0.155);
        animGroup.add(sconceShade);
        shadeGeo.dispose();

        // Exposed Copper Conduit Pipe & Clamps along right edge
        const pipeX = 0.88;
        makeStrutBetween(
            'conduit_pipe_main',
            [pipeX, L.dadoH - 0.04, wpZ + 0.026],
            [pipeX, L.wallH - L.corniceH + 0.04, wpZ + 0.026],
            L.rPipe, matBrass, { parent: animGroup }
        );
        const clampGeo = makeRoundedBox(0.064, 0.028, 0.048, 0.006, 1, 2.5);
        for (let ci = 0; ci < 3; ci++) {
            const cy = L.dadoH + 0.34 + ci * ((L.shaftH - 0.68) * 0.5);
            const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matWoodDark);
            clampMesh.position.set(pipeX, cy, wpZ + 0.018);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 7. Rear Architectural Framing (-Z) & Top-Down Header Detail (+Y)
    const studGeo = makeRoundedBox(0.088, L.shaftH + L.dadoH - 0.04, 0.046, 0.008, 1, 2.5);
    for (const [si, sx] of [-0.72, 0.0, 0.72].entries()) {
        const stud = makeMesh(`rear_stud_${si + 1}`, studGeo, matWoodDark);
        stud.position.set(sx, (L.shaftH + L.dadoH) * 0.5, L.backZ - 0.018);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const nogGeo = makeRoundedBox(1.52, 0.072, 0.036, 0.008, 1, 2.5);
    for (const [ni, ny] of [L.dadoH + 0.36, L.dadoH + L.shaftH * 0.68].entries()) {
        const nog = makeMesh(`rear_nogging_${ni + 1}`, nogGeo, matWood);
        nog.position.set(0, ny, L.backZ - 0.014);
        animGroup.add(nog);
    }
    nogGeo.dispose();

    const topBeam = markNamedPart(makeMesh(
        'top_header_beam',
        makeRoundedBox(1.96, 0.036, 0.18, 0.008, 1, 2.5),
        matWoodDark
    ));
    topBeam.position.set(0, L.wallH + 0.008, 0);
    animGroup.add(topBeam);

    // 8. Standard Modular Snap Sockets & Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + L.shaftH * 0.52, L.frontZ + 0.02], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}