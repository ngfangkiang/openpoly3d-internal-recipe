// Asset: dungeon_doorway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m arched stone dungeon doorway with hinged iron-bound oak door,
// recessed peep-grate, selectable crown trim, and optional wall torch sconces.

export const meta = {
    id: 'dungeon_doorway',
    name: 'Dungeon Doorway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_doorway', 'tiling_wall'],
    sceneTags: ['dungeon', 'doorway', 'archway', 'modular', 'gate', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_keep', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement_corbels', options: ['battlement_corbels', 'pointed_hood', 'plain_cornice'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Arched Doorway',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement_corbels', hasTorchSconces: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Passage',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain_cornice', hasTorchSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsidian Portal',
            values: { colorway: 'obsidian_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'pointed_hood', hasTorchSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'pointed_hood', hasTorchSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Gate',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'battlement_corbels', hasTorchSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_corridor_wall', 'dungeon_iron_portcullis', 'dungeon_corner_pillar', 'dungeon_stone_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_keep', 'mossy_catacomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement_corbels', 'pointed_hood', 'plain_cornice'], 'battlement_corbels');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTorchSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6C7582', trim: '#4B525F', wood: '#694428', iron: '#323842', brass: '#C89B48', flame: '#FF9E2C' },
        obsidian_keep: { stone: '#494E59', trim: '#323640', wood: '#4D3220', iron: '#262B33', brass: '#D4A24C', flame: '#FF6B35' },
        mossy_catacomb: { stone: '#606F64', trim: '#445148', wood: '#533B27', iron: '#2F363C', brass: '#B69550', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        sillH: 0.055,
        doorW: 1.06,
        doorHalfW: 0.53,
        doorH: 2.02,
        doorThick: 0.072,
        frameInset: 0.045,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_doorway_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_doorway_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_doorway_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_doorway_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_doorway_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_doorway_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matKeystoneRune = makeCanvasDecal('mat_keystone_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h - 48);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6D6B8';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('IX', w * 0.5, h - 62, w - 80);
    }, {
        size: 256, roughness: 0.46, metalness: 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.12,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_doorway_stone) matByName.mat_doorway_stone.color.set(p.stone);
        if (matByName.mat_doorway_trim) matByName.mat_doorway_trim.color.set(p.trim);
        if (matByName.mat_doorway_wood) matByName.mat_doorway_wood.color.set(p.wood);
        if (matByName.mat_doorway_iron) matByName.mat_doorway_iron.color.set(p.iron);
        if (matByName.mat_doorway_brass) matByName.mat_doorway_brass.color.set(p.brass);
        if (matByName.mat_doorway_flame) {
            matByName.mat_doorway_flame.color.set(f);
            setDayEmissive(matByName.mat_doorway_flame, f, 0.35);
            setNightEmissive(matByName.mat_doorway_flame, f, 1.6);
        }
        if (matByName.mat_keystone_rune) {
            setDayEmissive(matByName.mat_keystone_rune, f, 0.12);
            setNightEmissive(matByName.mat_keystone_rune, f, 0.75);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.048, 0.014, 2, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, L.doorH - 0.14, L.wallD + 0.06, 0.014, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.075, L.wallD + 0.088, 0.012, 1, L.smooth));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorHalfW + 0.068);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH - 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        const impostCap = makeMesh(`arch_impost_${tag}`, capGeo, matTrim);
        impostCap.position.set(pilasterX, L.doorH - 0.14 + 0.036, 0);
        animGroup.add(impostCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.076, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const threshold = markNamedPart(makeMesh('door_threshold', makeRoundedBox(L.doorW - 0.016, L.sillH, L.wallD + 0.056, 0.010, 1, L.smooth), matTrim));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    // Inner timber/iron doorstop frame inside the hollow passage
    const jambStopGeo = makeRoundedBox(L.frameInset, L.doorH - L.sillH, 0.11, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stop = makeMesh(`door_jamb_stop_${tag}`, jambStopGeo, matIron);
        stop.position.set(sgn * (L.doorHalfW - L.frameInset * 0.5 - 0.004), L.sillH + (L.doorH - L.sillH) * 0.5, -0.02);
        animGroup.add(stop);
    }
    jambStopGeo.dispose();

    const lintelStop = makeMesh('door_lintel_stop', makeRoundedBox(L.doorW - L.frameInset * 2 - 0.012, 0.055, 0.11, 0.008, 1, 2.5), matIron);
    lintelStop.position.set(0, L.doorH - 0.028, -0.02);
    animGroup.add(lintelStop);

    // Voussoir arch stones spanning the doorway on both front and back
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.088, 0.095], [0.088, 0.095], [0.068, -0.095], [-0.068, -0.095]],
        L.wallD + 0.072, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const archCenterY = L.doorH - 0.24;
    const rArch = L.doorHalfW + 0.06;
    const voussoirAngles = [-0.88, -0.58, -0.29, 0.29, 0.58, 0.88];
    for (let i = 0; i < voussoirAngles.length; i++) {
        const ang = voussoirAngles[i];
        const vStone = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, matTrim);
        vStone.position.set(Math.sin(ang) * rArch, archCenterY + Math.cos(ang) * 0.34, 0);
        vStone.rotation.z = -ang * 0.72;
        animGroup.add(vStone);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.135, 0.165], [0.135, 0.165], [0.092, -0.155], [-0.092, -0.155]],
        L.wallD + 0.105, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.11, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_rune_decal', keystone, matKeystoneRune, [0.16, 0.18], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Ashlar masonry relief blocks on both front (+Z) and back (-Z) piers
    const ashlarSpecs = [
        [-0.78, 0.84, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.79, 1.18, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.77, 1.62, L.wallD * 0.5 + 0.008, 0.20, 0.13],
        [0.77, 2.18, L.wallD * 0.5 + 0.008, 0.23, 0.14],
        [-0.78, 1.02, -L.wallD * 0.5 - 0.008, 0.23, 0.14],
        [0.78, 1.56, -L.wallD * 0.5 - 0.008, 0.21, 0.13],
        [-0.76, 2.08, -L.wallD * 0.5 - 0.008, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5), matTrim);
        block.position.set(ax, Math.min(ay, pierH - 0.16), az);
        animGroup.add(block);
    }

    // Structure knob: topTrimStyle variations (strictly inside |x| <= 0.985 m)
    if (topTrimStyle === 'battlement_corbels') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.055, 0.08], [0.055, 0.08], [0.036, -0.09], [-0.036, -0.09]],
            L.wallD + 0.10, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        for (const [ci, cx] of [-0.82, -0.42, 0, 0.42, 0.82].entries()) {
            const corbel = makeMesh(`cornice_corbel_${ci + 1}`, corbelGeo, matTrim);
            corbel.position.set(cx, L.wallH - L.corniceH - 0.07, 0);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.15, L.wallD + 0.04, 0.012, 1, 2.5));
        for (const [mi, mx] of [-0.74, 0, 0.74].entries()) {
            const merlon = makeMesh(`cornice_merlon_${mi + 1}`, merlonGeo, matTrim);
            merlon.position.set(mx, L.wallH + 0.068, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else if (topTrimStyle === 'pointed_hood') {
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.68, 0.0], [0.0, 0.34], [0.68, 0.0], [0.58, -0.075], [0.0, 0.22], [-0.58, -0.075]],
            L.wallD + 0.115, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const hood = markNamedPart(makeMesh('arch_pointed_hood', hoodGeo, matTrim));
        hood.position.set(0, L.doorH + 0.18, 0);
        animGroup.add(hood);
        hoodGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.22], [0.085, 0.06], [0.055, -0.04], [-0.055, -0.04], [-0.085, 0.06]],
            0.12, 0.010, { axis: 'z', cornerRadius: 0.008 }
        ));
        const finial = makeMesh('cornice_crest_finial', finialGeo, matBrass);
        finial.position.set(0, L.wallH + 0.03, 0);
        animGroup.add(finial);
        finialGeo.dispose();
    } else {
        const frieze = makeMesh('cornice_frieze_band', makeRoundedBox(1.96, 0.065, L.wallD + 0.032, 0.008, 1, 2.5), matTrim);
        frieze.position.set(0, L.wallH - L.corniceH - 0.038, 0);
        animGroup.add(frieze);
    }

    // Articulated Hinged Door Leaf (Zeroed Rest Pose + Offset Sink for openAmount)
    const leafW = L.doorW - L.frameInset * 2 - 0.02;
    const leafH = L.doorH - L.sillH - 0.065;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHalfW + L.frameInset + 0.01, L.sillH, L.wallD * 0.5 - 0.055], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const doorLeaf = markNamedPart(makeMesh('door_leaf_main', makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5), matWood));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5 + 0.006, 0);
    doorOff.add(doorLeaf);

    // Sculpted vertical timber planks & chamfered rails on front/back
    const battenGeo = makeRoundedBox(0.022, leafH - 0.08, L.doorThick + 0.014, 0.005, 1, 2.5);
    for (const [pi, px] of [0.22, 0.48, 0.74].entries()) {
        const batten = makeMesh(`door_plank_batten_${pi + 1}`, battenGeo, matWood);
        batten.position.set(leafW * px, leafH * 0.5 + 0.006, 0);
        doorOff.add(batten);
    }
    battenGeo.dispose();

    // Recessed barred peep-grate on upper door leaf
    const peepFrame = markNamedPart(makeMesh('door_peep_grate', makeRecessedPanel(0.28, 0.24, L.doorThick + 0.028, 0.036, 0.024, 0.006), matIron));
    peepFrame.position.set(leafW * 0.5, leafH * 0.76, 0);
    doorOff.add(peepFrame);

    const rBar = 0.008;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, 0.19, 8);
    for (const [bi, bx] of [-0.065, 0, 0.065].entries()) {
        const bar = makeMesh(`door_peep_bar_${bi + 1}`, barGeo, matIron);
        bar.position.set(leafW * 0.5 + bx, leafH * 0.76, L.doorThick * 0.5 + 0.002);
        doorOff.add(bar);
    }
    barGeo.dispose();

    // Heavy forged iron hinge straps, knuckles, and brass studs
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.90, 0.072, L.doorThick + 0.022, 0.008, 1, 2.7));
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.105, 10);
    const rRiv = 0.012;
    const rivetGeo = new THREE.CylinderGeometry(rRiv, rRiv, L.doorThick + 0.036, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const [si, sy] of [0.24, 1.02, 1.68].entries()) {
        const strap = makeMesh(`door_iron_strap_${si + 1}`, strapGeo, matIron);
        strap.position.set(leafW * 0.46, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si + 1}`, knuckleGeo, matIron);
        knuckle.position.set(0.0, sy, 0.012);
        doorOff.add(knuckle);

        for (const [ri, rx] of [0.16, 0.52, 0.82].entries()) {
            const stud = makeMesh(`door_strap_rivet_${si + 1}_${ri + 1}`, rivetGeo, matBrass);
            stud.position.set(leafW * rx, sy, 0);
            doorOff.add(stud);
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    // Wrought-iron pull rings & brass escutcheon plates on both front (+Z) and back (-Z)
    const rRing = 0.058;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012, 8, 16);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.020, 0.008, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const plate = makeMesh(`door_lock_plate_${fTag}`, plateGeo, matBrass);
        plate.position.set(leafW * 0.84, 0.90, zSgn * (L.doorThick * 0.5 + 0.006));
        doorOff.add(plate);

        const ring = markNamedPart(makeMesh(`door_pull_ring_${fTag}`, ringGeo, matIron));
        ring.position.set(leafW * 0.84, 0.85, zSgn * (L.doorThick * 0.5 + 0.028));
        doorOff.add(ring);
    }
    ringGeo.dispose();
    plateGeo.dispose();

    // Structure knob: optional iron wall torch sconces with watertight lathe brazier cups
    if (hasTorchSconces) {
        const cupGeo = makeLatheProfile([
            [0, -0.06], [0.024, -0.06], [0.032, -0.01], [0.068, 0.04],
            [0.072, 0.065], [0.054, 0.065], [0.044, 0.025], [0, 0.025]
        ], 12);
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.19, 0.036, 0.008, 1, 2.5));
        const armGeo = makeRoundedBox(0.032, 0.032, 0.14, 0.006, 1, 2.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.77;
            const sy = Math.min(1.86, pierH - 0.42);
            const wallFaceZ = L.wallD * 0.5;

            const plate = makeMesh(`sconce_plate_${tag}`, bracketGeo, matIron);
            plate.position.set(sx, sy, wallFaceZ + 0.014);
            animGroup.add(plate);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sy + 0.02, wallFaceZ + 0.08);
            animGroup.add(arm);

            const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass));
            cup.position.set(sx, sy + 0.09, wallFaceZ + 0.135);
            animGroup.add(cup);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.scale.set(0.82, 1.38, 0.82);
            flame.position.set(sx, sy + 0.175, wallFaceZ + 0.135);
            animGroup.add(flame);
        }
        cupGeo.dispose();
        bracketGeo.dispose();
        armGeo.dispose();
        flameGeo.dispose();
    }

    // Standard modular 2m sockets + over-arch prop mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.36, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Navigable hollow-passage colliders (left pier, right pier, header/cornice, moving door leaf)
    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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