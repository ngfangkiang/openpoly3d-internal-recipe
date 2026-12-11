// Asset: brick_garden_wall_pillar | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular brick garden wall section with hero stone-capped brick pillar, recessed estate plaque, climbing ivy, optional wrought-iron cresting, and lantern/stone-ball/flat finials.

export const meta = {
    id: 'brick_garden_wall_pillar',
    name: 'Brick Garden Wall Pillar',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'garden_boundary', 'pillar_lantern'],
    sceneTags: ['garden', 'brick', 'wall', 'pillar', 'fence', 'modular', 'estate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_red', options: ['heritage_red', 'cotswold_ochre', 'weathered_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        topFinialStyle: { type: 'select', group: 'structure', default: 'lantern', options: ['lantern', 'stone_ball', 'flat_cap'] },
        hasIronCresting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Lantern Pillar', values: { colorway: 'heritage_red', accentColor: '', pillarHeight: 2.0, topFinialStyle: 'lantern', hasIronCresting: true, nightMode: false } },
        compact_min: { label: 'Low Flat Garden Wall', values: { colorway: 'heritage_red', accentColor: '', pillarHeight: 1.6, topFinialStyle: 'flat_cap', hasIronCresting: false, nightMode: false } },
        grand_max: { label: 'Tall Manor Lantern Pillar', values: { colorway: 'cotswold_ochre', accentColor: '', pillarHeight: 2.4, topFinialStyle: 'lantern', hasIronCresting: true, nightMode: false } },
        night_or_state: { label: 'Evening Garden Lantern', values: { colorway: 'heritage_red', accentColor: '#FF9E2C', pillarHeight: 2.0, topFinialStyle: 'lantern', hasIronCresting: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Stone Ball Pillar', values: { colorway: 'weathered_moss', accentColor: '#66E394', pillarHeight: 2.2, topFinialStyle: 'stone_ball', hasIronCresting: true, nightMode: false } }
    },
    relatedAssets: ['wrought_iron_garden_gate', 'brick_garden_wall_straight', 'stone_garden_bench', 'mossy_terracotta_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_red', 'cotswold_ochre', 'weathered_moss'], 'heritage_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.6, 2.4, 2.0);
    const topFinialStyle = pick(options.topFinialStyle, ['lantern', 'stone_ball', 'flat_cap'], 'lantern');
    const hasIronCresting = options.hasIronCresting !== undefined ? Boolean(options.hasIronCresting) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, topFinialStyle, hasIronCresting, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_red: { brick: '#A84B39', brickAlt: '#8C3B2B', stone: '#C9C2B2', iron: '#2F363E', brass: '#D4A24C', ivy: '#4E8F46', glow: '#FF9E2C' },
        cotswold_ochre: { brick: '#B98856', brickAlt: '#9C6D40', stone: '#D8CEBA', iron: '#353B42', brass: '#D9AE5B', ivy: '#5A9448', glow: '#FFB347' },
        weathered_moss: { brick: '#8B594A', brickAlt: '#6F463B', stone: '#9CA397', iron: '#2B3238', brass: '#BFA054', ivy: '#3E7A44', glow: '#66E394' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingTotalH = clamp(pillarHeight * 0.56, 0.92, 1.32, 1.12);
    const plinthH = 0.30;
    const plinthStepH = 0.07;
    const neckH = 0.06;
    const capSlabH = 0.10;
    const capCrownH = 0.07;
    const shaftStartY = plinthH + plinthStepH;
    const shaftEndY = pillarHeight - neckH - capSlabH;
    const pillarCapTopY = pillarHeight + capCrownH;

    const L = strictLayout({
        wallW: 2.0,
        pillarH: pillarHeight,
        pillarCapTopY,
        pillarW: 0.54,
        pillarD: 0.54,
        plinthW: 0.64,
        plinthD: 0.64,
        plinthH,
        plinthStepH,
        shaftStartY,
        shaftEndY,
        shaftH: shaftEndY - shaftStartY,
        neckH,
        capSlabH,
        capCrownH,
        wingOuterX: 1.0,
        wingInnerX: 0.25,
        wingW: 0.75,
        wingCenterX: 0.625,
        wingD: 0.30,
        wingPlinthD: 0.35,
        wingPlinthH: 0.24,
        wingCopingD: 0.37,
        wingCopingH: 0.09,
        wingTotalH,
        wingBrickH: wingTotalH - 0.24 - 0.09,
        ironH: 0.44,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBrickMain = makeMat('mat_brick_main', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.pillarCapTopY]
    });
    const matBrickAlt = makeMat('mat_brick_alt', 'secondary_trim', {
        color: pal.brickAlt, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.pillarCapTopY]
    });
    const matStone = makeMat('mat_stone_coping', 'primary_surface', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone', aoYRange: [0, L.pillarCapTopY]
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIvy = makeMat('mat_ivy_foliage', 'secondary_trim', {
        color: pal.ivy, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_estate_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#E8D8B0';
        ctx.font = `bold ${Math.round(h * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROSEWOOD', w * 0.5, h * 0.38, w * 0.76);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.fillText('GARDEN  12', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.28, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_stone_coping) matByName.mat_stone_coping.color.set(p.stone);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_ivy_foliage) matByName.mat_ivy_foliage.color.set(p.ivy);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // --- 1. Center Hero Brick Pillar ---
    const pillarPlinth = markNamedPart(makeMesh(
        'pillar_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016, 2, L.smooth)),
        matStone
    ));
    pillarPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(pillarPlinth);

    const pillarBaseMolding = markNamedPart(makeMesh(
        'pillar_base_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04, L.plinthStepH, L.plinthD - 0.04, 0.012, { segments: 2, smoothness: L.smooth, taper: 0.92 })),
        matStone
    ));
    pillarBaseMolding.position.set(0, L.plinthH + L.plinthStepH * 0.5, 0);
    animGroup.add(pillarBaseMolding);

    const pillarShaft = markNamedPart(makeMesh(
        'pillar_brick_shaft',
        makeRoundedBox(L.pillarW, L.shaftH, L.pillarD, 0.014, 2, L.smooth),
        matBrickMain
    ));
    pillarShaft.position.set(0, L.shaftStartY + L.shaftH * 0.5, 0);
    animGroup.add(pillarShaft);

    // Protruding corner quoin bricks & decorative brick bands (front + back)
    const quoinGeo = makeRoundedBox(0.16, 0.095, 0.026, 0.008, 1, 2.4);
    const quoinSideGeo = makeRoundedBox(0.026, 0.095, 0.16, 0.008, 1, 2.4);
    const quoinRows = 4;
    for (let r = 0; r < quoinRows; r++) {
        const yRow = L.shaftStartY + 0.14 + (r / Math.max(1, quoinRows - 1)) * (L.shaftH - 0.28);
        const matQ = r % 2 === 0 ? matBrickAlt : matBrickMain;
        const flip = r % 2 === 0 ? 1 : -1;
        for (const zSgn of [-1, 1]) {
            const qb = makeMesh(`pillar_brick_quoin_z_${r}_${zSgn > 0 ? 'f' : 'b'}`, quoinGeo, matQ);
            qb.position.set(flip * 0.175, yRow, zSgn * (L.pillarD * 0.5 + 0.005));
            qb.rotation.z = (rand() - 0.5) * 0.03;
            animGroup.add(qb);
        }
        if (yRow > L.wingTotalH + 0.08) {
            for (const xSgn of [-1, 1]) {
                const qs = makeMesh(`pillar_brick_quoin_x_${r}_${xSgn > 0 ? 'l' : 'r'}`, quoinSideGeo, matQ);
                qs.position.set(xSgn * (L.pillarW * 0.5 + 0.005), yRow, -flip * 0.175);
                qs.rotation.x = (rand() - 0.5) * 0.03;
                animGroup.add(qs);
            }
        }
    }
    quoinGeo.dispose();
    quoinSideGeo.dispose();

    // Recessed estate plaque on front (+Z) pillar face
    const plaqueY = Math.min(L.shaftEndY - 0.26, Math.max(L.wingTotalH + 0.16, L.shaftStartY + L.shaftH * 0.58));
    const plaqueFrame = markNamedPart(makeMesh(
        'pillar_plaque_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.32, 0.22, 0.044, 0.028, 0.022, 0.008)),
        matStone
    ));
    plaqueFrame.position.set(0, plaqueY, L.pillarD * 0.5 + 0.016);
    animGroup.add(plaqueFrame);

    mountSurfaceDecal('pillar_plaque_decal', plaqueFrame, matPlaqueDecal, [0.25, 0.155], {
        face: '+z', insideRecess: true, recessDepth: 0.022, surfaceOffset: 0.0045
    });

    // Stepped stone cornice & pyramidal cap crown
    const neckBand = markNamedPart(makeMesh(
        'pillar_cap_neck',
        makeRoundedBox(L.pillarW + 0.04, L.neckH, L.pillarD + 0.04, 0.010, 1, 2.5),
        matStone
    ));
    neckBand.position.set(0, L.shaftEndY + L.neckH * 0.5, 0);
    animGroup.add(neckBand);

    const capSlab = markNamedPart(makeMesh(
        'pillar_cap_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.02, L.capSlabH, L.plinthD + 0.02, 0.016, 2, L.smooth)),
        matStone
    ));
    capSlab.position.set(0, L.pillarH - L.capSlabH * 0.5, 0);
    animGroup.add(capSlab);

    const capCrown = markNamedPart(makeMesh(
        'pillar_cap_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.04, L.capCrownH, L.pillarD + 0.04, 0.012, { segments: 2, smoothness: 2.5, taper: 0.72 })),
        matStone
    ));
    capCrown.position.set(0, L.pillarH + L.capCrownH * 0.5, 0);
    animGroup.add(capCrown);

    // --- 2. Pillar Top Finial (Structure Knob: lantern | stone_ball | flat_cap) ---
    if (topFinialStyle === 'lantern') {
        const baseY = L.pillarCapTopY - 0.01;
        const pedGeo = makeLatheProfile([
            [0, 0], [0.125, 0], [0.125, 0.032], [0.088, 0.055], [0.072, 0.095], [0.095, 0.112], [0, 0.112]
        ], 10);
        const lanternPed = markNamedPart(makeMesh('lantern_pedestal', pedGeo, matIron));
        lanternPed.position.set(0, baseY, 0);
        animGroup.add(lanternPed);
        pedGeo.dispose();

        const cageBotY = baseY + 0.105;
        const cageTopY = cageBotY + 0.25;
        const rCageBot = 0.092;
        const rCageTop = 0.122;
        for (const [si, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
            const pA = [Math.cos(ang) * rCageBot, cageBotY, Math.sin(ang) * rCageBot];
            const pB = [Math.cos(ang) * rCageTop, cageTopY, Math.sin(ang) * rCageTop];
            makeStrutBetween(`lantern_strut_${si + 1}`, pA, pB, 0.012, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });
        }

        const glassGeo = makeRoundedBox(0.165, 0.23, 0.165, 0.014, { segments: 1, smoothness: 2.6, taper: 1.24 });
        const lanternGlass = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
        lanternGlass.position.set(0, (cageBotY + cageTopY) * 0.5, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const bulbGeo = makeLatheProfile([
            [0, 0], [0.026, 0.012], [0.044, 0.055], [0.038, 0.105], [0.016, 0.132], [0, 0.140]
        ], 10);
        const lanternBulb = markNamedPart(makeMesh('lantern_glow_core', bulbGeo, matGlow, false));
        lanternBulb.position.set(0, cageBotY + 0.04, 0);
        animGroup.add(lanternBulb);
        bulbGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0], [0.165, 0], [0.165, 0.024], [0.125, 0.052], [0.058, 0.118], [0.022, 0.148], [0, 0.155]
        ], 8);
        const lanternRoof = markNamedPart(makeMesh('lantern_iron_roof', roofGeo, matIron));
        lanternRoof.position.set(0, cageTopY - 0.01, 0);
        lanternRoof.rotation.y = Math.PI * 0.125;
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const spireGeo = makeLatheProfile([
            [0, 0], [0.028, 0], [0.022, 0.032], [0.032, 0.058], [0.010, 0.095], [0, 0.112]
        ], 8);
        const lanternSpire = markNamedPart(makeMesh('lantern_brass_spire', spireGeo, matBrass));
        lanternSpire.position.set(0, cageTopY + 0.135, 0);
        animGroup.add(lanternSpire);
        spireGeo.dispose();
    } else if (topFinialStyle === 'stone_ball') {
        const baseY = L.pillarCapTopY - 0.01;
        const neckGeo = makeLatheProfile([
            [0, 0], [0.155, 0], [0.155, 0.035], [0.118, 0.068], [0.088, 0.105], [0.112, 0.132], [0, 0.132]
        ], 12);
        const ballPedestal = markNamedPart(makeMesh('finial_ball_pedestal', neckGeo, matStone));
        ballPedestal.position.set(0, baseY, 0);
        animGroup.add(ballPedestal);
        neckGeo.dispose();

        const orbGeo = makeSmoothBlob(0.155, { wSeg: 14, hSeg: 12, amp: 0.004, freq: 2.2, seed: 17 });
        const stoneOrb = markNamedPart(makeMesh('finial_stone_orb', orbGeo, matStone));
        stoneOrb.position.set(0, baseY + 0.265, 0);
        animGroup.add(stoneOrb);
        orbGeo.dispose();

        const collarRing = makeMesh('finial_brass_collar', new THREE.TorusGeometry(0.104, 0.012, 6, 14), matBrass);
        collarRing.rotation.x = Math.PI * 0.5;
        collarRing.position.set(0, baseY + 0.125, 0);
        animGroup.add(collarRing);
    } else {
        const tablet = markNamedPart(makeMesh(
            'cap_flat_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.055, 0.38, 0.010, 1, 2.5)),
            matStone
        ));
        tablet.position.set(0, L.pillarCapTopY + 0.022, 0);
        animGroup.add(tablet);

        const rosetteGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.095, 0.018], [0.068, 0.028], [0, 0.032]], 10);
        const rosette = markNamedPart(makeMesh('cap_brass_rosette', rosetteGeo, matBrass));
        rosette.position.set(0, L.pillarCapTopY + 0.044, 0);
        animGroup.add(rosette);
        rosetteGeo.dispose();
    }

    // --- 3. Flanking Modular 2.0m Brick Garden Wall Wings (Strict x = +-1.000 Mating) ---
    const wingPlinthGeo = makeRoundedBox(L.wingW, L.wingPlinthH, L.wingPlinthD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wingBrickGeo = makeRoundedBox(L.wingW, L.wingBrickH, L.wingD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wingCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingCopingH, L.wingCopingD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
    const reliefBrickGeo = makeRoundedBox(0.18, 0.082, 0.022, 0.007, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPlinth = markNamedPart(makeMesh(`wall_wing_plinth_${tag}`, wingPlinthGeo, matStone));
        wPlinth.position.set(sgn * L.wingCenterX, L.wingPlinthH * 0.5, 0);
        animGroup.add(wPlinth);

        const wBrick = markNamedPart(makeMesh(`wall_wing_brick_${tag}`, wingBrickGeo, matBrickMain));
        wBrick.position.set(sgn * L.wingCenterX, L.wingPlinthH + L.wingBrickH * 0.5, 0);
        animGroup.add(wBrick);

        const wCoping = markNamedPart(makeMesh(`wall_wing_coping_${tag}`, wingCopingGeo, matStone));
        wCoping.position.set(sgn * L.wingCenterX, L.wingTotalH - L.wingCopingH * 0.5, 0);
        animGroup.add(wCoping);

        // Front & back relief bricks kept inboard of |x| <= 0.88 for seamless 2m tiling
        const brickCoords = [
            [sgn * 0.52, L.wingPlinthH + L.wingBrickH * 0.28, L.wingD * 0.5 + 0.004],
            [sgn * 0.78, L.wingPlinthH + L.wingBrickH * 0.68, L.wingD * 0.5 + 0.004],
            [sgn * 0.64, L.wingPlinthH + L.wingBrickH * 0.48, -(L.wingD * 0.5 + 0.004)],
            [sgn * 0.44, L.wingPlinthH + L.wingBrickH * 0.76, -(L.wingD * 0.5 + 0.004)]
        ];
        for (let bi = 0; bi < brickCoords.length; bi++) {
            const rb = makeMesh(`wing_relief_brick_${tag}_${bi + 1}`, reliefBrickGeo, bi % 2 === 0 ? matBrickAlt : matBrickMain);
            rb.position.set(brickCoords[bi][0], brickCoords[bi][1], brickCoords[bi][2]);
            rb.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(rb);
        }
    }
    wingPlinthGeo.dispose();
    wingBrickGeo.dispose();
    wingCopingGeo.dispose();
    reliefBrickGeo.dispose();

    // --- 4. Optional Wrought-Iron Garden Cresting (Structure Knob) ---
    if (hasIronCresting) {
        const railSpan = 0.742; // spans from x=0.256 (embedded in pillar) to x=0.998 (inset 2mm from tile edge)
        const railCenterX = 0.627;
        const railGeo = makeRoundedBox(railSpan, 0.026, 0.028, 0.005, 1, 2.6);
        const picketGeo = new THREE.CylinderGeometry(0.011, 0.011, L.ironH, 6);
        const spearGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        spearGeo.scale(0.68, 1.85, 0.55);
        const scrollGeo = new THREE.TorusGeometry(0.044, 0.0085, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const botRail = markNamedPart(makeMesh(`iron_rail_bot_${tag}`, railGeo, matIron));
            botRail.position.set(sgn * railCenterX, L.wingTotalH + 0.055, 0);
            const topRail = markNamedPart(makeMesh(`iron_rail_top_${tag}`, railGeo, matIron));
            topRail.position.set(sgn * railCenterX, L.wingTotalH + L.ironH - 0.075, 0);
            animGroup.add(botRail, topRail);

            const picketXs = [0.40, 0.58, 0.76, 0.92];
            for (let pi = 0; pi < picketXs.length; pi++) {
                const px = sgn * picketXs[pi];
                const picket = makeMesh(`iron_picket_${tag}_${pi + 1}`, picketGeo, matIron);
                picket.position.set(px, L.wingTotalH + L.ironH * 0.5 - 0.015, 0);
                animGroup.add(picket);

                const spear = makeMesh(`iron_spear_${tag}_${pi + 1}`, spearGeo, pi % 2 === 0 ? matBrass : matIron);
                spear.position.set(px, L.wingTotalH + L.ironH + 0.012, 0);
                animGroup.add(spear);
            }

            const scrollXs = [0.49, 0.67, 0.84];
            for (let si = 0; si < scrollXs.length; si++) {
                const sc = makeMesh(`iron_scroll_${tag}_${si + 1}`, scrollGeo, matIron);
                sc.position.set(sgn * scrollXs[si], L.wingTotalH + L.ironH - 0.145, 0);
                animGroup.add(sc);
            }
        }
        railGeo.dispose();
        picketGeo.dispose();
        spearGeo.dispose();
        scrollGeo.dispose();
    }

    // --- 5. Asymmetric Climbing Garden Ivy Accent (Hero Diorama Charm) ---
    const vinePts = [
        [0.31, 0.04, 0.19],
        [0.29, 0.38, 0.25],
        [0.27, 0.78, 0.275],
        [0.24, 1.18, 0.275],
        [0.28, Math.min(L.shaftEndY - 0.08, 1.48), 0.24]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.022, 0.018, 0.015, 0.012, 0.008], 14, 6);
    const vineStem = markNamedPart(makeMesh('garden_ivy_vine', vineGeo, matIvy));
    animGroup.add(vineStem);
    vineGeo.dispose();

    const ivyClusters = [
        { pos: [0.30, 0.34, 0.24], r: 0.095, sx: 1.2, sy: 0.85, sz: 0.95 },
        { pos: [0.27, 0.72, 0.27], r: 0.085, sx: 1.15, sy: 0.9, sz: 0.85 },
        { pos: [0.26, 1.12, 0.26], r: 0.09, sx: 1.1, sy: 0.85, sz: 0.9 },
        { pos: [0.28, Math.min(L.shaftEndY - 0.10, 1.42), 0.23], r: 0.075, sx: 1.05, sy: 0.8, sz: 0.9 },
        { pos: [-0.46, L.wingTotalH + 0.01, -0.14], r: 0.078, sx: 1.35, sy: 0.65, sz: 1.0 }
    ];
    for (let ci = 0; ci < ivyClusters.length; ci++) {
        const ic = ivyClusters[ci];
        const blobGeo = makeSmoothBlob(ic.r, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: ic.sx, scaleY: ic.sy, scaleZ: ic.sz, seed: 41 + ci * 7 });
        const leafMesh = makeMesh(`garden_ivy_cluster_${ci + 1}`, blobGeo, matIvy);
        leafMesh.position.set(ic.pos[0], ic.pos[1], ic.pos[2]);
        animGroup.add(leafMesh);
        blobGeo.dispose();
    }

    // --- 6. Modular Snap Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.pillarCapTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([pillarPlinth, pillarShaft, capSlab, capCrown], { name: 'col_pillar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_garden_wall_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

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