// Asset: art_nouveau_corner_bay_facade | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'art_nouveau_corner_bay_facade',
    name: 'Art-Nouveau Corner Bay-Window Facade',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'openable_casement', 'tiling_wall', 'night_windows'],
    sceneTags: ['art_nouveau', 'facade', 'bay_window', 'corner', 'modular', 'paris', 'architecture', 'belle_epoque'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_limestone', options: ['parisian_limestone', 'brussels_ochre', 'vienna_secession'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.4, min: 3.0, max: 3.8, step: 0.2 },
        bayProjection: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.68, step: 0.08 },
        hasIronBalconyAndSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Parisian Belle Epoque',
            values: { colorway: 'parisian_limestone', accentColor: '', wallHeight: 3.4, bayProjection: 0.52, hasIronBalconyAndSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Stone Oriel',
            values: { colorway: 'parisian_limestone', accentColor: '', wallHeight: 3.0, bayProjection: 0.36, hasIronBalconyAndSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Brussels Facade',
            values: { colorway: 'brussels_ochre', accentColor: '', wallHeight: 3.8, bayProjection: 0.68, hasIronBalconyAndSconces: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Gaslamp Evening Glow',
            values: { colorway: 'parisian_limestone', accentColor: '#FFAA3B', wallHeight: 3.4, bayProjection: 0.60, hasIronBalconyAndSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Vienna Secession Clean',
            values: { colorway: 'vienna_secession', accentColor: '#56D6B8', wallHeight: 3.6, bayProjection: 0.44, hasIronBalconyAndSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'art_nouveau_metro_arch_entry',
        'belle_epoque_wrought_iron_balcony',
        'art_nouveau_gas_streetlamp',
        'parisian_cafe_bistro_table'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_limestone', 'brussels_ochre', 'vienna_secession'], 'parisian_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 3.0, 3.8, 3.4);
    const bayProjection = clamp(options.bayProjection, 0.36, 0.68, 0.52);
    const hasIronBalconyAndSconces = options.hasIronBalconyAndSconces !== undefined ? Boolean(options.hasIronBalconyAndSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, wallHeight, bayProjection,
        hasIronBalconyAndSconces, openAmount, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_limestone: {
            stone: '#EAE0CF', trim: '#D1C1A7', copper: '#4E8A78',
            iron: '#2C3338', wood: '#6A4428', brass: '#D4A24C', glow: '#FFAA3B'
        },
        brussels_ochre: {
            stone: '#DFC89E', trim: '#B88B58', copper: '#4C6D63',
            iron: '#282D32', wood: '#5A2E1E', brass: '#DFB054', glow: '#FF9E2C'
        },
        vienna_secession: {
            stone: '#EFECE6', trim: '#C6CFC5', copper: '#3A7368',
            iron: '#2B3036', wood: '#43352C', brass: '#E2B94B', glow: '#56D6B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorHVal = clamp(wallHeight * 0.44, 1.32, 1.64, 1.50);
    const corniceHVal = 0.22;
    const bayBaseYVal = doorHVal + 0.22;
    const domeHVal = clamp(wallHeight * 0.115, 0.34, 0.44, 0.39);
    const bayTopYVal = wallHeight - corniceHVal - domeHVal + 0.02;
    const bayHVal = bayTopYVal - bayBaseYVal;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        zFront: 0.18,
        zBack: -0.18,
        dadoH: 0.44,
        corniceH: corniceHVal,
        doorW: 0.94,
        doorH: doorHVal,
        bayProj: bayProjection,
        bayHalfBackW: 0.68,
        bayHalfFrontW: 0.36,
        bayBaseY: bayBaseYVal,
        bayTopY: bayTopYVal,
        bayH: bayHVal,
        domeH: domeHVal,
        bayApronH: 0.24,
        rColumn: 0.036,
        rGlobe: 0.062,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_an_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_an_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matCopper = makeMat('mat_an_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_an_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_an_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_an_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matGlass = makeMat('mat_an_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLantern = makeMat('mat_an_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_an_stone) matByName.mat_an_stone.color.set(p.stone);
        if (matByName.mat_an_trim) matByName.mat_an_trim.color.set(p.trim);
        if (matByName.mat_an_copper) matByName.mat_an_copper.color.set(p.copper);
        if (matByName.mat_an_iron) matByName.mat_an_iron.color.set(p.iron);
        if (matByName.mat_an_brass) matByName.mat_an_brass.color.set(p.brass);
        if (matByName.mat_an_wood) matByName.mat_an_wood.color.set(p.wood);
        if (matByName.mat_an_window_glow) {
            matByName.mat_an_window_glow.color.set(g);
            setDayEmissive(matByName.mat_an_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_an_window_glow, g, 1.45);
        }
        if (matByName.mat_an_lantern_glow) {
            matByName.mat_an_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_an_lantern_glow, g, 0.32);
            setNightEmissive(matByName.mat_an_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Wall Piers, Header & Cornice ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const mainWallH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, mainWallH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.014, L.dadoH, L.wallD + 0.044, 0.014, 2, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, mainWallH - L.dadoH - 0.04, 0.056, 0.014, 2, L.smooth));
    const backPilasterGeo = makeRoundedBox(0.13, mainWallH - 0.16, 0.042, 0.012, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, mainWallH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.007, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`facade_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * 0.86, L.dadoH + (mainWallH - L.dadoH - 0.04) * 0.5, L.zFront + 0.018);
        animGroup.add(pilaster);

        const backPilaster = makeMesh(`back_pilaster_${tag}`, backPilasterGeo, matTrim);
        backPilaster.position.set(sgn * 0.84, mainWallH * 0.5, L.zBack - 0.014);
        animGroup.add(backPilaster);

        const capital = makeMesh(`pilaster_capital_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.11, 0.082, 0.016, 2, 2.4)), matTrim);
        capital.position.set(sgn * 0.86, mainWallH - 0.06, L.zFront + 0.026);
        animGroup.add(capital);
    }
    pierGeo.dispose(); dadoGeo.dispose(); pilasterGeo.dispose(); backPilasterGeo.dispose();

    const headerH = mainWallH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_upper_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0.015);
    animGroup.add(cornice);

    const copingCap = makeMesh('wall_coping_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.048, L.wallD + 0.13, 0.014, 2, 2.4)), matCopper);
    copingCap.position.set(0, L.wallH - 0.012, 0.022);
    animGroup.add(copingCap);

    // Modillion brackets under front cornice (strictly inboard of |x| <= 0.90)
    const modGeo = makeRoundedBox(0.065, 0.085, 0.095, 0.012, 1, 2.5);
    for (let mi = -4; mi <= 4; mi++) {
        const mx = mi * 0.21;
        const mod = makeMesh(`cornice_modillion_${mi + 5}`, modGeo, matTrim);
        mod.position.set(mx, mainWallH - 0.036, L.zFront + 0.042);
        animGroup.add(mod);
    }
    modGeo.dispose();

    // ---- 2. Ground-Floor Recessed Vestibule & Articulated Art-Nouveau Entrance Door ----
    const vestibule = markNamedPart(makeMesh('portal_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.055, 0.19, 0.012), matTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.12], [0.13, 0.12], [0.09, -0.11], [0, -0.15], [-0.09, -0.11]],
        0.09, 0.014, { axis: 'z', cornerRadius: 0.016 }
    ));
    const keystone = markNamedPart(makeMesh('portal_floral_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.05, L.zFront + 0.032);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Art-Nouveau Ceramic Mosaic Plaque above portal
    const plaqueMat = makeCanvasDecal('mat_an_plaque', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.copper;
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 42);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(48, h * 0.5);
        ctx2d.bezierCurveTo(96, 36, w - 96, 36, w - 48, h * 0.5);
        ctx2d.bezierCurveTo(w - 96, h - 36, 96, h - 36, 48, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 88px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('N° 19', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.14 });
    const plaqueHost = makeMesh('portal_plaque_plate', makeRoundedBox(0.36, 0.16, 0.034, 0.012, 1, 2.4), matBrass);
    plaqueHost.position.set(-0.68, L.doorH - 0.16, L.zFront + 0.014);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('portal_house_plaque', plaqueHost, plaqueMat, [0.32, 0.13], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.zFront - 0.03], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.38, 0] });
    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - 0.04;
    const doorLeaf = markNamedPart(makeMesh('portal_door_leaf', makeRoundedBox(leafW, leafH, 0.064, 0.014, 2, 2.5), matWood));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5, 0);
    doorOff.add(doorLeaf);

    const doorGlass = makeMesh('portal_door_glass', makeRoundedBox(leafW * 0.62, leafH * 0.44, 0.074, 0.012, 2, 2.4), matGlass, false);
    doorGlass.position.set(leafW * 0.5, leafH * 0.65, 0);
    doorOff.add(doorGlass);

    // Whiplash wrought-iron S-scroll grille on door glass
    const doorScrollPts = [
        [leafW * 0.24, leafH * 0.46, 0.042],
        [leafW * 0.36, leafH * 0.58, 0.046],
        [leafW * 0.50, leafH * 0.65, 0.046],
        [leafW * 0.64, leafH * 0.72, 0.046],
        [leafW * 0.76, leafH * 0.84, 0.042]
    ];
    const doorScrollA = makeMesh('door_whiplash_grille_a', makeTaperedTube(doorScrollPts, 0.012, 14, 6), matIron);
    const doorScrollPtsB = doorScrollPts.map(([x, y, z]) => [leafW - x, y, z]);
    const doorScrollB = makeMesh('door_whiplash_grille_b', makeTaperedTube(doorScrollPtsB, 0.012, 14, 6), matIron);
    doorOff.add(doorScrollA, doorScrollB);

    const doorHandle = makeMesh('portal_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.18, 0.056, 0.012, 2, 2.4)), matBrass);
    doorHandle.position.set(leafW * 0.84, leafH * 0.46, 0.044);
    doorOff.add(doorHandle);

    // ---- 3. Cantilevered 3-Sided Art-Nouveau Corner Bay Window (Oriel) ----
    const zBayFront = L.zFront + L.bayProj;
    const zBayBack = L.zFront - 0.02;
    const cheekDx = L.bayHalfBackW - L.bayHalfFrontW;
    const cheekDz = zBayFront - zBayBack;
    const cheekLen = Math.hypot(cheekDx, cheekDz);
    const cheekYaw = Math.atan2(cheekDz, cheekDx);

    // Sculpted Limestone Corbel Console Brackets underneath bay
    const corbelPts = [
        [0, 0], [L.bayProj * 0.86, 0], [L.bayProj * 0.82, -0.07],
        [L.bayProj * 0.52, -0.14], [L.bayProj * 0.24, -0.26], [0, -0.32]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14, 0.016, { axis: 'x', cornerRadius: 0.018 }));
    for (const [ci, cx] of [[1, -0.34], [2, 0.0], [3, 0.34]]) {
        const corbel = markNamedPart(makeMesh(`bay_corbel_${ci}`, corbelGeo, matTrim));
        corbel.position.set(cx, L.bayBaseY - 0.01, L.zFront - 0.02);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Cantilevered Bay Floor Slab & Moulded Apron (Center + 2 Canted Cheek Wings)
    const baySlabCenter = markNamedPart(makeMesh('bay_floor_center', bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfFrontW * 2 + 0.08, 0.12, L.bayProj + 0.08, 0.018, 2, 2.4)), matTrim));
    baySlabCenter.position.set(0, L.bayBaseY, L.zFront + L.bayProj * 0.5 - 0.02);
    animGroup.add(baySlabCenter);

    const bayApronFront = makeMesh('bay_apron_front', makeRoundedBox(L.bayHalfFrontW * 2 + 0.02, L.bayApronH, 0.10, 0.016, 2, 2.5), matStone);
    bayApronFront.position.set(0, L.bayBaseY + 0.05 + L.bayApronH * 0.5, zBayFront - 0.03);
    animGroup.add(bayApronFront);

    const baySillFront = makeMesh('bay_sill_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfFrontW * 2 + 0.06, 0.062, 0.13, 0.014, 2, 2.4)), matTrim);
    baySillFront.position.set(0, L.bayBaseY + 0.05 + L.bayApronH + 0.025, zBayFront - 0.01);
    animGroup.add(baySillFront);

    const bayWinBotY = L.bayBaseY + 0.05 + L.bayApronH + 0.05;
    const bayWinTopY = L.bayTopY - 0.10;
    const bayWinH = bayWinTopY - bayWinBotY;

    // 4 Corner Colonnettes (Watertight Lathe Profiles)
    const colProfile = [
        [0, 0], [L.rColumn * 1.45, 0], [L.rColumn * 1.45, 0.04],
        [L.rColumn * 1.15, 0.07], [L.rColumn, 0.12],
        [L.rColumn * 0.92, bayWinH * 0.55], [L.rColumn * 1.02, bayWinH - 0.10],
        [L.rColumn * 1.48, bayWinH - 0.04], [L.rColumn * 1.48, bayWinH], [0, bayWinH]
    ];
    const colGeo = makeLatheProfile(colProfile, 12);
    const colCoords = [
        ['fl', L.bayHalfFrontW, zBayFront],
        ['fr', -L.bayHalfFrontW, zBayFront],
        ['bl', L.bayHalfBackW, zBayBack + 0.03],
        ['br', -L.bayHalfBackW, zBayBack + 0.03]
    ];
    for (const [ctag, cx, cz] of colCoords) {
        const col = makeMesh(`bay_colonnette_${ctag}`, colGeo, matTrim);
        col.position.set(cx, bayWinBotY, cz);
        animGroup.add(col);
    }
    colGeo.dispose();

    // Canted Left & Right Bay Cheeks (Floor Wing, Apron, Sill, Glass, Arch Transom, Cornice Wing)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const midX = sgn * (L.bayHalfFrontW + L.bayHalfBackW) * 0.5;
        const midZ = (zBayFront + zBayBack) * 0.5;
        const ry = sgn * cheekYaw;

        const floorWing = makeMesh(`bay_floor_wing_${tag}`, makeRoundedBox(cheekLen + 0.04, 0.104, 0.14, 0.016, 2, 2.4), matTrim);
        floorWing.position.set(midX, L.bayBaseY - 0.004, midZ);
        floorWing.rotation.y = ry;
        animGroup.add(floorWing);

        const apronWing = makeMesh(`bay_apron_wing_${tag}`, makeRoundedBox(cheekLen - 0.02, L.bayApronH - 0.01, 0.09, 0.014, 2, 2.5), matStone);
        apronWing.position.set(midX, L.bayBaseY + 0.05 + L.bayApronH * 0.5, midZ);
        apronWing.rotation.y = ry;
        animGroup.add(apronWing);

        const sillWing = makeMesh(`bay_sill_wing_${tag}`, makeRoundedBox(cheekLen + 0.02, 0.054, 0.12, 0.012, 2, 2.4), matTrim);
        sillWing.position.set(midX, L.bayBaseY + 0.05 + L.bayApronH + 0.022, midZ);
        sillWing.rotation.y = ry;
        animGroup.add(sillWing);

        const cheekFrame = markNamedPart(makeMesh(`bay_cheek_frame_${tag}`, makeRecessedPanel(cheekLen - 0.03, bayWinH, 0.10, 0.042, 0.055, 0.010), matWood));
        cheekFrame.position.set(midX, bayWinBotY + bayWinH * 0.5, midZ);
        cheekFrame.rotation.y = ry;
        animGroup.add(cheekFrame);

        const cheekGlass = makeMesh(`bay_cheek_glass_${tag}`, makeRoundedBox(cheekLen - 0.10, bayWinH - 0.08, 0.032, 0.008, 1, 2.5), matGlass, false);
        cheekGlass.position.set(midX, bayWinBotY + bayWinH * 0.5, midZ);
        cheekGlass.rotation.y = ry;
        animGroup.add(cheekGlass);

        const cheekTransom = makeMesh(`bay_cheek_transom_${tag}`, makeRoundedBox(cheekLen - 0.06, 0.028, 0.052, 0.006, 1, 2.6), matBrass);
        cheekTransom.position.set(midX, bayWinBotY + bayWinH * 0.72, midZ);
        cheekTransom.rotation.y = ry;
        animGroup.add(cheekTransom);

        const topWing = makeMesh(`bay_entablature_wing_${tag}`, makeRoundedBox(cheekLen + 0.06, 0.11, 0.15, 0.014, 2, 2.4), matTrim);
        topWing.position.set(midX, L.bayTopY - 0.05, midZ);
        topWing.rotation.y = ry;
        animGroup.add(topWing);
    }

    // Center Bay Window Recessed Frame, Glowing Stained-Glass Backing & Articulated Casement Sashes
    const centerFrame = markNamedPart(makeMesh('bay_center_frame', makeRecessedPanel(L.bayHalfFrontW * 2 - 0.02, bayWinH, 0.12, 0.045, 0.075, 0.010), matWood));
    centerFrame.position.set(0, bayWinBotY + bayWinH * 0.5, zBayFront - 0.02);
    centerFrame.userData.aoOccluder = false;
    animGroup.add(centerFrame);

    const centerBacking = makeMesh('bay_center_glow_pane', makeRoundedBox(L.bayHalfFrontW * 2 - 0.11, bayWinH - 0.09, 0.034, 0.008, 1, 2.5), matGlass, false);
    centerBacking.position.set(0, bayWinBotY + bayWinH * 0.5, zBayFront - 0.045);
    animGroup.add(centerBacking);

    // Stained-Glass Art-Nouveau Transom Decal on Center Bay Upper Light
    const stainedMat = makeCanvasDecal('mat_an_stained_glass', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#4E8A78');
        grad.addColorStop(0.55, '#F4C462');
        grad.addColorStop(1, '#E68A38');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B2F34';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        // Horseshoe Art-Nouveau arch leadwork + sunburst rays
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.72, w * 0.34, Math.PI, 0, false);
        ctx2d.stroke();
        for (let r = 0; r <= 6; r++) {
            const ang = Math.PI + (r / 6) * Math.PI;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.72);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.44, h * 0.72 + Math.sin(ang) * h * 0.62);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF3C4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.72, 34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.stroke();
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('bay_stained_transom', centerBacking, stainedMat, [L.bayHalfFrontW * 1.66, bayWinH * 0.28], {
        face: '+z', offsetUV: [0, bayWinH * 0.31], surfaceOffset: 0.006, parent: animGroup
    });

    // Articulated Left & Right Front Casement Sashes (swing outward above low apron guard)
    const sashH = bayWinH * 0.68;
    const sashW = L.bayHalfFrontW - 0.055;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cPivot = markNamedPart(mountPivotAtLocal(`casement_${tag}_pivot`, animGroup, [sgn * (L.bayHalfFrontW - 0.045), bayWinBotY + 0.02, zBayFront + 0.015], {
            role: 'window_casement', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 75] } : { y: [-75, 0] }, defaultOpenRatio: openAmount
        }));
        const cOff = makeOffsetGroup(cPivot, `casement_${tag}_offset`, { rot: [0, sgn * openAmount * 0.95, 0] });
        const sashFrame = makeMesh(`bay_casement_sash_${tag}`, makeRecessedPanel(sashW, sashH, 0.036, 0.028, 0.018, 0.006), matWood);
        sashFrame.position.set(-sgn * (sashW * 0.5), sashH * 0.5, 0);
        cOff.add(sashFrame);

        const muntinH = makeMesh(`bay_casement_muntin_${tag}`, makeRoundedBox(sashW - 0.04, 0.018, 0.042, 0.004, 1, 2.6), matBrass);
        muntinH.position.set(-sgn * (sashW * 0.5), sashH * 0.55, 0.004);
        cOff.add(muntinH);
    }

    // Center Bay Entablature & Art-Nouveau Curved Arch Brow
    const bayTopCenter = makeMesh('bay_entablature_center', bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfFrontW * 2 + 0.12, 0.12, L.bayProj + 0.10, 0.018, 2, 2.4)), matTrim);
    bayTopCenter.position.set(0, L.bayTopY - 0.05, L.zFront + L.bayProj * 0.5 - 0.02);
    animGroup.add(bayTopCenter);

    // ---- 4. Sweeping Verdigris Copper Bell/Oriel Canopy Dome ----
    const domeCenterZ = L.zFront + L.bayProj * 0.44;
    const rDomeX = L.bayHalfBackW * 0.94;
    const rDomeZ = L.bayProj * 0.64;
    const domePts = [
        [0, 0], [1.0, 0], [0.98, 0.06], [0.88, 0.18], [0.72, 0.36],
        [0.54, 0.58], [0.34, 0.78], [0.16, 0.93], [0.06, 1.0], [0, 1.0]
    ];
    const domeGeo = makeLatheProfile(domePts, 16, [rDomeX, L.domeH, rDomeZ]);
    const bayDome = markNamedPart(makeMesh('bay_copper_dome', domeGeo, matCopper));
    bayDome.position.set(0, L.bayTopY - 0.01, domeCenterZ);
    animGroup.add(bayDome);
    domeGeo.dispose();

    // Standing-seam copper ribs curving up the bell dome for top-down & 3/4 silhouette
    for (let ri = 0; ri < 5; ri++) {
        const ang = -Math.PI * 0.42 + (ri / 4) * Math.PI * 0.84;
        const ribPts = [
            [Math.sin(ang) * rDomeX * 0.98, L.bayTopY + 0.01, domeCenterZ + Math.cos(ang) * rDomeZ * 0.98],
            [Math.sin(ang) * rDomeX * 0.74, L.bayTopY + L.domeH * 0.38, domeCenterZ + Math.cos(ang) * rDomeZ * 0.74],
            [Math.sin(ang) * rDomeX * 0.38, L.bayTopY + L.domeH * 0.76, domeCenterZ + Math.cos(ang) * rDomeZ * 0.38],
            [0, L.bayTopY + L.domeH, domeCenterZ]
        ];
        const rib = makeMesh(`bay_dome_rib_${ri + 1}`, makeTaperedTube(ribPts, [0.016, 0.014, 0.012, 0.010], 10, 6), matBrass);
        animGroup.add(rib);
    }

    // ---- 5. Structure Knob: Ornate Art-Nouveau Whiplash Balcony, Finial Spire & Tulip Sconces ----
    if (hasIronBalconyAndSconces) {
        const guardBotY = L.bayBaseY + 0.06;
        const guardTopY = L.bayBaseY + 0.05 + L.bayApronH + 0.01;
        const guardMidY = (guardBotY + guardTopY) * 0.5;
        const zGuardFront = zBayFront + 0.055;

        // Front top & bottom wrought-iron balcony rails
        const frontRailTop = markNamedPart(makeMesh('balcony_rail_front_top', makeRoundedBox(L.bayHalfFrontW * 2 + 0.08, 0.024, 0.028, 0.008, 1, 2.5), matIron));
        frontRailTop.position.set(0, guardTopY, zGuardFront);
        const frontRailBot = makeMesh('balcony_rail_front_bot', makeRoundedBox(L.bayHalfFrontW * 2 + 0.08, 0.022, 0.026, 0.006, 1, 2.5), matIron);
        frontRailBot.position.set(0, guardBotY, zGuardFront);
        animGroup.add(frontRailTop, frontRailBot);

        // Whiplash organic S-curves across front balcony guard
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scrollPts = [
                [0, guardBotY + 0.02, zGuardFront],
                [sgn * 0.10, guardTopY - 0.02, zGuardFront + 0.012],
                [sgn * 0.22, guardBotY + 0.03, zGuardFront + 0.010],
                [sgn * (L.bayHalfFrontW + 0.02), guardTopY - 0.02, zGuardFront]
            ];
            const scroll = makeMesh(`balcony_whiplash_front_${tag}`, makeTaperedTube(scrollPts, 0.013, 12, 6), matIron);
            animGroup.add(scroll);

            // Side cheek balcony rails & brackets anchored into main wall
            const pA = [sgn * (L.bayHalfFrontW + 0.03), guardTopY, zGuardFront];
            const pB = [sgn * (L.bayHalfBackW + 0.04), guardTopY, L.zFront];
            makeStrutBetween(`balcony_side_top_${tag}`, pA, pB, 0.014, matIron, { parent: animGroup, embed: 0.02 });
            makeStrutBetween(`balcony_side_bot_${tag}`, [pA[0], guardBotY, pA[2]], [pB[0], guardBotY, pB[2]], 0.013, matIron, { parent: animGroup, embed: 0.02 });
            makeStrutBetween(`balcony_corner_post_${tag}`, [pA[0], guardBotY - 0.04, pA[2]], [pA[0], guardTopY + 0.02, pA[2]], 0.015, matIron, { parent: animGroup, embed: 0.02 });
        }

        const rosette = makeMesh('balcony_brass_rosette', makeLatheProfile([[0, -0.016], [0.055, -0.012], [0.062, 0], [0.042, 0.016], [0, 0.020]], 12), matBrass);
        rosette.position.set(0, guardMidY, zGuardFront + 0.012);
        rosette.rotation.x = Math.PI * 0.5;
        animGroup.add(rosette);

        // Floral Copper & Brass Dome Finial Spire
        const finialGeo = makeLatheProfile([
            [0, 0], [0.075, 0], [0.062, 0.04], [0.032, 0.09],
            [0.048, 0.14], [0.020, 0.21], [0.008, 0.29], [0, 0.32]
        ], 12);
        const finial = markNamedPart(makeMesh('bay_dome_finial', finialGeo, matBrass));
        finial.position.set(0, L.bayTopY + L.domeH - 0.02, domeCenterZ);
        animGroup.add(finial);
        finialGeo.dispose();

        // Twin Art-Nouveau Tulip Globe Wall Sconces flanking the portal
        const globeGeo = new THREE.SphereGeometry(L.rGlobe, 12, 10);
        const capGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.056, 0.022], [0.024, 0.052], [0, 0.058]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.66;
            const sy = L.doorH * 0.78;
            const backplate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.08, 0.18, 0.032, 0.012, 1, 2.5), matIron);
            backplate.position.set(sx, sy, L.zFront + 0.012);
            animGroup.add(backplate);

            const armPts = [
                [sx, sy - 0.02, L.zFront + 0.01],
                [sx, sy + 0.05, L.zFront + 0.09],
                [sx, sy + 0.12, L.zFront + 0.15],
                [sx, sy + 0.06, L.zFront + 0.18]
            ];
            const arm = makeMesh(`sconce_arm_${tag}`, makeTaperedTube(armPts, 0.012, 10, 6), matIron);
            const cap = makeMesh(`sconce_tulip_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sx, sy + 0.045, L.zFront + 0.18);
            const globe = markNamedPart(makeMesh(`sconce_globe_${tag}`, globeGeo, matLantern, false));
            globe.position.set(sx, sy - 0.008, L.zFront + 0.18);
            animGroup.add(arm, cap, globe);
        }
        globeGeo.dispose(); capGeo.dispose();
    }

    // ---- 6. Back-Face Interior Architectural Detail (4-View Polish) ----
    const backBayFrame = makeMesh('back_bay_architrave', makeRecessedPanel(1.12, L.bayH - 0.06, 0.08, 0.08, 0.05, 0.012), matTrim);
    backBayFrame.position.set(0, L.bayBaseY + L.bayH * 0.5, L.zBack - 0.02);
    animGroup.add(backBayFrame);

    const backBaySill = makeMesh('back_bay_sill', makeRoundedBox(1.22, 0.072, 0.11, 0.014, 1, 2.5), matWood);
    backBaySill.position.set(0, L.bayBaseY + 0.03, L.zBack - 0.035);
    animGroup.add(backBaySill);

    const backBelt = makeMesh('back_dado_rail', makeRoundedBox(1.94, 0.068, 0.048, 0.010, 1, 2.5), matTrim);
    backBelt.position.set(0, L.doorH + 0.06, L.zBack - 0.016);
    animGroup.add(backBelt);

    // ---- 7. Standard Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.bayBaseY + L.bayApronH + 0.10, zBayFront + 0.03], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.05, L.zFront + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_facade_wall', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bay_oriel', type: 'box', parentNode: animGroup,
        center: [0, L.bayBaseY + (L.bayH + L.domeH) * 0.5, L.zFront + L.bayProj * 0.5],
        halfExtents: [L.bayHalfBackW, (L.bayH + L.domeH) * 0.5, L.bayProj * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}