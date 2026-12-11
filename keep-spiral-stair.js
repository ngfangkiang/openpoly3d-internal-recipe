// Asset: keep_spiral_stair | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m medieval keep spiral stairwell with cutaway turret wall, helical railing, and sconces.

export const meta = {
    id: 'keep_spiral_stair',
    name: 'Keep Spiral Stair',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'tiling_wall'],
    sceneTags: ['dungeon', 'keep', 'castle', 'spiral', 'stair', 'modular', 'medieval', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keep_granite', options: ['keep_granite', 'sandstone_citadel', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 14, step: 2 },
        hasIronRailing: { type: 'boolean', group: 'structure', default: true },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Keep Spiral', values: { colorway: 'keep_granite', accentColor: '', stairHeight: 3.0, stepCount: 12, hasIronRailing: true, hasWallSconces: true, nightMode: false } },
        compact_min: { label: 'Bare Low Turret Stair', values: { colorway: 'keep_granite', accentColor: '', stairHeight: 2.6, stepCount: 10, hasIronRailing: false, hasWallSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Ascent', values: { colorway: 'sandstone_citadel', accentColor: '#FFB347', stairHeight: 3.4, stepCount: 14, hasIronRailing: true, hasWallSconces: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Obsidian Keep', values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', stairHeight: 3.0, stepCount: 14, hasIronRailing: true, hasWallSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Sunlit Guarded Stair', values: { colorway: 'sandstone_citadel', accentColor: '#38BDF8', stairHeight: 3.2, stepCount: 12, hasIronRailing: true, hasWallSconces: false, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'keep_stone_battlement_wall', 'keep_iron_portcullis_gate', 'keep_torch_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_granite', 'sandstone_citadel', 'obsidian_crypt'], 'keep_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 14, 12);
    const hasIronRailing = options.hasIronRailing !== undefined ? Boolean(options.hasIronRailing) : true;
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, hasIronRailing, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keep_granite: { stone: '#767E8A', step: '#858D99', trim: '#535B67', wood: '#7A502E', iron: '#343B45', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#3A2328' },
        sandstone_citadel: { stone: '#C4A67C', step: '#D2B78F', trim: '#937854', wood: '#6E4626', iron: '#3A3E46', brass: '#DEB052', flame: '#FFB347', crestBg: '#273A5C' },
        obsidian_crypt: { stone: '#4E5563', step: '#5D6575', trim: '#363C47', wood: '#4D3422', iron: '#2A2F38', brass: '#C79642', flame: '#FF9E2C', crestBg: '#2C1E38' }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        baseH: 0.14,
        dadoH: 0.34,
        corniceH: 0.18,
        flankW: 0.17,
        flankD: 0.64,
        rWallOut: 0.986,
        rWallIn: 0.818,
        rNewel: 0.165,
        rStepIn: 0.132,
        rStepOut: 0.832,
        rRail: 0.76,
        railH: 0.84,
        landingThick: 0.14,
        hasIronRailing,
        hasWallSconces
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matStep = makeMat('mat_stair_step', 'stone_mineral', {
        color: pal.step, roughness: 0.85, metalness: 0.02, aoYRange: [0, L.stairH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.stairH]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_step) matByName.mat_stair_step.color.set(p.step);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.35);
            setNightEmissive(matByName.mat_stair_flame, f, 1.65);
        }
    });

    // 1. Grid-locked 2.000m x 2.000m Base Plinth
    const baseSlab = markNamedPart(makeMesh(
        'stair_base_slab',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const baseInnerFloor = makeMesh(
        'stair_base_floor_inlay',
        makeRoundedBox(L.tileW - 0.08, 0.024, L.tileD - 0.08, 0.008, 1, smoothVal),
        matStep
    );
    baseInnerFloor.position.set(0, L.baseH + 0.004, 0);
    animGroup.add(baseInnerFloor);

    // 2. Curved Rear Turret Shell & Twin Flat-Mating Side Flanks
    const wallBodyH = L.stairH - L.baseH - L.corniceH;
    const arcSegs = lodSeg(18, 10);
    const makeArcRingPts = (rIn, rOut, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * Math.PI;
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const a = (i / segs) * Math.PI;
            pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return pts;
    };

    const turretArcGeo = makeBeveledExtrude(makeArcRingPts(L.rWallIn, L.rWallOut, arcSegs), wallBodyH, 0.010, {
        axis: 'y', bevelSegments: 2, creaseDeg: 42
    });
    const turretBackArc = markNamedPart(makeMesh('turret_back_arc', turretArcGeo, matStone));
    turretBackArc.position.set(0, L.baseH + wallBodyH * 0.5, 0);
    animGroup.add(turretBackArc);
    turretArcGeo.dispose();

    const turretDadoGeo = makeBeveledExtrude(makeArcRingPts(L.rWallIn - 0.012, L.rWallOut + 0.010, arcSegs), L.dadoH, 0.010, {
        axis: 'y', bevelSegments: 2, creaseDeg: 42
    });
    const turretDado = markNamedPart(makeMesh('turret_dado_arc', turretDadoGeo, matTrim));
    turretDado.position.set(0, L.baseH + L.dadoH * 0.5 + 0.008, 0);
    animGroup.add(turretDado);
    turretDadoGeo.dispose();

    const turretCorniceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeArcRingPts(L.rWallIn - 0.018, L.rWallOut + 0.012, arcSegs), L.corniceH, 0.012, {
        axis: 'y', bevelSegments: 2, creaseDeg: 42
    }));
    const turretCornice = markNamedPart(makeMesh('turret_cornice_arc', turretCorniceGeo, matTrim));
    turretCornice.position.set(0, L.stairH - L.corniceH * 0.5, 0);
    animGroup.add(turretCornice);
    turretCorniceGeo.dispose();

    const flankGeo = makeRoundedBox(L.flankW, wallBodyH, L.flankD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const flankDadoGeo = makeRoundedBox(L.flankW - 0.006, L.dadoH, L.flankD + 0.024, 0.010, 1, smoothVal);
    const flankCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flankW - 0.004, L.corniceH, L.flankD + 0.036, 0.012, 1, smoothVal));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.184, wallBodyH - 0.016, 0.16, 0.014, 1, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankX = sgn * (L.tileW * 0.5 - L.flankW * 0.5);

        const flank = markNamedPart(makeMesh(`wall_flank_${tag}`, flankGeo, matStone));
        flank.position.set(flankX, L.baseH + wallBodyH * 0.5, L.flankD * 0.5);
        animGroup.add(flank);

        const flankDado = makeMesh(`wall_flank_dado_${tag}`, flankDadoGeo, matTrim);
        flankDado.position.set(sgn * (L.tileW * 0.5 - L.flankW * 0.5 - 0.003), L.baseH + L.dadoH * 0.5 + 0.008, L.flankD * 0.5);
        animGroup.add(flankDado);

        const flankCornice = makeMesh(`wall_flank_cornice_${tag}`, flankCorniceGeo, matTrim);
        flankCornice.position.set(sgn * (L.tileW * 0.5 - L.flankW * 0.5 - 0.002), L.stairH - L.corniceH * 0.5, L.flankD * 0.5);
        animGroup.add(flankCornice);

        const pilaster = makeMesh(`wall_seam_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * 0.904, L.baseH + wallBodyH * 0.5, 0.02);
        animGroup.add(pilaster);
    }
    flankGeo.dispose();
    flankDadoGeo.dispose();
    flankCorniceGeo.dispose();
    pilasterGeo.dispose();

    // Rear arrow-slit embrasure & exterior ashlar relief stones for back_34 polish
    const arrowSlit = markNamedPart(makeMesh(
        'back_arrow_slit',
        makeRecessedPanel(0.28, 0.86, 0.12, 0.08, 0.08, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    arrowSlit.position.set(0, L.baseH + wallBodyH * 0.54, -(L.rWallOut - 0.04));
    animGroup.add(arrowSlit);

    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.036, 0.008, 1, 2.5);
    const ashlarSpecs = [
        [0.44, L.baseH + wallBodyH * 0.32, -0.87, -0.45],
        [-0.48, L.baseH + wallBodyH * 0.68, -0.85, 0.50],
        [0.68, L.baseH + wallBodyH * 0.76, -0.69, -0.78],
        [-0.66, L.baseH + wallBodyH * 0.28, -0.71, 0.75]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const b = makeMesh(`turret_ashlar_${i + 1}`, ashlarGeo, matTrim);
        b.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        b.rotation.y = ashlarSpecs[i][3];
        animGroup.add(b);
    }
    ashlarGeo.dispose();

    // 3. Central Turned Stone Newel Column & Brass Finial
    const newelSegs = lodSeg(16, 10);
    const newelTopY = L.stairH + 0.14;
    const newelProfile = [
        [0, L.baseH - 0.02],
        [0.24, L.baseH - 0.02],
        [0.24, L.baseH + 0.12],
        [0.20, L.baseH + 0.20],
        [L.rNewel, L.baseH + 0.26],
        [L.rNewel, newelTopY - 0.16],
        [0.205, newelTopY - 0.08],
        [0.215, newelTopY],
        [0, newelTopY]
    ];
    const newelGeo = makeLatheProfile(newelProfile, newelSegs, null, 38);
    const newelShaft = markNamedPart(makeMesh('newel_central_column', newelGeo, matStone));
    animGroup.add(newelShaft);
    newelGeo.dispose();

    const newelMidRingGeo = makeLatheProfile([
        [0, -0.05], [L.rNewel + 0.028, -0.05], [L.rNewel + 0.042, 0], [L.rNewel + 0.028, 0.05], [0, 0.05]
    ], newelSegs, null, 36);
    const newelMidRing = makeMesh('newel_mid_collar', newelMidRingGeo, matTrim);
    newelMidRing.position.set(0, L.baseH + (L.stairH - L.baseH) * 0.48, 0);
    animGroup.add(newelMidRing);
    newelMidRingGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.095, 0.04], [0.055, 0.07], [0.088, 0.13], [0.072, 0.19], [0.025, 0.24], [0, 0.27]
    ], lodSeg(14, 8), null, 34);
    const newelFinial = markNamedPart(makeMesh('newel_brass_finial', finialGeo, matBrass));
    newelFinial.position.set(0, newelTopY - 0.015, 0);
    animGroup.add(newelFinial);
    finialGeo.dispose();

    // 4. Clockwise-Ascending Cantilevered Stone Wedge Treads (270 deg sweep: +Z -> -X -> -Z -> +X)
    const usableRise = L.stairH - L.baseH;
    const stepRise = usableRise / (L.stepCount + 1);
    const stepThick = stepRise * 0.78;
    const totalArc = Math.PI * 1.5;
    const dTheta = totalArc / L.stepCount;
    const halfWedge = dTheta * 0.56;

    const wedgePts = [
        [Math.cos(-halfWedge) * L.rStepIn, Math.sin(-halfWedge) * L.rStepIn],
        [Math.cos(-halfWedge) * L.rStepOut, Math.sin(-halfWedge) * L.rStepOut],
        [Math.cos(-halfWedge * 0.35) * (L.rStepOut + 0.012), Math.sin(-halfWedge * 0.35) * (L.rStepOut + 0.012)],
        [Math.cos(halfWedge * 0.35) * (L.rStepOut + 0.012), Math.sin(halfWedge * 0.35) * (L.rStepOut + 0.012)],
        [Math.cos(halfWedge) * L.rStepOut, Math.sin(halfWedge) * L.rStepOut],
        [Math.cos(halfWedge) * L.rStepIn, Math.sin(halfWedge) * L.rStepIn]
    ];
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, stepThick, 0.012, {
        axis: 'y', cornerRadius: 0.016, bevelSegments: 2, creaseDeg: 40
    }));

    const stepAnchors = [];
    for (let i = 0; i < L.stepCount; i++) {
        const t = i / L.stepCount;
        const alpha = -Math.PI * 0.5 - t * totalArc;
        const topY = L.baseH + (i + 1) * stepRise;
        const mesh = makeMesh(`spiral_step_${i + 1}`, wedgeGeo, i % 2 === 0 ? matStep : matStone);
        mesh.position.set(0, topY - stepThick * 0.5, 0);
        mesh.rotation.y = alpha;
        animGroup.add(mesh);
        stepAnchors.push({ alpha, topY });
    }
    wedgeGeo.dispose();

    // 5. Upper Cantilevered Stone Landing & Timber Edge Beam
    const landingW = 0.72;
    const landingD = 0.62;
    const landingCenterX = 0.49;
    const landingCenterZ = 0.34;
    const upperLanding = markNamedPart(makeMesh(
        'upper_landing_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(landingW, L.landingThick, landingD, 0.014, 1, smoothVal)),
        matStep
    ));
    upperLanding.position.set(landingCenterX, L.stairH - L.landingThick * 0.5, landingCenterZ);
    animGroup.add(upperLanding);

    const corbelPts = [
        [0, 0], [0.46, 0], [0.46, -0.10], [0.16, -0.34], [0, -0.34]
    ];
    const corbelGeo = makeBeveledExtrude(corbelPts, landingD - 0.14, 0.012, { axis: 'z', cornerRadius: 0.012 });
    const upperCorbel = makeMesh('upper_landing_corbel', corbelGeo, matTrim);
    upperCorbel.position.set(L.tileW * 0.5 - L.flankW + 0.02, L.stairH - L.landingThick + 0.01, landingCenterZ);
    upperCorbel.rotation.y = Math.PI;
    animGroup.add(upperCorbel);
    corbelGeo.dispose();

    const landingBeam = markNamedPart(makeMesh(
        'upper_landing_beam',
        makeRoundedBox(landingW + 0.04, 0.095, 0.09, 0.012, 1, smoothVal),
        matWood
    ));
    landingBeam.position.set(landingCenterX, L.stairH - 0.075, landingCenterZ + landingD * 0.5 + 0.015);
    animGroup.add(landingBeam);

    // 6. Structure Knob 1: Forged Iron Helical Railing & Balustrade
    if (L.hasIronRailing) {
        const helixPts = [];
        const midRailPts = [];
        const railSamples = lodSeg(26, 16);
        for (let i = 0; i <= railSamples; i++) {
            const t = i / railSamples;
            const alpha = -Math.PI * 0.5 - t * totalArc;
            const yBase = L.baseH + (t * L.stepCount + 1) * stepRise;
            helixPts.push([Math.cos(alpha) * L.rRail, yBase + L.railH, -Math.sin(alpha) * L.rRail]);
            midRailPts.push([Math.cos(alpha) * L.rRail, yBase + L.railH * 0.52, -Math.sin(alpha) * L.rRail]);
        }

        const topRailGeo = makeTaperedTube(helixPts, 0.026, lodSeg(32, 18), lodSeg(8, 6), { profile: 'round', capEnds: true });
        const topRail = markNamedPart(makeMesh('iron_handrail_helix', topRailGeo, matIron));
        animGroup.add(topRail);
        topRailGeo.dispose();

        const midRailGeo = makeTaperedTube(midRailPts, 0.014, lodSeg(28, 16), lodSeg(6, 5), { profile: 'round', capEnds: true });
        const midRail = makeMesh('iron_midrail_helix', midRailGeo, matIron);
        animGroup.add(midRail);
        midRailGeo.dispose();

        const postGeo = makeRoundedBox(0.032, L.railH + 0.04, 0.032, 0.008, 1, 2.4);
        const collarGeo = makeRoundedBox(0.056, 0.032, 0.056, 0.008, 1, 2.4);
        for (let i = 0; i < stepAnchors.length; i += 2) {
            const { alpha, topY } = stepAnchors[i];
            const px = Math.cos(alpha) * L.rRail;
            const pz = -Math.sin(alpha) * L.rRail;
            const post = makeMesh(`railing_stanchion_${i + 1}`, postGeo, matIron);
            post.position.set(px, topY + L.railH * 0.5 - 0.015, pz);
            post.rotation.y = alpha;
            animGroup.add(post);

            const collar = makeMesh(`railing_collar_${i + 1}`, collarGeo, matBrass);
            collar.position.set(px, topY + 0.014, pz);
            collar.rotation.y = alpha;
            animGroup.add(collar);
        }
        postGeo.dispose();
        collarGeo.dispose();

        // Entry newel post + brass orb finial at foot of stairs
        const entryAlpha = -Math.PI * 0.5;
        const entryPostH = L.railH + 0.14;
        const entryPost = markNamedPart(makeMesh('railing_entry_post', makeRoundedBox(0.064, entryPostH, 0.064, 0.012, 1, 2.5), matIron));
        entryPost.position.set(Math.cos(entryAlpha) * L.rRail, L.baseH + stepRise + entryPostH * 0.5 - 0.02, -Math.sin(entryAlpha) * L.rRail);
        animGroup.add(entryPost);

        const entryFinialGeo = new THREE.SphereGeometry(0.048, lodSeg(10, 6), lodSeg(8, 5));
        const entryFinial = makeMesh('railing_entry_finial', entryFinialGeo, matBrass);
        entryFinial.position.set(Math.cos(entryAlpha) * L.rRail, L.baseH + stepRise + entryPostH + 0.01, -Math.sin(entryAlpha) * L.rRail);
        animGroup.add(entryFinial);
        entryFinialGeo.dispose();

        // Upper landing guard rail
        const guardRail = makeMesh('landing_guard_rail', makeRoundedBox(landingW - 0.06, 0.042, 0.042, 0.010, 1, 2.5), matIron);
        guardRail.position.set(landingCenterX, L.stairH + 0.72, landingCenterZ + landingD * 0.5 - 0.02);
        animGroup.add(guardRail);

        const guardPostGeo = makeRoundedBox(0.036, 0.74, 0.036, 0.008, 1, 2.4);
        for (const [gi, gx] of [[1, landingCenterX - landingW * 0.42], [2, landingCenterX + landingW * 0.40]]) {
            const gp = makeMesh(`landing_guard_post_${gi}`, guardPostGeo, matIron);
            gp.position.set(gx, L.stairH + 0.36, landingCenterZ + landingD * 0.5 - 0.02);
            animGroup.add(gp);
        }
        guardPostGeo.dispose();
    }

    // 7. Structure Knob 2: Twin Wall Torch Sconces & Heraldic Keep Plaque
    if (L.hasWallSconces) {
        const backplateGeo = makeRoundedBox(0.09, 0.22, 0.032, 0.010, 1, 2.5);
        const armGeo = makeRoundedBox(0.044, 0.044, 0.14, 0.008, 1, 2.5);
        const cupGeo = makeLatheProfile([
            [0, 0], [0.035, 0], [0.062, 0.09], [0.072, 0.11], [0.056, 0.11], [0.045, 0.05], [0, 0.04]
        ], lodSeg(10, 6), null, 36);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        const sconceSpecs = [
            { tag: 'l', x: L.tileW * 0.5 - L.flankW * 0.5, y: L.baseH + wallBodyH * 0.56, z: L.flankD + 0.01 },
            { tag: 'r', x: -(L.tileW * 0.5 - L.flankW * 0.5), y: L.baseH + wallBodyH * 0.56, z: L.flankD + 0.01 }
        ];
        for (const sc of sconceSpecs) {
            const plate = makeMesh(`sconce_plate_${sc.tag}`, backplateGeo, matIron);
            plate.position.set(sc.x, sc.y, sc.z);
            const arm = makeMesh(`sconce_arm_${sc.tag}`, armGeo, matIron);
            arm.position.set(sc.x, sc.y - 0.02, sc.z + 0.065);
            const cup = markNamedPart(makeMesh(`sconce_cup_${sc.tag}`, cupGeo, matBrass));
            cup.position.set(sc.x, sc.y - 0.02, sc.z + 0.125);
            const flame = markNamedPart(makeMesh(`sconce_flame_${sc.tag}`, flameGeo, matFlame, false));
            flame.position.set(sc.x, sc.y + 0.135, sc.z + 0.125);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(plate, arm, cup, flame);
        }
        backplateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();

        // Heraldic keep crest plaque mounted on front fascia of upper landing
        const crestPlaque = markNamedPart(makeMesh(
            'keep_crest_plaque',
            makeRoundedBox(0.24, 0.28, 0.046, 0.010, 1, 2.5),
            matTrim
        ));
        crestPlaque.position.set(landingCenterX, L.stairH - 0.24, landingCenterZ + landingD * 0.5 + 0.02);
        animGroup.add(crestPlaque);

        const crestDecalMat = makeCanvasDecal('mat_keep_crest_decal', (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
                bgColor: pal.crestBg,
                primaryColor: pal.brass,
                accentColor: '#FFF6E5',
                transparentBg: false
            });
        }, { width: 256, height: 256, roughness: 0.45, metalness: 0.25, transparent: false });

        mountSurfaceDecal('keep_crest_decal', crestPlaque, crestDecalMat, [0.19, 0.23], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 8. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.baseH, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.stairH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([baseSlab, turretBackArc], { name: 'col_stair_shell', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(newelShaft, { name: 'col_stair_newel', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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