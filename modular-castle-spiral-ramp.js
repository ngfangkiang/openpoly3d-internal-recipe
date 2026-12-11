// Asset: modular_castle_spiral_ramp | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular castle spiral ramp with central newel turret, corbeled helical deck,
// vaulted upper landing, rear arrow-slit curtain wall, optional battlements, sconces, and heraldry.

export const meta = {
    id: 'modular_castle_spiral_ramp',
    name: 'Modular Castle Spiral Ramp',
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
    affordances: ['modular_2m_snap', 'spiral_ramp_traversal', 'stackable_tower_module', 'tiling_wall'],
    sceneTags: ['castle', 'dungeon', 'spiral', 'ramp', 'modular', 'medieval', 'tower', 'keep'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'keep_granite',
            options: ['keep_granite', 'sandstone_citadel', 'obsidian_fortress']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        parapetStyle: {
            type: 'select',
            group: 'structure',
            default: 'crenellated',
            options: ['crenellated', 'timber_railing', 'open_balustrade']
        },
        hasWallTorches: { type: 'boolean', group: 'structure', default: true },
        hasCastleBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Keep Spiral Ramp',
            values: {
                colorway: 'keep_granite',
                accentColor: '',
                rampHeight: 2.4,
                parapetStyle: 'crenellated',
                hasWallTorches: true,
                hasCastleBanner: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Open Ramp',
            values: {
                colorway: 'keep_granite',
                accentColor: '',
                rampHeight: 2.0,
                parapetStyle: 'open_balustrade',
                hasWallTorches: false,
                hasCastleBanner: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Citadel Spiral',
            values: {
                colorway: 'sandstone_citadel',
                accentColor: '',
                rampHeight: 3.0,
                parapetStyle: 'crenellated',
                hasWallTorches: true,
                hasCastleBanner: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Torchlit Obsidian Night',
            values: {
                colorway: 'obsidian_fortress',
                accentColor: '#FF9E2C',
                rampHeight: 2.4,
                parapetStyle: 'timber_railing',
                hasWallTorches: true,
                hasCastleBanner: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Timber Watch Ramp',
            values: {
                colorway: 'sandstone_citadel',
                accentColor: '#2F6FD6',
                rampHeight: 2.6,
                parapetStyle: 'timber_railing',
                hasWallTorches: false,
                hasCastleBanner: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_castle_battlement_wall',
        'modular_castle_portcullis_gate',
        'modular_castle_corner_turret',
        'modular_castle_bridge_walkway'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_granite', 'sandstone_citadel', 'obsidian_fortress'], 'keep_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 2.0, 3.0, 2.4);
    const parapetStyle = pick(options.parapetStyle, ['crenellated', 'timber_railing', 'open_balustrade'], 'crenellated');
    const hasWallTorches = options.hasWallTorches !== undefined ? Boolean(options.hasWallTorches) : true;
    const hasCastleBanner = options.hasCastleBanner !== undefined ? Boolean(options.hasCastleBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        rampHeight,
        parapetStyle,
        hasWallTorches,
        hasCastleBanner,
        nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        keep_granite: {
            stone: '#777F8B',
            trim: '#565E6B',
            wood: '#8E623A',
            iron: '#363D47',
            brass: '#D4A24C',
            banner: '#B83344',
            flame: '#FF9E2C'
        },
        sandstone_citadel: {
            stone: '#C6AC84',
            trim: '#957C5A',
            wood: '#7A502C',
            iron: '#3E424A',
            brass: '#DCA94F',
            banner: '#2F6FD6',
            flame: '#FF9E2C'
        },
        obsidian_fortress: {
            stone: '#484E5A',
            trim: '#323742',
            wood: '#5E3D26',
            iron: '#282E36',
            brass: '#C99642',
            banner: '#7B2F8E',
            flame: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_granite;
    const bannerHex = resolveHex(accentColor, pal.banner);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.18,
        rampHeight,
        parapetH: 0.54,
        totalH: rampHeight + 0.78,
        rCore: 0.29,
        rRampInner: 0.27,
        rRampOuter: 0.88,
        rRampMid: 0.575,
        rampThick: 0.13,
        wallThick: 0.18,
        dadoH: 0.40,
        corniceH: 0.14,
        thetaStart: Math.PI * 0.68,
        arcSpan: Math.PI * 1.32,
        segCount: 14,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_ramp_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_ramp_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_ramp_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ramp_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_ramp_banner', 'cloth_accent', {
        color: bannerHex,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matFlame = makeMat('mat_ramp_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_castle_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: bannerHex,
            primaryColor: '#FFF6E5',
            accentColor: pal.brass,
            transparentBg: false
        });
    }, { size: 256, roughness: 0.55, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_granite;
        const bHex = rHex(applied.accentColor, p.banner);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_ramp_stone) matByName.mat_ramp_stone.color.set(p.stone);
        if (matByName.mat_ramp_trim) matByName.mat_ramp_trim.color.set(p.trim);
        if (matByName.mat_ramp_wood) matByName.mat_ramp_wood.color.set(p.wood);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
        if (matByName.mat_ramp_brass) matByName.mat_ramp_brass.color.set(p.brass);
        if (matByName.mat_ramp_banner) matByName.mat_ramp_banner.color.set(bHex);
        if (matByName.mat_ramp_flame) {
            matByName.mat_ramp_flame.color.set(fHex);
            setDayEmissive(matByName.mat_ramp_flame, fHex, 0.35);
            setNightEmissive(matByName.mat_ramp_flame, fHex, 1.55);
        }
    });

    // 1. Grid-Locked 2.000m x 2.000m Foundation Plinth (flat mating X/Z faces)
    const basePlinth = markNamedPart(makeMesh(
        'ramp_foundation_plinth',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const entryPad = markNamedPart(makeMesh(
        'ramp_entry_threshold',
        makeRoundedBox(0.84, 0.055, 0.72, 0.012, 1, L.smoothness),
        matStone
    ));
    entryPad.position.set(-0.54, L.baseH + 0.018, 0.56);
    animGroup.add(entryPad);

    // 2. Central Castle Newel Turret Column (watertight Lathe)
    const newelProfile = [
        [0, 0],
        [L.rCore + 0.08, 0],
        [L.rCore + 0.08, L.baseH + 0.08],
        [L.rCore + 0.03, L.baseH + 0.22],
        [L.rCore, L.baseH + 0.28],
        [L.rCore * 0.96, L.rampHeight - 0.12],
        [L.rCore + 0.04, L.rampHeight + 0.04],
        [L.rCore + 0.07, L.rampHeight + 0.18],
        [L.rCore + 0.05, L.rampHeight + 0.34],
        [L.rCore * 0.82, L.rampHeight + 0.42],
        [L.rCore * 0.48, L.rampHeight + 0.58],
        [0.05, L.totalH - 0.06],
        [0, L.totalH]
    ];
    const newelCore = markNamedPart(makeMesh(
        'spiral_newel_column',
        bakeConvexEdgeHighlight(makeLatheProfile(newelProfile, 16)),
        matStone
    ));
    newelCore.position.set(0, 0, 0);
    animGroup.add(newelCore);

    const ironBandGeo = new THREE.TorusGeometry(L.rCore + 0.008, 0.018, 6, 16);
    for (const [idx, by] of [[1, L.baseH + 0.55], [2, L.rampHeight - 0.36]]) {
        const band = makeMesh(`newel_iron_band_${idx}`, ironBandGeo, matIron);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    ironBandGeo.dispose();

    const finialOrb = makeMesh(
        'newel_brass_finial',
        makeLatheProfile([[0, 0], [0.055, 0.02], [0.075, 0.08], [0.045, 0.15], [0, 0.21]], 10),
        matBrass
    );
    finialOrb.position.set(0, L.totalH - 0.04, 0);
    animGroup.add(finialOrb);

    // 3. Sweeping Helical Stone Ramp Deck + Vaulted Underside Corbels + Timber Tread Cleats
    const radialSpan = L.rRampOuter - L.rRampInner;
    const dTheta = L.arcSpan / L.segCount;
    const arcLenMid = L.rRampMid * dTheta;
    const riseTotal = L.rampHeight - L.baseH;
    const riseStep = riseTotal / L.segCount;
    const pitchAngle = Math.atan2(riseStep, arcLenMid);

    const wInnerHalf = L.rRampInner * Math.tan(dTheta * 0.54) + 0.022;
    const wOuterHalf = L.rRampOuter * Math.tan(dTheta * 0.54) + 0.024;
    const wedgeShape = [
        [-radialSpan * 0.5, -wInnerHalf],
        [radialSpan * 0.5, -wOuterHalf],
        [radialSpan * 0.5, wOuterHalf],
        [-radialSpan * 0.5, wInnerHalf]
    ];
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgeShape, L.rampThick, 0.012, {
        axis: 'y',
        cornerRadius: 0.012,
        bevelSegments: 2
    }));

    const corbelShape = [
        [0, 0],
        [radialSpan * 0.76, 0],
        [radialSpan * 0.72, -0.06],
        [radialSpan * 0.36, -0.15],
        [0.06, -0.30],
        [0, -0.34]
    ];
    const corbelGeo = makeBeveledExtrude(corbelShape, 0.085, 0.008, { axis: 'z', cornerRadius: 0.008 });
    const cleatGeo = makeRoundedBox(radialSpan * 0.78, 0.030, 0.052, 0.008, 1, 2.4);

    for (let i = 0; i < L.segCount; i++) {
        const tMid = (i + 0.5) / L.segCount;
        const ang = L.thetaStart + tMid * L.arcSpan;
        const yDeck = L.baseH + tMid * riseTotal;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const segPivot = new THREE.Group();
        segPivot.name = `ramp_step_frame_${i + 1}`;
        segPivot.position.set(L.rRampMid * cosA, yDeck, L.rRampMid * sinA);
        segPivot.rotation.order = 'YXZ';
        segPivot.rotation.y = -ang;
        segPivot.rotation.x = -pitchAngle;
        animGroup.add(segPivot);

        const wedge = makeMesh(`ramp_deck_wedge_${i + 1}`, wedgeGeo, i % 2 === 0 ? matStone : matTrim);
        wedge.position.set(0, -L.rampThick * 0.5 + (i % 2 === 0 ? 0.002 : 0), 0);
        segPivot.add(wedge);

        if (i % 2 === 0) {
            const cleat = makeMesh(`ramp_tread_cleat_${i + 1}`, cleatGeo, matWood);
            cleat.position.set(0.01, 0.006, 0);
            segPivot.add(cleat);

            const corbel = makeMesh(`ramp_corbel_${i + 1}`, corbelGeo, matTrim);
            corbel.position.set(-radialSpan * 0.5 - 0.02, -L.rampThick + 0.02, 0);
            segPivot.add(corbel);
        }
    }
    wedgeGeo.dispose();
    corbelGeo.dispose();
    cleatGeo.dispose();

    // 4. Continuous Helical Outer Stone Curb, Outer Handrail & Inner Grab-Rail
    const curbPts = [];
    const outerRailPts = [];
    const innerRailPts = [];
    const railSamples = 22;
    for (let s = 0; s <= railSamples; s++) {
        const u = s / railSamples;
        const a = L.thetaStart + u * L.arcSpan;
        const y = L.baseH + u * riseTotal;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        curbPts.push([(L.rRampOuter - 0.03) * ca, y + 0.065, (L.rRampOuter - 0.03) * sa]);
        outerRailPts.push([(L.rRampOuter - 0.035) * ca, y + 0.44, (L.rRampOuter - 0.035) * sa]);
        innerRailPts.push([(L.rCore + 0.055) * ca, y + 0.46, (L.rCore + 0.055) * sa]);
    }

    const outerCurb = markNamedPart(makeMesh(
        'ramp_outer_curb',
        makeTaperedTube(curbPts, 0.058, 28, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }),
        matTrim
    ));
    animGroup.add(outerCurb);

    const outerRail = markNamedPart(makeMesh(
        'ramp_outer_handrail',
        makeTaperedTube(outerRailPts, 0.032, 28, 8, { profile: 'round', normalHint: [0, 1, 0], capEnds: true }),
        parapetStyle === 'timber_railing' ? matWood : matIron
    ));
    animGroup.add(outerRail);

    const innerRail = markNamedPart(makeMesh(
        'ramp_inner_grabrail',
        makeTaperedTube(innerRailPts, 0.022, 24, 6, { profile: 'round', normalHint: [0, 1, 0], capEnds: true }),
        matIron
    ));
    animGroup.add(innerRail);

    const balusterGeo = makeRoundedBox(0.055, 0.40, 0.055, 0.010, 1, 2.4);
    for (let b = 0; b <= 6; b++) {
        const u = b / 6;
        const a = L.thetaStart + u * L.arcSpan;
        const y = L.baseH + u * riseTotal;
        const post = makeMesh(`ramp_baluster_${b + 1}`, balusterGeo, parapetStyle === 'timber_railing' ? matWood : matTrim);
        post.position.set((L.rRampOuter - 0.035) * Math.cos(a), y + 0.24, (L.rRampOuter - 0.035) * Math.sin(a));
        post.rotation.y = -a;
        animGroup.add(post);

        if (b < 5) {
            const ui = (b + 0.5) / 5;
            const ai = L.thetaStart + ui * L.arcSpan;
            const yi = L.baseH + ui * riseTotal + 0.46;
            makeStrutBetween(
                `inner_rail_bracket_${b + 1}`,
                [(L.rCore - 0.02) * Math.cos(ai), yi - 0.03, (L.rCore - 0.02) * Math.sin(ai)],
                [(L.rCore + 0.055) * Math.cos(ai), yi, (L.rCore + 0.055) * Math.sin(ai)],
                0.014,
                matIron,
                { parent: animGroup }
            );
        }
    }
    balusterGeo.dispose();

    // 5. Vaulted Upper Exit Landing Deck (flush at x = +1.000m for seamless 2m snap)
    const upperDeckW = 0.72;
    const upperDeckD = 1.18;
    const upperDeckX = 1.0 - upperDeckW * 0.5;
    const upperDeckZ = -0.22;
    const upperLanding = markNamedPart(makeMesh(
        'upper_exit_landing',
        makeRoundedBox(upperDeckW, 0.16, upperDeckD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    upperLanding.position.set(upperDeckX, L.rampHeight - 0.08, upperDeckZ);
    animGroup.add(upperLanding);

    const pierH = L.rampHeight - L.baseH - 0.14;
    const pierGeo = makeRoundedBox(0.26, pierH, 0.26, 0.014, 1, L.smoothness);
    const pierFront = markNamedPart(makeMesh('landing_arch_pier_front', pierGeo, matTrim));
    pierFront.position.set(0.84, L.baseH + pierH * 0.5 - 0.01, 0.22);
    const pierRear = markNamedPart(makeMesh('landing_arch_pier_rear', pierGeo, matTrim));
    pierRear.position.set(0.84, L.baseH + pierH * 0.5 - 0.01, -0.66);
    animGroup.add(pierFront, pierRear);
    pierGeo.dispose();

    const archSpanShape = [
        [-0.36, 0.28],
        [0.36, 0.28],
        [0.36, -0.26],
        [0.24, -0.26],
        [0.20, -0.06],
        [0.10, 0.08],
        [0, 0.13],
        [-0.10, 0.08],
        [-0.20, -0.06],
        [-0.24, -0.26],
        [-0.36, -0.26]
    ];
    const archSpandrel = markNamedPart(makeMesh(
        'landing_vault_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archSpanShape, 0.24, 0.010, { axis: 'x', cornerRadius: 0.010 })),
        matStone
    ));
    archSpandrel.position.set(0.84, L.rampHeight - 0.42, -0.22);
    animGroup.add(archSpandrel);

    const keystone = makeMesh(
        'landing_arch_keystone',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.07, 0.09], [0.07, 0.09], [0.05, -0.09], [-0.05, -0.09]], 0.27, 0.008, { axis: 'x', cornerRadius: 0.008 })),
        matTrim
    );
    keystone.position.set(0.84, L.rampHeight - 0.26, -0.22);
    animGroup.add(keystone);

    // 6. Rear Castle Curtain Wall & Left Corner Return (3-tier dado + shaft + cornice + arrow-slit)
    const rearWallH = L.rampHeight + 0.18;
    const rearWall = markNamedPart(makeMesh(
        'castle_rear_wall',
        makeRoundedBox(L.tileW, rearWallH - L.baseH, L.wallThick, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matStone
    ));
    rearWall.position.set(0, L.baseH + (rearWallH - L.baseH) * 0.5, -1.0 + L.wallThick * 0.5);
    animGroup.add(rearWall);

    const rearDado = makeMesh(
        'castle_rear_dado',
        makeRoundedBox(L.tileW - 0.008, L.dadoH, L.wallThick + 0.036, 0.012, 1, L.smoothness),
        matTrim
    );
    rearDado.position.set(0, L.baseH + L.dadoH * 0.5 - 0.01, -1.0 + L.wallThick * 0.5 + 0.018);
    animGroup.add(rearDado);

    const rearCornice = markNamedPart(makeMesh(
        'castle_rear_cornice',
        makeRoundedBox(L.tileW - 0.006, L.corniceH, L.wallThick + 0.06, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    rearCornice.position.set(0, rearWallH - L.corniceH * 0.5, -1.0 + L.wallThick * 0.5 + 0.025);
    animGroup.add(rearCornice);

    // Recessed Gothic Arrow-Slit Window on Back Wall (back_34 detail)
    const arrowSlitBack = markNamedPart(makeMesh(
        'rear_arrow_slit_recess',
        makeRecessedPanel(0.30, 0.78, 0.08, 0.07, 0.055, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    arrowSlitBack.position.set(-0.22, L.rampHeight * 0.58, -1.0 + 0.028);
    animGroup.add(arrowSlitBack);

    const slitCrossBar = makeMesh('rear_arrow_slit_bar', makeRoundedBox(0.18, 0.04, 0.03, 0.006, 1, 2.4), matIron);
    slitCrossBar.position.set(-0.22, L.rampHeight * 0.58 + 0.14, -1.0 + 0.022);
    animGroup.add(slitCrossBar);

    // Left Corner Return Wall (stepped down gracefully toward front-left entry)
    const leftWallH = L.rampHeight * 0.68;
    const leftWallD = 1.06;
    const leftWall = markNamedPart(makeMesh(
        'castle_left_return_wall',
        makeRoundedBox(L.wallThick, leftWallH - L.baseH, leftWallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matStone
    ));
    leftWall.position.set(-1.0 + L.wallThick * 0.5, L.baseH + (leftWallH - L.baseH) * 0.5, -1.0 + leftWallD * 0.5);
    animGroup.add(leftWall);

    const leftCap = makeMesh(
        'castle_left_wall_cap',
        makeRoundedBox(L.wallThick + 0.04, 0.10, leftWallD - 0.008, 0.012, 1, L.smoothness),
        matTrim
    );
    leftCap.position.set(-1.0 + L.wallThick * 0.5 + 0.02, leftWallH + 0.04, -1.0 + leftWallD * 0.5);
    animGroup.add(leftCap);

    // Deterministic Protruding Ashlar Stones on Rear & Left Facades (anti-tiling relief)
    const ashlarSpecs = [
        [-0.68, L.rampHeight * 0.42, -0.992, 0.24, 0.13, 0.020],
        [0.48, L.rampHeight * 0.68, -0.992, 0.26, 0.14, 0.020],
        [0.18, L.rampHeight * 0.32, -0.992, 0.22, 0.12, 0.020],
        [-0.992, L.rampHeight * 0.44, -0.36, 0.020, 0.13, 0.24]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const j = (rand() - 0.5) * 0.02;
        const block = makeMesh(`wall_ashlar_block_${i + 1}`, makeRoundedBox(s[3], s[4], s[5], 0.006, 1, 2.4), matTrim);
        block.position.set(s[0], s[1] + j, s[2]);
        animGroup.add(block);
    }

    // 7. Structure Knob: Parapet Style (crenellated | timber_railing | open_balustrade)
    if (parapetStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.parapetH - 0.12, L.wallThick + 0.02, 0.012, 1, L.smoothness));
        const merlonCapGeo = makeRoundedBox(0.35, 0.07, L.wallThick + 0.05, 0.010, 1, L.smoothness);
        const merlonXs = [-0.78, -0.26, 0.26, 0.78];
        for (let m = 0; m < merlonXs.length; m++) {
            const mx = merlonXs[m];
            const merlon = makeMesh(`rear_merlon_${m + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, rearWallH + (L.parapetH - 0.12) * 0.5 - 0.02, -1.0 + L.wallThick * 0.5 + 0.01);
            const cap = makeMesh(`rear_merlon_cap_${m + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx, rearWallH + L.parapetH - 0.11, -1.0 + L.wallThick * 0.5 + 0.01);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (parapetStyle === 'timber_railing') {
        const topBeam = markNamedPart(makeMesh(
            'parapet_timber_beam',
            makeRoundedBox(L.tileW - 0.04, 0.085, 0.095, 0.012, 1, 2.5),
            matWood
        ));
        topBeam.position.set(0, rearWallH + 0.44, -0.90);
        const midBeam = makeMesh(
            'parapet_timber_midrail',
            makeRoundedBox(L.tileW - 0.06, 0.065, 0.075, 0.010, 1, 2.5),
            matWood
        );
        midBeam.position.set(0, rearWallH + 0.22, -0.90);
        animGroup.add(topBeam, midBeam);

        const postGeo = makeRoundedBox(0.09, 0.48, 0.09, 0.010, 1, 2.5);
        for (const [idx, px] of [[1, -0.84], [2, -0.28], [3, 0.28], [4, 0.84]]) {
            const post = makeMesh(`parapet_timber_post_${idx}`, postGeo, matWood);
            post.position.set(px, rearWallH + 0.22, -0.90);
            animGroup.add(post);
        }
        postGeo.dispose();
        makeStrutBetween('parapet_brace_l', [-0.84, rearWallH + 0.06, -0.90], [-0.52, rearWallH + 0.42, -0.90], 0.028, matWood, { parent: animGroup });
        makeStrutBetween('parapet_brace_r', [0.84, rearWallH + 0.06, -0.90], [0.52, rearWallH + 0.42, -0.90], 0.028, matWood, { parent: animGroup });
    } else {
        const copingRail = markNamedPart(makeMesh(
            'parapet_stone_coping',
            makeRoundedBox(L.tileW - 0.04, 0.075, 0.14, 0.012, 1, L.smoothness),
            matTrim
        ));
        copingRail.position.set(0, rearWallH + 0.34, -0.90);
        animGroup.add(copingRail);

        const colGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.036, 0.08], [0.046, 0.17], [0.034, 0.27], [0.048, 0.34], [0, 0.34]], 10);
        for (const [idx, cx] of [[1, -0.78], [2, -0.39], [3, 0], [4, 0.39], [5, 0.78]]) {
            const col = makeMesh(`parapet_colonnette_${idx}`, colGeo, matStone);
            col.position.set(cx, rearWallH - 0.01, -0.90);
            animGroup.add(col);
        }
        colGeo.dispose();
    }

    // 8. Structure Knob: Forged Iron Wall Torches (Localized Emissive)
    if (hasWallTorches) {
        const torchAnchors = [
            { tag: 'entry', pos: [0.0, L.baseH + 1.18, L.rCore + 0.07], dirZ: 1 },
            { tag: 'upper', pos: [0.84, L.rampHeight + 0.24, 0.34], dirZ: 1 }
        ];
        const cupGeo = makeLatheProfile([[0, 0], [0.022, 0.01], [0.055, 0.09], [0.068, 0.13], [0.048, 0.13], [0, 0.06]], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const t of torchAnchors) {
            const wallPlate = makeMesh(`torch_plate_${t.tag}`, makeRoundedBox(0.08, 0.18, 0.04, 0.008, 1, 2.5), matIron);
            wallPlate.position.set(t.pos[0], t.pos[1], t.pos[2] - 0.06 * t.dirZ);
            const arm = makeMesh(`torch_arm_${t.tag}`, makeRoundedBox(0.035, 0.035, 0.12, 0.006, 1, 2.5), matIron);
            arm.position.set(t.pos[0], t.pos[1] - 0.02, t.pos[2] - 0.01 * t.dirZ);
            const cup = makeMesh(`torch_cup_${t.tag}`, cupGeo, matIron);
            cup.position.set(t.pos[0], t.pos[1] - 0.02, t.pos[2] + 0.04 * t.dirZ);
            const flame = makeMesh(`torch_flame_${t.tag}`, flameGeo, matFlame, false);
            flame.position.set(t.pos[0], t.pos[1] + 0.13, t.pos[2] + 0.04 * t.dirZ);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(wallPlate, arm, cup, flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // 9. Structure Knob: Castle Banner Tapestry & Heraldic Shield Plaque
    if (hasCastleBanner) {
        const rod = makeMesh('banner_iron_rod', makeRoundedBox(0.46, 0.032, 0.032, 0.008, 1, 2.4), matIron);
        rod.position.set(0.84, L.rampHeight - 0.10, 0.39);
        animGroup.add(rod);

        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`banner_rod_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.026, 8, 6), matBrass);
            cap.position.set(0.84 + sgn * 0.24, L.rampHeight - 0.10, 0.39);
            animGroup.add(cap);
        }

        const bannerMesh = markNamedPart(makeMesh(
            'castle_heraldic_banner',
            makeSubdividedSheet(0.36, 0.86, 0.010, {
                segX: 6,
                segY: 10,
                topWidthRatio: 1.0,
                bottomWidthRatio: 0.82,
                curveZ: 0.035,
                pleatAmp: 0.012,
                pleatCount: 2,
                centered: false
            }),
            matBanner
        ));
        bannerMesh.position.set(0.84, L.rampHeight - 0.11, 0.39);
        bannerMesh.receiveShadow = false;
        animGroup.add(bannerMesh);

        const plaqueHost = markNamedPart(makeMesh(
            'heraldry_shield_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.32, 0.048, 0.012, 1, 2.5)),
            matTrim
        ));
        plaqueHost.position.set(0.84, L.baseH + 0.56, 0.36);
        animGroup.add(plaqueHost);

        mountSurfaceDecal('heraldry_crest_decal', plaqueHost, crestDecalMat, [0.22, 0.25], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 10. Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.rampHeight, 0], [0, 0, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_ramp_foundation',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [1.0, L.baseH * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_newel_core',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5, 0],
        radius: L.rCore + 0.03,
        height: L.totalH,
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_curtain_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, rearWallH * 0.5, -1.0 + L.wallThick * 0.5],
        halfExtents: [1.0, rearWallH * 0.5, L.wallThick * 0.5 + 0.02],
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