// Asset: weathered_ruin_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, static_diorama)
// 3-tier weathered ashlar wall with recessed iron-grate niche, breach crest variations, moss overgrowth & iron lantern bracket

export const meta = {
    id: 'weathered_ruin_wall',
    name: 'Weathered Ruin Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'weathered_cover', 'mossy_ruin'],
    sceneTags: ['dungeon', 'ruin', 'wall', 'weathered', 'modular', 'stone', 'moss', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_slate', options: ['mossy_slate', 'sunbaked_sandstone', 'ash_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.4, step: 0.2 },
        ruinWear: { type: 'select', group: 'structure', default: 'breached_crest', options: ['intact_aged', 'breached_crest', 'overgrown_crumble'] },
        hasOvergrowthAndBracket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Breached Mossy Wall',
            values: { colorway: 'mossy_slate', accentColor: '', wallHeight: 3.0, ruinWear: 'breached_crest', hasOvergrowthAndBracket: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Basalt Wall',
            values: { colorway: 'ash_basalt', accentColor: '', wallHeight: 2.4, ruinWear: 'intact_aged', hasOvergrowthAndBracket: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Rampart',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 3.4, ruinWear: 'intact_aged', hasOvergrowthAndBracket: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Crumbling Ruin',
            values: { colorway: 'mossy_slate', accentColor: '#3FB950', wallHeight: 3.0, ruinWear: 'overgrown_crumble', hasOvergrowthAndBracket: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunbaked Crumbled Ruin',
            values: { colorway: 'sunbaked_sandstone', accentColor: '#FF9E2C', wallHeight: 2.8, ruinWear: 'overgrown_crumble', hasOvergrowthAndBracket: false, nightMode: false }
        }
    },
    relatedAssets: ['weathered_ruin_corner_pillar', 'mossy_dungeon_archway', 'crumbled_stone_rubble_pile', 'rusted_iron_brazier_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_slate', 'sunbaked_sandstone', 'ash_basalt'], 'mossy_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 3.0);
    const ruinWear = pick(options.ruinWear, ['intact_aged', 'breached_crest', 'overgrown_crumble'], 'breached_crest');
    const hasOvergrowthAndBracket = options.hasOvergrowthAndBracket !== undefined ? Boolean(options.hasOvergrowthAndBracket) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinWear, hasOvergrowthAndBracket, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_slate: {
            stone: '#6B7480', trim: '#4F5763', darkStone: '#3B424D',
            moss: '#4D7F47', vine: '#3B6A3A', wood: '#6A492E',
            iron: '#363C45', brass: '#B68A45', ember: '#FF9E2C', motifBg: '#464E59'
        },
        sunbaked_sandstone: {
            stone: '#BFA37A', trim: '#967B55', darkStone: '#6E5A3E',
            moss: '#677C44', vine: '#516634', wood: '#7C5332',
            iron: '#3E3A38', brass: '#C79B4B', ember: '#FF9E2C', motifBg: '#8B704D'
        },
        ash_basalt: {
            stone: '#585E68', trim: '#3F444E', darkStone: '#2D313A',
            moss: '#496852', vine: '#395443', wood: '#533B2A',
            iron: '#2E343C', brass: '#A98249', ember: '#3FB950', motifBg: '#373C45'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_slate;
    const emberHex = resolveHex(accentColor, pal.ember);

    const breachDrop = ruinWear === 'overgrown_crumble' ? 0.56 : (ruinWear === 'breached_crest' ? 0.32 : 0.0);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        mateH: wallHeight - 0.20,
        pierW: 0.48,
        centerW: 1.04,
        breachH: Math.max(1.68, wallHeight - 0.20 - breachDrop),
        nicheW: 0.84,
        nicheH: Math.min(1.18, wallHeight - 1.24),
        nicheY: 0.44 + Math.min(1.18, wallHeight - 1.24) * 0.5 + 0.14,
        pilasterX: 0.74,
        bracketY: Math.min(wallHeight - 0.68, 1.92)
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone',
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_ruin_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.92, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.80, metalness: 0.02,
        aoMode: 'warm'
    });
    const matVine = makeMat('mat_ruin_vine', 'secondary_trim', {
        color: pal.vine, roughness: 0.76, metalness: 0.02,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_ruin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_ruin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matReliefDecal = makeCanvasDecal('mat_ruin_relief_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.motifBg,
            primaryColor: pal.stone,
            accentColor: pal.brass,
            transparentBg: true
        });
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.58)';
        ctx.lineWidth = Math.max(3, w * 0.014);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.14);
        ctx.lineTo(w * 0.44, h * 0.42);
        ctx.lineTo(w * 0.38, h * 0.68);
        ctx.lineTo(w * 0.56, h * 0.88);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_slate;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_dark_stone) matByName.mat_ruin_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_wood) matByName.mat_ruin_wood.color.set(p.wood);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_brass) matByName.mat_ruin_brass.color.set(p.brass);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_ruin_ember, eHex, 1.50);
        }
    });

    const colliderTargets = [];

    // 1. Primary 2.000m Locked Mating Wall Core (flatAxes: ['x'] on mating ends)
    const pierGeo = makeRoundedBox(L.pierW, L.mateH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_mating_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.mateH * 0.5, 0);
        animGroup.add(pier);
        colliderTargets.push(pier);
    }
    pierGeo.dispose();

    const centerBodyH = ruinWear === 'intact_aged' ? L.mateH : L.breachH;
    const centerWall = markNamedPart(makeMesh(
        'wall_center_core',
        makeRoundedBox(L.centerW, centerBodyH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    centerWall.position.set(0, centerBodyH * 0.5, 0);
    animGroup.add(centerWall);
    colliderTargets.push(centerWall);

    // 2. Tier 1 Dado Plinth (strictly inset |x| <= 0.994m to avoid inter-tile Z-fighting)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, L.dadoH, L.wallD + 0.056, 0.014, 2, 2.5)),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    colliderTargets.push(dadoBase);

    const dadoLedge = makeMesh(
        'wall_dado_cap_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.980, 0.068, L.wallD + 0.084, 0.012, 1, 2.6)),
        matTrim
    );
    dadoLedge.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoLedge);

    // 3. Flanking Structural Pilasters (front + back stepped depth for 4-view richness)
    const pilasterH = L.mateH - L.dadoH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, pilasterH, L.wallD + 0.068, 0.014, 2, 2.5));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.09, L.wallD + 0.096, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * L.pilasterX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(sgn * L.pilasterX, L.mateH - 0.045, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // 4. Tier 2 Front Recessed Alcove Niche + Weathered Timber Lintel + Iron Grate
    const nicheD = 0.12;
    const nicheRecess = 0.075;
    const nicheCenterZ = L.wallD * 0.5 + 0.008 + nicheRecess - nicheD * 0.5;
    const nichePanel = markNamedPart(makeMesh(
        'wall_front_niche',
        makeRecessedPanel(L.nicheW, L.nicheH, nicheD, 0.078, nicheRecess, 0.012),
        matDarkStone
    ));
    nichePanel.position.set(0, L.nicheY, nicheCenterZ);
    animGroup.add(nichePanel);

    mountSurfaceDecal('decal_ruin_crest', nichePanel, matReliefDecal, [0.46, 0.46], {
        face: '+z',
        insideRecess: true,
        recessDepth: nicheRecess,
        surfaceOffset: 0.0045
    });

    const timberLintel = markNamedPart(makeMesh(
        'niche_timber_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.10, 0.105, 0.12, 0.014, 2, 2.4)),
        matWood
    ));
    timberLintel.position.set(0, L.nicheY + L.nicheH * 0.5 + 0.045, L.wallD * 0.5 + 0.028);
    timberLintel.rotation.z = (rand() - 0.5) * 0.025;
    animGroup.add(timberLintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.11], [0.095, 0.11], [0.068, -0.10], [-0.068, -0.10]],
        0.135, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('niche_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.nicheY + L.nicheH * 0.5 + 0.09, L.wallD * 0.5 + 0.036);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const grateBarH = L.nicheH - 0.16;
    const grateZ = L.wallD * 0.5 + 0.032;
    const grateBarGeo = makeRoundedBox(0.024, grateBarH, 0.024, 0.005, 1, 2.6);
    for (const [gi, gx] of [-0.20, 0, 0.20].entries()) {
        const bar = makeMesh(`niche_grate_bar_${gi + 1}`, grateBarGeo, matIron);
        bar.position.set(gx, L.nicheY, grateZ);
        bar.rotation.z = gi === 1 ? 0.035 : (rand() - 0.5) * 0.02;
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const grateCross = makeMesh('niche_grate_crossbar', makeRoundedBox(L.nicheW - 0.16, 0.032, 0.030, 0.006, 1, 2.6), matIron);
    grateCross.position.set(0, L.nicheY - 0.08, grateZ + 0.008);
    animGroup.add(grateCross);

    // 5. Back-3/4 Architectural Detail (Tie-Rod Anchor Plates, Central Buttress Rib & Drain Spout)
    const backRibH = Math.min(centerBodyH - L.dadoH - 0.12, 1.56);
    const backRib = markNamedPart(makeMesh(
        'back_buttress_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, backRibH, 0.12, 0.014, 2, 2.5, 0.84)),
        matTrim
    ));
    backRib.position.set(0, L.dadoH + backRibH * 0.5, -(L.wallD * 0.5 + 0.045));
    animGroup.add(backRib);

    const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.042, 0.026, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plateA = makeMesh(`back_tie_anchor_a_${tag}`, anchorPlateGeo, matIron);
        plateA.position.set(sgn * L.pilasterX, L.nicheY + 0.16, -(L.wallD * 0.5 + 0.042));
        plateA.rotation.z = Math.PI * 0.25;
        const plateB = makeMesh(`back_tie_anchor_b_${tag}`, anchorPlateGeo, matIron);
        plateB.position.set(sgn * L.pilasterX, L.nicheY + 0.16, -(L.wallD * 0.5 + 0.050));
        plateB.rotation.z = -Math.PI * 0.25;
        animGroup.add(plateA, plateB);
    }
    anchorPlateGeo.dispose();

    const drainSpout = makeMesh(
        'back_stone_drain_spout',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.095, 0.16, 0.012, 1, 2.6)),
        matTrim
    );
    drainSpout.position.set(0.36, L.dadoH + 0.22, -(L.wallD * 0.5 + 0.06));
    drainSpout.rotation.x = 0.08;
    animGroup.add(drainSpout);

    // 6. Protruding Chiseled Ashlar Relief Blocks (Anti-Tiling Rhythm on Front & Back)
    const ashlarSpecs = [
        { pos: [-0.82, 0.92, L.wallD * 0.5 + 0.028], size: [0.22, 0.13, 0.032], tilt: 0.025 },
        { pos: [0.81, 1.34, L.wallD * 0.5 + 0.028], size: [0.21, 0.14, 0.032], tilt: -0.02 },
        { pos: [-0.79, 1.58, L.wallD * 0.5 + 0.028], size: [0.20, 0.12, 0.028], tilt: 0.018 },
        { pos: [0.78, 0.86, -(L.wallD * 0.5 + 0.028)], size: [0.23, 0.14, 0.032], tilt: -0.024 },
        { pos: [-0.78, 1.46, -(L.wallD * 0.5 + 0.028)], size: [0.22, 0.13, 0.030], tilt: 0.022 },
        { pos: [-0.34, 1.24, -(L.wallD * 0.5 + 0.014)], size: [0.26, 0.15, 0.032], tilt: -0.018 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        if (sp.pos[1] > L.mateH - 0.18) continue;
        const blk = makeMesh(
            `wall_ashlar_relief_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sp.size[0], sp.size[1], sp.size[2], 0.008, 1, 2.5)),
            i % 2 === 0 ? matTrim : matStone
        );
        blk.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        blk.rotation.z = sp.tilt;
        animGroup.add(blk);
    }

    // 7. Tier 3 Cornice, Battlements, Jagged Ruin Breach Teeth & Fallen Rubble
    if (ruinWear === 'intact_aged') {
        const cornice = markNamedPart(makeMesh(
            'wall_cornice_full',
            bakeConvexEdgeHighlight(makeRoundedBox(1.992, L.corniceH, L.wallD + 0.092, 0.016, 2, 2.5)),
            matTrim
        ));
        cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);
        colliderTargets.push(cornice);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.24, L.wallD + 0.036, 0.016, 2, 2.5));
        for (const [mi, mx] of [-0.66, 0, 0.66].entries()) {
            const merlon = makeMesh(`wall_merlon_${mi + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, L.wallH + 0.11, 0);
            merlon.rotation.z = (rand() - 0.5) * 0.02;
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else {
        const splitCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, L.corniceH, L.wallD + 0.088, 0.016, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const seg = markNamedPart(makeMesh(`wall_cornice_${tag}`, splitCorniceGeo, matTrim));
            seg.position.set(sgn * 0.742, L.wallH - L.corniceH * 0.5, 0);
            animGroup.add(seg);
            colliderTargets.push(seg);
        }
        splitCorniceGeo.dispose();

        const toothSpecs = ruinWear === 'overgrown_crumble'
            ? [
                { x: -0.40, w: 0.24, h: 0.26, d: L.wallD - 0.02, rz: 0.06 },
                { x: -0.14, w: 0.22, h: 0.16, d: L.wallD - 0.04, rz: -0.05 },
                { x: 0.15, w: 0.24, h: 0.14, d: L.wallD - 0.03, rz: 0.04 },
                { x: 0.41, w: 0.22, h: 0.28, d: L.wallD - 0.02, rz: -0.07 }
            ]
            : [
                { x: -0.36, w: 0.28, h: 0.22, d: L.wallD - 0.02, rz: 0.04 },
                { x: 0.02, w: 0.24, h: 0.12, d: L.wallD - 0.04, rz: -0.03 },
                { x: 0.36, w: 0.26, h: 0.20, d: L.wallD - 0.02, rz: -0.05 }
            ];
        for (let i = 0; i < toothSpecs.length; i++) {
            const t = toothSpecs[i];
            const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(t.w, t.h, t.d, 0.012, 1, 2.3)));
            const tooth = makeMesh(`breach_crest_stone_${i + 1}`, toothGeo, i % 2 === 0 ? matStone : matTrim);
            tooth.position.set(t.x, L.breachH + t.h * 0.42, 0);
            tooth.rotation.z = t.rz;
            animGroup.add(tooth);
        }

        const rubbleSpecs = ruinWear === 'overgrown_crumble'
            ? [
                { pos: [-0.46, 0.08, L.wallD * 0.5 + 0.14], r: 0.12, sx: 1.35, sy: 0.78, sz: 1.05, seedOff: 11 },
                { pos: [-0.22, 0.06, L.wallD * 0.5 + 0.20], r: 0.09, sx: 1.20, sy: 0.72, sz: 0.95, seedOff: 23 },
                { pos: [0.34, 0.07, L.wallD * 0.5 + 0.15], r: 0.11, sx: 1.25, sy: 0.74, sz: 1.0, seedOff: 37 },
                { pos: [0.18, 0.07, -(L.wallD * 0.5 + 0.14)], r: 0.11, sx: 1.30, sy: 0.75, sz: 0.95, seedOff: 51 },
                { pos: [-0.32, 0.06, -(L.wallD * 0.5 + 0.18)], r: 0.095, sx: 1.15, sy: 0.70, sz: 1.05, seedOff: 67 }
            ]
            : [
                { pos: [-0.38, 0.07, L.wallD * 0.5 + 0.13], r: 0.11, sx: 1.30, sy: 0.76, sz: 1.0, seedOff: 17 },
                { pos: [0.28, 0.06, L.wallD * 0.5 + 0.16], r: 0.085, sx: 1.20, sy: 0.72, sz: 0.95, seedOff: 29 },
                { pos: [-0.18, 0.06, -(L.wallD * 0.5 + 0.14)], r: 0.095, sx: 1.25, sy: 0.74, sz: 0.98, seedOff: 43 }
            ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const rb = rubbleSpecs[i];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, {
                wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.2,
                scaleX: rb.sx, scaleY: rb.sy, scaleZ: rb.sz, seed: rb.seedOff
            })));
            const rock = makeMesh(`fallen_rubble_${i + 1}`, rockGeo, i % 2 === 0 ? matStone : matTrim);
            rock.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
            rock.rotation.y = rand() * Math.PI * 2;
            animGroup.add(rock);
        }

        if (ruinWear === 'overgrown_crumble') {
            const fallenSlab = markNamedPart(makeMesh(
                'fallen_cornice_slab',
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46, 0.14, 0.24, 0.012, 1, 2.4))),
                matTrim
            ));
            fallenSlab.position.set(0.06, 0.16, L.wallD * 0.5 + 0.16);
            fallenSlab.rotation.set(0.52, -0.18, 0.14);
            animGroup.add(fallenSlab);
        }
    }

    // 8. Overgrowth Moss Cushions, Hanging Ivy Vines & Asymmetric Iron Lantern Bracket
    if (hasOvergrowthAndBracket) {
        const mossSpots = [
            { pos: [-0.66, L.wallH - 0.02, L.wallD * 0.5 - 0.02], r: 0.14, sx: 1.55, sy: 0.52, sz: 1.15, seedOff: 101 },
            { pos: [0.58, L.wallH - 0.03, -(L.wallD * 0.5 - 0.02)], r: 0.13, sx: 1.45, sy: 0.50, sz: 1.10, seedOff: 113 },
            { pos: [0.22, centerBodyH + 0.01, L.wallD * 0.5 - 0.04], r: 0.12, sx: 1.50, sy: 0.48, sz: 1.05, seedOff: 127 },
            { pos: [-0.56, L.dadoH + 0.03, L.wallD * 0.5 + 0.04], r: 0.11, sx: 1.40, sy: 0.52, sz: 0.90, seedOff: 139 },
            { pos: [0.64, L.dadoH + 0.03, -(L.wallD * 0.5 + 0.04)], r: 0.11, sx: 1.35, sy: 0.50, sz: 0.88, seedOff: 151 }
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const ms = mossSpots[i];
            const mGeo = makeSmoothBlob(ms.r, {
                wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6,
                scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seedOff
            });
            const moss = makeMesh(`wall_moss_cushion_${i + 1}`, mGeo, matMoss);
            moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            animGroup.add(moss);
        }

        const vineFrontPts = [
            [0.34, centerBodyH + 0.02, L.wallD * 0.5 + 0.015],
            [0.42, centerBodyH - 0.34, L.wallD * 0.5 + 0.032],
            [0.36, centerBodyH - 0.72, L.wallD * 0.5 + 0.026],
            [0.44, centerBodyH - 1.08, L.wallD * 0.5 + 0.022]
        ];
        const vineFront = markNamedPart(makeMesh(
            'wall_ivy_vine_front',
            makeTaperedTube(vineFrontPts, [0.028, 0.024, 0.018, 0.008], 12, 6, { capEnds: true }),
            matVine
        ));
        animGroup.add(vineFront);

        const vineBackPts = [
            [-0.44, L.mateH - 0.04, -(L.wallD * 0.5 + 0.018)],
            [-0.50, L.mateH - 0.42, -(L.wallD * 0.5 + 0.032)],
            [-0.42, L.mateH - 0.86, -(L.wallD * 0.5 + 0.026)],
            [-0.48, L.mateH - 1.24, -(L.wallD * 0.5 + 0.020)]
        ];
        const vineBack = makeMesh(
            'wall_ivy_vine_back',
            makeTaperedTube(vineBackPts, [0.026, 0.022, 0.016, 0.008], 12, 6, { capEnds: true }),
            matVine
        );
        animGroup.add(vineBack);

        // Asymmetric Wrought-Iron Wall Lantern Bracket on Left Pilaster (-X)
        const bx = -L.pilasterX;
        const bz = L.wallD * 0.5 + 0.034;
        const mountPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.28, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        mountPlate.position.set(bx, L.bracketY, bz + 0.010);
        animGroup.add(mountPlate);

        makeStrutBetween('lantern_bracket_arm', [bx, L.bracketY + 0.08, bz + 0.012], [bx, L.bracketY + 0.08, bz + 0.26], [0.016, 0.014], matIron, {
            embed: 0.015, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween('lantern_bracket_brace', [bx, L.bracketY - 0.10, bz + 0.012], [bx, L.bracketY + 0.08, bz + 0.20], [0.012, 0.012], matIron, {
            embed: 0.015, radialSeg: 6, parent: animGroup
        });

        const lx = bx;
        const ly = L.bracketY - 0.04;
        const lz = bz + 0.24;
        const lanternCapGeo = makeLatheProfile([[0, 0.11], [0.022, 0.09], [0.088, 0.035], [0.078, 0.0], [0, 0.0]], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, ly + 0.04, lz);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternBaseGeo = makeLatheProfile([[0, -0.09], [0.032, -0.07], [0.072, -0.015], [0.066, 0.0], [0, 0.0]], 8);
        const lanternBase = makeMesh('lantern_bottom_cup', lanternBaseGeo, matIron);
        lanternBase.position.set(lx, ly - 0.06, lz);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const px = lx + Math.cos(ang) * 0.058;
            const pz = lz + Math.sin(ang) * 0.058;
            makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [px, ly - 0.065, pz], [px, ly + 0.045, pz], [0.007, 0.007], matIron, {
                embed: 0.010, radialSeg: 5, parent: animGroup
            });
        }

        const lanternCore = markNamedPart(makeMesh('lantern_ember_core', makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matEmber, false));
        lanternCore.position.set(lx, ly - 0.01, lz);
        animGroup.add(lanternCore);
    }

    // 9. Standard 2m Modular Snap Sockets & Wall-Mount Anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.pilasterX, L.bracketY, L.wallD * 0.5 + 0.036], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(colliderTargets, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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