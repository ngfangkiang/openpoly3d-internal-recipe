// Asset: modular_stone_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2m x 3m stone masonry wall with hollow arched window, leaded glass, hinged timber shutters, and optional flower box / iron grille.
// Grid-locked 2.000m seamless X mating, shared world-height AO continuity, and zero-clipping dual hinge_mechanism rig.

export const meta = {
    id: 'modular_stone_wall_window',
    name: 'Modular Stone Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_light'],
    sceneTags: ['modular', 'stone', 'wall', 'window', 'shutters', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_keep', options: ['limestone_keep', 'granite_citadel', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasWindowBox: { type: 'boolean', group: 'structure', default: true },
        hasIronGrille: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Window & Planter',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.0, hasWindowBox: true, hasIronGrille: false, openAmount: 0.6, nightMode: false }
        },
        compact_min: {
            label: 'Low Closed Granite Wall',
            values: { colorway: 'granite_citadel', accentColor: '', wallHeight: 2.6, hasWindowBox: false, hasIronGrille: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortified Window',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.4, hasWindowBox: true, hasIronGrille: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Window',
            values: { colorway: 'granite_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, hasWindowBox: true, hasIronGrille: true, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cottage Grated',
            values: { colorway: 'mossy_cottage', accentColor: '#8FD3F4', wallHeight: 3.2, hasWindowBox: false, hasIronGrille: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_stone_wall_plain',
        'modular_stone_wall_arch_door',
        'modular_stone_corner_pillar',
        'modular_stone_floor_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeFaceted, makeGroundFoliageClump, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_keep', 'granite_citadel', 'mossy_cottage'], 'limestone_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
    const hasIronGrille = options.hasIronGrille !== undefined ? Boolean(options.hasIronGrille) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasWindowBox, hasIronGrille, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_keep: {
            stone: '#9C9688', trim: '#7A7468', wood: '#8B5A32', woodDark: '#5E3A1E',
            iron: '#363C45', brass: '#D4A24C', glass: '#8FD3F4', foliage: '#4B8E47',
            blossom: '#E86A7A', glow: '#FF9E2C'
        },
        granite_citadel: {
            stone: '#737B87', trim: '#505763', wood: '#6A4426', woodDark: '#472D18',
            iron: '#2F353D', brass: '#C89844', glass: '#7FC2E6', foliage: '#3B7544',
            blossom: '#F2B84B', glow: '#FF9E2C'
        },
        mossy_cottage: {
            stone: '#7C857A', trim: '#5B665A', wood: '#9C6B3F', woodDark: '#6B4624',
            iron: '#383E46', brass: '#D4A24C', glass: '#9AD8F2', foliage: '#56A846',
            blossom: '#FFF0C4', glow: '#FFB14A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const winBotY = Math.min(1.04, wallHeight * 0.35);
    const winH = Math.min(1.22, wallHeight - winBotY - 0.56);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        winW: 0.96,
        winH,
        winBotY,
        winTopY: winBotY + winH,
        sidePierW: (2.0 - 0.96) * 0.5,
        shutterThick: 0.044,
        maxOpenDeg: 150,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_win_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_win_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_win_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_win_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03
    });
    const matIron = makeMat('mat_win_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_win_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_win_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matFlame = makeMat('mat_win_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSoil = makeMat('mat_win_soil', 'stone_mineral', {
        color: '#4E3B2B', roughness: 0.92, metalness: 0.0
    });
    const matFoliage = makeMat('mat_win_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matBlossom = makeMat('mat_win_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.52, metalness: 0.02
    });

    const matCrestDecal = makeCanvasDecal('mat_win_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.22, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_win_stone) matByName.mat_win_stone.color.set(p.stone);
        if (matByName.mat_win_trim) matByName.mat_win_trim.color.set(p.trim);
        if (matByName.mat_win_wood) matByName.mat_win_wood.color.set(p.wood);
        if (matByName.mat_win_wood_dark) matByName.mat_win_wood_dark.color.set(p.woodDark);
        if (matByName.mat_win_foliage) matByName.mat_win_foliage.color.set(p.foliage);
        if (matByName.mat_win_blossom) matByName.mat_win_blossom.color.set(p.blossom);
        if (matByName.mat_win_glass) {
            matByName.mat_win_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_win_glass, g, 0.0);
            setNightEmissive(matByName.mat_win_glass, g, 0.42);
        }
        if (matByName.mat_win_flame) {
            matByName.mat_win_flame.color.set(g);
            setDayEmissive(matByName.mat_win_flame, g, 0.25);
            setNightEmissive(matByName.mat_win_flame, g, 1.65);
        }
    });

    // ---- 1. Primary Structural Masonry (2.000m Locked Flat Mating Faces) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.042, 0.012, 1, L.smooth), matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);
    }
    pierGeo.dispose();

    const spandrel = markNamedPart(makeMesh(
        'wall_spandrel',
        makeRoundedBox(L.winW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    spandrel.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(spandrel);

    const dadoMid = makeMesh('wall_dado_center', makeRoundedBox(L.winW - 0.008, L.dadoH, L.wallD + 0.042, 0.012, 1, L.smooth), matTrim);
    dadoMid.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMid);

    const headerH = L.wallH - L.corniceH - L.winTopY;
    const header = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.winW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    header.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.076, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh(
        'wall_cornice_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.056, L.wallD + 0.044, 0.010, 1, L.smooth)),
        matStone
    );
    copingCap.position.set(0, L.wallH - 0.028, 0);
    animGroup.add(copingCap);

    // ---- 2. Secondary Window Surround, Lintel, Keystone & Ashlar Relief ----
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.winH + 0.06, L.wallD + 0.048, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`window_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.winW * 0.5 + 0.055), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const sill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.28, 0.088, L.wallD + 0.14, 0.014, 2, L.smooth)),
        matTrim
    ));
    sill.position.set(0, L.winBotY - 0.036, 0.012);
    animGroup.add(sill);

    const sillApron = makeMesh(
        'window_sill_apron',
        makeRoundedBox(L.winW + 0.14, 0.055, L.wallD + 0.072, 0.010, 1, L.smooth),
        matStone
    );
    sillApron.position.set(0, L.winBotY - 0.10, 0.006);
    animGroup.add(sillApron);

    const lintelPts = [
        [-L.winW * 0.5 - 0.15, -0.06],
        [L.winW * 0.5 + 0.15, -0.06],
        [L.winW * 0.5 + 0.11, 0.12],
        [-L.winW * 0.5 - 0.11, 0.12]
    ];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.wallD + 0.064, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const lintel = markNamedPart(makeMesh('window_lintel', lintelGeo, matTrim));
    lintel.position.set(0, L.winTopY + 0.06, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const keystonePts = [[-0.105, 0.14], [0.105, 0.14], [0.072, -0.11], [-0.072, -0.11]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('window_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.winTopY + 0.095, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('window_keystone_crest', keystone, matCrestDecal, [0.13, 0.15], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ashlarSpecs = [
        [-0.78, 0.72, 0.174, 0.24, 0.13],
        [0.77, 1.38, 0.174, 0.22, 0.14],
        [-0.75, 2.02, 0.174, 0.25, 0.13],
        [0.76, 0.68, -0.174, 0.24, 0.13],
        [-0.77, 1.44, -0.174, 0.23, 0.14],
        [0.75, 2.08, -0.174, 0.25, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 < L.wallH - L.corniceH - 0.04) {
            const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.008, 1, L.smooth), matTrim);
            stone.position.set(ax, ay, az);
            stone.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(stone);
        }
    }

    // ---- 3. Inner Casement Timber Frame, Mullions, Leaded Glass & Interior Lantern ----
    const frameThick = 0.056;
    const frameDepth = 0.11;
    const frameHorizGeo = makeRoundedBox(L.winW - 0.01, frameThick, frameDepth, 0.008, 1, L.smooth);
    const frameVertGeo = makeRoundedBox(frameThick, L.winH - frameThick * 2 + 0.016, frameDepth, 0.008, 1, L.smooth);
    for (const [tag, yPos] of [['bot', L.winBotY + frameThick * 0.5], ['top', L.winTopY - frameThick * 0.5]]) {
        const rail = makeMesh(`window_frame_${tag}`, frameHorizGeo, matWoodDark);
        rail.position.set(0, yPos, 0);
        animGroup.add(rail);
    }
    for (const sgn of [-1, 1]) {
        const stile = makeMesh(`window_frame_${sgn > 0 ? 'l' : 'r'}`, frameVertGeo, matWoodDark);
        stile.position.set(sgn * (L.winW * 0.5 - frameThick * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(stile);
    }
    frameHorizGeo.dispose();
    frameVertGeo.dispose();

    const mullionV = markNamedPart(makeMesh(
        'window_mullion_center',
        makeRoundedBox(0.044, L.winH - frameThick * 1.6, 0.064, 0.006, 1, L.smooth),
        matWoodDark
    ));
    mullionV.position.set(0, L.winBotY + L.winH * 0.5, 0.004);
    animGroup.add(mullionV);

    const transomH = markNamedPart(makeMesh(
        'window_transom_bar',
        makeRoundedBox(L.winW - frameThick * 1.6, 0.042, 0.052, 0.006, 1, L.smooth),
        matWoodDark
    ));
    transomH.position.set(0, L.winBotY + L.winH * 0.58, -0.006);
    animGroup.add(transomH);

    const glassPane = markNamedPart(makeMesh(
        'window_glass_pane',
        makeRoundedBox(L.winW - frameThick * 1.7, L.winH - frameThick * 1.7, 0.014, 0.003, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(0, L.winBotY + L.winH * 0.5, -0.016);
    animGroup.add(glassPane);

    // Cozy interior brass sill lantern (details back_34 view & localized night emissive)
    const rLantern = 0.055;
    const lanternBase = makeMesh('sill_lantern_base', new THREE.CylinderGeometry(rLantern * 0.9, rLantern * 1.05, 0.032, 8), matBrass);
    lanternBase.position.set(-0.24, L.winBotY + 0.022, -0.11);
    const lanternFlame = makeMesh('sill_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false);
    lanternFlame.position.set(-0.24, L.winBotY + 0.088, -0.11);
    const lanternCap = makeMesh('sill_lantern_cap', new THREE.ConeGeometry(rLantern * 1.05, 0.052, 8), matBrass);
    lanternCap.position.set(-0.24, L.winBotY + 0.148, -0.11);
    animGroup.add(lanternBase, lanternFlame, lanternCap);

    // ---- 4. Optional Forged Iron Security Grille (Structure Knob) ----
    if (hasIronGrille) {
        const rBar = 0.011;
        const barH = L.winH - 0.02;
        const vBarGeo = new THREE.CylinderGeometry(rBar, rBar, barH, 6);
        for (const [idx, gx] of [-0.28, 0.0, 0.28].entries()) {
            const vBar = makeMesh(`grille_bar_v_${idx + 1}`, vBarGeo, matIron);
            vBar.position.set(gx, L.winBotY + L.winH * 0.5, 0.082);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();

        const hBarGeo = makeRoundedBox(L.winW - 0.02, 0.024, 0.016, 0.004, 1, 2.4);
        for (const [idx, gy] of [L.winBotY + L.winH * 0.28, L.winBotY + L.winH * 0.72].entries()) {
            const hBar = makeMesh(`grille_bar_h_${idx + 1}`, hBarGeo, matIron);
            hBar.position.set(0, gy, 0.098);
            animGroup.add(hBar);
        }
        hBarGeo.dispose();
    }

    // ---- 5. Hinged Twin Timber Shutters (hinge_mechanism: door_l_pivot / door_r_pivot) ----
    const shutterW = L.winW * 0.5 - 0.012;
    const shutterH = L.winH - 0.028;
    const openRad = (openAmount * L.maxOpenDeg * Math.PI) / 180;

    const shutterPanelGeo = makeRecessedPanel(shutterW, shutterH, L.shutterThick, 0.056, 0.014, 0.006);
    const battenGeo = makeRoundedBox(shutterW - 0.03, 0.062, L.shutterThick + 0.014, 0.006, 1, L.smooth);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.72, 0.044, L.shutterThick + 0.022, 0.005, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.072, 8);
    const rRing = 0.032;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.007, 6, 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.winW * 0.5 + 0.014);
        const hingeY = L.winBotY + 0.014;
        const hingeZ = L.wallD * 0.5 + 0.028;
        const limitsY = sgn > 0 ? [0, L.maxOpenDeg] : [-L.maxOpenDeg, 0];

        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });

        const cx = -sgn * (shutterW * 0.5);
        const panel = markNamedPart(makeMesh(`shutter_panel_${tag}`, shutterPanelGeo, matWood));
        panel.position.set(cx, shutterH * 0.5, 0);
        off.add(panel);

        for (const [bi, by] of [0.16, shutterH - 0.16].entries()) {
            const batten = makeMesh(`shutter_batten_${tag}_${bi + 1}`, battenGeo, matWoodDark);
            batten.position.set(cx, by, 0);
            off.add(batten);

            const strap = makeMesh(`shutter_strap_${tag}_${bi + 1}`, strapGeo, matIron);
            strap.position.set(-sgn * (shutterW * 0.36), by, 0);
            off.add(strap);

            const knuckle = makeMesh(`shutter_hinge_${tag}_${bi + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, by, -0.014);
            off.add(knuckle);
        }

        const ring = makeMesh(`shutter_ring_${tag}`, ringGeo, matBrass);
        ring.position.set(-sgn * (shutterW * 0.82), shutterH * 0.5, L.shutterThick * 0.5 + 0.014);
        off.add(ring);
    }
    shutterPanelGeo.dispose();
    battenGeo.dispose();
    strapGeo.dispose();
    knuckleGeo.dispose();
    ringGeo.dispose();

    // ---- 6. Optional Timber Window Flower Box (Structure Knob) ----
    if (hasWindowBox) {
        const boxW = L.winW + 0.04;
        const boxH = 0.19;
        const boxD = 0.22;
        const boxY = L.winBotY - 0.21;
        const boxZ = L.wallD * 0.5 + boxD * 0.5 + 0.012;

        const planter = markNamedPart(makeMesh('window_planter_box', makeRoundedBox(boxW, boxH, boxD, 0.012, 2, L.smooth), matWood));
        planter.position.set(0, boxY, boxZ);
        animGroup.add(planter);

        const planterTrim = makeMesh('window_planter_trim', makeRoundedBox(boxW + 0.024, 0.036, boxD + 0.024, 0.008, 1, L.smooth), matWoodDark);
        planterTrim.position.set(0, boxY + boxH * 0.5 - 0.018, boxZ);
        animGroup.add(planterTrim);

        const soilBed = makeMesh('window_planter_soil', makeRoundedBox(boxW - 0.05, 0.04, boxD - 0.05, 0.006, 1, 2.2), matSoil);
        soilBed.position.set(0, boxY + boxH * 0.5 - 0.012, boxZ);
        animGroup.add(soilBed);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (boxW * 0.36);
            makeStrutBetween(`planter_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, boxY - boxH * 0.45, boxZ + 0.03], [bx, boxY - boxH * 1.18, L.wallD * 0.5 - 0.02], 0.016, matIron, {
                embed: 0.018, radialSeg: 6, parent: animGroup
            });
        }

        const foliageXs = [-0.34, -0.16, 0.0, 0.17, 0.34];
        for (let i = 0; i < foliageXs.length; i++) {
            const fx = foliageXs[i];
            const bush = makeMesh(`planter_foliage_${i + 1}`, makeSmoothBlob(0.088 + (i % 2) * 0.016, {
                wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 40 + i
            }), matFoliage);
            bush.position.set(fx, boxY + boxH * 0.5 + 0.036, boxZ + (rand() - 0.5) * 0.04);
            animGroup.add(bush);

            if (i % 2 === 0) {
                const clump = makeGroundFoliageClump(`planter_herb_${i + 1}`, matFoliage, {
                    blades: 5, width: 0.055, height: 0.14, tiltDeg: 28
                });
                clump.position.set(fx, boxY + boxH * 0.5 - 0.01, boxZ + 0.02);
                animGroup.add(clump);
            } else {
                const bloom = makeMesh(`planter_blossom_${i + 1}`, makeSmoothBlob(0.036, {
                    wSeg: 6, hSeg: 5, amp: 0.12, seed: 80 + i
                }), matBlossom);
                bloom.position.set(fx, boxY + boxH * 0.5 + 0.105, boxZ + 0.035);
                animGroup.add(bloom);
            }
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.012, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.winTopY + 0.24, L.wallD * 0.5 + 0.035], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spandrel, { name: 'col_spandrel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([header, cornice], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });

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