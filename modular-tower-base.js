// Asset: modular_tower_base | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Fortified Modular Tower Base (static_diorama)

export const meta = {
    id: 'modular_tower_base',
    name: 'Modular Tower Base',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stackable_tower_base', 'fortified_masonry'],
    sceneTags: ['modular', 'tower', 'base', 'castle', 'fortress', 'architecture', 'medieval', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_keep', options: ['granite_keep', 'sandstone_citadel', 'obsidian_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        buttressTier: { type: 'select', group: 'structure', default: 'reinforced', options: ['flush', 'reinforced', 'heavy_bastion'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Keep Base', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 3.0, buttressTier: 'reinforced', hasWallLanterns: true, nightMode: false } },
        compact_min: { label: 'Compact Flush Base', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.6, buttressTier: 'flush', hasWallLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Bastion', values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, buttressTier: 'heavy_bastion', hasWallLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lit Obsidian Night', values: { colorway: 'obsidian_bastion', accentColor: '#FF9E2C', wallHeight: 3.0, buttressTier: 'heavy_bastion', hasWallLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Citadel Tower Base', values: { colorway: 'sandstone_citadel', accentColor: '#00E5FF', wallHeight: 3.2, buttressTier: 'reinforced', hasWallLanterns: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_tower_mid_section',
        'modular_tower_battlement_cap',
        'modular_castle_wall_straight',
        'modular_castle_gatehouse'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_keep', 'sandstone_citadel', 'obsidian_bastion'], 'granite_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const buttressTier = pick(options.buttressTier, ['flush', 'reinforced', 'heavy_bastion'], 'reinforced');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, buttressTier, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_keep: {
            stone: '#7A828E', trim: '#5B6370', darkStone: '#484F5A',
            wood: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
            crestBg: '#2F6FD6', glow: '#FF9E2C'
        },
        sandstone_citadel: {
            stone: '#C6AA7E', trim: '#9B7F56', darkStone: '#786040',
            wood: '#7A4F2B', iron: '#3E424A', brass: '#DDA848',
            crestBg: '#C93B4B', glow: '#FF9E2C'
        },
        obsidian_bastion: {
            stone: '#4A505C', trim: '#353A44', darkStone: '#262A32',
            wood: '#4B3322', iron: '#2C313A', brass: '#C7923E',
            crestBg: '#5C3A82', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        gridW: 2.0,
        wallH: wallHeight,
        plinthH: 0.66,
        corniceH: 0.24,
        shaftH: wallHeight - 0.66 - 0.24,
        baseD: 1.62,
        shaftD: 1.42,
        corniceD: 1.54,
        portalW: 0.94,
        portalH: 1.62,
        portalD: 0.26,
        portalRecess: 0.16,
        portalCenterZ: 1.42 * 0.5 + 0.04,
        buttressW: 0.24,
        buttressProj: 0.16,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_tower_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_tower_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, roughness: 0.48, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_dark_stone) matByName.mat_tower_dark_stone.color.set(p.darkStone);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.30);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Tiers (flatAxes: ['x'] for seamless tiling)
    const plinthCore = markNamedPart(makeMesh(
        'tower_plinth_core',
        makeRoundedBox(L.gridW, L.plinthH, L.baseD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matDarkStone
    ));
    plinthCore.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthCore);

    const plinthCap = markNamedPart(makeMesh(
        'tower_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gridW - 0.012, 0.075, L.baseD + 0.036, 0.012, 1, L.smoothness)),
        matTrim
    ));
    plinthCap.position.set(0, L.plinthH, 0);
    animGroup.add(plinthCap);

    const shaftCore = markNamedPart(makeMesh(
        'tower_shaft_core',
        makeRoundedBox(L.gridW, L.shaftH, L.shaftD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    shaftCore.position.set(0, L.plinthH + L.shaftH * 0.5, 0);
    animGroup.add(shaftCore);

    const corniceDeck = markNamedPart(makeMesh(
        'tower_cornice_deck',
        makeRoundedBox(L.gridW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceDeck.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceDeck);

    // 2. Front Fortified Portal Alcove, Heavy Door, Keystone, Steps & Heraldic Plaque (+Z)
    const portalFrame = markNamedPart(makeMesh(
        'tower_portal_frame',
        makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.085, L.portalRecess, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    portalFrame.position.set(0, L.portalH * 0.5 + 0.14, L.portalCenterZ);
    animGroup.add(portalFrame);

    const portalRecessBackZ = L.portalCenterZ + L.portalD * 0.5 - L.portalRecess;
    const doorLeaf = markNamedPart(makeMesh(
        'tower_portal_door',
        makeRoundedBox(L.portalW - 0.18, L.portalH - 0.17, 0.072, 0.010, 2, 2.4),
        matWood
    ));
    doorLeaf.position.set(0, L.portalH * 0.5 + 0.14, portalRecessBackZ + 0.036);
    animGroup.add(doorLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW - 0.21, 0.068, 0.022, 0.006, 1, 2.6));
    for (const [idx, sy] of [[1, 0.54], [2, 1.34]]) {
        const strap = makeMesh(`portal_iron_strap_${idx}`, strapGeo, matIron);
        strap.position.set(0, sy, portalRecessBackZ + 0.076);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRingGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const doorRing = markNamedPart(makeMesh('portal_handle_ring', doorRingGeo, matBrass));
    doorRing.position.set(0.22, 0.94, portalRecessBackZ + 0.094);
    animGroup.add(doorRing);
    doorRingGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.12], [0.11, 0.12], [0.075, -0.11], [-0.075, -0.11]],
        L.portalD + 0.04, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('portal_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.portalH + 0.16, L.portalCenterZ + 0.01);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const step1 = markNamedPart(makeMesh(
        'portal_step_upper',
        makeRoundedBox(L.portalW + 0.08, 0.14, 0.26, 0.012, 1, 2.5),
        matTrim
    ));
    step1.position.set(0, 0.07, L.baseD * 0.5 + 0.06);
    animGroup.add(step1);

    const step2 = markNamedPart(makeMesh(
        'portal_step_lower',
        makeRoundedBox(L.portalW + 0.20, 0.072, 0.18, 0.010, 1, 2.5),
        matDarkStone
    ));
    step2.position.set(0, 0.036, L.baseD * 0.5 + 0.20);
    animGroup.add(step2);

    const plaqueY = Math.min(L.wallH - L.corniceH - 0.30, L.portalH + 0.50);
    const crestPlaque = markNamedPart(makeMesh(
        'portal_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.36, 0.056, 0.012, 1, 2.5)),
        matBrass
    ));
    crestPlaque.position.set(0, plaqueY, L.shaftD * 0.5 + 0.022);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('portal_crest_decal', crestPlaque, decalCrestMat, [0.28, 0.28], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Rear Fortified Arrow-Slit Embrasure & Drainage Detail (-Z)
    const rearEmbW = 0.56;
    const rearEmbH = 1.06;
    const rearEmbD = 0.16;
    const rearEmb = markNamedPart(makeMesh(
        'rear_arrow_embrasure',
        makeRecessedPanel(rearEmbW, rearEmbH, rearEmbD, 0.08, 0.08, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearEmb.position.set(0, L.plinthH + L.shaftH * 0.52, -L.shaftD * 0.5 - 0.025);
    animGroup.add(rearEmb);

    const rearGlow = markNamedPart(makeMesh(
        'rear_embrasure_glow',
        makeRoundedBox(0.14, 0.72, 0.028, 0.006, 1, 2.4),
        matGlow, false
    ));
    rearGlow.position.set(0, L.plinthH + L.shaftH * 0.52, -L.shaftD * 0.5 - 0.038);
    animGroup.add(rearGlow);

    const barGeo = makeRoundedBox(0.024, 0.78, 0.024, 0.005, 1, 2.5);
    for (const [bi, bx] of [[1, -0.09], [2, 0.09]]) {
        const bar = makeMesh(`rear_grille_bar_${bi}`, barGeo, matIron);
        bar.position.set(bx, L.plinthH + L.shaftH * 0.52, -L.shaftD * 0.5 - 0.068);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const rearSill = makeMesh(
        'rear_embrasure_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(rearEmbW + 0.10, 0.08, 0.14, 0.010, 1, 2.5)),
        matDarkStone
    );
    rearSill.position.set(0, L.plinthH + L.shaftH * 0.52 - rearEmbH * 0.5 - 0.03, -L.shaftD * 0.5 - 0.05);
    animGroup.add(rearSill);

    // 4. Stepped Cornice Corbels (Front & Rear Machicolation Rhythm)
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.18], [0.09, 0.18], [0.09, 0.04], [0.01, -0.14], [-0.08, -0.14]],
        0.13, 0.010, { axis: 'x', cornerRadius: 0.008 }
    ));
    const corbelXs = [-0.74, -0.37, 0.0, 0.37, 0.74];
    for (let i = 0; i < corbelXs.length; i++) {
        const cx = corbelXs[i];
        const cf = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matTrim);
        cf.position.set(cx, L.wallH - L.corniceH - 0.11, L.shaftD * 0.5 + 0.02);
        animGroup.add(cf);

        const cb = makeMesh(`cornice_corbel_b_${i + 1}`, corbelGeo, matTrim);
        cb.position.set(cx, L.wallH - L.corniceH - 0.11, -L.shaftD * 0.5 - 0.02);
        cb.rotation.y = Math.PI;
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    // 5. Protruding Ashlar Stone Relief Blocks (Anti-Tiling Rhythm, strictly inboard of |x| <= 0.84m)
    const ashlarSpecs = [
        [-0.70, L.plinthH + 0.42, L.shaftD * 0.5 + 0.010],
        [0.68, L.plinthH + 0.88, L.shaftD * 0.5 + 0.010],
        [-0.66, L.plinthH + 1.32, L.shaftD * 0.5 + 0.010],
        [0.66, L.plinthH + 0.48, -L.shaftD * 0.5 - 0.010],
        [-0.68, L.plinthH + 1.04, -L.shaftD * 0.5 - 0.010],
        [0.62, L.plinthH + 1.46, -L.shaftD * 0.5 - 0.010]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.028, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        if (ay < L.wallH - L.corniceH - 0.18) {
            const blk = makeMesh(`tower_ashlar_${i + 1}`, ashlarGeo, matTrim);
            blk.position.set(ax, ay, az);
            blk.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(blk);
        }
    }
    ashlarGeo.dispose();

    // 6. Top-Down Modular Stacking Collar, Alignment Cleats & Floor Access Hatch (+Y)
    const stackCollar = markNamedPart(makeMesh(
        'top_stack_collar',
        makeRecessedPanel(1.66, 0.068, 1.22, 0.14, 0.042, 0.010, { upAxis: '+y' }),
        matDarkStone
    ));
    stackCollar.position.set(0, L.wallH + 0.024, 0);
    animGroup.add(stackCollar);

    const topHatch = markNamedPart(makeMesh(
        'top_deck_hatch',
        makeRoundedBox(0.64, 0.036, 0.52, 0.008, 1, 2.4),
        matWood
    ));
    topHatch.position.set(0.14, L.wallH + 0.008, -0.06);
    animGroup.add(topHatch);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, 0.11, 0.008, 1, 2.6));
    const cleatPts = [[-0.78, -0.56], [0.78, -0.56], [-0.78, 0.56], [0.78, 0.56]];
    for (let i = 0; i < cleatPts.length; i++) {
        const cl = makeMesh(`top_stack_cleat_${i + 1}`, cleatGeo, matIron);
        cl.position.set(cleatPts[i][0], L.wallH + 0.022, cleatPts[i][1]);
        animGroup.add(cl);
    }
    cleatGeo.dispose();

    // 7. Structure Knob: Buttress Tier ('flush' | 'reinforced' | 'heavy_bastion')
    if (buttressTier === 'reinforced' || buttressTier === 'heavy_bastion') {
        const bH = L.wallH - L.corniceH - 0.14;
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [
                [-0.06, 0],
                [L.buttressProj + 0.06, 0],
                [L.buttressProj + 0.02, L.plinthH],
                [L.buttressProj * 0.45, bH],
                [-0.06, bH]
            ],
            L.buttressW, 0.012, { axis: 'x', cornerRadius: 0.010 }
        ));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.02, 0.075, L.buttressProj * 0.8 + 0.08, 0.010, 1, 2.5));
        const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.04, 0.28, 0.18, 0.012, 1, 2.4));
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.032, 0.068, L.buttressProj * 0.65 + 0.09, 0.006, 1, 2.7));

        const cornerX = L.gridW * 0.5 - L.buttressW * 0.5 - 0.016;
        const corners = [
            { tag: 'fl', sx: 1, sz: 1 },
            { tag: 'fr', sx: -1, sz: 1 },
            { tag: 'bl', sx: 1, sz: -1 },
            { tag: 'br', sx: -1, sz: -1 }
        ];
        for (const c of corners) {
            const bt = markNamedPart(makeMesh(`tower_buttress_${c.tag}`, buttressGeo, matTrim));
            bt.position.set(c.sx * cornerX, 0, c.sz * (L.shaftD * 0.5));
            if (c.sz < 0) bt.rotation.y = Math.PI;
            animGroup.add(bt);

            const cap = makeMesh(`buttress_cap_${c.tag}`, capGeo, matDarkStone);
            cap.position.set(c.sx * cornerX, bH + 0.02, c.sz * (L.shaftD * 0.5 + L.buttressProj * 0.3));
            animGroup.add(cap);

            if (buttressTier === 'heavy_bastion') {
                const spur = makeMesh(`bastion_spur_${c.tag}`, spurGeo, matDarkStone);
                spur.position.set(c.sx * cornerX, 0.14, c.sz * (L.baseD * 0.5 + 0.09));
                animGroup.add(spur);

                const band = makeMesh(`bastion_iron_band_${c.tag}`, bandGeo, matIron);
                band.position.set(c.sx * cornerX, L.plinthH + L.shaftH * 0.48, c.sz * (L.shaftD * 0.5 + L.buttressProj * 0.35));
                animGroup.add(band);
            }
        }
        buttressGeo.dispose();
        capGeo.dispose();
        spurGeo.dispose();
        bandGeo.dispose();
    }

    // 8. Structure Knob: Twin Wrought-Iron Wall Lanterns
    if (hasWallLanterns) {
        const lanternY = Math.min(L.wallH - L.corniceH - 0.52, 1.82);
        const bracketGeo = makeRoundedBox(0.064, 0.16, 0.16, 0.010, 1, 2.6);
        const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.088, 0.10, 6)));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const baseGeo = makeRoundedBox(0.11, 0.036, 0.11, 0.008, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.62;
            const lz = L.shaftD * 0.5 + 0.12;

            const bracket = markNamedPart(makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(lx, lanternY, L.shaftD * 0.5 + 0.06);
            animGroup.add(bracket);

            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matIron);
            lBase.position.set(lx, lanternY + 0.07, lz);
            animGroup.add(lBase);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
            lCore.position.set(lx, lanternY + 0.145, lz);
            animGroup.add(lCore);

            const lHood = makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron);
            lHood.position.set(lx, lanternY + 0.245, lz);
            animGroup.add(lHood);
        }
        bracketGeo.dispose();
        hoodGeo.dispose();
        coreGeo.dispose();
        baseGeo.dispose();
    }

    // 9. Strongly-Bound Modular Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.28], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_tower', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_tower_base_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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