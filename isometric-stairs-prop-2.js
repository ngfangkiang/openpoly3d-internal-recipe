// Asset: isometric_stairs_prop | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Isometric Modular Stairs with Recessed Rear Arch, Balustrade & Step Lanterns

export const meta = {
    id: 'isometric_stairs_prop',
    name: 'Isometric Modular Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'isometric_prop'],
    sceneTags: ['isometric', 'stairs', 'modular', 'architecture', 'prop', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_limestone', options: ['warm_limestone', 'castle_slate', 'timber_manor', 'cyber_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        railingStyle: { type: 'select', group: 'structure', default: 'both', options: ['both', 'left_only', 'none'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Courtyard Stairs',
            values: { colorway: 'warm_limestone', accentColor: '', stairHeight: 1.6, stepCount: 8, railingStyle: 'both', hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Slate Steps',
            values: { colorway: 'castle_slate', accentColor: '', stairHeight: 1.2, stepCount: 6, railingStyle: 'none', hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Timber Manor Flight',
            values: { colorway: 'timber_manor', accentColor: '', stairHeight: 2.0, stepCount: 10, railingStyle: 'both', hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Concrete Night Flight',
            values: { colorway: 'cyber_concrete', accentColor: '#00E5FF', stairHeight: 1.6, stepCount: 8, railingStyle: 'left_only', hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open-Side Keep Stairs',
            values: { colorway: 'castle_slate', accentColor: '#FF9E2C', stairHeight: 1.8, stepCount: 8, railingStyle: 'left_only', hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_balcony_module', 'isometric_arch_wall_2m', 'isometric_courtyard_floor', 'isometric_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_limestone', 'castle_slate', 'timber_manor', 'cyber_concrete'], 'warm_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.2, 2.0, 1.6);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['both', 'left_only', 'none'], 'both');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_limestone: { stone: '#C8B89A', trim: '#9A886D', tread: '#8D623C', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        castle_slate: { stone: '#6E7785', trim: '#4F5764', tread: '#5B4636', iron: '#2F353F', brass: '#C49A48', glow: '#FF9E2C' },
        timber_manor: { stone: '#B9A78E', trim: '#6E4726', tread: '#9C6B3F', iron: '#383E46', brass: '#D4A24C', glow: '#FFB84D' },
        cyber_concrete: { stone: '#757D8A', trim: '#48505C', tread: '#3C4450', iron: '#2B313A', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const landingD = 0.56;
    const runTotalD = 2.0 - landingD;
    const riseH = stairHeight / (stepCount + 1);
    const runD = runTotalD / stepCount;

    const L = strictLayout({
        wallW: 2.0,
        stairD: 2.0,
        stairH: stairHeight,
        plinthH: 0.072,
        landingD,
        runTotalD,
        stepN: stepCount,
        riseH,
        runD,
        treadThick: 0.044,
        railH: 0.78,
        railX: 0.885,
        stringerX: 0.942,
        stringerW: 0.068,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matTread = makeMat('mat_stair_tread', 'wood_natural', {
        color: pal.tread, roughness: 0.72, metalness: 0.03, microKind: colorway === 'cyber_concrete' ? 'panel_lines' : 'wood'
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLandingDecal = makeCanvasDecal('decal_landing_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212,162,76,0.92)';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(212,162,76,0.55)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = 'rgba(42,48,56,0.82)';
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LEVEL 02', w * 0.5, h * 0.5, w - 64);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: true });

    const matRearPlaque = makeCanvasDecal('decal_rear_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#383E46';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8D5A8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-2M', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.48, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Foundation Plinth & Rear Bulkhead (Flat X Mating Faces)
    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.stairD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const bulkheadH = L.stairH - L.treadThick - L.plinthH;
    const bulkheadD = L.landingD - 0.012;
    const rearBulkhead = markNamedPart(makeMesh(
        'stair_landing_bulkhead',
        makeRoundedBox(L.wallW, bulkheadH, bulkheadD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    rearBulkhead.position.set(0, L.plinthH + bulkheadH * 0.5, -L.stairD * 0.5 + bulkheadD * 0.5);
    animGroup.add(rearBulkhead);

    // 2. Watertight Stepped Substructure Core (Extruded along X, inset from x = ±1.0)
    const zFrontStart = L.stairD * 0.5 - 0.016;
    const zLandingJoin = -L.stairD * 0.5 + bulkheadD;
    const corePts = [
        [zLandingJoin - 0.012, L.plinthH],
        [zFrontStart, L.plinthH]
    ];
    for (let i = 0; i < L.stepN; i++) {
        const zF = zFrontStart - i * L.runD;
        const zB = i === L.stepN - 1 ? zLandingJoin - 0.012 : zFrontStart - (i + 1) * L.runD;
        const yStepTop = (i + 1) * L.riseH - L.treadThick + 0.008;
        corePts.push([zF, yStepTop]);
        corePts.push([zB, yStepTop]);
    }
    const coreGeo = makeBeveledExtrude(corePts, 1.88, 0.004, { axis: 'x', cornerRadius: 0.004 });
    const stairCore = markNamedPart(makeMesh('stair_stepped_core', coreGeo, matStone));
    animGroup.add(stairCore);
    coreGeo.dispose();

    // 3. Sculpted Step Treads & Anti-Slip Brass Nosings
    const treadW = 1.976;
    const treadGeo = makeRoundedBox(treadW, L.treadThick, L.runD + 0.028, 0.010, 1, L.smooth);
    const nosingGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW - 0.24, 0.014, 0.022, 0.004, 1, 2.8));
    for (let i = 0; i < L.stepN; i++) {
        const yTop = (i + 1) * L.riseH;
        const zF = zFrontStart - i * L.runD;
        const zCenter = zF - L.runD * 0.5 + 0.006;

        const tread = makeMesh(`step_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, yTop - L.treadThick * 0.5, zCenter);
        animGroup.add(tread);

        const nosing = makeMesh(`step_nosing_${i + 1}`, nosingGeo, matBrass);
        nosing.position.set(0, yTop - 0.003, zF + 0.014);
        animGroup.add(nosing);
    }
    treadGeo.dispose();
    nosingGeo.dispose();

    // 4. Upper Landing Deck, Front Nosing & Inlaid Emblem Decal
    const landingDeck = markNamedPart(makeMesh(
        'stair_landing_deck',
        makeRoundedBox(1.984, L.treadThick, L.landingD + 0.022, 0.010, 1, L.smooth),
        matTread
    ));
    landingDeck.position.set(0, L.stairH - L.treadThick * 0.5, -L.stairD * 0.5 + L.landingD * 0.5 + 0.011);
    animGroup.add(landingDeck);

    const landingNosing = makeMesh(
        'stair_landing_nosing',
        bakeConvexEdgeHighlight(makeRoundedBox(1.74, 0.016, 0.024, 0.004, 1, 2.8)),
        matBrass
    );
    landingNosing.position.set(0, L.stairH - 0.003, -L.stairD * 0.5 + L.landingD + 0.016);
    animGroup.add(landingNosing);

    mountSurfaceDecal('landing_level_emblem', landingDeck, matLandingDecal, [0.58, 0.28], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.02], conformToSurface: false
    });

    // 5. Sloped Side Stringer Beams & Decorative Corner Ashlars
    const yStrBot = L.plinthH + 0.08;
    const yStrTop = L.stairH - 0.06;
    const zStrBot = 0.90;
    const zStrTop = -L.stairD * 0.5 + L.landingD - 0.04;
    const dYStr = yStrTop - yStrBot;
    const dZStr = zStrBot - zStrTop;
    const slopeLen = Math.hypot(dYStr, dZStr);
    const slopeAngle = Math.atan2(dYStr, dZStr);

    const stringerGeo = makeRoundedBox(L.stringerW, 0.16, slopeLen + 0.08, 0.010, 1, L.smooth);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW + 0.016, 0.032, slopeLen + 0.06, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`stringer_cheek_${tag}`, stringerGeo, matTrim));
        cheek.position.set(sgn * L.stringerX, (yStrBot + yStrTop) * 0.5, (zStrBot + zStrTop) * 0.5);
        cheek.rotation.x = slopeAngle;
        animGroup.add(cheek);

        const cap = makeMesh(`stringer_cap_${tag}`, capGeo, matStone);
        cap.position.set(sgn * L.stringerX, (yStrBot + yStrTop) * 0.5 + 0.088 * Math.cos(slopeAngle), (zStrBot + zStrTop) * 0.5 + 0.088 * Math.sin(slopeAngle));
        cap.rotation.x = slopeAngle;
        animGroup.add(cap);
    }
    stringerGeo.dispose();
    capGeo.dispose();

    // 6. Back-3/4 Architectural Detail: Recessed Rear Archway, Keystone, Dado & Plaque
    const alcoveH = Math.min(bulkheadH * 0.72, 1.05);
    const alcoveW = 1.18;
    const rearAlcove = markNamedPart(makeMesh(
        'rear_arch_alcove',
        makeRecessedPanel(alcoveW, alcoveH, 0.16, 0.09, 0.12, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, L.plinthH + alcoveH * 0.5 + 0.02, -L.stairD * 0.5 - 0.02);
    animGroup.add(rearAlcove);

    const rearKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.10], [0.10, 0.10], [0.068, -0.10], [-0.068, -0.10]], 0.06, 0.010, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', rearKeystoneGeo, matTrim));
    rearKeystone.position.set(0, L.plinthH + alcoveH + 0.03, -L.stairD * 0.5 - 0.018);
    animGroup.add(rearKeystone);
    rearKeystoneGeo.dispose();

    const rearDado = makeMesh('rear_dado_trim', makeRoundedBox(1.96, 0.14, 0.044, 0.008, 1, L.smooth), matTrim);
    rearDado.position.set(0, L.plinthH + 0.07, -L.stairD * 0.5 - 0.014);
    animGroup.add(rearDado);

    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.026, 0.008, 1, 2.5);
    const ashlarPositions = [
        [-0.76, L.plinthH + bulkheadH * 0.34, -L.stairD * 0.5 - 0.008],
        [0.76, L.plinthH + bulkheadH * 0.58, -L.stairD * 0.5 - 0.008],
        [-0.74, L.plinthH + bulkheadH * 0.78, -L.stairD * 0.5 - 0.008],
        [0.74, L.plinthH + bulkheadH * 0.28, -L.stairD * 0.5 - 0.008]
    ];
    for (let i = 0; i < ashlarPositions.length; i++) {
        const block = makeMesh(`rear_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarPositions[i][0], ashlarPositions[i][1], ashlarPositions[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    mountSurfaceDecal('rear_maker_plaque', rearBulkhead, matRearPlaque, [0.42, 0.16], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, bulkheadH * 0.38], conformToSurface: false
    });

    // 7. Balustrade / Handrail System (Structure Knob: both | left_only | none)
    const activeSides = railingStyle === 'both' ? [-1, 1] : (railingStyle === 'left_only' ? [1] : []);
    const lanternMounts = [];

    if (activeSides.length > 0) {
        const postShaftGeo = makeRoundedBox(0.092, L.railH, 0.092, 0.012, 1, L.smooth);
        const postBaseGeo = makeRoundedBox(0.124, 0.072, 0.124, 0.010, 1, L.smooth);
        const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.126, 0.042, 0.126, 0.010, 1, 2.6));
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));

        const zBotPost = 0.88;
        const yBotPostBase = L.riseH - 0.012;
        const zMidPost = -L.stairD * 0.5 + L.landingD - 0.06;
        const zRearPost = -L.stairD * 0.5 + 0.09;
        const yTopPostBase = L.stairH - 0.012;

        const yRailBot = yBotPostBase + L.railH - 0.07;
        const yRailTop = yTopPostBase + L.railH - 0.07;
        const railSpanLen = Math.hypot(yRailTop - yRailBot, zBotPost - zMidPost);
        const railAngle = Math.atan2(yRailTop - yRailBot, zBotPost - zMidPost);

        const slopeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.052, railSpanLen + 0.04, 0.012, 1, L.smooth));
        const shoeRailGeo = makeRoundedBox(0.046, 0.036, railSpanLen + 0.02, 0.008, 1, 2.6);
        const topRailLen = zMidPost - zRearPost;
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.052, topRailLen + 0.04, 0.012, 1, L.smooth));

        for (const sgn of activeSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railX;

            const postSpecs = [
                { key: 'bot', yBase: yBotPostBase, z: zBotPost, lantern: true },
                { key: 'mid', yBase: yTopPostBase, z: zMidPost, lantern: true },
                { key: 'rear', yBase: yTopPostBase, z: zRearPost, lantern: false }
            ];
            for (const ps of postSpecs) {
                const shaft = markNamedPart(makeMesh(`newel_${ps.key}_${tag}`, postShaftGeo, matStone));
                shaft.position.set(rx, ps.yBase + L.railH * 0.5, ps.z);
                const pBase = makeMesh(`newel_base_${ps.key}_${tag}`, postBaseGeo, matTrim);
                pBase.position.set(rx, ps.yBase + 0.036, ps.z);
                const pCap = makeMesh(`newel_cap_${ps.key}_${tag}`, postCapGeo, matTrim);
                pCap.position.set(rx, ps.yBase + L.railH + 0.018, ps.z);
                animGroup.add(shaft, pBase, pCap);

                if (hasLanterns && ps.lantern) {
                    lanternMounts.push({ tag: `${ps.key}_${tag}`, x: rx, y: ps.yBase + L.railH + 0.036, z: ps.z });
                } else {
                    const fin = makeMesh(`newel_finial_${ps.key}_${tag}`, finialGeo, matBrass);
                    fin.position.set(rx, ps.yBase + L.railH + 0.062, ps.z);
                    animGroup.add(fin);
                }
            }

            const slopeRail = markNamedPart(makeMesh(`handrail_slope_${tag}`, slopeRailGeo, matTread));
            slopeRail.position.set(rx, (yRailBot + yRailTop) * 0.5, (zBotPost + zMidPost) * 0.5);
            slopeRail.rotation.x = railAngle;
            animGroup.add(slopeRail);

            const shoeRail = makeMesh(`handrail_shoe_${tag}`, shoeRailGeo, matIron);
            shoeRail.position.set(rx, (yRailBot + yRailTop) * 0.5 - 0.52, (zBotPost + zMidPost) * 0.5);
            shoeRail.rotation.x = railAngle;
            animGroup.add(shoeRail);

            const topRail = markNamedPart(makeMesh(`handrail_landing_${tag}`, topRailGeo, matTread));
            topRail.position.set(rx, yRailTop, (zMidPost + zRearPost) * 0.5);
            animGroup.add(topRail);

            const balusterStep = L.stepN >= 10 ? 2 : 1;
            for (let i = 1; i < L.stepN; i += balusterStep) {
                const zBal = zFrontStart - (i + 0.5) * L.runD;
                if (zBal <= zMidPost + 0.08 || zBal >= zBotPost - 0.08) continue;
                const t = (zBotPost - zBal) / (zBotPost - zMidPost);
                const yBotBal = (i + 1) * L.riseH - 0.014;
                const yTopBal = yRailBot + t * (yRailTop - yRailBot) + 0.012;
                const balH = Math.max(0.25, yTopBal - yBotBal);
                const bal = makeMesh(`baluster_${tag}_${i}`, makeRoundedBox(0.032, balH, 0.032, 0.006, 1, 2.6), matIron);
                bal.position.set(rx, yBotBal + balH * 0.5, zBal);
                animGroup.add(bal);
            }

            const topBalH = L.railH - 0.06;
            const topBal = makeMesh(`baluster_landing_${tag}`, makeRoundedBox(0.034, topBalH, 0.034, 0.006, 1, 2.6), matIron);
            topBal.position.set(rx, yTopPostBase + topBalH * 0.5, (zMidPost + zRearPost) * 0.5);
            animGroup.add(topBal);
        }

        postShaftGeo.dispose();
        postBaseGeo.dispose();
        postCapGeo.dispose();
        finialGeo.dispose();
        slopeRailGeo.dispose();
        shoeRailGeo.dispose();
        topRailGeo.dispose();
    } else {
        // Low corner curb bollards when railingStyle === 'none'
        const curbGeo = makeRoundedBox(0.14, 0.24, 0.14, 0.014, 1, L.smooth);
        const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.04, 0.16, 0.010, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * L.railX;
            const curb = markNamedPart(makeMesh(`corner_bollard_${tag}`, curbGeo, matStone));
            curb.position.set(cx, L.riseH + 0.10, 0.88);
            const cap = makeMesh(`corner_bollard_cap_${tag}`, curbCapGeo, matTrim);
            cap.position.set(cx, L.riseH + 0.23, 0.88);
            animGroup.add(curb, cap);
            if (hasLanterns) {
                lanternMounts.push({ tag: `bollard_${tag}`, x: cx, y: L.riseH + 0.248, z: 0.88 });
            }
        }
        curbGeo.dispose();
        curbCapGeo.dispose();
    }

    // 8. Optional Step Lanterns (Structure Knob: hasLanterns)
    if (hasLanterns && lanternMounts.length > 0) {
        const lBaseGeo = makeRoundedBox(0.10, 0.032, 0.10, 0.008, 1, 2.6);
        const lGlassGeo = makeRoundedBox(0.086, 0.13, 0.086, 0.012, 1, 2.4);
        const lCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        const lRoofGeo = makeFaceted(new THREE.ConeGeometry(0.082, 0.072, 4));
        lRoofGeo.rotateY(Math.PI * 0.25);

        for (const lm of lanternMounts) {
            const lBase = makeMesh(`lantern_base_${lm.tag}`, lBaseGeo, matBrass);
            lBase.position.set(lm.x, lm.y + 0.012, lm.z);
            const lGlass = makeMesh(`lantern_glass_${lm.tag}`, lGlassGeo, matGlass, false);
            lGlass.position.set(lm.x, lm.y + 0.09, lm.z);
            const lCore = makeMesh(`lantern_core_${lm.tag}`, lCoreGeo, matGlow, false);
            lCore.position.set(lm.x, lm.y + 0.09, lm.z);
            const lRoof = markNamedPart(makeMesh(`lantern_roof_${lm.tag}`, lRoofGeo, matIron));
            lRoof.position.set(lm.x, lm.y + 0.188, lm.z);
            animGroup.add(lBase, lGlass, lCore, lRoof);
        }
        lBaseGeo.dispose();
        lGlassGeo.dispose();
        lCoreGeo.dispose();
        lRoofGeo.dispose();
    }

    // 9. Standard Modular Sockets & Analytical Physics Colliders (OBB Ramp + Landing + Base)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.stairH, -L.stairD * 0.5 + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampLen = Math.hypot(L.stairH, L.runTotalD);
    const rampAngle = Math.atan2(L.stairH, L.runTotalD);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.06, -L.stairD * 0.5 + L.landingD + L.runTotalD * 0.5],
        rot: [rampAngle, 0, 0],
        halfExtents: [L.wallW * 0.5, 0.08, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_bulkhead',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -L.stairD * 0.5 + L.landingD * 0.5],
        halfExtents: [L.wallW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_base_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.plinthH * 0.5, L.stairD * 0.5],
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