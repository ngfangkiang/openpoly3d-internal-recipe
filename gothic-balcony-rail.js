// Asset: gothic_balcony_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic stone & wrought-iron balcony balustrade with lancet arches, quatrefoil rosettes, and spire lanterns.

export const meta = {
    id: 'gothic_balcony_rail',
    name: 'Gothic Balcony Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balcony_railing', 'tiling_barrier'],
    sceneTags: ['gothic', 'balcony', 'railing', 'balustrade', 'iron', 'stone', 'modular', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_obsidian', options: ['cathedral_obsidian', 'moonlit_limestone', 'crimson_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.10, min: 0.95, max: 1.30, step: 0.05 },
        archBays: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        finialStyle: { type: 'select', group: 'structure', default: 'spire_lantern', options: ['spire_lantern', 'fleur_crest', 'flat_coping'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Lantern Rail', values: { colorway: 'cathedral_obsidian', accentColor: '', railHeight: 1.10, archBays: 4, finialStyle: 'spire_lantern', nightMode: false } },
        compact_min: { label: 'Low Coping Balustrade', values: { colorway: 'cathedral_obsidian', accentColor: '', railHeight: 0.95, archBays: 3, finialStyle: 'flat_coping', nightMode: false } },
        grand_max: { label: 'Grand Limestone Arcade', values: { colorway: 'moonlit_limestone', accentColor: '', railHeight: 1.30, archBays: 5, finialStyle: 'spire_lantern', nightMode: false } },
        night_or_state: { label: 'Candlelit Midnight Rail', values: { colorway: 'cathedral_obsidian', accentColor: '#FF9E2C', railHeight: 1.15, archBays: 4, finialStyle: 'spire_lantern', nightMode: true } },
        alt_silhouette: { label: 'Crimson Manor Fleur', values: { colorway: 'crimson_manor', accentColor: '#C93B4B', railHeight: 1.10, archBays: 5, finialStyle: 'fleur_crest', nightMode: false } }
    },
    relatedAssets: ['gothic_iron_gate_2m', 'gothic_stone_pillar_corner', 'gothic_wall_lantern_sconce', 'gothic_corbel_balcony_slab'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_obsidian', 'moonlit_limestone', 'crimson_manor'], 'cathedral_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.95, 1.30, 1.10);
    const archBays = clampInt(options.archBays, 3, 5, 4);
    const finialStyle = pick(options.finialStyle, ['spire_lantern', 'fleur_crest', 'flat_coping'], 'spire_lantern');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, archBays, finialStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_obsidian: { stone: '#68707D', trim: '#4A515E', iron: '#2B3038', brass: '#D4A24C', glass: '#9FD8F2', glow: '#FF9E2C' },
        moonlit_limestone: { stone: '#A9ABB0', trim: '#7C828E', iron: '#353C46', brass: '#D9AE5B', glass: '#B5E2FA', glow: '#7CD4FF' },
        crimson_manor: { stone: '#6D6268', trim: '#4F424A', iron: '#29272E', brass: '#CFA052', glass: '#F2C6B6', glow: '#FF6B4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.18;
    const plinthMoldH = 0.044;
    const railCapH = 0.088;
    const newelX = 0.88;
    const newelW = 0.20;
    const newelD = 0.21;
    const ironBotY = plinthH + plinthMoldH + 0.045;
    const ironTopY = railHeight - railCapH - 0.045;

    const L = strictLayout({
        tileW: 2.0,
        railH: railHeight,
        plinthH,
        plinthD: 0.26,
        plinthMoldH,
        plinthMoldD: 0.22,
        railCapH,
        railCapD: 0.28,
        newelX,
        newelW,
        newelD,
        newelCollarW: 0.228,
        newelCollarD: 0.236,
        newelShaftH: railHeight - plinthH - railCapH + 0.03,
        spanW: (newelX - newelW * 0.5) * 2.0,
        ironBotY,
        ironTopY,
        ironMidY: (ironBotY + ironTopY) * 0.5,
        ironSpanH: ironTopY - ironBotY,
        archBays,
        shieldDiam: Math.min(0.24, (ironTopY - ironBotY) * 0.42),
        rBaluster: 0.016,
        rRosette: 0.058,
        rBoss: 0.022,
        rOrb: 0.026
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.railH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.railH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gothic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_gothic_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glass);
        if (matByName.mat_gothic_glow) {
            matByName.mat_gothic_glow.color.set(g);
            setDayEmissive(matByName.mat_gothic_glow, g, 0.30);
            setNightEmissive(matByName.mat_gothic_glow, g, 1.65);
        }
    });

    // 1. Primary: 2.000m flush-mating stone base plinth, molding, and top coping
    const plinthMesh = markNamedPart(makeMesh(
        'rail_base_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthMold = markNamedPart(makeMesh(
        'rail_plinth_molding',
        makeRoundedBox(L.tileW, L.plinthMoldH, L.plinthMoldD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    plinthMold.position.set(0, L.plinthH + L.plinthMoldH * 0.5 - 0.008, 0);
    animGroup.add(plinthMold);

    const ashlarGeo = makeRoundedBox(0.24, 0.095, 0.020, 0.006, 1, 2.5);
    const ashlarCoords = [
        [-0.56, 0.092, L.plinthD * 0.5 + 0.004],
        [0.42, 0.088, L.plinthD * 0.5 + 0.004],
        [-0.38, 0.090, -L.plinthD * 0.5 - 0.004],
        [0.54, 0.094, -L.plinthD * 0.5 - 0.004]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const ashlar = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    const copingMesh = markNamedPart(makeMesh(
        'rail_top_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.railCapH, L.railCapD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matStone
    ));
    copingMesh.position.set(0, L.railH - L.railCapH * 0.5, 0);
    animGroup.add(copingMesh);

    const topInlay = markNamedPart(makeMesh(
        'rail_top_iron_inlay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.04, 0.016, 0.056, 0.005, 1, 2.6)),
        matIron
    ));
    topInlay.position.set(0, L.railH + 0.003, 0);
    animGroup.add(topInlay);

    // 2. Secondary: Sculpted Gothic stone newel posts (strictly inset within |x| <= 0.994m)
    const newelShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, L.newelShaftH, L.newelD, 0.014, 2, smooth));
    const newelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelCollarW, 0.068, L.newelCollarD, 0.012, 1, smooth));
    const newelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelCollarW, 0.072, L.newelCollarD, 0.012, 1, smooth));
    const panelH = Math.max(0.32, L.newelShaftH - 0.24);
    const newelPanelGeo = makeRecessedPanel(L.newelW * 0.62, panelH, 0.032, 0.022, 0.018, 0.006, { upAxis: '+z' });
    const newelPanelBackGeo = makeRecessedPanel(L.newelW * 0.62, panelH, 0.032, 0.022, 0.018, 0.006, { upAxis: '-z' });
    const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * L.newelX;

        const shaft = markNamedPart(makeMesh(`newel_post_${tag}`, newelShaftGeo, matStone));
        shaft.position.set(nx, L.plinthH + L.newelShaftH * 0.5 - 0.015, 0);
        animGroup.add(shaft);

        const collar = makeMesh(`newel_base_${tag}`, newelCollarGeo, matTrim);
        collar.position.set(nx, L.plinthH + 0.026, 0);
        animGroup.add(collar);

        const cap = makeMesh(`newel_cap_${tag}`, newelCapGeo, matTrim);
        cap.position.set(nx, L.railH - L.railCapH - 0.028, 0);
        animGroup.add(cap);

        const frontPanel = makeMesh(`newel_panel_front_${tag}`, newelPanelGeo, matTrim);
        frontPanel.position.set(nx, L.ironMidY, L.newelD * 0.5 + 0.010);
        animGroup.add(frontPanel);

        const backPanel = makeMesh(`newel_panel_back_${tag}`, newelPanelBackGeo, matTrim);
        backPanel.position.set(nx, L.ironMidY, -L.newelD * 0.5 - 0.010);
        animGroup.add(backPanel);

        for (const zSgn of [-1, 1]) {
            const stud = makeMesh(`newel_stud_${tag}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(nx, L.railH - L.railCapH - 0.028, zSgn * (L.newelCollarD * 0.5 + 0.004));
            animGroup.add(stud);
        }
    }
    newelShaftGeo.dispose();
    newelCollarGeo.dispose();
    newelCapGeo.dispose();
    newelPanelGeo.dispose();
    newelPanelBackGeo.dispose();

    // 3. Secondary & Tertiary: Wrought-iron Gothic arcade balustrade
    const railBarW = L.spanW + 0.04;
    const botRailMesh = markNamedPart(makeMesh(
        'iron_bottom_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(railBarW, 0.038, 0.044, 0.008, 1, 2.6)),
        matIron
    ));
    botRailMesh.position.set(0, L.ironBotY, 0);
    animGroup.add(botRailMesh);

    const topRailMesh = markNamedPart(makeMesh(
        'iron_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(railBarW, 0.038, 0.044, 0.008, 1, 2.6)),
        matIron
    ));
    topRailMesh.position.set(0, L.ironTopY, 0);
    animGroup.add(topRailMesh);

    const bayW = L.spanW / L.archBays;
    const balSeg = lodSeg(10, 6);
    const bH = L.ironSpanH + 0.02;
    const balusterGeo = makeLatheProfile([
        [0, -bH * 0.5], [L.rBaluster * 1.45, -bH * 0.5], [L.rBaluster * 1.45, -bH * 0.44],
        [L.rBaluster, -bH * 0.38], [L.rBaluster, -0.055],
        [L.rBaluster * 1.75, -0.025], [L.rBaluster * 1.9, 0], [L.rBaluster * 1.75, 0.025],
        [L.rBaluster, 0.055], [L.rBaluster, bH * 0.38],
        [L.rBaluster * 1.45, bH * 0.44], [L.rBaluster * 1.45, bH * 0.5], [0, bH * 0.5]
    ], balSeg);

    for (let i = 1; i < L.archBays; i++) {
        const bx = -L.spanW * 0.5 + i * bayW;
        const post = makeMesh(`baluster_post_${i}`, balusterGeo, matIron);
        post.position.set(bx, L.ironMidY, 0);
        animGroup.add(post);
    }
    balusterGeo.dispose();

    const archHalfW = bayW * 0.44;
    const archStartY = L.ironBotY + 0.01;
    const archSpringY = L.ironBotY + L.ironSpanH * 0.56;
    const archApexY = L.ironTopY - 0.02;
    const archPts = [
        [-archHalfW, archStartY, 0],
        [-archHalfW, archSpringY, 0],
        [-archHalfW * 0.62, archSpringY + (archApexY - archSpringY) * 0.64, 0],
        [0, archApexY, 0],
        [archHalfW * 0.62, archSpringY + (archApexY - archSpringY) * 0.64, 0],
        [archHalfW, archSpringY, 0],
        [archHalfW, archStartY, 0]
    ];
    const archGeo = makeTaperedTube(archPts, 0.013, lodSeg(16, 10), lodSeg(6, 5), {
        profile: 'rect', normalHint: [0, 0, 1], capEnds: true
    });

    const picketGeo = makeLatheProfile([
        [0, 0], [0.011, 0], [0.011, L.ironSpanH * 0.68], [0.019, L.ironSpanH * 0.72],
        [0.010, L.ironSpanH * 0.76], [0.010, L.ironSpanH * 0.86], [0, L.ironSpanH * 0.90]
    ], lodSeg(8, 6));

    const spearPts = [[0, 0.075], [0.028, 0.018], [0.014, 0.006], [0.022, -0.022], [0, -0.012], [-0.022, -0.022], [-0.014, 0.006], [-0.028, 0.018]];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.018, 0.004, { axis: 'z', cornerRadius: 0.004 }));

    const rRosetteClamped = Math.min(L.rRosette, bayW * 0.24);
    const rosetteGeo = new THREE.TorusGeometry(rRosetteClamped, 0.010, 6, lodSeg(14, 10));
    const bossGeo = new THREE.SphereGeometry(L.rBoss, 10, 8);
    bossGeo.scale(1.0, 1.0, 0.55);

    for (let i = 0; i < L.archBays; i++) {
        const cx = -L.spanW * 0.5 + (i + 0.5) * bayW;

        const arch = makeMesh(`gothic_arch_${i + 1}`, archGeo, matIron);
        arch.position.set(cx, 0, 0);
        animGroup.add(arch);

        const picket = makeMesh(`gothic_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(cx, L.ironBotY, 0);
        animGroup.add(picket);

        const spear = makeMesh(`gothic_spear_${i + 1}`, spearGeo, matBrass);
        spear.position.set(cx, L.ironBotY + L.ironSpanH * 0.64, 0);
        animGroup.add(spear);

        const rosetteY = archSpringY + (archApexY - archSpringY) * 0.34;
        const rosette = makeMesh(`gothic_rosette_${i + 1}`, rosetteGeo, matIron);
        rosette.position.set(cx, rosetteY, 0);
        animGroup.add(rosette);

        const boss = makeMesh(`gothic_boss_${i + 1}`, bossGeo, matBrass);
        boss.position.set(cx, rosetteY, 0);
        animGroup.add(boss);
    }
    archGeo.dispose();
    picketGeo.dispose();
    spearGeo.dispose();
    rosetteGeo.dispose();
    bossGeo.dispose();

    // Central heraldic medallion with procedural Gothic crest decal on front face
    const shieldGeo = makeLatheProfile([
        [0, -0.022], [L.shieldDiam * 0.46, -0.022], [L.shieldDiam * 0.50, -0.012],
        [L.shieldDiam * 0.50, 0.012], [L.shieldDiam * 0.46, 0.022], [0, 0.022]
    ], lodSeg(16, 10));
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('rail_heraldic_shield', shieldGeo, matIron));
    shieldMesh.position.set(0, L.ironMidY, 0);
    animGroup.add(shieldMesh);

    const shieldRimGeo = new THREE.TorusGeometry(L.shieldDiam * 0.49, 0.012, 6, lodSeg(16, 12));
    const shieldRim = makeMesh('rail_heraldic_rim', shieldRimGeo, matBrass);
    shieldRim.position.set(0, L.ironMidY, 0);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const decalSize = L.shieldDiam * 0.84;
    mountSurfaceDecal('rail_heraldic_decal', shieldMesh, decalCrestMat, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Structure Knob: Newel Post Finials (strictly inset within |x| <= 0.990m)
    if (finialStyle === 'spire_lantern') {
        const lanBaseGeo = makeRoundedBox(0.18, 0.048, 0.18, 0.010, 1, 2.5);
        const lanGlassGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.068, 0.17], [0, 0.17]
        ], 6);
        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const lanRoofGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.072, 0.045], [0.036, 0.12], [0.010, 0.18], [0, 0.195]
        ], 6);
        const orbGeo = new THREE.SphereGeometry(L.rOrb, 10, 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nx = sgn * L.newelX;
            const y0 = L.railH;

            const lBase = markNamedPart(makeMesh(`lantern_base_${tag}`, lanBaseGeo, matTrim));
            lBase.position.set(nx, y0 + 0.018, 0);
            animGroup.add(lBase);

            const lGlass = makeMesh(`lantern_glass_${tag}`, lanGlassGeo, matGlass, false);
            lGlass.position.set(nx, y0 + 0.040, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanCoreGeo, matGlow, false));
            lCore.position.set(nx, y0 + 0.125, 0);
            animGroup.add(lCore);

            const lRoof = markNamedPart(makeMesh(`lantern_spire_${tag}`, lanRoofGeo, matIron));
            lRoof.position.set(nx, y0 + 0.205, 0);
            animGroup.add(lRoof);

            const lOrb = makeMesh(`lantern_finial_${tag}`, orbGeo, matBrass);
            lOrb.position.set(nx, y0 + 0.405, 0);
            animGroup.add(lOrb);

            const strutR = 0.008;
            for (const [ci, cxOff, czOff] of [[1, 0.068, 0.068], [2, -0.068, 0.068], [3, 0.068, -0.068], [4, -0.068, -0.068]]) {
                makeStrutBetween(
                    `lantern_strut_${tag}_${ci}`,
                    [nx + cxOff * 0.85, y0 + 0.038, czOff * 0.85],
                    [nx + cxOff, y0 + 0.212, czOff],
                    strutR, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }
        }
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();
        lanRoofGeo.dispose();
        orbGeo.dispose();
    } else if (finialStyle === 'fleur_crest') {
        const capPyrGeo = makeLatheProfile([
            [0, 0], [0.105, 0], [0.092, 0.042], [0.032, 0.095], [0, 0.105]
        ], 4);
        capPyrGeo.rotateY(Math.PI * 0.25);
        const fleurPts = [
            [0, 0.22], [0.026, 0.14], [0.018, 0.09], [0.068, 0.12], [0.078, 0.08],
            [0.042, 0.055], [0.022, 0.025], [0.032, 0], [-0.032, 0], [-0.022, 0.025],
            [-0.042, 0.055], [-0.078, 0.08], [-0.068, 0.12], [-0.018, 0.09], [-0.026, 0.14]
        ];
        const fleurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fleurPts, 0.026, 0.006, { axis: 'z', cornerRadius: 0.005 }));
        const collarRingGeo = new THREE.TorusGeometry(0.032, 0.010, 6, 12);
        collarRingGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nx = sgn * L.newelX;
            const y0 = L.railH;

            const pyr = markNamedPart(makeMesh(`fleur_cap_${tag}`, capPyrGeo, matTrim));
            pyr.position.set(nx, y0 - 0.008, 0);
            animGroup.add(pyr);

            const ring = makeMesh(`fleur_collar_${tag}`, collarRingGeo, matBrass);
            ring.position.set(nx, y0 + 0.094, 0);
            animGroup.add(ring);

            const fleur = markNamedPart(makeMesh(`fleur_finial_${tag}`, fleurGeo, matIron));
            fleur.position.set(nx, y0 + 0.088, 0);
            animGroup.add(fleur);
        }
        capPyrGeo.dispose();
        fleurGeo.dispose();
        collarRingGeo.dispose();
    } else {
        const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.052, 0.19, 0.012, { segments: 1, smoothness: smooth, taper: 0.72 }));
        const orbGeo = new THREE.SphereGeometry(L.rOrb * 0.9, 10, 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nx = sgn * L.newelX;
            const cap = markNamedPart(makeMesh(`coping_cap_${tag}`, flatCapGeo, matTrim));
            cap.position.set(nx, L.railH + 0.018, 0);
            animGroup.add(cap);

            const orb = makeMesh(`coping_orb_${tag}`, orbGeo, matBrass);
            orb.position.set(nx, L.railH + 0.056, 0);
            animGroup.add(orb);
        }
        flatCapGeo.dispose();
        orbGeo.dispose();
    }
    rivetGeo.dispose();

    // 5. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_balcony_rail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}