// Asset: bay_window_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular architectural bay window wall with hinged side casements, cantilevered canopy roof, and interior seat.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid: 2.000m locked | Align: locked

export const meta = {
    id: 'bay_window_frame',
    name: 'Bay Window Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_casement', 'tiling_wall', 'window_seat'],
    sceneTags: ['architecture', 'bay_window', 'window', 'wall', 'modular', 'cottage', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_oak', options: ['cottage_oak', 'victorian_cream', 'slate_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        bayDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.06 },
        hasFlowerBoxAndRoof: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cottage Oak Bay',
            values: { colorway: 'cottage_oak', accentColor: '', wallHeight: 3.0, bayDepth: 0.42, hasFlowerBoxAndRoof: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Frame',
            values: { colorway: 'cottage_oak', accentColor: '', wallHeight: 2.6, bayDepth: 0.30, hasFlowerBoxAndRoof: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Victorian Bay',
            values: { colorway: 'victorian_cream', accentColor: '', wallHeight: 3.4, bayDepth: 0.54, hasFlowerBoxAndRoof: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Manor Glow',
            values: { colorway: 'slate_manor', accentColor: '#FF9E2C', wallHeight: 3.0, bayDepth: 0.48, hasFlowerBoxAndRoof: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Gallery Bay',
            values: { colorway: 'victorian_cream', accentColor: '#56A846', wallHeight: 3.2, bayDepth: 0.36, hasFlowerBoxAndRoof: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_arched_doorway', 'cottage_shutter_window', 'brick_corner_pilaster', 'stone_balcony_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeSmoothBlob,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_oak', 'victorian_cream', 'slate_manor'], 'cottage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const bayDepth = clamp(options.bayDepth, 0.30, 0.54, 0.42);
    const hasFlowerBoxAndRoof = options.hasFlowerBoxAndRoof !== undefined ? Boolean(options.hasFlowerBoxAndRoof) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, bayDepth, hasFlowerBoxAndRoof, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cottage_oak: {
            wall: '#E8DFCF',
            trim: '#C8B9A2',
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            metal: '#C89B4B',
            roof: '#4B786B',
            glass: '#8FD3F4',
            foliage: '#4B9648',
            blossom: '#E86A78',
            glow: '#FF9E2C'
        },
        victorian_cream: {
            wall: '#D8CFC2',
            trim: '#F4EFE6',
            wood: '#EFE7D8',
            woodDark: '#5A4A3E',
            metal: '#D4A24C',
            roof: '#4E5B68',
            glass: '#99D8F5',
            foliage: '#3B8C5A',
            blossom: '#D95B6E',
            glow: '#FFB347'
        },
        slate_manor: {
            wall: '#6C7582',
            trim: '#4F5763',
            wood: '#5E422C',
            woodDark: '#3E2B1D',
            metal: '#B8C4D0',
            roof: '#38414C',
            glass: '#86C5E8',
            foliage: '#3D7A4F',
            blossom: '#E07A5F',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const wallD = 0.32;
    const wallFrontZ = wallD * 0.5;
    const wallBackZ = -wallD * 0.5;
    const corniceH = 0.20;
    const sillY = 0.84;
    const winTopY = wallHeight - corniceH - 0.34;
    const bayBaseHalfW = 0.72;
    const bayFrontHalfW = 0.40;
    const flankDx = bayBaseHalfW - bayFrontHalfW;
    const flankLen = Math.hypot(flankDx, bayDepth);
    const flankAngle = Math.atan2(bayDepth, flankDx);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        wallFrontZ,
        wallBackZ,
        dadoH: 0.42,
        corniceH,
        sillY,
        winTopY,
        winH: winTopY - sillY,
        bayBaseW: bayBaseHalfW * 2,
        bayBaseHalfW,
        bayFrontW: bayFrontHalfW * 2,
        bayFrontHalfW,
        bayDepth,
        bayFrontZ: wallFrontZ + bayDepth,
        flankDx,
        flankLen,
        flankAngle,
        sidePierW: (2.0 - bayBaseHalfW * 2) * 0.5,
        frameThick: 0.072,
        sillThick: 0.068,
        headerThick: 0.075,
        roofH: 0.28,
        maxOpenRad: 0.88,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWall = makeMat('mat_bay_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bay_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_bay_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_bay_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03
    });
    const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRoof = makeMat('mat_bay_roof', 'metal_hardware', {
        color: pal.roof, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'roof_tiles'
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFoliage = makeMat('mat_bay_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matBlossom = makeMat('mat_bay_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.52, metalness: 0.02
    });
    const matLantern = makeMat('mat_bay_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bay_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 64px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24B', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.45, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_bay_wall) matByName.mat_bay_wall.color.set(p.wall);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_wood) matByName.mat_bay_wood.color.set(p.wood);
        if (matByName.mat_bay_wood_dark) matByName.mat_bay_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bay_metal) matByName.mat_bay_metal.color.set(p.metal);
        if (matByName.mat_bay_roof) matByName.mat_bay_roof.color.set(p.roof);
        if (matByName.mat_bay_glass) matByName.mat_bay_glass.color.set(p.glass);
        if (matByName.mat_bay_foliage) matByName.mat_bay_foliage.color.set(p.foliage);
        if (matByName.mat_bay_blossom) matByName.mat_bay_blossom.color.set(bHex);
        if (matByName.mat_bay_lantern) {
            matByName.mat_bay_lantern.color.set(gHex);
            setDayEmissive(matByName.mat_bay_lantern, gHex, 0.28);
            setNightEmissive(matByName.mat_bay_lantern, gHex, 1.65);
        }
    });

    // Helper closure for trapezoidal bay cross-sections in (X, Z) plane
    const makeTrapProfile = (expandOut = 0, backInset = 0) => [
        [-L.bayBaseHalfW - expandOut * 0.65, L.wallFrontZ - backInset],
        [L.bayBaseHalfW + expandOut * 0.65, L.wallFrontZ - backInset],
        [L.bayFrontHalfW + expandOut * 0.82, L.bayFrontZ + expandOut],
        [-L.bayFrontHalfW - expandOut * 0.82, L.bayFrontZ + expandOut]
    ];

    const makeTrapSlabGeo = (y0, y1, expandBot, expandTop, backInset = 0.01) => {
        return makeLoftSurface(
            [[0, y0, 0], [0, y1, 0]],
            [
                { t: 0, profile: makeTrapProfile(expandBot, backInset), scaleX: 1, scaleY: 1 },
                { t: 1, profile: makeTrapProfile(expandTop, backInset), scaleX: 1, scaleY: 1 }
            ],
            { tubularSeg: 2, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
    };

    // 1. Primary 2.000m Locked Structural Wall Shell (flat x = ±1.000m mating faces, 0 overlap butt joints)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    let leftPierMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) leftPierMesh = pier;

        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.5), matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const quoinGeo = makeRoundedBox(0.11, 0.16, 0.022, 0.006, 1, 2.4);
        for (const [qi, qy] of [[1, 0.92], [2, 1.56], [3, 2.16]]) {
            const quoin = makeMesh(`wall_quoin_${tag}_${qi}`, quoinGeo, matTrim);
            quoin.position.set(sgn * (L.wallW * 0.5 - 0.075), qy, L.wallFrontZ + 0.008);
            animGroup.add(quoin);
        }
        quoinGeo.dispose();
    }
    pierGeo.dispose();

    // Lower apron under window (butt-flush between piers at x = ±0.72)
    const apronMesh = markNamedPart(makeMesh('wall_lower_apron', makeRoundedBox(L.bayBaseW, L.sillY, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWall));
    apronMesh.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(apronMesh);

    const apronDado = makeMesh('wall_apron_dado', makeRoundedBox(L.bayBaseW - 0.016, L.dadoH, L.wallD + 0.036, 0.010, 1, 2.5), matTrim);
    apronDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(apronDado);

    // Interior wainscot recess panel (back_34 detail)
    const intWainscot = markNamedPart(makeMesh('interior_wainscot_panel', makeRecessedPanel(L.bayBaseW - 0.14, L.sillY - L.dadoH - 0.06, 0.055, 0.055, 0.028, 0.008, { upAxis: '-z' }), matWood));
    intWainscot.position.set(0, L.dadoH + (L.sillY - L.dadoH) * 0.5, L.wallBackZ - 0.018);
    animGroup.add(intWainscot);

    // Upper wall header above bay opening
    const headerH = pierH - L.winTopY;
    const headerMesh = markNamedPart(makeMesh('wall_upper_header', makeRoundedBox(L.bayBaseW, headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // Full-width 2.000m flat-mating top cornice
    const corniceMesh = markNamedPart(makeMesh('wall_top_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.076, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Interior casing surround (back_34 architectural polish)
    const intHeaderTrim = makeMesh('interior_header_casing', bakeConvexEdgeHighlight(makeRoundedBox(L.bayBaseW + 0.18, 0.09, 0.042, 0.010, 1, 2.5)), matWood);
    intHeaderTrim.position.set(0, L.winTopY + 0.045, L.wallBackZ - 0.016);
    animGroup.add(intHeaderTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intJamb = makeMesh(`interior_jamb_casing_${tag}`, makeRoundedBox(0.085, L.winH + 0.02, 0.042, 0.008, 1, 2.5), matWood);
        intJamb.position.set(sgn * (L.bayBaseHalfW + 0.042), L.sillY + L.winH * 0.5, L.wallBackZ - 0.016);
        animGroup.add(intJamb);
    }

    // 2. Cantilevered Trapezoidal Bay Base, Sill, Window Seat & Soffit Header
    const baySeatPlinth = markNamedPart(makeMesh('bay_cantilever_apron', makeTrapSlabGeo(L.sillY - 0.24, L.sillY - L.sillThick * 0.5, -0.06, 0.01, 0.02), matTrim));
    animGroup.add(baySeatPlinth);

    const baySillSlab = markNamedPart(makeMesh('bay_window_sill', bakeConvexEdgeHighlight(makeTrapSlabGeo(L.sillY - L.sillThick * 0.5, L.sillY + L.sillThick * 0.5, 0.045, 0.055, 0.04)), matWoodDark));
    animGroup.add(baySillSlab);

    // Interior bay window bench ledge (extends slightly into -Z interior)
    const intSeatBench = markNamedPart(makeMesh('interior_window_seat', makeRoundedBox(L.bayBaseW + 0.14, 0.056, L.wallD + 0.10, 0.012, 2, 2.4), matWoodDark));
    intSeatBench.position.set(0, L.sillY + 0.006, -0.02);
    animGroup.add(intSeatBench);

    // Sculpted under-bay support corbels (3 spaced along front & flanks)
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.24, L.bayDepth * 0.62, 0.014, 2, 2.4, { taper: 1.32, taperAnchor: 'bottom' }));
    for (const [ci, cx] of [[1, -0.44], [2, 0], [3, 0.44]]) {
        const corbel = makeMesh(`bay_corbel_${ci}`, corbelGeo, matWoodDark);
        corbel.position.set(cx, L.sillY - 0.30, L.wallFrontZ + L.bayDepth * 0.34);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Bay upper soffit / cornice header
    const bayHeaderSlab = markNamedPart(makeMesh('bay_header_soffit', bakeConvexEdgeHighlight(makeTrapSlabGeo(L.winTopY - 0.02, L.winTopY + L.headerThick, 0.04, 0.065, 0.04)), matWood));
    animGroup.add(bayHeaderSlab);

    // 3. Four Vertical Bay Corner Mullion Posts (strictly framing the 3 facets)
    const postH = L.winH + 0.04;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, postH, L.frameThick, 0.010, 1, 2.5));
    const postCoords = [
        ['wall_l', L.bayBaseHalfW - 0.02, L.wallFrontZ + 0.01],
        ['wall_r', -L.bayBaseHalfW + 0.02, L.wallFrontZ + 0.01],
        ['front_l', L.bayFrontHalfW, L.bayFrontZ - 0.01],
        ['front_r', -L.bayFrontHalfW, L.bayFrontZ - 0.01]
    ];
    for (const [pname, px, pz] of postCoords) {
        const post = markNamedPart(makeMesh(`bay_mullion_post_${pname}`, postGeo, matWood));
        post.position.set(px, L.sillY + L.winH * 0.5, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    // 4. Center Fixed Picture Window Facet (Perimeter Frame + Stepped Mullion Grid + Glass)
    const centerInnerW = L.bayFrontW - L.frameThick;
    const centerInnerH = L.winH - 0.06;
    const centerWinY = L.sillY + L.winH * 0.5;
    const centerFrameZ = L.bayFrontZ - 0.01;

    const cTopRail = makeMesh('center_frame_top', makeRoundedBox(centerInnerW + 0.04, 0.056, 0.058, 0.008, 1, 2.5), matWood);
    cTopRail.position.set(0, L.winTopY - 0.03, centerFrameZ);
    const cBotRail = makeMesh('center_frame_bot', makeRoundedBox(centerInnerW + 0.04, 0.056, 0.058, 0.008, 1, 2.5), matWood);
    cBotRail.position.set(0, L.sillY + 0.05, centerFrameZ);
    animGroup.add(cTopRail, cBotRail);

    // Transom bar + vertical center muntin (stepped in Z by 0.008m to prevent coplanar Z-fighting)
    const cTransom = makeMesh('center_muntin_transom', makeRoundedBox(centerInnerW, 0.036, 0.044, 0.006, 1, 2.5), matWood);
    cTransom.position.set(0, L.sillY + L.winH * 0.68, centerFrameZ);
    const cMidRail = makeMesh('center_muntin_mid', makeRoundedBox(centerInnerW, 0.024, 0.036, 0.005, 1, 2.5), matWood);
    cMidRail.position.set(0, L.sillY + L.winH * 0.34, centerFrameZ + 0.002);
    const cVertMuntin = makeMesh('center_muntin_vert', makeRoundedBox(0.026, centerInnerH, 0.028, 0.005, 1, 2.5), matWood);
    cVertMuntin.position.set(0, centerWinY, centerFrameZ - 0.004);
    animGroup.add(cTransom, cMidRail, cVertMuntin);

    const centerGlass = markNamedPart(makeMesh('center_window_glass', makeRoundedBox(centerInnerW - 0.02, centerInnerH - 0.04, 0.010, 0.002, 1, 2.2), matGlass, false));
    centerGlass.position.set(0, centerWinY, centerFrameZ - 0.012);
    animGroup.add(centerGlass);

    // 5. Hinged Side Casement Windows (door_l_pivot on +X, door_r_pivot on -X)
    const sashW = Math.max(0.24, L.flankLen - 0.075);
    const sashH = L.winH - 0.08;
    const sashD = 0.046;
    const sashFrameBar = 0.044;

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const restYaw = isLeft ? L.flankAngle : -L.flankAngle;
        const openDelta = isLeft ? (openAmount * L.maxOpenRad) : (-openAmount * L.maxOpenRad);

        const hingePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [
            sgn * (L.bayBaseHalfW - 0.03),
            L.sillY + 0.04,
            L.wallFrontZ + 0.02
        ], {
            role: 'casement_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 65] : [-65, 0] },
            defaultOpenRatio: openAmount
        }));

        const sashOff = makeOffsetGroup(hingePivot, `door_${tag}_open_offset`, { rot: [0, restYaw + openDelta, 0] });
        const dirX = isLeft ? -1 : 1;
        const midX = dirX * (sashW * 0.5);
        const midY = sashH * 0.5;

        const stileHinge = makeMesh(`casement_${tag}_stile_hinge`, makeRoundedBox(sashFrameBar, sashH, sashD, 0.006, 1, 2.5), matWood);
        stileHinge.position.set(dirX * (sashFrameBar * 0.5), midY, 0);
        const stileLatch = makeMesh(`casement_${tag}_stile_latch`, makeRoundedBox(sashFrameBar, sashH, sashD, 0.006, 1, 2.5), matWood);
        stileLatch.position.set(dirX * (sashW - sashFrameBar * 0.5), midY, 0);

        const innerSpanW = Math.max(0.12, sashW - sashFrameBar * 2);
        const railTop = makeMesh(`casement_${tag}_rail_top`, makeRoundedBox(innerSpanW, sashFrameBar, sashD - 0.004, 0.006, 1, 2.5), matWood);
        railTop.position.set(midX, sashH - sashFrameBar * 0.5, 0);
        const railBot = makeMesh(`casement_${tag}_rail_bot`, makeRoundedBox(innerSpanW, sashFrameBar, sashD - 0.004, 0.006, 1, 2.5), matWood);
        railBot.position.set(midX, sashFrameBar * 0.5, 0);

        const muntinH = makeMesh(`casement_${tag}_muntin_h`, makeRoundedBox(innerSpanW, 0.022, 0.028, 0.004, 1, 2.4), matWood);
        muntinH.position.set(midX, sashH * 0.66, 0.002);
        const muntinH2 = makeMesh(`casement_${tag}_muntin_h2`, makeRoundedBox(innerSpanW, 0.022, 0.028, 0.004, 1, 2.4), matWood);
        muntinH2.position.set(midX, sashH * 0.34, 0.002);

        const pane = markNamedPart(makeMesh(`casement_${tag}_glass`, makeRoundedBox(innerSpanW - 0.01, sashH - sashFrameBar * 2 - 0.01, 0.010, 0.002, 1, 2.2), matGlass, false));
        pane.position.set(midX, midY, -0.006);

        // Brass casement latch & hinge knuckles
        const latchPlate = makeMesh(`casement_${tag}_latch`, bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.088, 0.022, 0.005, 1, 2.6)), matMetal);
        latchPlate.position.set(dirX * (sashW - 0.028), sashH * 0.45, -0.026);
        const latchHandle = makeMesh(`casement_${tag}_handle`, makeRoundedBox(0.052, 0.018, 0.016, 0.004, 1, 2.5), matMetal);
        latchHandle.position.set(dirX * (sashW - 0.048), sashH * 0.45, -0.038);

        const hingeGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.075, 8);
        const hingeTop = makeMesh(`casement_${tag}_hinge_top`, hingeGeo, matMetal);
        hingeTop.position.set(dirX * 0.012, sashH * 0.80, 0.024);
        const hingeBot = makeMesh(`casement_${tag}_hinge_bot`, hingeGeo, matMetal);
        hingeBot.position.set(dirX * 0.012, sashH * 0.20, 0.024);
        hingeGeo.dispose();

        sashOff.add(stileHinge, stileLatch, railTop, railBot, muntinH, muntinH2, pane, latchPlate, latchHandle, hingeTop, hingeBot);
    }

    // 6. Localized Interior Hanging Bay Lantern (provides warm localized nightMode accent <= 10%)
    const lanternGroup = makeGroup('bay_interior_lantern');
    lanternGroup.position.set(0, L.winTopY - 0.04, L.wallFrontZ + L.bayDepth * 0.42);
    const lanternRod = makeMesh('lantern_rod', new THREE.CylinderGeometry(0.008, 0.008, 0.18, 8), matMetal);
    lanternRod.position.set(0, -0.09, 0);
    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.068, 0], [0.042, 0.036], [0, 0.046]], 12), matMetal);
    lanternCap.position.set(0, -0.18, 0);
    const lanternBulb = markNamedPart(makeMesh('lantern_glow_core', makeLatheProfile([[0, 0], [0.048, 0.015], [0.056, 0.065], [0.044, 0.11], [0, 0.12]], 12), matLantern, false));
    lanternBulb.position.set(0, -0.295, 0);
    const lanternBase = makeMesh('lantern_base_ring', makeLatheProfile([[0, 0], [0.046, 0.01], [0.036, 0.024], [0, 0.024]], 12), matMetal);
    lanternBase.position.set(0, -0.312, 0);
    lanternGroup.add(lanternRod, lanternCap, lanternBulb, lanternBase);
    animGroup.add(lanternGroup);

    // 7. Structure Knob: Cantilevered Hipped Bay Canopy Roof + Front Wooden Flower Box
    if (hasFlowerBoxAndRoof) {
        const roofBaseY = L.winTopY + L.headerThick - 0.008;
        const roofTopY = Math.min(L.wallH - L.corniceH - 0.03, roofBaseY + L.roofH);
        const bayRoof = markNamedPart(makeMesh('bay_canopy_roof', makeLoftSurface(
            [[0, roofBaseY, 0], [0, roofTopY, 0]],
            [
                {
                    t: 0,
                    profile: [
                        [-L.bayBaseHalfW - 0.08, L.wallFrontZ - 0.02],
                        [L.bayBaseHalfW + 0.08, L.wallFrontZ - 0.02],
                        [L.bayFrontHalfW + 0.085, L.bayFrontZ + 0.10],
                        [-L.bayFrontHalfW - 0.085, L.bayFrontZ + 0.10]
                    ],
                    scaleX: 1,
                    scaleY: 1
                },
                {
                    t: 1,
                    profile: [
                        [-L.bayBaseHalfW + 0.10, L.wallFrontZ - 0.02],
                        [L.bayBaseHalfW - 0.10, L.wallFrontZ - 0.02],
                        [L.bayFrontHalfW - 0.14, L.wallFrontZ + 0.04],
                        [-L.bayFrontHalfW + 0.14, L.wallFrontZ + 0.04]
                    ],
                    scaleX: 1,
                    scaleY: 1
                }
            ],
            { tubularSeg: 2, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        ), matRoof));
        animGroup.add(bayRoof);

        const roofFlash = makeMesh('bay_roof_flashing', makeRoundedBox(L.bayBaseW - 0.14, 0.042, 0.032, 0.006, 1, 2.5), matMetal);
        roofFlash.position.set(0, roofTopY + 0.012, L.wallFrontZ + 0.01);
        animGroup.add(roofFlash);

        // Front window flower box + iron straps + lush foliage mounds
        const boxW = L.bayFrontW - 0.04;
        const boxH = 0.16;
        const boxD = 0.18;
        const boxY = L.sillY - boxH * 0.5 - 0.02;
        const boxZ = L.bayFrontZ + boxD * 0.5 + 0.01;
        const flowerBox = markNamedPart(makeMesh('bay_flower_box', makeRecessedPanel(boxW, boxH, boxD, 0.024, 0.08, 0.008, { upAxis: '+y' }), matWoodDark));
        flowerBox.position.set(0, boxY, boxZ);
        animGroup.add(flowerBox);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`flower_box_bracket_${tag}`, makeRoundedBox(0.032, boxH + 0.06, boxD + 0.02, 0.006, 1, 2.5), matMetal);
            strap.position.set(sgn * (boxW * 0.34), boxY - 0.02, boxZ - 0.01);
            animGroup.add(strap);
        }

        const tuftPositions = [[-0.24, 0.05], [-0.08, 0.07], [0.08, 0.06], [0.24, 0.05]];
        for (let i = 0; i < tuftPositions.length; i++) {
            const [tx, tr] = tuftPositions[i];
            const bush = makeMesh(`flower_foliage_${i + 1}`, makeSmoothBlob(0.078 + tr * 0.25, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: 21 + i * 7 }), matFoliage);
            bush.position.set(tx, boxY + boxH * 0.5 + 0.028, boxZ);
            animGroup.add(bush);

            const bloom = makeMesh(`flower_blossom_${i + 1}`, makeSmoothBlob(0.028, { wSeg: 6, hSeg: 5, amp: 0.12, seed: 55 + i * 5 }), matBlossom);
            bloom.position.set(tx + (i % 2 === 0 ? 0.025 : -0.025), boxY + boxH * 0.5 + 0.072, boxZ + 0.024);
            animGroup.add(bloom);
        }
    }

    // 8. Architectural House-Number Brass Plaque Decal on Left Pier
    if (leftPierMesh) {
        mountSurfaceDecal('bay_house_plaque_decal', leftPierMesh, matPlaque, [0.16, 0.08], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.28],
            conformToSurface: 'auto'
        });
    }

    // 9. Standard 2m Modular Snap Sockets & Window Seat Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.036, L.wallFrontZ + L.bayDepth * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 10. Low-Poly Analytical Colliders (Main 2m Wall + Outward Bay Projection)
    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bay_projection',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.sillY + L.winH * 0.5, L.wallFrontZ + L.bayDepth * 0.5],
        halfExtents: [L.bayBaseHalfW, L.winH * 0.5 + 0.14, L.bayDepth * 0.5],
        layer: 'architecture'
    });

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