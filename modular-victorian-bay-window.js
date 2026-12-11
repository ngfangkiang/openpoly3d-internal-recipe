// Asset: modular_victorian_bay_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked Victorian canted bay window wall module with twin hinged casements,
// stained-glass transom, selectable copper hip roof or iron-crested balcony, and wrought-iron flower box.

export const meta = {
    id: 'modular_victorian_bay_window',
    name: 'Modular Victorian Bay Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_casement', 'tiling_wall', 'window_sill_slot'],
    sceneTags: ['victorian', 'bay_window', 'modular', 'wall', 'architecture', 'brick', 'historic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'london_brick', options: ['london_brick', 'bath_limestone', 'slate_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.8, max: 3.4, step: 0.2 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'copper_hip', options: ['copper_hip', 'crest_balcony'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'London Brick Bay',
            values: { colorway: 'london_brick', accentColor: '', wallHeight: 3.0, hasFlowerBox: true, roofStyle: 'copper_hip', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Bay',
            values: { colorway: 'london_brick', accentColor: '', wallHeight: 2.8, hasFlowerBox: false, roofStyle: 'copper_hip', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Balcony',
            values: { colorway: 'bath_limestone', accentColor: '', wallHeight: 3.4, hasFlowerBox: true, roofStyle: 'crest_balcony', openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Gaslit Manor Night',
            values: { colorway: 'slate_manor', accentColor: '#FFB347', wallHeight: 3.0, hasFlowerBox: true, roofStyle: 'crest_balcony', openAmount: 0.35, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crested Townhouse Bay',
            values: { colorway: 'bath_limestone', accentColor: '#5BC8E8', wallHeight: 3.2, hasFlowerBox: false, roofStyle: 'crest_balcony', openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['modular_victorian_front_door', 'modular_victorian_brick_wall', 'modular_victorian_corner_pilaster', 'victorian_gas_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['london_brick', 'bath_limestone', 'slate_manor'], 'london_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.4, 3.0);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const roofStyle = pick(options.roofStyle, ['copper_hip', 'crest_balcony'], 'copper_hip');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFlowerBox, roofStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        london_brick: {
            wall: '#8F463B', stone: '#C9BFA9', wood: '#F2E9D8', darkWood: '#5A3A24',
            copper: '#5A9B85', iron: '#2D333B', brass: '#D4A24C', glass: '#8FD3F4',
            glow: '#FFAE42', blossom: '#D94356', foliage: '#3B7A4A'
        },
        bath_limestone: {
            wall: '#C8B89A', stone: '#DFD5C0', wood: '#3A4F41', darkWood: '#4B3424',
            copper: '#63A38E', iron: '#2A3038', brass: '#D8AA54', glass: '#95D6F2',
            glow: '#FFB85C', blossom: '#C93B4B', foliage: '#458750'
        },
        slate_manor: {
            wall: '#555E6B', stone: '#8E96A0', wood: '#2B313B', darkWood: '#3D2B1F',
            copper: '#4B7D72', iron: '#232830', brass: '#CFA049', glass: '#7FC2E8',
            glow: '#FFB347', blossom: '#B83B68', foliage: '#2E6642'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.london_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.38,
        corniceH: 0.20,
        sillY: 0.84,
        winTopY: wallHeight - 0.68,
        winH: wallHeight - 0.68 - 0.84,
        transomRatio: 0.72,
        openW: 1.36,
        pierW: 0.32,
        bayFrontW: 0.88,
        bayFrontZ: 0.44,
        baySideLen: 0.40,
        baySideX: 0.58,
        baySideZ: 0.30,
        postW: 0.068,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });
    const transomY = L.sillY + L.winH * L.transomRatio;
    const casementH = transomY - (L.sillY + 0.035) - 0.03;
    const transomH = L.winTopY - transomY - 0.04;

    const matWall = makeMat('mat_vic_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_vic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_vic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_vic_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03
    });
    const matCopper = makeMat('mat_vic_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_vic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_vic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matInteriorGlow = makeMat('mat_vic_interior_glow', 'emissive_core', {
        color: '#E8D8BE', roughness: 0.78, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_vic_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSoil = makeMat('mat_vic_soil', 'stone_mineral', {
        color: '#463326', roughness: 0.92, metalness: 0.0
    });
    const matFoliage = makeMat('mat_vic_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlossom = makeMat('mat_vic_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.56, metalness: 0.02
    });

    const matTransomDecal = makeCanvasDecal('decal_vic_stained_transom', (ctx, w, h) => {
        ctx.fillStyle = '#2B3F52';
        ctx.fillRect(0, 0, w, h);
        const cols = 6;
        const cw = w / cols;
        for (let i = 0; i < cols; i++) {
            const cx = (i + 0.5) * cw;
            ctx.fillStyle = i % 2 === 0 ? '#D4A24C' : '#5EA8C8';
            ctx.beginPath();
            ctx.moveTo(cx, 18);
            ctx.lineTo(cx + cw * 0.42, h * 0.5);
            ctx.lineTo(cx, h - 18);
            ctx.lineTo(cx - cw * 0.42, h * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#1E2228';
            ctx.lineWidth = 6;
            ctx.stroke();

            ctx.fillStyle = '#C93B4B';
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, cw * 0.16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.18, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.92, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_vic_address_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 104px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('221B', w * 0.5, h * 0.54, w - 56);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.30, metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.london_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vic_wall) matByName.mat_vic_wall.color.set(p.wall);
        if (matByName.mat_vic_stone) matByName.mat_vic_stone.color.set(p.stone);
        if (matByName.mat_vic_wood) matByName.mat_vic_wood.color.set(p.wood);
        if (matByName.mat_vic_dark_wood) matByName.mat_vic_dark_wood.color.set(p.darkWood);
        if (matByName.mat_vic_copper) matByName.mat_vic_copper.color.set(p.copper);
        if (matByName.mat_vic_foliage) matByName.mat_vic_foliage.color.set(p.foliage);
        if (matByName.mat_vic_blossom) matByName.mat_vic_blossom.color.set(p.blossom);
        if (matByName.mat_vic_interior_glow) {
            setDayEmissive(matByName.mat_vic_interior_glow, g, 0.06);
            setNightEmissive(matByName.mat_vic_interior_glow, g, 1.05);
        }
        if (matByName.mat_vic_lantern_glow) {
            matByName.mat_vic_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_vic_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_vic_lantern_glow, g, 1.65);
        }
        if (matByName.decal_vic_stained_transom) {
            setDayEmissive(matByName.decal_vic_stained_transom, g, 0.12);
            setNightEmissive(matByName.decal_vic_stained_transom, g, 0.92);
        }
    });

    // ---- 1. Main 2.000m Grid-Locked Wall Shell (Flat Mating Faces at x = ±1.000) ----
    const lowerWall = markNamedPart(makeMesh(
        'wall_lower_course',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    lowerWall.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(lowerWall);

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW, 0.044, L.wallD + 0.056, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    );
    dadoCap.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoCap);

    const headerH = L.wallH - L.corniceH - L.winTopY;
    const upperHeader = markNamedPart(makeMesh(
        'wall_upper_frieze',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    upperHeader.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(upperHeader);

    const topCornice = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    topCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(topCornice);

    const dentilGeo = makeRoundedBox(0.068, 0.056, 0.048, 0.006, 1, 2.4);
    for (let i = 0; i < 10; i++) {
        const dx = -0.86 + i * (1.72 / 9);
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.028, L.wallD * 0.5 + 0.020);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    const pierGeo = makeRoundedBox(L.pierW, L.winH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, 0.024, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.sillY + L.winH * 0.5, 0);
        animGroup.add(pier);

        for (let q = 0; q < 3; q++) {
            const quoin = makeMesh(`wall_quoin_${tag}_${q + 1}`, quoinGeo, matStone);
            quoin.position.set(sgn * 0.87, L.sillY + 0.24 + q * 0.54, L.wallD * 0.5 + 0.010);
            animGroup.add(quoin);
        }
    }
    pierGeo.dispose();
    quoinGeo.dispose();

    // ---- 2. Back-3/4 Victorian Interior Wainscot, Architrave & Cozy Window Seat ----
    const backWainscot = markNamedPart(makeMesh(
        'interior_back_wainscot',
        makeRecessedPanel(L.openW + 0.08, L.sillY - 0.10, 0.036, 0.055, 0.022, 0.006, { upAxis: '-z' }),
        matDarkWood
    ));
    backWainscot.position.set(0, (L.sillY - 0.10) * 0.5 + 0.04, -L.wallD * 0.5 - 0.012);
    animGroup.add(backWainscot);

    const interiorSeat = markNamedPart(makeMesh(
        'interior_window_seat',
        makeRoundedBox(L.openW + 0.06, 0.056, 0.54, 0.012, 2, 2.5),
        matDarkWood
    ));
    interiorSeat.position.set(0, L.sillY - 0.012, 0.08);
    interiorSeat.userData.aoOccluder = false;
    animGroup.add(interiorSeat);

    const backArchTop = makeMesh('interior_architrave_top', makeRoundedBox(L.openW + 0.16, 0.085, 0.038, 0.008, 1, 2.4), matDarkWood);
    backArchTop.position.set(0, L.winTopY + 0.035, -L.wallD * 0.5 - 0.014);
    animGroup.add(backArchTop);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`interior_architrave_${tag}`, makeRoundedBox(0.08, L.winH + 0.04, 0.038, 0.008, 1, 2.4), matDarkWood);
        jamb.position.set(sgn * (L.openW * 0.5 + 0.04), L.sillY + L.winH * 0.5, -L.wallD * 0.5 - 0.014);
        animGroup.add(jamb);
    }

    const alcoveBackGlow = makeMesh('bay_alcove_backdrop', makeRoundedBox(L.openW - 0.04, L.winH - 0.04, 0.028, 0.004, 1, 2.2), matInteriorGlow, false);
    alcoveBackGlow.position.set(0, L.sillY + L.winH * 0.5, -0.06);
    alcoveBackGlow.userData.aoOccluder = false;
    animGroup.add(alcoveBackGlow);

    const alcoveSoffit = makeMesh('bay_alcove_soffit', makeRoundedBox(L.openW, 0.048, 0.52, 0.008, 1, 2.4), matWood);
    alcoveSoffit.position.set(0, L.winTopY - 0.01, 0.12);
    alcoveSoffit.userData.aoOccluder = false;
    animGroup.add(alcoveSoffit);

    // ---- 3. Cantilevered 3-Sided Canted Bay Apron, Corbels & Molded Sill ----
    const apronH = L.sillY - 0.40;
    const apronY = 0.40 + apronH * 0.5;
    const bayCoreApron = markNamedPart(makeMesh(
        'bay_apron_core',
        makeRoundedBox(L.bayFrontW, apronH, 0.28, 0.010, 1, 2.4),
        matWood
    ));
    bayCoreApron.position.set(0, apronY, 0.30);
    animGroup.add(bayCoreApron);

    const frontWainscot = makeMesh(
        'bay_apron_front_panel',
        makeRecessedPanel(L.bayFrontW - 0.08, apronH - 0.08, 0.042, 0.048, 0.024, 0.006),
        matWood
    );
    frontWainscot.position.set(0, apronY, L.bayFrontZ + 0.008);
    animGroup.add(frontWainscot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bay_apron_side_${tag}`,
            makeRecessedPanel(L.baySideLen - 0.02, apronH - 0.04, 0.12, 0.042, 0.022, 0.006),
            matWood
        );
        sideApron.position.set(sgn * L.baySideX, apronY, L.baySideZ - 0.02);
        sideApron.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(sideApron);

        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, 0.0], [0.24, 0.0], [0.24, -0.07], [0.15, -0.14], [0.07, -0.22], [0.0, -0.24]],
            0.09, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        const corbel = makeMesh(`bay_corbel_${tag}`, corbelGeo, matStone);
        corbel.position.set(sgn * 0.32, 0.42, L.wallD * 0.5 - 0.01);
        animGroup.add(corbel);
        corbelGeo.dispose();
    }

    const frontSill = markNamedPart(makeMesh(
        'bay_sill_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayFrontW + 0.08, 0.072, 0.34, 0.012, 2, 2.5)),
        matStone
    ));
    frontSill.position.set(0, L.sillY, 0.32);
    animGroup.add(frontSill);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideSill = makeMesh(`bay_sill_side_${tag}`, makeRoundedBox(L.baySideLen + 0.06, 0.068, 0.16, 0.010, 1, 2.4), matStone);
        sideSill.position.set(sgn * (L.baySideX + 0.01), L.sillY, L.baySideZ + 0.01);
        sideSill.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(sideSill);
    }

    // ---- 4. Bay Corner Mullion Posts, Transom Bar & Canted Side Windows ----
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.winH + 0.02, L.postW, 0.010, 1, 2.5));
    const postPositions = [
        ['wall_l', 0.69, 0.17], ['wall_r', -0.69, 0.17],
        ['front_l', 0.43, L.bayFrontZ], ['front_r', -0.43, L.bayFrontZ]
    ];
    for (const [label, px, pz] of postPositions) {
        const post = markNamedPart(makeMesh(`bay_post_${label}`, postGeo, matWood));
        post.position.set(px, L.sillY + L.winH * 0.5, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const frontTransomBar = makeMesh('bay_transom_bar_front', makeRoundedBox(L.bayFrontW + 0.02, 0.058, 0.076, 0.008, 1, 2.5), matWood);
    frontTransomBar.position.set(0, transomY, L.bayFrontZ);
    animGroup.add(frontTransomBar);

    const frontTopRail = makeMesh('bay_top_rail_front', makeRoundedBox(L.bayFrontW + 0.02, 0.052, 0.074, 0.008, 1, 2.5), matWood);
    frontTopRail.position.set(0, L.winTopY - 0.02, L.bayFrontZ);
    animGroup.add(frontTopRail);

    const frontTransomPane = markNamedPart(makeMesh('bay_transom_glass_front', makeRoundedBox(L.bayFrontW - 0.08, transomH, 0.022, 0.004, 1, 2.2), matGlass, false));
    frontTransomPane.position.set(0, transomY + 0.025 + transomH * 0.5, L.bayFrontZ - 0.008);
    animGroup.add(frontTransomPane);

    const frontTransomBack = makeMesh('bay_transom_stained_front', makeRoundedBox(L.bayFrontW - 0.09, transomH - 0.01, 0.014, 0.003, 1, 2.2), matWood, false);
    frontTransomBack.position.set(0, transomY + 0.025 + transomH * 0.5, L.bayFrontZ - 0.028);
    animGroup.add(frontTransomBack);
    mountSurfaceDecal('bay_transom_motif_front', frontTransomBack, matTransomDecal, [L.bayFrontW - 0.11, transomH - 0.03], {
        face: '+z', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGrp = makeGroup(`bay_side_win_${tag}`);
        sideGrp.position.set(sgn * L.baySideX, L.sillY, L.baySideZ);
        sideGrp.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(sideGrp);

        const sBar = makeMesh(`bay_side_transom_bar_${tag}`, makeRoundedBox(L.baySideLen - 0.04, 0.054, 0.064, 0.008, 1, 2.4), matWood);
        sBar.position.set(0, transomY - L.sillY, 0);
        sideGrp.add(sBar);

        const sMullion = makeMesh(`bay_side_mullion_${tag}`, makeRoundedBox(0.032, casementH + 0.02, 0.044, 0.006, 1, 2.4), matWood);
        sMullion.position.set(0, 0.03 + casementH * 0.5, 0);
        sideGrp.add(sMullion);

        const sMuntin = makeMesh(`bay_side_muntin_${tag}`, makeRoundedBox(L.baySideLen - 0.06, 0.028, 0.036, 0.005, 1, 2.4), matWood);
        sMuntin.position.set(0, 0.03 + casementH * 0.5, 0.008);
        sideGrp.add(sMuntin);

        const sGlass = makeMesh(`bay_side_glass_${tag}`, makeRoundedBox(L.baySideLen - 0.07, casementH, 0.014, 0.003, 1, 2.2), matGlass, false);
        sGlass.position.set(0, 0.03 + casementH * 0.5, -0.006);
        sideGrp.add(sGlass);

        const sTransGlass = makeMesh(`bay_side_transom_${tag}`, makeRoundedBox(L.baySideLen - 0.07, transomH, 0.018, 0.003, 1, 2.2), matTransomDecal, false);
        sTransGlass.position.set(0, transomY - L.sillY + 0.025 + transomH * 0.5, -0.010);
        sideGrp.add(sTransGlass);
    }

    // ---- 5. Twin Articulated Victorian Casement Sashes (hinge_mechanism: door_l_pivot / door_r_pivot) ----
    const sashW = 0.392;
    const stileW = 0.044;
    const sashD = 0.046;
    const buildCasementSash = (side) => {
        const isLeft = side === 'l';
        const hingeX = isLeft ? -0.396 : 0.396;
        const dirX = isLeft ? 1 : -1;
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const openAngle = isLeft ? -openAmount * 1.48 : openAmount * 1.48;
        const limits = isLeft ? { y: [-110, 0] } : { y: [0, 110] };

        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.sillY + 0.035, L.bayFrontZ], {
            role: 'casement_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `${pivotName}_offset`, { rot: [0, openAngle, 0] });

        const outerStile = makeMesh(`casement_stile_outer_${side}`, makeRoundedBox(stileW, casementH, sashD, 0.006, 1, 2.4), matWood);
        outerStile.position.set(dirX * (stileW * 0.5), casementH * 0.5, 0);
        off.add(outerStile);

        const innerStile = makeMesh(`casement_stile_inner_${side}`, makeRoundedBox(stileW, casementH, sashD, 0.006, 1, 2.4), matWood);
        innerStile.position.set(dirX * (sashW - stileW * 0.5), casementH * 0.5, 0);
        off.add(innerStile);

        const railW = sashW - stileW * 2 + 0.008;
        const botRail = makeMesh(`casement_rail_bot_${side}`, makeRoundedBox(railW, stileW + 0.012, sashD, 0.006, 1, 2.4), matWood);
        botRail.position.set(dirX * (sashW * 0.5), (stileW + 0.012) * 0.5, 0);
        off.add(botRail);

        const topRail = makeMesh(`casement_rail_top_${side}`, makeRoundedBox(railW, stileW, sashD, 0.006, 1, 2.4), matWood);
        topRail.position.set(dirX * (sashW * 0.5), casementH - stileW * 0.5, 0);
        off.add(topRail);

        const muntinH = makeMesh(`casement_muntin_h_${side}`, makeRoundedBox(railW, 0.024, 0.028, 0.004, 1, 2.3), matWood);
        muntinH.position.set(dirX * (sashW * 0.5), casementH * 0.5, 0.006);
        off.add(muntinH);

        const muntinV = makeMesh(`casement_muntin_v_${side}`, makeRoundedBox(0.022, casementH - stileW * 2, 0.022, 0.004, 1, 2.3), matWood);
        muntinV.position.set(dirX * (sashW * 0.5), casementH * 0.5, -0.002);
        off.add(muntinV);

        const pane = markNamedPart(makeMesh(
            `casement_glass_${side}`,
            makeRoundedBox(railW + 0.006, casementH - stileW * 2 + 0.006, 0.012, 0.002, 1, 2.2),
            matGlass, false
        ));
        pane.position.set(dirX * (sashW * 0.5), casementH * 0.5, -0.008);
        off.add(pane);

        const latch = makeMesh(`casement_latch_${side}`, makeRoundedBox(0.022, 0.088, 0.036, 0.006, 1, 2.5), matBrass);
        latch.position.set(dirX * (sashW - 0.026), casementH * 0.44, sashD * 0.5 + 0.012);
        off.add(latch);

        for (const [hi, hy] of [[1, 0.16], [2, casementH - 0.16]]) {
            const hingePin = makeMesh(`casement_hinge_${side}_${hi}`, new THREE.CylinderGeometry(0.010, 0.010, 0.072, 8), matBrass);
            hingePin.position.set(0, hy, sashD * 0.5 + 0.004);
            off.add(hingePin);
        }
    };
    buildCasementSash('l');
    buildCasementSash('r');

    // ---- 6. Bay Entablature & Selectable Roof Canopy (copper_hip vs crest_balcony) ----
    const entabY = L.winTopY + 0.068;
    const bayEntabFront = markNamedPart(makeMesh(
        'bay_entablature_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayFrontW + 0.10, 0.136, 0.36, 0.012, 2, 2.5)),
        matStone
    ));
    bayEntabFront.position.set(0, entabY, 0.33);
    animGroup.add(bayEntabFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideEntab = makeMesh(`bay_entablature_side_${tag}`, makeRoundedBox(L.baySideLen + 0.08, 0.130, 0.18, 0.010, 1, 2.4), matStone);
        sideEntab.position.set(sgn * (L.baySideX + 0.01), entabY, L.baySideZ + 0.01);
        sideEntab.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(sideEntab);
    }

    const roofBaseY = L.winTopY + 0.132;
    if (roofStyle === 'copper_hip') {
        const roofRise = 0.28;
        const slopeLen = Math.hypot(0.32, roofRise);
        const slopeRad = Math.atan2(roofRise, 0.32);

        const frontRoof = markNamedPart(makeMesh(
            'bay_copper_roof_front',
            makeRoundedBox(L.bayFrontW + 0.06, 0.044, slopeLen, 0.008, 1, 2.4),
            matCopper
        ));
        frontRoof.position.set(0, roofBaseY + roofRise * 0.5, 0.32);
        frontRoof.rotation.x = slopeRad;
        animGroup.add(frontRoof);

        const seamGeo = makeRoundedBox(0.018, 0.024, slopeLen - 0.03, 0.004, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const sx = -0.36 + i * 0.18;
            const seam = makeMesh(`bay_copper_seam_${i + 1}`, seamGeo, matCopper);
            seam.position.set(sx, roofBaseY + roofRise * 0.5 + 0.020, 0.32);
            seam.rotation.x = slopeRad;
            animGroup.add(seam);
        }
        seamGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sidePivot = makeGroup(`bay_copper_side_${tag}`);
            sidePivot.position.set(sgn * 0.58, roofBaseY, 0.30);
            sidePivot.rotation.y = sgn * Math.PI * 0.25;
            animGroup.add(sidePivot);

            const sideSlope = makeMesh(`bay_copper_slope_${tag}`, makeRoundedBox(0.42, 0.042, slopeLen * 0.88, 0.008, 1, 2.4), matCopper);
            sideSlope.position.set(0, roofRise * 0.48, -0.06);
            sideSlope.rotation.x = slopeRad;
            sidePivot.add(sideSlope);

            makeStrutBetween(
                `bay_copper_hip_ridge_${tag}`,
                [sgn * 0.46, roofBaseY + 0.01, 0.46],
                [sgn * 0.34, roofBaseY + roofRise + 0.01, 0.17],
                0.016, matBrass, { parent: animGroup, embed: 0.012 }
            );
        }

        const ridgeCap = makeMesh('bay_copper_ridge_cap', makeRoundedBox(0.84, 0.042, 0.062, 0.008, 1, 2.5), matBrass);
        ridgeCap.position.set(0, roofBaseY + roofRise + 0.006, 0.175);
        animGroup.add(ridgeCap);
    } else {
        const deckCap = markNamedPart(makeMesh('bay_balcony_deck', makeRoundedBox(L.bayFrontW + 0.04, 0.042, 0.32, 0.008, 1, 2.4), matCopper));
        deckCap.position.set(0, roofBaseY + 0.018, 0.32);
        animGroup.add(deckCap);

        const railH = 0.26;
        const railTopY = roofBaseY + railH;
        const frontRail = markNamedPart(makeMesh('bay_crest_rail_front', makeRoundedBox(L.bayFrontW + 0.02, 0.026, 0.028, 0.006, 1, 2.4), matIron));
        frontRail.position.set(0, railTopY, 0.46);
        animGroup.add(frontRail);

        const balusterGeo = new THREE.CylinderGeometry(0.009, 0.011, railH, 6);
        for (let i = 0; i < 7; i++) {
            const bx = -0.39 + i * (0.78 / 6);
            const bal = makeMesh(`bay_crest_baluster_${i + 1}`, balusterGeo, matIron);
            bal.position.set(bx, roofBaseY + railH * 0.5, 0.46);
            animGroup.add(bal);
        }
        balusterGeo.dispose();

        const rFinial = 0.024;
        const finialGeo = new THREE.SphereGeometry(rFinial, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideRail = makeMesh(`bay_crest_rail_side_${tag}`, makeRoundedBox(L.baySideLen, 0.026, 0.028, 0.006, 1, 2.4), matIron);
            sideRail.position.set(sgn * L.baySideX, railTopY, L.baySideZ + 0.02);
            sideRail.rotation.y = sgn * Math.PI * 0.25;
            animGroup.add(sideRail);

            const post = makeMesh(`bay_crest_post_${tag}`, new THREE.CylinderGeometry(0.016, 0.018, railH + 0.03, 8), matIron);
            post.position.set(sgn * 0.44, roofBaseY + (railH + 0.03) * 0.5, 0.46);
            animGroup.add(post);

            const finial = makeMesh(`bay_crest_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sgn * 0.44, railTopY + 0.032, 0.46);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    }

    // ---- 7. Optional Wrought-Iron Flower Box with Boxwood & Victorian Geraniums ----
    if (hasFlowerBox) {
        const boxY = L.sillY - 0.145;
        const boxZ = L.bayFrontZ + 0.075;
        const planter = markNamedPart(makeMesh(
            'flower_box_trough',
            makeRecessedPanel(0.76, 0.16, 0.15, 0.024, 0.032, 0.006, { upAxis: '+y' }),
            matIron
        ));
        planter.position.set(0, boxY, boxZ);
        animGroup.add(planter);

        const soil = makeMesh('flower_box_soil', makeRoundedBox(0.70, 0.04, 0.11, 0.008, 1, 2.2), matSoil);
        soil.position.set(0, boxY + 0.064, boxZ);
        animGroup.add(soil);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `flower_box_bracket_${tag}`,
                [sgn * 0.28, boxY - 0.11, L.bayFrontZ - 0.01],
                [sgn * 0.28, boxY - 0.05, boxZ + 0.05],
                0.012, matIron, { parent: animGroup, embed: 0.015 }
            );
        }

        for (let i = 0; i < 5; i++) {
            const fx = -0.28 + i * 0.14;
            const shrub = makeMesh(
                `flower_box_foliage_${i + 1}`,
                makeSmoothBlob(0.088, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 41 + i * 7 }),
                matFoliage
            );
            shrub.position.set(fx, boxY + 0.115, boxZ + (i % 2 === 0 ? 0.012 : -0.010));
            animGroup.add(shrub);
        }

        const rBlossom = 0.028;
        const blossomGeo = makeSmoothBlob(rBlossom, { wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.5, seed: 99 });
        const blossomPts = [[-0.26, 0.03], [-0.13, -0.01], [0.0, 0.04], [0.14, 0.0], [0.27, 0.02], [-0.05, -0.03]];
        for (let i = 0; i < blossomPts.length; i++) {
            const fl = makeMesh(`flower_box_blossom_${i + 1}`, blossomGeo, matBlossom);
            fl.position.set(blossomPts[i][0], boxY + 0.165, boxZ + blossomPts[i][1]);
            animGroup.add(fl);
        }
        blossomGeo.dispose();
    }

    // ---- 8. Asymmetric Victorian Hero Accents: Gas Sconce Lantern (Left) + 221B Brass Plaque (Right) ----
    const sconceX = -0.84;
    const sconceY = 1.92;
    const sconceBackplate = markNamedPart(makeMesh('gas_sconce_plate', makeRoundedBox(0.085, 0.18, 0.026, 0.008, 1, 2.4), matIron));
    sconceBackplate.position.set(sconceX, sconceY, L.wallD * 0.5 + 0.010);
    animGroup.add(sconceBackplate);

    makeStrutBetween('gas_sconce_arm', [sconceX, sconceY - 0.02, L.wallD * 0.5 + 0.01], [sconceX, sconceY + 0.02, L.wallD * 0.5 + 0.13], 0.011, matIron, { parent: animGroup, embed: 0.012 });

    const lanternBody = markNamedPart(makeMesh('gas_sconce_lantern', new THREE.CylinderGeometry(0.056, 0.042, 0.15, 6), matLanternGlow, false));
    lanternBody.position.set(sconceX, sconceY + 0.09, L.wallD * 0.5 + 0.13);
    animGroup.add(lanternBody);

    const lanternCap = makeMesh('gas_sconce_cap', new THREE.ConeGeometry(0.072, 0.075, 6), matBrass);
    lanternCap.position.set(sconceX, sconceY + 0.195, L.wallD * 0.5 + 0.13);
    animGroup.add(lanternCap);

    const plaqueBase = markNamedPart(makeMesh('address_plaque_frame', makeRoundedBox(0.18, 0.115, 0.022, 0.006, 1, 2.4), matBrass));
    plaqueBase.position.set(0.84, 1.86, L.wallD * 0.5 + 0.010);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('address_plaque_face', plaqueBase, matPlaqueDecal, [0.162, 0.100], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 9. Modular Snap Sockets, Window Sill Slot & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.02, 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_wall_main', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5 + 0.02], layer: 'architecture'
    });
    addCollider({
        name: 'col_bay_projection', type: 'box', parentNode: animGroup,
        center: [0, (L.sillY + L.winTopY) * 0.5, 0.32], halfExtents: [0.68, (L.winTopY - 0.36) * 0.5, 0.18], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}