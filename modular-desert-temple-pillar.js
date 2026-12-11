// Asset: modular_desert_temple_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked colonnade bay) | Rig: static_diorama
// 3-Tier Desert Temple Colonnade: Stylobate Plinth -> Fluted Pillar & Capital -> Carved Architrave

export const meta = {
    id: 'modular_desert_temple_pillar',
    name: 'Modular Desert Temple Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    uvLayout: 'tiling',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_colonnade', 'temple_pillar', 'brazier_light'],
    sceneTags: ['desert', 'temple', 'pillar', 'column', 'sandstone', 'modular', 'dungeon', 'ancient', 'egypt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_sandstone', options: ['sunlit_sandstone', 'obsidian_tomb', 'oasis_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        shaftThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.15 },
        capitalStyle: { type: 'select', group: 'structure', default: 'lotus_bell', options: ['lotus_bell', 'stepped_obelisk', 'palm_crown'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Lotus Pillar',
            values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 3.2, shaftThickness: 1.0, capitalStyle: 'lotus_bell', hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Obelisk Bay',
            values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 2.8, shaftThickness: 0.85, capitalStyle: 'stepped_obelisk', hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Alabaster Palm',
            values: { colorway: 'oasis_alabaster', accentColor: '', wallHeight: 3.6, shaftThickness: 1.15, capitalStyle: 'palm_crown', hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Obsidian Night',
            values: { colorway: 'obsidian_tomb', accentColor: '#FF9E2C', wallHeight: 3.4, shaftThickness: 1.0, capitalStyle: 'lotus_bell', hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Obelisk Colonnade',
            values: { colorway: 'obsidian_tomb', accentColor: '#00E5FF', wallHeight: 3.0, shaftThickness: 1.15, capitalStyle: 'stepped_obelisk', hasBraziers: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_desert_temple_wall',
        'modular_desert_temple_arch_gate',
        'modular_desert_temple_floor',
        'desert_temple_sun_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_sandstone', 'obsidian_tomb', 'oasis_alabaster'], 'sunlit_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const shaftThickness = clamp(options.shaftThickness, 0.85, 1.15, 1.0);
    const capitalStyle = pick(options.capitalStyle, ['lotus_bell', 'stepped_obelisk', 'palm_crown'], 'lotus_bell');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shaftThickness, capitalStyle, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunlit_sandstone: {
            stone: '#D6B682',
            trim: '#AD8856',
            inlay: '#24588A',
            brass: '#D4A24C',
            bronze: '#4B3C2E',
            flame: '#FF9E2C',
            glyphBg: '#C4A06C'
        },
        obsidian_tomb: {
            stone: '#484D56',
            trim: '#353942',
            inlay: '#1E6E7A',
            brass: '#D8A84E',
            bronze: '#2B2F36',
            flame: '#FF9E2C',
            glyphBg: '#3D424B'
        },
        oasis_alabaster: {
            stone: '#E8DEC8',
            trim: '#C2B193',
            inlay: '#2E7D8C',
            brass: '#DCB054',
            bronze: '#5A4B3C',
            flame: '#FF9E2C',
            glyphBg: '#D8CCB4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const stylobateH = 0.24;
    const pedestalH = 0.44;
    const architraveH = 0.34;
    const corniceH = 0.22;
    const abacusH = 0.14;
    const capitalH = 0.40;
    const entablatureBotY = wallHeight - architraveH - corniceH;
    const shaftBotY = stylobateH + pedestalH;
    const shaftTopY = entablatureBotY - abacusH - capitalH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        stylobateH,
        stylobateD: 0.88,
        pedestalH,
        pedestalW: 0.72 * shaftThickness,
        rShaftBase: 0.25 * shaftThickness,
        rShaftTop: 0.20 * shaftThickness,
        shaftBotY,
        shaftTopY,
        shaftH: Math.max(0.95, shaftTopY - shaftBotY),
        capitalH,
        rCapTop: 0.34 * shaftThickness,
        abacusH,
        abacusW: 0.70 * shaftThickness,
        entablatureBotY,
        architraveH,
        architraveD: 0.56,
        corniceH,
        corniceD: 0.72,
        brazierY: shaftBotY + Math.max(0.95, shaftTopY - shaftBotY) * 0.54,
        rBrazier: 0.115
    });

    const smooth = roleProfile.smoothness || 2.5;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: weath
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: weath
    });
    const matInlay = makeMat('mat_temple_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.44, metalness: 0.08,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_temple_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matFlame = makeMat('mat_temple_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlyphFrieze = makeCanvasDecal('mat_temple_glyph_frieze', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.glyphBg,
            primaryColor: pal.trim,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { width: 512, height: 128, roughness: 0.84, metalness: 0.04, alphaTest: 0.25, transparent: true });

    const matGlyphPedestal = makeCanvasDecal('mat_temple_glyph_pedestal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.glyphBg,
            primaryColor: pal.inlay,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.06, alphaTest: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_inlay) matByName.mat_temple_inlay.color.set(p.inlay);
        if (matByName.mat_temple_brass) matByName.mat_temple_brass.color.set(p.brass);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_flame) {
            matByName.mat_temple_flame.color.set(f);
            setDayEmissive(matByName.mat_temple_flame, f, 0.35);
            setNightEmissive(matByName.mat_temple_flame, f, 1.55);
        }
    });

    // ---- 1. Full-Width 2.000m Stylobate Plinth (Mating Flat X Faces) ----
    const styloBase = markNamedPart(makeMesh(
        'stylobate_base',
        makeRoundedBox(L.wallW, L.stylobateH * 0.68, L.stylobateD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    styloBase.position.set(0, L.stylobateH * 0.34, 0);
    animGroup.add(styloBase);

    const styloCap = markNamedPart(makeMesh(
        'stylobate_step_cap',
        makeRoundedBox(L.wallW - 0.008, L.stylobateH * 0.36, L.stylobateD - 0.08, 0.012, 2, smooth),
        matTrim
    ));
    styloCap.position.set(0, L.stylobateH - L.stylobateH * 0.18, 0);
    animGroup.add(styloCap);

    const trimRailGeo = makeRoundedBox(L.wallW - 0.012, 0.045, 0.028, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const rail = makeMesh(`stylobate_trim_${tag}`, trimRailGeo, matInlay);
        rail.position.set(0, L.stylobateH * 0.44, sgn * (L.stylobateD * 0.5 + 0.004));
        animGroup.add(rail);
    }
    trimRailGeo.dispose();

    // ---- 2. Sculpted Central Pedestal ----
    const pedPlinth = markNamedPart(makeMesh(
        'pedestal_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.10, 0.12, L.pedestalW + 0.10, 0.016, 2, smooth)),
        matTrim
    ));
    pedPlinth.position.set(0, L.stylobateH + 0.05, 0);
    animGroup.add(pedPlinth);

    const pedDadoH = L.pedestalH - 0.18;
    const pedDado = markNamedPart(makeMesh(
        'pedestal_dado',
        makeRoundedBox(L.pedestalW, pedDadoH, L.pedestalW, 0.018, 2, smooth),
        matStone
    ));
    pedDado.position.set(0, L.stylobateH + 0.10 + pedDadoH * 0.5, 0);
    animGroup.add(pedDado);

    const pedBrassBand = makeMesh(
        'pedestal_brass_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.036, 0.042, L.pedestalW + 0.036, 0.008, 1, 2.6)),
        matBrass
    );
    pedBrassBand.position.set(0, L.stylobateH + 0.10 + pedDadoH - 0.03, 0);
    animGroup.add(pedBrassBand);

    const pedCap = markNamedPart(makeMesh(
        'pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.07, 0.095, L.pedestalW + 0.07, 0.014, 2, smooth)),
        matTrim
    ));
    pedCap.position.set(0, L.shaftBotY - 0.035, 0);
    animGroup.add(pedCap);

    // Pedestal sunburst decals front & back
    const pedDecalW = L.pedestalW * 0.62;
    const pedDecalH = pedDadoH * 0.68;
    mountSurfaceDecal('pedestal_glyph_f', pedDado, matGlyphPedestal, [pedDecalW, pedDecalH], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('pedestal_glyph_b', pedDado, matGlyphPedestal, [pedDecalW, pedDecalH], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. Fluted Desert Temple Column Shaft ----
    const torusBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.24, 0],
        [L.rShaftBase * 1.28, 0.04],
        [L.rShaftBase * 1.18, 0.085],
        [L.rShaftBase * 1.04, 0.115],
        [0, 0.115]
    ], 16, null, 45);
    const torusBase = markNamedPart(makeMesh('column_torus_base', torusBaseGeo, matTrim));
    torusBase.position.set(0, L.shaftBotY - 0.012, 0);
    animGroup.add(torusBase);
    torusBaseGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.02],
        [L.rShaftBase * 1.02, -0.02],
        [L.rShaftBase * 1.04, L.shaftH * 0.14],
        [L.rShaftBase * 0.99, L.shaftH * 0.38],
        [L.rShaftBase * 0.91, L.shaftH * 0.68],
        [L.rShaftTop * 1.02, L.shaftH * 0.92],
        [L.rShaftTop * 0.96, L.shaftH + 0.02],
        [0, L.shaftH + 0.02]
    ], 18, null, 55);
    const columnShaft = markNamedPart(makeMesh('column_shaft_main', shaftGeo, matStone));
    columnShaft.position.set(0, L.shaftBotY, 0);
    animGroup.add(columnShaft);
    shaftGeo.dispose();

    // 8 sculpted papyrus-bundle ribs around the shaft
    const ribCount = 8;
    const ribLen = L.shaftH * 0.78;
    const ribGeo = makeRoundedBox(0.052 * shaftThickness, ribLen, 0.042 * shaftThickness, 0.014, 2, 2.4);
    const rRibMid = (L.rShaftBase + L.rShaftTop) * 0.485;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 8;
        const rib = makeMesh(`column_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.sin(ang) * rRibMid, L.shaftBotY + L.shaftH * 0.50, Math.cos(ang) * rRibMid);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Twin carved necking bands + brass astragal ring
    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.16, 0],
        [L.rShaftTop * 1.22, 0.035],
        [L.rShaftTop * 1.16, 0.07],
        [L.rShaftTop * 1.20, 0.105],
        [L.rShaftTop * 1.12, 0.135],
        [0, 0.135]
    ], 16, null, 45);
    const neckCollar = markNamedPart(makeMesh('column_neck_collar', neckCollarGeo, matInlay));
    neckCollar.position.set(0, L.shaftTopY - 0.11, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const neckBrassGeo = new THREE.TorusGeometry(L.rShaftTop * 1.18, 0.018, 8, 18);
    const neckBrass = makeMesh('column_neck_ring_brass', neckBrassGeo, matBrass);
    neckBrass.rotation.x = Math.PI * 0.5;
    neckBrass.position.set(0, L.shaftTopY - 0.042, 0);
    animGroup.add(neckBrass);
    neckBrassGeo.dispose();

    // ---- 4. Capital Geometry (Structure Knob: lotus_bell | stepped_obelisk | palm_crown) ----
    if (capitalStyle === 'lotus_bell') {
        const capGeo = makeLatheProfile([
            [0, -0.02],
            [L.rShaftTop * 1.04, -0.02],
            [L.rShaftTop * 1.12, L.capitalH * 0.24],
            [L.rCapTop * 0.88, L.capitalH * 0.58],
            [L.rCapTop * 1.08, L.capitalH * 0.88],
            [L.rCapTop * 1.02, L.capitalH + 0.02],
            [0, L.capitalH + 0.02]
        ], 18, null, 50);
        const capMesh = markNamedPart(makeMesh('column_capital_lotus', capGeo, matStone));
        capMesh.position.set(0, L.shaftTopY, 0);
        animGroup.add(capMesh);
        capGeo.dispose();

        const petalGeo = makeBeveledExtrude(
            [[-0.055, 0], [0.055, 0], [0.075, L.capitalH * 0.65], [0, L.capitalH * 0.90], [-0.075, L.capitalH * 0.65]],
            0.036, 0.008, { axis: 'z', cornerRadius: 0.01 }
        );
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const petal = makeMesh(`capital_lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matTrim : matInlay);
            const rPetal = L.rShaftTop * 1.05;
            petal.position.set(Math.sin(ang) * rPetal, L.shaftTopY + 0.03, Math.cos(ang) * rPetal);
            petal.rotation.y = ang;
            petal.rotation.x = -0.30;
            animGroup.add(petal);
        }
        petalGeo.dispose();
    } else if (capitalStyle === 'stepped_obelisk') {
        const tierSpecs = [
            { w: L.abacusW * 0.72, h: L.capitalH * 0.34, y: 0.16, mat: matTrim },
            { w: L.abacusW * 0.88, h: L.capitalH * 0.34, y: 0.48, mat: matStone },
            { w: L.abacusW * 1.04, h: L.capitalH * 0.36, y: 0.82, mat: matTrim }
        ];
        for (let i = 0; i < tierSpecs.length; i++) {
            const t = tierSpecs[i];
            const tierMesh = markNamedPart(makeMesh(
                `capital_step_tier_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(t.w, t.h, t.w, 0.014, 2, smooth)),
                t.mat
            ));
            tierMesh.position.set(0, L.shaftTopY + L.capitalH * t.y, 0);
            animGroup.add(tierMesh);
        }
        const obeliskBand = makeMesh(
            'capital_obelisk_brass_band',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.92, 0.044, L.abacusW * 0.92, 0.008, 1, 2.6)),
            matBrass
        );
        obeliskBand.position.set(0, L.shaftTopY + L.capitalH * 0.48, 0);
        animGroup.add(obeliskBand);
    } else {
        // palm_crown: flaring core + 8 arched gilded palm fronds
        const palmCoreGeo = makeLatheProfile([
            [0, -0.02],
            [L.rShaftTop * 1.05, -0.02],
            [L.rCapTop * 0.92, L.capitalH * 0.55],
            [L.rCapTop * 1.12, L.capitalH * 0.92],
            [L.rCapTop * 0.98, L.capitalH + 0.02],
            [0, L.capitalH + 0.02]
        ], 16, null, 50);
        const palmCore = markNamedPart(makeMesh('column_capital_palm_core', palmCoreGeo, matStone));
        palmCore.position.set(0, L.shaftTopY, 0);
        animGroup.add(palmCore);
        palmCoreGeo.dispose();

        const frondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.042, 0], [0.042, 0], [0.068, L.capitalH * 0.72], [0, L.capitalH * 1.02], [-0.068, L.capitalH * 0.72]],
            0.032, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const frond = makeMesh(`capital_palm_frond_${i + 1}`, frondGeo, i % 2 === 0 ? matBrass : matTrim);
            frond.position.set(Math.sin(ang) * L.rShaftTop * 1.02, L.shaftTopY + 0.02, Math.cos(ang) * L.rShaftTop * 1.02);
            frond.rotation.y = ang;
            frond.rotation.x = -0.44;
            animGroup.add(frond);
        }
        frondGeo.dispose();
    }

    // Square abacus pad transferring load to architrave
    const abacus = markNamedPart(makeMesh(
        'column_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH + 0.02, L.abacusW, 0.014, 2, smooth)),
        matTrim
    ));
    abacus.position.set(0, L.entablatureBotY - L.abacusH * 0.5, 0);
    animGroup.add(abacus);

    // ---- 5. Full-Width 2.000m Carved Architrave & Cavetto Cornice ----
    const architrave = markNamedPart(makeMesh(
        'architrave_beam',
        makeRoundedBox(L.wallW, L.architraveH, L.architraveD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    architrave.position.set(0, L.entablatureBotY + L.architraveH * 0.5, 0);
    animGroup.add(architrave);

    // Frieze hieroglyph decals on both front and back faces
    mountSurfaceDecal('architrave_glyph_f', architrave, matGlyphFrieze, [1.72, L.architraveH * 0.72], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('architrave_glyph_b', architrave, matGlyphFrieze, [1.72, L.architraveH * 0.72], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const friezeTrimGeo = makeRoundedBox(L.wallW - 0.010, 0.044, 0.032, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const fBand = makeMesh(`architrave_frieze_band_${tag}`, friezeTrimGeo, matBrass);
        fBand.position.set(0, L.entablatureBotY + 0.04, sgn * (L.architraveD * 0.5 + 0.006));
        animGroup.add(fBand);
    }
    friezeTrimGeo.dispose();

    // Inset cavetto cornice + top stone cap slab (strictly inside |x| <= 0.996m)
    const corniceLower = markNamedPart(makeMesh(
        'cornice_cavetto',
        makeRoundedBox(L.wallW - 0.008, L.corniceH * 0.58, L.corniceD - 0.06, 0.014, 2, smooth),
        matTrim
    ));
    corniceLower.position.set(0, L.wallH - L.corniceH + L.corniceH * 0.29, 0);
    animGroup.add(corniceLower);

    const corniceCap = markNamedPart(makeMesh(
        'cornice_cap_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.corniceH * 0.46, L.corniceD, 0.014, 2, smooth)),
        matStone
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.23, 0);
    animGroup.add(corniceCap);

    // Top-down roof stone tie-blocks (adds silhouette polish in top-down view)
    const roofBlockGeo = makeRoundedBox(0.36, 0.028, L.corniceD * 0.62, 0.008, 1, smooth);
    for (const bx of [-0.62, 0, 0.62]) {
        const rb = makeMesh(`cornice_top_slab_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`, roofBlockGeo, matTrim);
        rb.position.set(bx, L.wallH - 0.006, 0);
        animGroup.add(rb);
    }
    roofBlockGeo.dispose();

    // Front & back dentil blocks strictly inboard of x = ±0.88m
    const dentilGeo = makeRoundedBox(0.11, 0.075, 0.055, 0.008, 1, 2.5);
    const dentilXs = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (let i = 0; i < dentilXs.length; i++) {
            const d = makeMesh(`cornice_dentil_${tag}_${i + 1}`, dentilGeo, matTrim);
            d.position.set(dentilXs[i], L.wallH - L.corniceH - 0.024, sgn * (L.architraveD * 0.5 + 0.02));
            animGroup.add(d);
        }
    }
    dentilGeo.dispose();

    // Subtle deterministic ashlar relief blocks on stylobate & architrave (inboard of |x| <= 0.86m)
    const ashlarCoords = [
        [-0.72, L.stylobateH * 0.36, L.stylobateD * 0.5 + 0.005],
        [0.68, L.stylobateH * 0.36, -(L.stylobateD * 0.5 + 0.005)],
        [-0.66, L.entablatureBotY + L.architraveH * 0.58, -(L.architraveD * 0.5 + 0.005)],
        [0.68, L.entablatureBotY + L.architraveH * 0.58, L.architraveD * 0.5 + 0.005]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.095, 0.022, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const a = makeMesh(`temple_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // ---- 6. Optional Twin Bronze Fire Braziers (Structure Knob: hasBraziers) ----
    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.36, 0],
            [L.rBrazier * 0.72, 0.04],
            [L.rBrazier * 1.05, 0.10],
            [L.rBrazier * 0.96, 0.125],
            [L.rBrazier * 0.64, 0.075],
            [0, 0.065]
        ], 14, null, 45);
        const rimGeo = new THREE.TorusGeometry(L.rBrazier * 1.02, 0.014, 8, 16);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        const rMount = (L.rShaftBase + L.rShaftTop) * 0.5 + 0.20;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * rMount;

            // Backplate embedded into column shaft
            const plate = makeMesh(`brazier_plate_${tag}`, makeRoundedBox(0.05, 0.24, 0.12, 0.01, 1, 2.5), matBronze);
            plate.position.set(sgn * ((L.rShaftBase + L.rShaftTop) * 0.46), L.brazierY - 0.06, 0);
            animGroup.add(plate);

            // Diagonal forged support strut
            makeStrutBetween(
                `brazier_strut_${tag}`,
                [sgn * ((L.rShaftBase + L.rShaftTop) * 0.44), L.brazierY - 0.14, 0],
                [bx, L.brazierY + 0.01, 0],
                [0.022, 0.018],
                matBronze,
                { embed: 0.018, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, L.brazierY, 0);
            animGroup.add(bowl);

            const rim = makeMesh(`brazier_rim_${tag}`, rimGeo, matBrass);
            rim.rotation.x = Math.PI * 0.5;
            rim.position.set(bx, L.brazierY + 0.115, 0);
            animGroup.add(rim);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false));
            flame.scale.set(0.92, 1.38, 0.92);
            flame.position.set(bx, L.brazierY + 0.145, 0);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        rimGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 7. Strongly-Bound Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_stylobate_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stylobateH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.stylobateH * 0.5, L.stylobateD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_core',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.stylobateH + L.entablatureBotY) * 0.5, 0],
        halfExtents: [L.pedestalW * 0.52, (L.entablatureBotY - L.stylobateH) * 0.5, L.pedestalW * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_architrave_top',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.entablatureBotY + (L.architraveH + L.corniceH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.architraveH + L.corniceH) * 0.5, L.corniceD * 0.5],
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