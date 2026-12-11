// Asset: modular_victorian_mansard_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked Second Empire Victorian mansard roof module with bell-cast slate slopes,
// selectable hero dormer pediment, wrought-iron cresting, and asymmetric brick chimney.

export const meta = {
    id: 'modular_victorian_mansard_roof',
    name: 'Modular Victorian Mansard Roof',
    pack: 'modular_building_kit',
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
    affordances: ['modular_2m_snap', 'tiling_roof', 'victorian_facade'],
    sceneTags: ['victorian', 'mansard', 'roof', 'modular', 'dormer', 'architecture', 'second_empire'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'slate_paris',
            options: ['slate_paris', 'copper_verdigris', 'gothic_obsidian']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        dormerStyle: {
            type: 'select',
            group: 'structure',
            default: 'arched_pediment',
            options: ['arched_pediment', 'gabled_finial', 'oxeye_oculus']
        },
        hasIronCresting: { type: 'boolean', group: 'structure', default: true },
        hasChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Parisian Slate Mansard',
            values: {
                colorway: 'slate_paris', accentColor: '', roofHeight: 2.0,
                dormerStyle: 'arched_pediment', hasIronCresting: true, hasChimney: true, nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Oculus Mansard',
            values: {
                colorway: 'slate_paris', accentColor: '', roofHeight: 1.6,
                dormerStyle: 'oxeye_oculus', hasIronCresting: false, hasChimney: false, nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Verdigris Gable',
            values: {
                colorway: 'copper_verdigris', accentColor: '', roofHeight: 2.4,
                dormerStyle: 'gabled_finial', hasIronCresting: true, hasChimney: true, nightMode: false
            }
        },
        night_or_state: {
            label: 'Gaslight Attic Night',
            values: {
                colorway: 'slate_paris', accentColor: '#FF9E2C', roofHeight: 2.0,
                dormerStyle: 'arched_pediment', hasIronCresting: true, hasChimney: false, nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Gothic Obsidian Spire',
            values: {
                colorway: 'gothic_obsidian', accentColor: '#00E5FF', roofHeight: 2.2,
                dormerStyle: 'gabled_finial', hasIronCresting: false, hasChimney: true, nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_victorian_bay_wall',
        'modular_victorian_corner_turret',
        'modular_victorian_parapet_balcony',
        'victorian_cast_iron_streetlamp'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_paris', 'copper_verdigris', 'gothic_obsidian'], 'slate_paris');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 1.6, 2.4, 2.0);
    const dormerStyle = pick(options.dormerStyle, ['arched_pediment', 'gabled_finial', 'oxeye_oculus'], 'arched_pediment');
    const hasIronCresting = options.hasIronCresting !== undefined ? Boolean(options.hasIronCresting) : true;
    const hasChimney = options.hasChimney !== undefined ? Boolean(options.hasChimney) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofHeight, dormerStyle, hasIronCresting, hasChimney, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_paris: {
            slate: '#4B5563', slateAlt: '#3F4856', trim: '#D6CCBC', frieze: '#B8AD9B',
            metal: '#8D9AA6', iron: '#2F353E', wood: '#6E4726', brick: '#8E4B3B',
            terracotta: '#B56244', brass: '#D4A24C', glow: '#FF9E2C'
        },
        copper_verdigris: {
            slate: '#4F7A70', slateAlt: '#3E655C', trim: '#DDD3C2', frieze: '#BFB39E',
            metal: '#6A9B8E', iron: '#323A3E', wood: '#5E3D24', brick: '#945542',
            terracotta: '#BD6D4E', brass: '#D4A24C', glow: '#FFB84D'
        },
        gothic_obsidian: {
            slate: '#353A44', slateAlt: '#2B3039', trim: '#6B727E', frieze: '#555C68',
            metal: '#5E6875', iron: '#242830', wood: '#4A3122', brick: '#5C3A36',
            terracotta: '#7A473E', brass: '#C49A45', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_paris;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        baseD: 2.0,
        friezeH: 0.22,
        corniceH: 0.14,
        corniceTopY: 0.36,
        corniceD: 2.20,
        mansardH: roofHeight - 0.36,
        lowerSlopeH: (roofHeight - 0.36) * 0.78,
        upperDeckH: (roofHeight - 0.36) * 0.22,
        slopeBotHalfD: 1.02,
        slopeTopHalfD: 0.64,
        curbH: 0.075,
        roofTopY: roofHeight,
        dormerW: 0.76,
        dormerH: Math.min(1.02, (roofHeight - 0.36) * 0.72),
        dormerBaseY: 0.42,
        dormerFrontZ: 1.04,
        chimneyX: -0.58,
        chimneyZ: -0.24,
        chimneyW: 0.42,
        chimneyD: 0.36
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matSlate = makeMat('mat_mansard_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.roofTopY]
    });
    const matSlateAlt = makeMat('mat_mansard_slate_alt', 'stone_mineral', {
        color: pal.slateAlt, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.roofTopY]
    });
    const matTrim = makeMat('mat_mansard_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.roofTopY]
    });
    const matFrieze = makeMat('mat_mansard_frieze', 'stone_mineral', {
        color: pal.frieze, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.roofTopY]
    });
    const matMetal = makeMat('mat_mansard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mansard_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_mansard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_mansard_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBrick = makeMat('mat_mansard_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matTerracotta = makeMat('mat_mansard_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_mansard_glass', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_mansard_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3A322A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ANNO 1889', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_paris;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mansard_slate) matByName.mat_mansard_slate.color.set(p.slate);
        if (matByName.mat_mansard_slate_alt) matByName.mat_mansard_slate_alt.color.set(p.slateAlt);
        if (matByName.mat_mansard_trim) matByName.mat_mansard_trim.color.set(p.trim);
        if (matByName.mat_mansard_frieze) matByName.mat_mansard_frieze.color.set(p.frieze);
        if (matByName.mat_mansard_metal) matByName.mat_mansard_metal.color.set(p.metal);
        if (matByName.mat_mansard_iron) matByName.mat_mansard_iron.color.set(p.iron);
        if (matByName.mat_mansard_brass) matByName.mat_mansard_brass.color.set(p.brass);
        if (matByName.mat_mansard_wood) matByName.mat_mansard_wood.color.set(p.wood);
        if (matByName.mat_mansard_brick) matByName.mat_mansard_brick.color.set(p.brick);
        if (matByName.mat_mansard_terracotta) matByName.mat_mansard_terracotta.color.set(p.terracotta);
        if (matByName.mat_mansard_glass) {
            matByName.mat_mansard_glass.color.set(g);
            setDayEmissive(matByName.mat_mansard_glass, g, 0.18);
            setNightEmissive(matByName.mat_mansard_glass, g, 1.48);
        }
    });

    // ---- 1. Base Frieze, Molded Eave Cornice, Corbels & Rain Gutters ----
    const friezeMesh = markNamedPart(makeMesh(
        'eave_frieze_base',
        makeRoundedBox(L.tileW, L.friezeH, L.baseD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matFrieze
    ));
    friezeMesh.position.set(0, L.friezeH * 0.5, 0);
    animGroup.add(friezeMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'eave_cornice_crown',
        makeRoundedBox(L.tileW, L.corniceH, L.corniceD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.friezeH + L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const corbelPts = [
        [0, -0.075], [0.055, -0.075], [0.078, -0.025],
        [0.095, 0.045], [0.095, 0.082], [0, 0.082]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.072, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
    for (const sgn of [1, -1]) {
        const faceTag = sgn > 0 ? 'front' : 'back';
        for (let i = 0; i < corbelXs.length; i++) {
            const c = makeMesh(`eave_corbel_${faceTag}_${i + 1}`, corbelGeo, matTrim);
            c.position.set(corbelXs[i], L.friezeH - 0.078, sgn * (L.baseD * 0.5 - 0.012));
            if (sgn < 0) c.rotation.y = Math.PI;
            animGroup.add(c);
        }
    }
    corbelGeo.dispose();

    const gutterPts = [
        [-0.036, 0.024], [0.036, 0.024], [0.030, -0.018],
        [0.012, -0.032], [-0.012, -0.032], [-0.030, -0.018]
    ];
    const gutterGeo = makeBeveledExtrude(gutterPts, L.tileW, 0, { axis: 'x', cornerRadius: 0.006, creaseDeg: 45 });
    const gBracketGeo = makeRoundedBox(0.028, 0.056, 0.085, 0.006, 1, 2.4);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const gutter = markNamedPart(makeMesh(`eave_gutter_${tag}`, gutterGeo, matMetal));
        gutter.position.set(0, L.corniceTopY - 0.018, sgn * (L.corniceD * 0.5 + 0.022));
        animGroup.add(gutter);
        for (const [bi, bx] of [-0.74, -0.24, 0.24, 0.74].entries()) {
            const gb = makeMesh(`gutter_bracket_${tag}_${bi + 1}`, gBracketGeo, matIron);
            gb.position.set(bx, L.corniceTopY - 0.044, sgn * (L.corniceD * 0.5 - 0.006));
            animGroup.add(gb);
        }
    }
    gutterGeo.dispose();
    gBracketGeo.dispose();

    // ---- 2. Bell-Cast Mansard Main Body, Slate Courses & Upper Curb ----
    const d0 = L.slopeBotHalfD;
    const d1 = L.slopeTopHalfD;
    const h1 = L.lowerSlopeH;
    const h2 = L.lowerSlopeH + L.upperDeckH;
    const mansardPts = [
        [d0, 0],
        [d0 * 0.92 + d1 * 0.08, h1 * 0.24],
        [d0 * 0.56 + d1 * 0.44, h1 * 0.64],
        [d1, h1],
        [0, h2],
        [-d1, h1],
        [-(d0 * 0.56 + d1 * 0.44), h1 * 0.64],
        [-(d0 * 0.92 + d1 * 0.08), h1 * 0.24],
        [-d0, 0]
    ];
    const mansardGeo = makeBeveledExtrude(mansardPts, L.tileW, 0, { axis: 'x', cornerRadius: 0.010, creaseDeg: 40 });
    const mansardBody = markNamedPart(makeMesh('mansard_main_body', mansardGeo, matSlate));
    mansardBody.position.set(0, L.corniceTopY - 0.012, 0);
    animGroup.add(mansardBody);
    mansardGeo.dispose();

    const evalMansardZ = (u) => {
        const t = clamp(u, 0, 1, 0);
        const sag = Math.sin(t * Math.PI) * 0.055;
        return d0 * (1 - t) + d1 * t + sag;
    };

    const courseCount = 4;
    const courseGeo = makeRoundedBox(L.tileW, 0.042, 0.032, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (let i = 0; i < courseCount; i++) {
        const u = (i + 0.72) / (courseCount + 0.35);
        const cy = L.corniceTopY - 0.012 + u * h1;
        const cz = evalMansardZ(u);
        const dz = evalMansardZ(Math.min(1, u + 0.04)) - evalMansardZ(Math.max(0, u - 0.04));
        const dy = 0.08 * h1;
        const slopeTilt = Math.atan2(-dz, dy);
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'front' : 'back';
            const band = makeMesh(`slate_course_${tag}_${i + 1}`, courseGeo, i % 2 === 0 ? matSlateAlt : matSlate);
            band.position.set(0, cy, sgn * (cz + 0.002));
            band.rotation.x = -sgn * slopeTilt;
            animGroup.add(band);
        }
    }
    courseGeo.dispose();

    // Seed-driven raised individual slate tiles inboard of |x| <= 0.86 for anti-tiling texture
    const tileAccentGeo = makeRoundedBox(0.18, 0.14, 0.022, 0.006, 1, 2.4);
    const tileSpots = [
        [-0.76, 0.28, 1], [0.74, 0.42, 1], [-0.68, 0.72, 1],
        [0.72, 0.78, 1], [-0.74, 0.36, -1], [0.68, 0.62, -1]
    ];
    for (let i = 0; i < tileSpots.length; i++) {
        const [tx, tu, sgn] = tileSpots[i];
        const ty = L.corniceTopY + tu * h1;
        const tz = evalMansardZ(tu) + 0.007;
        const tMesh = makeMesh(`slate_accent_tile_${i + 1}`, tileAccentGeo, matSlateAlt);
        tMesh.position.set(tx, ty, sgn * tz);
        tMesh.rotation.set(-sgn * 0.26, 0, (rand() - 0.5) * 0.04);
        animGroup.add(tMesh);
    }
    tileAccentGeo.dispose();

    // Upper mansard curb molding (break between lower slope & upper deck)
    const curbY = L.corniceTopY - 0.012 + h1;
    const curbMesh = markNamedPart(makeMesh(
        'mansard_upper_curb',
        makeRoundedBox(L.tileW, L.curbH, d1 * 2 + 0.08, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    curbMesh.position.set(0, curbY, 0);
    animGroup.add(curbMesh);

    // Standing-seam zinc/copper battens on upper deck + central ridge cap
    const deckRun = Math.hypot(d1, L.upperDeckH);
    const deckTilt = Math.atan2(L.upperDeckH, d1);
    const battenGeo = makeRoundedBox(0.036, 0.038, deckRun * 0.94, 0.006, 1, 2.5);
    const battenXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        for (let i = 0; i < battenXs.length; i++) {
            const b = makeMesh(`deck_batten_${tag}_${i + 1}`, battenGeo, matMetal);
            b.position.set(battenXs[i], curbY + L.upperDeckH * 0.5 + 0.010, sgn * d1 * 0.5);
            b.rotation.x = sgn * deckTilt;
            animGroup.add(b);
        }
    }
    battenGeo.dispose();

    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        makeRoundedBox(L.tileW, 0.068, 0.12, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matMetal
    ));
    ridgeCap.position.set(0, curbY + L.upperDeckH + 0.012, 0);
    animGroup.add(ridgeCap);

    // ---- 3. Hero Front Dormer Window (3 Selectable Pediment Silhouettes) ----
    const dormerGroup = makeGroup('hero_dormer_group');
    animGroup.add(dormerGroup);

    const dormerD = L.dormerFrontZ - 0.30;
    const dormerCenterZ = 0.30 + dormerD * 0.5;
    const dormerCenterY = L.dormerBaseY + L.dormerH * 0.5;

    const dormerBox = markNamedPart(makeMesh(
        'dormer_cheek_housing',
        makeRoundedBox(L.dormerW, L.dormerH, dormerD, 0.014, 2, smooth),
        matTrim
    ));
    dormerBox.position.set(0, dormerCenterY, dormerCenterZ);
    dormerGroup.add(dormerBox);

    const dormerSill = markNamedPart(makeMesh(
        'dormer_window_sill',
        makeRoundedBox(L.dormerW + 0.10, 0.068, 0.14, 0.012, 2, smooth),
        matTrim
    ));
    dormerSill.position.set(0, L.dormerBaseY + 0.034, L.dormerFrontZ + 0.012);
    dormerGroup.add(dormerSill);

    const dormerApron = markNamedPart(makeMesh(
        'dormer_plaque_apron',
        makeRoundedBox(L.dormerW * 0.72, 0.11, 0.075, 0.010, 1, smooth),
        matFrieze
    ));
    dormerApron.position.set(0, L.dormerBaseY - 0.045, L.dormerFrontZ + 0.004);
    dormerGroup.add(dormerApron);

    mountSurfaceDecal('dormer_date_plaque', dormerApron, matPlaque, [0.34, 0.088], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: dormerGroup
    });

    if (dormerStyle === 'oxeye_oculus') {
        const rOculus = Math.min(L.dormerW * 0.38, L.dormerH * 0.38);
        const oculusCenterY = dormerCenterY + 0.04;
        const ringGeo = new THREE.TorusGeometry(rOculus, 0.056, 10, 20);
        const oculusRing = markNamedPart(makeMesh('dormer_oculus_frame', ringGeo, matTrim));
        oculusRing.position.set(0, oculusCenterY, L.dormerFrontZ + 0.022);
        dormerGroup.add(oculusRing);
        ringGeo.dispose();

        const glassDiscGeo = new THREE.CylinderGeometry(rOculus - 0.022, rOculus - 0.022, 0.032, 20);
        const oculusGlass = markNamedPart(makeMesh('dormer_window_glass', glassDiscGeo, matGlass));
        oculusGlass.rotation.x = Math.PI * 0.5;
        oculusGlass.position.set(0, oculusCenterY, L.dormerFrontZ + 0.006);
        dormerGroup.add(oculusGlass);
        glassDiscGeo.dispose();

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.032, rOculus * 1.92, 0.026, 0.006, 1, 2.4), matWood);
        mullionV.position.set(0, oculusCenterY, L.dormerFrontZ + 0.026);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(rOculus * 1.92, 0.032, 0.022, 0.006, 1, 2.4), matWood);
        mullionH.position.set(0, oculusCenterY, L.dormerFrontZ + 0.032);
        dormerGroup.add(mullionV, mullionH);

        const keystone = makeMesh('dormer_oculus_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.095, 0.012, 1, 2.6)), matBrass);
        keystone.position.set(0, oculusCenterY + rOculus + 0.035, L.dormerFrontZ + 0.032);
        dormerGroup.add(keystone);

        const oculusRoof = markNamedPart(makeMesh('dormer_hood_cap', makeRoundedBox(L.dormerW + 0.06, 0.075, dormerD + 0.08, 0.018, 2, smooth), matMetal));
        oculusRoof.position.set(0, L.dormerBaseY + L.dormerH + 0.018, dormerCenterZ + 0.012);
        dormerGroup.add(oculusRoof);
    } else {
        const winW = L.dormerW - 0.16;
        const winH = L.dormerH - 0.18;
        const winCenterY = dormerCenterY + 0.02;
        const winRecess = markNamedPart(makeMesh(
            'dormer_window_recess',
            makeRecessedPanel(winW, winH, 0.14, 0.055, 0.10, 0.008, { face: '+z' }),
            matWood
        ));
        winRecess.position.set(0, winCenterY, L.dormerFrontZ - 0.02);
        dormerGroup.add(winRecess);

        const glassPane = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(winW - 0.11, winH - 0.11, 0.022, 0.004, 1, 2.2),
            matGlass
        ));
        glassPane.position.set(0, winCenterY, L.dormerFrontZ - 0.028);
        dormerGroup.add(glassPane);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.034, winH - 0.10, 0.028, 0.006, 1, 2.4), matWood);
        mullionV.position.set(0, winCenterY, L.dormerFrontZ - 0.006);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(winW - 0.10, 0.034, 0.024, 0.006, 1, 2.4), matWood);
        mullionH.position.set(0, winCenterY + 0.04, L.dormerFrontZ + 0.002);
        dormerGroup.add(mullionV, mullionH);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pil = makeMesh(`dormer_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.dormerH - 0.04, 0.085, 0.010, 1, smooth)), matTrim);
            pil.position.set(sgn * (L.dormerW * 0.5 - 0.018), dormerCenterY, L.dormerFrontZ + 0.016);
            dormerGroup.add(pil);
        }

        if (dormerStyle === 'arched_pediment') {
            const archPts = [];
            const archHalfW = L.dormerW * 0.5 + 0.08;
            const archRise = 0.24;
            archPts.push([-archHalfW, 0]);
            for (let i = 0; i <= 8; i++) {
                const a = Math.PI - (i / 8) * Math.PI;
                archPts.push([Math.cos(a) * archHalfW, Math.sin(a) * archRise + 0.04]);
            }
            archPts.push([archHalfW, 0]);
            const archGeo = makeBeveledExtrude(archPts, dormerD + 0.14, 0.014, { axis: 'z', cornerRadius: 0.010 });
            const archHood = markNamedPart(makeMesh('dormer_arched_pediment', archGeo, matMetal));
            archHood.position.set(0, L.dormerBaseY + L.dormerH - 0.01, dormerCenterZ + 0.03);
            dormerGroup.add(archHood);
            archGeo.dispose();

            const keystone = makeMesh('dormer_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.13, 0.075, 0.010, 1, 2.6)), matBrass);
            keystone.position.set(0, L.dormerBaseY + L.dormerH + archRise * 0.72, L.dormerFrontZ + 0.075);
            dormerGroup.add(keystone);
        } else {
            const gableHalfW = L.dormerW * 0.5 + 0.10;
            const gableH = 0.36;
            const gablePts = [[-gableHalfW, 0], [0, gableH], [gableHalfW, 0]];
            const gableGeo = makeBeveledExtrude(gablePts, dormerD + 0.16, 0.014, { axis: 'z', cornerRadius: 0.010 });
            const gableHood = markNamedPart(makeMesh('dormer_gabled_hood', gableGeo, matMetal));
            gableHood.position.set(0, L.dormerBaseY + L.dormerH - 0.01, dormerCenterZ + 0.03);
            dormerGroup.add(gableHood);
            gableGeo.dispose();

            const finialPts = [
                [0, 0], [0.042, 0.02], [0.028, 0.06], [0.048, 0.11],
                [0.022, 0.17], [0.012, 0.28], [0, 0.34]
            ];
            const finialGeo = makeLatheProfile(finialPts, 10);
            const finial = markNamedPart(makeMesh('dormer_gable_finial', finialGeo, matBrass));
            finial.position.set(0, L.dormerBaseY + L.dormerH + gableH - 0.03, L.dormerFrontZ + 0.065);
            dormerGroup.add(finial);
            finialGeo.dispose();
        }
    }

    // ---- 4. Back-3/4 Attic Louver Dormer (4-View Detail) ----
    const backVentW = 0.54;
    const backVentH = Math.min(0.62, L.lowerSlopeH * 0.56);
    const backVentY = L.corniceTopY + 0.16 + backVentH * 0.5;
    const backHousing = markNamedPart(makeMesh(
        'back_attic_vent_housing',
        makeRoundedBox(backVentW, backVentH, 0.52, 0.012, 1, smooth),
        matFrieze
    ));
    backHousing.position.set(0.18, backVentY, -0.72);
    animGroup.add(backHousing);

    const backRecess = makeMesh(
        'back_attic_louver_frame',
        makeRecessedPanel(backVentW - 0.12, backVentH - 0.14, 0.10, 0.045, 0.075, 0.008, { face: '-z' }),
        matWood
    );
    backRecess.position.set(0.18, backVentY, -0.94);
    animGroup.add(backRecess);

    const slatGeo = makeRoundedBox(backVentW - 0.22, 0.028, 0.042, 0.005, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`back_louver_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(0.18, backVentY - 0.10 + i * 0.10, -0.96);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const backHood = makeMesh('back_attic_vent_hood', makeRoundedBox(backVentW + 0.08, 0.065, 0.58, 0.014, 2, smooth), matMetal);
    backHood.position.set(0.18, backVentY + backVentH * 0.5 + 0.02, -0.73);
    animGroup.add(backHood);

    // ---- 5. Optional Wrought-Iron Roof Cresting (Strictly Inboard |x| <= 0.94) ----
    if (hasIronCresting) {
        const crestGroup = makeGroup('iron_cresting_group');
        animGroup.add(crestGroup);
        const crestBaseY = curbY + L.curbH * 0.5 - 0.008;
        const crestZ = d1 - 0.02;
        const railW = 1.88;
        const railGeo = makeRoundedBox(railW, 0.024, 0.024, 0.005, 1, 2.4);
        const botRail = markNamedPart(makeMesh('cresting_rail_bottom', railGeo, matIron));
        botRail.position.set(0, crestBaseY + 0.05, crestZ);
        const topRail = markNamedPart(makeMesh('cresting_rail_top', railGeo, matIron));
        topRail.position.set(0, crestBaseY + 0.24, crestZ);
        crestGroup.add(botRail, topRail);
        railGeo.dispose();

        const picketGeo = makeRoundedBox(0.020, 0.28, 0.020, 0.005, 1, 2.4);
        const spearPts = [[0, 0], [0.026, 0.032], [0.016, 0.065], [0, 0.11]];
        const spearGeo = makeLatheProfile(spearPts, 6);
        const picketCount = 9;
        for (let i = 0; i < picketCount; i++) {
            const px = -0.90 + (i / (picketCount - 1)) * 1.80;
            const picket = makeMesh(`cresting_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, crestBaseY + 0.14, crestZ);
            crestGroup.add(picket);

            const spear = makeMesh(`cresting_finial_${i + 1}`, spearGeo, i % 2 === 0 ? matBrass : matIron);
            spear.position.set(px, crestBaseY + 0.26, crestZ);
            crestGroup.add(spear);
        }
        picketGeo.dispose();
        spearGeo.dispose();
    }

    // ---- 6. Optional Asymmetric Victorian Brick Chimney Stack ----
    let chimneyGroup = null;
    if (hasChimney) {
        chimneyGroup = makeGroup('victorian_chimney_group');
        animGroup.add(chimneyGroup);
        const chimBaseY = curbY - 0.14;
        const chimH = L.upperDeckH + 0.56;
        const chimShaft = markNamedPart(makeMesh(
            'chimney_brick_shaft',
            makeRoundedBox(L.chimneyW, chimH, L.chimneyD, 0.014, 2, smooth),
            matBrick
        ));
        chimShaft.position.set(L.chimneyX, chimBaseY + chimH * 0.5, L.chimneyZ);
        chimneyGroup.add(chimShaft);

        const chimCrown = markNamedPart(makeMesh(
            'chimney_corbel_crown',
            makeRoundedBox(L.chimneyW + 0.08, 0.095, L.chimneyD + 0.08, 0.014, 2, smooth),
            matTrim
        ));
        chimCrown.position.set(L.chimneyX, chimBaseY + chimH + 0.035, L.chimneyZ);
        chimneyGroup.add(chimCrown);

        const potPts = [
            [0, 0], [0.068, 0], [0.064, 0.05], [0.054, 0.14],
            [0.066, 0.20], [0.056, 0.24], [0, 0.24]
        ];
        const potGeo = makeLatheProfile(potPts, 10);
        for (const [pi, dx] of [-0.095, 0.095].entries()) {
            const pot = makeMesh(`chimney_pot_${pi + 1}`, potGeo, matTerracotta);
            pot.position.set(L.chimneyX + dx, chimBaseY + chimH + 0.072, L.chimneyZ);
            chimneyGroup.add(pot);
        }
        potGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0.36, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([friezeMesh, corniceMesh, mansardBody], {
        name: 'col_roof_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    if (chimneyGroup) {
        addAutoCollider(chimneyGroup, {
            name: 'col_roof_chimney', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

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