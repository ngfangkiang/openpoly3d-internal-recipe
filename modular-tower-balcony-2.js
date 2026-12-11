// Asset: modular_tower_balcony | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked tower wall with cantilevered corbel balcony, selectable balustrade,
// recessed vestibule with outward-swinging double doors, overhead canopy, and twin wall lanterns.

export const meta = {
    id: 'modular_tower_balcony',
    name: 'Modular Tower Balcony',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_double_doors', 'balcony_lookout', 'tiling_wall'],
    sceneTags: ['tower', 'balcony', 'modular', 'castle', 'architecture', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'citadel_limestone', options: ['citadel_limestone', 'obsidian_keep', 'sandstone_spire'] },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        balconyDepth: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.08, step: 0.1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'stone_balusters', options: ['stone_balusters', 'wrought_iron', 'crenellated_parapet'] },
        hasCanopyAndLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Citadel Baluster Balcony',
            values: { colorway: 'citadel_limestone', wallHeight: 3.0, balconyDepth: 0.88, balustradeStyle: 'stone_balusters', hasCanopyAndLanterns: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Compact Iron Watch',
            values: { colorway: 'citadel_limestone', wallHeight: 2.6, balconyDepth: 0.68, balustradeStyle: 'wrought_iron', hasCanopyAndLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Spire Lookout',
            values: { colorway: 'sandstone_spire', wallHeight: 3.4, balconyDepth: 1.08, balustradeStyle: 'stone_balusters', hasCanopyAndLanterns: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Watch',
            values: { colorway: 'obsidian_keep', wallHeight: 3.0, balconyDepth: 0.98, balustradeStyle: 'wrought_iron', hasCanopyAndLanterns: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crenellated Battlement',
            values: { colorway: 'sandstone_spire', wallHeight: 3.2, balconyDepth: 0.88, balustradeStyle: 'crenellated_parapet', hasCanopyAndLanterns: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['modular_tower_wall_window', 'modular_tower_corner_turret', 'modular_tower_stair_landing', 'modular_tower_roof_parapet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['citadel_limestone', 'obsidian_keep', 'sandstone_spire'], 'citadel_limestone');
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const balconyDepth = clamp(options.balconyDepth, 0.68, 1.08, 0.88);
    const balustradeStyle = pick(options.balustradeStyle, ['stone_balusters', 'wrought_iron', 'crenellated_parapet'], 'stone_balusters');
    const hasCanopyAndLanterns = options.hasCanopyAndLanterns !== undefined ? Boolean(options.hasCanopyAndLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, wallHeight, balconyDepth, balustradeStyle, hasCanopyAndLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        citadel_limestone: {
            stone: '#8D949E', trim: '#646B76', wood: '#7C5131', canopy: '#B6424B',
            iron: '#343B44', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', crestBg: '#2F4878'
        },
        obsidian_keep: {
            stone: '#4D5461', trim: '#353B45', wood: '#4E3422', canopy: '#3F4B7A',
            iron: '#252A32', brass: '#C89B4B', glass: '#7BC4E8', glow: '#00E5FF', crestBg: '#1F2A44'
        },
        sandstone_spire: {
            stone: '#C9AE84', trim: '#9B7F58', wood: '#7A4F2B', canopy: '#2F6F62',
            iron: '#3A3E46', brass: '#DEB052', glass: '#9CE0F6', glow: '#FFAA3B', crestBg: '#7A3228'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.citadel_limestone;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const doorHVal = Math.min(1.90, wallHeight - 0.64);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        corniceCapH: 0.06,
        deckY: 0.28,
        deckH: 0.14,
        balconyW: 1.84,
        balconyD: balconyDepth,
        railH: 0.86,
        doorW: 1.04,
        doorH: doorHVal,
        doorBaseY: 0.28,
        doorTopY: 0.28 + doorHVal,
        sidePierW: (2.0 - 1.04) * 0.5,
        newelW: 0.14,
        hasCanopy: hasCanopyAndLanterns ? 1 : 0
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matCanopy = makeMat('mat_tower_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });
    const matInteriorGlow = makeMat('mat_tower_interior_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.18, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.78 : 0.06,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.78
    });

    const matCrestDecal = makeCanvasDecal('mat_tower_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: pal.stone, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.citadel_limestone;
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_canopy) matByName.mat_tower_canopy.color.set(p.canopy);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glass) matByName.mat_tower_glass.color.set(p.glass);
        if (matByName.mat_tower_lantern_glow) {
            matByName.mat_tower_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tower_lantern_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_tower_lantern_glow, p.glow, 1.55);
        }
        if (matByName.mat_tower_interior_glow) {
            matByName.mat_tower_interior_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tower_interior_glow, p.glow, 0.06);
            setNightEmissive(matByName.mat_tower_interior_glow, p.glow, 0.78);
        }
    });

    const wallBodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, wallBodyH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.04, 0.012, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, wallBodyH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`door_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), L.doorBaseY + (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const threshBase = makeMesh('wall_threshold_base', makeRoundedBox(L.doorW, L.doorBaseY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim);
    threshBase.position.set(0, L.doorBaseY * 0.5, 0);
    animGroup.add(threshBase);

    const headerH = wallBodyH - L.doorTopY;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceLowerH = L.corniceH - L.corniceCapH;
    const corniceLower = markNamedPart(makeMesh('wall_cornice_lower', makeRoundedBox(L.wallW, corniceLowerH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    corniceLower.position.set(0, wallBodyH + corniceLowerH * 0.5, 0);
    animGroup.add(corniceLower);

    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW, L.corniceCapH, L.wallD + 0.12, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    corniceCap.position.set(0, L.wallH - L.corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    const dentilGeo = makeRoundedBox(0.09, 0.065, 0.05, 0.008, 1, smooth);
    for (let i = 0; i < 7; i++) {
        const dx = -0.81 + i * 0.27;
        for (const zSgn of [-1, 1]) {
            const dentil = makeMesh(`cornice_dentil_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matTrim);
            dentil.position.set(dx, wallBodyH - 0.032, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const lintel = markNamedPart(makeMesh('door_arch_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.11, L.wallD + 0.072, 0.014, 1, smooth)), matTrim));
    lintel.position.set(0, L.doorTopY + 0.055, 0);
    animGroup.add(lintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.11, 0.13], [0.11, 0.13], [0.075, -0.12], [-0.075, -0.12]], L.wallD + 0.10, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('door_arch_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.doorTopY + 0.065, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.008],
        [0.76, 1.56, L.wallD * 0.5 + 0.008],
        [-0.74, 2.08, L.wallD * 0.5 + 0.008],
        [0.77, 1.12, -(L.wallD * 0.5 + 0.008)],
        [-0.76, 1.78, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.008, 1, smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh('balcony_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.055, 0.20, 0.010), matTrim));
    vestibule.position.set(0, L.doorBaseY + L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const interiorPane = makeMesh('vestibule_glow_pane', makeRoundedBox(L.doorW - 0.16, L.doorH - 0.16, 0.018, 0.004, 1, smooth), matInteriorGlow, false);
    interiorPane.position.set(0, L.doorBaseY + L.doorH * 0.5, -0.135);
    animGroup.add(interiorPane);

    const leafW = L.doorW * 0.5 - 0.042;
    const leafH = L.doorH - 0.03;
    const leafD = 0.062;
    const doorConfigs = [
        { tag: 'l', pivotX: -L.doorW * 0.5 + 0.03, dir: 1, limits: [-105, 0], openRot: -openAmount * 1.48 },
        { tag: 'r', pivotX: L.doorW * 0.5 - 0.03, dir: -1, limits: [0, 105], openRot: openAmount * 1.48 }
    ];
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.84, 0.058, leafD + 0.018, 0.008, 1, 2.7));
    const handleGeo = makeLatheProfile([[0, -0.045], [0.016, -0.042], [0.022, 0], [0.016, 0.042], [0, 0.045]], 10);
    for (const cfg of doorConfigs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${cfg.tag}_pivot`, animGroup, [cfg.pivotX, L.doorBaseY, L.wallD * 0.5 - 0.03], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.limits }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${cfg.tag}_offset`, { rot: [0, cfg.openRot, 0] });
        const cx = cfg.dir * (leafW * 0.5);

        const lowerH = leafH * 0.44;
        const lowerPanel = markNamedPart(makeMesh(`door_leaf_lower_${cfg.tag}`, makeRoundedBox(leafW, lowerH, leafD, 0.010, 2, smooth), matWood));
        lowerPanel.position.set(cx, lowerH * 0.5 + 0.015, 0);
        dOff.add(lowerPanel);

        const upperH = leafH - lowerH - 0.02;
        const upperFrame = makeMesh(`door_leaf_upper_${cfg.tag}`, makeRecessedPanel(leafW, upperH, leafD, 0.068, 0.022, 0.008), matWood);
        upperFrame.position.set(cx, lowerH + 0.015 + upperH * 0.5, 0);
        dOff.add(upperFrame);

        const pane = makeMesh(`door_glass_${cfg.tag}`, makeRoundedBox(leafW - 0.14, upperH - 0.14, 0.014, 0.003, 1, 2.5), matGlass, false);
        pane.position.set(cx, lowerH + 0.015 + upperH * 0.5, 0.008);
        dOff.add(pane);

        const mullionV = makeMesh(`door_mullion_v_${cfg.tag}`, makeRoundedBox(0.022, upperH - 0.12, 0.028, 0.004, 1, 2.6), matIron);
        mullionV.position.set(cx, lowerH + 0.015 + upperH * 0.5, 0.014);
        const mullionH = makeMesh(`door_mullion_h_${cfg.tag}`, makeRoundedBox(leafW - 0.12, 0.022, 0.032, 0.004, 1, 2.6), matIron);
        mullionH.position.set(cx, lowerH + 0.015 + upperH * 0.5, 0.018);
        dOff.add(mullionV, mullionH);

        for (const [si, sy] of [[1, 0.28], [2, lowerH - 0.04]]) {
            const strap = makeMesh(`door_strap_${cfg.tag}_${si}`, strapGeo, matIron);
            strap.position.set(cx, sy, 0);
            dOff.add(strap);
        }

        const handle = makeMesh(`door_handle_${cfg.tag}`, handleGeo, matBrass);
        handle.position.set(cfg.dir * (leafW * 0.84), lowerH + 0.02, leafD * 0.5 + 0.024);
        dOff.add(handle);
    }
    strapGeo.dispose();
    handleGeo.dispose();

    const balconyFrontZ = L.wallD * 0.5 + L.balconyD;
    const apronH = L.deckY - L.deckH + 0.012;
    const apronD = Math.min(0.36, L.balconyD * 0.42);
    const apron = makeMesh('balcony_plinth_apron', makeRoundedBox(L.balconyW - 0.14, apronH, apronD, 0.012, 1, smooth), matTrim);
    apron.position.set(0, apronH * 0.5, L.wallD * 0.5 + apronD * 0.5 - 0.015);
    animGroup.add(apron);

    const deckSlab = markNamedPart(makeMesh('balcony_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.balconyW, L.deckH, L.balconyD + 0.04, 0.016, 2, smooth)), matStone));
    deckSlab.position.set(0, L.deckY - L.deckH * 0.5, L.wallD * 0.5 + L.balconyD * 0.5 - 0.02);
    animGroup.add(deckSlab);

    const deckLip = makeMesh('balcony_deck_lip', makeRoundedBox(L.balconyW - 0.08, 0.042, L.balconyD - 0.04, 0.010, 1, smooth), matTrim);
    deckLip.position.set(0, L.deckY - L.deckH - 0.021, L.wallD * 0.5 + L.balconyD * 0.5 - 0.02);
    animGroup.add(deckLip);

    const corbelSpanZ = L.balconyD - 0.08;
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.02, 0.155],
        [corbelSpanZ, 0.155],
        [corbelSpanZ, 0.10],
        [corbelSpanZ * 0.66, 0.06],
        [corbelSpanZ * 0.34, 0.01],
        [-0.02, 0.01]
    ], 0.14, 0.012, { axis: 'x', cornerRadius: 0.012 }));
    for (const [ci, cx] of [[1, -0.68], [2, 0], [3, 0.68]]) {
        const corbel = markNamedPart(makeMesh(`balcony_corbel_${ci}`, corbelGeo, matTrim));
        corbel.position.set(cx, 0, L.wallD * 0.5);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const crestBoss = makeMesh('balcony_crest_boss', makeLatheProfile([[0, -0.016], [0.095, -0.014], [0.105, 0.008], [0.092, 0.018], [0, 0.018]], 16), matBrass);
    crestBoss.rotation.x = Math.PI * 0.5;
    crestBoss.position.set(0, L.deckY - L.deckH * 0.5, balconyFrontZ + 0.008);
    animGroup.add(crestBoss);
    mountSurfaceDecal('balcony_crest_decal', crestBoss, matCrestDecal, [0.15, 0.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const newelX = L.balconyW * 0.5 - L.newelW * 0.5 - 0.02;
    const frontRailZ = balconyFrontZ - L.newelW * 0.5 - 0.02;
    const rearNewelZ = L.wallD * 0.5 + L.newelW * 0.5 + 0.01;
    const newelH = L.railH + 0.04;
    const rFinial = 0.056;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFinial * 1.15, 0.01], [rFinial * 0.72, 0.045],
        [rFinial, 0.088], [rFinial * 0.55, 0.125], [0, 0.145]
    ], 12);
    const newelShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, newelH, L.newelW, 0.014, 1, smooth));
    const newelCapGeo = makeRoundedBox(L.newelW + 0.036, 0.048, L.newelW + 0.036, 0.010, 1, smooth);
    const newelCoords = [
        ['fl', -newelX, frontRailZ], ['fr', newelX, frontRailZ],
        ['rl', -newelX, rearNewelZ], ['rr', newelX, rearNewelZ]
    ];
    for (const [tag, nx, nz] of newelCoords) {
        const shaft = markNamedPart(makeMesh(`balcony_newel_${tag}`, newelShaftGeo, matTrim));
        shaft.position.set(nx, L.deckY + newelH * 0.5 - 0.012, nz);
        const cap = makeMesh(`balcony_newel_cap_${tag}`, newelCapGeo, matStone);
        cap.position.set(nx, L.deckY + newelH + 0.012, nz);
        animGroup.add(shaft, cap);
        if (balustradeStyle !== 'crenellated_parapet') {
            const finial = makeMesh(`balcony_finial_${tag}`, finialGeo, matStone);
            finial.position.set(nx, L.deckY + newelH + 0.032, nz);
            animGroup.add(finial);
        }
    }
    newelShaftGeo.dispose();
    newelCapGeo.dispose();
    finialGeo.dispose();

    const frontSpanW = newelX * 2 - L.newelW;
    const sideSpanD = Math.max(0.24, frontRailZ - rearNewelZ - L.newelW);
    const sideCenterZ = (frontRailZ + rearNewelZ) * 0.5;
    const curbH = 0.085;
    const railTopY = L.deckY + L.railH;

    const frontCurb = makeMesh('balustrade_curb_front', makeRoundedBox(frontSpanW, curbH, 0.11, 0.010, 1, smooth), matTrim);
    frontCurb.position.set(0, L.deckY + curbH * 0.5 - 0.01, frontRailZ);
    animGroup.add(frontCurb);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'r' : 'l';
        const sCurb = makeMesh(`balustrade_curb_${sTag}`, makeRoundedBox(0.11, curbH, sideSpanD, 0.010, 1, smooth), matTrim);
        sCurb.position.set(sgn * newelX, L.deckY + curbH * 0.5 - 0.01, sideCenterZ);
        animGroup.add(sCurb);
    }

    if (balustradeStyle === 'stone_balusters') {
        const copingH = 0.072;
        const frontRail = markNamedPart(makeMesh('balustrade_handrail_front', bakeConvexEdgeHighlight(makeRoundedBox(frontSpanW, copingH, 0.15, 0.014, 1, smooth)), matStone));
        frontRail.position.set(0, railTopY - copingH * 0.5, frontRailZ);
        animGroup.add(frontRail);
        for (const sgn of [-1, 1]) {
            const sRail = makeMesh(`balustrade_handrail_${sgn > 0 ? 'r' : 'l'}`, makeRoundedBox(0.15, copingH, sideSpanD, 0.014, 1, smooth), matStone);
            sRail.position.set(sgn * newelX, railTopY - copingH * 0.5, sideCenterZ);
            animGroup.add(sRail);
        }

        const balH = L.railH - curbH - copingH + 0.025;
        const rBaluster = 0.044;
        const balGeo = makeLatheProfile([
            [0, 0], [rBaluster, 0.01], [rBaluster * 0.92, balH * 0.12], [rBaluster * 0.58, balH * 0.24],
            [rBaluster * 1.12, balH * 0.48], [rBaluster * 0.62, balH * 0.78], [rBaluster * 0.95, balH * 0.90],
            [rBaluster, balH - 0.01], [0, balH]
        ], 10);
        const balBaseY = L.deckY + curbH - 0.02;
        const frontCount = 5;
        for (let i = 0; i < frontCount; i++) {
            const bx = -frontSpanW * 0.38 + (i / (frontCount - 1)) * (frontSpanW * 0.76);
            const bal = makeMesh(`baluster_f_${i + 1}`, balGeo, matStone);
            bal.position.set(bx, balBaseY, frontRailZ);
            animGroup.add(bal);
        }
        const sideCount = sideSpanD >= 0.55 ? 3 : 2;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'r' : 'l';
            for (let i = 0; i < sideCount; i++) {
                const bz = sideCenterZ - sideSpanD * 0.32 + (i / Math.max(1, sideCount - 1)) * (sideSpanD * 0.64);
                const bal = makeMesh(`baluster_${sTag}_${i + 1}`, balGeo, matStone);
                bal.position.set(sgn * newelX, balBaseY, bz);
                animGroup.add(bal);
            }
        }
        balGeo.dispose();
    } else if (balustradeStyle === 'wrought_iron') {
        const railBarH = 0.042;
        const frontTopBar = markNamedPart(makeMesh('iron_rail_top_front', bakeConvexEdgeHighlight(makeRoundedBox(frontSpanW, railBarH, 0.056, 0.008, 1, 2.7)), matIron));
        frontTopBar.position.set(0, railTopY - railBarH * 0.5, frontRailZ);
        const frontMidBar = makeMesh('iron_rail_mid_front', makeRoundedBox(frontSpanW, 0.028, 0.044, 0.006, 1, 2.7), matIron);
        frontMidBar.position.set(0, railTopY - 0.18, frontRailZ);
        animGroup.add(frontTopBar, frontMidBar);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'r' : 'l';
            const sTop = makeMesh(`iron_rail_top_${sTag}`, makeRoundedBox(0.056, railBarH, sideSpanD, 0.008, 1, 2.7), matIron);
            sTop.position.set(sgn * newelX, railTopY - railBarH * 0.5, sideCenterZ);
            const sMid = makeMesh(`iron_rail_mid_${sTag}`, makeRoundedBox(0.044, 0.028, sideSpanD, 0.006, 1, 2.7), matIron);
            sMid.position.set(sgn * newelX, railTopY - 0.18, sideCenterZ);
            animGroup.add(sTop, sMid);
        }

        const picketH = L.railH - curbH + 0.02;
        const rPicket = 0.015;
        const picketGeo = new THREE.CylinderGeometry(rPicket, rPicket, picketH, 8);
        const scrollGeo = new THREE.TorusGeometry(0.058, 0.011, 6, 12);
        const picketY = L.deckY + curbH + picketH * 0.5 - 0.02;
        for (let i = 0; i < 7; i++) {
            const px = -frontSpanW * 0.42 + (i / 6) * (frontSpanW * 0.84);
            const picket = makeMesh(`iron_picket_f_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, picketY, frontRailZ);
            animGroup.add(picket);
            if (i < 6) {
                const ring = makeMesh(`iron_scroll_f_${i + 1}`, scrollGeo, matBrass);
                ring.position.set(px + (frontSpanW * 0.84) / 12, railTopY - 0.10, frontRailZ);
                animGroup.add(ring);
            }
        }
        const sidePickets = sideSpanD >= 0.55 ? 3 : 2;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'r' : 'l';
            for (let i = 0; i < sidePickets; i++) {
                const pz = sideCenterZ - sideSpanD * 0.34 + (i / Math.max(1, sidePickets - 1)) * (sideSpanD * 0.68);
                const picket = makeMesh(`iron_picket_${sTag}_${i + 1}`, picketGeo, matIron);
                picket.position.set(sgn * newelX, picketY, pz);
                animGroup.add(picket);
            }
        }
        picketGeo.dispose();
        scrollGeo.dispose();
    } else {
        const wallPartH = L.railH * 0.62;
        const frontParapet = markNamedPart(makeMesh('parapet_wall_front', makeRoundedBox(frontSpanW, wallPartH, 0.13, 0.012, 1, smooth), matStone));
        frontParapet.position.set(0, L.deckY + curbH + wallPartH * 0.5 - 0.02, frontRailZ);
        animGroup.add(frontParapet);

        const merlonH = L.railH * 0.42;
        const merlonY = L.deckY + curbH + wallPartH + merlonH * 0.5 - 0.03;
        const merlonW = frontSpanW * 0.24;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, 0.145, 0.012, 1, smooth));
        const merlonCapGeo = makeRoundedBox(merlonW + 0.032, 0.045, 0.175, 0.010, 1, smooth);
        for (const [mi, mx] of [[1, -frontSpanW * 0.32], [2, 0], [3, frontSpanW * 0.32]]) {
            const merlon = makeMesh(`parapet_merlon_f_${mi}`, merlonGeo, matStone);
            merlon.position.set(mx, merlonY, frontRailZ);
            const mCap = makeMesh(`parapet_merlon_cap_f_${mi}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, merlonY + merlonH * 0.5 + 0.02, frontRailZ);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'r' : 'l';
            const sWall = makeMesh(`parapet_wall_${sTag}`, makeRoundedBox(0.13, wallPartH, sideSpanD, 0.012, 1, smooth), matStone);
            sWall.position.set(sgn * newelX, L.deckY + curbH + wallPartH * 0.5 - 0.02, sideCenterZ);
            const sMerlon = makeMesh(`parapet_merlon_${sTag}`, makeRoundedBox(0.145, merlonH, sideSpanD * 0.46, 0.012, 1, smooth), matStone);
            sMerlon.position.set(sgn * newelX, merlonY, sideCenterZ);
            const sCap = makeMesh(`parapet_merlon_cap_${sTag}`, makeRoundedBox(0.175, 0.045, sideSpanD * 0.46 + 0.03, 0.010, 1, smooth), matTrim);
            sCap.position.set(sgn * newelX, merlonY + merlonH * 0.5 + 0.02, sideCenterZ);
            animGroup.add(sWall, sMerlon, sCap);
        }
    }

    if (L.hasCanopy) {
        const canopyW = L.doorW + 0.44;
        const canopyProj = Math.min(0.58, L.balconyD * 0.68);
        const canopyRootY = Math.min(L.wallH - L.corniceH - 0.08, L.doorTopY + 0.24);
        const canopyTilt = 0.36;
        const canopySlab = markNamedPart(makeMesh('balcony_canopy_roof', makeRoundedBox(canopyW, 0.068, canopyProj, 0.014, 2, smooth), matCanopy));
        canopySlab.rotation.x = canopyTilt;
        canopySlab.position.set(0, canopyRootY - Math.sin(canopyTilt) * canopyProj * 0.46, L.wallD * 0.5 + Math.cos(canopyTilt) * canopyProj * 0.46);
        animGroup.add(canopySlab);

        const frontEdgeY = canopyRootY - Math.sin(canopyTilt) * canopyProj * 0.92;
        const frontEdgeZ = L.wallD * 0.5 + Math.cos(canopyTilt) * canopyProj * 0.92;
        const fascia = makeMesh('balcony_canopy_fascia', bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.03, 0.075, 0.055, 0.010, 1, smooth)), matWood);
        fascia.position.set(0, frontEdgeY - 0.02, frontEdgeZ + 0.01);
        animGroup.add(fascia);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const bx = sgn * (canopyW * 0.44);
            makeStrutBetween(`canopy_strut_${tag}`, [bx, canopyRootY - 0.34, L.wallD * 0.5], [bx, frontEdgeY - 0.02, frontEdgeZ - 0.04], [0.020, 0.018], matIron, { embed: 0.02, parent: animGroup });
        }

        const lanternY = L.doorBaseY + Math.min(1.42, L.doorH * 0.74);
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.072, 0.008], [0.052, 0.045], [0.022, 0.075], [0, 0.095]], 6);
        const lanternBaseGeo = makeLatheProfile([[0, -0.042], [0.025, -0.028], [0.058, 0], [0, 0.008]], 6);
        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const lanternGlassGeo = new THREE.CylinderGeometry(0.052, 0.044, 0.11, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const lx = sgn * 0.76;
            const lz = L.wallD * 0.5 + 0.15;
            const plate = makeMesh(`lantern_plate_${tag}`, makeRoundedBox(0.07, 0.16, 0.024, 0.008, 1, 2.6), matIron);
            plate.position.set(lx, lanternY, L.wallD * 0.5 + 0.008);
            const armGeo = makeTaperedTube([[lx, lanternY, L.wallD * 0.5], [lx, lanternY + 0.04, L.wallD * 0.5 + 0.09], [lx, lanternY + 0.01, lz]], [0.015, 0.013, 0.011], 10, 6);
            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            armGeo.dispose();

            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
            lCap.position.set(lx, lanternY - 0.02, lz);
            const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
            lBase.position.set(lx, lanternY - 0.13, lz);
            const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, lanternY - 0.075, lz);
            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(lx, lanternY - 0.075, lz);
            animGroup.add(plate, arm, lCap, lBase, lGlass, lCore);
        }
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
        lanternCoreGeo.dispose();
        lanternGlassGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('balcony_center', animGroup, [0, L.deckY, L.wallD * 0.5 + L.balconyD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, L.doorTopY + 0.06, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tower_wall', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_balcony_deck', type: 'box', parentNode: animGroup,
        center: [0, (L.deckY + L.railH) * 0.5, L.wallD * 0.5 + L.balconyD * 0.5],
        halfExtents: [L.balconyW * 0.5, (L.deckY + L.railH) * 0.5, L.balconyD * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}