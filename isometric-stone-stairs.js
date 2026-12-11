// Asset: isometric_stone_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked modular isometric stone staircase with sculpted bullnose treads,
// recessed rear archway grate, swappable parapet/iron-rail/ruin balustrades, and asymmetric corner braziers.

export const meta = {
    id: 'isometric_stone_stairs',
    name: 'Isometric Stone Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'isometric_diorama'],
    sceneTags: ['dungeon', 'stairs', 'stone', 'isometric', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_temple', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'stone_parapet', options: ['stone_parapet', 'iron_rail', 'open_ruin'] },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Parapet Stairs',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'stone_parapet', hasCornerBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ruin Steps',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.0, stepCount: 4, balustradeStyle: 'open_ruin', hasCornerBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Temple Ascent',
            values: { colorway: 'sandstone_temple', accentColor: '', stairHeight: 2.0, stepCount: 8, balustradeStyle: 'stone_parapet', hasCornerBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Iron Rail Night',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'iron_rail', hasCornerBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Iron-Rail Steps',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stairHeight: 1.75, stepCount: 7, balustradeStyle: 'iron_rail', hasCornerBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_landing_2m', 'dungeon_archway_wall_2m', 'dungeon_brazier_pillar', 'dungeon_corner_balustrade_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_temple', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const balustradeStyle = pick(options.balustradeStyle, ['stone_parapet', 'iron_rail', 'open_ruin'], 'stone_parapet');
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, balustradeStyle, hasCornerBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#737C8A',
            trim: '#4F5764',
            tread: '#858E9C',
            iron: '#343B45',
            brass: '#C99B49',
            accent: '#546657',
            flame: '#FF9E2C'
        },
        sandstone_temple: {
            stone: '#C6A97D',
            trim: '#917651',
            tread: '#D4BC96',
            iron: '#3B3E46',
            brass: '#D8A94E',
            accent: '#8B5A3C',
            flame: '#FF9E2C'
        },
        mossy_ruin: {
            stone: '#66756A',
            trim: '#465249',
            tread: '#78887C',
            iron: '#2E353C',
            brass: '#B8934A',
            accent: '#4F8A47',
            flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const baseH = 0.14;
    const landingD = 0.44;
    const apronD = 0.12;
    const runD = 2.0 - landingD - apronD;
    const cheekW = 0.22;
    const innerW = 2.0 - cheekW * 2;
    const stepRun = runD / stepCount;
    const stepRise = (stairHeight - baseH) / stepCount;
    const slopeAngle = Math.atan2(stairHeight - baseH, runD);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        baseH,
        landingD,
        apronD,
        runD,
        cheekW,
        innerW,
        stepCount,
        stepRun,
        stepRise,
        treadH: 0.068,
        parapetH: 0.56,
        newelW: 0.20,
        newelH: 0.68,
        railH: 0.64,
        slopeAngle,
        rBrazier: 0.115,
        rRail: 0.022,
        rPicket: 0.013,
        rFlame: 0.062
    });

    const aoMaxY = L.stairH + L.newelH + 0.35;
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, aoMaxY],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, aoMaxY],
        weathering: roleProfile.weatheringPreset
    });
    const matTread = makeMat('mat_stair_tread', 'stone_mineral', {
        color: pal.tread,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, aoMaxY],
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_stair_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_stair_accent', 'primary_surface', {
        color: pal.accent,
        roughness: 0.82,
        metalness: 0.02,
        aoYRange: [0, aoMaxY]
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_stair_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 48, 56, 0.72)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(210, 178, 118, 0.65)';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const r0 = k % 2 === 0 ? rOuter * 0.24 : rOuter * 0.42;
            const r1 = rOuter * 0.72;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(218, 184, 112, 0.55)';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.18, cy);
        ctx.lineTo(cx, cy + rOuter * 0.22);
        ctx.lineTo(cx - rOuter * 0.18, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.76,
        metalness: 0.08,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_accent) matByName.mat_stair_accent.color.set(p.accent);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.30);
            setNightEmissive(matByName.mat_stair_flame, f, 1.65);
        }
        if (matByName.mat_stair_rune_decal) {
            setDayEmissive(matByName.mat_stair_rune_decal, f, 0.0);
            setNightEmissive(matByName.mat_stair_rune_decal, f, 0.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'stair_foundation_slab',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const apronSlab = markNamedPart(makeMesh(
        'stair_entry_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02, 0.036, L.apronD + 0.02, 0.010, 2, 2.4)),
        matTread
    ));
    apronSlab.position.set(0, L.baseH + 0.010, 1.0 - L.apronD * 0.5 - 0.012);
    animGroup.add(apronSlab);

    const zStart = 1.0 - L.apronD;
    for (let i = 0; i < L.stepCount; i++) {
        const zFront = zStart - i * L.stepRun;
        const zBack = zFront - L.stepRun;
        const zMid = (zFront + zBack) * 0.5;
        const topY = L.baseH + (i + 1) * L.stepRise;
        const riserH = Math.max(0.08, topY - L.treadH - L.baseH + 0.020);

        const riser = makeMesh(
            `stair_riser_${i + 1}`,
            makeRoundedBox(L.innerW - 0.016, riserH, L.stepRun - 0.008, 0.008, 1, 2.5),
            matStone
        );
        riser.position.set(0, L.baseH - 0.014 + riserH * 0.5, zMid);
        animGroup.add(riser);

        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.innerW + 0.018,
            L.treadH,
            L.stepRun + 0.030,
            0.014,
            2,
            2.4
        ));
        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread));
        tread.position.set(0, topY - L.treadH * 0.5, zMid + 0.009);
        tread.rotation.z = (rand() - 0.5) * 0.014;
        tread.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(tread);
        treadGeo.dispose();
    }

    const landingCoreH = Math.max(0.16, L.stairH - L.treadH - L.baseH + 0.020);
    const landingCore = markNamedPart(makeMesh(
        'stair_landing_core',
        makeRoundedBox(L.innerW - 0.016, landingCoreH, L.landingD - 0.018, 0.010, 1, 2.5),
        matStone
    ));
    landingCore.position.set(0, L.baseH - 0.014 + landingCoreH * 0.5, -1.0 + L.landingD * 0.5 + 0.006);
    animGroup.add(landingCore);

    const landingTop = markNamedPart(makeMesh(
        'stair_landing_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018, L.treadH, L.landingD + 0.010, 0.014, 2, 2.4)),
        matTread
    ));
    landingTop.position.set(0, L.stairH - L.treadH * 0.5, -1.0 + L.landingD * 0.5);
    animGroup.add(landingTop);

    mountSurfaceDecal('landing_rune_medallion', landingTop, matRuneDecal, [0.34, 0.34], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const stringerProfile = [
        [0.92, L.baseH - 0.012],
        [0.92, L.baseH + L.stepRise * 0.72],
        [-1.0 + L.landingD, L.stairH + 0.018],
        [-0.992, L.stairH + 0.018],
        [-0.992, L.baseH - 0.012]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        stringerProfile,
        L.cheekW - 0.022,
        0.007,
        { axis: 'x', cornerRadius: 0.010, bevelSegments: 2 }
    ));

    const cheekBaseH = 0.16;
    const cheekBaseGeo = makeRoundedBox(L.cheekW, cheekBaseH, L.tileD - 0.012, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const rearCheekPierH = Math.max(0.18, L.stairH - L.baseH - cheekBaseH + 0.02);
    const rearCheekPierGeo = makeRoundedBox(L.cheekW, rearCheekPierH, L.landingD - 0.016, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xCheek = sgn * (1.0 - L.cheekW * 0.5);

        const cheekBase = markNamedPart(makeMesh(`stair_cheek_base_${tag}`, cheekBaseGeo, matTrim));
        cheekBase.position.set(xCheek, L.baseH + cheekBaseH * 0.5 - 0.008, 0);
        animGroup.add(cheekBase);

        const rearPier = makeMesh(`stair_rear_pier_${tag}`, rearCheekPierGeo, matStone);
        rearPier.position.set(xCheek, L.baseH + cheekBaseH + rearCheekPierH * 0.5 - 0.016, -1.0 + L.landingD * 0.5);
        animGroup.add(rearPier);

        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matStone));
        stringer.position.set(xCheek, 0, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();
    cheekBaseGeo.dispose();
    rearCheekPierGeo.dispose();

    const alcoveW = Math.min(1.18, L.innerW - 0.24);
    const alcoveH = Math.max(0.56, L.stairH - L.baseH - 0.22);
    const rearAlcove = markNamedPart(makeMesh(
        'rear_understair_alcove',
        makeRecessedPanel(alcoveW, alcoveH, 0.22, 0.085, 0.16, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, L.baseH + alcoveH * 0.5 + 0.02, -0.89);
    rearAlcove.userData.aoOccluder = false;
    animGroup.add(rearAlcove);

    const rearKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.10], [0.10, 0.10], [0.068, -0.10], [-0.068, -0.10]],
        0.055,
        0.008,
        { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_alcove_keystone', rearKeystoneGeo, matTread));
    rearKeystone.position.set(0, L.baseH + alcoveH + 0.04, -0.975);
    animGroup.add(rearKeystone);
    rearKeystoneGeo.dispose();

    const grateBarGeo = new THREE.CylinderGeometry(0.013, 0.013, alcoveH - 0.10, 6);
    for (let g = -2; g <= 2; g++) {
        const bar = makeMesh(`rear_grate_bar_${g + 3}`, grateBarGeo, matIron);
        bar.position.set(g * (alcoveW - 0.24) * 0.22, L.baseH + alcoveH * 0.5 + 0.02, -0.93);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const grateCross = makeMesh('rear_grate_crossbar', makeRoundedBox(alcoveW - 0.12, 0.032, 0.034, 0.006, 1, 2.5), matIron);
    grateCross.position.set(0, L.baseH + alcoveH * 0.5 + 0.02, -0.93);
    animGroup.add(grateCross);

    const quoinGeo = makeRoundedBox(0.18, 0.11, 0.032, 0.008, 1, 2.4);
    const quoinCoords = [
        [-0.86, L.baseH + 0.14, 0.988],
        [0.86, L.baseH + 0.14, 0.988],
        [-0.86, L.stairH - 0.22, -0.988],
        [0.86, L.stairH - 0.22, -0.988]
    ];
    for (let q = 0; q < quoinCoords.length; q++) {
        const quoin = makeMesh(`stair_quoin_${q + 1}`, quoinGeo, matTread);
        quoin.position.set(quoinCoords[q][0], quoinCoords[q][1], quoinCoords[q][2]);
        animGroup.add(quoin);
    }
    quoinGeo.dispose();

    const newelX = 1.0 - L.cheekW * 0.5;
    const zFrontPost = 0.85;
    const zRearPost = -0.84;
    const yFrontBase = L.baseH + L.stepRise * 0.45;
    const yRearBase = L.stairH;
    let brazierTopFrontL = yFrontBase + L.newelH;
    let brazierTopRearR = yRearBase + L.newelH;

    if (balustradeStyle === 'stone_parapet') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW - 0.012, L.newelH, L.newelW - 0.012, 0.014, 2, 2.4));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.004, 0.068, L.newelW + 0.004, 0.014, 2, 2.5));
        const parapetProfile = [
            [zFrontPost - 0.06, yFrontBase + 0.02],
            [zFrontPost - 0.06, yFrontBase + L.parapetH],
            [-1.0 + L.landingD + 0.02, L.stairH + L.parapetH],
            [zRearPost + 0.06, L.stairH + L.parapetH],
            [zRearPost + 0.06, L.stairH - 0.02],
            [-1.0 + L.landingD + 0.02, L.stairH - 0.02]
        ];
        const parapetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            parapetProfile,
            0.125,
            0.008,
            { axis: 'x', cornerRadius: 0.010, bevelSegments: 2 }
        ));
        const copingLen = Math.hypot(L.runD - 0.08, L.stairH - yFrontBase);
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168, 0.056, copingLen + 0.04, 0.012, 2, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xPos = sgn * newelX;

            const frontPost = markNamedPart(makeMesh(`parapet_newel_front_${tag}`, postGeo, matTrim));
            frontPost.position.set(xPos, yFrontBase + L.newelH * 0.5 - 0.02, zFrontPost);
            animGroup.add(frontPost);

            const frontCap = makeMesh(`parapet_cap_front_${tag}`, capGeo, matTread);
            frontCap.position.set(xPos, yFrontBase + L.newelH + 0.008, zFrontPost);
            animGroup.add(frontCap);

            const rearPost = markNamedPart(makeMesh(`parapet_newel_rear_${tag}`, postGeo, matTrim));
            rearPost.position.set(xPos, yRearBase + L.newelH * 0.5 - 0.02, zRearPost);
            animGroup.add(rearPost);

            const rearCap = makeMesh(`parapet_cap_rear_${tag}`, capGeo, matTread);
            rearCap.position.set(xPos, yRearBase + L.newelH + 0.008, zRearPost);
            animGroup.add(rearCap);

            const parapetWall = markNamedPart(makeMesh(`parapet_wall_${tag}`, parapetGeo, matStone));
            parapetWall.position.set(xPos, 0, 0);
            animGroup.add(parapetWall);

            const coping = makeMesh(`parapet_coping_${tag}`, copingGeo, matTread);
            coping.position.set(
                xPos,
                (yFrontBase + L.stairH) * 0.5 + L.parapetH + 0.016,
                (zFrontPost - 0.06 + (-1.0 + L.landingD + 0.02)) * 0.5
            );
            coping.rotation.x = L.slopeAngle;
            animGroup.add(coping);
        }
        postGeo.dispose();
        capGeo.dispose();
        parapetGeo.dispose();
        copingGeo.dispose();

        brazierTopFrontL = yFrontBase + L.newelH + 0.036;
        brazierTopRearR = yRearBase + L.newelH + 0.036;
    } else if (balustradeStyle === 'iron_rail') {
        const plinthH = 0.24;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW - 0.016, plinthH, L.newelW - 0.016, 0.012, 2, 2.4));
        const finialGeo = makeLatheProfile([
            [0.0, 0.0], [0.032, 0.0], [0.034, 0.024], [0.018, 0.052], [0.028, 0.088], [0.0, 0.135]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xPos = sgn * newelX;

            const frontPlinth = markNamedPart(makeMesh(`rail_plinth_front_${tag}`, plinthGeo, matTrim));
            frontPlinth.position.set(xPos, yFrontBase + plinthH * 0.5 - 0.02, zFrontPost);
            animGroup.add(frontPlinth);

            const rearPlinth = markNamedPart(makeMesh(`rail_plinth_rear_${tag}`, plinthGeo, matTrim));
            rearPlinth.position.set(xPos, yRearBase + plinthH * 0.5 - 0.02, zRearPost);
            animGroup.add(rearPlinth);

            const pFrontBot = [xPos, yFrontBase + plinthH - 0.03, zFrontPost];
            const pFrontTop = [xPos, yFrontBase + L.railH, zFrontPost];
            const pBreakTop = [xPos, L.stairH + L.railH, -1.0 + L.landingD];
            const pRearBot = [xPos, yRearBase + plinthH - 0.03, zRearPost];
            const pRearTop = [xPos, yRearBase + L.railH, zRearPost];

            makeStrutBetween(`iron_post_front_${tag}`, pFrontBot, pFrontTop, 0.024, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`iron_post_rear_${tag}`, pRearBot, pRearTop, 0.024, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`iron_handrail_slope_${tag}`, pFrontTop, pBreakTop, L.rRail, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`iron_handrail_landing_${tag}`, pBreakTop, pRearTop, L.rRail, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });

            const pFrontLow = [xPos, yFrontBase + 0.24, zFrontPost];
            const pBreakLow = [xPos, L.stairH + 0.24, -1.0 + L.landingD];
            const pRearLow = [xPos, yRearBase + 0.24, zRearPost];
            makeStrutBetween(`iron_subrail_slope_${tag}`, pFrontLow, pBreakLow, 0.014, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`iron_subrail_landing_${tag}`, pBreakLow, pRearLow, 0.014, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });

            const skipFrontFinial = hasCornerBraziers && sgn > 0;
            const skipRearFinial = hasCornerBraziers && sgn < 0;
            if (!skipFrontFinial) {
                const finF = makeMesh(`iron_finial_front_${tag}`, finialGeo, matBrass);
                finF.position.set(xPos, yFrontBase + L.railH - 0.008, zFrontPost);
                animGroup.add(finF);
            }
            if (!skipRearFinial) {
                const finR = makeMesh(`iron_finial_rear_${tag}`, finialGeo, matBrass);
                finR.position.set(xPos, yRearBase + L.railH - 0.008, zRearPost);
                animGroup.add(finR);
            }

            const picketCount = 4;
            for (let p = 1; p <= picketCount; p++) {
                const t = p / (picketCount + 1);
                const pz = zFrontPost + ((-1.0 + L.landingD) - zFrontPost) * t;
                const pyBase = yFrontBase + (L.stairH - yFrontBase) * t;
                makeStrutBetween(
                    `iron_picket_${tag}_${p}`,
                    [xPos, pyBase + 0.01, pz],
                    [xPos, pyBase + L.railH, pz],
                    L.rPicket,
                    matIron,
                    { embed: 0.016, radialSeg: 6, parent: animGroup }
                );
            }
        }
        plinthGeo.dispose();
        finialGeo.dispose();

        brazierTopFrontL = yFrontBase + L.railH - 0.012;
        brazierTopRearR = yRearBase + L.railH - 0.012;
    } else {
        const bollardH = 0.34;
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW - 0.020, bollardH, L.newelW - 0.020, 0.016, 2, 2.3));
        for (const [tag, xPos, yBase, zPos, tiltZ] of [
            ['front_l', newelX, yFrontBase, zFrontPost, 0.04],
            ['rear_r', -newelX, yRearBase, zRearPost, -0.03]
        ]) {
            const bollard = markNamedPart(makeMesh(`ruin_bollard_${tag}`, bollardGeo, matTrim));
            bollard.position.set(xPos, yBase + bollardH * 0.5 - 0.025, zPos);
            bollard.rotation.z = tiltZ;
            animGroup.add(bollard);
        }
        bollardGeo.dispose();

        const rubbleSpecs = [
            [-newelX + 0.01, yFrontBase + 0.03, zFrontPost - 0.04, 0.078, 1.2, 0.68, 0.95],
            [newelX - 0.02, L.stairH + 0.02, zRearPost + 0.05, 0.072, 1.05, 0.62, 1.15],
            [-newelX + 0.04, L.baseH + L.stepRise * 2.1, 0.28, 0.062, 1.1, 0.55, 0.85],
            [newelX - 0.03, L.baseH + L.stepRise * 3.0, -0.14, 0.068, 0.95, 0.58, 1.1]
        ];
        for (let r = 0; r < rubbleSpecs.length; r++) {
            const rs = rubbleSpecs[r];
            const rockGeo = makeFaceted(makeSmoothBlob(rs[3], {
                wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.2,
                scaleX: rs[4], scaleY: rs[5], scaleZ: rs[6], seed: 101 + r * 17
            }));
            const rock = makeMesh(`ruin_rubble_${r + 1}`, rockGeo, r % 2 === 0 ? matAccent : matTrim);
            rock.position.set(rs[0], rs[1], rs[2]);
            rock.rotation.y = rand() * Math.PI;
            animGroup.add(rock);
            rockGeo.dispose();
        }

        brazierTopFrontL = yFrontBase + bollardH - 0.030;
        brazierTopRearR = yRearBase + bollardH - 0.030;
    }

    if (hasCornerBraziers) {
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.056, 0.0],
            [0.062, 0.028],
            [0.044, 0.054],
            [L.rBrazier * 0.86, 0.095],
            [L.rBrazier, 0.148],
            [L.rBrazier * 0.88, 0.156],
            [L.rBrazier * 0.72, 0.112],
            [0.0, 0.104]
        ], 12);
        const rimGeo = new THREE.TorusGeometry(L.rBrazier * 0.94, 0.012, 6, 14);
        rimGeo.rotateX(Math.PI * 0.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0));

        const brazierAnchors = [
            ['front_l', newelX, brazierTopFrontL, zFrontPost],
            ['rear_r', -newelX, brazierTopRearR, zRearPost]
        ];
        for (const [bTag, bx, by, bz] of brazierAnchors) {
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${bTag}`, bowlGeo, matIron));
            bowl.position.set(bx, by - 0.010, bz);
            animGroup.add(bowl);

            const rim = makeMesh(`brazier_rim_${bTag}`, rimGeo, matBrass);
            rim.position.set(bx, by + 0.136, bz);
            animGroup.add(rim);

            const flame = markNamedPart(makeMesh(`brazier_flame_${bTag}`, flameGeo, matFlame, false));
            flame.position.set(bx, by + 0.152, bz);
            flame.scale.set(0.95, 1.38, 0.95);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        rimGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'prop_small'] });

    addCollider({
        name: 'col_stair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [1.0, L.baseH * 0.5, 1.0],
        layer: 'architecture'
    });
    const rampLen = Math.hypot(L.runD, L.stairH - L.baseH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseH + L.stairH) * 0.5 - 0.08, (zStart + (-1.0 + L.landingD)) * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.12, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -1.0 + L.landingD * 0.5],
        halfExtents: [1.0, L.stairH * 0.5, L.landingD * 0.5],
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