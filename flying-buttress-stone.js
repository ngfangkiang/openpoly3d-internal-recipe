// Asset: flying_buttress_stone | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular Gothic stone flying buttress bay with stepped outer pier, sweeping arch flyer,
// optional double-tier openwork arcade, crocketed pinnacle spire, and wrought-iron tie-rod & lantern.

export const meta = {
    id: 'flying_buttress_stone',
    name: 'Flying Buttress Stone',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'structural_buttress'],
    sceneTags: ['gothic', 'buttress', 'stone', 'cathedral', 'medieval', 'modular', 'wall', 'arch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'basalt_citadel', 'sandstone_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.2 },
        buttressSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        hasDoubleFlyer: { type: 'boolean', group: 'structure', default: true },
        hasPinnacleSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Double Buttress',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.4, buttressSpan: 1.45, hasDoubleFlyer: true, hasPinnacleSpire: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Fortress Buttress',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, buttressSpan: 1.15, hasDoubleFlyer: false, hasPinnacleSpire: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abbey Spire Bay',
            values: { colorway: 'sandstone_abbey', accentColor: '', wallHeight: 4.0, buttressSpan: 1.75, hasDoubleFlyer: true, hasPinnacleSpire: true, nightMode: false }
        },
        night_or_state: {
            label: 'Basalt Vigil Night',
            values: { colorway: 'basalt_citadel', accentColor: '#FF9E2C', wallHeight: 3.6, buttressSpan: 1.60, hasDoubleFlyer: true, hasPinnacleSpire: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Citadel Single Flyer',
            values: { colorway: 'basalt_citadel', accentColor: '#00E5FF', wallHeight: 3.2, buttressSpan: 1.45, hasDoubleFlyer: false, hasPinnacleSpire: true, nightMode: false }
        }
    },
    relatedAssets: ['gothic_lancet_wall_bay', 'cathedral_rose_arch_wall', 'stone_gargoyle_cornice', 'wrought_iron_cloister_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'basalt_citadel', 'sandstone_abbey'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 4.0, 3.4);
    const buttressSpan = clamp(options.buttressSpan, 1.15, 1.75, 1.45);
    const hasDoubleFlyer = options.hasDoubleFlyer !== undefined ? Boolean(options.hasDoubleFlyer) : true;
    const hasPinnacleSpire = options.hasPinnacleSpire !== undefined ? Boolean(options.hasPinnacleSpire) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, buttressSpan, hasDoubleFlyer, hasPinnacleSpire, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_limestone: { stone: '#A6A298', trim: '#827E74', dark: '#5E5B54', iron: '#363C45', glass: '#7FA9C2', glow: '#FF9E2C' },
        basalt_citadel: { stone: '#5F6672', trim: '#474E59', dark: '#343A43', iron: '#2A3038', glass: '#6C92B0', glow: '#FF9E2C' },
        sandstone_abbey: { stone: '#C4A882', trim: '#9B7F5C', dark: '#735D43', iron: '#3A3D44', glass: '#8DB3C4', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallZ = -buttressSpan * 0.42;
    const pierZ = wallZ + buttressSpan;
    const dadoH = 0.46;
    const corniceH = 0.24;
    const stringH = 0.14;
    const stringY = wallHeight * 0.46;
    const pierPlinthH = 0.44;
    const pierLowerH = wallHeight * 0.36;
    const pierWeatherH = 0.20;
    const pierUpperH = wallHeight * 0.26;
    const pierCapH = 0.16;
    const pierTopY = pierPlinthH + pierLowerH + pierWeatherH + pierUpperH + pierCapH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        wallZ,
        pierZ,
        buttressSpan,
        dadoH,
        corniceH,
        stringH,
        stringY,
        respondW: 0.46,
        respondD: 0.22,
        pierPlinthW: 0.72,
        pierPlinthD: 0.78,
        pierPlinthH,
        pierLowerW: 0.62,
        pierLowerD: 0.68,
        pierLowerH,
        pierWeatherH,
        pierUpperW: 0.50,
        pierUpperD: 0.54,
        pierUpperH,
        pierCapW: 0.58,
        pierCapD: 0.62,
        pierCapH,
        pierTopY,
        flyerW: 0.28,
        flyerCopingW: 0.34,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.7, 2.45),
        hasDoubleFlyer,
        hasPinnacleSpire
    });

    const rPrimary = clamp(roleProfile.roughnessLadder.primary, 0.86, 0.92, 0.89);
    const rTrim = clamp(roleProfile.roughnessLadder.trim, 0.82, 0.88, 0.84);
    const rMetal = clamp(roleProfile.roughnessLadder.metal, 0.24, 0.34, 0.28);

    const matStone = makeMat('mat_buttress_stone', 'stone_mineral', {
        color: pal.stone, roughness: rPrimary, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_buttress_trim', 'stone_mineral', {
        color: pal.trim, roughness: rTrim, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_buttress_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_buttress_iron', 'metal_hardware', {
        color: pal.iron, roughness: rMetal, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_buttress_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.16,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_buttress_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_buttress_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.dark,
            accentColor: '#D4A24C',
            transparentBg: true
        });
        ctx.strokeStyle = 'rgba(42, 46, 52, 0.75)';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
    }, { size: 256, roughness: 0.84, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buttress_stone) matByName.mat_buttress_stone.color.set(p.stone);
        if (matByName.mat_buttress_trim) matByName.mat_buttress_trim.color.set(p.trim);
        if (matByName.mat_buttress_dark) matByName.mat_buttress_dark.color.set(p.dark);
        if (matByName.mat_buttress_iron) matByName.mat_buttress_iron.color.set(p.iron);
        if (matByName.mat_buttress_glass) matByName.mat_buttress_glass.color.set(p.glass);
        if (matByName.mat_buttress_glow) {
            matByName.mat_buttress_glow.color.set(gHex);
            setDayEmissive(matByName.mat_buttress_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_buttress_glow, gHex, 1.55);
        }
    });

    // ---- 1. Seamless 2.000m 5-Tier Nave Wall (Non-Overlapping Y Courses, Flat ±1.0m Mating Ends) ----
    const wallGroupNodes = [];
    const lowerWallH = (L.stringY - L.stringH * 0.5) - L.dadoH;
    const upperWallH = (L.wallH - L.corniceH) - (L.stringY + L.stringH * 0.5);

    const naveDado = markNamedPart(makeMesh(
        'nave_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    naveDado.position.set(0, L.dadoH * 0.5, L.wallZ);
    animGroup.add(naveDado);
    wallGroupNodes.push(naveDado);

    const naveLower = markNamedPart(makeMesh(
        'nave_lower_wall',
        makeRoundedBox(L.wallW, lowerWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    naveLower.position.set(0, L.dadoH + lowerWallH * 0.5, L.wallZ);
    animGroup.add(naveLower);
    wallGroupNodes.push(naveLower);

    const naveString = markNamedPart(makeMesh(
        'nave_stringcourse',
        makeRoundedBox(L.wallW, L.stringH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    naveString.position.set(0, L.stringY, L.wallZ);
    animGroup.add(naveString);
    wallGroupNodes.push(naveString);

    const naveUpper = markNamedPart(makeMesh(
        'nave_upper_wall',
        makeRoundedBox(L.wallW, upperWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    naveUpper.position.set(0, L.stringY + L.stringH * 0.5 + upperWallH * 0.5, L.wallZ);
    animGroup.add(naveUpper);
    wallGroupNodes.push(naveUpper);

    const naveCornice = markNamedPart(makeMesh(
        'nave_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.10, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    naveCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.wallZ);
    animGroup.add(naveCornice);
    wallGroupNodes.push(naveCornice);

    // ---- 2. Central Engaged Wall Respond Pier (Receives Flyer Thrust) ----
    const respondZ = L.wallZ + L.wallD * 0.5 + L.respondD * 0.5 - 0.03;
    const respondPlinth = makeMesh(
        'respond_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.respondW + 0.06, L.dadoH + 0.04, L.respondD + 0.06, 0.014, 2, L.smoothness)),
        matTrim
    );
    respondPlinth.position.set(0, (L.dadoH + 0.04) * 0.5, respondZ + 0.01);
    animGroup.add(respondPlinth);

    const respondShaftH = L.wallH - L.corniceH - (L.dadoH + 0.04) - 0.16;
    const respondShaft = markNamedPart(makeMesh(
        'respond_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.respondW, respondShaftH, L.respondD, 0.016, 2, L.smoothness)),
        matStone
    ));
    respondShaft.position.set(0, L.dadoH + 0.04 + respondShaftH * 0.5, respondZ);
    animGroup.add(respondShaft);

    const respondCap = makeMesh(
        'respond_capital',
        bakeConvexEdgeHighlight(makeRoundedBox(L.respondW + 0.08, 0.16, L.respondD + 0.08, 0.014, 2, L.smoothness)),
        matTrim
    );
    respondCap.position.set(0, L.wallH - L.corniceH - 0.08, respondZ + 0.01);
    animGroup.add(respondCap);

    // ---- 3. Gothic Recessed Lancet Bays (Front +Z & Back -Z 4-View Polish) ----
    const lancetW = 0.44;
    const lancetH = Math.max(0.72, upperWallH - 0.28);
    const lancetY = L.stringY + L.stringH * 0.5 + upperWallH * 0.5;
    const frontLancetZ = L.wallZ + L.wallD * 0.5 + 0.028;
    const backLancetZ = L.wallZ - L.wallD * 0.5 - 0.028;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.60;

        const frontBay = makeMesh(
            `nave_front_lancet_${tag}`,
            makeRecessedPanel(lancetW, lancetH, 0.09, 0.055, 0.058, 0.008, { upAxis: '+z' }),
            matTrim
        );
        frontBay.position.set(lx, lancetY, frontLancetZ);
        animGroup.add(frontBay);

        const glassPane = makeMesh(
            `nave_lancet_glass_${tag}`,
            makeRoundedBox(lancetW - 0.12, lancetH - 0.12, 0.016, 0.004, 1, 2.2),
            matGlass,
            false
        );
        glassPane.position.set(lx, lancetY, frontLancetZ - 0.002);
        animGroup.add(glassPane);

        const mullionV = makeMesh(
            `nave_lancet_mullion_${tag}`,
            makeRoundedBox(0.028, lancetH - 0.10, 0.032, 0.005, 1, 2.4),
            matIron
        );
        mullionV.position.set(lx, lancetY, frontLancetZ + 0.012);
        animGroup.add(mullionV);

        const backBay = makeMesh(
            `nave_back_arcade_${tag}`,
            makeRecessedPanel(lancetW + 0.08, lancetH + 0.04, 0.09, 0.06, 0.055, 0.008, { upAxis: '-z' }),
            matDarkStone
        );
        backBay.position.set(lx, lancetY, backLancetZ);
        animGroup.add(backBay);
    }

    const backCenterPilaster = makeMesh(
        'nave_back_center_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.wallH - L.corniceH - L.dadoH, 0.09, 0.014, 1, L.smoothness)),
        matTrim
    );
    backCenterPilaster.position.set(0, L.dadoH + (L.wallH - L.corniceH - L.dadoH) * 0.5, L.wallZ - L.wallD * 0.5 - 0.03);
    animGroup.add(backCenterPilaster);

    // ---- 4. Stepped Outer Buttress Pier ----
    const pierGroupNodes = [];
    const pierPlinth = markNamedPart(makeMesh(
        'outer_pier_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierPlinthW, L.pierPlinthH, L.pierPlinthD, 0.018, 2, L.smoothness)),
        matTrim
    ));
    pierPlinth.position.set(0, L.pierPlinthH * 0.5, L.pierZ);
    animGroup.add(pierPlinth);
    pierGroupNodes.push(pierPlinth);

    const pierLowerY = L.pierPlinthH + L.pierLowerH * 0.5;
    const pierLower = markNamedPart(makeMesh(
        'outer_pier_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierLowerW, L.pierLowerH, L.pierLowerD, 0.018, 2, L.smoothness)),
        matStone
    ));
    pierLower.position.set(0, pierLowerY, L.pierZ);
    animGroup.add(pierLower);
    pierGroupNodes.push(pierLower);

    const weatherY0 = L.pierPlinthH + L.pierLowerH;
    const weatherProfile = [
        [L.pierZ - L.pierLowerD * 0.52, weatherY0],
        [L.pierZ + L.pierLowerD * 0.54, weatherY0],
        [L.pierZ + L.pierLowerD * 0.54, weatherY0 + 0.05],
        [L.pierZ + L.pierUpperD * 0.50, weatherY0 + L.pierWeatherH],
        [L.pierZ - L.pierLowerD * 0.52, weatherY0 + L.pierWeatherH]
    ];
    const pierWeathering = markNamedPart(makeMesh(
        'outer_pier_weathering',
        bakeConvexEdgeHighlight(makeBeveledExtrude(weatherProfile, L.pierLowerW + 0.06, 0.012, { axis: 'x', cornerRadius: 0.010, bevelSegments: 2 })),
        matTrim
    ));
    animGroup.add(pierWeathering);
    pierGroupNodes.push(pierWeathering);

    const pierUpperY0 = weatherY0 + L.pierWeatherH;
    const pierUpper = markNamedPart(makeMesh(
        'outer_pier_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierUpperW, L.pierUpperH, L.pierUpperD, 0.016, 2, L.smoothness)),
        matStone
    ));
    pierUpper.position.set(0, pierUpperY0 + L.pierUpperH * 0.5, L.pierZ);
    animGroup.add(pierUpper);
    pierGroupNodes.push(pierUpper);

    const pierCap = markNamedPart(makeMesh(
        'outer_pier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.016, 2, L.smoothness)),
        matTrim
    ));
    pierCap.position.set(0, L.pierTopY - L.pierCapH * 0.5, L.pierZ);
    animGroup.add(pierCap);
    pierGroupNodes.push(pierCap);

    // Blind Gothic niches on outer pier (+Z front, ±X sides)
    const pierNicheH = Math.max(0.42, L.pierLowerH - 0.24);
    const pierFrontNiche = makeMesh(
        'pier_front_niche',
        makeRecessedPanel(L.pierLowerW - 0.18, pierNicheH, 0.08, 0.048, 0.05, 0.008, { upAxis: '+z' }),
        matDarkStone
    );
    pierFrontNiche.position.set(0, pierLowerY, L.pierZ + L.pierLowerD * 0.5 + 0.02);
    animGroup.add(pierFrontNiche);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideNiche = makeMesh(
            `pier_side_niche_${tag}`,
            makeRecessedPanel(0.08, pierNicheH, L.pierLowerD - 0.20, 0.048, 0.05, 0.008, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matDarkStone
        );
        sideNiche.position.set(sgn * (L.pierLowerW * 0.5 + 0.02), pierLowerY, L.pierZ);
        animGroup.add(sideNiche);
    }

    // Heraldic mason's crest plaque + procedural decal on upper outer pier front face
    const plaqueW = L.pierUpperW * 0.62;
    const plaqueH = Math.min(0.32, L.pierUpperH * 0.46);
    const crestPlaque = markNamedPart(makeMesh(
        'pier_heraldic_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.045, 0.008, 1, 2.5)),
        matTrim
    ));
    crestPlaque.position.set(0, pierUpperY0 + L.pierUpperH * 0.52, L.pierZ + L.pierUpperD * 0.5 + 0.012);
    animGroup.add(crestPlaque);

    mountSurfaceDecal('pier_crest_decal', crestPlaque, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // ---- 5. Main Sweeping Stone Flyer Arch & Sloped Coping ----
    const zInnerEmbed = L.wallZ + L.wallD * 0.5 + 0.04;
    const zOuterEmbed = L.pierZ - L.pierUpperD * 0.20;
    const mainInnerTopY = L.wallH - L.corniceH - 0.06;
    const mainOuterTopY = L.pierTopY - L.pierCapH - 0.06;
    const mainDepthAtCrown = 0.28;
    const mainDepthAtSpring = 0.38;
    const archSteps = 10;

    const mainFlyerPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const z = zInnerEmbed + (zOuterEmbed - zInnerEmbed) * t;
        const yTop = mainInnerTopY + (mainOuterTopY - mainInnerTopY) * t;
        const archRise = Math.sin(t * Math.PI) * 0.14;
        const thick = mainDepthAtCrown + (mainDepthAtSpring - mainDepthAtCrown) * Math.pow(t, 1.35);
        const yBot = yTop - thick + archRise;
        mainFlyerPts.push([z, yBot]);
    }
    mainFlyerPts.push([zOuterEmbed, mainOuterTopY]);
    mainFlyerPts.push([zInnerEmbed, mainInnerTopY]);

    const mainFlyerArch = markNamedPart(makeMesh(
        'flyer_main_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(mainFlyerPts, L.flyerW, 0.014, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 })),
        matStone
    ));
    animGroup.add(mainFlyerArch);

    const copingH = 0.09;
    const mainCopingPts = [
        [zInnerEmbed - 0.02, mainInnerTopY - 0.01],
        [zOuterEmbed + 0.02, mainOuterTopY - 0.01],
        [zOuterEmbed + 0.02, mainOuterTopY + copingH],
        [zInnerEmbed - 0.02, mainInnerTopY + copingH]
    ];
    const mainFlyerCoping = markNamedPart(makeMesh(
        'flyer_main_coping',
        bakeConvexEdgeHighlight(makeBeveledExtrude(mainCopingPts, L.flyerCopingW, 0.012, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 })),
        matTrim
    ));
    animGroup.add(mainFlyerCoping);

    // ---- 6. Optional Lower Double-Tier Flyer & Openwork Spandrel Arcade ----
    if (L.hasDoubleFlyer) {
        const lowerDrop = Math.min(0.86, L.wallH * 0.25);
        const lowInnerTopY = mainInnerTopY - lowerDrop;
        const lowOuterTopY = mainOuterTopY - lowerDrop * 0.92;
        const lowFlyerPts = [];
        for (let i = 0; i <= archSteps; i++) {
            const t = i / archSteps;
            const z = zInnerEmbed + (zOuterEmbed - zInnerEmbed) * t;
            const yTop = lowInnerTopY + (lowOuterTopY - lowInnerTopY) * t;
            const archRise = Math.sin(t * Math.PI) * 0.12;
            const thick = 0.22 + 0.10 * Math.pow(t, 1.3);
            lowFlyerPts.push([z, yTop - thick + archRise]);
        }
        lowFlyerPts.push([zOuterEmbed, lowOuterTopY]);
        lowFlyerPts.push([zInnerEmbed, lowInnerTopY]);

        const lowerFlyerArch = markNamedPart(makeMesh(
            'flyer_lower_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(lowFlyerPts, L.flyerW - 0.04, 0.012, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 })),
            matTrim
        ));
        animGroup.add(lowerFlyerArch);

        const colFracList = [0.28, 0.52, 0.76];
        for (let ci = 0; ci < colFracList.length; ci++) {
            const t = colFracList[ci];
            const cz = zInnerEmbed + (zOuterEmbed - zInnerEmbed) * t;
            const yTopRef = mainInnerTopY + (mainOuterTopY - mainInnerTopY) * t - (mainDepthAtCrown + (mainDepthAtSpring - mainDepthAtCrown) * Math.pow(t, 1.35)) + Math.sin(t * Math.PI) * 0.14;
            const yBotRef = lowInnerTopY + (lowOuterTopY - lowInnerTopY) * t;

            const colMesh = makeStrutBetween(
                `spandrel_colonnette_${ci + 1}`,
                [0, yBotRef, cz],
                [0, yTopRef, cz],
                0.048,
                matStone,
                { embed: 0.04, radialSeg: 8, parent: animGroup }
            );
            const capRing = makeMesh(
                `spandrel_cap_${ci + 1}`,
                makeRoundedBox(0.13, 0.06, 0.13, 0.010, 1, 2.4),
                matTrim
            );
            capRing.position.set(0, yTopRef - 0.04, cz);
            animGroup.add(capRing);
            void colMesh;
        }
    }

    // ---- 7. Pinnacle Spire & Gargoyle Waterspout (or Weathered Pyramid Cap) ----
    if (L.hasPinnacleSpire) {
        const pinBaseH = 0.42;
        const pinBaseW = 0.38;
        const pinBase = markNamedPart(makeMesh(
            'pinnacle_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(pinBaseW, pinBaseH, pinBaseW, 0.014, 2, L.smoothness)),
            matStone
        ));
        pinBase.position.set(0, L.pierTopY + pinBaseH * 0.5 - 0.01, L.pierZ);
        animGroup.add(pinBase);
        pierGroupNodes.push(pinBase);

        const spireBaseY = L.pierTopY + pinBaseH - 0.02;
        const spireH = 0.92;
        const spireProfile = [
            [0.0, 0.0],
            [0.21, 0.0],
            [0.19, 0.10],
            [0.14, spireH * 0.45],
            [0.06, spireH * 0.85],
            [0.024, spireH],
            [0.0, spireH]
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spireProfile, 8, null, 25)));
        const pinnacleSpire = markNamedPart(makeMesh('pinnacle_spire', spireGeo, matTrim));
        pinnacleSpire.position.set(0, spireBaseY, L.pierZ);
        animGroup.add(pinnacleSpire);
        pierGroupNodes.push(pinnacleSpire);

        // Crockets climbing the 4 diagonal ribs of the spire
        const crocketGeo = makeRoundedBox(0.055, 0.065, 0.055, 0.012, 1, 2.4);
        const crocketLevels = [[0.22, 0.165], [0.52, 0.115]];
        let crocketIdx = 0;
        for (const [cy, cr] of crocketLevels) {
            for (const ax of [-1, 1]) {
                for (const az of [-1, 1]) {
                    crocketIdx++;
                    const ck = makeMesh(`pinnacle_crocket_${crocketIdx}`, crocketGeo, matStone);
                    ck.position.set(ax * cr * 0.74, spireBaseY + cy, L.pierZ + az * cr * 0.74);
                    ck.rotation.set(az * 0.35, 0, -ax * 0.35);
                    animGroup.add(ck);
                }
            }
        }
        crocketGeo.dispose();

        // Wrought-iron cross finial crowning the spire
        const finialY = spireBaseY + spireH;
        const finialStem = makeMesh('pinnacle_finial_stem', makeRoundedBox(0.026, 0.24, 0.026, 0.005, 1, 2.4), matIron);
        finialStem.position.set(0, finialY + 0.10, L.pierZ);
        const finialCross = makeMesh('pinnacle_finial_cross', makeRoundedBox(0.14, 0.026, 0.026, 0.005, 1, 2.4), matIron);
        finialCross.position.set(0, finialY + 0.15, L.pierZ);
        animGroup.add(finialStem, finialCross);

        // Carved stone waterspout projecting from the outer pier cap (+Z)
        const spoutProfile = [
            [0.0, 0.0],
            [0.34, 0.04],
            [0.36, 0.13],
            [0.0, 0.15]
        ];
        const waterspout = markNamedPart(makeMesh(
            'buttress_waterspout',
            bakeConvexEdgeHighlight(makeBeveledExtrude(spoutProfile, 0.11, 0.010, { axis: 'x', cornerRadius: 0.010 })),
            matDarkStone
        ));
        waterspout.position.set(0, L.pierTopY - 0.13, L.pierZ + L.pierCapD * 0.5 - 0.04);
        animGroup.add(waterspout);
    } else {
        const capProfile = [
            [0.0, 0.0],
            [L.pierCapW * 0.46, 0.0],
            [L.pierCapW * 0.22, 0.22],
            [0.04, 0.32],
            [0.0, 0.32]
        ];
        const pyramidCap = markNamedPart(makeMesh(
            'outer_pier_pyramid_cap',
            bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(capProfile, 4, null, 20))),
            matTrim
        ));
        pyramidCap.position.set(0, L.pierTopY - 0.01, L.pierZ);
        pyramidCap.rotation.y = Math.PI * 0.25;
        animGroup.add(pyramidCap);
        pierGroupNodes.push(pyramidCap);
    }

    // ---- 8. Wrought-Iron Structural Tie-Rod & Patress Anchor Plates ----
    const tieY = mainOuterTopY - 0.26;
    makeStrutBetween(
        'iron_tie_rod',
        [0, tieY, L.wallZ - L.wallD * 0.5 + 0.02],
        [0, tieY, L.pierZ + L.pierUpperD * 0.5 - 0.02],
        0.022,
        matIron,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.045, 0.036, 0.006, 1, 2.4));
    const anchorFront = makeMesh('iron_anchor_front', anchorGeo, matIron);
    anchorFront.position.set(0, tieY, L.pierZ + L.pierUpperD * 0.5 + 0.012);
    anchorFront.rotation.z = Math.PI * 0.25;
    const anchorBack = makeMesh('iron_anchor_back', anchorGeo, matIron);
    anchorBack.position.set(0, tieY, L.wallZ - L.wallD * 0.5 - 0.012);
    anchorBack.rotation.z = Math.PI * 0.25;
    animGroup.add(anchorFront, anchorBack);
    anchorGeo.dispose();

    // ---- 9. Asymmetric Focal Accent: Wrought-Iron Lantern Sconce on Pier Flank ----
    const sconceX = L.pierLowerW * 0.5 + 0.08;
    const sconceY = L.pierPlinthH + L.pierLowerH * 0.68;
    const sconceZ = L.pierZ + 0.14;

    const sconceArm = makeMesh('lantern_sconce_arm', makeRoundedBox(0.18, 0.038, 0.038, 0.006, 1, 2.4), matIron);
    sconceArm.position.set(L.pierLowerW * 0.5 + 0.05, sconceY + 0.11, sconceZ);
    const lanternCap = makeMesh('lantern_cap', makeRoundedBox(0.14, 0.045, 0.14, 0.010, 1, 2.4), matIron);
    lanternCap.position.set(sconceX + 0.03, sconceY + 0.08, sconceZ);
    const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.12, 0.035, 0.12, 0.008, 1, 2.4), matIron);
    lanternBase.position.set(sconceX + 0.03, sconceY - 0.09, sconceZ);
    const lanternGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.105, 0.14, 0.105, 0.008, 1, 2.4), matGlass, false);
    lanternGlass.position.set(sconceX + 0.03, sconceY - 0.005, sconceZ);
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.038, 0)), matGlow, false));
    lanternCore.position.set(sconceX + 0.03, sconceY - 0.005, sconceZ);
    animGroup.add(sconceArm, lanternCap, lanternBase, lanternGlass, lanternCore);

    // ---- 10. Dressed Ashlar Relief Blocks (Anti-Tiling Rhythm, Strictly Inset Inside |x| <= 0.84) ----
    const ashlarSpecs = [
        [-0.74, L.dadoH + 0.34, L.wallZ + L.wallD * 0.5 + 0.008, 0.24, 0.14, 0.026],
        [0.72, L.dadoH + 0.62, L.wallZ + L.wallD * 0.5 + 0.008, 0.22, 0.13, 0.024],
        [-0.68, L.dadoH + 0.44, L.wallZ - L.wallD * 0.5 - 0.008, 0.24, 0.14, 0.026],
        [0.70, L.stringY + 0.32, L.wallZ - L.wallD * 0.5 - 0.008, 0.20, 0.13, 0.024],
        [-0.24, L.pierPlinthH + 0.28, L.pierZ + L.pierLowerD * 0.5 + 0.008, 0.16, 0.12, 0.024]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, ad] = ashlarSpecs[i];
        const block = makeMesh(`dressed_ashlar_${i + 1}`, makeRoundedBox(aw, ah, ad, 0.008, 1, 2.4), i % 2 === 0 ? matTrim : matDarkStone);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }

    // ---- 11. Modular 2.0m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, pierLowerY, L.pierZ + L.pierLowerD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallGroupNodes, { name: 'col_nave_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierGroupNodes, { name: 'col_outer_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainFlyerArch, mainFlyerCoping], { name: 'col_flyer_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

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