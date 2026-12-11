// Asset: modular_overgrown_temple_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid: 2.0m locked L-corner temple ruin

export const meta = {
    id: 'modular_overgrown_temple_corner',
    name: 'Modular Overgrown Temple Corner',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'temple_corner', 'overgrown_ruin', 'tiling_wall'],
    sceneTags: ['temple', 'overgrown', 'ruin', 'corner', 'modular', 'dungeon', 'ancient', 'vines', 'moss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_jade', options: ['jungle_jade', 'sun_sandstone', 'obsidian_shrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_cornice', options: ['stepped_cornice', 'broken_parapet', 'flat_cap'] },
        overgrowthDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overrun'] },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jungle Jade Corner',
            values: { colorway: 'jungle_jade', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stepped_cornice', overgrowthDensity: 'lush', hasBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Corner',
            values: { colorway: 'jungle_jade', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cap', overgrowthDensity: 'sparse', hasBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Overrun Shrine',
            values: { colorway: 'jungle_jade', accentColor: '#FF9E2C', wallHeight: 3.4, topTrimStyle: 'stepped_cornice', overgrowthDensity: 'overrun', hasBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Shrine Night',
            values: { colorway: 'obsidian_shrine', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'stepped_cornice', overgrowthDensity: 'overrun', hasBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ruined Sandstone Parapet',
            values: { colorway: 'sun_sandstone', accentColor: '', wallHeight: 3.2, topTrimStyle: 'broken_parapet', overgrowthDensity: 'lush', hasBrazier: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_overgrown_temple_wall',
        'modular_overgrown_temple_arch',
        'overgrown_temple_brazier',
        'mossy_temple_floor_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_jade', 'sun_sandstone', 'obsidian_shrine'], 'jungle_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_cornice', 'broken_parapet', 'flat_cap'], 'stepped_cornice');
    const overgrowthDensity = pick(options.overgrowthDensity, ['sparse', 'lush', 'overrun'], 'lush');
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, overgrowthDensity, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jungle_jade: {
            stone: '#737D74', trim: '#535D55', carved: '#8A9488',
            moss: '#4D8B46', mossTip: '#76B852', vine: '#5E4B32',
            bronze: '#B89548', ember: '#FF9E2C', glyph: '#3EE6A8'
        },
        sun_sandstone: {
            stone: '#C4A87E', trim: '#8F7652', carved: '#D8BE94',
            moss: '#5C8A47', mossTip: '#89B45C', vine: '#6A4E31',
            bronze: '#C99B44', ember: '#FF8C2A', glyph: '#FFB84D'
        },
        obsidian_shrine: {
            stone: '#484E5A', trim: '#323742', carved: '#5E6675',
            moss: '#356E52', mossTip: '#4FA373', vine: '#4A3E36',
            bronze: '#C49A52', ember: '#00E5FF', glyph: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_jade;
    const emberHex = resolveHex(accentColor, pal.ember);
    const glyphHex = resolveHex(accentColor, pal.glyph);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        bastionW: 0.48,
        bastionD: 0.48,
        bastionX: -0.76,
        eastW: 1.52,
        eastX: 0.24,
        wallD: 0.36,
        southW: 0.36,
        southD: 0.756,
        southZ: 0.618,
        dadoH: 0.44,
        corniceH: 0.20,
        bodyH: wallHeight - 0.20,
        plinthH: 0.08,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        brazierX: -0.18,
        brazierZ: 0.58,
        rPedestal: 0.22,
        rBowl: 0.19
    });

    const matStone = makeMat('mat_temple_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matCarved = makeMat('mat_temple_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.86, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_temple_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.88, metalness: 0.0,
        microKind: 'bark', aoMode: 'warm'
    });
    const matVine = makeMat('mat_temple_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02,
        microKind: 'bark'
    });
    const foliageTex = makeFoliageAlphaTexture('fern_frond', {
        size: 128, seed: 412, baseColor: pal.moss, tipColor: pal.mossTip
    });
    const matFoliage = makeMat('mat_temple_foliage', 'cloth_accent', {
        color: '#FFFFFF', map: foliageTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.64, metalness: 0.0
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_temple_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_temple_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.carved, accentColor: pal.bronze, transparentBg: true
        });
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.strokeStyle = glyphHex;
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.18, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 256, height: 384, roughness: 0.72, metalness: 0.14,
        transparent: true, alphaTest: 0.15,
        dayEmissive: glyphHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glyphHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_jade;
        const eHex = rHex(applied.accentColor, p.ember);
        const gHex = rHex(applied.accentColor, p.glyph);
        if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_carved) matByName.mat_temple_carved.color.set(p.carved);
        if (matByName.mat_temple_moss) matByName.mat_temple_moss.color.set(p.moss);
        if (matByName.mat_temple_vine) matByName.mat_temple_vine.color.set(p.vine);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_ember) {
            matByName.mat_temple_ember.color.set(eHex);
            setDayEmissive(matByName.mat_temple_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_temple_ember, eHex, 1.65);
        }
        if (matByName.mat_temple_glyph_decal) {
            setDayEmissive(matByName.mat_temple_glyph_decal, gHex, 0.05);
            setNightEmissive(matByName.mat_temple_glyph_decal, gHex, 0.85);
        }
    });

    // Primary L-Corner Masonry Shell (strictly flush at x = -1.000 and x = +1.000)
    const bastionBody = markNamedPart(makeMesh(
        'corner_bastion_body',
        makeRoundedBox(L.bastionW, L.bodyH, L.bastionD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    bastionBody.position.set(L.bastionX, L.bodyH * 0.5, 0);
    animGroup.add(bastionBody);

    const eastBody = markNamedPart(makeMesh(
        'east_wall_body',
        makeRoundedBox(L.eastW, L.bodyH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    eastBody.position.set(L.eastX, L.bodyH * 0.5, 0);
    animGroup.add(eastBody);

    const southBody = markNamedPart(makeMesh(
        'south_wall_body',
        makeRoundedBox(L.southW, L.bodyH, L.southD, 0.012, { segments: 1, smoothness: L.smooth }),
        matStone
    ));
    southBody.position.set(L.bastionX, L.bodyH * 0.5, L.southZ);
    animGroup.add(southBody);

    // Tier 1: Stepped Dado Base Plinths (inset >= 4mm from x = +-1.000 mating planes)
    const bastionDado = markNamedPart(makeMesh(
        'corner_bastion_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW - 0.008, L.dadoH, L.bastionD + 0.06, 0.014, 1, L.smooth)),
        matTrim
    ));
    bastionDado.position.set(L.bastionX, L.dadoH * 0.5, 0);
    animGroup.add(bastionDado);

    const eastDado = markNamedPart(makeMesh(
        'east_wall_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.eastW - 0.008, L.dadoH, L.wallD + 0.06, 0.014, 1, L.smooth)),
        matTrim
    ));
    eastDado.position.set(L.eastX, L.dadoH * 0.5, 0);
    animGroup.add(eastDado);

    const southDado = markNamedPart(makeMesh(
        'south_wall_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.southW + 0.06, L.dadoH, L.southD - 0.012, 0.014, 1, L.smooth)),
        matTrim
    ));
    southDado.position.set(L.bastionX, L.dadoH * 0.5, L.southZ + 0.002);
    animGroup.add(southDado);

    // Inner Courtyard Corner Flagstone Plinth
    const courtyardPlinth = markNamedPart(makeMesh(
        'corner_courtyard_plinth',
        makeRoundedBox(1.48, L.plinthH, 0.75, 0.012, 1, L.smooth),
        matTrim
    ));
    courtyardPlinth.position.set(0.21, L.plinthH * 0.5, 0.60);
    animGroup.add(courtyardPlinth);

    const flagSpecs = [
        [0.54, 0.44, 0.44, 0.30, 0.02],
        [0.48, 0.78, 0.52, 0.26, -0.03],
        [-0.08, 0.38, 0.40, 0.24, 0.04]
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const [fx, fz, fw, fd, rotY] = flagSpecs[i];
        const slab = makeMesh(`courtyard_flagstone_${i + 1}`, makeRoundedBox(fw, 0.026, fd, 0.008, 1, 2.4), matCarved);
        slab.position.set(fx, L.plinthH + 0.006, fz);
        slab.rotation.y = rotY;
        animGroup.add(slab);
    }

    // Tier 2: Recessed Shrine Alcoves, Pilasters & Carved Decals (Front, Inner & Back-3/4 Polish)
    const eastNiche = markNamedPart(makeMesh(
        'east_shrine_niche',
        makeRecessedPanel(0.78, 1.12, 0.10, 0.075, 0.07, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    eastNiche.position.set(0.24, Math.min(1.42, L.bodyH * 0.52), L.wallD * 0.5 + 0.048);
    animGroup.add(eastNiche);

    const eastTablet = makeMesh(
        'east_relief_tablet',
        makeRoundedBox(0.56, 0.88, 0.036, 0.008, 1, 2.5),
        matCarved
    );
    eastTablet.position.set(0.24, eastNiche.position.y, L.wallD * 0.5 + 0.042);
    animGroup.add(eastTablet);
    mountSurfaceDecal('east_glyph_decal', eastTablet, matGlyphDecal, [0.46, 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const southNiche = markNamedPart(makeMesh(
        'south_stele_niche',
        makeRecessedPanel(0.09, 0.96, 0.54, 0.065, 0.06, 0.010, { upAxis: '+x' }),
        matTrim
    ));
    southNiche.position.set(L.bastionX + L.southW * 0.5 + 0.044, eastNiche.position.y - 0.04, 0.62);
    animGroup.add(southNiche);

    const southTablet = makeMesh(
        'south_stele_tablet',
        makeRoundedBox(0.032, 0.74, 0.36, 0.008, 1, 2.5),
        matCarved
    );
    southTablet.position.set(L.bastionX + L.southW * 0.5 + 0.038, southNiche.position.y, 0.62);
    animGroup.add(southTablet);
    mountSurfaceDecal('south_glyph_decal', southTablet, matGlyphDecal, [0.28, 0.58], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Back-3/4 Detail: Rear Recessed Relief & Buttress Ribs
    const eastBackRecess = markNamedPart(makeMesh(
        'east_back_recess',
        makeRecessedPanel(0.76, 0.96, 0.09, 0.07, 0.06, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    eastBackRecess.position.set(0.24, eastNiche.position.y - 0.02, -L.wallD * 0.5 - 0.044);
    animGroup.add(eastBackRecess);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.bodyH - L.dadoH - 0.08, 0.12, 0.012, 1, L.smooth));
    for (const [idx, bx] of [[-0.24, 1], [0.72, 2]]) {
        const b = makeMesh(`east_back_buttress_${bx}`, buttressGeo, matTrim);
        b.position.set(idx, L.dadoH + (L.bodyH - L.dadoH - 0.08) * 0.5, -L.wallD * 0.5 - 0.045);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // Fluted Corner Pilasters on Bastion
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.bodyH - L.dadoH - 0.04, 0.14, 0.014, 1, L.smooth));
    const pilasterFront = makeMesh('corner_pilaster_front', pilasterGeo, matCarved);
    pilasterFront.position.set(-0.56, L.dadoH + (L.bodyH - L.dadoH - 0.04) * 0.5, 0.21);
    const pilasterBack = makeMesh('corner_pilaster_back', pilasterGeo, matCarved);
    pilasterBack.position.set(-0.91, L.dadoH + (L.bodyH - L.dadoH - 0.04) * 0.5, -0.21);
    animGroup.add(pilasterFront, pilasterBack);
    pilasterGeo.dispose();

    // Anti-Tiling Protruding Ashlar Stone Blocks (inboard of x = +-0.85m, front & back)
    const ashlarSpecs = [
        [-0.36, 0.92, L.wallD * 0.5 + 0.010, 0.26, 0.15, 0.032],
        [0.74, 1.18, L.wallD * 0.5 + 0.010, 0.22, 0.14, 0.030],
        [0.72, 2.04, L.wallD * 0.5 + 0.010, 0.24, 0.13, 0.028],
        [-0.34, 2.18, -L.wallD * 0.5 - 0.010, 0.24, 0.14, 0.030],
        [0.72, 1.56, -L.wallD * 0.5 - 0.010, 0.22, 0.15, 0.030],
        [L.bastionX - L.southW * 0.5 - 0.010, 1.14, 0.54, 0.030, 0.15, 0.24]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, ad] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, ad, 0.008, 1, 2.4), matCarved);
        block.position.set(ax, Math.min(ay, L.bodyH - 0.16), az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // Aged Bronze Temple Clamps & Corner Ring Brackets
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.048, 0.052, 0.006, 1, 2.6));
    const clampPositions = [
        [-0.54, 0.62, 0.23],
        [-0.54, L.bodyH - 0.26, 0.23],
        [0.72, 0.62, L.wallD * 0.5 + 0.016],
        [0.72, L.bodyH - 0.26, L.wallD * 0.5 + 0.016]
    ];
    for (let i = 0; i < clampPositions.length; i++) {
        const c = makeMesh(`bronze_clamp_${i + 1}`, clampGeo, matBronze);
        c.position.set(clampPositions[i][0], clampPositions[i][1], clampPositions[i][2]);
        animGroup.add(c);
    }
    clampGeo.dispose();

    // Tier 3: Cornice & Top Trim Variations (strictly flush at x = +-1.000, caps inset <= 0.990)
    const bastionCornice = markNamedPart(makeMesh(
        'corner_bastion_cornice',
        makeRoundedBox(L.bastionW, L.corniceH, L.bastionD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    bastionCornice.position.set(L.bastionX, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(bastionCornice);

    const eastCornice = markNamedPart(makeMesh(
        'east_wall_cornice',
        makeRoundedBox(L.eastW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    eastCornice.position.set(L.eastX, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(eastCornice);

    const southCornice = markNamedPart(makeMesh(
        'south_wall_cornice',
        makeRoundedBox(L.southW + 0.08, L.corniceH, L.southD - 0.04, 0.014, { segments: 1, smoothness: L.smooth }),
        matTrim
    ));
    southCornice.position.set(L.bastionX, L.wallH - L.corniceH * 0.5, L.southZ + 0.02);
    animGroup.add(southCornice);

    if (topTrimStyle === 'stepped_cornice') {
        const crownStep = markNamedPart(makeMesh(
            'bastion_stepped_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.14, 0.38, 0.014, 1, L.smooth)),
            matCarved
        ));
        crownStep.position.set(L.bastionX, L.wallH + 0.07, 0);
        animGroup.add(crownStep);

        const finialCap = makeMesh(
            'bastion_pyramid_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.12, 0.22, 0.012, { segments: 1, smoothness: 2.3, taper: 0.45 })),
            matBronze
        );
        finialCap.position.set(L.bastionX, L.wallH + 0.20, 0);
        animGroup.add(finialCap);

        const dentilGeo = makeRoundedBox(0.12, 0.08, 0.08, 0.008, 1, 2.5);
        for (let i = 0; i < 5; i++) {
            const dx = -0.32 + i * 0.29;
            const dFront = makeMesh(`east_dentil_f_${i + 1}`, dentilGeo, matCarved);
            dFront.position.set(dx, L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + 0.025);
            animGroup.add(dFront);
        }
        dentilGeo.dispose();

        const eastRidgeCap = makeMesh('east_ridge_cap', makeRoundedBox(1.40, 0.09, 0.30, 0.012, 1, L.smooth), matCarved);
        eastRidgeCap.position.set(0.24, L.wallH + 0.045, 0);
        animGroup.add(eastRidgeCap);
    } else if (topTrimStyle === 'broken_parapet') {
        const merlonSpecs = [
            [-0.76, L.wallH + 0.12, 0.0, 0.34, 0.24, 0.34, 0.03],
            [-0.18, L.wallH + 0.10, 0.0, 0.36, 0.20, 0.28, -0.05],
            [0.64, L.wallH + 0.08, 0.0, 0.42, 0.16, 0.28, 0.04],
            [-0.76, L.wallH + 0.09, 0.68, 0.28, 0.18, 0.34, -0.04]
        ];
        for (let i = 0; i < merlonSpecs.length; i++) {
            const [mx, my, mz, mw, mh, md, tilt] = merlonSpecs[i];
            const merlon = makeMesh(`parapet_merlon_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(mw, mh, md, 0.012, 1, 2.3)), matCarved);
            merlon.position.set(mx, my, mz);
            merlon.rotation.z = tilt;
            animGroup.add(merlon);
        }
        const fallenStone = makeMesh('courtyard_fallen_block', makeRoundedBox(0.32, 0.18, 0.26, 0.014, 1, 2.2), matCarved);
        fallenStone.position.set(0.58, L.plinthH + 0.08, 0.56);
        fallenStone.rotation.set(0.08, 0.42, -0.14);
        animGroup.add(fallenStone);
    } else {
        const capBastion = makeMesh('flat_cap_bastion', makeRoundedBox(0.42, 0.06, 0.42, 0.010, 1, L.smooth), matCarved);
        capBastion.position.set(L.bastionX, L.wallH + 0.03, 0);
        const capEast = makeMesh('flat_cap_east', makeRoundedBox(1.42, 0.055, 0.34, 0.010, 1, L.smooth), matCarved);
        capEast.position.set(0.24, L.wallH + 0.0275, 0);
        const capSouth = makeMesh('flat_cap_south', makeRoundedBox(0.34, 0.055, 0.66, 0.010, 1, L.smooth), matCarved);
        capSouth.position.set(L.bastionX, L.wallH + 0.0275, L.southZ + 0.02);
        animGroup.add(capBastion, capEast, capSouth);
    }

    // Overgrowth System: Winding Vines, Sculpted Moss Cushions & Fern Clumps
    const vinePaths = [
        [
            [-0.54, L.wallH - 0.06, 0.24],
            [-0.50, L.wallH * 0.72, 0.24],
            [-0.58, L.wallH * 0.46, 0.25],
            [-0.48, 0.56, 0.24],
            [-0.44, 0.08, 0.27]
        ],
        [
            [0.62, L.wallH - 0.05, 0.19],
            [0.68, L.wallH * 0.74, 0.20],
            [0.56, L.wallH * 0.48, 0.20],
            [0.64, 0.62, 0.21]
        ],
        [
            [-0.60, L.wallH - 0.05, 0.58],
            [-0.57, L.wallH * 0.68, 0.72],
            [-0.58, L.wallH * 0.38, 0.84],
            [-0.56, 0.22, 0.88]
        ],
        [
            [0.12, L.wallH - 0.04, -0.19],
            [0.26, L.wallH * 0.66, -0.20],
            [0.18, L.wallH * 0.32, -0.20],
            [0.30, 0.12, -0.22]
        ],
        [
            [-0.90, L.wallH - 0.06, -0.18],
            [-0.92, L.wallH * 0.60, -0.22],
            [-0.86, 0.48, -0.24]
        ]
    ];
    const vineCount = overgrowthDensity === 'sparse' ? 2 : (overgrowthDensity === 'lush' ? 4 : 5);
    for (let i = 0; i < vineCount; i++) {
        const vineGeo = makeTaperedTube(vinePaths[i], [0.036, 0.028, 0.024, 0.018], { tubularSeg: 14, radialSeg: 7 });
        const vine = makeMesh(`temple_vine_${i + 1}`, vineGeo, matVine);
        animGroup.add(vine);
    }

    const mossSpecs = [
        [-0.64, L.wallH + 0.01, 0.14, 0.16, 1.35, 0.48, 1.15],
        [0.44, L.wallH + 0.01, 0.12, 0.15, 1.55, 0.45, 1.05],
        [-0.56, L.dadoH + 0.01, 0.24, 0.13, 1.25, 0.52, 1.10],
        [0.72, L.dadoH + 0.01, 0.20, 0.12, 1.30, 0.48, 0.95],
        [-0.66, L.wallH + 0.01, 0.72, 0.14, 1.15, 0.46, 1.40],
        [0.08, L.wallH + 0.01, -0.14, 0.14, 1.40, 0.45, 1.05],
        [-0.52, L.plinthH + 0.02, 0.82, 0.13, 1.20, 0.50, 1.25],
        [0.64, L.plinthH + 0.02, 0.34, 0.12, 1.35, 0.45, 1.10]
    ];
    const mossCount = overgrowthDensity === 'sparse' ? 3 : (overgrowthDensity === 'lush' ? 6 : 8);
    for (let i = 0; i < mossCount; i++) {
        const [mx, my, mz, rMoss, sx, sy, sz] = mossSpecs[i];
        const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 200 + i * 17 });
        const moss = makeMesh(`moss_cushion_${i + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
    }

    const fernSpecs = [
        [-0.46, L.plinthH, 0.30, 0.28, 0.32, 0.2],
        [0.68, L.plinthH, 0.28, 0.26, 0.28, -0.4],
        [-0.48, L.plinthH, 0.86, 0.30, 0.34, 0.8],
        [-0.64, L.wallH, 0.12, 0.24, 0.24, 0.5],
        [0.42, L.wallH, 0.10, 0.26, 0.26, -0.3],
        [-0.66, L.wallH, 0.74, 0.24, 0.24, 1.1],
        [0.14, L.wallH, -0.10, 0.24, 0.22, 2.4],
        [0.72, 0.02, -0.24, 0.28, 0.30, 3.0],
        [-0.86, 0.02, -0.26, 0.26, 0.28, -2.5],
        [0.34, L.plinthH, 0.88, 0.24, 0.26, 0.6]
    ];
    const fernCount = overgrowthDensity === 'sparse' ? 3 : (overgrowthDensity === 'lush' ? 6 : 10);
    for (let i = 0; i < fernCount; i++) {
        const [fx, fy, fz, fw, fh, rotY] = fernSpecs[i];
        const fern = makeGroundFoliageClump(`fern_clump_${i + 1}`, matFoliage, {
            blades: 5, width: fw, height: fh, tiltDeg: 32, shadow: false
        });
        fern.receiveShadow = false;
        fern.position.set(fx, fy - 0.015, fz);
        fern.rotation.y = rotY;
        animGroup.add(fern);
    }

    // Optional Inner-Corner Temple Brazier Pedestal
    if (hasBrazier) {
        const pedProfile = [
            [0, 0], [L.rPedestal, 0], [L.rPedestal, 0.10],
            [L.rPedestal * 0.76, 0.16], [L.rPedestal * 0.70, 0.54],
            [L.rPedestal * 0.92, 0.62], [L.rPedestal * 0.92, 0.70], [0, 0.70]
        ];
        const pedestal = markNamedPart(makeMesh('brazier_pedestal', makeLatheProfile(pedProfile, 8), matCarved));
        pedestal.position.set(L.brazierX, L.plinthH - 0.012, L.brazierZ);
        animGroup.add(pedestal);

        const bowlY = L.plinthH + 0.74;
        const bowlProfile = [
            [0, 0], [L.rBowl * 0.42, 0.0], [L.rBowl * 0.88, 0.06],
            [L.rBowl, 0.14], [L.rBowl * 0.84, 0.16], [L.rBowl * 0.62, 0.08], [0, 0.07]
        ];
        const bowl = markNamedPart(makeMesh('brazier_bowl', makeLatheProfile(bowlProfile, 12), matBronze));
        bowl.position.set(L.brazierX, bowlY, L.brazierZ);
        animGroup.add(bowl);

        for (let i = 0; i < 3; i++) {
            const ang = i * ((Math.PI * 2) / 3) + 0.4;
            const pA = [L.brazierX + Math.cos(ang) * L.rPedestal * 0.72, L.plinthH + 0.66, L.brazierZ + Math.sin(ang) * L.rPedestal * 0.72];
            const pB = [L.brazierX + Math.cos(ang) * L.rBowl * 0.82, bowlY + 0.08, L.brazierZ + Math.sin(ang) * L.rBowl * 0.82];
            makeStrutBetween(`brazier_leg_${i + 1}`, pA, pB, [0.020, 0.016], matBronze, { embed: 0.018, radialSeg: 6, parent: animGroup });
        }

        const emberCore = markNamedPart(makeMesh('brazier_ember_core', makeFaceted(new THREE.OctahedronGeometry(0.085, 0)), matEmber, false));
        emberCore.position.set(L.brazierX, bowlY + 0.13, L.brazierZ);
        emberCore.scale.set(1.0, 1.35, 1.0);
        animGroup.add(emberCore);
    }

    // Modular 2m Snap Sockets & Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.24, eastNiche.position.y, L.wallD * 0.5 + 0.07], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical Architecture Colliders
    addAutoCollider([bastionBody, eastBody, bastionCornice, eastCornice], {
        name: 'col_corner_east_wall', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([southBody, southCornice], {
        name: 'col_corner_south_wing', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}