// Asset: modular_victorian_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, 3-tier Victorian brick facade, arched sash window, optional gas lantern)
// Rig: static_diorama | Sockets: snap_left, snap_right, window_sill

export const meta = {
    id: 'modular_victorian_brick_wall',
    name: 'Modular Victorian Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['victorian', 'brick', 'wall', 'modular', 'london', 'architecture', 'street'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'london_red', options: ['london_red', 'soot_clinker', 'bath_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'wrought_crest', 'stepped_parapet'] },
        hasGasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'London Red Dentil',
            values: { colorway: 'london_red', accentColor: '', wallHeight: 3.0, topTrimStyle: 'dentil_cornice', hasGasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Parapet Brick',
            values: { colorway: 'london_red', accentColor: '', wallHeight: 2.6, topTrimStyle: 'stepped_parapet', hasGasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Bath Crest',
            values: { colorway: 'bath_ochre', accentColor: '', wallHeight: 3.4, topTrimStyle: 'wrought_crest', hasGasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Gaslit Clinker Night',
            values: { colorway: 'soot_clinker', accentColor: '#FFAE42', wallHeight: 3.0, topTrimStyle: 'wrought_crest', hasGasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Soot Clinker Dentil',
            values: { colorway: 'soot_clinker', accentColor: '#FFB84D', wallHeight: 3.2, topTrimStyle: 'dentil_cornice', hasGasLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_victorian_brick_corner',
        'modular_victorian_arched_doorway',
        'modular_victorian_iron_fence',
        'victorian_cast_iron_streetlamp'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['london_red', 'soot_clinker', 'bath_ochre'], 'london_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'wrought_crest', 'stepped_parapet'], 'dentil_cornice');
    const hasGasLantern = options.hasGasLantern !== undefined ? Boolean(options.hasGasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasGasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        london_red: {
            brick: '#9B4637',
            brickDark: '#7C3428',
            stone: '#D6CBB6',
            stoneTrim: '#BFB29B',
            wood: '#4E3221',
            iron: '#2E343C',
            brass: '#D4A24C',
            glassDay: '#3B5668',
            glow: '#FFAE42',
            plaqueBg: '#232830'
        },
        soot_clinker: {
            brick: '#614641',
            brickDark: '#49332F',
            stone: '#8F959C',
            stoneTrim: '#727880',
            wood: '#3A271C',
            iron: '#252A31',
            brass: '#C49548',
            glassDay: '#344754',
            glow: '#FF9E2C',
            plaqueBg: '#1D2228'
        },
        bath_ochre: {
            brick: '#B68A57',
            brickDark: '#956D41',
            stone: '#E3D7BF',
            stoneTrim: '#CABBA0',
            wood: '#5B2E24',
            iron: '#34302B',
            brass: '#DCAC52',
            glassDay: '#466272',
            glow: '#FFC060',
            plaqueBg: '#2A2520'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.london_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const winH = clamp(wallHeight - 1.72, 1.02, 1.48, 1.24);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.56,
        corniceH: 0.22,
        bayW: 0.86,
        sillY: 0.96,
        winH,
        winTopY: 0.96 + winH,
        sidePierW: (2.0 - 0.86) * 0.5,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        rPipe: 0.032,
        rLantern: 0.095,
        rFinial: 0.014
    });

    const matBrick = makeMat('mat_vic_brick', 'stone_mineral', {
        color: pal.brick,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.65,
        aoYRange: [0, L.wallH]
    });
    const matBrickDark = makeMat('mat_vic_brick_dark', 'stone_mineral', {
        color: pal.brickDark,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.72,
        aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_vic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.82,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.45,
        aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_vic_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.80,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_vic_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_vic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_vic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vic_window_glass', 'glass_clear', {
        color: pal.glassDay,
        roughness: 0.12,
        metalness: 0.18,
        clearcoat: 0.5,
        clearcoatRoughness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.05 : 0.04,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_vic_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_vic_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F5E7C8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 92px Georgia, serif';
        ctx.fillText('221B', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('BAKER STREET', w * 0.5, h * 0.77, w - 90);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.42,
        metalness: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.london_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vic_brick) matByName.mat_vic_brick.color.set(p.brick);
        if (matByName.mat_vic_brick_dark) matByName.mat_vic_brick_dark.color.set(p.brickDark);
        if (matByName.mat_vic_stone) matByName.mat_vic_stone.color.set(p.stone);
        if (matByName.mat_vic_stone_trim) matByName.mat_vic_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_vic_wood) matByName.mat_vic_wood.color.set(p.wood);
        if (matByName.mat_vic_iron) matByName.mat_vic_iron.color.set(p.iron);
        if (matByName.mat_vic_brass) matByName.mat_vic_brass.color.set(p.brass);
        if (matByName.mat_vic_window_glass) {
            matByName.mat_vic_window_glass.color.set(p.glassDay);
            setDayEmissive(matByName.mat_vic_window_glass, g, 0.04);
            setNightEmissive(matByName.mat_vic_window_glass, g, 1.05);
        }
        if (matByName.mat_vic_lantern_glow) {
            matByName.mat_vic_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_vic_lantern_glow, g, 0.32);
            setNightEmissive(matByName.mat_vic_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. TIER 1: DRESSED STONE DADO & WATER TABLE (x in [-1.000, +1.000], flatAxes: ['x']) ----
    const dadoBaseH = L.dadoH - 0.06;
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, dadoBaseH, L.wallD + 0.044, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, dadoBaseH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        makeRoundedBox(L.wallW, 0.06, L.wallD + 0.072, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStoneTrim
    ));
    dadoLedge.position.set(0, dadoBaseH + 0.03, 0);
    animGroup.add(dadoLedge);

    // Recessed cast-iron basement air brick vent in front dado
    const ventFrame = makeMesh('dado_air_vent_frame', makeRoundedBox(0.36, 0.20, 0.026, 0.008, 1, L.smoothness), matStoneTrim);
    ventFrame.position.set(0, 0.26, (L.wallD + 0.044) * 0.5 + 0.006);
    animGroup.add(ventFrame);
    const ventBack = makeMesh('dado_air_vent_grille', makeRoundedBox(0.30, 0.14, 0.016, 0.004, 1, 2.4), matIron);
    ventBack.position.set(0, 0.26, (L.wallD + 0.044) * 0.5 + 0.016);
    animGroup.add(ventBack);
    for (let vi = -2; vi <= 2; vi++) {
        const slat = makeMesh(`dado_vent_slat_${vi + 3}`, makeRoundedBox(0.016, 0.13, 0.012, 0.003, 1, 2.2), matStoneTrim);
        slat.position.set(vi * 0.052, 0.26, (L.wallD + 0.044) * 0.5 + 0.024);
        animGroup.add(slat);
    }

    // ---- 2. TIER 2: BRICK WALL SHAFT WITH TRUE WINDOW APERTURE ----
    const shaftBotY = L.dadoH;
    const shaftTopY = L.wallH - L.corniceH;
    const shaftH = shaftTopY - shaftBotY;

    const pierGeo = makeRoundedBox(L.sidePierW, shaftH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), shaftBotY + shaftH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const spandrelH = L.sillY - shaftBotY;
    const spandrel = markNamedPart(makeMesh(
        'wall_bay_spandrel',
        makeRoundedBox(L.bayW, spandrelH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matBrick
    ));
    spandrel.position.set(0, shaftBotY + spandrelH * 0.5, 0);
    animGroup.add(spandrel);

    const headerH = shaftTopY - L.winTopY;
    const header = markNamedPart(makeMesh(
        'wall_bay_header',
        makeRoundedBox(L.bayW, headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matBrick
    ));
    header.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    // Deterministic protruding stretcher/header bricks for anti-tiling tactile relief (strictly |x| <= 0.86)
    const frontBricks = [
        [-0.78, 0.78, 0.20, 0.082],
        [0.74, 0.88, 0.18, 0.080],
        [-0.74, 1.34, 0.21, 0.082],
        [0.76, 1.52, 0.19, 0.082],
        [-0.76, 1.98, 0.18, 0.080],
        [0.72, 2.18, 0.21, 0.082],
        [-0.22, 0.74, 0.19, 0.078],
        [0.24, Math.min(L.winTopY + 0.26, shaftTopY - 0.10), 0.20, 0.078]
    ];
    for (let i = 0; i < frontBricks.length; i++) {
        const [bx, by, bw, bh] = frontBricks[i];
        if (by + bh * 0.5 > shaftTopY - 0.02) continue;
        const depthBoost = 0.012 + rand() * 0.008;
        const bMat = i % 2 === 0 ? matBrickDark : matBrick;
        const brick = makeMesh(`brick_relief_f_${i + 1}`, makeRoundedBox(bw, bh, 0.024, 0.006, 1, 2.4), bMat);
        brick.position.set(bx, by, L.wallD * 0.5 + depthBoost - 0.008);
        brick.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(brick);
    }

    const backBricks = [
        [0.74, 0.92, 0.20, 0.082],
        [0.72, 1.64, 0.19, 0.082],
        [-0.62, 1.24, 0.18, 0.080],
        [0.68, 2.20, 0.21, 0.082]
    ];
    for (let i = 0; i < backBricks.length; i++) {
        const [bx, by, bw, bh] = backBricks[i];
        if (by + bh * 0.5 > shaftTopY - 0.02) continue;
        const brick = makeMesh(`brick_relief_b_${i + 1}`, makeRoundedBox(bw, bh, 0.022, 0.006, 1, 2.4), matBrickDark);
        brick.position.set(bx, by, -L.wallD * 0.5 - 0.006);
        animGroup.add(brick);
    }

    // ---- 3. VICTORIAN SASH WINDOW BAY (FRONT & BACK DETAILED) ----
    const winCenterY = L.sillY + L.winH * 0.5;
    const sillFront = markNamedPart(makeMesh(
        'win_sill_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.18, 0.09, 0.12, 0.012, 2, L.smoothness)),
        matStone
    ));
    sillFront.position.set(0, L.sillY + 0.01, L.wallD * 0.5 + 0.045);
    animGroup.add(sillFront);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045, 0.055], [0.045, 0.055], [0.045, -0.02], [-0.01, -0.065], [-0.045, -0.065]],
        0.065, 0.008, { axis: 'x', cornerRadius: 0.008 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`win_corbel_${tag}`, corbelGeo, matStoneTrim);
        corbel.position.set(sgn * (L.bayW * 0.5 - 0.05), L.sillY - 0.075, L.wallD * 0.5 + 0.032);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Stone window jamb quoins flanking the window on front
    const casingGeo = makeRoundedBox(0.085, L.winH - 0.04, 0.042, 0.009, 1, L.smoothness);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const casing = makeMesh(`win_stone_jamb_${tag}`, casingGeo, matStone);
        casing.position.set(sgn * (L.bayW * 0.5 + 0.038), winCenterY + 0.02, L.wallD * 0.5 + 0.012);
        animGroup.add(casing);
    }
    casingGeo.dispose();

    // Segmental Victorian arch lintel + central keystone
    const lintelPts = [
        [-L.bayW * 0.5 - 0.08, -0.02],
        [-L.bayW * 0.5 - 0.05, 0.14],
        [0, 0.21],
        [L.bayW * 0.5 + 0.05, 0.14],
        [L.bayW * 0.5 + 0.08, -0.02],
        [L.bayW * 0.5 - 0.02, -0.02],
        [0, 0.05],
        [-L.bayW * 0.5 + 0.02, -0.02]
    ];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, 0.064, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const lintel = markNamedPart(makeMesh('win_arch_lintel', lintelGeo, matStone));
    lintel.position.set(0, L.winTopY - 0.01, L.wallD * 0.5 + 0.022);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.125], [0.085, 0.125], [0.058, -0.105], [-0.058, -0.105]],
        0.084, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('win_arch_keystone', keystoneGeo, matStoneTrim));
    keystone.position.set(0, L.winTopY + 0.10, L.wallD * 0.5 + 0.034);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Recessed wooden sash frame (outer box lining the window aperture, inset from wall faces)
    const frameD = L.wallD - 0.05;
    const frameThick = 0.052;
    const frameTop = makeMesh('win_frame_top', makeRoundedBox(L.bayW - 0.016, frameThick, frameD, 0.008, 1, 2.4), matWood);
    frameTop.position.set(0, L.winTopY - frameThick * 0.5, 0);
    const frameBot = makeMesh('win_frame_bot', makeRoundedBox(L.bayW - 0.016, frameThick, frameD, 0.008, 1, 2.4), matWood);
    frameBot.position.set(0, L.sillY + frameThick * 0.5, 0);
    const frameSideGeo = makeRoundedBox(frameThick, L.winH - frameThick * 2, frameD, 0.008, 1, 2.4);
    const frameL = makeMesh('win_frame_l', frameSideGeo, matWood);
    frameL.position.set(L.bayW * 0.5 - frameThick * 0.5 - 0.008, winCenterY, 0);
    const frameR = makeMesh('win_frame_r', frameSideGeo, matWood);
    frameR.position.set(-L.bayW * 0.5 + frameThick * 0.5 + 0.008, winCenterY, 0);
    animGroup.add(frameTop, frameBot, frameL, frameR);
    frameSideGeo.dispose();

    // Glossy recessed glass pane centered at z = 0
    const innerW = L.bayW - frameThick * 2 - 0.012;
    const innerH = L.winH - frameThick * 2 + 0.01;
    const glassPane = markNamedPart(makeMesh(
        'win_glass_pane',
        makeRoundedBox(innerW, innerH, 0.022, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(0, winCenterY, 0);
    animGroup.add(glassPane);

    // Sash meeting rail + vertical & horizontal muntins (cleanly stepped proud of glass on both +Z and -Z)
    const meetRail = makeMesh('win_sash_meeting_rail', makeRoundedBox(innerW + 0.01, 0.044, 0.056, 0.006, 1, 2.4), matWood);
    meetRail.position.set(0, winCenterY + 0.04, 0);
    animGroup.add(meetRail);

    const mullionV = makeMesh('win_mullion_v', makeRoundedBox(0.024, innerH, 0.042, 0.005, 1, 2.4), matWood);
    mullionV.position.set(0, winCenterY, 0);
    animGroup.add(mullionV);

    for (const [mi, my] of [[1, winCenterY + innerH * 0.28], [2, winCenterY - innerH * 0.24]]) {
        const mH = makeMesh(`win_mullion_h_${mi}`, makeRoundedBox(innerW, 0.020, 0.040, 0.004, 1, 2.4), matWood);
        mH.position.set(0, my, 0);
        animGroup.add(mH);
    }

    // Wrought-iron Juliet window guard bar on front sill
    const guardY = L.sillY + 0.20;
    const guardZ = L.wallD * 0.5 + 0.068;
    const guardRail = makeMesh('win_guard_rail', makeRoundedBox(L.bayW + 0.04, 0.020, 0.020, 0.005, 1, 2.5), matIron);
    guardRail.position.set(0, guardY, guardZ);
    animGroup.add(guardRail);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeStrutBetween(
            `win_guard_bracket_${tag}`,
            [sgn * (L.bayW * 0.5), guardY, L.wallD * 0.5],
            [sgn * (L.bayW * 0.5), guardY, guardZ],
            0.010,
            matIron,
            { embedA: 0.02, embedB: 0.008, parent: animGroup }
        );
        const leg = makeStrutBetween(
            `win_guard_leg_${tag}`,
            [sgn * (L.bayW * 0.5 - 0.06), L.sillY + 0.045, guardZ],
            [sgn * (L.bayW * 0.5 - 0.06), guardY, guardZ],
            0.009,
            matIron,
            { embedA: 0.015, embedB: 0.008, parent: animGroup }
        );
        void post;
        void leg;
    }

    // ---- 4. TIER 3: CORNICE & CONFIGURABLE TOP TRIM ----
    const corniceMain = markNamedPart(makeMesh(
        'wall_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    corniceMain.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMain);

    const friezeBand = makeMesh(
        'wall_frieze_band',
        makeRoundedBox(L.wallW - 0.006, 0.055, L.wallD + 0.048, 0.008, 1, L.smoothness),
        matStoneTrim
    );
    friezeBand.position.set(0, shaftTopY - 0.028, 0);
    animGroup.add(friezeBand);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.072, 0.042, 0.008, 1, 2.5));
        for (let di = 0; di < 9; di++) {
            const dx = -0.84 + di * 0.21;
            const dentil = makeMesh(`cornice_dentil_${di + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, shaftTopY - 0.046, L.wallD * 0.5 + 0.032);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();

        const capStrip = makeMesh(
            'cornice_crown_cap',
            makeRoundedBox(L.wallW - 0.012, 0.048, L.wallD + 0.112, 0.010, 1, L.smoothness),
            matStoneTrim
        );
        capStrip.position.set(0, L.wallH + 0.024, 0);
        animGroup.add(capStrip);
    } else if (topTrimStyle === 'wrought_crest') {
        const crestH = 0.24;
        const railBot = makeMesh('crest_rail_bot', makeRoundedBox(1.94, 0.022, 0.026, 0.005, 1, 2.5), matIron);
        railBot.position.set(0, L.wallH + 0.035, 0);
        const railTop = makeMesh('crest_rail_top', makeRoundedBox(1.94, 0.022, 0.026, 0.005, 1, 2.5), matIron);
        railTop.position.set(0, L.wallH + crestH - 0.05, 0);
        animGroup.add(railBot, railTop);

        const finialGeo = makeLatheProfile(
            [[0, 0], [L.rFinial, 0.02], [L.rFinial * 1.45, 0.05], [L.rFinial * 0.55, 0.085], [0, 0.125]],
            lodSeg(8, 6)
        );
        for (let fi = 0; fi < 7; fi++) {
            const fx = -0.84 + fi * 0.28;
            const picket = makeMesh(`crest_picket_${fi + 1}`, makeRoundedBox(0.018, crestH, 0.018, 0.004, 1, 2.4), matIron);
            picket.position.set(fx, L.wallH + crestH * 0.5 - 0.01, 0);
            const finial = makeMesh(`crest_finial_${fi + 1}`, finialGeo, fi % 2 === 0 ? matBrass : matIron);
            finial.position.set(fx, L.wallH + crestH - 0.02, 0);
            animGroup.add(picket, finial);
        }
        finialGeo.dispose();
    } else {
        // stepped_parapet
        const parapetBody = makeMesh(
            'parapet_step_body',
            makeRoundedBox(L.wallW - 0.012, 0.12, L.wallD + 0.024, 0.010, 1, L.smoothness),
            matBrickDark
        );
        parapetBody.position.set(0, L.wallH + 0.06, 0);
        const parapetCap = makeMesh(
            'parapet_coping_cap',
            makeRoundedBox(L.wallW - 0.016, 0.052, L.wallD + 0.068, 0.010, 1, L.smoothness),
            matStoneTrim
        );
        parapetCap.position.set(0, L.wallH + 0.146, 0);
        animGroup.add(parapetBody, parapetCap);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`parapet_end_plinth_${tag}`, makeRoundedBox(0.18, 0.07, L.wallD + 0.084, 0.010, 1, L.smoothness), matStone);
            plinth.position.set(sgn * 0.88, L.wallH + 0.175, 0);
            animGroup.add(plinth);
        }
    }

    // ---- 5. ASYMMETRIC VICTORIAN STREET PLAQUE (RIGHT PIER, +Z) ----
    const plaquePlate = markNamedPart(makeMesh(
        'street_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.026, 0.008, 2, L.smoothness)),
        matIron
    ));
    plaquePlate.position.set(-0.72, 1.78, L.wallD * 0.5 + 0.010);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('street_plaque_decal', plaquePlate, matPlaqueDecal, [0.285, 0.132], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // ---- 6. OPTIONAL VICTORIAN GAS LANTERN SCONCE (LEFT PIER, +Z) ----
    if (hasGasLantern) {
        const lx = 0.72;
        const ly = 1.84;
        const lzWall = L.wallD * 0.5;
        const lzHead = lzWall + 0.24;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.26, 0.028, 0.010, 2, L.smoothness)),
            matIron
        ));
        wallPlate.position.set(lx, ly, lzWall + 0.008);
        animGroup.add(wallPlate);

        const armPts = [
            [lx, ly - 0.06, lzWall + 0.01],
            [lx, ly + 0.02, lzWall + 0.12],
            [lx, ly + 0.07, lzHead]
        ];
        const armMesh = makeMesh('lantern_scroll_arm', makeTaperedTube(armPts, [0.016, 0.013, 0.012], 12, 8), matIron);
        animGroup.add(armMesh);

        makeStrutBetween(
            'lantern_brace_strut',
            [lx, ly - 0.09, lzWall + 0.015],
            [lx, ly + 0.04, lzHead - 0.04],
            0.008,
            matIron,
            { embedA: 0.012, embedB: 0.012, parent: animGroup }
        );

        const lanternBaseGeo = makeLatheProfile(
            [[0, -0.05], [0.026, -0.03], [0.072, 0.015], [L.rLantern * 0.82, 0.03], [0, 0.03]],
            6
        );
        const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lx, ly + 0.06, lzHead);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const lanternCapGeo = makeLatheProfile(
            [[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.055], [0.038, 0.11], [0.016, 0.155], [0, 0.175]],
            6
        );
        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, ly + 0.245, lzHead);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lx + Math.cos(ang) * L.rLantern * 0.78;
            const cz = lzHead + Math.sin(ang) * L.rLantern * 0.78;
            makeStrutBetween(
                `lantern_rib_${ci + 1}`,
                [cx, ly + 0.085, cz],
                [lx + Math.cos(ang) * L.rLantern * 0.95, ly + 0.25, lzHead + Math.sin(ang) * L.rLantern * 0.95],
                0.007,
                matIron,
                { embedA: 0.008, embedB: 0.008, parent: animGroup }
            );
        }

        const mantleGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const mantle = markNamedPart(makeMesh('lantern_gas_mantle', mantleGeo, matGlow, false));
        mantle.position.set(lx, ly + 0.165, lzHead);
        mantle.scale.set(0.88, 1.32, 0.88);
        animGroup.add(mantle);
        mantleGeo.dispose();
    }

    // ---- 7. BACK FACADE DETAIL (-Z): INTERIOR SILL, BASEBOARD & CAST-IRON DOWNPIPE ----
    const backSill = makeMesh('win_sill_back', makeRoundedBox(L.bayW + 0.12, 0.055, 0.068, 0.009, 1, L.smoothness), matWood);
    backSill.position.set(0, L.sillY + 0.015, -L.wallD * 0.5 - 0.022);
    animGroup.add(backSill);

    const backTrimTop = makeMesh('win_back_header_trim', makeRoundedBox(L.bayW + 0.10, 0.065, 0.036, 0.008, 1, L.smoothness), matWood);
    backTrimTop.position.set(0, L.winTopY + 0.02, -L.wallD * 0.5 - 0.010);
    animGroup.add(backTrimTop);

    const backBaseboard = makeMesh(
        'back_baseboard_trim',
        makeRoundedBox(L.wallW - 0.012, 0.12, 0.030, 0.006, 1, 2.4),
        matWood
    );
    backBaseboard.position.set(0, 0.06, -(L.wallD + 0.044) * 0.5 - 0.008);
    animGroup.add(backBaseboard);

    // Cast-iron rainwater downpipe + hopper head on rear pier (-X, -Z)
    const pipeX = -0.80;
    const pipeZ = -L.wallD * 0.5 - L.rPipe - 0.024;
    const pipeTopY = shaftTopY - 0.08;
    const downpipe = markNamedPart(makeStrutBetween(
        'back_rain_downpipe',
        [pipeX, 0.04, pipeZ],
        [pipeX, pipeTopY, pipeZ],
        L.rPipe,
        matIron,
        { embedA: 0.04, embedB: 0.02, radialSeg: lodSeg(10, 8), parent: animGroup }
    ));
    void downpipe;

    const hopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, 0.12, 0.012, 1, 2.5, 1.28));
    const hopper = makeMesh('back_downpipe_hopper', hopperGeo, matIron);
    hopper.position.set(pipeX, pipeTopY + 0.05, pipeZ + 0.01);
    animGroup.add(hopper);
    hopperGeo.dispose();

    for (const [ci, cy] of [[1, 0.85], [2, Math.min(2.05, pipeTopY - 0.28)]]) {
        const collar = makeMesh(`back_pipe_collar_${ci}`, makeRoundedBox(L.rPipe * 2.7, 0.036, 0.095, 0.006, 1, 2.4), matIron);
        collar.position.set(pipeX, cy, pipeZ + 0.028);
        animGroup.add(collar);
    }

    // ---- 8. SOCKETS & COLLIDERS ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.055, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small'] });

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