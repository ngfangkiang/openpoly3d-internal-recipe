// Asset: victorian_chemistry_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Victorian Lecture Hall Chemistry Bench with recessed pedestals, prismatic drawers,
// outward-swinging cabinet doors, porcelain sink, gas turrets, reagent gallery, and glassware rig.

export const meta = {
    id: 'victorian_chemistry_bench',
    name: 'Victorian Lecture Hall Chemistry Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['victorian', 'lecture_hall', 'chemistry', 'bench', 'lab', 'school', 'wood', 'brass', 'glassware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_slate', options: ['mahogany_slate', 'aged_oak_soapstone', 'ebony_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasGlasswareRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Bench', values: { colorway: 'mahogany_slate', accentColor: '', widthSpan: 1.80, hasGlasswareRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Prep Bench', values: { colorway: 'aged_oak_soapstone', accentColor: '', widthSpan: 1.40, hasGlasswareRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Lecture Demo', values: { colorway: 'ebony_brass', accentColor: '', widthSpan: 2.20, hasGlasswareRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Experiment', values: { colorway: 'mahogany_slate', accentColor: '#2EE6A6', widthSpan: 2.00, hasGlasswareRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cleared Soapstone Bench', values: { colorway: 'aged_oak_soapstone', accentColor: '#FF9E2C', widthSpan: 1.60, hasGlasswareRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_lecture_lectern', 'victorian_reagent_cabinet', 'victorian_brass_microscope', 'victorian_tiered_bench_seat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_slate', 'aged_oak_soapstone', 'ebony_brass'], 'mahogany_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasGlasswareRig = options.hasGlasswareRig !== undefined ? Boolean(options.hasGlasswareRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlasswareRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        mahogany_slate: {
            wood: '#6D3B26', woodDark: '#472315', slate: '#363C45', ceramic: '#F2ECE1',
            brass: '#D4A24C', iron: '#323840', rubber: '#26292E',
            bottleAmber: '#9E531A', bottleCobalt: '#254C9A', liquid: '#2EE6A6', flame: '#FF9E2C'
        },
        aged_oak_soapstone: {
            wood: '#8F6239', woodDark: '#5D3D21', slate: '#555E66', ceramic: '#F5F0E6',
            brass: '#C99846', iron: '#3A4048', rubber: '#2B2E33',
            bottleAmber: '#A85C20', bottleCobalt: '#2C638C', liquid: '#3AD4FF', flame: '#FFB347'
        },
        ebony_brass: {
            wood: '#332C2B', woodDark: '#1F1A1A', slate: '#2A2F38', ceramic: '#EFECE6',
            brass: '#DFB054', iron: '#282D34', rubber: '#1F2227',
            bottleAmber: '#B05A1E', bottleCobalt: '#344EA6', liquid: '#FF5C8A', flame: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_slate;
    const liquidHex = resolveHex(accentColor, pal.liquid);
    const flameHex = pal.flame;

    const benchW = widthSpan * S;
    const benchH = 0.77 * S;
    const benchD = 0.78 * S;
    const topThick = 0.052 * S;
    const plinthH = 0.078 * S;
    const bodyW = benchW - 0.08 * S;
    const bodyD = benchD - 0.07 * S;
    const apronH = 0.145 * S;
    const cabH = benchH - topThick - plinthH - apronH;
    const pedW = Math.min(0.46 * S, bodyW * 0.29);
    const kneeW = bodyW - pedW * 2;
    const drawerStroke = 0.28 * S;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, plinthH, bodyW, bodyD, apronH, cabH, pedW, kneeW,
        drawerStroke,
        drawerH: apronH - 0.024 * S,
        drawerD: bodyD - 0.14 * S,
        shelfW: benchW * 0.64,
        shelfH: 0.24 * S,
        shelfD: 0.155 * S,
        sinkW: 0.34 * S,
        sinkD: 0.28 * S,
        sinkH: 0.045 * S,
        rLatheSeg: lodSeg(12, 8),
        doorMaxDeg: 102
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matSlate = makeMat('mat_slate_top', 'stone_mineral', { color: pal.slate, roughness: 0.60, metalness: 0.04, microKind: 'stone' });
    const matCeramic = makeMat('mat_ceramic_sink', 'primary_surface', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_iron', 'metal_hardware', { color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82 });
    const matRubber = makeMat('mat_rubber_hose', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_glass_clear', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
        depthWrite: false, side: THREE.FrontSide
    });
    const matAmberGlass = makeMat('mat_amber_bottle', 'glass_clear', {
        color: pal.bottleAmber, roughness: 0.14, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matCobaltGlass = makeMat('mat_cobalt_bottle', 'glass_clear', {
        color: pal.bottleCobalt, roughness: 0.14, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matLiquid = makeMat('mat_reagent_liquid', 'emissive_core', {
        color: liquidHex, roughness: 0.14, metalness: 0.06,
        emissive: liquidHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: liquidHex, dayEmissiveIntensity: 0.28,
        nightEmissive: liquidHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
        color: flameHex, roughness: 0.10, metalness: 0.02,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#251D17';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL CHEMICAL THEATRE', w * 0.5, h * 0.36, w - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('DEMONSTRATION BENCH IV · EST. 1884', w * 0.5, h * 0.67, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_slate;
        const liq = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_slate_top) matByName.mat_slate_top.color.set(p.slate);
        if (matByName.mat_ceramic_sink) matByName.mat_ceramic_sink.color.set(p.ceramic);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
        if (matByName.mat_amber_bottle) matByName.mat_amber_bottle.color.set(p.bottleAmber);
        if (matByName.mat_cobalt_bottle) matByName.mat_cobalt_bottle.color.set(p.bottleCobalt);
        if (matByName.mat_reagent_liquid) {
            matByName.mat_reagent_liquid.color.set(liq);
            setDayEmissive(matByName.mat_reagent_liquid, liq, 0.28);
            setNightEmissive(matByName.mat_reagent_liquid, liq, 1.45);
        }
        if (matByName.mat_burner_flame) {
            matByName.mat_burner_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_burner_flame, p.flame, 0.42);
            setNightEmissive(matByName.mat_burner_flame, p.flame, 1.65);
        }
    });

    // --- 1. Plinth Base & Continuous Under-Structure ---
    const plinth = markNamedPart(makeMesh('bench_plinth_base', makeRoundedBox(L.bodyW + 0.02 * S, L.plinthH, L.bodyD + 0.015 * S, 0.010 * S, 2, smoothVal), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pedY = L.plinthH + L.cabH * 0.5 - 0.004 * S;
    const pedOffsetX = L.bodyW * 0.5 - L.pedW * 0.5;
    const pedRecessD = L.bodyD * 0.72;
    const doorOpenRad = openAmount * THREE.MathUtils.degToRad(L.doorMaxDeg);
    const openDoorOffsets = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * pedOffsetX;
        const ped = markNamedPart(makeMesh(`bench_pedestal_${tag}`, makeRecessedPanel(L.pedW, L.cabH + 0.008 * S, L.bodyD, 0.032 * S, pedRecessD, 0.006 * S, { upAxis: '+z' }), matWood));
        ped.position.set(px, pedY, 0);
        animGroup.add(ped);

        const intShelf = makeMesh(`pedestal_shelf_${tag}`, makeRoundedBox(L.pedW - 0.072 * S, 0.022 * S, pedRecessD - 0.05 * S, 0.005 * S, 1, 2.5), matWoodDark);
        intShelf.position.set(px, pedY - 0.01 * S, L.bodyD * 0.5 - pedRecessD * 0.52);
        animGroup.add(intShelf);

        const storedJarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.11 * S], [0.024 * S, 0.135 * S], [0.028 * S, 0.16 * S], [0, 0.16 * S]], L.rLatheSeg);
        const storedJar = makeMesh(`pedestal_jar_${tag}`, storedJarGeo, sgn > 0 ? matAmberGlass : matCobaltGlass);
        storedJar.position.set(px - sgn * 0.04 * S, pedY + 0.001 * S, L.bodyD * 0.5 - pedRecessD * 0.55);
        animGroup.add(storedJar);
        storedJarGeo.dispose();

        const sideTrim = makeMesh(`pedestal_side_panel_${tag}`, makeRecessedPanel(0.022 * S, L.cabH - 0.06 * S, L.bodyD - 0.10 * S, 0.030 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideTrim.position.set(px + sgn * (L.pedW * 0.5 + 0.004 * S), pedY, 0);
        animGroup.add(sideTrim);

        // Hinged Cabinet Door (outer edge hinge, swings outward toward +Z)
        const doorW = L.pedW - 0.026 * S;
        const doorH = L.cabH - 0.020 * S;
        const doorThick = 0.024 * S;
        const hingeX = px + sgn * (doorW * 0.5);
        const hingeZ = L.bodyD * 0.5 + 0.008 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, pedY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, L.doorMaxDeg] : [-L.doorMaxDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * doorOpenRad, 0] });
        openDoorOffsets[tag] = doorOff;

        const doorPanel = markNamedPart(makeMesh(`bench_door_${tag}`, makeRecessedPanel(doorW, doorH, doorThick, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(-sgn * doorW * 0.5, 0, doorThick * 0.5);
        const doorKnobGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, 0.014 * S], [0.017 * S, 0.024 * S], [0.012 * S, 0.034 * S], [0, 0.036 * S]], 10);
        const doorKnob = makeMesh(`bench_door_knob_${tag}`, doorKnobGeo, matBrass);
        doorKnob.rotation.x = Math.PI * 0.5;
        doorKnob.position.set(-sgn * (doorW - 0.055 * S), 0.04 * S, doorThick + 0.002 * S);
        doorOff.add(doorPanel, doorKnob);
        doorKnobGeo.dispose();

        for (const hy of [-0.14 * S, 0.14 * S]) {
            const hingeBarrel = makeMesh(`door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.044 * S, 8), matBrass);
            hingeBarrel.position.set(0, hy, 0.004 * S);
            doorOff.add(hingeBarrel);
        }
    }

    // Center knee-well modesty back wall & lower stretcher rail
    const kneeBackThick = 0.036 * S;
    const kneeBack = markNamedPart(makeMesh('bench_knee_back_wall', makeRoundedBox(L.kneeW + 0.02 * S, L.cabH + 0.01 * S, kneeBackThick, 0.008 * S, 1, 2.5), matWoodDark));
    kneeBack.position.set(0, pedY, -L.bodyD * 0.5 + kneeBackThick * 0.5 + 0.016 * S);
    const kneeFootRail = makeMesh('bench_knee_footrail', makeRoundedBox(L.kneeW + 0.04 * S, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
    kneeFootRail.position.set(0, L.plinthH + 0.045 * S, 0.02 * S);
    animGroup.add(kneeBack, kneeFootRail);

    // --- 2. Upper Apron Frame & Three Prismatic Sliding Drawers ---
    const apronY = L.plinthH + L.cabH + L.apronH * 0.5 - 0.006 * S;
    const apronShell = makeMesh('bench_apron_carcass', makeRoundedBox(L.bodyW, L.apronH + 0.008 * S, L.bodyD - 0.04 * S, 0.008 * S, 1, 2.5), matWoodDark);
    apronShell.position.set(0, apronY, -0.02 * S);
    animGroup.add(apronShell);

    const drawerSpecs = [
        { tag: 'l', x: pedOffsetX, w: L.pedW - 0.036 * S },
        { tag: 'c', x: 0, w: L.kneeW - 0.044 * S },
        { tag: 'r', x: -pedOffsetX, w: L.pedW - 0.036 * S }
    ];
    let drawerCOff = animGroup;
    for (const ds of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${ds.tag}_pivot`, animGroup, [ds.x, apronY, L.bodyD * 0.5 + 0.004 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${ds.tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (ds.tag === 'c') drawerCOff = dOff;

        const dBox = markNamedPart(makeMesh(`bench_drawer_box_${ds.tag}`, makeRecessedPanel(ds.w - 0.016 * S, L.drawerH - 0.014 * S, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`bench_drawer_front_${ds.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(ds.w, L.drawerH, 0.024 * S, 0.007 * S, 2, smoothVal)), matWood);
        dFront.position.set(0, 0, 0.010 * S);
        const dPull = makeMesh(`bench_drawer_pull_${ds.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.11 * S, ds.w * 0.34), 0.028 * S, 0.022 * S, 0.008 * S, 1, 2.5)), matBrass);
        dPull.position.set(0, -0.004 * S, 0.028 * S);
        const dTagPlate = makeMesh(`bench_drawer_tag_${ds.tag}`, makeRoundedBox(0.072 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.6), matBrass);
        dTagPlate.position.set(0, 0.032 * S, 0.023 * S);
        dOff.add(dBox, dFront, dPull, dTagPlate);
    }

    // --- 3. Rear Audience-Facing Victorian Wainscoting & Royal Plaque (-Z Face) ---
    const rearPanelY = L.plinthH + (L.cabH + L.apronH) * 0.5 - 0.006 * S;
    const rearPanelH = L.cabH + L.apronH - 0.04 * S;
    const rearPanelZ = -L.bodyD * 0.5 - 0.006 * S;
    const rearBayW = (L.bodyW - 0.08 * S) / 3;
    let rearCenterPanel = null;

    for (const [idx, tag] of ['l', 'c', 'r'].entries()) {
        const bx = (1 - idx) * (rearBayW + 0.016 * S);
        const panel = markNamedPart(makeMesh(`bench_rear_wainscot_${tag}`, makeRecessedPanel(rearBayW, rearPanelH, 0.026 * S, 0.042 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        panel.rotation.y = Math.PI;
        panel.position.set(bx, rearPanelY, rearPanelZ);
        animGroup.add(panel);
        if (tag === 'c') rearCenterPanel = panel;
    }

    const plaqueW = Math.min(0.46 * S, rearBayW * 0.82);
    const plaqueH = 0.175 * S;
    const plaqueFrame = markNamedPart(makeMesh('bench_royal_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, rearCenterPanel, '-z', 0.002 * S, [0, 0.05 * S, 0], animGroup);
    mountSurfaceDecal('bench_royal_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 4. Acid-Resistant Slate Tabletop & Porcelain Lab Sink ---
    const slateTop = markNamedPart(makeMesh('bench_slate_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.014 * S, 2, smoothVal)), matSlate));
    slateTop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(slateTop);

    // Brass corner edge brackets on slate slab
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bracket = makeMesh(`slate_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.055 * S, L.topThick + 0.006 * S, 0.055 * S, 0.008 * S, 1, 2.5), matBrass);
            bracket.position.set(sx * (L.benchW * 0.5 - 0.022 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.022 * S));
            animGroup.add(bracket);
        }
    }

    // Raised-rim recessed porcelain sink basin on right (-X) side
    const sinkX = -L.benchW * 0.34;
    const sinkZ = 0.06 * S;
    const sinkBasin = markNamedPart(makeMesh('bench_porcelain_sink', makeRecessedPanel(L.sinkW, L.sinkH, L.sinkD, 0.026 * S, L.sinkH * 0.72, 0.008 * S, { upAxis: '+y' }), matCeramic));
    sinkBasin.position.set(sinkX, L.benchH + L.sinkH * 0.5 - 0.006 * S, sinkZ);
    const sinkDrain = makeMesh('bench_sink_drain', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.006 * S, 10), matBrass);
    sinkDrain.position.set(sinkX, L.benchH + 0.008 * S, sinkZ);
    animGroup.add(sinkBasin, sinkDrain);

    // Victorian swan-neck brass laboratory faucet behind sink
    const faucetX = sinkX;
    const faucetZ = sinkZ - L.sinkD * 0.5 - 0.032 * S;
    const faucetBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const faucetBase = makeMesh('bench_faucet_base', faucetBaseGeo, matBrass);
    faucetBase.position.set(faucetX, L.benchH - 0.004 * S, faucetZ);
    const faucetNeckGeo = makeTaperedTube([
        [faucetX, L.benchH + 0.02 * S, faucetZ],
        [faucetX, L.benchH + 0.19 * S, faucetZ],
        [faucetX, L.benchH + 0.25 * S, faucetZ + 0.055 * S],
        [faucetX, L.benchH + 0.22 * S, faucetZ + 0.115 * S],
        [faucetX, L.benchH + 0.16 * S, faucetZ + 0.125 * S]
    ], [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S, 0.008 * S], 14, 8);
    const faucetNeck = markNamedPart(makeMesh('bench_brass_faucet', faucetNeckGeo, matBrass));
    const faucetValve = makeMesh('bench_faucet_handle', makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    faucetValve.position.set(faucetX + 0.038 * S, L.benchH + 0.065 * S, faucetZ);
    animGroup.add(faucetBase, faucetNeck, faucetValve);
    faucetBaseGeo.dispose();

    // Twin brass gas turret taps along rear bench rim
    const turretGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.025 * S], [0.016 * S, 0.065 * S], [0.018 * S, 0.075 * S], [0, 0.075 * S]], 10);
    const gasTurretX = L.benchW * 0.12;
    const gasTurretZ = -L.benchD * 0.24;
    for (const [idx, tx] of [gasTurretX, -L.benchW * 0.12].entries()) {
        const turret = makeMesh(`bench_gas_turret_${idx + 1}`, turretGeo, matBrass);
        turret.position.set(tx, L.benchH - 0.004 * S, gasTurretZ);
        const barb = makeMesh(`bench_gas_barb_${idx + 1}`, new THREE.CylinderGeometry(0.005 * S, 0.007 * S, 0.042 * S, 8), matBrass);
        barb.rotation.x = Math.PI * 0.5;
        barb.position.set(tx, L.benchH + 0.045 * S, gasTurretZ + 0.024 * S);
        const lever = makeMesh(`bench_gas_lever_${idx + 1}`, makeRoundedBox(0.034 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
        lever.position.set(tx, L.benchH + 0.078 * S, gasTurretZ);
        animGroup.add(turret, barb, lever);
    }
    turretGeo.dispose();

    // --- 5. Rear Raised Victorian Reagent Gallery Shelf & Apothecary Bottles ---
    const shelfZ = -L.benchD * 0.5 + L.shelfD * 0.5 + 0.025 * S;
    const shelfTopY = L.benchH + L.shelfH;
    const shelfBoard = markNamedPart(makeMesh('bench_reagent_shelf', makeRoundedBox(L.shelfW, 0.028 * S, L.shelfD, 0.008 * S, 2, smoothVal), matWood));
    shelfBoard.position.set(0, shelfTopY - 0.014 * S, shelfZ);
    animGroup.add(shelfBoard);

    const postGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.03 * S], [0.012 * S, L.shelfH * 0.5], [0.017 * S, L.shelfH - 0.03 * S], [0.012 * S, L.shelfH + 0.042 * S], [0, L.shelfH + 0.048 * S]], 10);
    for (const sx of [-1, 1]) {
        const px = sx * (L.shelfW * 0.5 - 0.048 * S);
        const post = makeMesh(`reagent_shelf_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matBrass);
        post.position.set(px, L.benchH - 0.004 * S, shelfZ);
        animGroup.add(post);
    }
    postGeo.dispose();

    makeStrutBetween('reagent_gallery_rail_front', [-L.shelfW * 0.5 + 0.048 * S, shelfTopY + 0.036 * S, shelfZ + L.shelfD * 0.36], [L.shelfW * 0.5 - 0.048 * S, shelfTopY + 0.036 * S, shelfZ + L.shelfD * 0.36], 0.006 * S, matBrass, { parent: animGroup });
    makeStrutBetween('reagent_gallery_rail_back', [-L.shelfW * 0.5 + 0.048 * S, shelfTopY + 0.036 * S, shelfZ - L.shelfD * 0.36], [L.shelfW * 0.5 - 0.048 * S, shelfTopY + 0.036 * S, shelfZ - L.shelfD * 0.36], 0.006 * S, matBrass, { parent: animGroup });

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.088 * S], [0.016 * S, 0.112 * S],
        [0.016 * S, 0.132 * S], [0.022 * S, 0.145 * S], [0.014 * S, 0.162 * S], [0, 0.164 * S]
    ], L.rLatheSeg);
    const bottleXFracs = [-0.34, -0.11, 0.12, 0.35];
    for (const [idx, xf] of bottleXFracs.entries()) {
        const bx = xf * L.shelfW;
        const bMat = idx % 2 === 0 ? matAmberGlass : matCobaltGlass;
        const bottle = makeMesh(`reagent_bottle_${idx + 1}`, bottleGeo, bMat);
        bottle.position.set(bx, shelfTopY - 0.002 * S, shelfZ);
        bottle.scale.setScalar(idx % 2 === 0 ? 1.0 : 0.88);
        const labelBand = makeMesh(`reagent_bottle_label_${idx + 1}`, new THREE.CylinderGeometry(0.0348 * S, 0.0348 * S, 0.036 * S, 10), matCeramic);
        labelBand.position.set(bx, shelfTopY + 0.046 * S, shelfZ);
        labelBand.scale.setScalar(idx % 2 === 0 ? 1.0 : 0.88);
        animGroup.add(bottle, labelBand);
    }
    bottleGeo.dispose();

    // --- 6. Hero Chemistry Glassware Apparatus & Brass Lecture Lamp (Structure Knob) ---
    if (hasGlasswareRig) {
        const standX = L.benchW * 0.24;
        const standZ = 0.04 * S;

        // Cast-iron retort stand & vertical brass rod
        const standBase = markNamedPart(makeMesh('retort_stand_base', makeRoundedBox(0.18 * S, 0.022 * S, 0.24 * S, 0.008 * S, 2, 2.5), matIron));
        standBase.position.set(standX, L.benchH + 0.008 * S, standZ);
        const standRod = makeMesh('retort_stand_rod', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.48 * S, 8), matBrass);
        standRod.position.set(standX + 0.055 * S, L.benchH + 0.245 * S, standZ - 0.065 * S);
        animGroup.add(standBase, standRod);

        // Bunsen burner + rubber gas hose to rear turret + glowing flame
        const burnerGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.018 * S], [0.014 * S, 0.032 * S], [0.011 * S, 0.115 * S], [0.014 * S, 0.122 * S], [0, 0.122 * S]], 10);
        const burner = markNamedPart(makeMesh('bunsen_burner', burnerGeo, matBrass));
        burner.position.set(standX - 0.015 * S, L.benchH + 0.016 * S, standZ + 0.02 * S);
        const flameGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.048 * S], [0, 0.072 * S]], 10);
        const flame = markNamedPart(makeMesh('bunsen_flame', flameGeo, matFlame, false));
        flame.position.set(standX - 0.015 * S, L.benchH + 0.132 * S, standZ + 0.02 * S);
        const gasHoseGeo = makeTaperedTube([
            [gasTurretX, L.benchH + 0.045 * S, gasTurretZ + 0.040 * S],
            [gasTurretX + 0.03 * S, L.benchH + 0.012 * S, -0.06 * S],
            [standX - 0.06 * S, L.benchH + 0.014 * S, standZ + 0.01 * S],
            [standX - 0.022 * S, L.benchH + 0.036 * S, standZ + 0.02 * S]
        ], 0.007 * S, 12, 8);
        const gasHose = makeMesh('bunsen_gas_hose', gasHoseGeo, matRubber);
        animGroup.add(burner, flame, gasHose);
        burnerGeo.dispose(); flameGeo.dispose();

        // Clamp arm + boiling round-bottom flask + glowing reagent liquid
        const flaskX = standX - 0.015 * S;
        const flaskY = L.benchH + 0.22 * S;
        const flaskZ = standZ + 0.02 * S;
        makeStrutBetween('retort_clamp_arm', [standX + 0.055 * S, flaskY + 0.095 * S, standZ - 0.065 * S], [flaskX, flaskY + 0.095 * S, flaskZ], 0.007 * S, matIron, { parent: animGroup });
        const clampCollar = makeMesh('retort_clamp_collar', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12), matIron);
        clampCollar.rotation.x = Math.PI * 0.5;
        clampCollar.position.set(flaskX, flaskY + 0.095 * S, flaskZ);

        const boilingGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.006 * S], [0.062 * S, 0.038 * S], [0.056 * S, 0.074 * S],
            [0.020 * S, 0.096 * S], [0.020 * S, 0.145 * S], [0.026 * S, 0.152 * S], [0, 0.152 * S]
        ], L.rLatheSeg);
        const boilingFlask = markNamedPart(makeMesh('boiling_flask_glass', boilingGeo, matGlass, false));
        boilingFlask.position.set(flaskX, flaskY, flaskZ);

        const liquidGeo = makeLatheProfile([[0, 0.008 * S], [0.032 * S, 0.012 * S], [0.054 * S, 0.040 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 10);
        const boilingLiquid = makeMesh('boiling_flask_liquid', liquidGeo, matLiquid, false);
        boilingLiquid.position.set(flaskX, flaskY, flaskZ);
        const corkStopper = makeMesh('boiling_flask_stopper', new THREE.CylinderGeometry(0.020 * S, 0.016 * S, 0.026 * S, 10), matWood);
        corkStopper.position.set(flaskX, flaskY + 0.154 * S, flaskZ);
        animGroup.add(clampCollar, boilingFlask, boilingLiquid, corkStopper);
        boilingGeo.dispose(); liquidGeo.dispose();

        // Receiving Erlenmeyer flask & arched glass distillation tube
        const recvX = standX - 0.25 * S;
        const recvZ = standZ + 0.08 * S;
        const erlenGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.054 * S, 0.016 * S], [0.020 * S, 0.098 * S],
            [0.020 * S, 0.132 * S], [0.025 * S, 0.138 * S], [0, 0.138 * S]
        ], L.rLatheSeg);
        const erlenFlask = markNamedPart(makeMesh('erlenmeyer_flask_glass', erlenGeo, matGlass, false));
        erlenFlask.position.set(recvX, L.benchH - 0.002 * S, recvZ);
        const erlenLiqGeo = makeLatheProfile([[0, 0.006 * S], [0.050 * S, 0.006 * S], [0.036 * S, 0.046 * S], [0, 0.046 * S]], 10);
        const erlenLiq = makeMesh('erlenmeyer_flask_liquid', erlenLiqGeo, matLiquid, false);
        erlenLiq.position.set(recvX, L.benchH - 0.002 * S, recvZ);
        const distTubeGeo = makeTaperedTube([
            [flaskX, flaskY + 0.162 * S, flaskZ],
            [flaskX - 0.04 * S, flaskY + 0.215 * S, flaskZ + 0.01 * S],
            [(flaskX + recvX) * 0.5, L.benchH + 0.275 * S, (flaskZ + recvZ) * 0.5],
            [recvX + 0.02 * S, L.benchH + 0.195 * S, recvZ],
            [recvX, L.benchH + 0.125 * S, recvZ]
        ], 0.0065 * S, 14, 8);
        const distTube = makeMesh('distillation_glass_tube', distTubeGeo, matGlass, false);
        animGroup.add(erlenFlask, erlenLiq, distTube);
        erlenGeo.dispose(); erlenLiqGeo.dispose();

        // Wooden Test Tube Rack + 3 test tubes in center-front workspace
        const rackX = -0.02 * S;
        const rackZ = 0.15 * S;
        const rackBase = markNamedPart(makeMesh('test_tube_rack_base', makeRoundedBox(0.18 * S, 0.016 * S, 0.068 * S, 0.004 * S, 1, 2.5), matWoodDark));
        rackBase.position.set(rackX, L.benchH + 0.006 * S, rackZ);
        const rackTop = makeMesh('test_tube_rack_top', makeRoundedBox(0.18 * S, 0.014 * S, 0.062 * S, 0.004 * S, 1, 2.5), matWoodDark);
        rackTop.position.set(rackX, L.benchH + 0.088 * S, rackZ);
        animGroup.add(rackBase, rackTop);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`rack_post_${sx > 0 ? 'l' : 'r'}`, [rackX + sx * 0.074 * S, L.benchH + 0.01 * S, rackZ], [rackX + sx * 0.074 * S, L.benchH + 0.088 * S, rackZ], 0.007 * S, matBrass, { parent: animGroup });
        }
        const tubeGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.006 * S], [0.010 * S, 0.125 * S], [0.012 * S, 0.130 * S], [0, 0.130 * S]], 8);
        for (const [idx, ox] of [-0.044 * S, 0, 0.044 * S].entries()) {
            const tt = makeMesh(`test_tube_${idx + 1}`, tubeGeo, matGlass, false);
            tt.position.set(rackX + ox, L.benchH + 0.012 * S, rackZ);
            const tLiq = makeMesh(`test_tube_liquid_${idx + 1}`, new THREE.CylinderGeometry(0.0078 * S, 0.0078 * S, 0.052 * S, 8), idx === 1 ? matLiquid : (idx === 0 ? matAmberGlass : matCobaltGlass), false);
            tLiq.position.set(rackX + ox, L.benchH + 0.042 * S, rackZ);
            animGroup.add(tt, tLiq);
        }
        tubeGeo.dispose();

        // Victorian Brass Gooseneck Lecture Lamp (left-rear corner)
        const lampX = L.benchW * 0.42;
        const lampZ = -L.benchD * 0.28;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.022 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 12);
        const lampBase = markNamedPart(makeMesh('lecture_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.benchH - 0.004 * S, lampZ);
        const lampNeckGeo = makeTaperedTube([
            [lampX, L.benchH + 0.036 * S, lampZ],
            [lampX + 0.02 * S, L.benchH + 0.28 * S, lampZ - 0.02 * S],
            [lampX - 0.04 * S, L.benchH + 0.42 * S, lampZ + 0.04 * S],
            [lampX - 0.10 * S, L.benchH + 0.39 * S, lampZ + 0.10 * S]
        ], 0.009 * S, 14, 8);
        const lampNeck = makeMesh('lecture_lamp_neck', lampNeckGeo, matBrass);
        const shadeGeo = makeLatheProfile([[0, 0.088 * S], [0.026 * S, 0.084 * S], [0.078 * S, 0], [0.068 * S, 0], [0.022 * S, 0.076 * S], [0, 0.078 * S]], 12);
        const lampShade = makeMesh('lecture_lamp_shade', shadeGeo, matBrass);
        lampShade.position.set(lampX - 0.11 * S, L.benchH + 0.32 * S, lampZ + 0.11 * S);
        lampShade.rotation.set(0.32, 0, 0.28);
        const lampBulb = makeMesh('lecture_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matFlame, false);
        lampBulb.position.set(lampX - 0.115 * S, L.benchH + 0.335 * S, lampZ + 0.115 * S);
        animGroup.add(lampBase, lampNeck, lampShade, lampBulb);
        lampBaseGeo.dispose(); shadeGeo.dispose();
    }

    // --- 7. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.benchH, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerCOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [pedOffsetX, pedY + 0.01 * S, 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-pedOffsetX, pedY + 0.01 * S, 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, shelfTopY, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, slateTop], { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(shelfBoard, { name: 'col_reagent_shelf', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}