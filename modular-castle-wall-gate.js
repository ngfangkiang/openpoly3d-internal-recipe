// Asset: modular_castle_wall_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked

export const meta = {
    id: 'modular_castle_wall_gate',
    name: 'Modular Castle Wall Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'sliding_portcullis', 'tiling_wall'],
    sceneTags: ['castle', 'wall', 'gate', 'modular', 'medieval', 'dungeon', 'arch', 'portcullis'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_granite', options: ['royal_granite', 'obsidian_citadel', 'sunlit_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'machicolation', 'flat_coping'] },
        hasPortcullisAndBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Keep Gate',
            values: { colorway: 'royal_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasPortcullisAndBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Curtain Gate',
            values: { colorway: 'royal_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasPortcullisAndBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Citadel Gate',
            values: { colorway: 'sunlit_limestone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'machicolation', hasPortcullisAndBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Watch Gate',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'machicolation', hasPortcullisAndBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunlit Open Battlement',
            values: { colorway: 'sunlit_limestone', accentColor: '#D4A24C', wallHeight: 3.2, topTrimStyle: 'battlement', hasPortcullisAndBraziers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_castle_wall_straight', 'modular_castle_corner_tower', 'modular_castle_wall_stairs', 'castle_iron_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_granite', 'obsidian_citadel', 'sunlit_limestone'], 'royal_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'machicolation', 'flat_coping'], 'battlement');
    const hasPortcullisAndBraziers = options.hasPortcullisAndBraziers !== undefined ? Boolean(options.hasPortcullisAndBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasPortcullisAndBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_granite: {
            stone: '#7A828E', trim: '#545B66', darkStone: '#434A54',
            wood: '#7A5230', iron: '#353C45', brass: '#D4A24C',
            banner: '#2F6FD6', flame: '#FF9E2C'
        },
        obsidian_citadel: {
            stone: '#4F5560', trim: '#383E48', darkStone: '#2B3038',
            wood: '#543722', iron: '#2A2F37', brass: '#C99642',
            banner: '#C93B4B', flame: '#FF7A2F'
        },
        sunlit_limestone: {
            stone: '#C6B18F', trim: '#9B8666', darkStone: '#78664C',
            wood: '#855834', iron: '#3A4048', brass: '#D9AA4E',
            banner: '#3B8C5A', flame: '#FFB340'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_granite;
    const accentHex = resolveHex(accentColor, pal.flame);
    const crestAccentHex = resolveHex(accentColor, pal.brass);

    const merlonH = topTrimStyle === 'flat_coping' ? 0.0 : 0.28;
    const corniceH = topTrimStyle === 'flat_coping' ? 0.22 : 0.18;
    const doorH = 1.92;
    const pierH = wallHeight - corniceH - merlonH;
    const headerH = pierH - doorH;
    const portcullisLift = Math.min(0.58, Math.max(0.24, pierH - doorH + 0.18));

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH,
        merlonH,
        pierH,
        doorW: 1.12,
        doorH,
        headerH,
        sidePierW: (2.0 - 1.12) * 0.5,
        thresholdH: 0.06,
        leafW: (1.12 - 0.10) * 0.5,
        leafThick: 0.064,
        portcullisH: 0.76,
        portcullisLift,
        walkwayY: pierH - 0.12
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_castle_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_castle_flame', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.30,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_castle_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: crestAccentHex,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.12, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_dark_stone) matByName.mat_castle_dark_stone.color.set(p.darkStone);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_flame) {
            matByName.mat_castle_flame.color.set(f);
            setDayEmissive(matByName.mat_castle_flame, f, 0.30);
            setNightEmissive(matByName.mat_castle_flame, f, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 2, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 2, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, L.wallD + 0.084, 0.012, 1, smooth));
    const pierMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sgn * (L.doorW * 0.5 + 0.065), L.doorH + 0.08, 0);
        animGroup.add(cap);

        const rearLock = makeMesh(`rear_lock_bracket_${tag}`, makeRoundedBox(0.07, 0.14, 0.08, 0.01, 1, 2.4), matIron);
        rearLock.position.set(sgn * (L.doorW * 0.5 + 0.06), 1.02, -(L.wallD * 0.5 + 0.03));
        animGroup.add(rearLock);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const thresholdMesh = makeMesh(
        'gate_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.016, L.thresholdH, L.wallD + 0.05, 0.010, 1, smooth)),
        matDarkStone
    );
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    const lintelArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.62, -0.02], [-0.56, 0.14], [0.56, 0.14], [0.62, -0.02], [0.46, -0.02], [0.42, 0.06], [-0.42, 0.06], [-0.46, -0.02]],
        L.wallD + 0.068, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const lintelArch = markNamedPart(makeMesh('wall_arch_surround', lintelArchGeo, matTrim));
    lintelArch.position.set(0, L.doorH - 0.02, 0);
    animGroup.add(lintelArch);
    lintelArchGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.09, -0.13], [-0.09, -0.13]],
        L.wallD + 0.092, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const crestPlaque = makeMesh(
        'gate_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.32, 0.032, 0.010, 1, 2.4)),
        matDarkStone
    );
    crestPlaque.position.set(0, Math.min(L.doorH + 0.10, L.pierH - 0.17), L.wallD * 0.5 + 0.052);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('gate_crest_decal', crestPlaque, matCrestDecal, [0.23, 0.27], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.pierH + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const walkwayDeck = markNamedPart(makeMesh(
        'wall_walkway_deck',
        makeRoundedBox(L.wallW, 0.11, 0.24, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkStone
    ));
    walkwayDeck.position.set(0, L.walkwayY, -(L.wallD * 0.5 + 0.11));
    animGroup.add(walkwayDeck);

    const rearCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.10], [0.08, 0.10], [0.08, -0.02], [-0.04, -0.14], [-0.08, -0.14]],
        0.10, 0.008, { axis: 'x', cornerRadius: 0.008 }
    ));
    for (const [ci, cx] of [-0.72, 0.0, 0.72].entries()) {
        const rc = makeMesh(`rear_walkway_corbel_${ci + 1}`, rearCorbelGeo, matTrim);
        rc.position.set(cx, L.walkwayY - 0.13, -(L.wallD * 0.5 + 0.09));
        animGroup.add(rc);
    }
    rearCorbelGeo.dispose();

    if (topTrimStyle === 'battlement' || topTrimStyle === 'machicolation') {
        const merlonPositions = [-0.70, 0.0, 0.70];
        const merlonW = 0.46;
        const merlonD = topTrimStyle === 'machicolation' ? L.wallD + 0.12 : L.wallD + 0.02;
        const merlonZ = topTrimStyle === 'machicolation' ? 0.03 : 0.0;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH - 0.05, merlonD, 0.014, 1, smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.04, 0.056, merlonD + 0.04, 0.010, 1, smooth));
        for (const [mi, mx] of merlonPositions.entries()) {
            const m = markNamedPart(makeMesh(`battlement_merlon_${mi + 1}`, merlonGeo, matStone));
            m.position.set(mx, L.pierH + L.corniceH + (L.merlonH - 0.05) * 0.5, merlonZ);
            animGroup.add(m);
            const mc = makeMesh(`battlement_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mc.position.set(mx, L.wallH - 0.028, merlonZ);
            animGroup.add(mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        if (topTrimStyle === 'machicolation') {
            const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.18, 0.13, 0.010, 1, smooth));
            for (const [ci, cx] of [-0.82, -0.32, 0.32, 0.82].entries()) {
                const corb = makeMesh(`machicolation_corbel_${ci + 1}`, corbelGeo, matTrim);
                corb.position.set(cx, L.pierH - 0.07, L.wallD * 0.5 + 0.04);
                animGroup.add(corb);
            }
            corbelGeo.dispose();
        }
    } else {
        const copingCap = markNamedPart(makeMesh(
            'wall_flat_coping_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.06, L.wallD + 0.02, 0.012, 1, smooth)),
            matDarkStone
        ));
        copingCap.position.set(0, L.wallH - 0.03, 0);
        animGroup.add(copingCap);
    }

    const ashlarSpecs = [
        [-0.80, 0.86, L.wallD * 0.5 + 0.008],
        [0.80, 1.24, L.wallD * 0.5 + 0.008],
        [-0.78, 1.78, L.wallD * 0.5 + 0.008],
        [0.78, 0.78, -(L.wallD * 0.5 + 0.008)],
        [-0.79, 1.46, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.020, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - L.thresholdH, L.wallD - 0.06, 0.055, 0.20, 0.008),
        matDarkStone
    ));
    vestibule.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, -0.03);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorLeafH = L.doorH - L.thresholdH - 0.04;
    const doorBaseY = L.thresholdH + 0.01;
    const leafGeo = makeRoundedBox(L.leafW, doorLeafH, L.leafThick, 0.012, 2, 2.5);
    const plankGeo = makeRoundedBox(0.022, doorLeafH - 0.08, L.leafThick + 0.010, 0.004, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.88, 0.066, L.leafThick + 0.022, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8);
    const rivetGeo = new THREE.SphereGeometry(0.013, 6, 5);
    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);

    const doorOffsets = {};
    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const hingeX = isLeft ? (L.doorW * 0.5 - 0.04) : (-L.doorW * 0.5 + 0.04);
        const dirInwardX = isLeft ? -1 : 1;
        const openAngleY = isLeft ? (openAmount * 1.48) : (-openAmount * 1.48);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorBaseY, L.wallD * 0.5 - 0.035], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 110] : [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngleY, 0] });
        doorOffsets[side] = doorOff;

        const leafCenterX = dirInwardX * (L.leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`gate_door_leaf_${side}`, leafGeo, matWood));
        leaf.position.set(leafCenterX, doorLeafH * 0.5, 0);
        doorOff.add(leaf);

        for (const [pi, pxFrac] of [0.28, 0.56, 0.82].entries()) {
            const plank = makeMesh(`gate_plank_${side}_${pi + 1}`, plankGeo, matWood);
            plank.position.set(dirInwardX * (L.leafW * pxFrac), doorLeafH * 0.5, 0);
            doorOff.add(plank);
        }

        for (const [si, sy] of [0.36, 1.42].entries()) {
            const strap = makeMesh(`gate_iron_strap_${side}_${si + 1}`, strapGeo, matIron);
            strap.position.set(dirInwardX * (L.leafW * 0.46), sy, 0);
            doorOff.add(strap);

            const knuckle = makeMesh(`gate_hinge_knuckle_${side}_${si + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, sy, 0.012);
            doorOff.add(knuckle);

            for (const [ri, rxFrac] of [0.22, 0.52, 0.78].entries()) {
                const rivet = makeMesh(`gate_rivet_${side}_${si + 1}_${ri + 1}`, rivetGeo, matBrass);
                rivet.position.set(dirInwardX * (L.leafW * rxFrac), sy, L.leafThick * 0.5 + 0.012);
                doorOff.add(rivet);
            }
        }

        const ringPlate = makeMesh(`gate_ring_plate_${side}`, makeRoundedBox(0.075, 0.075, 0.020, 0.008, 1, 2.5), matBrass);
        ringPlate.position.set(dirInwardX * (L.leafW * 0.80), 0.90, L.leafThick * 0.5 + 0.006);
        doorOff.add(ringPlate);

        const handleRing = makeMesh(`gate_handle_ring_${side}`, ringGeo, matIron);
        handleRing.position.set(dirInwardX * (L.leafW * 0.80), 0.86, L.leafThick * 0.5 + 0.026);
        doorOff.add(handleRing);
    }
    leafGeo.dispose();
    plankGeo.dispose();
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();

    if (hasPortcullisAndBraziers) {
        const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.doorH - L.portcullisH, L.wallD * 0.5 - 0.11], {
            role: 'portcullis_slide', kind: 'prismatic_slide', axes: ['y'],
            slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.portcullisLift] }, defaultOpenRatio: openAmount
        }));
        const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
            rot: [0, 0, 0],
            pos: [0, openAmount * L.portcullisLift, 0]
        });

        const vBarGeo = makeRoundedBox(0.032, L.portcullisH, 0.032, 0.006, 1, 2.4);
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.024, 0.09, 4));
        const barXs = [-0.42, -0.21, 0.0, 0.21, 0.42];
        for (const [bi, bx] of barXs.entries()) {
            const vBar = makeMesh(`portcullis_vbar_${bi + 1}`, vBarGeo, matIron);
            vBar.position.set(bx, L.portcullisH * 0.5, 0);
            portcullisOff.add(vBar);

            const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matIron);
            spike.rotation.x = Math.PI;
            spike.position.set(bx, -0.035, 0);
            portcullisOff.add(spike);
        }
        vBarGeo.dispose();
        spikeGeo.dispose();

        const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.14, 0.036, 0.024, 0.006, 1, 2.4));
        for (const [hi, hy] of [0.12, 0.40, 0.68].entries()) {
            const hBar = makeMesh(`portcullis_hbar_${hi + 1}`, hBarGeo, matIron);
            hBar.position.set(0, hy, 0.016);
            portcullisOff.add(hBar);
        }
        hBarGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0.0, 0.0], [0.035, 0.0], [0.055, 0.04], [0.088, 0.11], [0.095, 0.14], [0.072, 0.14], [0.0, 0.09]
        ], 10);
        const bracketGeo = makeRoundedBox(0.065, 0.20, 0.13, 0.010, 1, 2.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const innerFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const bz = L.wallD * 0.5 + 0.055;

            const bracket = makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(bx, 1.56, bz);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, 1.62, bz + 0.05);
            animGroup.add(bowl);

            const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(bx, 1.79, bz + 0.05);
            flame.scale.set(0.95, 1.35, 0.95);
            animGroup.add(flame);

            const innerFlame = makeMesh(`brazier_flame_tip_${tag}`, innerFlameGeo, matFlame, false);
            innerFlame.position.set(bx + sgn * 0.012, 1.87, bz + 0.05);
            innerFlame.scale.set(0.8, 1.25, 0.8);
            animGroup.add(innerFlame);
        }
        bowlGeo.dispose();
        bracketGeo.dispose();
        flameGeo.dispose();
        innerFlameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount_l', animGroup, [0.78, 1.85, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount_r', animGroup, [-0.78, 1.85, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOffsets.l, { name: 'col_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
    addAutoCollider(doorOffsets.r, { name: 'col_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });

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