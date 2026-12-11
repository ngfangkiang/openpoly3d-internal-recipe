// Asset: sewer_brick_arch_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Victorian Sewer Brick Arch Wall with Hinged Iron Culvert Grate, Overflow Drain Pipe & Caged Wall Lantern
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Align: locked

export const meta = {
    id: 'sewer_brick_arch_wall',
    name: 'Sewer Brick Arch Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['sewer', 'brick', 'arch', 'wall', 'modular', 'dungeon', 'culvert', 'grate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_redbrick', options: ['victorian_redbrick', 'damp_moss_brick', 'soot_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasDrainPipe: { type: 'boolean', group: 'structure', default: true },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Victorian Brick Culvert',
            values: { colorway: 'victorian_redbrick', accentColor: '', wallHeight: 3.0, hasDrainPipe: true, hasWallLantern: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Brick Arch',
            values: { colorway: 'victorian_redbrick', accentColor: '', wallHeight: 2.6, hasDrainPipe: false, hasWallLantern: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Soot Culvert',
            values: { colorway: 'soot_industrial', accentColor: '', wallHeight: 3.4, hasDrainPipe: true, hasWallLantern: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lantern Sewer',
            values: { colorway: 'victorian_redbrick', accentColor: '#FF9E2C', wallHeight: 3.0, hasDrainPipe: false, hasWallLantern: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Overflow Arch',
            values: { colorway: 'damp_moss_brick', accentColor: '#48C774', wallHeight: 3.2, hasDrainPipe: true, hasWallLantern: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['sewer_straight_brick_wall', 'sewer_corner_brick_wall', 'sewer_water_channel_floor', 'sewer_iron_sluice_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_redbrick', 'damp_moss_brick', 'soot_industrial'], 'victorian_redbrick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasDrainPipe = options.hasDrainPipe !== undefined ? Boolean(options.hasDrainPipe) : true;
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasDrainPipe, hasWallLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        victorian_redbrick: {
            brick: '#8A4B3E',
            brickAlt: '#6E3A30',
            stone: '#6B7078',
            tunnel: '#2A2D33',
            iron: '#343A42',
            brass: '#C99B49',
            water: '#2F6E5D',
            glow: '#FF9E2C'
        },
        damp_moss_brick: {
            brick: '#5E6857',
            brickAlt: '#465244',
            stone: '#57625D',
            tunnel: '#222A27',
            iron: '#2F363A',
            brass: '#9E8D4D',
            water: '#2B7A5B',
            glow: '#48C774'
        },
        soot_industrial: {
            brick: '#5B5350',
            brickAlt: '#443E3C',
            stone: '#4D525B',
            tunnel: '#1F2227',
            iron: '#2B3038',
            brass: '#B8893D',
            water: '#2A535C',
            glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_redbrick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.54,
        corniceH: 0.22,
        archW: 1.12,
        archRadius: 0.56,
        archSpringY: 1.38,
        archCrownY: 1.94,
        sidePierW: 0.44,
        sillH: 0.10,
        grateInset: 0.035,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matBrick = makeMat('mat_sewer_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_sewer_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTunnel = makeMat('mat_sewer_tunnel', 'stone_mineral', {
        color: pal.tunnel, roughness: 0.92, metalness: 0.01,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#D8ECF8', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 41,
        colorRamp: ['#193B34', pal.water, '#5CA98E', '#8FD9BC']
    });
    const matWater = makeMat('mat_sewer_water', 'secondary_trim', {
        color: pal.water, map: causticsTex, roughness: 0.14, metalness: 0.12,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.16
    });
    registerMaterialEffect(matWater, { scrollUV: [0.0, 0.18] });

    const matGlow = makeMat('mat_sewer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_sewer_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA4B0';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        for (const [rx, ry] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
            ctx.beginPath();
            ctx.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#E8DFCC';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#C99B49';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('CULVERT', w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 144, roughness: 0.42, metalness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_redbrick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_brick) matByName.mat_sewer_brick.color.set(p.brick);
        if (matByName.mat_sewer_brick_alt) matByName.mat_sewer_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_tunnel) matByName.mat_sewer_tunnel.color.set(p.tunnel);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, p.water, 0.06);
            setNightEmissive(matByName.mat_sewer_water, p.water, 0.16);
        }
        if (matByName.mat_sewer_glow) {
            matByName.mat_sewer_glow.color.set(g);
            setDayEmissive(matByName.mat_sewer_glow, g, 0.30);
            setNightEmissive(matByName.mat_sewer_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Piers, Dado Plinths & Jamb Pilasters
    const mainPierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, mainPierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.044, 0.014, 1, 2.5);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.archSpringY - 0.02, L.wallD + 0.048, 0.014, 1, 2.5));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, L.wallD + 0.072, 0.012, 1, 2.5));

    let pierRightMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(pierX, mainPierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierRightMesh = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matStone);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matStone);
        jamb.position.set(sgn * (L.archRadius + 0.065), (L.archSpringY - 0.02) * 0.5, 0);
        animGroup.add(jamb);

        const impost = makeMesh(`arch_impost_${tag}`, impostGeo, matStone);
        impost.position.set(sgn * (L.archRadius + 0.075), L.archSpringY + 0.02, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    impostGeo.dispose();

    // 2. Arched Spandrel Header Wall (Exact Semicircular Cutout)
    const spandrelPts = [];
    const spandrelTopY = mainPierH - L.archSpringY;
    spandrelPts.push([-L.archRadius, spandrelTopY]);
    spandrelPts.push([L.archRadius, spandrelTopY]);
    const archSteps = 16;
    for (let i = 0; i <= archSteps; i++) {
        const ang = (i / archSteps) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.archRadius, Math.sin(ang) * L.archRadius]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.006, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matBrick));
    spandrelMesh.position.set(0, L.archSpringY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // 3. Radial Brick Voussoirs & Stepped Stone Keystone
    const voussoirCount = 9;
    const rArchMid = L.archRadius + 0.072;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, 0.165, L.wallD + 0.056, 0.012, 1, 2.4));
    for (let i = 0; i < voussoirCount; i++) {
        if (i === 4) continue;
        const t = (i + 0.5) / voussoirCount;
        const ang = t * Math.PI;
        const vMat = i % 2 === 0 ? matBrickAlt : matBrick;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, vMat);
        vMesh.position.set(Math.cos(ang) * rArchMid, L.archSpringY + Math.sin(ang) * rArchMid, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[-0.125, 0.15], [0.125, 0.15], [0.088, -0.135], [-0.088, -0.135]], L.wallD + 0.084, 0.014, { axis: 'z', cornerRadius: 0.012 })
    );
    const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStone));
    keystoneMesh.position.set(0, L.archSpringY + rArchMid + 0.025, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    // 4. Upper Cornice, Molded Stringcourse & Front/Back Brick Corbel Dentils
    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matStone));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    const stringGeo = makeRoundedBox(L.wallW - 0.008, 0.068, L.wallD + 0.052, 0.010, 1, 2.5);
    const stringMesh = makeMesh('wall_stringcourse', stringGeo, matBrickAlt);
    stringMesh.position.set(0, L.wallH - L.corniceH - 0.034, 0);
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const corbelGeo = makeRoundedBox(0.11, 0.10, 0.056, 0.010, 1, 2.4);
    const corbelXs = [-0.74, -0.26, 0.26, 0.74];
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < corbelXs.length; i++) {
            const corbel = makeMesh(`wall_corbel_${zTag}_${i + 1}`, corbelGeo, matStone);
            corbel.position.set(corbelXs[i], L.wallH - L.corniceH - 0.105, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // 5. Recessed Culvert Vestibule, Inner Arch Lining & Flowing Sewer Channel
    const sillGeo = makeRoundedBox(L.archW + 0.02, L.sillH, L.wallD + 0.02, 0.010, 1, 2.5);
    const sillMesh = makeMesh('culvert_sill', sillGeo, matStone);
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const waterGeo = makeRoundedBox(L.archW - 0.16, 0.028, L.wallD + 0.032, 0.006, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.sillH + 0.004, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const tunnelBackPts = [[-L.archRadius, 0], [L.archRadius, 0]];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        tunnelBackPts.push([Math.cos(ang) * L.archRadius, L.archSpringY + Math.sin(ang) * L.archRadius]);
    }
    const tunnelBackGeo = makeBeveledExtrude(tunnelBackPts, 0.056, 0.004, { axis: 'z', bevelSegments: 1 });
    const tunnelBackMesh = markNamedPart(makeMesh('culvert_tunnel_back', tunnelBackGeo, matTunnel));
    tunnelBackMesh.position.set(0, 0, -L.wallD * 0.5 + 0.048);
    tunnelBackMesh.userData.aoOccluder = false;
    animGroup.add(tunnelBackMesh);
    tunnelBackGeo.dispose();

    const liningPts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        liningPts.push([Math.cos(ang) * (L.archRadius + 0.015), Math.sin(ang) * (L.archRadius + 0.015)]);
    }
    for (let i = 14; i >= 0; i--) {
        const ang = (i / 14) * Math.PI;
        liningPts.push([Math.cos(ang) * (L.archRadius - 0.032), Math.sin(ang) * (L.archRadius - 0.032)]);
    }
    const liningGeo = makeBeveledExtrude(liningPts, L.wallD - 0.02, 0.004, { axis: 'z', bevelSegments: 1 });
    const liningMesh = makeMesh('culvert_arch_lining', liningGeo, matBrickAlt);
    liningMesh.position.set(0, L.archSpringY, 0);
    animGroup.add(liningMesh);
    liningGeo.dispose();

    // 6. Anti-Tiling Protruding Relief Bricks (Front & Back, Strictly Inboard of |x| <= 0.90m)
    const reliefBricks = [
        [-0.79, 0.78, 1], [-0.75, 1.32, 1], [-0.80, 1.88, 1],
        [0.78, 0.92, 1], [0.75, 2.08, 1], [0.22, 2.26, 1],
        [-0.76, 1.04, -1], [0.77, 1.44, -1], [-0.28, 2.24, -1], [0.74, 2.12, -1]
    ];
    const reliefBrickGeo = makeRoundedBox(0.21, 0.088, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < reliefBricks.length; i++) {
        const [bx, by, zDir] = reliefBricks[i];
        if (by > L.wallH - L.corniceH - 0.18) continue;
        const bMesh = makeMesh(`wall_relief_brick_${i + 1}`, reliefBrickGeo, i % 2 === 0 ? matBrickAlt : matBrick);
        bMesh.position.set(bx, by, zDir * (L.wallD * 0.5 + 0.006));
        bMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(bMesh);
    }
    reliefBrickGeo.dispose();

    // 7. Municipal Sewer Sector Plaque Decal on Upper-Right Pier
    if (pierRightMesh) {
        mountSurfaceDecal('sewer_sector_plaque', pierRightMesh, matPlaque, [0.26, 0.146], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0.0, L.archCrownY + 0.18 - mainPierH * 0.5],
            conformToSurface: 'auto'
        });
    }

    // 8. Articulated Hinged Arched Iron Culvert Grate (door_l_pivot -> grate_open_offset)
    const grateHalfW = L.archRadius - L.grateInset;
    const grateW = grateHalfW * 2;
    const gratePivotX = -grateHalfW;
    const gratePivotZ = L.wallD * 0.5 - 0.048;

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [gratePivotX, 0, gratePivotZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const grateOff = makeOffsetGroup(doorPivot, 'grate_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const rFrameOut = grateHalfW;
    const rFrameIn = grateHalfW - 0.056;
    const frameOuter = [[0, L.sillH + 0.02], [grateW, L.sillH + 0.02]];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        frameOuter.push([grateHalfW + Math.cos(ang) * rFrameOut, L.archSpringY + Math.sin(ang) * rFrameOut]);
    }
    const frameHole = [[0.056, L.sillH + 0.076], [grateW - 0.056, L.sillH + 0.076]];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        frameHole.push([grateHalfW + Math.cos(ang) * rFrameIn, L.archSpringY + Math.sin(ang) * rFrameIn]);
    }
    const grateFrameGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(frameOuter, 0.052, 0.008, { axis: 'z', holes: [frameHole], bevelSegments: 1 })
    );
    const grateFrameMesh = markNamedPart(makeMesh('grate_arched_frame', grateFrameGeo, matIron));
    grateOff.add(grateFrameMesh);
    grateFrameGeo.dispose();

    const barCount = 5;
    for (let i = 0; i < barCount; i++) {
        const frac = (i + 1) / (barCount + 1);
        const bx = frac * grateW;
        const dx = bx - grateHalfW;
        const archTopY = L.archSpringY + Math.sqrt(Math.max(0.01, rFrameIn * rFrameIn - dx * dx)) + 0.02;
        const barBotY = L.sillH + 0.055;
        const barH = archTopY - barBotY;
        const barGeo = new THREE.CylinderGeometry(0.015, 0.015, barH, 8);
        const barMesh = makeMesh(`grate_vbar_${i + 1}`, barGeo, matIron);
        barMesh.position.set(bx, barBotY + barH * 0.5, 0);
        grateOff.add(barMesh);
        barGeo.dispose();
    }

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW - 0.06, 0.052, 0.026, 0.006, 1, 2.5));
    for (const [ci, cy] of [[1, 0.56], [2, 1.24]]) {
        const cBar = makeMesh(`grate_hbar_${ci}`, crossBarGeo, matIron);
        cBar.position.set(grateHalfW, cy, 0.024);
        grateOff.add(cBar);
    }
    crossBarGeo.dispose();

    const hingeGeo = makeRoundedBox(0.088, 0.088, 0.072, 0.010, 1, 2.4);
    for (const [hi, hy] of [[1, 0.44], [2, 1.28]]) {
        const hinge = makeMesh(`grate_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(0.012, hy, 0.006);
        grateOff.add(hinge);
    }
    hingeGeo.dispose();

    const lockBody = makeMesh('grate_padlock_body', makeRoundedBox(0.082, 0.096, 0.044, 0.012, 1, 2.4), matBrass);
    lockBody.position.set(grateW - 0.078, 0.92, 0.042);
    grateOff.add(lockBody);

    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const pullRing = makeMesh('grate_pull_ring', ringGeo, matBrass);
    pullRing.position.set(grateW - 0.18, 0.92, 0.046);
    grateOff.add(pullRing);
    ringGeo.dispose();

    // 9. Structure Knob 1: Cast-Iron Overflow Drain Pipe on Left Pier
    if (hasDrainPipe) {
        const pipeX = -0.78;
        const pipeTopY = Math.min(L.wallH - L.corniceH - 0.34, L.archCrownY + 0.24);
        const wallFrontZ = L.wallD * 0.5;
        const pipePath = [
            [pipeX, pipeTopY, wallFrontZ - 0.04],
            [pipeX, pipeTopY, wallFrontZ + 0.11],
            [pipeX, pipeTopY - 0.14, wallFrontZ + 0.13],
            [pipeX, 0.88, wallFrontZ + 0.13],
            [pipeX, 0.72, wallFrontZ + 0.19]
        ];
        const pipeGeo = makeTaperedTube(pipePath, [0.068, 0.062, 0.058, 0.058, 0.066], 16, 10, { capEnds: true });
        const pipeMesh = markNamedPart(makeMesh('drain_overflow_pipe', pipeGeo, matIron));
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const flangeGeo = makeLatheProfile(
            [[0.055, 0], [0.105, 0], [0.105, 0.036], [0.076, 0.048], [0.055, 0.048]],
            12
        );
        const flangeMesh = makeMesh('drain_pipe_flange', flangeGeo, matIron);
        flangeMesh.rotation.x = Math.PI * 0.5;
        flangeMesh.position.set(pipeX, pipeTopY, wallFrontZ - 0.008);
        animGroup.add(flangeMesh);
        flangeGeo.dispose();

        const clampMesh = makeMesh('drain_pipe_clamp', makeRoundedBox(0.16, 0.046, 0.15, 0.008, 1, 2.4), matBrass);
        clampMesh.position.set(pipeX, 1.34, wallFrontZ + 0.072);
        animGroup.add(clampMesh);
    }

    // 10. Structure Knob 2: Caged Wrought-Iron Sewer Wall Lantern on Right Pier
    if (hasWallLantern) {
        const lx = 0.78;
        const ly = 1.62;
        const wallFrontZ = L.wallD * 0.5;
        const lanternZ = wallFrontZ + 0.18;

        const backPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.10, 0.24, 0.036, 0.008, 1, 2.4), matIron);
        backPlate.position.set(lx, ly + 0.06, wallFrontZ + 0.012);
        animGroup.add(backPlate);

        const armPath = [
            [lx, ly + 0.14, wallFrontZ + 0.01],
            [lx, ly + 0.18, wallFrontZ + 0.11],
            [lx, ly + 0.15, lanternZ]
        ];
        const armGeo = makeTaperedTube(armPath, [0.018, 0.015, 0.014], 10, 8, { capEnds: true });
        const armMesh = makeMesh('lantern_scroll_arm', armGeo, matIron);
        animGroup.add(armMesh);
        armGeo.dispose();

        const capGeo = makeLatheProfile(
            [[0, 0.08], [0.025, 0.072], [0.095, 0.022], [0.105, 0], [0, 0]],
            8
        );
        const capMesh = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matBrass));
        capMesh.position.set(lx, ly + 0.068, lanternZ);
        animGroup.add(capMesh);
        capGeo.dispose();

        const baseCap = makeMesh('lantern_base_cap', makeRoundedBox(0.13, 0.034, 0.13, 0.008, 1, 2.4), matIron);
        baseCap.position.set(lx, ly - 0.115, lanternZ);
        animGroup.add(baseCap);

        const glassGeo = new THREE.CylinderGeometry(0.062, 0.054, 0.16, 8);
        const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
        glassMesh.position.set(lx, ly - 0.02, lanternZ);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const bulbMesh = markNamedPart(makeMesh('lantern_flame_core', bulbGeo, matGlow, false));
        bulbMesh.position.set(lx, ly - 0.015, lanternZ);
        animGroup.add(bulbMesh);
        bulbGeo.dispose();

        const ribGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.175, 6);
        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rib = makeMesh(`lantern_cage_rib_${r + 1}`, ribGeo, matIron);
            rib.position.set(lx + Math.cos(ang) * 0.068, ly - 0.02, lanternZ + Math.sin(ang) * 0.068);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 11. Modular Snap Sockets & Architectural Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.archCrownY + 0.26, L.wallD * 0.5 + 0.01], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_sewer_arch_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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