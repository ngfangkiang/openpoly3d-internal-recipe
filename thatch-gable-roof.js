// Asset: thatch_gable_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular thatched gable roof bay with layered reed courses, timber rafters, optional dormer/chimney, and night lantern.
// Grid-locked 2.000m X-span with flat mating faces, OBB roof colliders, and cozy artisan PBR material ladder.

export const meta = {
    id: 'thatch_gable_roof',
    name: 'Thatch Gable Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'cottage_architecture'],
    sceneTags: ['roof', 'thatch', 'gable', 'modular', 'cottage', 'village', 'medieval', 'wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_straw', options: ['golden_straw', 'weathered_reed', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.35, min: 1.0, max: 1.8, step: 0.15 },
        eaveDepth: { type: 'number', group: 'proportion', default: 2.36, min: 2.1, max: 2.6, step: 0.1 },
        roofFeature: { type: 'select', group: 'structure', default: 'dormer_window', options: ['dormer_window', 'stone_chimney', 'bare_gable'] },
        hasRidgeSpars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cozy Dormer Thatch',
            values: { colorway: 'golden_straw', accentColor: '', roofPitch: 1.35, eaveDepth: 2.36, roofFeature: 'dormer_window', hasRidgeSpars: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cottage Roof',
            values: { colorway: 'weathered_reed', accentColor: '', roofPitch: 1.0, eaveDepth: 2.1, roofFeature: 'bare_gable', hasRidgeSpars: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Chimney Roof',
            values: { colorway: 'golden_straw', accentColor: '', roofPitch: 1.8, eaveDepth: 2.6, roofFeature: 'stone_chimney', hasRidgeSpars: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Lantern Night',
            values: { colorway: 'golden_straw', accentColor: '#FF9E2C', roofPitch: 1.35, eaveDepth: 2.36, roofFeature: 'dormer_window', hasRidgeSpars: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Chimney Gable',
            values: { colorway: 'mossy_cottage', accentColor: '#FFB347', roofPitch: 1.5, eaveDepth: 2.4, roofFeature: 'stone_chimney', hasRidgeSpars: false, nightMode: false }
        }
    },
    relatedAssets: ['timber_plaster_wall_2m', 'cottage_doorway_wall_2m', 'thatch_roof_corner_2m', 'village_stone_chimney_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_straw', 'weathered_reed', 'mossy_cottage'], 'golden_straw');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 1.0, 1.8, 1.35);
    const eaveDepth = clamp(options.eaveDepth, 2.1, 2.6, 2.36);
    const roofFeature = pick(options.roofFeature, ['dormer_window', 'stone_chimney', 'bare_gable'], 'dormer_window');
    const hasRidgeSpars = options.hasRidgeSpars !== undefined ? Boolean(options.hasRidgeSpars) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, eaveDepth, roofFeature, hasRidgeSpars, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_straw: {
            thatch: '#C89E54', thatchDark: '#A37B3B', timber: '#6E4726', timberDark: '#4F3219',
            plaster: '#E8DEC8', stone: '#7C828C', rope: '#B89B6A', iron: '#383E46',
            moss: '#568B46', terracotta: '#B55B3D', glow: '#FF9E2C'
        },
        weathered_reed: {
            thatch: '#9C8D70', thatchDark: '#7C6E56', timber: '#5C432C', timberDark: '#422F1E',
            plaster: '#DDD5C4', stone: '#6E747E', rope: '#9E8C6E', iron: '#323740',
            moss: '#4F7A44', terracotta: '#9E543E', glow: '#FFB042'
        },
        mossy_cottage: {
            thatch: '#9E8F56', thatchDark: '#786D3E', timber: '#5B3E24', timberDark: '#3F2A17',
            plaster: '#E2DAC2', stone: '#6A756C', rope: '#A69062', iron: '#343A40',
            moss: '#4E8C42', terracotta: '#A8563A', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_straw;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfD = eaveDepth * 0.5;
    const wallPlateH = 0.16;
    const ridgeY = wallPlateH + roofPitch;
    const slopeAngle = Math.atan2(roofPitch, halfD);
    const slopeLen = Math.hypot(halfD, roofPitch);

    const L = strictLayout({
        roofW: 2.0,
        roofD: eaveDepth,
        halfD,
        baseBayD: Math.min(1.96, eaveDepth - 0.28),
        wallPlateH,
        roofPitch,
        ridgeY,
        thatchThick: 0.24,
        ridgeRollH: 0.16,
        totalH: ridgeY + 0.42,
        slopeAngle,
        slopeLen,
        gableW: 1.96
    });

    const matThatch = makeMat('mat_thatch_main', 'primary_surface', {
        color: pal.thatch, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
        aoYRange: [0, L.totalH]
    });
    const matThatchDark = makeMat('mat_thatch_layer', 'secondary_trim', {
        color: pal.thatchDark, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.8,
        aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_timber_beam', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.65,
        aoYRange: [0, L.totalH]
    });
    const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'wood', normalScale: 0.6,
        aoYRange: [0, L.totalH]
    });
    const matPlaster = makeMat('mat_plaster_gable', 'stone_mineral', {
        color: pal.plaster, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'stone', normalScale: 0.4,
        aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.75
    });
    const matTerracotta = makeMat('mat_terracotta_pot', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.76, metalness: 0.02
    });
    const matRope = makeMat('mat_rope_binding', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.6
    });
    const matMoss = makeMat('mat_moss_tuft', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.0
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_carpenter_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4A2F18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFB0';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.76, h * 0.62);
        ctx.lineTo(w * 0.24, h * 0.62);
        ctx.closePath();
        ctx.stroke();
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('GUILD IV', w * 0.5, h * 0.84, w - 48);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_straw;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thatch_main) matByName.mat_thatch_main.color.set(p.thatch);
        if (matByName.mat_thatch_layer) matByName.mat_thatch_layer.color.set(p.thatchDark);
        if (matByName.mat_timber_beam) matByName.mat_timber_beam.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_plaster_gable) matByName.mat_plaster_gable.color.set(p.plaster);
        if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
        if (matByName.mat_terracotta_pot) matByName.mat_terracotta_pot.color.set(p.terracotta);
        if (matByName.mat_rope_binding) matByName.mat_rope_binding.color.set(p.rope);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_window_glow) {
            matByName.mat_window_glow.color.set(g);
            setDayEmissive(matByName.mat_window_glow, g, 0.28);
            setNightEmissive(matByName.mat_window_glow, g, 1.55);
        }
    });

    const evalRoofSurfaceY = (z) => L.ridgeY - (Math.abs(z) / L.halfD) * L.roofPitch;

    // 1. Base Wall Plates, Soffit Deck & Exposed Rafter Tails (exact 2.000m X-span)
    const plateGeo = makeRoundedBox(L.roofW, L.wallPlateH, 0.16, 0.014, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const plateFront = markNamedPart(makeMesh('wall_plate_front', plateGeo, matTimber));
    plateFront.position.set(0, L.wallPlateH * 0.5, L.baseBayD * 0.5 - 0.08);
    const plateBack = markNamedPart(makeMesh('wall_plate_back', plateGeo, matTimber));
    plateBack.position.set(0, L.wallPlateH * 0.5, -(L.baseBayD * 0.5 - 0.08));
    animGroup.add(plateFront, plateBack);
    plateGeo.dispose();

    mountSurfaceDecal('carpenter_plaque_decal', plateFront, matPlaqueDecal, [0.32, 0.12], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.0, 0.0]
    });

    const soffitDeck = markNamedPart(makeMesh(
        'soffit_ceiling_deck',
        makeRoundedBox(L.roofW, 0.075, L.baseBayD - 0.18, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTimberDark
    ));
    soffitDeck.position.set(0, L.wallPlateH - 0.038, 0);
    animGroup.add(soffitDeck);

    const rafterXList = [-0.68, 0.0, 0.68];
    const rafterLen = L.halfD - L.baseBayD * 0.5 + 0.34;
    const rafterGeo = makeRoundedBox(0.085, 0.095, rafterLen, 0.012, 1, 2.5);
    for (let i = 0; i < rafterXList.length; i++) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const rafter = makeMesh(`rafter_tail_${side}_${i + 1}`, rafterGeo, matTimberDark);
            const zMid = sgn * (L.baseBayD * 0.5 + (L.halfD - L.baseBayD * 0.5) * 0.38);
            rafter.position.set(rafterXList[i], evalRoofSurfaceY(zMid) - 0.06, zMid);
            rafter.rotation.x = sgn * L.slopeAngle;
            animGroup.add(rafter);
        }
    }
    rafterGeo.dispose();

    // 2. Gable End Plaster Tympanum & Half-Timbered Framing (strictly inside |x| <= 0.996m)
    const bayHalfD = L.baseBayD * 0.5 - 0.02;
    const gablePts = [
        [-bayHalfD, L.wallPlateH - 0.02],
        [bayHalfD, L.wallPlateH - 0.02],
        [0, L.ridgeY - 0.04]
    ];
    const gableCoreGeo = makeBeveledExtrude(gablePts, L.gableW, 0, { axis: 'x', creaseDeg: 40 });
    const gableCore = markNamedPart(makeMesh('gable_plaster_core', gableCoreGeo, matPlaster));
    animGroup.add(gableCore);
    gableCoreGeo.dispose();

    const collarY = L.wallPlateH + L.roofPitch * 0.44;
    const collarHalfZ = bayHalfD * (1 - 0.44) - 0.04;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const faceX = sgn * (L.gableW * 0.5 + 0.008);
        const kingPost = makeMesh(`gable_king_post_${tag}`, makeRoundedBox(0.024, L.roofPitch - 0.10, 0.10, 0.006, 1, 2.5), matTimber);
        kingPost.position.set(faceX, L.wallPlateH + (L.roofPitch - 0.10) * 0.5, 0);
        const collarBeam = makeMesh(`gable_collar_beam_${tag}`, makeRoundedBox(0.026, 0.095, collarHalfZ * 2.0, 0.006, 1, 2.5), matTimber);
        collarBeam.position.set(faceX, collarY, 0);
        animGroup.add(kingPost, collarBeam);

        for (const zSgn of [-1, 1]) {
            const strut = makeStrutBetween(
                `gable_brace_${tag}_${zSgn > 0 ? 'f' : 'b'}`,
                [faceX, L.wallPlateH + 0.06, 0],
                [faceX, collarY + 0.02, zSgn * (collarHalfZ * 0.72)],
                0.036, matTimberDark, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            strut.scale.x = 0.55;
        }
    }

    // 3. Primary Thatch Gable Shell (Watertight, Seamless 2.000m X-Span, Rolled Eaves)
    const thickY = L.thatchThick / Math.cos(L.slopeAngle);
    const eaveOverZ = L.halfD + 0.06;
    const eaveLipY = L.wallPlateH - 0.06;
    const midSag = 0.045;
    const thatchProfile = [
        [0, L.ridgeY + thickY * 0.94],
        [eaveOverZ * 0.48, evalRoofSurfaceY(eaveOverZ * 0.48) + thickY * 0.92 - midSag],
        [eaveOverZ, eaveLipY + L.thatchThick * 0.78],
        [eaveOverZ + 0.04, eaveLipY + L.thatchThick * 0.34],
        [eaveOverZ - 0.02, eaveLipY],
        [L.halfD * 0.5, evalRoofSurfaceY(L.halfD * 0.5) - 0.02],
        [0, L.ridgeY - 0.03],
        [-L.halfD * 0.5, evalRoofSurfaceY(L.halfD * 0.5) - 0.02],
        [-(eaveOverZ - 0.02), eaveLipY],
        [-(eaveOverZ + 0.04), eaveLipY + L.thatchThick * 0.34],
        [-eaveOverZ, eaveLipY + L.thatchThick * 0.78],
        [-eaveOverZ * 0.48, evalRoofSurfaceY(eaveOverZ * 0.48) + thickY * 0.92 - midSag]
    ];
    const thatchShellGeo = makeBeveledExtrude(thatchProfile, L.roofW, 0, {
        axis: 'x', cornerRadius: 0.042, cornerSegments: 3, creaseDeg: 48
    });
    const thatchShell = markNamedPart(makeMesh('thatch_main_shell', thatchShellGeo, matThatch));
    animGroup.add(thatchShell);
    thatchShellGeo.dispose();

    // 4. Stepped Layered Thatch Reed Courses (Front & Back for chunky depth)
    const courseFracs = [0.24, 0.54, 0.82];
    const courseSpan = L.slopeLen * 0.33;
    const courseGeo = makeRoundedBox(L.roofW, 0.072, courseSpan, 0.024, { segments: 2, smoothness: 2.25, flatAxes: ['x'] });
    for (let ci = 0; ci < courseFracs.length; ci++) {
        const frac = courseFracs[ci];
        const zAbs = frac * L.halfD;
        const nLift = L.thatchThick * 0.76 + (ci === 2 ? 0.016 : 0.008);
        const ny = Math.cos(L.slopeAngle) * nLift;
        const nz = Math.sin(L.slopeAngle) * nLift;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const course = makeMesh(`thatch_course_${side}_${ci + 1}`, courseGeo, ci % 2 === 0 ? matThatchDark : matThatch);
            course.position.set(0, evalRoofSurfaceY(zAbs) + ny, sgn * (zAbs + nz));
            course.rotation.x = sgn * (L.slopeAngle + 0.04);
            animGroup.add(course);
        }
    }
    courseGeo.dispose();

    // 5. Rounded Thatch Ridge Roll & Hazel Runner Poles
    const ridgeRoll = markNamedPart(makeMesh(
        'thatch_ridge_roll',
        makeRoundedBox(L.roofW, L.ridgeRollH, 0.30, 0.065, { segments: 2, smoothness: 2.15, flatAxes: ['x'] }),
        matThatchDark
    ));
    ridgeRoll.position.set(0, L.ridgeY + thickY * 0.90, 0);
    animGroup.add(ridgeRoll);

    const rPole = 0.026;
    const runnerGeo = makeRoundedBox(L.roofW, rPole * 2.0, rPole * 2.0, rPole * 0.75, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const runner = makeMesh(`ridge_hazel_pole_${sgn > 0 ? 'f' : 'b'}`, runnerGeo, matTimberDark);
        runner.position.set(0, L.ridgeY + thickY * 0.80, sgn * 0.16);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const lashingXs = [-0.72, -0.24, 0.24, 0.72];
    const lashGeo = new THREE.TorusGeometry(0.038, 0.011, 6, 12);
    for (let li = 0; li < lashingXs.length; li++) {
        for (const sgn of [-1, 1]) {
            const lash = makeMesh(`ridge_rope_lash_${li + 1}_${sgn > 0 ? 'f' : 'b'}`, lashGeo, matRope);
            lash.position.set(lashingXs[li], L.ridgeY + thickY * 0.80, sgn * 0.16);
            lash.rotation.y = Math.PI * 0.5;
            animGroup.add(lash);
        }
    }
    lashGeo.dispose();

    // 6. Optional Crossed Timber Ridge Spars (Structure Knob)
    if (hasRidgeSpars) {
        const sparXs = [-0.62, 0.0, 0.62];
        const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.52, 0.052, 0.010, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.09, 6);
        for (let si = 0; si < sparXs.length; si++) {
            const sx = sparXs[si];
            const sparF = makeMesh(`ridge_spar_f_${si + 1}`, sparGeo, matTimber);
            sparF.position.set(sx - 0.025, L.ridgeY + thickY * 0.94, 0.04);
            sparF.rotation.x = 0.66;
            const sparB = makeMesh(`ridge_spar_b_${si + 1}`, sparGeo, matTimber);
            sparB.position.set(sx + 0.025, L.ridgeY + thickY * 0.94, -0.04);
            sparB.rotation.x = -0.66;
            const rivet = makeMesh(`ridge_spar_rivet_${si + 1}`, rivetGeo, matIron);
            rivet.position.set(sx, L.ridgeY + thickY * 1.02, 0);
            rivet.rotation.z = Math.PI * 0.5;
            animGroup.add(sparF, sparB, rivet);
        }
        sparGeo.dispose();
        rivetGeo.dispose();
    }

    // 7. Organic Thatch Tufts & Moss Accents (Anti-tiling rhythm, strictly inside |x| <= 0.82)
    const tuftConfigs = [
        [-0.64, 0.68, 1], [0.58, 0.54, 1], [-0.48, 0.62, -1], [0.66, 0.72, -1]
    ];
    const tuftGeo = makeRoundedBox(0.22, 0.055, 0.16, 0.022, 1, 2.2);
    for (let ti = 0; ti < tuftConfigs.length; ti++) {
        const [tx, zFrac, sgn] = tuftConfigs[ti];
        const zAbs = zFrac * L.halfD;
        const tuft = makeMesh(`thatch_reed_tuft_${ti + 1}`, tuftGeo, ti % 2 === 0 ? matThatch : matMoss);
        const lift = L.thatchThick * 0.94;
        tuft.position.set(tx, evalRoofSurfaceY(zAbs) + Math.cos(L.slopeAngle) * lift, sgn * (zAbs + Math.sin(L.slopeAngle) * lift));
        tuft.rotation.set(sgn * (L.slopeAngle + 0.05), (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 8. Structure Knob: Dormer Window | Stone Chimney | Bare Gable Finial
    if (roofFeature === 'dormer_window') {
        const dormX = -0.14;
        const dormZ = L.halfD * 0.56;
        const dormBaseY = evalRoofSurfaceY(dormZ) + 0.04;
        const dormW = 0.68;
        const dormH = 0.62;
        const dormD = 0.66;

        const dormBody = markNamedPart(makeMesh(
            'dormer_plaster_body',
            makeRoundedBox(dormW, dormH, dormD, 0.018, 1, 2.6),
            matPlaster
        ));
        dormBody.position.set(dormX, dormBaseY + dormH * 0.42, dormZ - dormD * 0.24);
        animGroup.add(dormBody);

        const dormFaceZ = dormZ - dormD * 0.24 + dormD * 0.5;
        const dormFrame = markNamedPart(makeMesh(
            'dormer_window_recess',
            makeRecessedPanel(dormW - 0.14, dormH - 0.16, 0.10, 0.055, 0.065, 0.010, { upAxis: '+z' }),
            matTimber
        ));
        dormFrame.position.set(dormX, dormBaseY + dormH * 0.44, dormFaceZ + 0.025);
        animGroup.add(dormFrame);

        const dormGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(dormW - 0.26, dormH - 0.28, 0.022, 0.004, 1, 2.5),
            matGlow, false
        ));
        dormGlass.position.set(dormX, dormBaseY + dormH * 0.44, dormFaceZ + 0.018);
        animGroup.add(dormGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.032, dormH - 0.25, 0.032, 0.005, 1, 2.5), matTimberDark);
        mullionV.position.set(dormX, dormBaseY + dormH * 0.44, dormFaceZ + 0.038);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(dormW - 0.23, 0.032, 0.032, 0.005, 1, 2.5), matTimberDark);
        mullionH.position.set(dormX, dormBaseY + dormH * 0.44, dormFaceZ + 0.042);
        animGroup.add(mullionV, mullionH);

        const dormRoofHalfW = dormW * 0.5 + 0.16;
        const dormRoofPts = [
            [0, 0.36],
            [dormRoofHalfW, 0.06],
            [dormRoofHalfW - 0.04, -0.04],
            [0, 0.22],
            [-(dormRoofHalfW - 0.04), -0.04],
            [-dormRoofHalfW, 0.06]
        ];
        const dormRoofGeo = makeBeveledExtrude(dormRoofPts, dormD + 0.22, 0.022, {
            axis: 'z', cornerRadius: 0.025, cornerSegments: 2, creaseDeg: 45
        });
        const dormRoof = markNamedPart(makeMesh('dormer_thatch_gablet', dormRoofGeo, matThatchDark));
        dormRoof.position.set(dormX, dormBaseY + dormH * 0.84, dormZ - dormD * 0.22);
        animGroup.add(dormRoof);
        dormRoofGeo.dispose();

        const planter = makeMesh('dormer_flower_box', makeRoundedBox(dormW - 0.10, 0.11, 0.14, 0.014, 1, 2.5), matTimberDark);
        planter.position.set(dormX, dormBaseY + 0.08, dormFaceZ + 0.07);
        animGroup.add(planter);

        const herbGeo = makeRoundedBox(0.13, 0.11, 0.11, 0.038, 1, 2.1);
        for (let hi = -1; hi <= 1; hi++) {
            const herb = makeMesh(`dormer_herb_${hi + 2}`, herbGeo, matMoss);
            herb.position.set(dormX + hi * 0.16, dormBaseY + 0.16, dormFaceZ + 0.07);
            herb.rotation.y = hi * 0.35;
            animGroup.add(herb);
        }
        herbGeo.dispose();
    } else if (roofFeature === 'stone_chimney') {
        const chimX = 0.46;
        const chimZ = -0.22;
        const chimBaseY = L.wallPlateH + 0.05;
        const chimTopY = L.ridgeY + thickY + 0.44;
        const chimH = chimTopY - chimBaseY;

        const chimStack = markNamedPart(makeMesh(
            'chimney_stone_stack',
            makeRoundedBox(0.46, chimH, 0.46, 0.026, { segments: 2, smoothness: 2.5, taper: 0.84 }),
            matStone
        ));
        chimStack.position.set(chimX, chimBaseY + chimH * 0.5, chimZ);
        animGroup.add(chimStack);

        const chimCrown = markNamedPart(makeMesh(
            'chimney_stone_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.11, 0.50, 0.018, 1, 2.6)),
            matStone
        ));
        chimCrown.position.set(chimX, chimTopY + 0.03, chimZ);
        animGroup.add(chimCrown);

        const quoinGeo = makeRoundedBox(0.14, 0.11, 0.14, 0.014, 1, 2.4);
        const quoinPos = [
            [-0.17, chimTopY - 0.24, 0.17],
            [0.17, chimTopY - 0.40, 0.17],
            [0.17, chimTopY - 0.22, -0.17],
            [-0.17, chimTopY - 0.38, -0.17]
        ];
        for (let qi = 0; qi < quoinPos.length; qi++) {
            const q = makeMesh(`chimney_quoin_${qi + 1}`, quoinGeo, matStone);
            q.position.set(chimX + quoinPos[qi][0], quoinPos[qi][1], chimZ + quoinPos[qi][2]);
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const potProfile = [
            [0, 0], [0.11, 0], [0.105, 0.05], [0.088, 0.22],
            [0.112, 0.26], [0.112, 0.30], [0.072, 0.30], [0, 0.24]
        ];
        const potGeo = makeLatheProfile(potProfile, 14, null, 35);
        const chimPot = markNamedPart(makeMesh('chimney_terracotta_pot', potGeo, matTerracotta));
        chimPot.position.set(chimX, chimTopY + 0.07, chimZ);
        animGroup.add(chimPot);
        potGeo.dispose();

        const hoodCap = makeMesh('chimney_spark_hood', makeRoundedBox(0.28, 0.04, 0.28, 0.012, 1, 2.6), matIron);
        hoodCap.position.set(chimX, chimTopY + 0.48, chimZ);
        animGroup.add(hoodCap);
        for (const sx of [-0.08, 0.08]) {
            for (const sz of [-0.08, 0.08]) {
                makeStrutBetween(
                    `chimney_hood_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [chimX + sx, chimTopY + 0.35, chimZ + sz],
                    [chimX + sx * 1.1, chimTopY + 0.47, chimZ + sz * 1.1],
                    0.012, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
                );
            }
        }
    } else {
        const finialBase = markNamedPart(makeMesh(
            'ridge_finial_post',
            makeRoundedBox(0.10, 0.34, 0.10, 0.016, 1, 2.5),
            matTimber
        ));
        finialBase.position.set(0.0, L.ridgeY + thickY + 0.12, 0);
        const finialKnob = makeMesh(
            'ridge_finial_knob',
            makeLatheProfile([[0, 0], [0.06, 0.02], [0.075, 0.09], [0.04, 0.16], [0, 0.20]], 12, null, 40),
            matIron
        );
        finialKnob.position.set(0.0, L.ridgeY + thickY + 0.27, 0);
        animGroup.add(finialBase, finialKnob);
    }

    // 9. Cozy Hanging Eave Lantern (Asymmetric front-eave focal accent & nightMode glow)
    const lantX = roofFeature === 'stone_chimney' ? -0.62 : 0.64;
    const lantZ = L.baseBayD * 0.5 + 0.12;
    const lantTopY = L.wallPlateH + 0.02;
    const lantArm = makeMesh('eave_lantern_arm', makeRoundedBox(0.045, 0.045, 0.22, 0.008, 1, 2.5), matIron);
    lantArm.position.set(lantX, lantTopY, lantZ - 0.06);
    const lantCap = makeMesh('eave_lantern_cap', makeRoundedBox(0.14, 0.042, 0.14, 0.010, 1, 2.5), matIron);
    lantCap.position.set(lantX, lantTopY - 0.05, lantZ + 0.02);
    const lantCore = markNamedPart(makeMesh('eave_lantern_glow', makeRoundedBox(0.10, 0.13, 0.10, 0.016, 1, 2.4), matGlow, false));
    lantCore.position.set(lantX, lantTopY - 0.12, lantZ + 0.02);
    const lantBase = makeMesh('eave_lantern_base', makeRoundedBox(0.13, 0.036, 0.13, 0.008, 1, 2.5), matIron);
    lantBase.position.set(lantX, lantTopY - 0.19, lantZ + 0.02);
    animGroup.add(lantArm, lantCap, lantCore, lantBase);

    // 10. Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + thickY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.wallPlateH * 0.5, 0],
        halfExtents: [1.0, L.wallPlateH * 0.5, L.baseBayD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const zMid = sgn * L.halfD * 0.5;
        addCollider({
            name: `col_roof_slope_${sgn > 0 ? 'f' : 'b'}`, type: 'box', parentNode: animGroup,
            center: [0, evalRoofSurfaceY(Math.abs(zMid)) + L.thatchThick * 0.45, zMid],
            rot: [sgn * L.slopeAngle, 0, 0],
            halfExtents: [1.0, L.thatchThick * 0.55, L.slopeLen * 0.52],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}