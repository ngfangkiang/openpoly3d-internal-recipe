// Asset: concrete_foundation_block | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Precast Concrete Foundation) | Rig: static_diorama
// Features: Flush 2m footing, recessed formwork bays, tie-rod cones, rebar dowels, lifting lugs & stencil decals
export const meta = {
    id: 'concrete_foundation_block',
    name: 'Concrete Foundation Block',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stackable_foundation', 'tiling_floor'],
    sceneTags: ['concrete', 'foundation', 'modular', 'construction', 'industrial', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'precast_gray', options: ['precast_gray', 'warm_sandstone', 'industrial_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockHeight: { type: 'number', group: 'proportion', default: 0.64, min: 0.40, max: 0.96, step: 0.08 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'chamfer_slab', options: ['chamfer_slab', 'steel_frame', 'hazard_curb'] },
        hasRebarDowels: { type: 'boolean', group: 'structure', default: true },
        hasLiftingLugs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Precast Foundation',
            values: { colorway: 'precast_gray', accentColor: '', blockHeight: 0.64, topTrimStyle: 'chamfer_slab', hasRebarDowels: true, hasLiftingLugs: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Slab',
            values: { colorway: 'precast_gray', accentColor: '', blockHeight: 0.40, topTrimStyle: 'chamfer_slab', hasRebarDowels: false, hasLiftingLugs: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Steel-Framed Pier',
            values: { colorway: 'industrial_dark', accentColor: '', blockHeight: 0.96, topTrimStyle: 'steel_frame', hasRebarDowels: true, hasLiftingLugs: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Hazard Site Block',
            values: { colorway: 'industrial_dark', accentColor: '#FF9E2C', blockHeight: 0.64, topTrimStyle: 'hazard_curb', hasRebarDowels: true, hasLiftingLugs: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Framed Deck',
            values: { colorway: 'warm_sandstone', accentColor: '#00E5FF', blockHeight: 0.80, topTrimStyle: 'steel_frame', hasRebarDowels: false, hasLiftingLugs: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_concrete_wall_2m',
        'modular_steel_stair_2m',
        'industrial_support_pillar_2m',
        'reinforced_floor_slab_2m'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['precast_gray', 'warm_sandstone', 'industrial_dark'], 'precast_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockHeight = clamp(options.blockHeight, 0.40, 0.96, 0.64);
    const topTrimStyle = pick(options.topTrimStyle, ['chamfer_slab', 'steel_frame', 'hazard_curb'], 'chamfer_slab');
    const hasRebarDowels = options.hasRebarDowels !== undefined ? Boolean(options.hasRebarDowels) : true;
    const hasLiftingLugs = options.hasLiftingLugs !== undefined ? Boolean(options.hasLiftingLugs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, blockHeight, topTrimStyle, hasRebarDowels, hasLiftingLugs, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        precast_gray: { concrete: '#8B929C', dark: '#636A74', steel: '#464E59', rebar: '#5B626C', safety: '#E87A24', hazard: '#E6B422', beacon: '#FF9E2C', ink: '#2B3038' },
        warm_sandstone: { concrete: '#B8A890', dark: '#8D7D67', steel: '#4A4E54', rebar: '#625D56', safety: '#D96B27', hazard: '#D9A726', beacon: '#00E5FF', ink: '#3B342C' },
        industrial_dark: { concrete: '#5E6570', dark: '#424852', steel: '#343B44', rebar: '#4E555F', safety: '#F28524', hazard: '#F0BD24', beacon: '#FF9E2C', ink: '#1E2228' }
    };
    const pal = PALETTES[colorway] || PALETTES.precast_gray;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const footingH = Math.max(0.088, blockHeight * 0.22);
    const deckH = Math.max(0.072, blockHeight * 0.16);
    const midSpanH = blockHeight - footingH - deckH;

    const L = strictLayout({
        tileW: 2.0,
        blockH: blockHeight,
        footingH,
        deckH,
        midSpanH,
        coreW: 1.94,
        coreH: midSpanH + 0.018,
        deckW: 1.976,
        cornerW: 0.16,
        cornerPos: 0.91,
        bayW: 1.48,
        bayH: Math.max(0.18, midSpanH * 0.80),
        bayY: footingH + midSpanH * 0.5,
        hatchW: 0.68,
        rebarPos: 0.72,
        beaconPos: 0.905,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_fnd_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.blockH]
    });
    const matConcreteDark = makeMat('mat_fnd_concrete_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.blockH]
    });
    const matSteel = makeMat('mat_fnd_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matRebar = makeMat('mat_fnd_rebar', 'metal_hardware', {
        color: pal.rebar, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84
    });
    const matSafety = makeMat('mat_fnd_safety_cap', 'primary_surface', {
        color: pal.safety, roughness: 0.44, metalness: 0.04
    });
    const matHazard = makeMat('mat_fnd_hazard_trim', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.06
    });
    const matBeacon = makeMat('mat_fnd_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_fnd_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FND-200 // 40MPa', w * 0.5, h * 0.40, w - 36);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MODULAR LOAD BASE · 2.0M', w * 0.5, h * 0.74, w - 40);
    }, { width: 512, height: 128, roughness: 0.84, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.precast_gray;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fnd_concrete) matByName.mat_fnd_concrete.color.set(p.concrete);
        if (matByName.mat_fnd_concrete_dark) matByName.mat_fnd_concrete_dark.color.set(p.dark);
        if (matByName.mat_fnd_steel) matByName.mat_fnd_steel.color.set(p.steel);
        if (matByName.mat_fnd_rebar) matByName.mat_fnd_rebar.color.set(p.rebar);
        if (matByName.mat_fnd_safety_cap) matByName.mat_fnd_safety_cap.color.set(p.safety);
        if (matByName.mat_fnd_hazard_trim) matByName.mat_fnd_hazard_trim.color.set(p.hazard);
        if (matByName.mat_fnd_beacon) {
            matByName.mat_fnd_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fnd_beacon, bHex, 0.22);
            setNightEmissive(matByName.mat_fnd_beacon, bHex, 1.55);
        }
    });

    const footingBase = markNamedPart(makeMesh(
        'foundation_footing_base',
        makeRoundedBox(L.tileW, L.footingH, L.tileW, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcreteDark
    ));
    footingBase.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footingBase);

    const coreSlab = markNamedPart(makeMesh(
        'foundation_core_slab',
        makeRoundedBox(L.coreW, L.coreH, L.coreW, 0.012, { segments: 1, smoothness: L.smooth }),
        matConcrete
    ));
    coreSlab.position.set(0, L.footingH + L.midSpanH * 0.5, 0);
    animGroup.add(coreSlab);

    const topDeck = markNamedPart(makeMesh(
        'foundation_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.020, { segments: 2, smoothness: L.smooth })),
        matConcrete
    ));
    topDeck.position.set(0, L.blockH - L.deckH * 0.5, 0);
    animGroup.add(topDeck);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.midSpanH + 0.020, L.cornerW, 0.014, 1, L.smooth));
    const cornerCoords = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [sx, sz] = cornerCoords[i];
        const col = markNamedPart(makeMesh(`corner_column_${i + 1}`, cornerGeo, matConcreteDark));
        col.position.set(sx * L.cornerPos, L.footingH + L.midSpanH * 0.5, sz * L.cornerPos);
        animGroup.add(col);
    }
    cornerGeo.dispose();

    const sidePanelN = markNamedPart(makeMesh(
        'side_panel_n',
        makeRecessedPanel(L.bayW, L.bayH, 0.032, 0.036, 0.012, 0.008, { upAxis: '+z' }),
        matConcreteDark
    ));
    sidePanelN.position.set(0, L.bayY, 0.978);
    animGroup.add(sidePanelN);

    const sidePanelS = markNamedPart(makeMesh(
        'side_panel_s',
        makeRecessedPanel(L.bayW, L.bayH, 0.032, 0.036, 0.012, 0.008, { upAxis: '-z' }),
        matConcreteDark
    ));
    sidePanelS.position.set(0, L.bayY, -0.978);
    animGroup.add(sidePanelS);

    const sidePanelE = markNamedPart(makeMesh(
        'side_panel_e',
        makeRecessedPanel(0.032, L.bayH, L.bayW, 0.036, 0.012, 0.008, { upAxis: '+x' }),
        matConcreteDark
    ));
    sidePanelE.position.set(0.978, L.bayY, 0);
    animGroup.add(sidePanelE);

    const sidePanelW = markNamedPart(makeMesh(
        'side_panel_w',
        makeRecessedPanel(0.032, L.bayH, L.bayW, 0.036, 0.012, 0.008, { upAxis: '-x' }),
        matConcreteDark
    ));
    sidePanelW.position.set(-0.978, L.bayY, 0);
    animGroup.add(sidePanelW);

    const tiePlugGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.007], [0.018, 0.014], [0, 0.014]], 10);
    const plugConfigs = [
        { pos: [-0.56, L.bayY, 0.976], rot: [Math.PI * 0.5, 0, 0] },
        { pos: [0.56, L.bayY, 0.976], rot: [Math.PI * 0.5, 0, 0] },
        { pos: [-0.56, L.bayY, -0.976], rot: [-Math.PI * 0.5, 0, 0] },
        { pos: [0.56, L.bayY, -0.976], rot: [-Math.PI * 0.5, 0, 0] },
        { pos: [0.976, L.bayY, -0.56], rot: [0, 0, -Math.PI * 0.5] },
        { pos: [0.976, L.bayY, 0.56], rot: [0, 0, -Math.PI * 0.5] },
        { pos: [-0.976, L.bayY, -0.56], rot: [0, 0, Math.PI * 0.5] },
        { pos: [-0.976, L.bayY, 0.56], rot: [0, 0, Math.PI * 0.5] }
    ];
    for (let i = 0; i < plugConfigs.length; i++) {
        const plug = makeMesh(`tie_plug_${i + 1}`, tiePlugGeo, matSteel);
        plug.position.set(plugConfigs[i].pos[0], plugConfigs[i].pos[1], plugConfigs[i].pos[2]);
        plug.rotation.set(plugConfigs[i].rot[0], plugConfigs[i].rot[1], plugConfigs[i].rot[2]);
        animGroup.add(plug);
    }
    tiePlugGeo.dispose();

    const decalH = Math.min(0.11, Math.max(0.08, L.bayH - 0.084));
    mountSurfaceDecal('decal_stencil_front', sidePanelN, matStencil, [0.46, decalH], {
        face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.0045
    });
    mountSurfaceDecal('decal_stencil_back', sidePanelS, matStencil, [0.46, decalH], {
        face: '-z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.0045
    });

    const topHatchRecess = markNamedPart(makeMesh(
        'top_hatch_recess',
        makeRecessedPanel(L.hatchW, 0.028, L.hatchW, 0.052, 0.008, 0.006, { upAxis: '+y' }),
        matConcreteDark
    ));
    topHatchRecess.position.set(0, L.blockH + 0.008, 0);
    animGroup.add(topHatchRecess);

    const topHatchPlate = markNamedPart(makeMesh(
        'top_hatch_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW - 0.13, 0.016, L.hatchW - 0.13, 0.006, 1, 2.5)),
        matSteel
    ));
    topHatchPlate.position.set(0, L.blockH + 0.017, 0);
    animGroup.add(topHatchPlate);

    const seamLen = 0.58;
    const seamGeoX = makeRoundedBox(seamLen, 0.012, 0.024, 0.004, 1, 2.4);
    const seamGeoZ = makeRoundedBox(0.024, 0.012, seamLen, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'pos' : 'neg';
        const sx = makeMesh(`top_seam_x_${tag}`, seamGeoX, matConcreteDark);
        sx.position.set(sgn * (L.hatchW * 0.5 + seamLen * 0.5 + 0.01), L.blockH + 0.002, 0);
        const sz = makeMesh(`top_seam_z_${tag}`, seamGeoZ, matConcreteDark);
        sz.position.set(0, L.blockH + 0.002, sgn * (L.hatchW * 0.5 + seamLen * 0.5 + 0.01));
        animGroup.add(sx, sz);
    }
    seamGeoX.dispose();
    seamGeoZ.dispose();

    const beaconHousingGeo = makeRoundedBox(0.072, 0.016, 0.072, 0.006, 1, 2.5);
    const beaconLensGeo = makeRoundedBox(0.044, 0.010, 0.044, 0.004, 1, 2.4);
    for (let i = 0; i < cornerCoords.length; i++) {
        const [sx, sz] = cornerCoords[i];
        const housing = makeMesh(`corner_beacon_base_${i + 1}`, beaconHousingGeo, matSteel);
        housing.position.set(sx * L.beaconPos, L.blockH + 0.004, sz * L.beaconPos);
        const lens = makeMesh(`corner_beacon_led_${i + 1}`, beaconLensGeo, matBeacon, false);
        lens.position.set(sx * L.beaconPos, L.blockH + 0.012, sz * L.beaconPos);
        animGroup.add(housing, lens);
    }
    beaconHousingGeo.dispose();
    beaconLensGeo.dispose();

    if (topTrimStyle === 'steel_frame') {
        const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.036, 0.056, 0.008, 1, 2.6));
        const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.036, 1.76, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'pos' : 'neg';
            const rx = markNamedPart(makeMesh(`top_steel_rail_x_${tag}`, railGeoX, matSteel));
            rx.position.set(0, L.blockH + 0.008, sgn * 0.945);
            const rz = markNamedPart(makeMesh(`top_steel_rail_z_${tag}`, railGeoZ, matSteel));
            rz.position.set(sgn * 0.945, L.blockH + 0.008, 0);
            animGroup.add(rx, rz);
        }
        railGeoX.dispose();
        railGeoZ.dispose();
    } else if (topTrimStyle === 'hazard_curb') {
        const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.048, 0.064, 0.010, 1, 2.5));
        const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.048, 1.52, 0.010, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'pos' : 'neg';
            const cx = markNamedPart(makeMesh(`top_hazard_curb_x_${tag}`, curbGeoX, matHazard));
            cx.position.set(0, L.blockH + 0.016, sgn * 0.935);
            const cz = markNamedPart(makeMesh(`top_hazard_curb_z_${tag}`, curbGeoZ, matHazard));
            cz.position.set(sgn * 0.935, L.blockH + 0.016, 0);
            animGroup.add(cx, cz);
        }
        curbGeoX.dispose();
        curbGeoZ.dispose();
    }

    if (hasRebarDowels) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.022, 0.18, 0.006, 1, 2.6));
        const dowelGeo = makeLatheProfile([
            [0, 0], [0.013, 0], [0.013, 0.022], [0.016, 0.027], [0.013, 0.032],
            [0.013, 0.058], [0.016, 0.063], [0.013, 0.068],
            [0.013, 0.094], [0.016, 0.099], [0.013, 0.104], [0.013, 0.132], [0, 0.132]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, 0], [0.018, 0], [0.020, 0.016], [0.032, 0.022], [0.032, 0.034], [0.022, 0.042], [0, 0.042]
        ], 12);

        for (let i = 0; i < cornerCoords.length; i++) {
            const [sx, sz] = cornerCoords[i];
            const px = sx * L.rebarPos;
            const pz = sz * L.rebarPos;
            const plate = markNamedPart(makeMesh(`rebar_plate_${i + 1}`, plateGeo, matSteel));
            plate.position.set(px, L.blockH + 0.006, pz);
            const dowel = markNamedPart(makeMesh(`rebar_dowel_${i + 1}`, dowelGeo, matRebar));
            dowel.position.set(px, L.blockH + 0.012, pz);
            const cap = makeMesh(`rebar_cap_${i + 1}`, capGeo, matSafety);
            cap.position.set(px, L.blockH + 0.128, pz);
            animGroup.add(plate, dowel, cap);
        }
        plateGeo.dispose();
        dowelGeo.dispose();
        capGeo.dispose();
    }

    if (hasLiftingLugs) {
        const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.088, 0.12, 0.006, 1, 2.6));
        const rRing = 0.032;
        const lugRingGeo = new THREE.TorusGeometry(rRing, 0.009, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'e' : 'w';
            const lugBase = markNamedPart(makeMesh(`lifting_lug_base_${tag}`, lugBaseGeo, matSteel));
            lugBase.position.set(sgn * 0.974, L.bayY, 0);
            const lugRing = markNamedPart(makeMesh(`lifting_lug_ring_${tag}`, lugRingGeo, matSteel));
            lugRing.position.set(sgn * 0.984, L.bayY, 0);
            lugRing.rotation.y = Math.PI * 0.5;
            animGroup.add(lugBase, lugRing);
        }
        lugBaseGeo.dispose();
        lugRingGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.blockH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_foundation_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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