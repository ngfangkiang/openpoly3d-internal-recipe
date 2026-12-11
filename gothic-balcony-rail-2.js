// Asset: gothic_balcony_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic stone & wrought-iron balcony balustrade with lancet arch tracery, finials, and lantern.

export const meta = {
    id: 'gothic_balcony_rail',
    name: 'Gothic Balcony Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balcony_railing', 'tiling_barrier'],
    sceneTags: ['gothic', 'balcony', 'railing', 'balustrade', 'wrought_iron', 'stone', 'modular', 'fence', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cathedral', options: ['obsidian_cathedral', 'weathered_limestone', 'verdigris_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.36, step: 0.04 },
        archBays: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_finial', options: ['clean_coping', 'gothic_finial', 'fleur_crest'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Finial Rail',
            values: { colorway: 'obsidian_cathedral', accentColor: '', railHeight: 1.12, archBays: 3, topTrimStyle: 'gothic_finial', hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clean Balustrade',
            values: { colorway: 'obsidian_cathedral', accentColor: '', railHeight: 0.96, archBays: 2, topTrimStyle: 'clean_coping', hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Crest',
            values: { colorway: 'weathered_limestone', accentColor: '', railHeight: 1.32, archBays: 4, topTrimStyle: 'fleur_crest', hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Lantern Rail',
            values: { colorway: 'obsidian_cathedral', accentColor: '#FF9E2C', railHeight: 1.12, archBays: 3, topTrimStyle: 'fleur_crest', hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Manor Rail',
            values: { colorway: 'verdigris_manor', accentColor: '#4EE2C0', railHeight: 1.20, archBays: 3, topTrimStyle: 'gothic_finial', hasLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_archway', 'wrought_iron_balcony_lamp', 'gothic_gargoyle_statue', 'victorian_manor_window'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cathedral', 'weathered_limestone', 'verdigris_manor'], 'obsidian_cathedral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.92, 1.36, 1.12);
    const archBays = clampInt(options.archBays, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['clean_coping', 'gothic_finial', 'fleur_crest'], 'gothic_finial');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, archBays, topTrimStyle, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_cathedral: {
            stone: '#6B727E',
            trimStone: '#4D535E',
            iron: '#2E343D',
            brass: '#C89B4B',
            glass: '#B8D8E8',
            flame: '#FF9E2C'
        },
        weathered_limestone: {
            stone: '#B9AE9A',
            trimStone: '#8F8472',
            iron: '#363A40',
            brass: '#D4A24C',
            glass: '#C4E0EE',
            flame: '#FFB347'
        },
        verdigris_manor: {
            stone: '#6D7774',
            trimStone: '#4C5755',
            iron: '#3E5E59',
            brass: '#B89758',
            glass: '#A4DFD8',
            flame: '#4EE2C0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cathedral;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        railH: railHeight,
        plinthH: 0.18,
        plinthD: 0.28,
        moldingH: 0.056,
        moldingD: 0.236,
        copingH: 0.092,
        copingD: 0.22,
        pierW: 0.196,
        pierD: 0.20,
        pierCenterX: 0.896,
        pierCapW: 0.204,
        pierCapD: 0.244,
        pierCapH: 0.068,
        ironRailH: 0.036,
        ironRailD: 0.062,
        bayOpenStartY: 0.272,
        bayOpenEndY: railHeight - 0.128,
        innerSpanW: 1.596,
        aoTopY: railHeight + 0.36
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoTopY]
    });
    const matTrimStone = makeMat('mat_gothic_trim_stone', 'stone_mineral', {
        color: pal.trimStone,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoTopY]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlinthCartouche = makeCanvasDecal('mat_plinth_cartouche', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trimStone,
            primaryColor: pal.brass,
            accentColor: pal.stone,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.72, metalness: 0.18, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cathedral;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim_stone) matByName.mat_gothic_trim_stone.color.set(p.trimStone);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.28);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Plinth, Molding & Top Stone Coping
    const plinth = markNamedPart(makeMesh(
        'balcony_plinth',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthMolding = markNamedPart(makeMesh(
        'balcony_plinth_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.004, L.moldingH, L.moldingD, 0.012, { segments: 2, smoothness: 2.4, flatAxes: ['x'] })),
        matTrimStone
    ));
    plinthMolding.position.set(0, L.plinthH + L.moldingH * 0.5 - 0.006, 0);
    animGroup.add(plinthMolding);

    mountSurfaceDecal('plinth_heraldry_decal', plinth, matPlinthCartouche, [0.28, 0.13], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const coping = markNamedPart(makeMesh(
        'balcony_handrail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.copingH, L.copingD, 0.016, { segments: 2, smoothness: 2.5, flatAxes: ['x'] })),
        matStone
    ));
    coping.position.set(0, L.railH - L.copingH * 0.5, 0);
    animGroup.add(coping);

    const copingDrip = makeMesh(
        'balcony_coping_drip',
        makeRoundedBox(L.spanW - 0.006, 0.032, L.copingD - 0.056, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrimStone
    );
    copingDrip.position.set(0, L.railH - L.copingH - 0.008, 0);
    animGroup.add(copingDrip);

    // Wrought-iron horizontal containment rails (inset 2mm from x = ±1.0)
    const ironRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.006, L.ironRailH, L.ironRailD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }));
    const botIronRail = markNamedPart(makeMesh('iron_bottom_rail', ironRailGeo, matIron));
    botIronRail.position.set(0, L.bayOpenStartY - L.ironRailH * 0.5, 0);
    const topIronRail = markNamedPart(makeMesh('iron_top_rail', ironRailGeo, matIron));
    topIronRail.position.set(0, L.bayOpenEndY + L.ironRailH * 0.5, 0);
    animGroup.add(botIronRail, topIronRail);
    ironRailGeo.dispose();

    // 2. Twin Sculpted Gothic End Newel Piers (strictly within |x| <= 0.998 m)
    const pierBodyH = L.railH - L.plinthH - L.copingH + 0.03;
    const pierBodyY = L.plinthH + pierBodyH * 0.5 - 0.012;
    const pierGeo = makeRoundedBox(L.pierW, pierBodyH, L.pierD, 0.014, 2, 2.5);
    const pierBaseGeo = makeRoundedBox(L.pierW + 0.008, 0.095, L.pierD + 0.036, 0.012, 2, 2.5);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.012, 2, 2.4));
    const panelH = Math.max(0.28, pierBodyH - 0.24);
    const pierPanelFrontGeo = makeRecessedPanel(L.pierW * 0.64, panelH, 0.044, 0.024, 0.020, 0.006, { face: '+z' });
    const pierPanelBackGeo = makeRecessedPanel(L.pierW * 0.64, panelH, 0.044, 0.024, 0.020, 0.006, { face: '-z' });
    const pyramidCapGeo = makeBeveledExtrude(
        [[-0.082, -0.082], [0.082, -0.082], [0.082, 0.082], [-0.082, 0.082]],
        0.046,
        0.012,
        { axis: 'y', cornerRadius: 0.010 }
    );
    const spireProfile = [
        [0, 0.0],
        [0.068, 0.0],
        [0.072, 0.030],
        [0.050, 0.055],
        [0.058, 0.090],
        [0.038, 0.140],
        [0.044, 0.175],
        [0.022, 0.235],
        [0.026, 0.265],
        [0.008, 0.310],
        [0, 0.325]
    ];
    const finialGeo = makeLatheProfile(spireProfile, lodSeg(12, 8));
    const crocketRingGeo = makeLatheProfile([
        [0, 0], [0.076, 0], [0.082, 0.016], [0.070, 0.032], [0, 0.032]
    ], lodSeg(10, 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const pier = markNamedPart(makeMesh(`newel_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, pierBodyY, 0);
        animGroup.add(pier);

        const pBase = makeMesh(`newel_base_${tag}`, pierBaseGeo, matTrimStone);
        pBase.position.set(px, L.plinthH + 0.042, 0);
        animGroup.add(pBase);

        const pCap = markNamedPart(makeMesh(`newel_cap_${tag}`, pierCapGeo, matTrimStone));
        pCap.position.set(px, L.railH + L.pierCapH * 0.5 - 0.014, 0);
        animGroup.add(pCap);

        const frontPanel = makeMesh(`newel_panel_front_${tag}`, pierPanelFrontGeo, matTrimStone);
        frontPanel.position.set(px, pierBodyY, L.pierD * 0.5 + 0.014);
        const backPanel = makeMesh(`newel_panel_back_${tag}`, pierPanelBackGeo, matTrimStone);
        backPanel.position.set(px, pierBodyY, -(L.pierD * 0.5 + 0.014));
        animGroup.add(frontPanel, backPanel);

        const capTopY = L.railH + L.pierCapH - 0.014;
        if (topTrimStyle === 'clean_coping') {
            const pTrim = makeMesh(`newel_pyramid_${tag}`, pyramidCapGeo, matStone);
            pTrim.position.set(px, capTopY + 0.016, 0);
            animGroup.add(pTrim);
        } else {
            const collar = makeMesh(`finial_collar_${tag}`, crocketRingGeo, matIron);
            collar.position.set(px, capTopY - 0.006, 0);
            const finial = markNamedPart(makeMesh(`gothic_finial_${tag}`, finialGeo, matStone));
            finial.position.set(px, capTopY + 0.016, 0);
            finial.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(collar, finial);
        }
    }
    pierGeo.dispose();
    pierBaseGeo.dispose();
    pierCapGeo.dispose();
    pierPanelFrontGeo.dispose();
    pierPanelBackGeo.dispose();
    pyramidCapGeo.dispose();
    finialGeo.dispose();
    crocketRingGeo.dispose();

    // 3. Gothic Pointed Lancet Arch Bays, Mullions, Balusters & Brass Bosses
    const bayH = L.bayOpenEndY - L.bayOpenStartY;
    const bayW = L.innerSpanW / archBays;
    const rMullion = 0.032;
    const mullionGeo = makeLatheProfile([
        [0, 0],
        [rMullion * 1.45, 0],
        [rMullion * 1.38, 0.045],
        [rMullion * 0.92, 0.075],
        [rMullion * 0.88, bayH - 0.075],
        [rMullion * 1.42, bayH - 0.042],
        [rMullion * 1.48, bayH],
        [0, bayH]
    ], lodSeg(8, 6));

    for (let i = 1; i < archBays; i++) {
        const mx = -L.innerSpanW * 0.5 + i * bayW;
        const mullion = markNamedPart(makeMesh(`bay_mullion_${i}`, mullionGeo, matTrimStone));
        mullion.position.set(mx, L.bayOpenStartY, 0);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    // Pointed gothic ogive spandrel plate with pierced arch cutout per bay
    const spandrelW = bayW - rMullion * 1.5;
    const spandrelH = Math.min(0.24, bayH * 0.36);
    const hw = spandrelW * 0.5;
    const hh = spandrelH * 0.5;
    const archOuter = [
        [-hw, -hh],
        [-hw + 0.036, -hh],
        [-hw * 0.72, -hh * 0.12],
        [-hw * 0.36, hh * 0.48],
        [0, hh * 0.78],
        [hw * 0.36, hh * 0.48],
        [hw * 0.72, -hh * 0.12],
        [hw - 0.036, -hh],
        [hw, -hh],
        [hw, hh],
        [-hw, hh]
    ];
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuter, 0.052, 0.008, {
        axis: 'z',
        cornerRadius: 0.006,
        bevelSegments: 2
    }));

    const rBaluster = 0.015;
    const balusterGeo = makeLatheProfile([
        [0, 0],
        [rBaluster * 1.45, 0],
        [rBaluster * 1.15, 0.04],
        [rBaluster * 0.90, bayH * 0.42],
        [rBaluster * 1.55, bayH * 0.50],
        [rBaluster * 0.90, bayH * 0.58],
        [rBaluster * 1.15, bayH - 0.04],
        [rBaluster * 1.45, bayH],
        [0, bayH]
    ], lodSeg(8, 6));

    const diamondBossGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);
    const fleurPts = [
        [0, 0.135],
        [0.022, 0.072],
        [0.058, 0.088],
        [0.046, 0.038],
        [0.018, 0.026],
        [0.024, 0.0],
        [-0.024, 0.0],
        [-0.018, 0.026],
        [-0.046, 0.038],
        [-0.058, 0.088],
        [-0.022, 0.072]
    ];
    const fleurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fleurPts, 0.022, 0.005, {
        axis: 'z',
        cornerRadius: 0.004
    }));
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.020, 0], [0.014, 0.030], [0.024, 0.052], [0.006, 0.115], [0, 0.125]
    ], lodSeg(8, 6));

    const bayMidY = L.bayOpenStartY + bayH * 0.5;
    for (let b = 0; b < archBays; b++) {
        const bx = -L.innerSpanW * 0.5 + (b + 0.5) * bayW;

        const arch = markNamedPart(makeMesh(`gothic_arch_spandrel_${b + 1}`, spandrelGeo, matIron));
        arch.position.set(bx, L.bayOpenEndY - spandrelH * 0.5 + 0.008, 0);
        animGroup.add(arch);

        const balOffset = spandrelW * 0.27;
        for (const sgn of [-1, 1]) {
            const bTag = sgn < 0 ? 'l' : 'r';
            const bal = makeMesh(`iron_baluster_${b + 1}_${bTag}`, balusterGeo, matIron);
            bal.position.set(bx + sgn * balOffset, L.bayOpenStartY, 0);
            animGroup.add(bal);
        }

        const centerBar = makeMesh(`iron_center_bar_${b + 1}`, balusterGeo, matIron);
        centerBar.position.set(bx, L.bayOpenStartY, 0);
        animGroup.add(centerBar);

        const boss = makeMesh(`gothic_boss_${b + 1}`, diamondBossGeo, matIron);
        boss.position.set(bx, bayMidY, 0);
        boss.scale.set(1.15, 1.45, 0.85);
        animGroup.add(boss);

        for (const zSgn of [-1, 1]) {
            const rTag = zSgn > 0 ? 'f' : 'b';
            const rivet = makeMesh(`brass_rivet_${b + 1}_${rTag}`, rivetGeo, matBrass);
            rivet.position.set(bx, bayMidY, zSgn * 0.028);
            animGroup.add(rivet);
        }

        if (topTrimStyle === 'gothic_finial') {
            const spike = makeMesh(`coping_spike_${b + 1}`, spikeGeo, matIron);
            spike.position.set(bx, L.railH - 0.008, 0);
            animGroup.add(spike);
        } else if (topTrimStyle === 'fleur_crest') {
            for (const sgn of [-1, 1]) {
                const fTag = sgn < 0 ? 'l' : 'r';
                const fleur = makeMesh(`fleur_crest_${b + 1}_${fTag}`, fleurGeo, matIron);
                fleur.position.set(bx + sgn * bayW * 0.24, L.railH - 0.008, 0);
                animGroup.add(fleur);
            }
        }
    }
    spandrelGeo.dispose();
    balusterGeo.dispose();
    diamondBossGeo.dispose();
    rivetGeo.dispose();
    fleurGeo.dispose();
    spikeGeo.dispose();

    // Central Gothic Crest Medallion on 'fleur_crest'
    if (topTrimStyle === 'fleur_crest') {
        const crestPlate = markNamedPart(makeMesh(
            'center_heraldic_crest',
            bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[-0.088, 0.0], [0.088, 0.0], [0.098, 0.095], [0, 0.175], [-0.098, 0.095]],
                0.036,
                0.008,
                { axis: 'z', cornerRadius: 0.008 }
            )),
            matBrass
        ));
        crestPlate.position.set(0, L.railH - 0.010, 0);
        animGroup.add(crestPlate);
    }

    // 4. Optional Projecting Wrought-Iron Gothic Post Lantern (Left Pier Front)
    if (hasLantern) {
        const lx = -L.pierCenterX;
        const mountY = L.railH - 0.22;
        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.165, 0.026, 0.008, 1, 2.5)),
            matIron
        ));
        wallPlate.position.set(lx, mountY, L.pierD * 0.5 + 0.010);
        animGroup.add(wallPlate);

        const armPts = [
            [lx, mountY - 0.03, L.pierD * 0.5 + 0.012],
            [lx, mountY + 0.02, L.pierD * 0.5 + 0.095],
            [lx, mountY + 0.10, L.pierD * 0.5 + 0.165],
            [lx, mountY + 0.08, L.pierD * 0.5 + 0.215]
        ];
        const scrollArm = markNamedPart(makeMesh(
            'lantern_scroll_arm',
            makeTaperedTube(armPts, [0.014, 0.012, 0.011, 0.010], lodSeg(12, 8), lodSeg(8, 6)),
            matIron
        ));
        animGroup.add(scrollArm);

        const lanZ = L.pierD * 0.5 + 0.215;
        const lanTopY = mountY + 0.072;

        const lanRoof = markNamedPart(makeMesh(
            'lantern_roof',
            makeLatheProfile([
                [0, 0.085], [0.016, 0.072], [0.032, 0.048], [0.086, 0.0], [0, 0.0]
            ], 6),
            matIron
        ));
        lanRoof.position.set(lx, lanTopY - 0.082, lanZ);
        animGroup.add(lanRoof);

        const lanGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeLatheProfile([
                [0, 0.0], [0.052, 0.0], [0.068, 0.135], [0, 0.135]
            ], 6),
            matGlass,
            false
        ));
        lanGlass.position.set(lx, lanTopY - 0.215, lanZ);
        animGroup.add(lanGlass);

        const lanBase = makeMesh(
            'lantern_base_cup',
            makeLatheProfile([
                [0, -0.055], [0.018, -0.025], [0.058, 0.0], [0.060, 0.018], [0, 0.018]
            ], 6),
            matIron
        );
        lanBase.position.set(lx, lanTopY - 0.228, lanZ);
        animGroup.add(lanBase);

        const flameCore = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.032, 0)),
            matFlame,
            false
        ));
        flameCore.position.set(lx, lanTopY - 0.145, lanZ);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);

        const ribGeo = makeRoundedBox(0.011, 0.145, 0.011, 0.003, 1, 2.2);
        for (let r = 0; r < 4; r++) {
            const ang = (r + 0.5) * Math.PI * 0.5;
            const rib = makeMesh(`lantern_cage_rib_${r + 1}`, ribGeo, matIron);
            rib.position.set(lx + Math.cos(ang) * 0.064, lanTopY - 0.148, lanZ + Math.sin(ang) * 0.064);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 5. Modular 2.0m Snap Sockets & Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.railH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_balcony_rail', type: 'box', parentNode: animGroup, layer: 'architecture' });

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