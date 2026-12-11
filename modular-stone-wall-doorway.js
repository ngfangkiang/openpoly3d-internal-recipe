// Asset: modular_stone_wall_doorway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: hinge_mechanism (door_l_pivot)
// 3-Tier Stone Architecture (Dado-Shaft-Cornice/Battlement) + Hollow Archway + Articulated Iron-Bound Door

export const meta = {
    id: 'modular_stone_wall_doorway',
    name: 'Modular Stone Wall Doorway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'wall', 'doorway', 'arch', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keep_granite', options: ['keep_granite', 'sandstone_citadel', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'cornice', 'beveled_cap'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Keep Granite Battlement',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasTorchSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Arch',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beveled_cap', hasTorchSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Gatehouse',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement', hasTorchSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'keep_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cornice', hasTorchSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Crypt Cornice',
            values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'cornice', hasTorchSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_stone_wall_plain',
        'modular_stone_wall_corner',
        'modular_stone_wall_window',
        'modular_stone_floor_tile'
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
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_granite', 'sandstone_citadel', 'mossy_crypt'], 'keep_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'cornice', 'beveled_cap'], 'battlement');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTorchSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        keep_granite: { stone: '#737B88', trim: '#4F5663', darkStone: '#3E444F', wood: '#6B4628', woodDark: '#4D311B', iron: '#343A44', brass: '#D4A24C', flame: '#FF9E2C' },
        sandstone_citadel: { stone: '#C6AA80', trim: '#947A56', darkStone: '#6E5A3E', wood: '#7D512C', woodDark: '#59371C', iron: '#3B3F47', brass: '#D9AA52', flame: '#FF9E2C' },
        mossy_crypt: { stone: '#5F6E65', trim: '#445149', darkStone: '#333D37', wood: '#523C2B', woodDark: '#3B2A1E', iron: '#2E343B', brass: '#B89B5E', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        topBandH: 0.20,
        merlonH: 0.24,
        doorW: 1.06,
        doorH: 2.02,
        threshH: 0.04,
        sidePierW: (2.0 - 1.06) * 0.5,
        leafW: 1.06 - 0.08,
        leafH: 2.02 - 0.06,
        leafD: 0.068,
        sconceX: 0.75,
        sconceY: 1.68,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const bodyTopY = topTrimStyle === 'battlement' ? L.wallH - L.merlonH - L.topBandH : L.wallH - L.topBandH;
    const headerH = Math.max(0.24, bodyTopY - L.doorH);

    const matStone = makeMat('mat_stone_main', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_stone_recess', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_door_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_keystone_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.darkStone,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.42, metalness: 0.35, transparent: true, alphaTest: 0.3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stone_main) matByName.mat_stone_main.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_stone_recess) matByName.mat_stone_recess.color.set(p.darkStone);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_door_wood_dark) matByName.mat_door_wood_dark.color.set(p.woodDark);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_sconce_flame) {
            matByName.mat_sconce_flame.color.set(f);
            setDayEmissive(matByName.mat_sconce_flame, f, 0.35);
            setNightEmissive(matByName.mat_sconce_flame, f, 1.55);
        }
    });

    // --- 1. Primary Structural Wall Piers & Header (Strict 2.000m Flat X-Mating) ---
    const pierGeo = makeRoundedBox(L.sidePierW, bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.012, 1, L.smooth));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, L.smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, L.wallD + 0.076, 0.012, 1, L.smooth));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, bodyTopY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.065);
        const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`door_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(pilasterX, L.doorH + 0.06, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    const headerGeo = makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    // --- 2. Hollow Doorway Threshold, Inner Jamb Liners & Carved Arch Voussoirs ---
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.threshH, L.wallD + 0.064, 0.010, 1, L.smooth));
    const threshold = markNamedPart(makeMesh('door_threshold', threshGeo, matTrim));
    threshold.position.set(0, L.threshH * 0.5, 0);
    animGroup.add(threshold);
    threshGeo.dispose();

    const jambLinerGeo = makeRoundedBox(0.036, L.doorH - L.threshH - 0.036, L.wallD - 0.024, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const liner = makeMesh(`door_jamb_liner_${tag}`, jambLinerGeo, matDarkStone);
        liner.position.set(sgn * (L.doorW * 0.5 - 0.018), L.threshH + (L.doorH - L.threshH - 0.036) * 0.5, 0);
        liner.userData.aoOccluder = false;
        animGroup.add(liner);
    }
    jambLinerGeo.dispose();

    const soffitGeo = makeRoundedBox(L.doorW - 0.008, 0.036, L.wallD - 0.024, 0.008, 1, L.smooth);
    const soffit = makeMesh('door_soffit_lintel', soffitGeo, matDarkStone);
    soffit.position.set(0, L.doorH - 0.018, 0);
    soffit.userData.aoOccluder = false;
    animGroup.add(soffit);
    soffitGeo.dispose();

    const lintelBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.12, 0.14, L.wallD + 0.068, 0.014, 1, L.smooth));
    const lintelBeam = markNamedPart(makeMesh('door_arch_lintel', lintelBeamGeo, matTrim));
    lintelBeam.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelBeam);
    lintelBeamGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.11], [0.085, 0.11], [0.068, -0.09], [-0.068, -0.09]],
        L.wallD + 0.084, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const voussoirSpec = [
        [-0.36, L.doorH + 0.09, 0.16],
        [-0.19, L.doorH + 0.14, 0.08],
        [0.19, L.doorH + 0.14, -0.08],
        [0.36, L.doorH + 0.09, -0.16]
    ];
    for (let i = 0; i < voussoirSpec.length; i++) {
        const vMesh = makeMesh(`door_voussoir_${i + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(voussoirSpec[i][0], voussoirSpec[i][1], 0);
        vMesh.rotation.z = voussoirSpec[i][2];
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.16], [0.125, 0.16], [0.085, -0.13], [-0.085, -0.13]],
        L.wallD + 0.104, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.15, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_decal', keystone, matCrestDecal, [0.14, 0.14], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (headerH >= 0.48) {
        const nicheW = 0.66;
        const nicheH = Math.min(0.24, headerH - 0.30);
        const niche = makeMesh('header_relief_niche', makeRecessedPanel(nicheW, nicheH, 0.048, 0.035, 0.032, 0.008), matTrim);
        niche.position.set(0, L.doorH + headerH - nicheH * 0.5 - 0.06, L.wallD * 0.5 + 0.012);
        animGroup.add(niche);
    }

    // --- 3. Top Tier Structure (Battlement / Cornice / Beveled Cap — Strictly Clamped <= 2.000m) ---
    const topBandGeo = makeRoundedBox(L.wallW, L.topBandH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const topBand = markNamedPart(makeMesh('wall_top_band', topBandGeo, matTrim));
    topBand.position.set(0, bodyTopY + L.topBandH * 0.5, 0);
    animGroup.add(topBand);
    topBandGeo.dispose();

    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.merlonH - 0.04, L.wallD + 0.04, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.35, 0.05, L.wallD + 0.072, 0.010, 1, L.smooth));
        const merlonXs = [-0.74, -0.25, 0.25, 0.74];
        for (let i = 0; i < merlonXs.length; i++) {
            const mBase = makeMesh(`wall_merlon_${i + 1}`, merlonGeo, matStone);
            mBase.position.set(merlonXs[i], bodyTopY + L.topBandH + (L.merlonH - 0.04) * 0.5, 0);
            const mCap = makeMesh(`wall_merlon_cap_${i + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(merlonXs[i], L.wallH - 0.025, 0);
            animGroup.add(mBase, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, L.wallD + 0.096, 0.008, 1, L.smooth));
        const dentilXs = [-0.82, -0.49, -0.16, 0.16, 0.49, 0.82];
        for (let i = 0; i < dentilXs.length; i++) {
            const dMesh = makeMesh(`wall_cornice_dentil_${i + 1}`, dentilGeo, matTrim);
            dMesh.position.set(dentilXs[i], bodyTopY - 0.036, 0);
            animGroup.add(dMesh);
        }
        dentilGeo.dispose();
    } else {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.045, L.wallD + 0.084, 0.008, 1, 2.6));
        for (const [ci, cx] of [-0.62, 0, 0.62].entries()) {
            const cMesh = makeMesh(`wall_cap_clamp_${ci + 1}`, clampGeo, matIron);
            cMesh.position.set(cx, L.wallH - 0.016, 0);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();
    }

    // --- 4. Anti-Tiling Ashlar Relief Stones & Back-Face Iron Tie Plates ---
    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.006, 0.22, 0.13],
        [0.76, 1.24, L.wallD * 0.5 + 0.006, 0.20, 0.14],
        [-0.75, 2.08, L.wallD * 0.5 + 0.006, 0.24, 0.13],
        [0.77, 2.18, L.wallD * 0.5 + 0.006, 0.21, 0.12],
        [-0.77, 1.06, -L.wallD * 0.5 - 0.006, 0.23, 0.14],
        [0.76, 1.54, -L.wallD * 0.5 - 0.006, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 > bodyTopY - 0.06) continue;
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.024, 0.008, 1, 2.5));
    const tieBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.036, 6);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ty = Math.min(bodyTopY - 0.24, 2.26);
        const tPlate = makeMesh(`back_tie_plate_${tag}`, tiePlateGeo, matIron);
        tPlate.position.set(sgn * 0.76, ty, -L.wallD * 0.5 - 0.006);
        tPlate.rotation.z = Math.PI * 0.25;
        const tBolt = makeMesh(`back_tie_bolt_${tag}`, tieBoltGeo, matBrass);
        tBolt.position.set(sgn * 0.76, ty, -L.wallD * 0.5 - 0.014);
        animGroup.add(tPlate, tBolt);
    }
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    // --- 5. Articulated Iron-Bound Oak Door (Zeroed door_l_pivot -> door_open_offset) ---
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, L.threshH + 0.004, L.wallD * 0.5 - 0.048], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorLeafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, 2.4);
    const doorLeaf = markNamedPart(makeMesh('gate_door_leaf', doorLeafGeo, matWood));
    doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5, 0);
    doorOff.add(doorLeaf);
    doorLeafGeo.dispose();

    const plankCount = 4;
    const plankW = (L.leafW - 0.06) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.014, L.leafH - 0.08, L.leafD + 0.014, 0.006, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const px = 0.03 + plankW * (i + 0.5);
        const plank = makeMesh(`gate_door_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWoodDark : matWood);
        plank.position.set(px, L.leafH * 0.5, 0);
        doorOff.add(plank);
    }
    plankGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.90, 0.078, L.leafD + 0.026, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 8);
    const strapYs = [0.40, 1.56];
    for (let bi = 0; bi < strapYs.length; bi++) {
        const by = strapYs[bi];
        const strap = makeMesh(`gate_iron_strap_${bi + 1}`, strapGeo, matIron);
        strap.position.set(L.leafW * 0.48, by, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`gate_hinge_knuckle_${bi + 1}`, knuckleGeo, matIron);
        knuckle.position.set(0, by, 0);
        doorOff.add(knuckle);

        for (const [ri, rx] of [0.16, 0.48, 0.80].entries()) {
            for (const fSgn of [-1, 1]) {
                const rivet = makeMesh(`gate_rivet_${bi + 1}_${ri + 1}_${fSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(rx, by, fSgn * (L.leafD * 0.5 + 0.014));
                doorOff.add(rivet);
            }
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();
    knuckleGeo.dispose();

    const grateFrame = makeMesh('gate_peep_grate', makeRecessedPanel(0.24, 0.22, L.leafD + 0.028, 0.028, 0.024, 0.006), matIron);
    grateFrame.position.set(L.leafW * 0.5, 1.24, 0);
    doorOff.add(grateFrame);

    const barGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.18, 6);
    for (const [gi, gx] of [-0.055, 0, 0.055].entries()) {
        const bar = makeMesh(`gate_grate_bar_${gi + 1}`, barGeo, matIron);
        bar.position.set(L.leafW * 0.5 + gx, 1.24, 0.028);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.14, 0.024, 0.010, 1, 2.5));
    const escutcheon = makeMesh('gate_handle_plate', escutcheonGeo, matIron);
    escutcheon.position.set(L.leafW * 0.84, 0.96, L.leafD * 0.5 + 0.010);
    doorOff.add(escutcheon);
    escutcheonGeo.dispose();

    const rRing = 0.052;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 8, 16);
    const handleRing = markNamedPart(makeMesh('gate_handle_ring', ringGeo, matBrass));
    handleRing.position.set(L.leafW * 0.84, 0.93, L.leafD * 0.5 + 0.028);
    doorOff.add(handleRing);
    ringGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.038, 0.026, 0.006, 1, 2.5));
    const backLatch = makeMesh('gate_back_latch', latchGeo, matIron);
    backLatch.position.set(L.leafW * 0.82, 0.96, -L.leafD * 0.5 - 0.016);
    doorOff.add(backLatch);
    latchGeo.dispose();

    // --- 6. Optional Twin Iron Torch Sconces ---
    if (hasTorchSconces) {
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.18, 0.030, 0.008, 1, 2.5));
        const cupGeo = makeLatheProfile([
            [0, 0], [0.024, 0], [0.032, 0.05], [0.068, 0.12], [0.074, 0.15], [0.056, 0.15], [0.048, 0.10], [0, 0.06]
        ], 12);
        const torchShaftGeo = makeLatheProfile([
            [0, 0], [0.016, 0], [0.024, 0.14], [0, 0.14]
        ], 10);
        const rFlame = 0.058;
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(rFlame, 0));
        flameGeo.scale(0.82, 1.45, 0.82);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.sconceX;
            const mountZ = L.wallD * 0.5 + 0.006;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, mountGeo, matIron));
            plate.position.set(sx, L.sconceY, mountZ);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, L.sconceY - 0.03, mountZ],
                [sx, L.sconceY + 0.04, mountZ + 0.135],
                [0.014, 0.012], matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
            );

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matIron);
            cup.position.set(sx, L.sconceY + 0.01, mountZ + 0.14);
            animGroup.add(cup);

            const shaft = makeMesh(`sconce_torch_${tag}`, torchShaftGeo, matWoodDark);
            shaft.position.set(sx, L.sconceY - 0.06, mountZ + 0.14);
            animGroup.add(shaft);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, L.sconceY + 0.21, mountZ + 0.14);
            animGroup.add(flame);
        }
        mountGeo.dispose();
        cupGeo.dispose();
        torchShaftGeo.dispose();
        flameGeo.dispose();
    }

    // --- 7. Sockets & Walkthrough Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.threshH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, topBand], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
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