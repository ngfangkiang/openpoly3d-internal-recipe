// Asset: modular_brick_wall_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | 2.000m grid-locked seamless brick wall with hollow doorway & articulated door

export const meta = {
    id: 'modular_brick_wall_door',
    name: 'Modular Brick Wall Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall'],
    sceneTags: ['brick', 'wall', 'door', 'modular', 'building', 'urban', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'weathered_ochre', 'slate_loft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stone_cornice', options: ['stone_cornice', 'brick_parapet', 'iron_awning'] },
        hasPorchLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Brick Entry',
            values: { colorway: 'red_brick', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stone_cornice', hasPorchLamp: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Brick Parapet Door',
            values: { colorway: 'red_brick', accentColor: '', wallHeight: 2.6, topTrimStyle: 'brick_parapet', hasPorchLamp: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ochre Awning Entry',
            values: { colorway: 'weathered_ochre', accentColor: '', wallHeight: 3.4, topTrimStyle: 'iron_awning', hasPorchLamp: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Porch Night',
            values: { colorway: 'red_brick', accentColor: '#FFB347', wallHeight: 3.0, topTrimStyle: 'iron_awning', hasPorchLamp: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Loft Parapet',
            values: { colorway: 'slate_loft', accentColor: '#4FD1C5', wallHeight: 3.2, topTrimStyle: 'brick_parapet', hasPorchLamp: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_brick_wall_plain', 'modular_brick_wall_window', 'modular_brick_wall_corner', 'modular_brick_roof_parapet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'weathered_ochre', 'slate_loft'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stone_cornice', 'brick_parapet', 'iron_awning'], 'stone_cornice');
    const hasPorchLamp = options.hasPorchLamp !== undefined ? Boolean(options.hasPorchLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasPorchLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_brick: {
            brick: '#A44A3F', brickAccent: '#84362C', stone: '#D6CEBE',
            door: '#3B5E4C', frame: '#4A3425', iron: '#323842', brass: '#D4A24C',
            glass: '#8FD3F4', lamp: '#FFB347'
        },
        weathered_ochre: {
            brick: '#B87C4B', brickAccent: '#945E34', stone: '#DFD5C3',
            door: '#5E3B24', frame: '#3E291B', iron: '#353A42', brass: '#D9A74E',
            glass: '#9AD8F5', lamp: '#FFAE42'
        },
        slate_loft: {
            brick: '#5B6470', brickAccent: '#434B56', stone: '#C4C9D0',
            door: '#2D435C', frame: '#2B3038', iron: '#282D34', brass: '#CFA052',
            glass: '#8ACCEB', lamp: '#4FD1C5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.06,
        doorH: 2.04,
        jambThick: 0.055,
        thresholdH: 0.042,
        leafThick: 0.064,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBrick = makeMat('mat_brick_main', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matBrickAccent = makeMat('mat_brick_relief', 'stone_mineral', {
        color: pal.brickAccent, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_limestone_trim', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.door, roughness: 0.66, metalness: 0.04, microKind: 'wood'
    });
    const matFrame = makeMat('mat_door_frame', 'wood_natural', {
        color: pal.frame, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_door_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLampGlow = makeMat('mat_porch_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_address_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A231E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(8, Math.round(w * 0.035));
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = `bold ${Math.round(h * 0.52)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('22B', w * 0.5, h * 0.53, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const glow = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_relief) matByName.mat_brick_relief.color.set(p.brickAccent);
        if (matByName.mat_limestone_trim) matByName.mat_limestone_trim.color.set(p.stone);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.door);
        if (matByName.mat_door_frame) matByName.mat_door_frame.color.set(p.frame);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_door_glass) matByName.mat_door_glass.color.set(p.glass);
        if (matByName.mat_porch_lamp_glow) {
            matByName.mat_porch_lamp_glow.color.set(glow);
            setDayEmissive(matByName.mat_porch_lamp_glow, glow, 0.28);
            setNightEmissive(matByName.mat_porch_lamp_glow, glow, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Brick Wall Piers & Header ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 2, L.smooth);
    const baseboardGeo = makeRoundedBox(sidePierW - 0.024, 0.16, 0.026, 0.006, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.06, L.wallD + 0.056, 0.012, 2, L.smooth));

    const piers = {};
    const dadoes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        piers[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matStone);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);
        dadoes[tag] = dado;

        const pilaster = makeMesh(`door_pilaster_${tag}`, pilasterGeo, matStone);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(pilaster);

        const backBase = makeMesh(`back_baseboard_${tag}`, baseboardGeo, matFrame);
        backBase.position.set(pierX, 0.08, -(L.wallD * 0.5 + 0.010));
        animGroup.add(backBase);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    baseboardGeo.dispose();
    pilasterGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // Stone lintel & keystone above doorway
    const lintelMesh = markNamedPart(makeMesh(
        'door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.16, L.wallD + 0.068, 0.012, 2, L.smooth)),
        matStone
    ));
    lintelMesh.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.13], [0.11, 0.13], [0.075, -0.11], [-0.075, -0.11]],
        L.wallD + 0.092, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('door_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.doorH + 0.10, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Deterministic anti-tiling protruding brick courses (front +Z and back -Z, strictly inboard |x| <= 0.94)
    const brickOffsets = [
        [-0.78, 0.72, 1], [-0.72, 1.18, 1], [-0.80, 1.64, 1], [-0.74, 2.22, 1],
        [0.78, 0.88, 1], [0.73, 1.38, 1], [0.80, 1.94, 1], [0.75, 2.34, 1],
        [-0.76, 1.04, -1], [0.76, 1.56, -1], [-0.28, L.doorH + 0.34, 1], [0.26, L.doorH + 0.34, -1]
    ];
    const reliefBrickGeo = makeRoundedBox(0.22, 0.082, 0.026, 0.006, 1, 2.4);
    for (let i = 0; i < brickOffsets.length; i++) {
        const [bx, by, zSgn] = brickOffsets[i];
        if (by > pierH - 0.10) continue;
        const b = makeMesh(`wall_brick_relief_${i + 1}`, reliefBrickGeo, matBrickAccent);
        b.position.set(bx, by, zSgn * (L.wallD * 0.5 + 0.007));
        animGroup.add(b);
    }
    reliefBrickGeo.dispose();

    // ---- 2. Top Trim Structure Variants (Cornice / Brick Parapet / Iron Awning) ----
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        topTrimStyle === 'brick_parapet' ? matBrickAccent : matStone
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    if (topTrimStyle === 'stone_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.07, 0.008, 1, 2.6));
        for (let i = 0; i < 7; i++) {
            const dx = -0.84 + i * 0.28;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.042, L.wallD * 0.5 + 0.025);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'brick_parapet') {
        const coping = markNamedPart(makeMesh(
            'parapet_coping',
            makeRoundedBox(L.wallW - 0.008, 0.065, L.wallD + 0.10, 0.012, 2, L.smooth),
            matStone
        ));
        coping.position.set(0, L.wallH - 0.032, 0);
        animGroup.add(coping);

        const soldierGeo = makeRoundedBox(0.085, 0.14, 0.024, 0.006, 1, 2.4);
        for (let i = 0; i < 8; i++) {
            const sx = -0.84 + i * 0.24;
            const soldier = makeMesh(`parapet_soldier_${i + 1}`, soldierGeo, matBrick);
            soldier.position.set(sx, L.wallH - L.corniceH * 0.55, L.wallD * 0.5 + 0.038);
            animGroup.add(soldier);
        }
        soldierGeo.dispose();
    } else if (topTrimStyle === 'iron_awning') {
        const awningY = L.doorH + 0.26;
        const awningD = 0.56;
        const awningW = L.doorW + 0.34;
        const awningZ = L.wallD * 0.5 + awningD * 0.5;

        const awningFrame = markNamedPart(makeMesh(
            'door_awning_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(awningW, 0.055, awningD, 0.008, 1, 2.6)),
            matIron
        ));
        awningFrame.position.set(0, awningY, awningZ);
        awningFrame.rotation.x = 0.14;
        animGroup.add(awningFrame);

        const awningGlass = makeMesh(
            'door_awning_glass',
            makeRoundedBox(awningW - 0.10, 0.018, awningD - 0.08, 0.004, 1, 2.4),
            matGlass, false
        );
        awningGlass.position.set(0, awningY + 0.026, awningZ);
        awningGlass.rotation.x = 0.14;
        animGroup.add(awningGlass);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.doorW * 0.5 + 0.10);
            const curvePts = [
                [bx, awningY - 0.34, L.wallD * 0.5 - 0.01],
                [bx, awningY - 0.22, L.wallD * 0.5 + 0.14],
                [bx, awningY - 0.06, L.wallD * 0.5 + 0.32],
                [bx, awningY - 0.02, L.wallD * 0.5 + awningD - 0.06]
            ];
            const bracket = makeMesh(`awning_bracket_${tag}`, makeTaperedTube(curvePts, 0.018, 12, 8, { profile: 'round' }), matIron);
            animGroup.add(bracket);
        }
    }

    // ---- 3. Hollow Doorway Threshold & Interior Frame Lining ----
    const threshold = markNamedPart(makeMesh(
        'door_threshold',
        makeRoundedBox(L.doorW + 0.04, L.thresholdH, L.wallD + 0.07, 0.008, 2, L.smooth),
        matStone
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const frameSideGeo = makeRoundedBox(L.jambThick, L.doorH - L.thresholdH, L.wallD + 0.018, 0.006, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`door_jamb_${tag}`, frameSideGeo, matFrame);
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambThick * 0.5), L.thresholdH + (L.doorH - L.thresholdH) * 0.5, 0);
        animGroup.add(jamb);
    }
    frameSideGeo.dispose();

    const frameTop = makeMesh(
        'door_frame_top',
        makeRoundedBox(L.doorW - L.jambThick * 2, L.jambThick, L.wallD + 0.018, 0.006, 1, L.smooth),
        matFrame
    );
    frameTop.position.set(0, L.doorH - L.jambThick * 0.5, 0);
    animGroup.add(frameTop);

    const backCasingTop = makeMesh(
        'back_door_casing_top',
        makeRoundedBox(L.doorW + 0.16, 0.09, 0.024, 0.006, 1, L.smooth),
        matFrame
    );
    backCasingTop.position.set(0, L.doorH + 0.03, -(L.wallD * 0.5 + 0.012));
    animGroup.add(backCasingTop);

    // ---- 4. Articulated Hinged Door Leaf (`door_l_pivot` -> `door_open_offset`) ----
    const leafW = L.doorW - L.jambThick * 2 - 0.012;
    const leafH = L.doorH - L.thresholdH - L.jambThick - 0.010;
    const hingeX = -(L.doorW * 0.5 - L.jambThick - 0.006);
    const hingeZ = L.wallD * 0.5 - 0.022;

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.thresholdH + 0.004, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafCenterX = leafW * 0.5;
    const leafCenterZ = -L.leafThick * 0.5;
    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_main',
        makeRoundedBox(leafW, leafH, L.leafThick, 0.008, 2, L.smooth),
        matDoor
    ));
    doorLeaf.position.set(leafCenterX, leafH * 0.5, leafCenterZ);
    doorOff.add(doorLeaf);

    // Upper glazed window inset + brass mullions (both sides)
    const winW = leafW * 0.62;
    const winH = leafH * 0.34;
    const winY = leafH * 0.72;
    const winFrameGeo = makeRoundedBox(winW + 0.055, winH + 0.055, L.leafThick + 0.016, 0.008, 1, L.smooth);
    const winFrame = makeMesh('door_window_frame', winFrameGeo, matFrame);
    winFrame.position.set(leafCenterX, winY, leafCenterZ);
    doorOff.add(winFrame);
    winFrameGeo.dispose();

    const winGlass = makeMesh(
        'door_window_glass',
        makeRoundedBox(winW, winH, L.leafThick + 0.022, 0.003, 1, 2.4),
        matGlass, false
    );
    winGlass.position.set(leafCenterX, winY, leafCenterZ);
    doorOff.add(winGlass);

    const mullionV = makeMesh('door_mullion_v', makeRoundedBox(0.024, winH + 0.01, L.leafThick + 0.030, 0.004, 1, 2.5), matFrame);
    mullionV.position.set(leafCenterX, winY, leafCenterZ);
    const mullionH = makeMesh('door_mullion_h', makeRoundedBox(winW + 0.01, 0.024, L.leafThick + 0.034, 0.004, 1, 2.5), matFrame);
    mullionH.position.set(leafCenterX, winY, leafCenterZ);
    doorOff.add(mullionV, mullionH);

    // Lower raised panels, brass kickplates, and handles on front & back
    const lowerPanelGeo = makeRoundedBox(leafW * 0.68, leafH * 0.30, 0.018, 0.006, 1, L.smooth);
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.06, 0.16, 0.010, 0.003, 1, 2.6));
    const escutcheonGeo = makeRoundedBox(0.052, 0.19, 0.012, 0.005, 1, 2.6);
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.024, 0.024, 0.008, 1, 2.6));
    const stemGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.044, 8);

    for (const zSgn of [-1, 1]) {
        const sTag = zSgn > 0 ? 'front' : 'back';
        const faceZ = leafCenterZ + zSgn * (L.leafThick * 0.5 + 0.006);

        const panel = makeMesh(`door_lower_panel_${sTag}`, lowerPanelGeo, matDoor);
        panel.position.set(leafCenterX, leafH * 0.30, faceZ);
        doorOff.add(panel);

        const kick = makeMesh(`door_kickplate_${sTag}`, kickGeo, matBrass);
        kick.position.set(leafCenterX, 0.095, leafCenterZ + zSgn * (L.leafThick * 0.5 + 0.004));
        doorOff.add(kick);

        const esc = makeMesh(`door_escutcheon_${sTag}`, escutcheonGeo, matBrass);
        esc.position.set(leafW - 0.10, leafH * 0.48, leafCenterZ + zSgn * (L.leafThick * 0.5 + 0.005));
        doorOff.add(esc);

        const stem = makeMesh(`door_handle_stem_${sTag}`, stemGeo, matBrass);
        stem.rotation.x = Math.PI * 0.5;
        stem.position.set(leafW - 0.10, leafH * 0.48, leafCenterZ + zSgn * (L.leafThick * 0.5 + 0.026));
        doorOff.add(stem);

        const lever = makeMesh(`door_handle_lever_${sTag}`, handleGeo, matBrass);
        lever.position.set(leafW - 0.145, leafH * 0.48, leafCenterZ + zSgn * (L.leafThick * 0.5 + 0.048));
        doorOff.add(lever);
    }
    lowerPanelGeo.dispose();
    kickGeo.dispose();
    escutcheonGeo.dispose();
    handleGeo.dispose();
    stemGeo.dispose();

    // Wrought-iron strap hinges & brass knocker ring
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, L.leafThick + 0.022, 0.006, 1, 2.6));
    for (const [hi, hy] of [[1, 0.32], [2, leafH - 0.32]]) {
        const strap = makeMesh(`door_hinge_strap_${hi}`, hingeStrapGeo, matIron);
        strap.position.set(0.115, hy, leafCenterZ);
        doorOff.add(strap);
    }
    hingeStrapGeo.dispose();

    const knockerGeo = new THREE.TorusGeometry(0.046, 0.009, 8, 14);
    const knocker = makeMesh('door_knocker_ring', knockerGeo, matBrass);
    knocker.position.set(leafCenterX, leafH * 0.50, leafCenterZ + L.leafThick * 0.5 + 0.018);
    doorOff.add(knocker);
    knockerGeo.dispose();

    // ---- 5. Optional Porch Lantern & House Number Plaque ----
    if (hasPorchLamp) {
        const lx = 0.76;
        const ly = 1.72;
        const lz = L.wallD * 0.5;

        const lampPlate = markNamedPart(makeMesh(
            'porch_lamp_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.18, 0.028, 0.008, 1, 2.6)),
            matIron
        ));
        lampPlate.position.set(lx, ly, lz + 0.012);
        animGroup.add(lampPlate);

        const armPts = [
            [lx, ly + 0.02, lz + 0.01],
            [lx, ly + 0.08, lz + 0.09],
            [lx, ly + 0.06, lz + 0.16]
        ];
        const lampArm = makeMesh('porch_lamp_arm', makeTaperedTube(armPts, 0.012, 10, 8, { profile: 'round' }), matIron);
        animGroup.add(lampArm);

        const capGeo = makeLatheProfile([[0, 0.065], [0.025, 0.058], [0.082, 0.012], [0.092, 0], [0, 0]], 12);
        const lampCap = makeMesh('porch_lamp_cap', capGeo, matIron);
        lampCap.position.set(lx, ly + 0.015, lz + 0.16);
        animGroup.add(lampCap);
        capGeo.dispose();

        const bulbGeo = makeLatheProfile([[0, -0.095], [0.036, -0.085], [0.056, -0.03], [0.048, 0.02], [0, 0.02]], 12);
        const lampBulb = markNamedPart(makeMesh('porch_lamp_bulb', bulbGeo, matLampGlow, false));
        lampBulb.position.set(lx, ly, lz + 0.16);
        animGroup.add(lampBulb);
        bulbGeo.dispose();

        const finialGeo = makeLatheProfile([[0, -0.045], [0.014, -0.015], [0.028, 0], [0, 0]], 8);
        const lampFinial = makeMesh('porch_lamp_finial', finialGeo, matIron);
        lampFinial.position.set(lx, ly - 0.092, lz + 0.16);
        animGroup.add(lampFinial);
        finialGeo.dispose();

        // Brass address plaque with 512px canvas decal on left pier
        const plaqueBack = markNamedPart(makeMesh(
            'address_plaque_backing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, 0.022, 0.006, 1, 2.6)),
            matBrass
        ));
        plaqueBack.position.set(-0.76, 1.66, lz + 0.009);
        animGroup.add(plaqueBack);

        mountSurfaceDecal('address_plaque_decal', plaqueBack, matPlaqueDecal, [0.21, 0.10], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // ---- 6. Modular Snap Sockets & Pass-Through Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.76, 1.72, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([piers.l, dadoes.l], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([piers.r, dadoes.r], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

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