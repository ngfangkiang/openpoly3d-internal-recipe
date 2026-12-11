// Asset: gothic_pillar_base | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Gothic cathedral pillar base with stepped plinth, recessed lancet dado, molded lathe collar, and modular crown.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'gothic_pillar_base',
    name: 'Gothic Pillar Base',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'stackable_pedestal', 'architectural_column_base', 'night_lantern'],
    sceneTags: ['gothic', 'pillar', 'column', 'base', 'pedestal', 'cathedral', 'stone', 'victorian_gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        top_stack: 'Top center seat of the pillar base for mounting column shafts, statues, or relic props',
        front_entry: 'Front floor approach anchor aligned along +Z for votive candles or floor offerings'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cathedral_slate',
            options: ['cathedral_slate', 'weathered_limestone', 'obsidian_crypt']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        baseHeight: {
            type: 'number',
            group: 'proportion',
            default: 1.55,
            min: 1.25,
            max: 1.95,
            step: 0.1
        },
        topStyle: {
            type: 'select',
            group: 'structure',
            default: 'capped_pedestal',
            options: ['capped_pedestal', 'broken_ruin', 'brazier_crown']
        },
        hasIronSconce: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.3,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Slate Pedestal',
            values: { colorway: 'cathedral_slate', accentColor: '', baseHeight: 1.55, topStyle: 'capped_pedestal', hasIronSconce: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Ruin Stub',
            values: { colorway: 'weathered_limestone', accentColor: '', baseHeight: 1.25, topStyle: 'broken_ruin', hasIronSconce: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brazier Column Base',
            values: { colorway: 'cathedral_slate', accentColor: '', baseHeight: 1.95, topStyle: 'brazier_crown', hasIronSconce: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Obsidian Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', baseHeight: 1.65, topStyle: 'brazier_crown', hasIronSconce: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Limestone Gallery Plinth',
            values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', baseHeight: 1.45, topStyle: 'capped_pedestal', hasIronSconce: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'gothic_pointed_archway',
        'wrought_iron_cathedral_lantern',
        'gothic_gargoyle_statue',
        'carved_stone_balustrade'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'weathered_limestone', 'obsidian_crypt'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseHeight = clamp(options.baseHeight, 1.25, 1.95, 1.55);
    const topStyle = pick(options.topStyle, ['capped_pedestal', 'broken_ruin', 'brazier_crown'], 'capped_pedestal');
    const hasIronSconce = options.hasIronSconce !== undefined ? Boolean(options.hasIronSconce) : true;
    const nightMode = Boolean(options.nightMode);
    const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({
        colorway, accentColor, baseHeight, topStyle, hasIronSconce, nightMode, scale: scaleVal
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_slate: {
            stone: '#6B7380',
            trim: '#4C5360',
            moss: '#487A4E',
            iron: '#2E343D',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        weathered_limestone: {
            stone: '#B9AE9A',
            trim: '#8A806E',
            moss: '#56854B',
            iron: '#3B3F46',
            brass: '#C99B49',
            glow: '#FFAE38'
        },
        obsidian_crypt: {
            stone: '#424752',
            trim: '#2D313B',
            moss: '#365C4B',
            iron: '#23272F',
            brass: '#B8924A',
            glow: '#FF4B72'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const totalH = baseHeight * S;
    const plinth1H = totalH * 0.13;
    const plinth2H = totalH * 0.11;
    const dadoH = totalH * 0.38;
    const moldingH = totalH * 0.14;
    const shaftH = totalH * 0.24;
    const plinth1W = 1.48 * S;
    const plinth2W = 1.24 * S;
    const dadoW = 0.98 * S;
    const rMoldingBase = 0.50 * S;
    const rShaft = 0.34 * S;
    const rCol = 0.088 * S;
    const dadoBaseY = plinth1H + plinth2H - 0.02 * S;
    const moldingBaseY = dadoBaseY + dadoH - 0.02 * S;
    const shaftBaseY = moldingBaseY + moldingH - 0.02 * S;
    const shaftTopY = shaftBaseY + shaftH;

    const L = strictLayout({
        S,
        totalH,
        plinth1W,
        plinth1H,
        plinth2W,
        plinth2H,
        dadoW,
        dadoH,
        dadoBaseY,
        moldingH,
        moldingBaseY,
        rMoldingBase,
        shaftH,
        shaftBaseY,
        shaftTopY,
        rShaft,
        rCol
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, weathering: 'subtle'
    });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(gHex);
            setDayEmissive(matByName.mat_pillar_glow, gHex, 0.26);
            setNightEmissive(matByName.mat_pillar_glow, gHex, 1.50);
        }
    });

    const plinth1 = markNamedPart(makeMesh(
        'pillar_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.036 * S, 2, smooth, 0.96)),
        matTrim
    ));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh(
        'pillar_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2W, 0.032 * S, 2, smooth, 0.94)),
        matStone
    ));
    plinth2.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.01 * S, 0);
    animGroup.add(plinth2);

    const spurPts = [
        [-0.02 * S, 0],
        [0.24 * S, 0],
        [0.20 * S, 0.11 * S],
        [0.09 * S, L.plinth2H + 0.16 * S],
        [-0.02 * S, L.plinth2H + 0.20 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, 0.14 * S, 0.016 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const cornerDiag = [
        ['fl', 1, 1, Math.PI * 0.25],
        ['fr', -1, 1, Math.PI * 0.75],
        ['bl', 1, -1, -Math.PI * 0.25],
        ['br', -1, -1, -Math.PI * 0.75]
    ];
    for (const [tag, sx, sz, ry] of cornerDiag) {
        const spur = makeMesh(`corner_buttress_spur_${tag}`, spurGeo, matTrim);
        spur.position.set(sx * (L.dadoW * 0.44), L.plinth1H - 0.01 * S, sz * (L.dadoW * 0.44));
        spur.rotation.y = ry;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const dadoCore = markNamedPart(makeMesh(
        'pillar_dado_core',
        makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.032 * S, 2, smooth, 0.95),
        matStone
    ));
    dadoCore.position.set(0, L.dadoBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.dadoH + 0.03 * S, 0.16 * S, 0.022 * S, 2, smooth));
    const clampBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.052 * S, 0.19 * S, 0.010 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 7, 5);
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const px = sx * (L.dadoW * 0.45);
        const pz = sz * (L.dadoW * 0.45);
        const pil = makeMesh(`dado_corner_pilaster_${tag}`, pilasterGeo, matTrim);
        pil.position.set(px, L.dadoBaseY + L.dadoH * 0.5, pz);
        animGroup.add(pil);

        const band = makeMesh(`dado_iron_clamp_${tag}`, clampBandGeo, matIron);
        band.position.set(px, L.dadoBaseY + L.dadoH * 0.84, pz);
        animGroup.add(band);

        const riv = makeMesh(`dado_clamp_rivet_${tag}`, rivetGeo, matBrass);
        riv.position.set(px + sx * 0.095 * S, L.dadoBaseY + L.dadoH * 0.84, pz + sz * 0.095 * S);
        animGroup.add(riv);
    }
    pilasterGeo.dispose();
    clampBandGeo.dispose();
    rivetGeo.dispose();

    const panelW = L.dadoW * 0.58;
    const panelH = L.dadoH * 0.76;
    const panelD = 0.095 * S;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.068 * S, 0.052 * S, 0.012 * S);
    const archW = panelW * 0.44;
    const archPts = [
        [-archW, 0],
        [-archW, 0.055 * S],
        [-archW * 0.55, 0.14 * S],
        [0, 0.21 * S],
        [archW * 0.55, 0.14 * S],
        [archW, 0.055 * S],
        [archW, 0],
        [archW * 0.72, 0],
        [archW * 0.40, 0.085 * S],
        [0, 0.135 * S],
        [-archW * 0.40, 0.085 * S],
        [-archW * 0.72, 0]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.055 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));

    const matTraceryDecal = makeCanvasDecal('mat_gothic_tracery_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.stone
        });
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.52);
        ctx2d.moveTo(w * 0.34, h * 0.36);
        ctx2d.lineTo(w * 0.66, h * 0.36);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.20 });

    const dadoMidY = L.dadoBaseY + L.dadoH * 0.5;
    const faceOffset = L.dadoW * 0.5 * 0.975 + panelD * 0.5 - 0.015 * S;
    const faces = [
        ['front', 0, faceOffset, 0, true],
        ['back', 0, -faceOffset, Math.PI, true],
        ['left', faceOffset, 0, Math.PI * 0.5, false],
        ['right', -faceOffset, 0, -Math.PI * 0.5, false]
    ];
    for (const [ftag, fx, fz, ry, hasDecal] of faces) {
        const panel = makeMesh(`dado_lancet_panel_${ftag}`, panelGeo, matTrim);
        panel.position.set(fx, dadoMidY, fz);
        panel.rotation.y = ry;
        animGroup.add(panel);

        const arch = makeMesh(`dado_lancet_arch_${ftag}`, archGeo, matStone);
        const ax = fx + Math.sin(ry) * 0.025 * S;
        const az = fz + Math.cos(ry) * 0.025 * S;
        arch.position.set(ax, dadoMidY + panelH * 0.18, az);
        arch.rotation.y = ry;
        animGroup.add(arch);

        if (hasDecal) {
            mountSurfaceDecal(`dado_tracery_decal_${ftag}`, panel, matTraceryDecal, [panelW * 0.66, panelH * 0.62], {
                face: '+z',
                insideRecess: true,
                recessDepth: 0.052 * S,
                surfaceOffset: 0.005 * S,
                parent: animGroup
            });
        }
    }
    panelGeo.dispose();
    archGeo.dispose();

    const corniceSlab = markNamedPart(makeMesh(
        'dado_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW + 0.12 * S, 0.088 * S, L.dadoW + 0.12 * S, 0.020 * S, 2, smooth)),
        matTrim
    ));
    corniceSlab.position.set(0, L.moldingBaseY + 0.032 * S, 0);
    animGroup.add(corniceSlab);

    const latheSeg = lodSeg(24, 14);
    const moldingPairs = [
        [0, 0],
        [L.rMoldingBase, 0],
        [L.rMoldingBase, L.moldingH * 0.22],
        [L.rMoldingBase * 0.94, L.moldingH * 0.36],
        [L.rMoldingBase * 0.80, L.moldingH * 0.52],
        [L.rMoldingBase * 0.87, L.moldingH * 0.68],
        [L.rMoldingBase * 0.82, L.moldingH * 0.82],
        [L.rShaft * 1.16, L.moldingH * 0.94],
        [L.rShaft * 1.12, L.moldingH],
        [0, L.moldingH]
    ];
    const moldingGeo = makeLatheProfile(moldingPairs, latheSeg, null, 38);
    const moldingMesh = markNamedPart(makeMesh('pillar_torus_molding', moldingGeo, matStone));
    moldingMesh.position.set(0, L.moldingBaseY + 0.055 * S, 0);
    animGroup.add(moldingMesh);
    moldingGeo.dispose();

    const shaftStartY = L.moldingBaseY + 0.055 * S + L.moldingH - 0.015 * S;
    const actualShaftH = Math.max(0.22 * S, L.shaftTopY - shaftStartY);
    const shaftPairs = [
        [0, 0],
        [L.rShaft, 0],
        [L.rShaft * 0.98, actualShaftH * 0.45],
        [L.rShaft * 0.95, actualShaftH * 0.88],
        [L.rShaft * 1.02, actualShaftH],
        [0, actualShaftH]
    ];
    const shaftGeo = makeLatheProfile(shaftPairs, lodSeg(16, 10), null, 42);
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const colPairs = [
        [0, 0],
        [L.rCol * 1.32, 0],
        [L.rCol * 1.24, 0.045 * S],
        [L.rCol, 0.075 * S],
        [L.rCol * 0.96, actualShaftH * 0.86],
        [L.rCol * 1.22, actualShaftH * 0.94],
        [L.rCol * 1.16, actualShaftH],
        [0, actualShaftH]
    ];
    const colGeo = makeLatheProfile(colPairs, lodSeg(12, 8), null, 40);
    const colDist = L.rShaft * 0.94;
    for (const [ctag, cx, cz] of [
        ['n', 0, colDist],
        ['s', 0, -colDist],
        ['e', colDist, 0],
        ['w', -colDist, 0]
    ]) {
        const col = makeMesh(`engaged_colonnette_${ctag}`, colGeo, matTrim);
        col.position.set(cx, shaftStartY, cz);
        animGroup.add(col);
    }
    colGeo.dispose();

    const ironCollarPairs = [
        [0, 0],
        [L.rShaft * 1.24, 0],
        [L.rShaft * 1.26, 0.032 * S],
        [L.rShaft * 1.24, 0.064 * S],
        [0, 0.064 * S]
    ];
    const ironCollarGeo = makeLatheProfile(ironCollarPairs, lodSeg(16, 10), null, 35);
    const ironCollar = markNamedPart(makeMesh('shaft_iron_collar', ironCollarGeo, matIron));
    ironCollar.position.set(0, shaftStartY + actualShaftH * 0.44, 0);
    animGroup.add(ironCollar);
    ironCollarGeo.dispose();

    let crownTopY = shaftStartY + actualShaftH;

    if (topStyle === 'capped_pedestal') {
        const abacusH = 0.11 * S;
        const abacusW = L.rShaft * 2.55;
        const abacus = markNamedPart(makeMesh(
            'pillar_abacus_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(abacusW, abacusH, abacusW, 0.022 * S, 2, smooth, 1.06)),
            matTrim
        ));
        abacus.position.set(0, crownTopY + abacusH * 0.5 - 0.012 * S, 0);
        animGroup.add(abacus);

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
        for (const [ftag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
            const fin = makeMesh(`abacus_finial_${ftag}`, finialGeo, matBrass);
            fin.position.set(sx * (abacusW * 0.44), crownTopY + abacusH + 0.022 * S, sz * (abacusW * 0.44));
            fin.scale.set(0.85, 1.35, 0.85);
            animGroup.add(fin);
        }
        finialGeo.dispose();
        crownTopY = crownTopY + abacusH - 0.012 * S;
    } else if (topStyle === 'broken_ruin') {
        const chunks = [
            ['a', -0.11 * S, 0.08 * S, 0.08 * S, 0.20 * S, 0.22 * S, 0.18 * S, 0.18, 0.4, -0.12],
            ['b', 0.13 * S, 0.05 * S, -0.09 * S, 0.19 * S, 0.16 * S, 0.19 * S, -0.22, -0.5, 0.15],
            ['c', 0.04 * S, 0.04 * S, 0.14 * S, 0.16 * S, 0.13 * S, 0.14 * S, 0.14, 0.9, 0.22]
        ];
        for (const [ctag, x, dy, z, w, h, d, rx, ry, rz] of chunks) {
            const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(w, h, d, 0.024 * S, 1, 2.2)));
            const chunk = makeMesh(`ruin_fracture_chunk_${ctag}`, chunkGeo, matStone);
            chunk.position.set(x, crownTopY + dy - 0.02 * S, z);
            chunk.rotation.set(rx, ry, rz);
            animGroup.add(chunk);
            chunkGeo.dispose();
        }
        const topMoss = makeMesh(
            'ruin_crown_moss',
            makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.3, scaleY: 0.52, scaleZ: 1.15, seed: 11 }),
            matMoss
        );
        topMoss.position.set(-0.08 * S, crownTopY + 0.03 * S, -0.06 * S);
        animGroup.add(topMoss);
        crownTopY = crownTopY + 0.16 * S;
    } else {
        const bowlH = 0.22 * S;
        const rBrazier = L.rShaft * 1.38;
        const bowlPairs = [
            [0, 0],
            [L.rShaft * 0.72, 0],
            [L.rShaft * 0.88, bowlH * 0.34],
            [rBrazier, bowlH * 0.78],
            [rBrazier * 1.08, bowlH],
            [rBrazier * 0.88, bowlH],
            [rBrazier * 0.76, bowlH * 0.62],
            [0, bowlH * 0.56]
        ];
        const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(16, 10), null, 36);
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(0, crownTopY - 0.015 * S, 0);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 1)));
        const embers = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matGlow, false));
        embers.position.set(0, crownTopY + bowlH * 0.86, 0);
        embers.scale.set(1.35, 0.72, 1.35);
        animGroup.add(embers);
        emberGeo.dispose();

        for (let bi = 0; bi < 4; bi++) {
            const ang = (bi + 0.5) * Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `brazier_claw_${bi + 1}`,
                [c * L.rShaft * 0.82, crownTopY + 0.02 * S, s * L.rShaft * 0.82],
                [c * rBrazier * 1.06, crownTopY + bowlH + 0.06 * S, s * rBrazier * 1.06],
                [0.024 * S, 0.015 * S],
                matIron,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
        crownTopY = crownTopY + bowlH + 0.04 * S;
    }

    if (hasIronSconce) {
        const sconceX = L.dadoW * 0.48;
        const sconceY = L.dadoBaseY + L.dadoH * 0.76;
        const sconceZ = L.dadoW * 0.48;
        const armTipX = sconceX + 0.22 * S;
        const armTipZ = sconceZ + 0.16 * S;

        const wallPlate = markNamedPart(makeMesh(
            'sconce_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.22 * S, 0.05 * S, 0.012 * S, 1, 2.6)),
            matIron
        ));
        wallPlate.position.set(sconceX, sconceY, sconceZ);
        wallPlate.rotation.y = Math.PI * 0.25;
        animGroup.add(wallPlate);

        makeStrutBetween(
            'sconce_arm_upper',
            [sconceX - 0.02 * S, sconceY + 0.06 * S, sconceZ - 0.02 * S],
            [armTipX, sconceY + 0.09 * S, armTipZ],
            0.018 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'sconce_arm_brace',
            [sconceX - 0.02 * S, sconceY - 0.07 * S, sconceZ - 0.02 * S],
            [armTipX - 0.06 * S, sconceY + 0.07 * S, armTipZ - 0.04 * S],
            0.014 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );

        const lanternTopY = sconceY + 0.02 * S;
        makeStrutBetween(
            'sconce_chain_link',
            [armTipX, sconceY + 0.09 * S, armTipZ],
            [armTipX, lanternTopY, armTipZ],
            0.010 * S,
            matBrass,
            { parent: animGroup, embed: 0.012 * S }
        );

        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [0.092 * S, 0],
            [0.055 * S, 0.055 * S],
            [0.020 * S, 0.095 * S],
            [0, 0.105 * S]
        ], 8, null, 35);
        const lanternCap = markNamedPart(makeMesh('sconce_lantern_cap', lanternCapGeo, matIron));
        lanternCap.position.set(armTipX, lanternTopY - 0.08 * S, armTipZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternCore = markNamedPart(makeMesh(
            'sconce_lantern_core',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))),
            matGlow,
            false
        ));
        lanternCore.position.set(armTipX, lanternTopY - 0.155 * S, armTipZ);
        lanternCore.scale.set(0.88, 1.38, 0.88);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'sconce_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.6)),
            matIron
        );
        lanternBase.position.set(armTipX, lanternTopY - 0.235 * S, armTipZ);
        lanternBase.rotation.y = Math.PI * 0.25;
        animGroup.add(lanternBase);
    }

    const mossOffsets = [
        [-L.plinth2W * 0.42, L.plinth1H + 0.02 * S, L.plinth2W * 0.42, 0.13 * S, 1.25, 0.52, 1.08],
        [L.plinth2W * 0.40, L.plinth1H + 0.015 * S, -L.plinth2W * 0.40, 0.10 * S, 1.15, 0.48, 1.20]
    ];
    for (let mi = 0; mi < mossOffsets.length; mi++) {
        const [mx, my, mz, mr, sx, sy, sz] = mossOffsets[mi];
        const mossGeo = makeSmoothBlob(mr, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 23 + mi * 7
        });
        const moss = makeMesh(`plinth_moss_tuft_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(moss);
        mossGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, 0, L.plinth1W * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(animGroup, {
        name: 'col_gothic_pillar_base',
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
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}