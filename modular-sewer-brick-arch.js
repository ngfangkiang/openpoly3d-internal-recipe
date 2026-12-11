// Asset: modular_sewer_brick_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Hollow Sewer Brick Arch with Hinged Iron Grate, Radial Voussoirs & Drain Pipe
// Rig: hinge_mechanism (door_l_pivot) | Align: locked | Seamless X = ±1.000m Mating

export const meta = {
    id: 'modular_sewer_brick_arch',
    name: 'Modular Sewer Brick Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'sewer_passage'],
    sceneTags: ['sewer', 'brick', 'arch', 'modular', 'dungeon', 'grate', 'tunnel', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick_sewer', options: ['red_brick_sewer', 'mossy_canal', 'soot_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasDrainPipe: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_cornice', options: ['stepped_cornice', 'crenellated_coping', 'flush_vault'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Red Brick Sewer Gate',
            values: { colorway: 'red_brick_sewer', accentColor: '', wallHeight: 3.0, hasDrainPipe: true, topTrimStyle: 'stepped_cornice', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Flush Tunnel Arch',
            values: { colorway: 'red_brick_sewer', accentColor: '', wallHeight: 2.6, hasDrainPipe: false, topTrimStyle: 'flush_vault', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Foundry Sluice',
            values: { colorway: 'soot_foundry', accentColor: '', wallHeight: 3.4, hasDrainPipe: true, topTrimStyle: 'crenellated_coping', openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Canal Night Patrol',
            values: { colorway: 'mossy_canal', accentColor: '#FF9E2C', wallHeight: 3.0, hasDrainPipe: true, topTrimStyle: 'crenellated_coping', openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Open Canal Arch',
            values: { colorway: 'mossy_canal', accentColor: '#48E58B', wallHeight: 3.2, hasDrainPipe: false, topTrimStyle: 'stepped_cornice', openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_sewer_canal_floor', 'modular_sewer_brick_wall', 'sewer_valve_wheel_prop', 'modular_sewer_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick_sewer', 'mossy_canal', 'soot_foundry'], 'red_brick_sewer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasDrainPipe = options.hasDrainPipe !== undefined ? Boolean(options.hasDrainPipe) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_cornice', 'crenellated_coping', 'flush_vault'], 'stepped_cornice');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasDrainPipe, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_brick_sewer: {
            brick: '#8A4B3C',
            brickAlt: '#753D31',
            stoneTrim: '#6E737B',
            dadoStone: '#565C64',
            iron: '#343A42',
            brass: '#C89B4C',
            slime: '#3F7D58',
            lamp: '#FF9E2C'
        },
        mossy_canal: {
            brick: '#686E5C',
            brickAlt: '#555E4B',
            stoneTrim: '#5E6862',
            dadoStone: '#46514B',
            iron: '#2E353B',
            brass: '#B89452',
            slime: '#48A868',
            lamp: '#62E89B'
        },
        soot_foundry: {
            brick: '#5B4944',
            brickAlt: '#4A3B37',
            stoneTrim: '#52565E',
            dadoStone: '#3D4148',
            iron: '#2B3037',
            brass: '#D49A42',
            slime: '#3D626E',
            lamp: '#FF8429'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick_sewer;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        archW: 1.12,
        rArch: 0.56,
        springY: 1.38,
        archCrownY: 1.94,
        sidePierW: 0.44,
        voussoirOuterR: 0.70,
        rPipe: 0.068,
        rBar: 0.017,
        rBulb: 0.044,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBrick = makeMat('mat_sewer_brick', 'stone_mineral', {
        color: pal.brick,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_sewer_brick_alt', 'stone_mineral', {
        color: pal.brickAlt,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matStoneTrim = makeMat('mat_sewer_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matDadoStone = makeMat('mat_sewer_dado', 'stone_mineral', {
        color: pal.dadoStone,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSlime = makeMat('mat_sewer_water_slime', 'glass_clear', {
        color: pal.slime,
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
    });
    const matLampCore = makeMat('mat_sewer_lamp_core', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_sewer_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A30';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#C89B4C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E6D6B8';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#9EA7B0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DRAIN ARCH', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick_sewer;
        const glow = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sewer_brick) matByName.mat_sewer_brick.color.set(p.brick);
        if (matByName.mat_sewer_brick_alt) matByName.mat_sewer_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_sewer_stone_trim) matByName.mat_sewer_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_sewer_dado) matByName.mat_sewer_dado.color.set(p.dadoStone);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_water_slime) matByName.mat_sewer_water_slime.color.set(p.slime);
        if (matByName.mat_sewer_lamp_core) {
            matByName.mat_sewer_lamp_core.color.set(glow);
            setDayEmissive(matByName.mat_sewer_lamp_core, glow, 0.32);
            setNightEmissive(matByName.mat_sewer_lamp_core, glow, 1.75);
        }
    });

    // 1. Primary Structural Piers (Flush at x = ±1.000m, y = 0..springY)
    const pierGeo = makeRoundedBox(L.sidePierW, L.springY, L.wallD, 0.010, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x']
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`sewer_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(pierX, L.springY * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(
            `sewer_dado_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.056, 0.014, 1, 2.5)),
            matDadoStone
        ));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(
            `sewer_dado_cap_${tag}`,
            makeRoundedBox(L.sidePierW - 0.016, 0.055, L.wallD + 0.076, 0.010, 1, 2.4),
            matStoneTrim
        );
        dadoCap.position.set(pierX, L.dadoH + 0.025, 0);
        animGroup.add(dadoCap);

        const jambPilaster = makeMesh(
            `sewer_jamb_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.springY - L.dadoH - 0.04, L.wallD + 0.044, 0.012, 1, 2.5)),
            matStoneTrim
        );
        jambPilaster.position.set(sgn * (L.rArch + 0.055), L.dadoH + (L.springY - L.dadoH) * 0.5, 0);
        animGroup.add(jambPilaster);

        const impost = markNamedPart(makeMesh(
            `sewer_impost_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, L.wallD + 0.088, 0.014, 1, 2.5)),
            matStoneTrim
        ));
        impost.position.set(sgn * (L.rArch + 0.072), L.springY, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();

    // 2. Hollow Vaulted Arch Spandrel (y = springY..spandrelTopY, x = ±1.000m flat)
    const spandrelTopY = L.wallH - L.corniceH;
    const archSegs = lodSeg(16, 10);
    const spandrelPts = [[-1.0, L.springY]];
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([1.0, L.springY], [1.0, spandrelTopY], [-1.0, spandrelTopY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0, { axis: 'z' });
    const spandrel = markNamedPart(makeMesh('sewer_arch_spandrel', spandrelGeo, matBrick));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 3. Radial Brick Voussoirs & Proud Trapezoidal Keystone (11 blocks around semicircular arch)
    const voussoirCount = 11;
    const midIdx = Math.floor(voussoirCount * 0.5);
    const stepAng = Math.PI / voussoirCount;
    for (let i = 0; i < voussoirCount; i++) {
        const isKey = i === midIdx;
        const a0 = i * stepAng + 0.018;
        const a1 = (i + 1) * stepAng - 0.018;
        const rIn = L.rArch - 0.012;
        const rOut = isKey ? L.voussoirOuterR + 0.052 : L.voussoirOuterR + ((i % 2 === 0) ? 0.014 : -0.008);
        const depth = isKey ? L.wallD + 0.104 : L.wallD + (i % 2 === 0 ? 0.072 : 0.056);
        const pts = [
            [Math.cos(a0) * rIn, L.springY + Math.sin(a0) * rIn],
            [Math.cos(a0) * rOut, L.springY + Math.sin(a0) * rOut],
            [Math.cos(a1) * rOut, L.springY + Math.sin(a1) * rOut],
            [Math.cos(a1) * rIn, L.springY + Math.sin(a1) * rIn]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, depth, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const vMat = isKey ? matStoneTrim : (i % 2 === 0 ? matBrickAlt : matBrick);
        const vMesh = makeMesh(isKey ? 'sewer_arch_keystone' : `sewer_voussoir_${i + 1}`, vGeo, vMat);
        if (isKey) markNamedPart(vMesh);
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    // 4. Sewer Drainage Threshold Sill (Left/Right Curbs + Shallow Wet Center Channel)
    const sillBase = markNamedPart(makeMesh(
        'sewer_threshold_sill',
        makeRoundedBox(L.archW + 0.04, 0.042, L.wallD + 0.024, 0.008, 1, 2.5),
        matDadoStone
    ));
    sillBase.position.set(0, 0.021, 0);
    animGroup.add(sillBase);

    const waterStrip = makeMesh(
        'sewer_drain_runnel',
        makeRoundedBox(0.36, 0.014, L.wallD + 0.036, 0.004, 1, 2.2),
        matSlime,
        false
    );
    waterStrip.position.set(0, 0.044, 0);
    animGroup.add(waterStrip);

    // 5. Top Cornice / Parapet Structural Variations (topTrimStyle knob, flush at x = ±1.000m)
    const corniceMain = markNamedPart(makeMesh(
        'sewer_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + (topTrimStyle === 'flush_vault' ? 0.056 : 0.092), 0.014, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x']
        }),
        matStoneTrim
    ));
    corniceMain.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMain);

    if (topTrimStyle === 'stepped_cornice') {
        const crownBand = makeMesh(
            'sewer_cornice_crown_band',
            bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.085, L.wallD + 0.132, 0.012, 1, 2.5)),
            matDadoStone
        );
        crownBand.position.set(0, L.wallH - 0.044, 0);
        animGroup.add(crownBand);

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.09, 0.010, 1, 2.5));
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'f' : 'b';
            for (let ci = 0; ci < 5; ci++) {
                const cx = -0.82 + ci * 0.41;
                const corbel = makeMesh(`sewer_corbel_${sideTag}_${ci + 1}`, corbelGeo, matStoneTrim);
                corbel.position.set(cx, spandrelTopY - 0.06, zSgn * (L.wallD * 0.5 + 0.032));
                animGroup.add(corbel);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'crenellated_coping') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.16, L.wallD + 0.11, 0.016, 1, 2.5));
        for (const [mi, mx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
            const merlon = makeMesh(`sewer_parapet_merlon_${mi}`, merlonGeo, matDadoStone);
            merlon.position.set(mx, L.wallH + 0.065, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();

        const tieBar = makeMesh(
            'sewer_iron_tie_bar',
            makeRoundedBox(1.96, 0.048, L.wallD + 0.048, 0.008, 1, 2.5),
            matIron
        );
        tieBar.position.set(0, spandrelTopY - 0.10, 0);
        animGroup.add(tieBar);
    } else {
        const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.12, 0.036, 0.010, 1, 2.6));
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'f' : 'b';
            for (const [pi, px] of [[1, -0.78], [2, 0.78]]) {
                const plate = makeMesh(`sewer_tie_plate_${sideTag}_${pi}`, tiePlateGeo, matIron);
                plate.position.set(px, spandrelTopY - 0.16, zSgn * (L.wallD * 0.5 + 0.016));
                plate.rotation.z = Math.PI * 0.25;
                animGroup.add(plate);
            }
        }
        tiePlateGeo.dispose();
    }

    // 6. Anti-Tiling Proud Relief Bricks (Front +Z & Back -Z, strictly inboard |x| <= 0.86m)
    const reliefBricks = [
        [-0.80, 0.72, 1], [-0.74, 1.12, 1], [0.78, 0.88, 1], [0.76, 2.18, 1], [-0.72, 2.30, 1],
        [-0.78, 0.82, -1], [0.76, 1.18, -1], [-0.76, 2.14, -1], [0.78, 2.26, -1]
    ];
    const brickReliefGeo = makeRoundedBox(0.20, 0.095, 0.028, 0.008, 1, 2.4);
    for (let i = 0; i < reliefBricks.length; i++) {
        const [bx, by, zSgn] = reliefBricks[i];
        if (by > spandrelTopY - 0.16) continue;
        const bMesh = makeMesh(`sewer_relief_brick_${i + 1}`, brickReliefGeo, i % 2 === 0 ? matBrickAlt : matStoneTrim);
        bMesh.position.set(bx, by, zSgn * (L.wallD * 0.5 + 0.010));
        bMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(bMesh);
    }
    brickReliefGeo.dispose();

    // 7. Articulated Hinged Iron Sewer Grate Gate (door_l_pivot -> door_open_offset)
    const hingeX = -L.rArch + 0.036;
    const hingeZ = L.wallD * 0.5 - 0.068;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const grateW = L.archW - 0.072;
    const grateGroup = makeGroup('sewer_grate_frame_group');
    doorOff.add(grateGroup);

    // Side stiles (left hinged stile + right latch stile)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.springY - 0.07, 0.048, 0.008, 1, 2.6));
    const stileL = markNamedPart(makeMesh('grate_stile_l', stileGeo, matIron));
    stileL.position.set(0.024, (L.springY - 0.07) * 0.5 + 0.05, 0);
    const stileR = makeMesh('grate_stile_r', stileGeo, matIron);
    stileR.position.set(grateW - 0.024, (L.springY - 0.07) * 0.5 + 0.05, 0);
    grateGroup.add(stileL, stileR);
    stileGeo.dispose();

    // Horizontal riveted crossbars
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW - 0.02, 0.056, 0.054, 0.008, 1, 2.6));
    for (const [ri, ry] of [[1, 0.14], [2, 0.78], [3, L.springY - 0.02]]) {
        const rail = makeMesh(`grate_crossbar_${ri}`, railGeo, matIron);
        rail.position.set(grateW * 0.5, ry, 0);
        grateGroup.add(rail);
    }
    railGeo.dispose();

    // Semicircular arched iron top rim matching the vaulted opening
    const archRimPts = [];
    const rRim = L.rArch - 0.044;
    for (let i = 0; i <= 12; i++) {
        const ang = Math.PI - (i / 12) * Math.PI;
        archRimPts.push([grateW * 0.5 + Math.cos(ang) * rRim, L.springY - 0.02 + Math.sin(ang) * rRim, 0]);
    }
    const archRimGeo = makeTaperedTube(archRimPts, 0.024, 14, 6, { profile: 'rect', squareness: 0.75 });
    const archRim = markNamedPart(makeMesh('grate_arch_rim', archRimGeo, matIron));
    grateGroup.add(archRim);
    archRimGeo.dispose();

    // Vertical forged iron bars trimmed to the arch curve
    const barCount = 5;
    for (let bi = 0; bi < barCount; bi++) {
        const frac = (bi + 1) / (barCount + 1);
        const bx = frac * grateW;
        const dx = bx - grateW * 0.5;
        const archLift = Math.sqrt(Math.max(0.01, rRim * rRim - dx * dx));
        const barTop = L.springY - 0.02 + archLift;
        const barBot = 0.12;
        const barH = barTop - barBot;
        const barMesh = makeMesh(
            `grate_bar_${bi + 1}`,
            new THREE.CylinderGeometry(L.rBar, L.rBar, barH, 8),
            matIron
        );
        barMesh.position.set(bx, barBot + barH * 0.5, 0);
        grateGroup.add(barMesh);
    }

    // Gate lockbox, brass keyhole & heavy iron pull ring
    const lockBox = makeMesh('grate_lockbox', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.072, 0.010, 1, 2.6)), matIron);
    lockBox.position.set(grateW - 0.075, 0.94, 0);
    const lockPlate = makeMesh('grate_lock_brass', makeRoundedBox(0.042, 0.072, 0.082, 0.006, 1, 2.4), matBrass);
    lockPlate.position.set(grateW - 0.075, 0.94, 0);
    const pullRing = makeMesh('grate_pull_ring', new THREE.TorusGeometry(0.052, 0.012, 6, 12), matBrass);
    pullRing.position.set(grateW - 0.145, 0.94, 0.036);
    grateGroup.add(lockBox, lockPlate, pullRing);

    // Wall-mounted iron hinge pintles on left jamb
    const pintleGeo = makeRoundedBox(0.095, 0.068, 0.078, 0.010, 1, 2.5);
    for (const [hi, hy] of [[1, 0.34], [2, 1.18]]) {
        const pintle = makeMesh(`sewer_hinge_pintle_${hi}`, pintleGeo, matIron);
        pintle.position.set(hingeX - 0.028, hy, hingeZ);
        animGroup.add(pintle);
    }
    pintleGeo.dispose();

    // 8. Sector Number Plaque Decal on Unobstructed Left Pier Backing Plate
    const plaquePlate = makeMesh(
        'sewer_plaque_plate',
        makeRoundedBox(0.28, 0.14, 0.022, 0.006, 1, 2.4),
        matIron
    );
    plaquePlate.position.set(-0.77, 1.02, L.wallD * 0.5 + 0.012);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('sewer_plaque_decal', plaquePlate, matPlaque, [0.26, 0.13], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 9. Caged Sewer Bulkhead Lanterns (Front Right Pier + Back Left Maintenance Sconce)
    const buildBulkheadLantern = (prefix, lx, ly, lz, zDir) => {
        const lGroup = makeGroup(`${prefix}_group`);
        lGroup.position.set(lx, ly, lz);
        animGroup.add(lGroup);

        const mountPlate = makeMesh(`${prefix}_plate`, makeRoundedBox(0.14, 0.18, 0.032, 0.010, 1, 2.5), matIron);
        const collar = makeMesh(`${prefix}_collar`, new THREE.CylinderGeometry(0.058, 0.064, 0.048, 8), matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, 0, zDir * 0.032);

        const bulb = makeMesh(`${prefix}_bulb`, new THREE.SphereGeometry(L.rBulb, 10, 8), matLampCore, false);
        bulb.position.set(0, 0, zDir * 0.064);

        const cageRing = makeMesh(`${prefix}_cage`, new THREE.TorusGeometry(0.056, 0.008, 6, 10), matIron);
        cageRing.position.set(0, 0, zDir * 0.072);

        const hood = makeMesh(`${prefix}_hood`, makeRoundedBox(0.12, 0.04, 0.095, 0.010, 1, 2.5), matIron);
        hood.position.set(0, 0.062, zDir * 0.048);

        lGroup.add(mountPlate, collar, bulb, cageRing, hood);
    };
    buildBulkheadLantern('sewer_lantern_front', 0.77, 1.56, L.wallD * 0.5 + 0.016, 1);
    buildBulkheadLantern('sewer_lantern_rear', -0.77, 1.62, -(L.wallD * 0.5 + 0.016), -1);

    // 10. Optional Cast-Iron Overflow Drain Pipe & Slime Drip (hasDrainPipe structural knob)
    if (hasDrainPipe) {
        const pipeY = Math.min(spandrelTopY - 0.34, 2.18);
        const pipeX = -0.76;
        const pipePts = [
            [pipeX, pipeY, L.wallD * 0.5 - 0.02],
            [pipeX, pipeY, L.wallD * 0.5 + 0.16],
            [pipeX, pipeY - 0.04, L.wallD * 0.5 + 0.24]
        ];
        const pipeGeo = makeTaperedTube(pipePts, [L.rPipe, L.rPipe * 1.02, L.rPipe * 1.12], 10, 10);
        const drainPipe = markNamedPart(makeMesh('sewer_overflow_pipe', pipeGeo, matIron));
        animGroup.add(drainPipe);
        pipeGeo.dispose();

        const flangeGeo = makeLatheProfile([
            [0, -0.02], [L.rPipe * 1.55, -0.02], [L.rPipe * 1.55, 0.025], [L.rPipe * 1.15, 0.035], [0, 0.035]
        ], 10);
        const flange = makeMesh('sewer_pipe_flange', flangeGeo, matBrass);
        flange.rotation.x = Math.PI * 0.5;
        flange.position.set(pipeX, pipeY, L.wallD * 0.5 + 0.022);
        animGroup.add(flange);
        flangeGeo.dispose();

        const dripGeo = makeLatheProfile([
            [0, 0.0], [0.026, 0.05], [0.034, 0.14], [0.020, 0.24], [0, 0.26]
        ], 8);
        const slimeDrip = makeMesh('sewer_pipe_slime_drip', dripGeo, matSlime, false);
        slimeDrip.position.set(pipeX, pipeY - 0.29, L.wallD * 0.5 + 0.22);
        animGroup.add(slimeDrip);
        dripGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders (Hollow Passage Friendly)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.springY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.5 + 0.02],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.springY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.5 + 0.02],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup,
        center: [0, L.archCrownY + (L.wallH - L.archCrownY) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.archCrownY) * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addAutoCollider(grateGroup, { name: 'col_grate_gate', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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