// Asset: arena_river_bank | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2m battle-arena river embankment tile with scrolling caustics, configurable bank styles & asymmetric rune brazier.

export const meta = {
    id: 'arena_river_bank',
    name: 'Arena River Bank',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_terrain', 'night_beacon'],
    sceneTags: ['arena', 'river', 'bank', 'water', 'modular', 'terrain', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_glade', options: ['emerald_glade', 'obsidian_ruin', 'sunlit_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.05 },
        bankStyle: { type: 'select', group: 'structure', default: 'stepped_stone', options: ['stepped_stone', 'mossy_cliff', 'fortified_quay'] },
        hasBrazierAndReeds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Stepped Bank', values: { colorway: 'emerald_glade', accentColor: '', bankHeight: 0.34, bankStyle: 'stepped_stone', hasBrazierAndReeds: true, nightMode: false } },
        compact_min: { label: 'Low Bare Embankment', values: { colorway: 'emerald_glade', accentColor: '', bankHeight: 0.24, bankStyle: 'stepped_stone', hasBrazierAndReeds: false, nightMode: false } },
        grand_max: { label: 'High Fortified Quay', values: { colorway: 'sunlit_sandstone', accentColor: '', bankHeight: 0.44, bankStyle: 'fortified_quay', hasBrazierAndReeds: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Quay', values: { colorway: 'obsidian_ruin', accentColor: '#00E5FF', bankHeight: 0.34, bankStyle: 'fortified_quay', hasBrazierAndReeds: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Cliff Bank', values: { colorway: 'emerald_glade', accentColor: '#FF9E2C', bankHeight: 0.39, bankStyle: 'mossy_cliff', hasBrazierAndReeds: true, nightMode: false } }
    },
    relatedAssets: ['arena_river_crossing_bridge', 'arena_river_straight_channel', 'arena_river_corner_bank', 'arena_stone_runic_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_glade', 'obsidian_ruin', 'sunlit_sandstone'], 'emerald_glade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankHeight = clamp(options.bankHeight, 0.24, 0.44, 0.34);
    const bankStyle = pick(options.bankStyle, ['stepped_stone', 'mossy_cliff', 'fortified_quay'], 'stepped_stone');
    const hasBrazierAndReeds = options.hasBrazierAndReeds !== undefined ? Boolean(options.hasBrazierAndReeds) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankHeight, bankStyle, hasBrazierAndReeds, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_glade: {
            stone: '#7E8791', trim: '#5B6470', soil: '#6B5542', moss: '#4FA244',
            wood: '#8A5E38', metal: '#383F48', water: '#2EA8C4', waterDeep: '#1B6E8C',
            foam: '#D8F5FA', glow: '#FF9E2C', motifBg: '#6B747E'
        },
        obsidian_ruin: {
            stone: '#4D5563', trim: '#353C47', soil: '#3D3A3E', moss: '#3B7862',
            wood: '#5A4334', metal: '#2C323B', water: '#2A7DA8', waterDeep: '#164666',
            foam: '#B4ECFF', glow: '#00E5FF', motifBg: '#414854'
        },
        sunlit_sandstone: {
            stone: '#C6AC84', trim: '#9B8059', soil: '#8A6B4A', moss: '#6BA346',
            wood: '#94653B', metal: '#4A433C', water: '#34B4C2', waterDeep: '#1E7A8A',
            foam: '#E6FAFC', glow: '#FFAA33', motifBg: '#AE936C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_glade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bankEdgeZ: -0.06,
        waterY: -bankHeight,
        bedY: -(bankHeight + 0.28),
        totalDepth: bankHeight + 0.44,
        terraceThick: 0.07,
        wallThick: 0.18,
        copingH: 0.065,
        copingD: 0.24,
        turfBackD: 0.34,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.42)
    });

    const aoRange = [-L.totalDepth, 0.24];
    const matStone = makeMat('mat_bank_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_bank_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone', aoYRange: aoRange
    });
    const matSoil = makeMat('mat_bank_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01, microKind: 'stone', aoYRange: [-L.totalDepth, 0.0]
    });
    const matMoss = makeMat('mat_bank_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoYRange: [-0.2, 0.3]
    });
    const matWood = makeMat('mat_bank_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_bank_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', colorRamp: [pal.waterDeep, pal.water, pal.foam]
    });
    const matWater = makeMat('mat_bank_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.16, 0.0] });

    const foamTex = makeVfxAlphaGradient('soft_smoke_puff', {
        size: 128, wrap: 'repeat', colorRamp: [pal.water, pal.foam, '#FFFFFF']
    });
    const matFoam = makeMat('mat_bank_foam', 'glass_clear', {
        color: pal.foam, map: foamTex, roughness: 0.18, metalness: 0.05,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matFoam, { scrollUV: [0.10, 0.0] });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: '#2D6B30', tipColor: pal.moss
    });
    const matReed = makeMat('mat_bank_reed', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.76, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const matGlow = makeMat('mat_bank_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_glade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bank_stone) matByName.mat_bank_stone.color.set(p.stone);
        if (matByName.mat_bank_trim) matByName.mat_bank_trim.color.set(p.trim);
        if (matByName.mat_bank_soil) matByName.mat_bank_soil.color.set(p.soil);
        if (matByName.mat_bank_moss) matByName.mat_bank_moss.color.set(p.moss);
        if (matByName.mat_bank_wood) matByName.mat_bank_wood.color.set(p.wood);
        if (matByName.mat_bank_metal) matByName.mat_bank_metal.color.set(p.metal);
        if (matByName.mat_bank_water) matByName.mat_bank_water.color.set(p.water);
        if (matByName.mat_bank_foam) matByName.mat_bank_foam.color.set(p.foam);
        if (matByName.mat_bank_glow) {
            matByName.mat_bank_glow.color.set(g);
            setDayEmissive(matByName.mat_bank_glow, g, 0.24);
            setNightEmissive(matByName.mat_bank_glow, g, 1.55);
        }
    });

    const baseH = L.totalDepth + L.bedY;
    const foundation = markNamedPart(makeMesh(
        'bank_foundation_slab',
        makeRoundedBox(L.tileW, baseH, L.tileD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    foundation.position.set(0, -L.totalDepth + baseH * 0.5, 0);
    animGroup.add(foundation);

    const riverD = 1.0 - (L.bankEdgeZ - 0.08);
    const riverBed = markNamedPart(makeMesh(
        'riverbed_gravel_layer',
        makeRoundedBox(L.tileW, 0.056, riverD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    riverBed.position.set(0, L.bedY + 0.028, L.bankEdgeZ - 0.08 + riverD * 0.5);
    animGroup.add(riverBed);

    const bankD = L.bankEdgeZ - (-1.0) - 0.04;
    const earthH = Math.abs(L.bedY) - L.terraceThick + 0.01;
    const earthCore = markNamedPart(makeMesh(
        'bank_earth_core',
        makeRoundedBox(L.tileW, earthH, bankD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    earthCore.position.set(0, L.bedY + 0.008 + earthH * 0.5, -1.0 + bankD * 0.5);
    animGroup.add(earthCore);

    const terraceD = L.bankEdgeZ - (-1.0) - 0.02;
    const terraceMesh = markNamedPart(makeMesh(
        'bank_stone_terrace',
        makeRoundedBox(L.tileW, L.terraceThick, terraceD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    terraceMesh.position.set(0, -L.terraceThick * 0.5, -1.0 + terraceD * 0.5);
    animGroup.add(terraceMesh);

    const backTurf = markNamedPart(makeMesh(
        'bank_turf_strip_back',
        makeRoundedBox(L.tileW, 0.036, L.turfBackD, 0.014, { segments: 1, smoothness: 2.35, flatAxes: ['x'] }),
        matMoss
    ));
    backTurf.position.set(0, 0.004, -1.0 + L.turfBackD * 0.5);
    animGroup.add(backTurf);

    const wallH = Math.abs(L.bedY) - 0.02;
    const retainingWall = markNamedPart(makeMesh(
        'bank_retaining_wall',
        makeRoundedBox(L.tileW, wallH, L.wallThick, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'], taper: 0.94 }),
        matTrim
    ));
    retainingWall.position.set(0, L.bedY + 0.02 + wallH * 0.5, L.bankEdgeZ);
    animGroup.add(retainingWall);

    const midCourse = makeMesh(
        'bank_mid_course_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, 0.075, L.wallThick + 0.036, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matStone
    );
    midCourse.position.set(0, L.waterY + 0.085, L.bankEdgeZ + 0.006);
    animGroup.add(midCourse);

    const copingLedge = markNamedPart(makeMesh(
        'bank_coping_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.copingH, L.copingD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matStone
    ));
    copingLedge.position.set(0, 0.012, L.bankEdgeZ + 0.012);
    animGroup.add(copingLedge);

    const waterSpanD = 1.0 - (L.bankEdgeZ - 0.02);
    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        new THREE.BoxGeometry(L.tileW, 0.016, waterSpanD),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.waterY, L.bankEdgeZ - 0.02 + waterSpanD * 0.5);
    waterSurface.receiveShadow = false;
    animGroup.add(waterSurface);

    const shoreFoam = makeMesh(
        'water_shore_foam',
        new THREE.BoxGeometry(L.tileW, 0.008, 0.14),
        matFoam,
        false
    );
    shoreFoam.position.set(0, L.waterY + 0.011, L.bankEdgeZ + 0.14);
    shoreFoam.receiveShadow = false;
    animGroup.add(shoreFoam);

    const flagstoneSpecs = [
        [-0.58, -0.44, 0.44, 0.30, 0.02],
        [0.04, -0.46, 0.52, 0.34, -0.015],
        [0.62, -0.42, 0.40, 0.28, 0.025],
        [-0.24, -0.78, 0.42, 0.22, -0.02]
    ];
    for (let i = 0; i < flagstoneSpecs.length; i++) {
        const [fx, fz, fw, fd, rotY] = flagstoneSpecs[i];
        const flag = makeMesh(
            `bank_flagstone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.026, fd, 0.010, 1, 2.5)),
            i % 2 === 0 ? matTrim : matStone
        );
        flag.position.set(fx, 0.002, fz);
        flag.rotation.y = rotY;
        animGroup.add(flag);
    }

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.16, 0.024, 2, 2.4, 0.88));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bollard = markNamedPart(makeMesh(`bank_bollard_${tag}`, bollardGeo, matTrim));
        bollard.position.set(sgn * 0.80, 0.13, L.bankEdgeZ - 0.02);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    const pebbleSpecs = [
        [-0.72, 0.34, 0.13, 1.3, 0.55, 1.0],
        [-0.28, 0.68, 0.15, 1.2, 0.50, 1.15],
        [0.14, 0.44, 0.11, 1.1, 0.52, 0.95],
        [0.56, 0.74, 0.16, 1.35, 0.54, 1.05],
        [0.78, 0.36, 0.12, 1.15, 0.58, 0.92],
        [-0.52, 0.82, 0.10, 1.2, 0.48, 1.0]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, pz, rPeb, sx, sy, sz] = pebbleSpecs[i];
        const pGeo = makeFaceted(makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 }));
        const peb = makeMesh(`river_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matTrim : matStone);
        peb.position.set(px, L.bedY + 0.04 + rPeb * sy * 0.45, pz);
        peb.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(peb);
    }

    const crestMat = makeCanvasDecal('mat_bank_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.motifBg, primaryColor: '#E8C56B', accentColor: pal.water, transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.74, metalness: 0.08 });
    mountSurfaceDecal('bank_arena_crest', terraceMesh, crestMat, [0.42, 0.42], {
        face: '+y', surfaceOffset: 0.018, offsetUV: [0.04, 0.02], parent: animGroup
    });

    if (bankStyle === 'stepped_stone') {
        const stepCenterX = -0.18;
        const stepW = 0.72;
        const stepCount = 3;
        const stepDrop = (0.0 - (L.waterY + 0.02)) / (stepCount + 0.4);
        for (let s = 0; s < stepCount; s++) {
            const sy = -0.02 - s * stepDrop;
            const sz = L.bankEdgeZ + 0.13 + s * 0.15;
            const sh = Math.max(0.08, sy - L.bedY);
            const stepMesh = markNamedPart(makeMesh(
                `bank_step_${s + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(stepW - s * 0.03, sh, 0.16, 0.016, 2, 2.45)),
                s % 2 === 0 ? matStone : matTrim
            ));
            stepMesh.position.set(stepCenterX, L.bedY + sh * 0.5, sz);
            animGroup.add(stepMesh);
        }
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(
                `step_cheek_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11, wallH * 0.78, 0.46, 0.014, 1, 2.5)),
                matTrim
            );
            cheek.position.set(stepCenterX + sgn * (stepW * 0.5 + 0.04), L.bedY + wallH * 0.39, L.bankEdgeZ + 0.24);
            animGroup.add(cheek);
        }
        for (const [ci, cx] of [[1, 0.48], [2, -0.78]]) {
            const corbel = makeMesh(
                `wall_corbel_${ci}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18, wallH * 0.85, 0.16, 0.016, 1, 2.5, 0.82)),
                matTrim
            );
            corbel.position.set(cx, L.bedY + wallH * 0.42, L.bankEdgeZ + 0.09);
            animGroup.add(corbel);
        }
    } else if (bankStyle === 'mossy_cliff') {
        const cliffSpecs = [
            [-0.66, L.bankEdgeZ + 0.14, 0.24, 1.15, 0.85, 0.95],
            [-0.18, L.bankEdgeZ + 0.18, 0.28, 1.25, 0.78, 1.05],
            [0.34, L.bankEdgeZ + 0.15, 0.23, 1.10, 0.88, 0.92],
            [0.72, L.bankEdgeZ + 0.12, 0.21, 1.05, 0.82, 0.90],
            [-0.42, L.bankEdgeZ + 0.34, 0.17, 1.30, 0.58, 1.05]
        ];
        for (let i = 0; i < cliffSpecs.length; i++) {
            const [bx, bz, rBld, sx, sy, sz] = cliffSpecs[i];
            const bGeo = makeFaceted(makeSmoothBlob(rBld, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 71 + i * 11 }));
            const bld = markNamedPart(makeMesh(`cliff_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matStone : matTrim));
            bld.position.set(bx, L.waterY + rBld * sy * 0.45, bz);
            bld.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.08);
            animGroup.add(bld);
        }
        const mossSpecs = [[-0.58, L.bankEdgeZ + 0.06, 0.18], [0.08, L.bankEdgeZ + 0.05, 0.21], [0.58, L.bankEdgeZ + 0.04, 0.16]];
        for (let i = 0; i < mossSpecs.length; i++) {
            const [mx, mz, rMos] = mossSpecs[i];
            const mGeo = makeSmoothBlob(rMos, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.1, seed: 91 + i * 5 });
            const mossPad = makeMesh(`cliff_moss_${i + 1}`, mGeo, matMoss);
            mossPad.position.set(mx, 0.04, mz);
            animGroup.add(mossPad);
        }
        for (const [si, sx, sz] of [[1, 0.12, 0.52], [2, -0.34, 0.64]]) {
            const stepStone = makeMesh(`river_step_stone_${si}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.26, 0.03, 2, 2.3)), matStone);
            stepStone.position.set(sx, L.waterY - 0.01, sz);
            stepStone.rotation.y = (si === 1 ? 0.18 : -0.22);
            animGroup.add(stepStone);
        }
    } else {
        const pilingH = Math.abs(L.bedY) + 0.22;
        const pilingGeo = makeLatheProfile([
            [0, 0], [0.082, 0], [0.085, pilingH * 0.85], [0.072, pilingH * 0.96], [0.052, pilingH], [0, pilingH]
        ], 10);
        const pilingXs = [-0.74, -0.24, 0.26, 0.74];
        for (let i = 0; i < pilingXs.length; i++) {
            const px = pilingXs[i];
            const pil = markNamedPart(makeMesh(`quay_piling_${i + 1}`, pilingGeo, matWood));
            pil.position.set(px, L.bedY + 0.02, L.bankEdgeZ + 0.15);
            pil.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.025;
            animGroup.add(pil);

            const capBand = makeMesh(`quay_band_${i + 1}`, new THREE.TorusGeometry(0.082, 0.014, 6, 12), matMetal);
            capBand.position.set(px, 0.08, L.bankEdgeZ + 0.15);
            capBand.rotation.x = Math.PI * 0.5;
            animGroup.add(capBand);
        }
        pilingGeo.dispose();

        for (const [fi, fy] of [[1, -0.06], [2, L.waterY + 0.09]]) {
            const fender = makeMesh(
                `quay_fender_${fi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(1.74, 0.075, 0.075, 0.012, 1, 2.5)),
                matWood
            );
            fender.position.set(0, fy, L.bankEdgeZ + 0.13);
            animGroup.add(fender);
        }

        const ringGeo = new THREE.TorusGeometry(0.056, 0.013, 6, 12);
        for (const [ri, rx] of [[1, -0.49], [2, 0.51]]) {
            const plate = makeMesh(`quay_ring_plate_${ri}`, makeRoundedBox(0.11, 0.11, 0.036, 0.01, 1, 2.6), matMetal);
            plate.position.set(rx, -0.08, L.bankEdgeZ + 0.095);
            const ring = makeMesh(`quay_mooring_ring_${ri}`, ringGeo, matMetal);
            ring.position.set(rx, -0.11, L.bankEdgeZ + 0.122);
            ring.rotation.x = 0.24;
            animGroup.add(plate, ring);
        }
        ringGeo.dispose();
    }

    if (hasBrazierAndReeds) {
        const bzX = 0.56, bzZ = L.bankEdgeZ - 0.22;
        const brazierPed = markNamedPart(makeMesh('brazier_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.10, 0.32, 0.02, 2, 2.45)), matTrim));
        brazierPed.position.set(bzX, 0.04, bzZ);
        const brazierPillar = markNamedPart(makeMesh('brazier_pillar', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.42, 0.20, 0.02, 2, 2.45, 0.82)), matStone));
        brazierPillar.position.set(bzX, 0.29, bzZ);

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.09, 0], [0.16, 0.06], [0.18, 0.14], [0.14, 0.15], [0.10, 0.07], [0, 0.07]
        ], 10);
        const brazierBowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matMetal));
        brazierBowl.position.set(bzX, 0.48, bzZ);
        bowlGeo.dispose();

        const flameCore = markNamedPart(makeMesh('brazier_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.105, 0)), matGlow, false));
        flameCore.position.set(bzX, 0.66, bzZ);
        flameCore.scale.set(0.88, 1.32, 0.88);
        animGroup.add(brazierPed, brazierPillar, brazierBowl, flameCore);

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pA = [bzX + Math.cos(ang) * 0.14, 0.60, bzZ + Math.sin(ang) * 0.14];
            const pB = [bzX + Math.cos(ang) * 0.07, 0.78, bzZ + Math.sin(ang) * 0.07];
            makeStrutBetween(`brazier_rib_${k + 1}`, pA, pB, 0.014, matMetal, { parent: animGroup, embed: 0.015 });
        }

        for (const [gi, gx] of [[1, -0.58], [2, 0.48]]) {
            const runeGem = makeMesh(`shore_rune_${gi}`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false);
            runeGem.position.set(gx, L.waterY + 0.09, L.bankEdgeZ + 0.115);
            runeGem.scale.set(1.1, 1.4, 0.6);
            animGroup.add(runeGem);
        }

        const reedPositions = [[-0.72, L.bankEdgeZ + 0.16, 0.26, 0.42], [-0.46, -0.78, 0.24, 0.34], [0.34, -0.74, 0.25, 0.36]];
        for (let i = 0; i < reedPositions.length; i++) {
            const [rx, rz, rw, rh] = reedPositions[i];
            const clump = makeGroundFoliageClump(`bank_reed_clump_${i + 1}`, matReed, { blades: 6, width: rw, height: rh, tiltDeg: 18, shadow: false });
            clump.position.set(rx, i === 0 ? L.waterY - 0.02 : 0.01, rz);
            animGroup.add(clump);
        }

        const stalkSpecs = [[-0.74, L.bankEdgeZ + 0.15, 0.48, -0.08], [-0.66, L.bankEdgeZ + 0.20, 0.42, 0.09], [0.36, -0.75, 0.38, 0.06]];
        for (let i = 0; i < stalkSpecs.length; i++) {
            const [sx, sz, sh, lean] = stalkSpecs[i];
            const baseY = i < 2 ? L.waterY - 0.04 : 0.0;
            const stalkGeo = makeTaperedTube([[0, 0, 0], [lean * 0.5, sh * 0.55, 0], [lean, sh, 0]], [0.014, 0.011, 0.008], 6, 6);
            const stalk = makeMesh(`bank_cattail_stalk_${i + 1}`, stalkGeo, matMoss);
            stalk.position.set(sx, baseY, sz);
            const head = makeMesh(`bank_cattail_head_${i + 1}`, makeRoundedBox(0.036, 0.11, 0.036, 0.014, 1, 2.3), matWood);
            head.position.set(sx + lean * 0.85, baseY + sh * 0.84, sz);
            animGroup.add(stalk, head);
        }

        const lilyPts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = 0.25 + (k / 10) * (Math.PI * 2 - 0.5);
            lilyPts.push([Math.cos(ang) * 0.13, Math.sin(ang) * 0.13]);
        }
        lilyPts.push([0, 0]);
        const lilyGeo = makeBeveledExtrude(lilyPts, 0.014, 0.004, { axis: 'y', cornerRadius: 0.006 });
        for (const [li, lx, lz, lry] of [[1, 0.42, 0.46, 0.6], [2, -0.56, 0.58, -1.2]]) {
            const pad = makeMesh(`river_lilypad_${li}`, lilyGeo, matMoss);
            pad.position.set(lx, L.waterY + 0.012, lz);
            pad.rotation.y = lry;
            animGroup.add(pad);
        }
        lilyGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('bank_mount', animGroup, [0.0, 0.012, -0.46], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_bank_terrace', type: 'box', parentNode: animGroup,
        center: [0, -L.totalDepth * 0.5, -0.53], halfExtents: [1.0, L.totalDepth * 0.5, 0.47], layer: 'terrain'
    });
    addCollider({
        name: 'col_river_bed', type: 'box', parentNode: animGroup,
        center: [0, -L.totalDepth + (L.totalDepth + L.bedY + 0.056) * 0.5, 0.47],
        halfExtents: [1.0, (L.totalDepth + L.bedY + 0.056) * 0.5, 0.53], layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}