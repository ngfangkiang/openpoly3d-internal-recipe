// Asset: modular_sandstone_wall_doorway | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_sandstone_wall_doorway',
    name: 'Modular Sandstone Wall Doorway',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_doorway', 'tiling_wall', 'walkthrough_arch'],
    sceneTags: ['sandstone', 'desert', 'wall', 'doorway', 'modular', 'architecture', 'ancient'],
    region: ['mena', 'mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_ochre', options: ['desert_ochre', 'rose_petra', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['flat_cornice', 'crenellated', 'stepped_parapet'] },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crenellated Desert Gate',
            values: { colorway: 'desert_ochre', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasLanternSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Doorway',
            values: { colorway: 'desert_ochre', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasLanternSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Rose Parapet',
            values: { colorway: 'rose_petra', accentColor: '', wallHeight: 3.4, topTrimStyle: 'stepped_parapet', hasLanternSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk',
            values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'stepped_parapet', hasLanternSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Limestone Citadel Arch',
            values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'crenellated', hasLanternSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_sandstone_wall_straight',
        'modular_sandstone_wall_window',
        'modular_sandstone_corner_pillar',
        'desert_bazaar_courtyard_arch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_ochre', 'rose_petra', 'weathered_limestone'], 'desert_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'crenellated', 'stepped_parapet'], 'crenellated');
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        desert_ochre: {
            stone: '#D6B17C', trim: '#AE8654', accentStone: '#8F6A40',
            wood: '#6E4627', woodDark: '#4D2F19', bronze: '#C49144',
            glass: '#FFD996', ember: '#FF9E2C'
        },
        rose_petra: {
            stone: '#C98A74', trim: '#9C6250', accentStone: '#7D4A3B',
            wood: '#5E3824', woodDark: '#3F2417', bronze: '#CCA052',
            glass: '#FFE0A3', ember: '#FF8C3B'
        },
        weathered_limestone: {
            stone: '#C8C1AE', trim: '#9B9482', accentStone: '#7B7566',
            wood: '#6A4D35', woodDark: '#4A3423', bronze: '#B58D4A',
            glass: '#B8ECFF', ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_ochre;
    const emberHex = resolveHex(accentColor, pal.ember);

    const wallH = wallHeight;
    const corniceH = 0.22;
    const doorW = 1.06;
    const doorH = 2.02;
    const wallW = 2.0;
    const wallD = 0.34;
    const L = strictLayout({
        wallW,
        wallH,
        wallD,
        dadoH: 0.44,
        corniceH,
        doorW,
        doorH,
        pierW: (wallW - doorW) * 0.5,
        headerH: wallH - corniceH - doorH,
        thresholdH: 0.055,
        doorThick: 0.068,
        jambW: 0.135,
        lintelH: 0.15,
        sconceY: 1.74,
        sconceX: 0.76
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matStone = makeMat('mat_sandstone_main', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sandstone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.73, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_cedar_frame', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBronze = makeMat('mat_aged_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmber = makeMat('mat_lantern_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalLintel = makeCanvasDecal('decal_sandstone_lintel', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.accentStone, accentColor: pal.bronze, transparentBg: true
        });
    }, { width: 512, height: 128, roughness: 0.86, metalness: 0.04, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_ochre;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_sandstone_main) matByName.mat_sandstone_main.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
        if (matByName.mat_cedar_frame) matByName.mat_cedar_frame.color.set(p.woodDark);
        if (matByName.mat_aged_bronze) matByName.mat_aged_bronze.color.set(p.bronze);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_ember) {
            matByName.mat_lantern_ember.color.set(eHex);
            setDayEmissive(matByName.mat_lantern_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_lantern_ember, eHex, 1.55);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoW = L.pierW - 0.012;
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.044, 0.014, 1, smooth));
    const stringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, 0.085, L.wallD + 0.036, 0.01, 1, smooth));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.06, L.wallD + 0.056, 0.016, 2, smooth));

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier; else pierR = pier;

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const stringCourse = makeMesh(`wall_stringcourse_${tag}`, stringGeo, matTrim);
        stringCourse.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.004), 1.48, 0);
        animGroup.add(stringCourse);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + L.jambW * 0.5 - 0.006), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(jamb);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    stringGeo.dispose();
    jambGeo.dispose();

    const thresholdMesh = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, L.thresholdH, L.wallD + 0.064, 0.012, 1, smooth)),
        matTrim
    ));
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelMesh = markNamedPart(makeMesh(
        'door_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.jambW * 2 + 0.06, L.lintelH, L.wallD + 0.078, 0.016, 2, smooth)),
        matTrim
    ));
    lintelMesh.position.set(0, L.doorH + L.lintelH * 0.5 + 0.01, 0);
    animGroup.add(lintelMesh);

    mountSurfaceDecal('lintel_motif_front', lintelMesh, decalLintel, [L.doorW * 0.92, L.lintelH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('lintel_motif_back', lintelMesh, decalLintel, [L.doorW * 0.92, L.lintelH * 0.72], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.135], [0.13, 0.135], [0.085, -0.135], [-0.085, -0.135]],
        L.wallD + 0.105, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('door_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + L.lintelH * 0.5 + 0.03, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const corbelPts = [[-0.08, 0.09], [0.08, 0.09], [0.08, -0.09], [-0.02, -0.09], [-0.08, -0.01]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.wallD + 0.036, 0.01, { axis: 'z', cornerRadius: 0.01 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`door_corbel_${tag}`, corbelGeo, matTrim);
        corbel.position.set(sgn * (L.doorW * 0.5 - 0.06), L.doorH - 0.08, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.082, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = makeRoundedBox(0.11, 0.065, L.wallD + 0.056, 0.008, 1, smooth);
    const dentilXs = [-0.82, -0.50, -0.18, 0.18, 0.50, 0.82];
    for (let i = 0; i < dentilXs.length; i++) {
        const dMesh = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matTrim);
        dMesh.position.set(dentilXs[i], L.wallH - L.corniceH - 0.028, 0);
        animGroup.add(dMesh);
    }
    dentilGeo.dispose();

    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, L.wallD + 0.04, 0.016, 2, smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.055, L.wallD + 0.072, 0.012, 1, smooth));
        for (const [idx, mx] of [-0.68, 0, 0.68].entries()) {
            const m = markNamedPart(makeMesh(`parapet_merlon_${idx + 1}`, merlonGeo, matStone));
            m.position.set(mx, L.wallH + 0.115, 0);
            const cap = makeMesh(`parapet_merlon_cap_${idx + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.wallH + 0.255, 0);
            animGroup.add(m, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'stepped_parapet') {
        const tier1 = markNamedPart(makeMesh('parapet_step_tier_1', bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.14, L.wallD + 0.036, 0.014, 1, smooth)), matStone));
        tier1.position.set(0, L.wallH + 0.065, 0);
        const tier2 = markNamedPart(makeMesh('parapet_step_tier_2', bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.14, L.wallD + 0.016, 0.014, 1, smooth)), matTrim));
        tier2.position.set(0, L.wallH + 0.195, 0);
        const crestCap = makeMesh('parapet_step_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.09, L.wallD + 0.032, 0.012, 1, smooth)), matTrim);
        crestCap.position.set(0, L.wallH + 0.30, 0);
        animGroup.add(tier1, tier2, crestCap);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.065, 0], [0.07, 0.03], [0.048, 0.06], [0.055, 0.11], [0.025, 0.17], [0, 0.21]
        ], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finial = makeMesh(`parapet_finial_${tag}`, finialGeo, matTrim);
            finial.position.set(sgn * 0.86, L.wallH - 0.005, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    } else {
        const coping = markNamedPart(makeMesh('parapet_flat_coping', bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.065, L.wallD + 0.048, 0.012, 1, smooth)), matTrim));
        coping.position.set(0, L.wallH + 0.028, 0);
        animGroup.add(coping);
    }

    const ashlarSpecs = [
        [-0.79, 0.88, L.wallD * 0.5 + 0.008, 0.25, 0.13],
        [0.77, 1.18, L.wallD * 0.5 + 0.009, 0.23, 0.14],
        [-0.76, 2.08, L.wallD * 0.5 + 0.008, 0.22, 0.12],
        [0.78, 0.94, -(L.wallD * 0.5 + 0.008), 0.24, 0.13],
        [-0.77, 1.84, -(L.wallD * 0.5 + 0.009), 0.25, 0.14],
        [0.76, 2.22, -(L.wallD * 0.5 + 0.008), 0.21, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.008, 1, smooth);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
        -L.doorW * 0.5 + 0.032, L.thresholdH, L.wallD * 0.5 - 0.055
    ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.068;
    const leafH = L.doorH - L.thresholdH - 0.025;
    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_main',
        makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, smooth),
        matWood
    ));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5, 0);
    doorOff.add(doorLeaf);

    const panelGeo = makeRecessedPanel(leafW * 0.78, leafH * 0.34, 0.022, 0.048, 0.014, 0.006);
    for (const [zi, zSgn] of [1, -1].entries()) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const [pi, py] of [leafH * 0.28, leafH * 0.72].entries()) {
            const panel = makeMesh(`door_panel_${zTag}_${pi + 1}`, panelGeo, matWoodDark);
            panel.position.set(leafW * 0.5, py, zSgn * (L.doorThick * 0.5 + 0.004));
            if (zSgn < 0) panel.rotation.y = Math.PI;
            doorOff.add(panel);
        }
    }
    panelGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.90, 0.072, L.doorThick + 0.022, 0.008, 1, 2.6));
    const studGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.008], [0.011, 0.015], [0, 0.018]], 8);
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8);
    for (const [bi, by] of [leafH * 0.21, leafH * 0.79].entries()) {
        const strap = markNamedPart(makeMesh(`door_bronze_strap_${bi + 1}`, strapGeo, matBronze));
        strap.position.set(leafW * 0.5, by, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${bi + 1}`, knuckleGeo, matBronze);
        knuckle.position.set(0.0, by, 0.012);
        doorOff.add(knuckle);

        for (const [si, sx] of [0.16, 0.50, 0.84].entries()) {
            for (const zSgn of [1, -1]) {
                const stud = makeMesh(`door_stud_${bi + 1}_${si + 1}_${zSgn > 0 ? 'f' : 'b'}`, studGeo, matBronze);
                stud.position.set(leafW * sx, by, zSgn * (L.doorThick * 0.5 + 0.011));
                stud.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                doorOff.add(stud);
            }
        }
    }
    strapGeo.dispose();
    studGeo.dispose();
    knuckleGeo.dispose();

    const escutcheonGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.048, 0.012], [0.028, 0.022], [0, 0.024]], 10);
    const ringGeo = new THREE.TorusGeometry(0.054, 0.012, 6, 14);
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const esc = makeMesh(`door_ring_plate_${zTag}`, escutcheonGeo, matBronze);
        esc.position.set(leafW * 0.83, leafH * 0.50, zSgn * (L.doorThick * 0.5 + 0.002));
        esc.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const ring = markNamedPart(makeMesh(`door_ring_pull_${zTag}`, ringGeo, matBronze));
        ring.position.set(leafW * 0.83, leafH * 0.47, zSgn * (L.doorThick * 0.5 + 0.026));
        doorOff.add(esc, ring);
    }
    escutcheonGeo.dispose();
    ringGeo.dispose();

    if (hasLanternSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.18, 0.032, 0.01, 1, smooth));
        const capGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.068, 0.022], [0.046, 0.055], [0.022, 0.088], [0, 0.115]
        ], 8);
        const baseGeo = makeLatheProfile([
            [0, 0], [0.018, 0.022], [0.052, 0.05], [0.064, 0.068], [0, 0.068]
        ], 8);
        const glassGeo = new THREE.CylinderGeometry(0.054, 0.046, 0.135, 6);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.sconceX;
            const sy = L.sconceY;
            const zWall = L.wallD * 0.5;
            const zLantern = zWall + 0.135;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matBronze));
            plate.position.set(sx, sy, zWall + 0.012);
            animGroup.add(plate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sy + 0.055, zWall], [sx, sy + 0.085, zLantern], 0.013, matBronze, {
                embed: 0.018, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(`sconce_brace_${tag}`, [sx, sy - 0.055, zWall], [sx, sy + 0.065, zLantern - 0.02], 0.010, matBronze, {
                embed: 0.015, radialSeg: 8, parent: animGroup
            });

            const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matBronze);
            cap.position.set(sx, sy + 0.018, zLantern);
            const base = makeMesh(`sconce_base_${tag}`, baseGeo, matBronze);
            base.position.set(sx, sy - 0.18, zLantern);
            const glass = makeMesh(`sconce_glass_${tag}`, glassGeo, matGlass, false);
            glass.position.set(sx, sy - 0.045, zLantern);
            const ember = markNamedPart(makeMesh(`sconce_ember_${tag}`, emberGeo, matEmber, false));
            ember.position.set(sx, sy - 0.045, zLantern);

            animGroup.add(cap, base, glass, ember);
        }
        plateGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + L.lintelH + 0.18, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });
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