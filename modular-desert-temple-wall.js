// Asset: modular_desert_temple_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, flat X mating faces, continuous world-height AO)
// Rig: static_diorama | 3-tier desert temple facade, hieroglyphic alcove, optional lotus braziers

export const meta = {
    id: 'modular_desert_temple_wall',
    name: 'Modular Desert Temple Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount'],
    sceneTags: ['desert', 'temple', 'egypt', 'sandstone', 'wall', 'modular', 'ruin', 'ancient'],
    region: ['arid_desert', 'ancient_egypt'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'golden_sandstone',
            options: ['golden_sandstone', 'sun_bleached_limestone', 'obsidian_sanctum']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'cavetto_cornice',
            options: ['cavetto_cornice', 'crenellated_parapet', 'flat_cap']
        },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Cavetto Temple',
            values: {
                colorway: 'golden_sandstone',
                accentColor: '',
                wallHeight: 3.0,
                topTrimStyle: 'cavetto_cornice',
                hasBraziers: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Limestone Wall',
            values: {
                colorway: 'sun_bleached_limestone',
                accentColor: '',
                wallHeight: 2.6,
                topTrimStyle: 'flat_cap',
                hasBraziers: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Parapet Citadel',
            values: {
                colorway: 'golden_sandstone',
                accentColor: '',
                wallHeight: 3.4,
                topTrimStyle: 'crenellated_parapet',
                hasBraziers: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Obsidian Sanctum Night',
            values: {
                colorway: 'obsidian_sanctum',
                accentColor: '#FF9E2C',
                wallHeight: 3.2,
                topTrimStyle: 'cavetto_cornice',
                hasBraziers: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Sun-Bleached Parapet',
            values: {
                colorway: 'sun_bleached_limestone',
                accentColor: '#00E5FF',
                wallHeight: 2.8,
                topTrimStyle: 'crenellated_parapet',
                hasBraziers: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_desert_temple_arch_gate',
        'modular_desert_temple_corner_pillar',
        'desert_temple_obelisk_brazier',
        'sandstone_hieroglyph_floor_tile'
    ],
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

    const colorway = pick(options.colorway, ['golden_sandstone', 'sun_bleached_limestone', 'obsidian_sanctum'], 'golden_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cavetto_cornice', 'crenellated_parapet', 'flat_cap'], 'cavetto_cornice');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        golden_sandstone: {
            stone: '#D8B37C',
            trim: '#B48852',
            inlay: '#1E5C78',
            brass: '#D4A24C',
            bronze: '#4C3E31',
            flame: '#FF9E2C',
            decalBg: '#C49A62',
            decalFg: '#4A3118'
        },
        sun_bleached_limestone: {
            stone: '#E4D6BD',
            trim: '#C4B192',
            inlay: '#2B7A78',
            brass: '#CCA04E',
            bronze: '#5A4D41',
            flame: '#00E5FF',
            decalBg: '#D4C3A5',
            decalFg: '#524433'
        },
        obsidian_sanctum: {
            stone: '#48454C',
            trim: '#35323A',
            inlay: '#8A2B43',
            brass: '#DDA94B',
            bronze: '#29262E',
            flame: '#FF9E2C',
            decalBg: '#3A3740',
            decalFg: '#DDA94B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = roleProfile.smoothness || 2.5;

    const topCapH = topTrimStyle === 'crenellated_parapet' ? 0.34 : (topTrimStyle === 'cavetto_cornice' ? 0.28 : 0.16);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        dadoCapH: 0.056,
        topCapH,
        shaftBotY: 0.496,
        shaftTopY: wallHeight - topCapH,
        pilasterX: 0.72,
        pilasterW: 0.24,
        pilasterD: 0.41,
        alcoveW: 0.94,
        alcoveH: Math.min(1.52, wallHeight - topCapH - 0.88),
        alcoveY: 0.496 + (wallHeight - topCapH - 0.496) * 0.48,
        rTorus: 0.042,
        rOrb: 0.072,
        rBowl: 0.105
    });

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_temple_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matInlay = makeMat('mat_temple_inlay', 'primary_surface', {
        color: pal.inlay,
        roughness: 0.42,
        metalness: 0.08,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_temple_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.82
    });
    const matFlame = makeMat('mat_temple_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matHieroglyph = makeCanvasDecal('mat_hieroglyph_stele', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.decalBg,
            primaryColor: pal.decalFg,
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.inlay;
        ctx.fillRect(36, 36, w - 72, 26);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.24, 34, 0, Math.PI * 2);
        ctx.fillStyle = pal.brass;
        ctx.fill();
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 5;
        ctx.stroke();
    }, {
        size: 512,
        roughness: 0.78,
        metalness: 0.08,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 0.12,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_inlay) matByName.mat_temple_inlay.color.set(p.inlay);
        if (matByName.mat_temple_brass) matByName.mat_temple_brass.color.set(p.brass);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_flame) {
            matByName.mat_temple_flame.color.set(f);
            setDayEmissive(matByName.mat_temple_flame, f, 0.35);
            setNightEmissive(matByName.mat_temple_flame, f, 1.6);
        }
        if (matByName.mat_hieroglyph_stele) {
            setDayEmissive(matByName.mat_hieroglyph_stele, '#000000', 0.0);
            setNightEmissive(matByName.mat_hieroglyph_stele, f, 0.12);
        }
    });

    // 1. Primary 2.000m Locked Structural Masonry Core (flat X mating faces)
    const coreH = L.shaftTopY;
    const wallCore = markNamedPart(makeMesh(
        'temple_wall_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, coreH * 0.5, 0);
    animGroup.add(wallCore);

    const upperBaseH = Math.min(0.14, L.topCapH);
    const upperMatingSlab = markNamedPart(makeMesh(
        'temple_wall_upper_course',
        makeRoundedBox(L.wallW, upperBaseH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    upperMatingSlab.position.set(0, L.shaftTopY + upperBaseH * 0.5, 0);
    animGroup.add(upperMatingSlab);

    // 2. Dado Plinth & Beveled Ledge (strictly inset |x| <= 0.996m to prevent inter-tile Z-fighting)
    const dadoPlinth = markNamedPart(makeMesh(
        'temple_dado_plinth',
        makeRoundedBox(1.988, L.dadoH, L.wallD + 0.056, 0.014, 1, smoothVal),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoLedge = markNamedPart(makeMesh(
        'temple_dado_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.984, L.dadoCapH, L.wallD + 0.074, 0.014, 1, smoothVal)),
        matTrim
    ));
    dadoLedge.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoLedge);

    // 3. Twin Sculpted Temple Pilasters with Stepped Lotus Capitals & Brass Collars
    const pilasterH = L.shaftTopY - L.shaftBotY - 0.14;
    const pilasterShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.016, 2, smoothVal));
    const pilasterBaseGeo = makeRoundedBox(L.pilasterW + 0.044, 0.09, L.pilasterD + 0.036, 0.012, 1, smoothVal);
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.052, 0.13, L.pilasterD + 0.048, 0.016, {
        segments: 2, smoothness: smoothVal, taper: 1.18, taperAnchor: 'bottom'
    }));
    const collarGeo = makeRoundedBox(L.pilasterW + 0.022, 0.036, L.pilasterD + 0.022, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pBase = makeMesh(`pilaster_base_${tag}`, pilasterBaseGeo, matTrim);
        pBase.position.set(px, L.shaftBotY + 0.045, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`temple_pilaster_${tag}`, pilasterShaftGeo, matStone));
        pShaft.position.set(px, L.shaftBotY + pilasterH * 0.5, 0);
        animGroup.add(pShaft);

        const pCollar = makeMesh(`pilaster_brass_collar_${tag}`, collarGeo, matBrass);
        pCollar.position.set(px, L.shaftBotY + pilasterH - 0.018, 0);
        animGroup.add(pCollar);

        const pCap = markNamedPart(makeMesh(`pilaster_lotus_cap_${tag}`, capitalGeo, matTrim));
        pCap.position.set(px, L.shaftBotY + pilasterH + 0.065, 0);
        animGroup.add(pCap);
    }
    pilasterShaftGeo.dispose();
    pilasterBaseGeo.dispose();
    capitalGeo.dispose();
    collarGeo.dispose();

    // 4. Front Hero Recessed Hieroglyphic Alcove & Winged Solar Lintel (+Z)
    const alcoveFrame = markNamedPart(makeMesh(
        'temple_alcove_frame',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.088, 0.072, 0.052, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    alcoveFrame.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.036);
    animGroup.add(alcoveFrame);

    const steleBacking = markNamedPart(makeMesh(
        'temple_stele_backing',
        makeRoundedBox(L.alcoveW - 0.16, L.alcoveH - 0.16, 0.024, 0.006, 1, 2.5),
        matInlay
    ));
    steleBacking.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.042);
    animGroup.add(steleBacking);

    mountSurfaceDecal(
        'temple_hieroglyph_decal',
        steleBacking,
        matHieroglyph,
        [L.alcoveW - 0.22, L.alcoveH - 0.22],
        { face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup }
    );

    const lintelY = L.alcoveY + L.alcoveH * 0.5 + 0.095;
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.56, -0.07], [0.56, -0.07], [0.62, 0.07], [-0.62, 0.07]],
        0.11, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const solarLintel = markNamedPart(makeMesh('temple_solar_lintel', lintelGeo, matTrim));
    solarLintel.position.set(0, lintelY, L.wallD * 0.5 + 0.045);
    animGroup.add(solarLintel);
    lintelGeo.dispose();

    const solarOrb = markNamedPart(makeMesh('lintel_solar_orb', new THREE.SphereGeometry(L.rOrb, 14, 10), matBrass));
    solarOrb.scale.set(1.0, 1.0, 0.55);
    solarOrb.position.set(0, lintelY, L.wallD * 0.5 + 0.098);
    animGroup.add(solarOrb);

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0.0, -0.028], [0.38, -0.042], [0.44, 0.018], [0.06, 0.034]],
        0.028, 0.006, { axis: 'z', cornerRadius: 0.008 }
    ));
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`lintel_solar_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
        wing.scale.x = sgn > 0 ? 1 : -1;
        wing.position.set(sgn * 0.055, lintelY, L.wallD * 0.5 + 0.092);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    // 5. Rear Architectural Detail (-Z: blind-niche, buttress ribs, bronze tie-rings)
    const rearNiche = markNamedPart(makeMesh(
        'temple_rear_blind_niche',
        makeRecessedPanel(0.86, Math.max(0.92, L.alcoveH - 0.16), 0.068, 0.068, 0.042, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearNiche.position.set(0, L.alcoveY, -(L.wallD * 0.5 + 0.024));
    animGroup.add(rearNiche);

    const rearInlay = makeMesh(
        'temple_rear_lapis_band',
        makeRoundedBox(0.68, 0.065, 0.020, 0.006, 1, 2.4),
        matInlay
    );
    rearInlay.position.set(0, L.alcoveY + Math.max(0.92, L.alcoveH - 0.16) * 0.5 + 0.065, -(L.wallD * 0.5 + 0.016));
    animGroup.add(rearInlay);

    const bossGeo = makeRoundedBox(0.11, 0.11, 0.045, 0.012, 1, 2.4);
    const ringGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boss = makeMesh(`rear_ring_boss_${tag}`, bossGeo, matTrim);
        boss.position.set(sgn * 0.72, 1.38, -(L.pilasterD * 0.5 + 0.012));
        animGroup.add(boss);

        const tieRing = makeMesh(`rear_bronze_ring_${tag}`, ringGeo, matBronze);
        tieRing.position.set(sgn * 0.72, 1.33, -(L.pilasterD * 0.5 + 0.042));
        tieRing.rotation.x = 0.22;
        animGroup.add(tieRing);
    }
    bossGeo.dispose();
    ringGeo.dispose();

    // 6. Anti-Tiling Protruding Ashlar Relief Stones (strictly inboard |x| <= 0.84m)
    const ashlarSpecs = [
        [-0.82, 0.86, L.wallD * 0.5 + 0.006, 0.22, 0.12],
        [0.82, 1.24, L.wallD * 0.5 + 0.006, 0.20, 0.11],
        [-0.50, 2.26, L.wallD * 0.5 + 0.006, 0.24, 0.11],
        [0.52, 0.74, -(L.wallD * 0.5 + 0.006), 0.22, 0.12],
        [-0.54, 1.98, -(L.wallD * 0.5 + 0.006), 0.24, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay > L.shaftTopY - 0.14) continue;
        const ashlar = makeMesh(
            `temple_ashlar_block_${i + 1}`,
            makeRoundedBox(aw, ah, 0.024, 0.006, 1, 2.5),
            i % 2 === 0 ? matTrim : matStone
        );
        ashlar.position.set(ax, ay, az);
        ashlar.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(ashlar);
    }

    // 7. Structure Knob: Top Trim Style (strictly inset |x| <= 0.996m on overhangs)
    if (topTrimStyle === 'cavetto_cornice') {
        const cavettoH = L.topCapH - 0.06;
        const cavettoPts = [
            [-L.wallD * 0.5 - 0.02, -cavettoH * 0.5],
            [L.wallD * 0.5 + 0.02, -cavettoH * 0.5],
            [L.wallD * 0.5 + 0.07, 0.0],
            [L.wallD * 0.5 + 0.14, cavettoH * 0.5],
            [-L.wallD * 0.5 - 0.14, cavettoH * 0.5],
            [-L.wallD * 0.5 - 0.07, 0.0]
        ];
        const cavettoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cavettoPts, 1.988, 0.012, {
            axis: 'x', cornerRadius: 0.014
        }));
        const cavettoMesh = markNamedPart(makeMesh('temple_cavetto_cornice', cavettoGeo, matTrim));
        cavettoMesh.position.set(0, L.wallH - cavettoH * 0.5, 0);
        animGroup.add(cavettoMesh);
        cavettoGeo.dispose();

        const torusGeo = new THREE.CylinderGeometry(L.rTorus, L.rTorus, 1.986, 10);
        const torusFront = markNamedPart(makeMesh('cornice_torus_roll_front', torusGeo, matStone));
        torusFront.rotation.z = Math.PI * 0.5;
        torusFront.position.set(0, L.shaftTopY + 0.04, L.wallD * 0.5 + 0.028);
        animGroup.add(torusFront);

        const torusBack = makeMesh('cornice_torus_roll_back', torusGeo, matStone);
        torusBack.rotation.z = Math.PI * 0.5;
        torusBack.position.set(0, L.shaftTopY + 0.04, -(L.wallD * 0.5 + 0.028));
        animGroup.add(torusBack);
        torusGeo.dispose();

        const bandGeo = new THREE.CylinderGeometry(L.rTorus + 0.008, L.rTorus + 0.008, 0.048, 10);
        for (const [bi, bx] of [[-0.64, -0.64], [0, 0], [0.64, 0.64]].entries()) {
            const bFront = makeMesh(`cornice_brass_band_${bi + 1}`, bandGeo, matBrass);
            bFront.rotation.z = Math.PI * 0.5;
            bFront.position.set(bx[0], L.shaftTopY + 0.04, L.wallD * 0.5 + 0.028);
            animGroup.add(bFront);
        }
        bandGeo.dispose();
    } else if (topTrimStyle === 'crenellated_parapet') {
        const parapetCap = markNamedPart(makeMesh(
            'parapet_coping_ledge',
            makeRoundedBox(1.988, 0.07, L.wallD + 0.08, 0.012, 1, smoothVal),
            matTrim
        ));
        parapetCap.position.set(0, L.shaftTopY + upperBaseH + 0.035, 0);
        animGroup.add(parapetCap);

        const merlonPts = [
            [-0.17, -0.10], [0.17, -0.10],
            [0.17, 0.01], [0.10, 0.01],
            [0.10, 0.08], [0.05, 0.12],
            [-0.05, 0.12], [-0.10, 0.08],
            [-0.10, 0.01], [-0.17, 0.01]
        ];
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(merlonPts, L.wallD - 0.04, 0.010, {
            axis: 'z', cornerRadius: 0.008
        }));
        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        const merlonXs = [-0.74, -0.25, 0.25, 0.74];
        for (let i = 0; i < merlonXs.length; i++) {
            const merlon = markNamedPart(makeMesh(`temple_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(merlonXs[i], L.shaftTopY + upperBaseH + 0.145, 0);
            animGroup.add(merlon);

            const stud = makeMesh(`merlon_brass_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(merlonXs[i], L.shaftTopY + upperBaseH + 0.275, 0);
            animGroup.add(stud);
        }
        merlonGeo.dispose();
        studGeo.dispose();
    } else {
        const copingSlab = markNamedPart(makeMesh(
            'temple_flat_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.075, L.wallD + 0.068, 0.014, 1, smoothVal)),
            matTrim
        ));
        copingSlab.position.set(0, L.shaftTopY + upperBaseH - 0.01, 0);
        animGroup.add(copingSlab);

        for (const sgn of [-1, 1]) {
            const topInlay = makeMesh(
                `coping_lapis_strip_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.76, 0.022, 0.055, 0.006, 1, 2.4),
                matInlay
            );
            topInlay.position.set(sgn * 0.46, L.wallH - 0.008, 0);
            animGroup.add(topInlay);
        }
    }

    // 8. Structure Knob: Twin Sculpted Brass Lotus Wall Braziers
    if (hasBraziers) {
        const brazierY = Math.min(1.88, L.shaftTopY - 0.42);
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.036, 0.012, 1, 2.6));
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0, 0.0],
            [0.032, 0.0],
            [0.048, 0.035],
            [L.rBowl, 0.088],
            [L.rBowl + 0.014, 0.112],
            [L.rBowl - 0.014, 0.116],
            [0.055, 0.068],
            [0.0, 0.068]
        ], 12));
        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.062, 0));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.pilasterX;
            const hostZ = L.pilasterD * 0.5;
            const bowlZ = hostZ + 0.155;

            const plate = markNamedPart(makeMesh(`brazier_backplate_${tag}`, backplateGeo, matBronze));
            plate.position.set(bx, brazierY - 0.04, hostZ + 0.012);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_bracket_arm_${tag}`,
                [bx, brazierY - 0.08, hostZ - 0.015],
                [bx, brazierY - 0.01, bowlZ],
                [0.022, 0.016],
                matBronze,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_lotus_bowl_${tag}`, bowlGeo, matBrass));
            bowl.position.set(bx, brazierY - 0.02, bowlZ);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_bed_${tag}`, emberGeo, matBronze);
            ember.scale.set(1.0, 0.42, 1.0);
            ember.position.set(bx, brazierY + 0.062, bowlZ);
            animGroup.add(ember);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false));
            flame.scale.set(0.85, 1.45, 0.85);
            flame.position.set(bx, brazierY + 0.145, bowlZ);
            animGroup.add(flame);
        }
        backplateGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();
    }

    // 9. Standard Modular 2m Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY, L.wallD * 0.5 + 0.085], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, {
        name: 'col_desert_temple_wall',
        type: 'box',
        parentNode: animGroup,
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