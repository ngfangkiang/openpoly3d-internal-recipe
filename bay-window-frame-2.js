// Asset: bay_window_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular 3-faceted bay window wall with operable casements, sloped roof hood, flower box, and interior window seat.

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
    affordances: ['modular_2m_snap', 'openable_casement', 'window_seat_alcove', 'tiling_wall'],
    sceneTags: ['modular', 'architecture', 'bay_window', 'window', 'building', 'residential', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_oak', options: ['cottage_oak', 'victorian_slate', 'coastal_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        bayDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.06 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cottage Oak Bay', values: { colorway: 'cottage_oak', accentColor: '', wallHeight: 3.0, bayDepth: 0.48, hasFlowerBox: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Coastal Bay', values: { colorway: 'coastal_cream', accentColor: '', wallHeight: 2.6, bayDepth: 0.36, hasFlowerBox: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Open Victorian Bay', values: { colorway: 'victorian_slate', accentColor: '', wallHeight: 3.4, bayDepth: 0.60, hasFlowerBox: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Warm Evening Alcove', values: { colorway: 'cottage_oak', accentColor: '#FF9E2C', wallHeight: 3.0, bayDepth: 0.54, hasFlowerBox: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Breezy Coastal Casement', values: { colorway: 'coastal_cream', accentColor: '#2F6FD6', wallHeight: 3.2, bayDepth: 0.42, hasFlowerBox: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_arched_doorway', 'modular_brick_wall_segment', 'modular_balcony_frame', 'modular_gable_roof_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_oak', 'victorian_slate', 'coastal_cream'], 'cottage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const bayDepth = clamp(options.bayDepth, 0.36, 0.60, 0.48);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, bayDepth, hasFlowerBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cottage_oak: {
            wall: '#E8DFCF', trim: '#C9BCA6', wood: '#8B5E38', woodDark: '#5E3D22',
            roof: '#47525E', brass: '#D4A24C', cushion: '#C93B4B', foliage: '#4B9642',
            blossom: '#FF8A80', glow: '#FF9E2C'
        },
        victorian_slate: {
            wall: '#6D7684', trim: '#4F5763', wood: '#5A3A22', woodDark: '#3E2716',
            roof: '#2E343D', brass: '#D9AE57', cushion: '#2F6FD6', foliage: '#3B7D48',
            blossom: '#F4C6A8', glow: '#FFB347'
        },
        coastal_cream: {
            wall: '#F3EFE6', trim: '#D8D2C5', wood: '#5C829B', woodDark: '#3E5B6E',
            roof: '#526575', brass: '#CFA049', cushion: '#3B8C5A', foliage: '#56A846',
            blossom: '#FFD166', glow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_oak;
    const accentHex = resolveHex(accentColor, pal.cushion);
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallD = 0.30;
    const wallFrontZ = wallD * 0.5;
    const wallBackZ = -wallD * 0.5;
    const corniceH = 0.18;
    const sillY = 0.72;
    const roofH = 0.28;
    const headerBotY = Math.min(wallHeight - corniceH - roofH - 0.08, sillY + 1.48);
    const windowH = headerBotY - sillY;
    const bayInnerW = 1.42;
    const sidePierW = (2.0 - bayInnerW) * 0.5;
    const bayOuterHalfW = 0.73;
    const frontHalfW = 0.38;
    const zFront = wallFrontZ + bayDepth;
    const sideDx = bayOuterHalfW - frontHalfW;
    const sideFacetLen = Math.hypot(sideDx, bayDepth);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        wallFrontZ,
        wallBackZ,
        corniceH,
        sillY,
        roofH,
        headerBotY,
        windowH,
        bayInnerW,
        sidePierW,
        bayOuterHalfW,
        frontHalfW,
        bayDepth,
        zFront,
        sideDx,
        sideFacetLen,
        apronH: 0.22,
        postW: 0.072,
        sashThick: 0.048,
        openAngle: openAmount * 0.92
    });

    const matWall = makeMat('mat_bay_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bay_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_bay_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_bay_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03
    });
    const matRoof = makeMat('mat_bay_roof', 'metal_hardware', {
        color: pal.roof, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_bay_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matCushion = makeMat('mat_bay_cushion', 'cloth_accent', {
        color: accentHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_bay_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matBlossom = makeMat('mat_bay_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.56, metalness: 0.04
    });
    const matSoil = makeMat('mat_bay_soil', 'stone_mineral', {
        color: '#4A3828', roughness: 0.92, metalness: 0.01
    });
    const matGlow = makeMat('mat_bay_cove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_bay_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2C1E';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 192, roughness: 0.36, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_oak;
        const cHex = rHex(applied.accentColor, p.cushion);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_wall) matByName.mat_bay_wall.color.set(p.wall);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_wood) matByName.mat_bay_wood.color.set(p.wood);
        if (matByName.mat_bay_wood_dark) matByName.mat_bay_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bay_roof) matByName.mat_bay_roof.color.set(p.roof);
        if (matByName.mat_bay_brass) matByName.mat_bay_brass.color.set(p.brass);
        if (matByName.mat_bay_cushion) matByName.mat_bay_cushion.color.set(cHex);
        if (matByName.mat_bay_foliage) matByName.mat_bay_foliage.color.set(p.foliage);
        if (matByName.mat_bay_blossom) matByName.mat_bay_blossom.color.set(p.blossom);
        if (matByName.mat_bay_cove_glow) {
            matByName.mat_bay_cove_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bay_cove_glow, gHex, 0.14);
            setNightEmissive(matByName.mat_bay_cove_glow, gHex, 1.45);
        }
    });

    // 1. Primary 2.000m Seamless Wall Envelope (flat x = ±1.000 mating ends)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    let rightPierMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (1.0 - L.sidePierW * 0.5), pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn < 0) rightPierMesh = pier;

        const basePlinth = makeMesh(`wall_plinth_${tag}`, makeRoundedBox(L.sidePierW - 0.008, 0.18, L.wallD + 0.036, 0.010, 1, 2.5), matTrim);
        basePlinth.position.set(sgn * (1.0 - L.sidePierW * 0.5 - 0.004), 0.09, 0);
        animGroup.add(basePlinth);
    }
    pierGeo.dispose();

    const lowerWall = markNamedPart(makeMesh('wall_lower_apron', makeRoundedBox(L.bayInnerW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matWall));
    lowerWall.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(lowerWall);

    const centerPlinth = makeMesh('wall_plinth_center', makeRoundedBox(L.bayInnerW - 0.008, 0.18, L.wallD + 0.036, 0.010, 1, 2.5), matTrim);
    centerPlinth.position.set(0, 0.09, 0);
    animGroup.add(centerPlinth);

    const upperHeaderH = L.wallH - L.corniceH - L.headerBotY;
    const upperHeader = markNamedPart(makeMesh('wall_upper_header', makeRoundedBox(L.bayInnerW, upperHeaderH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matWall));
    upperHeader.position.set(0, L.headerBotY + upperHeaderH * 0.5, 0);
    animGroup.add(upperHeader);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const friezeBand = makeMesh('wall_frieze_band', makeRoundedBox(L.wallW - 0.012, 0.052, L.wallD + 0.034, 0.008, 1, 2.6), matTrim);
    friezeBand.position.set(0, L.wallH - L.corniceH - 0.026, 0);
    animGroup.add(friezeBand);

    if (rightPierMesh) {
        mountSurfaceDecal('house_number_plaque', rightPierMesh, plaqueMat, [0.16, 0.12], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.12]
        });
    }

    // 2. Cantilevered 3-Faceted Bay Base Apron, Corbels & Molded Sill Ledge
    const bayApronPts = [
        [-L.bayOuterHalfW, L.wallFrontZ - 0.04],
        [L.bayOuterHalfW, L.wallFrontZ - 0.04],
        [L.frontHalfW, L.zFront - 0.015],
        [-L.frontHalfW, L.zFront - 0.015]
    ];
    const bayApronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bayApronPts, L.apronH, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const bayApron = markNamedPart(makeMesh('bay_base_apron', bayApronGeo, matTrim));
    bayApron.rotation.x = Math.PI * 0.5;
    bayApron.position.set(0, L.sillY - L.apronH * 0.5 - 0.02, 0);
    animGroup.add(bayApron);
    bayApronGeo.dispose();

    const sillPts = [
        [-L.bayOuterHalfW - 0.03, L.wallBackZ - 0.03],
        [L.bayOuterHalfW + 0.03, L.wallBackZ - 0.03],
        [L.bayOuterHalfW + 0.03, L.wallFrontZ + 0.01],
        [L.frontHalfW + 0.032, L.zFront + 0.032],
        [-L.frontHalfW - 0.032, L.zFront + 0.032],
        [-L.bayOuterHalfW - 0.03, L.wallFrontZ + 0.01]
    ];
    const baySillGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sillPts, 0.056, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const baySill = markNamedPart(makeMesh('bay_molded_sill', baySillGeo, matWood));
    baySill.rotation.x = Math.PI * 0.5;
    baySill.position.set(0, L.sillY + 0.008, 0);
    animGroup.add(baySill);
    baySillGeo.dispose();

    const corbelPts = [
        [0, 0], [L.bayDepth * 0.72, 0], [L.bayDepth * 0.62, -0.09],
        [L.bayDepth * 0.34, -0.17], [0.06, -0.26], [0, -0.26]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.068, 0.009, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`bay_corbel_${tag}`, corbelGeo, matWoodDark));
        corbel.position.set(sgn * 0.34, L.sillY - L.apronH - 0.005, L.wallFrontZ - 0.015);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Structural Bay Corner Mullions & Jamb Posts
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.windowH + 0.02, L.postW, 0.010, 2, 2.5));
    const postCoords = [
        ['bay_jamb_l', L.bayInnerW * 0.5 - 0.01, L.wallFrontZ + 0.006, 0],
        ['bay_jamb_r', -L.bayInnerW * 0.5 + 0.01, L.wallFrontZ + 0.006, 0],
        ['bay_mullion_l', L.frontHalfW, L.zFront - 0.018, Math.PI * 0.14],
        ['bay_mullion_r', -L.frontHalfW, L.zFront - 0.018, -Math.PI * 0.14]
    ];
    for (const [pName, px, pz, rotY] of postCoords) {
        const post = markNamedPart(makeMesh(pName, postGeo, matWood));
        post.position.set(px, L.sillY + L.windowH * 0.5, pz);
        post.rotation.y = rotY;
        animGroup.add(post);
    }
    postGeo.dispose();

    // 4. Center Fixed Picture Window (Frame, Transom, Muntins, Clear Glass)
    const centerFrameW = L.frontHalfW * 2 - L.postW * 0.85;
    const centerFrameH = L.windowH - 0.04;
    const centerFrameZ = L.zFront - 0.018;
    const centerY = L.sillY + 0.02 + centerFrameH * 0.5;

    const cTopRail = makeMesh('center_sash_top', makeRoundedBox(centerFrameW + 0.02, 0.054, L.sashThick, 0.008, 1, 2.5), matWood);
    cTopRail.position.set(0, L.sillY + 0.02 + centerFrameH - 0.027, centerFrameZ);
    const cBotRail = makeMesh('center_sash_bot', makeRoundedBox(centerFrameW + 0.02, 0.058, L.sashThick, 0.008, 1, 2.5), matWood);
    cBotRail.position.set(0, L.sillY + 0.049, centerFrameZ);
    const cTransomY = L.sillY + 0.02 + centerFrameH * 0.72;
    const cTransom = makeMesh('center_sash_transom', makeRoundedBox(centerFrameW, 0.036, L.sashThick * 0.86, 0.006, 1, 2.5), matWood);
    cTransom.position.set(0, cTransomY, centerFrameZ);
    const cMuntinV = makeMesh('center_muntin_v', makeRoundedBox(0.026, centerFrameH - 0.08, L.sashThick * 0.72, 0.005, 1, 2.5), matWoodDark);
    cMuntinV.position.set(0, centerY, centerFrameZ);
    const cMuntinH = makeMesh('center_muntin_h', makeRoundedBox(centerFrameW - 0.02, 0.024, L.sashThick * 0.62, 0.005, 1, 2.5), matWoodDark);
    cMuntinH.position.set(0, L.sillY + 0.02 + centerFrameH * 0.36, centerFrameZ + 0.004);
    const cGlass = markNamedPart(makeMesh('center_window_glass', makeRoundedBox(centerFrameW - 0.02, centerFrameH - 0.08, 0.010, 0.002, 1, 2.2), matGlass, false));
    cGlass.position.set(0, centerY, centerFrameZ - 0.006);
    animGroup.add(cTopRail, cBotRail, cTransom, cMuntinV, cMuntinH, cGlass);

    // 5. Left & Right Operable Hinged Casement Sashes (hinge_mechanism)
    const sashH = L.windowH - 0.05;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.bayInnerW * 0.5 - 0.025);
        const hingeZ = L.wallFrontZ + 0.012;
        const cornerX = sgn * (L.frontHalfW + 0.008);
        const cornerZ = L.zFront - 0.022;
        const vx = cornerX - hingeX;
        const vz = cornerZ - hingeZ;
        const sashW = Math.hypot(vx, vz) - 0.018;
        const closedYaw = Math.atan2(-vz, vx);
        const openYaw = sgn > 0 ? closedYaw + L.openAngle : closedYaw - L.openAngle;

        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.sillY + 0.025, hingeZ], {
            role: 'casement_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 65] } : { y: [-65, 0] },
            defaultOpenRatio: openAmount
        }));
        const sashOff = makeOffsetGroup(pivot, `casement_${tag}_offset`, { rot: [0, openYaw, 0] });

        const sTop = makeMesh(`casement_${tag}_top`, makeRoundedBox(sashW, 0.048, L.sashThick * 0.92, 0.007, 1, 2.5), matWood);
        sTop.position.set(sashW * 0.5, sashH - 0.024, 0);
        const sBot = makeMesh(`casement_${tag}_bot`, makeRoundedBox(sashW, 0.048, L.sashThick * 0.92, 0.007, 1, 2.5), matWood);
        sBot.position.set(sashW * 0.5, 0.024, 0);
        const sStileHinge = makeMesh(`casement_${tag}_stile_h`, makeRoundedBox(0.044, sashH - 0.08, L.sashThick * 0.92, 0.007, 1, 2.5), matWood);
        sStileHinge.position.set(0.022, sashH * 0.5, 0);
        const sStileLatch = makeMesh(`casement_${tag}_stile_l`, makeRoundedBox(0.044, sashH - 0.08, L.sashThick * 0.92, 0.007, 1, 2.5), matWood);
        sStileLatch.position.set(sashW - 0.022, sashH * 0.5, 0);
        const sBarH = makeMesh(`casement_${tag}_muntin`, makeRoundedBox(sashW - 0.07, 0.026, L.sashThick * 0.70, 0.005, 1, 2.5), matWoodDark);
        sBarH.position.set(sashW * 0.5, sashH * 0.72, 0);
        const sGlass = markNamedPart(makeMesh(`casement_${tag}_glass`, makeRoundedBox(sashW - 0.07, sashH - 0.08, 0.009, 0.002, 1, 2.2), matGlass, false));
        sGlass.position.set(sashW * 0.5, sashH * 0.5, 0);

        const handle = makeMesh(`casement_${tag}_latch`, bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.082, 0.036, 0.006, 1, 2.6)), matBrass);
        handle.position.set(sashW - 0.026, sashH * 0.44, sgn > 0 ? 0.028 : -0.028);

        for (const [hi, hy] of [[1, 0.24], [2, sashH - 0.24]]) {
            const hingePin = makeMesh(`casement_${tag}_hinge_${hi}`, new THREE.CylinderGeometry(0.011, 0.011, 0.056, 8), matBrass);
            hingePin.position.set(0, hy, sgn > 0 ? -0.022 : 0.022);
            sashOff.add(hingePin);
        }

        sashOff.add(sTop, sBot, sStileHinge, sStileLatch, sBarH, sGlass, handle);
    }

    // 6. Bay Header Soffit, Warm Interior Cove Light & Sloped Standing-Seam Hood Roof
    const headerSoffitPts = [
        [-L.bayOuterHalfW - 0.02, L.wallBackZ - 0.01],
        [L.bayOuterHalfW + 0.02, L.wallBackZ - 0.01],
        [L.bayOuterHalfW + 0.02, L.wallFrontZ + 0.01],
        [L.frontHalfW + 0.03, L.zFront + 0.03],
        [-L.frontHalfW - 0.03, L.zFront + 0.03],
        [-L.bayOuterHalfW - 0.02, L.wallFrontZ + 0.01]
    ];
    const headerSoffitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headerSoffitPts, 0.068, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const headerSoffit = markNamedPart(makeMesh('bay_header_soffit', headerSoffitGeo, matWood));
    headerSoffit.rotation.x = Math.PI * 0.5;
    headerSoffit.position.set(0, L.headerBotY + 0.034, 0);
    animGroup.add(headerSoffit);
    headerSoffitGeo.dispose();

    const coveStrip = markNamedPart(makeMesh('bay_interior_cove_light', makeRoundedBox(L.frontHalfW * 1.55, 0.018, 0.026, 0.005, 1, 2.4), matGlow, false));
    coveStrip.position.set(0, L.headerBotY - 0.004, L.wallFrontZ + L.bayDepth * 0.42);
    animGroup.add(coveStrip);

    // 3-tier stepped hipped metal roof hood (zero Z-fighting, watertight up to wall flashing)
    const roofTiers = 4;
    for (let i = 0; i < roofTiers; i++) {
        const t = i / roofTiers;
        const insetZ = t * (L.bayDepth * 0.88);
        const halfBack = L.bayOuterHalfW + 0.045 - t * 0.05;
        const halfFront = L.frontHalfW + 0.055 - t * 0.06;
        const zTip = Math.max(L.wallFrontZ + 0.04, L.zFront + 0.055 - insetZ);
        const tierH = (L.roofH / roofTiers) + 0.008;
        const pts = [
            [-halfBack, L.wallFrontZ - 0.02],
            [halfBack, L.wallFrontZ - 0.02],
            [halfFront, zTip],
            [-halfFront, zTip]
        ];
        const tierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, tierH, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const tierMesh = markNamedPart(makeMesh(`bay_roof_tier_${i + 1}`, tierGeo, matRoof));
        tierMesh.rotation.x = Math.PI * 0.5;
        tierMesh.position.set(0, L.headerBotY + 0.068 + (i + 0.5) * (L.roofH / roofTiers), 0);
        animGroup.add(tierMesh);
        tierGeo.dispose();
    }

    const flashingBar = makeMesh('bay_roof_flashing', makeRoundedBox(L.bayOuterHalfW * 2 - 0.02, 0.042, 0.036, 0.006, 1, 2.5), matBrass);
    flashingBar.position.set(0, L.headerBotY + 0.068 + L.roofH + 0.012, L.wallFrontZ + 0.01);
    animGroup.add(flashingBar);

    // 7. Interior Window Seat, Upholstered Cushion, Pillows & Back-3/4 Casing Trim
    const seatDepth = L.wallD * 0.65 + L.bayDepth * 0.58;
    const cushion = markNamedPart(makeMesh('interior_seat_cushion', makeRoundedBox(L.bayInnerW - 0.14, 0.095, seatDepth, 0.032, 2, 2.3), matCushion));
    cushion.position.set(0, L.sillY + 0.072, L.wallBackZ + seatDepth * 0.5 + 0.03);
    animGroup.add(cushion);

    const pillowGeo = makeRoundedBox(0.24, 0.22, 0.10, 0.042, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillow = makeMesh(`interior_pillow_${tag}`, pillowGeo, sgn > 0 ? matBlossom : matCushion);
        pillow.position.set(sgn * (L.bayInnerW * 0.5 - 0.17), L.sillY + 0.20, L.wallFrontZ - 0.02);
        pillow.rotation.set(-0.22, sgn * -0.45, sgn * 0.16);
        animGroup.add(pillow);
    }
    pillowGeo.dispose();

    const backApronPanel = markNamedPart(makeMesh('interior_wainscot_panel', makeRecessedPanel(L.bayInnerW - 0.08, L.sillY - 0.24, 0.042, 0.05, 0.018, 0.006, { face: '-z' }), matWoodDark));
    backApronPanel.position.set(0, 0.18 + (L.sillY - 0.24) * 0.5, L.wallBackZ - 0.012);
    animGroup.add(backApronPanel);

    const backTopCasing = makeMesh('interior_top_casing', makeRoundedBox(L.bayInnerW + 0.16, 0.075, 0.032, 0.008, 1, 2.5), matWood);
    backTopCasing.position.set(0, L.headerBotY + 0.035, L.wallBackZ - 0.012);
    animGroup.add(backTopCasing);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideCasing = makeMesh(`interior_side_casing_${tag}`, makeRoundedBox(0.072, L.windowH + 0.04, 0.032, 0.008, 1, 2.5), matWood);
        sideCasing.position.set(sgn * (L.bayInnerW * 0.5 + 0.034), L.sillY + L.windowH * 0.5, L.wallBackZ - 0.012);
        animGroup.add(sideCasing);
    }

    // 8. Optional Exterior Window Flower Box (Structure Knob)
    if (hasFlowerBox) {
        const boxW = L.frontHalfW * 1.88;
        const boxH = 0.18;
        const boxD = 0.19;
        const boxY = L.sillY - boxH * 0.5 - 0.035;
        const boxZ = L.zFront + boxD * 0.5 + 0.012;

        const planter = markNamedPart(makeMesh('flower_box_trough', makeRecessedPanel(boxW, boxH, boxD, 0.024, 0.05, 0.008, { face: '+y' }), matWoodDark));
        planter.position.set(0, boxY, boxZ);
        animGroup.add(planter);

        const soil = makeMesh('flower_box_soil', makeRoundedBox(boxW - 0.056, 0.032, boxD - 0.056, 0.008, 1, 2.4), matSoil);
        soil.position.set(0, boxY + boxH * 0.5 - 0.026, boxZ);
        animGroup.add(soil);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`flower_box_bracket_${tag}`, makeRoundedBox(0.028, 0.16, boxD + 0.04, 0.006, 1, 2.5), matRoof);
            strap.position.set(sgn * (boxW * 0.34), boxY - 0.04, boxZ - 0.02);
            animGroup.add(strap);
        }

        const bushXs = [-0.24, -0.11, 0.02, 0.14, 0.25];
        for (let i = 0; i < bushXs.length; i++) {
            const rBush = 0.068 + (i % 2) * 0.016;
            const bush = makeMesh(`flower_box_bush_${i + 1}`, makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.6, scaleY: 0.85, seed: i * 19 + 7 }), matFoliage);
            bush.position.set(bushXs[i], boxY + boxH * 0.5 + rBush * 0.42, boxZ + (rand() - 0.5) * 0.03);
            bush.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
            animGroup.add(bush);

            const blossom = makeMesh(`flower_box_bloom_${i + 1}`, makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.2, seed: i * 31 + 3 }), matBlossom);
            blossom.position.set(bushXs[i] + (i % 2 === 0 ? 0.025 : -0.022), boxY + boxH * 0.5 + rBush * 0.92, boxZ + 0.032);
            animGroup.add(blossom);
        }
    }

    // 9. Standard 2m Modular Snap Sockets & Window Sill Prop Socket + Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.038, L.zFront - 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_bay_projection',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.sillY + L.windowH * 0.5, L.wallFrontZ + L.bayDepth * 0.5],
        halfExtents: [L.bayOuterHalfW, L.windowH * 0.5 + 0.16, L.bayDepth * 0.5 + 0.04],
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