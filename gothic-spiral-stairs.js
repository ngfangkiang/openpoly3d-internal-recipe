// Asset: gothic_spiral_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked Gothic spiral staircase with clustered newel pier, corbeled wedge treads, curved lancet rear wall, and optional wrought-iron / stone balustrade + lanterns.

export const meta = {
    id: 'gothic_spiral_stairs',
    name: 'Gothic Spiral Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'stackable_stairwell'],
    sceneTags: ['gothic', 'spiral', 'stairs', 'dungeon', 'cathedral', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gothic_basalt', options: ['gothic_basalt', 'cathedral_limestone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'integer', group: 'proportion', default: 12, min: 10, max: 14, step: 2 },
        railingStyle: { type: 'select', group: 'structure', default: 'wrought_iron', options: ['wrought_iron', 'stone_balustrade', 'open_ruin'] },
        hasLanternSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Gothic Iron Spiral',
            values: { colorway: 'gothic_basalt', accentColor: '', stairHeight: 3.0, stepCount: 12, railingStyle: 'wrought_iron', hasLanternSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Ruined Low Stair',
            values: { colorway: 'gothic_basalt', accentColor: '', stairHeight: 2.6, stepCount: 10, railingStyle: 'open_ruin', hasLanternSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Cathedral Stone Tower',
            values: { colorway: 'cathedral_limestone', accentColor: '', stairHeight: 3.4, stepCount: 14, railingStyle: 'stone_balustrade', hasLanternSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', stairHeight: 3.2, stepCount: 12, railingStyle: 'wrought_iron', hasLanternSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Limestone Parapet',
            values: { colorway: 'cathedral_limestone', accentColor: '#00E5FF', stairHeight: 3.0, stepCount: 14, railingStyle: 'stone_balustrade', hasLanternSconce: false, nightMode: false }
        }
    },
    relatedAssets: [
        'gothic_lancet_arch_wall',
        'gothic_iron_portcullis_gate',
        'gothic_stone_pillar_brazier',
        'gothic_crypt_sarcophagus'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gothic_basalt', 'cathedral_limestone', 'obsidian_crypt'], 'gothic_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 14, 12);
    const railingStyle = pick(options.railingStyle, ['wrought_iron', 'stone_balustrade', 'open_ruin'], 'wrought_iron');
    const hasLanternSconce = options.hasLanternSconce !== undefined ? Boolean(options.hasLanternSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasLanternSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gothic_basalt: {
            stone: '#646C78',
            trim: '#464D58',
            tread: '#747D8A',
            iron: '#2E333B',
            brass: '#C99848',
            glass: '#8FD3F4',
            flame: '#FF9E2C'
        },
        cathedral_limestone: {
            stone: '#B9AE9A',
            trim: '#8A806E',
            tread: '#C8BFA9',
            iron: '#363A42',
            brass: '#D4A24C',
            glass: '#A4D8F0',
            flame: '#FFAD3B'
        },
        obsidian_crypt: {
            stone: '#484D59',
            trim: '#323640',
            tread: '#585F6E',
            iron: '#242830',
            brass: '#B88944',
            glass: '#7CC6EB',
            flame: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gothic_basalt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.14,
        stairH: stairHeight,
        steps: stepCount,
        rNewel: 0.21,
        rStepOuter: 0.90,
        rRail: 0.85,
        rWallInner: 0.905,
        rWallOuter: 0.988,
        stepThick: 0.088,
        railH: 0.84,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.stairH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.stairH]
    });
    const matTread = makeMat('mat_gothic_tread', 'primary_surface', {
        color: pal.tread,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'stone',
        aoYRange: [0, L.stairH]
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
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.tread,
            accentColor: pal.brass,
            transparentBg: true
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gothic_basalt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_tread) matByName.mat_gothic_tread.color.set(p.tread);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glass);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(f);
            setDayEmissive(matByName.mat_gothic_flame, f, 0.35);
            setNightEmissive(matByName.mat_gothic_flame, f, 1.65);
        }
    });

    // 1. Exact 2.000m x 2.000m Modular Base Plinth & Corner Bosses
    const baseSlab = markNamedPart(makeMesh(
        'stair_base_slab',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matStone
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const plinthProfile = [
        [0, 0.0],
        [0.935, 0.0],
        [0.935, 0.032],
        [0.905, 0.056],
        [0.885, 0.070],
        [0, 0.070]
    ];
    const basePlinthRing = markNamedPart(makeMesh('stair_base_plinth', makeLatheProfile(plinthProfile, 24), matTrim));
    basePlinthRing.position.set(0, L.baseH - 0.012, 0);
    animGroup.add(basePlinthRing);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.052, 0.24, 0.010, 1, L.smoothness));
    const cornerSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let ci = 0; ci < cornerSigns.length; ci++) {
        const [sx, sz] = cornerSigns[ci];
        const boss = makeMesh(`base_corner_boss_${ci + 1}`, bossGeo, matTrim);
        boss.position.set(sx * 0.83, L.baseH + 0.016, sz * 0.83);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    mountSurfaceDecal('base_entry_medallion', baseSlab, matMedallionDecal, [0.34, 0.34], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0.0, -0.78],
        conformToSurface: 'auto'
    });

    // 2. Central Clustered Gothic Newel Column & Capital
    const newelTopY = L.stairH + 0.04;
    const newelProfile = [
        [0, 0.0],
        [L.rNewel + 0.075, 0.0],
        [L.rNewel + 0.075, 0.08],
        [L.rNewel + 0.045, 0.14],
        [L.rNewel + 0.018, 0.20],
        [L.rNewel, 0.28],
        [L.rNewel, L.stairH * 0.48],
        [L.rNewel + 0.024, L.stairH * 0.50],
        [L.rNewel, L.stairH * 0.52],
        [L.rNewel, L.stairH - 0.28],
        [L.rNewel + 0.026, L.stairH - 0.24],
        [L.rNewel + 0.058, L.stairH - 0.12],
        [L.rNewel + 0.072, L.stairH - 0.04],
        [L.rNewel + 0.042, newelTopY],
        [0, newelTopY]
    ];
    const newelShaft = markNamedPart(makeMesh('newel_column_shaft', makeLatheProfile(newelProfile, 20), matStone));
    newelShaft.position.set(0, L.baseH - 0.02, 0);
    animGroup.add(newelShaft);

    const colonnetteGeo = makeTaperedTube(
        [[0, 0.18, 0], [0, L.stairH - 0.22, 0]],
        [0.036, 0.034],
        8,
        8
    );
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const colMesh = makeMesh(`newel_colonnette_${k + 1}`, colonnetteGeo, matTrim);
        colMesh.position.set(Math.cos(ang) * (L.rNewel - 0.008), L.baseH - 0.02, Math.sin(ang) * (L.rNewel - 0.008));
        animGroup.add(colMesh);
    }
    colonnetteGeo.dispose();

    const brassBandGeo = new THREE.TorusGeometry(L.rNewel + 0.018, 0.016, 8, 20);
    for (const [bi, by] of [[1, L.stairH * 0.50 + L.baseH - 0.02], [2, L.stairH - 0.24 + L.baseH - 0.02]]) {
        const band = makeMesh(`newel_brass_band_${bi}`, brassBandGeo, matBrass);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    brassBandGeo.dispose();

    const finialProfile = [
        [0, 0.0],
        [0.14, 0.0],
        [0.12, 0.06],
        [0.065, 0.14],
        [0.088, 0.20],
        [0.042, 0.30],
        [0.012, 0.39],
        [0, 0.42]
    ];
    const newelFinial = markNamedPart(makeMesh('newel_finial_spire', makeLatheProfile(finialProfile, 12), matTrim));
    newelFinial.position.set(0, L.baseH - 0.02 + newelTopY - 0.02, 0);
    animGroup.add(newelFinial);

    // 3. Helical Corbeled Stone Wedge Steps (Full 360-degree turn from +Z to +Z)
    const riseTotal = L.stairH - L.baseH;
    const stepRise = riseTotal / L.steps;
    const stepDeltaAng = (Math.PI * 2.0) / L.steps;
    const wedgeHalfAng = stepDeltaAng * 0.58;
    const rWedgeIn = L.rNewel - 0.045;
    const rWedgeOut = L.rStepOuter;

    const wedgePts = [
        [rWedgeIn * Math.cos(-wedgeHalfAng), rWedgeIn * Math.sin(-wedgeHalfAng)],
        [rWedgeOut * Math.cos(-wedgeHalfAng), rWedgeOut * Math.sin(-wedgeHalfAng)],
        [rWedgeOut * Math.cos(-wedgeHalfAng * 0.35), rWedgeOut * Math.sin(-wedgeHalfAng * 0.35)],
        [rWedgeOut * Math.cos(wedgeHalfAng * 0.35), rWedgeOut * Math.sin(wedgeHalfAng * 0.35)],
        [rWedgeOut * Math.cos(wedgeHalfAng), rWedgeOut * Math.sin(wedgeHalfAng)],
        [rWedgeIn * Math.cos(wedgeHalfAng), rWedgeIn * Math.sin(wedgeHalfAng)]
    ];
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.stepThick, 0.010, {
        axis: 'z',
        cornerRadius: 0.012,
        bevelSegments: 2
    }));

    const corbelPts = [
        [rWedgeIn, 0.0],
        [rWedgeOut - 0.08, 0.0],
        [rWedgeOut - 0.14, -0.05],
        [rWedgeIn + 0.14, -0.10],
        [rWedgeIn, -0.16]
    ];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.075, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 });

    const nosingGeo = makeRoundedBox(rWedgeOut - rWedgeIn - 0.04, 0.022, 0.028, 0.005, 1, 2.5);

    const railPoints = [];
    const stepAnchors = [];

    for (let i = 0; i < L.steps; i++) {
        const ang = (Math.PI * 0.5) - (i * stepDeltaAng);
        const topY = L.baseH + (i + 1) * stepRise;
        const stepGrp = makeGroup(`stair_step_group_${i + 1}`);
        stepGrp.position.set(0, topY - L.stepThick * 0.5, 0);
        stepGrp.rotation.y = ang;
        animGroup.add(stepGrp);

        const tread = makeMesh(`stair_tread_${i + 1}`, wedgeGeo, matTread);
        tread.rotation.x = -Math.PI * 0.5;
        tread.rotation.z = (rand() - 0.5) * 0.012;
        stepGrp.add(tread);
        if (i === 0 || i === L.steps - 1) markNamedPart(tread);

        const corbel = makeMesh(`stair_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(0, -L.stepThick * 0.44, 0);
        stepGrp.add(corbel);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matIron);
        nosing.position.set((rWedgeIn + rWedgeOut) * 0.5, L.stepThick * 0.5 - 0.006, (rWedgeOut * Math.sin(wedgeHalfAng)) * 0.52);
        nosing.rotation.y = -wedgeHalfAng * 0.45;
        stepGrp.add(nosing);

        const worldCos = Math.cos(ang);
        const worldSin = Math.sin(ang);
        const rx = worldCos * L.rRail;
        const rz = -worldSin * L.rRail;
        railPoints.push([rx, topY + L.railH, rz]);
        stepAnchors.push({ i, ang, rx, rz, topY });
    }
    wedgeGeo.dispose();
    corbelGeo.dispose();
    nosingGeo.dispose();

    // 4. Curved Gothic Rear Stairwell Wall Arc + Pointed Lancet Alcove (Back-3/4 Polish, |x|,|z| <= 0.992)
    const wallSegs = 6;
    const wallStartDeg = 122;
    const wallEndDeg = 258;
    const wallSpanRad = THREE.MathUtils.degToRad(wallEndDeg - wallStartDeg);
    const segSpanRad = wallSpanRad / wallSegs;
    const wallH = L.stairH - L.baseH;

    for (let s = 0; s < wallSegs; s++) {
        const a0 = THREE.MathUtils.degToRad(wallStartDeg) + s * segSpanRad;
        const a1 = a0 + segSpanRad + 0.015;
        const arcPts = [
            [L.rWallInner * Math.cos(a0), L.rWallInner * Math.sin(a0)],
            [L.rWallOuter * Math.cos(a0), L.rWallOuter * Math.sin(a0)],
            [L.rWallOuter * Math.cos((a0 + a1) * 0.5), L.rWallOuter * Math.sin((a0 + a1) * 0.5)],
            [L.rWallOuter * Math.cos(a1), L.rWallOuter * Math.sin(a1)],
            [L.rWallInner * Math.cos(a1), L.rWallInner * Math.sin(a1)]
        ];
        const segGeo = makeBeveledExtrude(arcPts, wallH, 0.008, { axis: 'z', bevelSegments: 1 });
        const segMesh = makeMesh(`gothic_wall_arc_${s + 1}`, segGeo, matStone);
        segMesh.rotation.x = -Math.PI * 0.5;
        segMesh.position.set(0, L.baseH + wallH * 0.5 - 0.01, 0);
        animGroup.add(segMesh);
        if (s === 2) markNamedPart(segMesh);
        segGeo.dispose();

        const midA = (a0 + a1) * 0.5;
        const ribR = L.rWallOuter - 0.018;
        if (s === 0 || s === 3 || s === wallSegs - 1) {
            const buttress = makeMesh(
                `gothic_wall_buttress_${s + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11, wallH + 0.06, 0.085, 0.010, 1, L.smoothness)),
                matTrim
            );
            buttress.position.set(Math.cos(midA) * ribR, L.baseH + wallH * 0.5, -Math.sin(midA) * ribR);
            buttress.rotation.y = midA + Math.PI * 0.5;
            animGroup.add(buttress);
        }
    }

    // Curved top cornice coping over rear wall arc
    const copingPts = [];
    for (let c = 0; c <= 12; c++) {
        const a = THREE.MathUtils.degToRad(wallStartDeg - 2) + (c / 12) * THREE.MathUtils.degToRad(wallEndDeg - wallStartDeg + 4);
        copingPts.push([Math.cos(a) * ((L.rWallInner + L.rWallOuter) * 0.5), L.stairH + 0.03, -Math.sin(a) * ((L.rWallInner + L.rWallOuter) * 0.5)]);
    }
    const wallCoping = markNamedPart(makeMesh(
        'gothic_wall_cornice',
        makeTaperedTube(copingPts, 0.068, 16, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }),
        matTrim
    ));
    animGroup.add(wallCoping);

    // Pointed Gothic Lancet Window Relief on Rear Wall Exterior (-Z / -X back face)
    const lancetAng = THREE.MathUtils.degToRad(190);
    const lancetGrp = makeGroup('gothic_lancet_arch_frame');
    lancetGrp.position.set(
        Math.cos(lancetAng) * (L.rWallOuter - 0.012),
        L.baseH + wallH * 0.52,
        -Math.sin(lancetAng) * (L.rWallOuter - 0.012)
    );
    lancetGrp.rotation.y = lancetAng + Math.PI * 0.5;
    animGroup.add(lancetGrp);

    const lancetOuterPts = [
        [-0.22, -0.46], [0.22, -0.46], [0.22, 0.14], [0.13, 0.34], [0.0, 0.48], [-0.13, 0.34], [-0.22, 0.14]
    ];
    const lancetHolePts = [
        [-0.14, -0.38], [0.14, -0.38], [0.14, 0.12], [0.08, 0.27], [0.0, 0.36], [-0.08, 0.27], [-0.14, 0.12]
    ];
    const lancetFrame = markNamedPart(makeMesh(
        'gothic_lancet_surround',
        bakeConvexEdgeHighlight(makeBeveledExtrude(lancetOuterPts, 0.065, 0.010, { axis: 'z', holes: [lancetHolePts], bevelSegments: 2 })),
        matTrim
    ));
    lancetGrp.add(lancetFrame);

    const lancetBacking = makeMesh(
        'gothic_lancet_glass',
        makeBeveledExtrude(lancetHolePts, 0.022, 0.004, { axis: 'z', bevelSegments: 1 }),
        matGlass
    );
    lancetBacking.position.set(0, 0, -0.008);
    lancetGrp.add(lancetBacking);

    const mullionV = makeMesh('gothic_lancet_mullion_v', makeRoundedBox(0.026, 0.72, 0.036, 0.004, 1, 2.5), matIron);
    mullionV.position.set(0, -0.04, 0.008);
    const mullionH = makeMesh('gothic_lancet_mullion_h', makeRoundedBox(0.28, 0.026, 0.036, 0.004, 1, 2.5), matIron);
    mullionH.position.set(0, 0.06, 0.008);
    lancetGrp.add(mullionV, mullionH);

    // 5. Structure-Driven Railing / Balustrade / Ruin Details
    if (railingStyle === 'wrought_iron') {
        const handrail = markNamedPart(makeMesh(
            'iron_helical_handrail',
            makeTaperedTube(railPoints, 0.028, 36, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }),
            matIron
        ));
        animGroup.add(handrail);

        const balProfile = [
            [0, 0.0],
            [0.024, 0.0],
            [0.015, 0.08],
            [0.013, 0.36],
            [0.025, 0.44],
            [0.013, 0.52],
            [0.014, L.railH + 0.02],
            [0, L.railH + 0.02]
        ];
        const balGeo = makeLatheProfile(balProfile, 8);
        const quatrefoilPts = [
            [0, 0.065], [0.048, 0.0], [0, -0.065], [-0.048, 0.0]
        ];
        const ornamentGeo = makeBeveledExtrude(quatrefoilPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });

        for (let i = 0; i < stepAnchors.length; i++) {
            const a = stepAnchors[i];
            const bal = makeMesh(`iron_baluster_${i + 1}`, balGeo, matIron);
            bal.position.set(a.rx, a.topY - 0.02, a.rz);
            animGroup.add(bal);
            if (i === 0) markNamedPart(bal);

            if (i % 2 === 0) {
                const orn = makeMesh(`iron_scroll_ornament_${i + 1}`, ornamentGeo, matBrass);
                orn.position.set(a.rx, a.topY + L.railH * 0.50, a.rz);
                orn.rotation.y = a.ang + Math.PI * 0.5;
                animGroup.add(orn);
            }
        }
        balGeo.dispose();
        ornamentGeo.dispose();

        // Entry & Exit Gothic Newel Posts with Spear Finials
        const postProfile = [
            [0, 0.0],
            [0.056, 0.0],
            [0.044, 0.12],
            [0.036, L.railH + 0.08],
            [0.052, L.railH + 0.14],
            [0.024, L.railH + 0.24],
            [0, L.railH + 0.30]
        ];
        const postGeo = makeLatheProfile(postProfile, 10);
        const firstAnchor = stepAnchors[0];
        const lastAnchor = stepAnchors[stepAnchors.length - 1];
        const postStart = markNamedPart(makeMesh('iron_entry_post', postGeo, matIron));
        postStart.position.set(firstAnchor.rx, firstAnchor.topY - 0.03, firstAnchor.rz);
        const postEnd = makeMesh('iron_top_post', postGeo, matIron);
        postEnd.position.set(lastAnchor.rx, lastAnchor.topY - 0.03, lastAnchor.rz);
        animGroup.add(postStart, postEnd);
        postGeo.dispose();
    } else if (railingStyle === 'stone_balustrade') {
        const stoneRail = markNamedPart(makeMesh(
            'stone_helical_coping',
            makeTaperedTube(railPoints, 0.052, 32, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }),
            matTrim
        ));
        animGroup.add(stoneRail);

        const parapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.railH + 0.02, 0.28, 0.010, 1, L.smoothness));
        for (let i = 0; i < stepAnchors.length; i++) {
            const a = stepAnchors[i];
            const block = makeMesh(`stone_parapet_${i + 1}`, parapetGeo, matStone);
            block.position.set(a.rx, a.topY + L.railH * 0.5 - 0.02, a.rz);
            block.rotation.y = a.ang;
            animGroup.add(block);
            if (i === 0) markNamedPart(block);
        }
        parapetGeo.dispose();

        const pinnacleProfile = [
            [0, 0.0],
            [0.085, 0.0],
            [0.072, 0.12],
            [0.045, 0.26],
            [0.012, 0.38],
            [0, 0.42]
        ];
        const pinGeo = makeLatheProfile(pinnacleProfile, 8);
        const firstA = stepAnchors[0];
        const entryPin = markNamedPart(makeMesh('stone_entry_pinnacle', pinGeo, matTrim));
        entryPin.position.set(firstA.rx, firstA.topY + L.railH - 0.02, firstA.rz);
        animGroup.add(entryPin);
        pinGeo.dispose();
    } else {
        // open_ruin: weathered fallen masonry blocks + forged tie-ring on central column
        const rubbleDefs = [
            [-0.72, L.baseH + 0.05, 0.72, 0.22, 0.12, 0.18, 0.4],
            [0.74, L.baseH + 0.04, 0.68, 0.18, 0.10, 0.15, -0.6],
            [0.72, L.baseH + 0.05, -0.68, 0.20, 0.11, 0.16, 0.8]
        ];
        for (let r = 0; r < rubbleDefs.length; r++) {
            const [rx, ry, rz, rw, rh, rd, rotY] = rubbleDefs[r];
            const rock = makeMesh(`ruin_masonry_block_${r + 1}`, makeFaceted(makeRoundedBox(rw, rh, rd, 0.014, 1, 2.2)), matTrim);
            rock.position.set(rx, ry, rz);
            rock.rotation.set(0.06, rotY, -0.05);
            animGroup.add(rock);
            if (r === 0) markNamedPart(rock);
        }
        const tieRing = markNamedPart(makeMesh('ruin_iron_tie_ring', new THREE.TorusGeometry(0.062, 0.013, 6, 12), matIron));
        tieRing.position.set(0, L.stairH * 0.42, L.rNewel + 0.045);
        animGroup.add(tieRing);
    }

    // 6. Optional Gothic Iron Wall Lantern Sconces (Central Column + Upper Wall)
    if (hasLanternSconce) {
        const buildGothicLantern = (prefix, pos, rotY) => {
            const grp = makeGroup(`${prefix}_group`);
            grp.position.set(pos[0], pos[1], pos[2]);
            grp.rotation.y = rotY;
            animGroup.add(grp);

            const plate = makeMesh(`${prefix}_plate`, makeRoundedBox(0.085, 0.20, 0.028, 0.006, 1, 2.5), matIron);
            plate.position.set(0, 0, 0);
            grp.add(plate);

            const armPts = [[0, 0.05, 0.0], [0, 0.09, 0.11], [0, 0.04, 0.19]];
            const arm = makeMesh(`${prefix}_bracket_arm`, makeTaperedTube(armPts, [0.014, 0.012], 10, 6), matIron);
            grp.add(arm);

            makeStrutBetween(`${prefix}_bracket_brace`, [0, -0.06, 0.005], [0, 0.075, 0.13], 0.010, matIron, { parent: grp, embed: 0.01 });

            const hoodProfile = [
                [0, 0.0], [0.078, 0.0], [0.064, 0.045], [0.025, 0.095], [0, 0.125]
            ];
            const hood = makeMesh(`${prefix}_hood`, makeLatheProfile(hoodProfile, 6), matIron);
            hood.position.set(0, -0.03, 0.19);
            grp.add(hood);

            const cup = makeMesh(`${prefix}_base_cup`, makeLatheProfile([[0, 0], [0.056, 0], [0.066, 0.028], [0, 0.028]], 6), matBrass);
            cup.position.set(0, -0.175, 0.19);
            grp.add(cup);

            const glassBody = makeMesh(`${prefix}_glass`, makeLatheProfile([[0, 0], [0.054, 0], [0.062, 0.125], [0, 0.125]], 6), matGlass, false);
            glassBody.position.set(0, -0.15, 0.19);
            grp.add(glassBody);

            const flame = makeMesh(`${prefix}_flame_core`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false);
            flame.position.set(0, -0.09, 0.19);
            grp.add(flame);

            return markNamedPart(plate);
        };

        buildGothicLantern('newel_lantern', [0, L.stairH * 0.56, L.rNewel - 0.008], 0);
        const upperWallAng = THREE.MathUtils.degToRad(148);
        buildGothicLantern(
            'wall_lantern',
            [Math.cos(upperWallAng) * (L.rWallInner + 0.008), L.stairH * 0.72, -Math.sin(upperWallAng) * (L.rWallInner + 0.008)],
            upperWallAng - Math.PI * 0.5
        );
    }

    // 7. Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.stairH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.baseH, 0.94], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_base_plinth',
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
        center: [0, L.stairH * 0.5, 0],
        radius: L.rNewel + 0.04,
        height: L.stairH,
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_envelope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + (L.stairH - L.baseH) * 0.5, 0],
        halfExtents: [0.96, (L.stairH - L.baseH) * 0.5, 0.96],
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