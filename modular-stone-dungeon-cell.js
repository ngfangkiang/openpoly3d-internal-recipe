// Asset: modular_stone_dungeon_cell | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked
// 3-tier stone dungeon cell facade with hinged wrought-iron barred gate, recessed alcove & cell fixtures

export const meta = {
    id: 'modular_stone_dungeon_cell',
    name: 'Modular Stone Dungeon Cell',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'prison_cell'],
    sceneTags: ['dungeon', 'cell', 'prison', 'wall', 'modular', 'iron_bars', 'gate', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_gaol', 'mossy_oubliette'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasCellFixtures: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Iron Cell',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, barCount: 5, hasCellFixtures: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, barCount: 4, hasCellFixtures: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Obsidian Gaol',
            values: { colorway: 'obsidian_gaol', accentColor: '#FF6B35', wallHeight: 3.4, barCount: 6, hasCellFixtures: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Cell Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasCellFixtures: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Oubliette Cell',
            values: { colorway: 'mossy_oubliette', accentColor: '#3FB950', wallHeight: 3.2, barCount: 4, hasCellFixtures: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_wall_straight_2m', 'dungeon_corner_pillar_2m', 'iron_prison_shackles_prop', 'dungeon_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_gaol', 'mossy_oubliette'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 6, 5);
    const hasCellFixtures = options.hasCellFixtures !== undefined ? Boolean(options.hasCellFixtures) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasCellFixtures, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6D7684',
            trim: '#4D5562',
            floor: '#5A616E',
            wood: '#6B4629',
            iron: '#323842',
            brass: '#CFA04A',
            flame: '#FF9E2C',
            plaqueBg: '#2C313A',
            plaqueInk: '#E3C892'
        },
        obsidian_gaol: {
            stone: '#484E5B',
            trim: '#323743',
            floor: '#3C414D',
            wood: '#543522',
            iron: '#262B34',
            brass: '#D99B3E',
            flame: '#FF6B35',
            plaqueBg: '#1F232B',
            plaqueInk: '#F0B66A'
        },
        mossy_oubliette: {
            stone: '#606F64',
            trim: '#435147',
            floor: '#505E54',
            wood: '#5A412A',
            iron: '#2F363C',
            brass: '#C49B4E',
            flame: '#3FB950',
            plaqueBg: '#27312A',
            plaqueInk: '#BCE3B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 2.02,
        alcoveD: 0.72,
        floorH: 0.045,
        barCount,
        hasCellFixtures: hasCellFixtures ? 1 : 0,
        rBar: 0.018,
        rRivet: 0.011,
        rRing: 0.056
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const headerH = pierH - L.doorH;

    const matStone = makeMat('mat_cell_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matFloor = makeMat('mat_cell_floor', 'stone_mineral', {
        color: pal.floor,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone'
    });
    const matWood = makeMat('mat_cell_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_cell_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_cell_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 44px serif';
        ctx.fillText('CELL', w * 0.5, h * 0.34, w - 48);
        ctx.font = 'bold 76px serif';
        ctx.fillText('07', w * 0.5, h * 0.68, w - 48);
        for (const rx of [28, w - 28]) {
            for (const ry of [28, h - 28]) {
                ctx.beginPath();
                ctx.arc(rx, ry, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, {
        width: 256,
        height: 256,
        roughness: 0.42,
        metalness: 0.35,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_cell_stone) matByName.mat_cell_stone.color.set(p.stone);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_floor) matByName.mat_cell_floor.color.set(p.floor);
        if (matByName.mat_cell_wood) matByName.mat_cell_wood.color.set(p.wood);
        if (matByName.mat_cell_iron) matByName.mat_cell_iron.color.set(p.iron);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_flame) {
            matByName.mat_cell_flame.color.set(f);
            setDayEmissive(matByName.mat_cell_flame, f, 0.35);
            setNightEmissive(matByName.mat_cell_flame, f, 1.6);
        }
    });

    // 1. Primary 2.000m Locked Stone Wall Structure (Piers, Header, Cornice, Dado, Pilasters)
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.018, L.dadoH, L.wallD + 0.044, 0.012, 1, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.06, L.wallD + 0.068, 0.014, 1, smoothVal));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.09, L.wallD + 0.096, 0.012, 1, smoothVal));

    let pierLMesh = null;
    let pierRMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`cell_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierLMesh = pier;
        else pierRMesh = pier;

        const dado = makeMesh(`cell_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.072);
        const pilaster = makeMesh(`cell_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(pilasterX, (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`cell_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(pilasterX, L.doorH + 0.04, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'cell_wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelMesh = markNamedPart(makeMesh(
        'cell_door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.16, L.wallD + 0.088, 0.014, 1, smoothVal)),
        matTrim
    ));
    lintelMesh.position.set(0, L.doorH + 0.09, 0);
    animGroup.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.09, -0.15], [-0.09, -0.15]],
        L.wallD + 0.112,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('cell_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.10, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'cell_wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Cornice corbel brackets (front + back, strictly inside x in [-0.94, +0.94])
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045, 0.09], [0.045, 0.09], [0.032, -0.09], [-0.032, -0.09]],
        0.08,
        0.008,
        { axis: 'z', cornerRadius: 0.008 }
    ));
    const corbelXs = [-0.82, -0.32, 0.32, 0.82];
    for (const faceZ of [1, -1]) {
        const fTag = faceZ > 0 ? 'f' : 'b';
        for (let i = 0; i < corbelXs.length; i++) {
            const corbel = makeMesh(`cell_corbel_${fTag}_${i + 1}`, corbelGeo, matTrim);
            corbel.position.set(corbelXs[i], L.wallH - L.corniceH - 0.07, faceZ * (L.wallD * 0.5 + 0.025));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // Recessed Iron-Barred Transom Vent above the doorway (visible on both sides)
    if (headerH >= 0.38) {
        const ventY = L.doorH + 0.24 + (headerH - 0.24) * 0.45;
        const ventFrame = makeMesh('cell_transom_vent', makeRecessedPanel(0.68, 0.22, L.wallD + 0.03, 0.045, 0.14, 0.008), matTrim);
        ventFrame.position.set(0, ventY, 0);
        animGroup.add(ventFrame);
        const vBarGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.18, 6);
        for (const vx of [-0.20, -0.07, 0.07, 0.20]) {
            const vBar = makeMesh(`cell_transom_bar_${Math.round((vx + 0.5) * 100)}`, vBarGeo, matIron);
            vBar.position.set(vx, ventY, L.wallD * 0.5 - 0.04);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();
    }

    // Anti-Tiling Ashlar Relief Stones (front + back, strictly inboard of |x| <= 0.88m)
    const ashlarSpecs = [
        [-0.78, 0.86, 1, 0.24, 0.13],
        [0.77, 1.18, 1, 0.22, 0.14],
        [-0.76, 1.98, 1, 0.24, 0.12],
        [0.76, 2.26, 1, 0.22, 0.13],
        [-0.77, 1.44, -1, 0.24, 0.14],
        [0.78, 0.92, -1, 0.22, 0.13],
        [-0.75, 2.18, -1, 0.22, 0.12],
        [0.76, 1.88, -1, 0.24, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSign, aw, ah] = ashlarSpecs[i];
        if (ay > pierH - 0.14) continue;
        const depthRelief = 0.018 + rand() * 0.010;
        const block = makeMesh(
            `cell_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, depthRelief, 0.006, 1, 2.4),
            i % 2 === 0 ? matTrim : matStone
        );
        block.position.set(ax, ay, azSign * (L.wallD * 0.5 + depthRelief * 0.36));
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // 2. Hollow Interior Cell Alcove (Flagstone Floor, Threshold, Return Cheeks, Ceiling Soffit)
    const threshold = markNamedPart(makeMesh(
        'cell_threshold_slab',
        makeRoundedBox(L.doorW + 0.06, L.floorH, L.wallD + 0.12, 0.008, 1, smoothVal),
        matFloor
    ));
    threshold.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(threshold);

    const cellFloor = markNamedPart(makeMesh(
        'cell_interior_floor',
        makeRoundedBox(L.wallW - 0.02, L.floorH, L.alcoveD, 0.008, 1, smoothVal),
        matFloor
    ));
    cellFloor.position.set(0, L.floorH * 0.5, -(L.wallD * 0.5 + L.alcoveD * 0.5 - 0.02));
    cellFloor.userData.aoOccluder = false;
    animGroup.add(cellFloor);

    // Interior flagstone pavers for top-down & back-3/4 texture
    const paverGeo = makeRoundedBox(0.38, 0.016, 0.28, 0.006, 1, 2.4);
    for (const [pi, px, pz] of [[1, -0.58, -0.40], [2, 0.0, -0.44], [3, 0.58, -0.40], [4, -0.28, -0.70], [5, 0.30, -0.70]]) {
        const paver = makeMesh(`cell_flagstone_${pi}`, paverGeo, pi % 2 === 0 ? matTrim : matStone);
        paver.position.set(px, L.floorH + 0.004, pz);
        paver.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // Recessed return side cheeks framing the interior cell bay (staying strictly inside |x| <= 0.992)
    const cheekGeo = makeRoundedBox(0.18, pierH * 0.88, L.alcoveD * 0.42, 0.012, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`cell_return_cheek_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.89, pierH * 0.44 + L.floorH * 0.5, -(L.wallD * 0.5 + L.alcoveD * 0.20));
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Heavy iron lintel frame inside the open doorway
    const topFrame = makeMesh('cell_doorway_iron_head', makeRoundedBox(L.doorW, 0.06, L.wallD + 0.01, 0.008, 1, 2.6), matIron);
    topFrame.position.set(0, L.doorH - 0.03, 0);
    animGroup.add(topFrame);

    // 3. Articulated Hinged Wrought-Iron Barred Cell Gate (Zeroed Pivot + Offset Sink)
    const hingeX = -L.doorW * 0.5 + 0.045;
    const hingeZ = L.wallD * 0.5 - 0.065;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.floorH, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const gateW = L.doorW - 0.09;
    const gateH = L.doorH - L.floorH - 0.065;
    const stileW = 0.058;
    const gateD = 0.054;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, gateH, gateD, 0.008, 1, 2.6));
    const hingeStile = markNamedPart(makeMesh('cell_gate_stile_hinge', stileGeo, matIron));
    hingeStile.position.set(stileW * 0.5, gateH * 0.5, 0);
    doorOff.add(hingeStile);

    const latchStile = makeMesh('cell_gate_stile_latch', stileGeo, matIron);
    latchStile.position.set(gateW - stileW * 0.5, gateH * 0.5, 0);
    doorOff.add(latchStile);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW - stileW * 1.6, 0.064, gateD + 0.008, 0.008, 1, 2.6));
    const botRail = makeMesh('cell_gate_rail_bot', railGeo, matIron);
    botRail.position.set(gateW * 0.5, 0.08, 0);
    const midRail = markNamedPart(makeMesh('cell_gate_rail_mid', railGeo, matIron));
    midRail.position.set(gateW * 0.5, gateH * 0.48, 0);
    const topRail = makeMesh('cell_gate_rail_top', railGeo, matIron);
    topRail.position.set(gateW * 0.5, gateH - 0.06, 0);
    doorOff.add(botRail, midRail, topRail);
    railGeo.dispose();

    // Vertical Wrought-Iron Prison Bars (barCount: 4..6) + Collars + Forged Rivets
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, gateH - 0.12, 8);
    const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.55, L.rBar * 1.55, 0.044, 8);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, gateD + 0.026, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    const innerSpan = gateW - stileW * 2.2;
    for (let i = 0; i < L.barCount; i++) {
        const frac = (i + 1) / (L.barCount + 1);
        const bx = stileW * 1.1 + innerSpan * frac;
        const bar = makeMesh(`cell_gate_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, gateH * 0.5, 0);
        doorOff.add(bar);

        const collar = makeMesh(`cell_gate_bar_collar_${i + 1}`, collarGeo, matIron);
        collar.position.set(bx, gateH * 0.48, 0);
        doorOff.add(collar);

        for (const [ri, ry] of [[1, 0.08], [2, gateH * 0.48], [3, gateH - 0.06]]) {
            const rivet = makeMesh(`cell_gate_rivet_${i + 1}_${ri}`, rivetGeo, matBrass);
            rivet.position.set(bx, ry, 0);
            doorOff.add(rivet);
        }
    }
    barGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    // Heavy Forged Lockbox, Brass Keyhole Escutcheon, Padlock & Pull Ring
    const lockbox = markNamedPart(makeMesh(
        'cell_gate_lockbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.22, gateD + 0.036, 0.010, 1, 2.6)),
        matIron
    ));
    lockbox.position.set(gateW - 0.10, gateH * 0.48, 0.008);
    doorOff.add(lockbox);

    const escutcheon = makeMesh('cell_gate_keyhole_plate', makeRoundedBox(0.065, 0.11, 0.016, 0.005, 1, 2.5), matBrass);
    escutcheon.position.set(gateW - 0.10, gateH * 0.48, gateD * 0.5 + 0.024);
    doorOff.add(escutcheon);

    const padlockBody = makeMesh('cell_gate_padlock_body', makeRoundedBox(0.068, 0.078, 0.034, 0.009, 1, 2.5), matBrass);
    padlockBody.position.set(gateW - 0.04, gateH * 0.48 - 0.075, gateD * 0.5 + 0.034);
    doorOff.add(padlockBody);

    const shackleGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 10, Math.PI);
    const padlockShackle = makeMesh('cell_gate_padlock_shackle', shackleGeo, matIron);
    padlockShackle.position.set(gateW - 0.04, gateH * 0.48 - 0.036, gateD * 0.5 + 0.034);
    doorOff.add(padlockShackle);
    shackleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 6, 12);
    const pullRing = makeMesh('cell_gate_pull_ring', ringGeo, matIron);
    pullRing.position.set(gateW - 0.19, gateH * 0.48 - 0.04, gateD * 0.5 + 0.026);
    doorOff.add(pullRing);
    ringGeo.dispose();

    // Mechanical Hinge Knuckles bridging stone pilaster to gate hinge stile
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.09, 8);
    for (const [hi, hy] of [[1, 0.34], [2, gateH - 0.32]]) {
        const knuckle = makeMesh(`cell_hinge_knuckle_${hi}`, knuckleGeo, matIron);
        knuckle.position.set(hingeX - 0.012, L.floorH + hy, hingeZ);
        animGroup.add(knuckle);
        makeStrutBetween(
            `cell_hinge_anchor_${hi}`,
            [hingeX - 0.09, L.floorH + hy, hingeZ],
            [hingeX + 0.01, L.floorH + hy, hingeZ],
            0.016,
            matIron,
            { embed: 0.018, parent: animGroup }
        );
    }
    knuckleGeo.dispose();

    // 4. Optional Dungeon Cell Fixtures (Torch Sconce, Cell Plaque, Shackle Chain, Stone Bench)
    if (hasCellFixtures) {
        // Left Pier Front: Forged Iron Torch Brazier Sconce
        const sconceX = -0.77;
        const sconceY = 1.66;
        const sconceZ = L.wallD * 0.5;
        const sconcePlate = makeMesh('cell_sconce_plate', makeRoundedBox(0.11, 0.24, 0.028, 0.008, 1, 2.5), matIron);
        sconcePlate.position.set(sconceX, sconceY, sconceZ + 0.008);
        animGroup.add(sconcePlate);

        makeStrutBetween(
            'cell_sconce_arm',
            [sconceX, sconceY - 0.05, sconceZ + 0.01],
            [sconceX, sconceY + 0.06, sconceZ + 0.16],
            [0.014, 0.018],
            matIron,
            { embed: 0.016, parent: animGroup }
        );

        const brazierCup = markNamedPart(makeMesh(
            'cell_sconce_brazier',
            makeRoundedBox(0.14, 0.11, 0.14, 0.016, { segments: 1, smoothness: 2.4, taper: 1.32, taperAnchor: 'bottom' }),
            matIron
        ));
        brazierCup.position.set(sconceX, sconceY + 0.11, sconceZ + 0.17);
        animGroup.add(brazierCup);

        const flameCore = makeMesh('cell_sconce_flame', makeFaceted(new THREE.OctahedronGeometry(0.062, 0)), matFlame, false);
        flameCore.position.set(sconceX, sconceY + 0.21, sconceZ + 0.17);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);

        // Right Pier Front: Iron Cell Number Plaque + Surface Decal
        const plaqueHost = markNamedPart(makeMesh(
            'cell_number_plaque',
            makeRoundedBox(0.24, 0.26, 0.026, 0.008, 1, 2.5),
            matIron
        ));
        plaqueHost.position.set(0.77, 1.68, L.wallD * 0.5 + 0.010);
        animGroup.add(plaqueHost);
        mountSurfaceDecal('cell_number_decal', plaqueHost, matPlaqueDecal, [0.21, 0.23], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        // Interior Rear Wall: Hanging Iron Wall Ring & Shackle Chain (visible in back_34 & top_down)
        const shackleX = 0.74;
        const shackleY = 1.34;
        const shackleZ = -(L.wallD * 0.5 + 0.012);
        const anchorPlate = makeMesh('cell_shackle_plate', makeRoundedBox(0.12, 0.12, 0.026, 0.008, 1, 2.5), matIron);
        anchorPlate.position.set(shackleX, shackleY, shackleZ);
        animGroup.add(anchorPlate);

        const linkGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 10);
        for (let li = 0; li < 4; li++) {
            const link = makeMesh(`cell_shackle_link_${li + 1}`, linkGeo, matIron);
            link.position.set(shackleX, shackleY - 0.045 - li * 0.048, shackleZ - 0.022);
            link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
            animGroup.add(link);
        }
        linkGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.048, 0.013, 6, 12);
        const cuff = makeMesh('cell_shackle_cuff', cuffGeo, matIron);
        cuff.position.set(shackleX, shackleY - 0.25, shackleZ - 0.022);
        cuff.rotation.x = Math.PI * 0.18;
        animGroup.add(cuff);
        cuffGeo.dispose();

        // Interior Cell Stone Bench with Timber Plank Seat (seated on cell floor)
        const benchZ = -(L.wallD * 0.5 + L.alcoveD * 0.62);
        const benchTop = markNamedPart(makeMesh(
            'cell_bench_plank',
            makeRoundedBox(1.18, 0.068, 0.34, 0.012, 1, smoothVal),
            matWood
        ));
        benchTop.position.set(0, L.floorH + 0.40, benchZ);
        animGroup.add(benchTop);

        const legGeo = makeRoundedBox(0.14, 0.38, 0.28, 0.012, 1, smoothVal);
        for (const [bi, bx] of [[1, -0.44], [2, 0.44]]) {
            const leg = makeMesh(`cell_bench_leg_${bi}`, legGeo, matTrim);
            leg.position.set(bx, L.floorH + 0.19, benchZ);
            animGroup.add(leg);
        }
        legGeo.dispose();
    }

    // 5. Standard Modular 2m Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.floorH, -(L.wallD * 0.5 + L.alcoveD * 0.48)], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0.77, 1.32, L.wallD * 0.5 + 0.01], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    if (pierLMesh) addAutoCollider(pierLMesh, { name: 'col_cell_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierRMesh) addAutoCollider(pierRMesh, { name: 'col_cell_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_cell_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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