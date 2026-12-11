// Asset: wooden_double_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | 2.000m grid-locked hollow doorway with twin hinged oak leaves

export const meta = {
    id: 'wooden_double_doors',
    name: 'Wooden Double Doors',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_double_doors', 'tiling_wall'],
    sceneTags: ['door', 'wooden', 'double_doors', 'modular', 'architecture', 'timber', 'cottage', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'painted_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'transom_arch', options: ['transom_arch', 'timber_lintel', 'lantern_pediment'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak Transom', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, topTrimStyle: 'transom_arch', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Timber Lintel', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, topTrimStyle: 'timber_lintel', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Walnut Pediment', values: { colorway: 'dark_walnut', accentColor: '', wallHeight: 3.4, topTrimStyle: 'lantern_pediment', openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Evening Lantern Entry', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'lantern_pediment', openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Sage Cottage Arch', values: { colorway: 'painted_sage', accentColor: '#FFD166', wallHeight: 3.2, topTrimStyle: 'transom_arch', openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['timber_window_wall', 'stone_arch_wall', 'wooden_porch_stairs', 'iron_wall_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'painted_sage'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['transom_arch', 'timber_lintel', 'lantern_pediment'], 'transom_arch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { plaster: '#E6DCC8', stone: '#7C838C', wood: '#9C6B3F', trimWood: '#6E4726', iron: '#363C45', brass: '#D4A24C', glass: '#9AD4F5', glow: '#FF9E2C' },
        dark_walnut: { plaster: '#D4CBB8', stone: '#686F78', wood: '#5E3C23', trimWood: '#422917', iron: '#2C313A', brass: '#CFA049', glass: '#8EC5E8', glow: '#FF9E2C' },
        painted_sage: { plaster: '#EAE4D7', stone: '#7A8582', wood: '#587A64', trimWood: '#4A3625', iron: '#343A42', brass: '#DEC06B', glass: '#A7DFEE', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.44,
        corniceH: 0.20,
        doorOpeningW: 1.32,
        doorOpeningH: 2.08,
        jambThick: 0.055,
        thresholdH: 0.044,
        leafThick: 0.064,
        leafGap: 0.012,
        hingeZ: 0.148,
        rBarrel: 0.016,
        rRing: 0.048,
        rRingTube: 0.010,
        rBolt: 0.010
    });

    const sidePierW = (L.wallW - L.doorOpeningW) * 0.5;
    const clearInnerW = L.doorOpeningW - L.jambThick * 2;
    const clearInnerH = L.doorOpeningH - L.jambThick - L.thresholdH;
    const leafW = (clearInnerW - L.leafGap * 3) * 0.5;
    const leafH = clearInnerH - 0.014;
    const headerH = L.wallH - L.corniceH - L.doorOpeningH;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);

    const matPlaster = makeMat('mat_wall_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matStone = makeMat('mat_stone_dado', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDoorWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood',
        weathering: 'subtle'
    });
    const matTrimWood = makeMat('mat_trim_wood', 'secondary_trim', {
        color: pal.trimWood, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood',
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_transom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.68, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_lintel_plaque', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3E2716',
            primaryColor: '#D4A24C',
            accentColor: '#FFF2CC',
            transparentBg: false
        });
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_plaster) matByName.mat_wall_plaster.color.set(p.plaster);
        if (matByName.mat_stone_dado) matByName.mat_stone_dado.color.set(p.stone);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_trim_wood) matByName.mat_trim_wood.color.set(p.trimWood);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_transom_glass) {
            matByName.mat_transom_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_transom_glass, gHex, 0.0);
            setNightEmissive(matByName.mat_transom_glass, gHex, 0.55);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_glow, gHex, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Wall Piers, Dado, Header & Cornice
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.036, 0.012, 1, smoothVal);
    const dadoCapGeo = makeRoundedBox(sidePierW - 0.010, 0.048, L.wallD + 0.052, 0.010, 1, smoothVal);
    const beamVertGeo = makeRoundedBox(0.088, pierH - L.dadoH - 0.04, L.wallD + 0.024, 0.010, 1, smoothVal);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPlaster));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matStone);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matStone);
        dadoCap.position.set(pierX, L.dadoH + 0.020, 0);
        animGroup.add(dadoCap);

        const outerBeam = makeMesh(`timber_post_${tag}`, beamVertGeo, matTrimWood);
        outerBeam.position.set(sgn * (L.wallW * 0.5 - 0.056), L.dadoH + (pierH - L.dadoH) * 0.5, 0);
        animGroup.add(outerBeam);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    beamVertGeo.dispose();

    const headerGeo = makeRoundedBox(L.doorOpeningW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matPlaster));
    headerMesh.position.set(0, L.doorOpeningH + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrimWood));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const corniceTrimGeo = makeRoundedBox(L.wallW - 0.012, 0.042, L.wallD + 0.092, 0.010, 1, smoothVal);
    const corniceTrim = makeMesh('wall_cornice_cap', corniceTrimGeo, matStone);
    corniceTrim.position.set(0, L.wallH - 0.024, 0);
    animGroup.add(corniceTrim);
    corniceTrimGeo.dispose();

    // 2. Hollow Doorway Frame, Threshold Sill & Front/Back Architrave Casings
    const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorOpeningW + 0.08, L.thresholdH, L.wallD + 0.056, 0.008, 1, 2.6));
    const threshold = markNamedPart(makeMesh('door_threshold_sill', thresholdGeo, matStone));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);
    thresholdGeo.dispose();

    const jambSideGeo = makeRoundedBox(L.jambThick, L.doorOpeningH - L.thresholdH, L.wallD + 0.028, 0.008, 1, smoothVal);
    const casingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, L.doorOpeningH + 0.04, 0.036, 0.010, 1, smoothVal));
    const plinthBlockGeo = makeRoundedBox(0.114, 0.16, 0.048, 0.010, 1, smoothVal);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`door_jamb_${tag}`, jambSideGeo, matTrimWood);
        jamb.position.set(sgn * (L.doorOpeningW * 0.5 - L.jambThick * 0.5), L.thresholdH + (L.doorOpeningH - L.thresholdH) * 0.5, 0);
        jamb.userData.aoOccluder = false;
        animGroup.add(jamb);

        for (const zSgn of [-1, 1]) {
            const faceTag = zSgn > 0 ? 'front' : 'back';
            const casing = makeMesh(`door_casing_${tag}_${faceTag}`, casingGeo, matTrimWood);
            casing.position.set(sgn * (L.doorOpeningW * 0.5 + 0.026), L.doorOpeningH * 0.5 + 0.02, zSgn * (L.wallD * 0.5 + 0.018));
            animGroup.add(casing);

            const plinth = makeMesh(`door_casing_base_${tag}_${faceTag}`, plinthBlockGeo, matStone);
            plinth.position.set(sgn * (L.doorOpeningW * 0.5 + 0.026), 0.08, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(plinth);
        }
    }
    jambSideGeo.dispose();
    casingGeo.dispose();
    plinthBlockGeo.dispose();

    const jambHeadGeo = makeRoundedBox(L.doorOpeningW, L.jambThick, L.wallD + 0.028, 0.008, 1, smoothVal);
    const jambHead = markNamedPart(makeMesh('door_jamb_head', jambHeadGeo, matTrimWood));
    jambHead.position.set(0, L.doorOpeningH - L.jambThick * 0.5, 0);
    jambHead.userData.aoOccluder = false;
    animGroup.add(jambHead);
    jambHeadGeo.dispose();

    const lintelCasingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorOpeningW + 0.16, 0.105, L.wallD + 0.072, 0.012, 1, smoothVal));
    const lintelCasing = markNamedPart(makeMesh('door_header_lintel', lintelCasingGeo, matTrimWood));
    lintelCasing.position.set(0, L.doorOpeningH + 0.052, 0);
    animGroup.add(lintelCasing);
    lintelCasingGeo.dispose();

    // 3. Structure Variants (topTrimStyle: transom_arch | timber_lintel | lantern_pediment)
    if (topTrimStyle === 'transom_arch') {
        const transW = L.doorOpeningW - 0.12;
        const transH = Math.min(headerH - 0.14, 0.42);
        const transY = L.doorOpeningH + 0.10 + transH * 0.5;
        const transFrameGeo = makeRecessedPanel(transW, transH, L.wallD + 0.032, 0.048, 0.075, 0.008, { omitBack: true });
        const transFrame = markNamedPart(makeMesh('transom_window_frame', transFrameGeo, matTrimWood));
        transFrame.position.set(0, transY, 0);
        animGroup.add(transFrame);
        transFrameGeo.dispose();

        const glassGeo = makeRoundedBox(transW - 0.08, transH - 0.08, 0.024, 0.004, 1, 2.2);
        const glassPane = markNamedPart(makeMesh('transom_window_glass', glassGeo, matGlass, false));
        glassPane.position.set(0, transY, 0);
        animGroup.add(glassPane);
        glassGeo.dispose();

        const mullionGeo = makeRoundedBox(0.032, transH - 0.07, 0.054, 0.006, 1, 2.5);
        for (const mx of [-transW * 0.24, 0, transW * 0.24]) {
            const m = makeMesh(`transom_mullion_${mx < 0 ? 'l' : (mx > 0 ? 'r' : 'c')}`, mullionGeo, matTrimWood);
            m.position.set(mx, transY, 0);
            animGroup.add(m);
        }
        mullionGeo.dispose();

        const keyPts = [[-0.085, 0.095], [0.085, 0.095], [0.055, -0.095], [-0.055, -0.095]];
        const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, L.wallD + 0.086, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const keystone = markNamedPart(makeMesh('transom_keystone', keyGeo, matStone));
        keystone.position.set(0, L.doorOpeningH + 0.06, 0);
        animGroup.add(keystone);
        keyGeo.dispose();
    } else if (topTrimStyle === 'timber_lintel') {
        const heavyBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.16, L.wallD + 0.086, 0.014, 1, 2.6));
        const heavyBeam = markNamedPart(makeMesh('heavy_timber_lintel', heavyBeamGeo, matTrimWood));
        heavyBeam.position.set(0, L.doorOpeningH + 0.12, 0);
        animGroup.add(heavyBeam);
        heavyBeamGeo.dispose();

        const corbelPts = [[-0.06, 0.11], [0.06, 0.11], [0.06, -0.02], [-0.02, -0.11], [-0.06, -0.11]];
        const corbelGeo = makeBeveledExtrude(corbelPts, 0.072, 0.008, { axis: 'x', cornerRadius: 0.008 });
        const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.024, 0.028, 0.026, 6));
        boltGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const corbel = makeMesh(`lintel_corbel_${tag}_${zSgn > 0 ? 'f' : 'b'}`, corbelGeo, matTrimWood);
                corbel.position.set(sgn * (L.doorOpeningW * 0.5 + 0.04), L.doorOpeningH - 0.02, zSgn * (L.wallD * 0.5 + 0.042));
                if (zSgn < 0) corbel.rotation.y = Math.PI;
                animGroup.add(corbel);
            }
            const bolt = makeMesh(`lintel_bolt_${tag}`, boltGeo, matIron);
            bolt.position.set(sgn * 0.56, L.doorOpeningH + 0.12, L.wallD * 0.5 + 0.048);
            animGroup.add(bolt);
        }
        corbelGeo.dispose();
        boltGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.32, 0.13, 0.028, 0.008, 1, 2.5);
        const plaque = markNamedPart(makeMesh('lintel_crest_plaque', plaqueGeo, matTrimWood));
        plaque.position.set(0, L.doorOpeningH + 0.12, L.wallD * 0.5 + 0.052);
        animGroup.add(plaque);
        mountSurfaceDecal('lintel_crest_decal', plaque, matPlaqueDecal, [0.27, 0.10], { face: '+z', surfaceOffset: 0.0045 });
        plaqueGeo.dispose();
    } else {
        // lantern_pediment
        const pedW = L.doorOpeningW + 0.24;
        const pedH = Math.min(headerH - 0.08, 0.44);
        const pedPts = [[-pedW * 0.5, 0], [pedW * 0.5, 0], [0, pedH]];
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, 0.085, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        for (const zSgn of [-1, 1]) {
            const ped = markNamedPart(makeMesh(`entry_pediment_${zSgn > 0 ? 'front' : 'back'}`, pedGeo, matTrimWood));
            ped.position.set(0, L.doorOpeningH + 0.085, zSgn * (L.wallD * 0.5 + 0.012));
            animGroup.add(ped);
        }
        pedGeo.dispose();

        const crestGeo = makeRoundedBox(0.28, 0.14, 0.032, 0.008, 1, 2.5);
        const crest = markNamedPart(makeMesh('pediment_crest_plaque', crestGeo, matBrass));
        crest.position.set(0, L.doorOpeningH + 0.18, L.wallD * 0.5 + 0.064);
        animGroup.add(crest);
        mountSurfaceDecal('pediment_crest_decal', crest, matPlaqueDecal, [0.23, 0.10], { face: '+z', surfaceOffset: 0.0045 });
        crestGeo.dispose();

        const armGeo = makeRoundedBox(0.038, 0.038, 0.16, 0.006, 1, 2.5);
        const capGeo = makeFaceted(new THREE.ConeGeometry(0.088, 0.075, 6));
        const cageGeo = makeRoundedBox(0.115, 0.165, 0.115, 0.012, 1, 2.4);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const baseGeo = makeRoundedBox(0.095, 0.026, 0.095, 0.006, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.82;
            const ly = 1.94;
            const lz = L.wallD * 0.5 + 0.11;

            const wallPlate = makeMesh(`lantern_plate_${tag}`, makeRoundedBox(0.08, 0.16, 0.024, 0.006, 1, 2.5), matIron);
            wallPlate.position.set(lx, ly + 0.06, L.wallD * 0.5 + 0.012);
            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, ly + 0.10, L.wallD * 0.5 + 0.07);
            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            cap.position.set(lx, ly + 0.075, lz);
            const cage = makeMesh(`lantern_glass_${tag}`, cageGeo, matGlass, false);
            cage.position.set(lx, ly - 0.035, lz);
            const core = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(lx, ly - 0.035, lz);
            const base = makeMesh(`lantern_base_${tag}`, baseGeo, matIron);
            base.position.set(lx, ly - 0.125, lz);
            animGroup.add(wallPlate, arm, cap, cage, core, base);
        }
        armGeo.dispose();
        capGeo.dispose();
        cageGeo.dispose();
        coreGeo.dispose();
        baseGeo.dispose();
    }

    // 4. Twin Hinged Wooden Double Doors (door_l_pivot & door_r_pivot, Zeroed Rest Pose)
    const hingeX = clearInnerW * 0.5 - L.leafGap * 0.5;
    const maxOpenRad = 1.48;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-hingeX, L.thresholdH, L.hingeZ], {
        role: 'door_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeX, L.thresholdH, L.hingeZ], {
        role: 'door_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 95] }, defaultOpenRatio: openAmount
    }));

    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * maxOpenRad, 0] });
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * maxOpenRad, 0] });

    const leafSlabGeo = makeRoundedBox(leafW, leafH, L.leafThick, 0.010, 2, 2.5);
    const upperPanelGeo = makeRecessedPanel(leafW - 0.14, leafH * 0.36, 0.024, 0.042, 0.016, 0.005);
    const lowerPanelGeo = makeRecessedPanel(leafW - 0.14, leafH * 0.32, 0.024, 0.042, 0.016, 0.005);
    const midRailGeo = makeRoundedBox(leafW - 0.04, 0.11, L.leafThick + 0.016, 0.008, 1, 2.5);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.72, 0.068, L.leafThick + 0.026, 0.007, 1, 2.7));
    const barrelGeo = new THREE.CylinderGeometry(L.rBarrel, L.rBarrel, 0.095, 10);
    const escutcheonGeo = makeRoundedBox(0.068, 0.19, 0.016, 0.008, 1, 2.6);
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16);
    const ringBossGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.022, 10);
    ringBossGeo.rotateX(Math.PI * 0.5);
    const rivetGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

    const leaves = [
        { tag: 'l', dir: 1, host: doorLOff },
        { tag: 'r', dir: -1, host: doorROff }
    ];

    for (const leaf of leaves) {
        const cx = leaf.dir * (leafW * 0.5);
        const cz = -L.leafThick * 0.35;

        const slab = markNamedPart(makeMesh(`door_leaf_${leaf.tag}`, leafSlabGeo, matDoorWood));
        slab.position.set(cx, leafH * 0.5 + 0.006, cz);
        leaf.host.add(slab);

        const midRail = makeMesh(`door_mid_rail_${leaf.tag}`, midRailGeo, matTrimWood);
        midRail.position.set(cx, leafH * 0.46, cz);
        leaf.host.add(midRail);

        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const panelZ = cz + zSgn * (L.leafThick * 0.5 + 0.004);

            const upP = makeMesh(`door_panel_up_${leaf.tag}_${fTag}`, upperPanelGeo, matTrimWood);
            upP.position.set(cx, leafH * 0.73, panelZ);
            if (zSgn < 0) upP.rotation.y = Math.PI;
            leaf.host.add(upP);

            const lowP = makeMesh(`door_panel_low_${leaf.tag}_${fTag}`, lowerPanelGeo, matTrimWood);
            lowP.position.set(cx, leafH * 0.22, panelZ);
            if (zSgn < 0) lowP.rotation.y = Math.PI;
            leaf.host.add(lowP);

            const handleX = leaf.dir * (leafW - 0.11);
            const handleY = 0.94;
            const esc = makeMesh(`door_escutcheon_${leaf.tag}_${fTag}`, escutcheonGeo, matIron);
            esc.position.set(handleX, handleY, cz + zSgn * (L.leafThick * 0.5 + 0.008));
            const boss = makeMesh(`door_handle_boss_${leaf.tag}_${fTag}`, ringBossGeo, matBrass);
            boss.position.set(handleX, handleY + 0.02, cz + zSgn * (L.leafThick * 0.5 + 0.018));
            const ring = markNamedPart(makeMesh(`door_handle_ring_${leaf.tag}_${fTag}`, ringGeo, matBrass));
            ring.position.set(handleX, handleY - 0.028, cz + zSgn * (L.leafThick * 0.5 + 0.032));
            leaf.host.add(esc, boss, ring);
        }

        for (const [hi, hy] of [[1, 0.34], [2, leafH - 0.32]]) {
            const strap = makeMesh(`door_hinge_strap_${leaf.tag}_${hi}`, strapGeo, matIron);
            strap.position.set(leaf.dir * (leafW * 0.37), hy, cz);
            leaf.host.add(strap);

            const barrel = makeMesh(`door_hinge_barrel_${leaf.tag}_${hi}`, barrelGeo, matIron);
            barrel.position.set(0, hy, 0);
            leaf.host.add(barrel);

            for (const [ri, rFrac] of [[1, 0.22], [2, 0.58]]) {
                for (const zSgn of [-1, 1]) {
                    const rivet = makeMesh(`door_rivet_${leaf.tag}_${hi}_${ri}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                    rivet.position.set(leaf.dir * (leafW * rFrac), hy, cz + zSgn * (L.leafThick * 0.5 + 0.015));
                    leaf.host.add(rivet);
                }
            }
        }
    }

    // Center astragal meeting stile mounted on left leaf
    const astragalGeo = makeRoundedBox(0.038, leafH - 0.01, 0.022, 0.006, 1, 2.5);
    const astragal = markNamedPart(makeMesh('door_center_astragal', astragalGeo, matTrimWood));
    astragal.position.set(leafW + 0.004, leafH * 0.5 + 0.006, -L.leafThick * 0.35 + L.leafThick * 0.5 + 0.008);
    doorLOff.add(astragal);
    astragalGeo.dispose();

    leafSlabGeo.dispose();
    upperPanelGeo.dispose();
    lowerPanelGeo.dispose();
    midRailGeo.dispose();
    strapGeo.dispose();
    barrelGeo.dispose();
    escutcheonGeo.dispose();
    ringGeo.dispose();
    ringBossGeo.dispose();
    rivetGeo.dispose();

    // 5. Standard Modular Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorOpeningH + 0.24, L.wallD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.02],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.02],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.doorOpeningH + (L.wallH - L.doorOpeningH) * 0.5, 0],
        halfExtents: [L.doorOpeningW * 0.5, (L.wallH - L.doorOpeningH) * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_door_l', type: 'box', parentNode: doorLOff,
        center: [leafW * 0.5, leafH * 0.5, -L.leafThick * 0.35],
        halfExtents: [leafW * 0.5, leafH * 0.5, L.leafThick * 0.5 + 0.01],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_door_r', type: 'box', parentNode: doorROff,
        center: [-leafW * 0.5, leafH * 0.5, -L.leafThick * 0.35],
        halfExtents: [leafW * 0.5, leafH * 0.5, L.leafThick * 0.5 + 0.01],
        layer: 'architecture'
    });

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