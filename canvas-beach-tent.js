// Asset: canvas_beach_tent | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi coastal canvas beach cabana on rounded sand plinth with flared striped canopy, driftwood poles, guy-lines, cozy interior, and optional side awning + beach gear.

export const meta = {
    id: 'canvas_beach_tent',
    name: 'Canvas Beach Tent',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shelter_open_front', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['beach', 'tent', 'cabana', 'canvas', 'tropical', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_stripe', options: ['coastal_stripe', 'coral_cabana', 'lagoon_breeze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        hasSideAwningAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Stripe Cabana', values: { colorway: 'coastal_stripe', accentColor: '', tentWidth: 2.8, hasSideAwningAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sun Shade', values: { colorway: 'coastal_stripe', accentColor: '', tentWidth: 2.4, hasSideAwningAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Pavilion', values: { colorway: 'coral_cabana', accentColor: '', tentWidth: 3.4, hasSideAwningAndGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Lagoon', values: { colorway: 'lagoon_breeze', accentColor: '#FF9E2C', tentWidth: 3.0, hasSideAwningAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Tent', values: { colorway: 'coral_cabana', accentColor: '#FF9E2C', tentWidth: 3.2, hasSideAwningAndGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_beach_lounger', 'tropical_tiki_bar', 'palm_tree_cluster', 'wooden_surfboard_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_stripe', 'coral_cabana', 'lagoon_breeze'], 'coastal_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 2.4, 3.4, 2.8);
    const hasSideAwningAndGear = options.hasSideAwningAndGear !== undefined ? Boolean(options.hasSideAwningAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasSideAwningAndGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_stripe: { canvas: '#F6EEDB', stripe: '#2B6CB0', wood: '#9C6B3F', mat: '#D9B675', cooler: '#3A8CC7', surf: '#E86F51', glow: '#FF9E2C' },
        coral_cabana: { canvas: '#FFF5E8', stripe: '#D64950', wood: '#8B5E38', mat: '#DEC082', cooler: '#E36B5B', surf: '#2D9C95', glow: '#FFAA3B' },
        lagoon_breeze: { canvas: '#F3F2E4', stripe: '#2A8F8A', wood: '#8C6239', mat: '#D4B475', cooler: '#319795', surf: '#F2B138', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_stripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + (hasSideAwningAndGear ? 2.15 : 1.35)) * S,
        plinthH: 0.22 * S,
        plinthD: 3.65 * S,
        tentW: tentWidth * S,
        tentD: 2.35 * S,
        eaveH: 1.56 * S,
        pitchH: 0.96 * S,
        canopyW: (tentWidth + 0.56) * S,
        canopyD: 2.92 * S,
        canopyThick: 0.085 * S,
        canopySag: 0.12 * S,
        rPole: 0.048 * S,
        rStake: 0.026 * S,
        awningSpan: 1.08 * S,
        hasSideAwningAndGear: hasSideAwningAndGear ? 1 : 0
    });

    const matSand = makeMat('mat_beach_sand', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matStone = makeMat('mat_beach_stone', 'stone_mineral', { color: '#8A9199', roughness: 0.88, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_tent_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matWoven = makeMat('mat_beach_woven', 'secondary_trim', { color: pal.mat, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#C8A878', roughness: 0.86, metalness: 0.01 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCooler = makeMat('mat_beach_cooler', 'primary_surface', { color: pal.cooler, roughness: 0.36, metalness: 0.06 });
    const matSurf = makeMat('mat_beach_surf', 'cloth_accent', { color: pal.surf, roughness: 0.32, metalness: 0.06 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#C8ECFA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_stripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_stripe) matByName.mat_tent_stripe.color.set(p.stripe);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_beach_woven) matByName.mat_beach_woven.color.set(p.mat);
        if (matByName.mat_beach_cooler) matByName.mat_beach_cooler.color.set(p.cooler);
        if (matByName.mat_beach_surf) matByName.mat_beach_surf.color.set(p.surf);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.50);
        }
    });

    const tentCenterX = hasSideAwningAndGear ? -0.34 * S : 0;
    const baseY = L.plinthH;
    const postHalfX = L.tentW * 0.48;
    const postHalfZ = L.tentD * 0.46;
    const roofBaseY = baseY + L.eaveH;

    // 1. Rounded sand plinth + woven mat
    const plinth = markNamedPart(makeMesh('beach_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const matFloor = markNamedPart(makeMesh('tent_woven_mat', makeRoundedBox(L.tentW - 0.16 * S, 0.045 * S, L.tentD - 0.12 * S, 0.018 * S, 2, 2.5), matWoven));
    matFloor.position.set(tentCenterX, baseY + 0.016 * S, 0.06 * S);
    animGroup.add(matFloor);

    const matBorder = makeMesh('tent_mat_border', makeRoundedBox(L.tentW - 0.06 * S, 0.032 * S, L.tentD - 0.02 * S, 0.014 * S, 2, 2.5), matStripe);
    matBorder.position.set(tentCenterX, baseY + 0.008 * S, 0.06 * S);
    animGroup.add(matBorder);

    // 2. Driftwood frame: 4 corner eave poles + 2 center ridge poles + brass ferrules
    const eavePoleH = L.eaveH + 0.10 * S;
    const eavePoleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.05, eavePoleH * 0.18],
        [L.rPole * 0.94, eavePoleH * 0.85], [L.rPole * 1.02, eavePoleH], [0, eavePoleH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.18, 0], [L.rPole * 1.18, 0.09 * S], [0, 0.09 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = tentCenterX + sx * postHalfX;
            const pz = sz * postHalfZ;
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eavePoleGeo, matWood);
            pole.position.set(px, baseY - 0.04 * S, pz);
            animGroup.add(pole);
            const ferr = makeMesh(`tent_ferrule_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
            ferr.position.set(px, baseY + 0.02 * S, pz);
            animGroup.add(ferr);
        }
    }
    eavePoleGeo.dispose();

    const ridgePoleH = L.eaveH + L.pitchH + 0.08 * S;
    const centerPoleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.28, 0], [L.rPole * 1.12, ridgePoleH * 0.5],
        [L.rPole * 1.02, ridgePoleH], [0, ridgePoleH]
    ], 10);
    for (const sx of [-1, 1]) {
        const px = tentCenterX + sx * postHalfX;
        const cp = makeMesh(`tent_center_pole_${sx > 0 ? 'l' : 'r'}`, centerPoleGeo, matWood);
        cp.position.set(px, baseY - 0.04 * S, 0);
        animGroup.add(cp);
        const cf = makeMesh(`tent_center_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
        cf.position.set(px, baseY + 0.02 * S, 0);
        animGroup.add(cf);
    }
    centerPoleGeo.dispose();
    ferruleGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.24 * S, 0.11 * S, 0.11 * S, 0.03 * S, 2, 2.5)), matWood));
    ridgeBeam.position.set(tentCenterX, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.045 * S], [0.036 * S, 0.095 * S], [0, 0.11 * S]], 10);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(tentCenterX + sx * (L.canopyW * 0.5 + 0.11 * S), roofBaseY + L.pitchH + 0.04 * S, 0);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
    }
    capGeo.dispose();

    // Eave purlin rails connecting front & back corner poles
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `tent_eave_rail_${sz > 0 ? 'f' : 'b'}`,
            [tentCenterX - postHalfX, roofBaseY - 0.02 * S, sz * postHalfZ],
            [tentCenterX + postHalfX, roofBaseY - 0.02 * S, sz * postHalfZ],
            0.034 * S, matWood, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 3. Flared canvas canopy + raised coastal stripe ribs + side gables + scalloped valances
    const canopyMesh = markNamedPart(makeMesh(
        'tent_canvas_canopy',
        makeFlaredRoof(L.canopyW, L.pitchH, L.canopyD, L.canopyThick, L.canopySag, { ridgeAxis: 'x' }),
        matCanvas
    ));
    canopyMesh.position.set(tentCenterX, roofBaseY, 0);
    animGroup.add(canopyMesh);

    const stripeCount = 5;
    for (let i = 0; i < stripeCount; i++) {
        const frac = (i + 0.5) / stripeCount - 0.5;
        const sx = frac * (L.canopyW - 0.36 * S);
        const pts = [];
        for (let k = 0; k <= 12; k++) {
            const gz = -L.canopyD * 0.485 + (k / 12) * (L.canopyD * 0.97);
            const gy = evalFlaredRoofY(sx, gz, L.canopyW, L.pitchH, L.canopyD, L.canopySag, 'x') + L.canopyThick * 0.46;
            pts.push([tentCenterX + sx, roofBaseY + gy, gz]);
        }
        const ribGeo = makeTaperedTube(pts, 0.115 * S, 14, 8, { profile: 'strap', aspect: 0.18, widthHint: [1, 0, 0] });
        animGroup.add(makeMesh(`canopy_stripe_${i + 1}`, ribGeo, matStripe));
    }

    // Side triangular canvas gables under roof eaves
    const gHalfD = postHalfZ + 0.04 * S;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postHalfX, gz, L.canopyW, L.pitchH, L.canopyD, L.canopySag, 'x') + 0.02 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.07 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(tentCenterX + sx * (postHalfX - 0.02 * S), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front & back scalloped valance trim + central coastal compass emblem plaque
    const valanceGeo = makeRoundedBox(L.canopyW - 0.08 * S, 0.19 * S, 0.055 * S, 0.018 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const val = makeMesh(`tent_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matStripe);
        val.position.set(tentCenterX, roofBaseY - 0.09 * S, sz * (L.canopyD * 0.48));
        animGroup.add(val);
    }
    valanceGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh('tent_front_emblem_plaque', makeRoundedBox(0.56 * S, 0.24 * S, 0.068 * S, 0.02 * S, 2, 2.5), matCanvas));
    frontPlaque.position.set(tentCenterX, roofBaseY - 0.08 * S, L.canopyD * 0.48 + 0.022 * S);
    animGroup.add(frontPlaque);

    const compassMat = makeCanvasDecal('mat_coastal_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.canvas, primaryColor: pal.stripe, accentColor: '#D4A24C' });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('tent_compass_decal', frontPlaque, compassMat, [0.20 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Back canvas wall with recessed breeze window + tied-back side curtains
    const backWall = markNamedPart(makeMesh('tent_back_wall', makeRoundedBox(L.tentW - 0.06 * S, L.eaveH + 0.04 * S, 0.08 * S, 0.025 * S, 2, 2.45), matCanvas));
    backWall.position.set(tentCenterX, baseY + L.eaveH * 0.5, -postHalfZ);
    animGroup.add(backWall);

    const backWinFrame = makeMesh('tent_back_vent_window', makeRecessedPanel(0.86 * S, 0.62 * S, 0.11 * S, 0.075 * S, 0.06 * S, 0.015 * S, { face: '-z' }), matStripe);
    backWinFrame.position.set(tentCenterX, baseY + L.eaveH * 0.56, -postHalfZ - 0.04 * S);
    animGroup.add(backWinFrame);

    const rolledFlap = makeMesh('tent_back_rolled_flap', makeRoundedBox(0.92 * S, 0.13 * S, 0.13 * S, 0.045 * S, 2, 2.3), matCanvas);
    rolledFlap.position.set(tentCenterX, baseY + L.eaveH * 0.56 + 0.34 * S, -postHalfZ - 0.08 * S);
    animGroup.add(rolledFlap);

    // Tied-back canvas drapes on front & back side openings
    const drapePts = [
        [0, L.eaveH, 0],
        [0, L.eaveH * 0.68, 0.05 * S],
        [0, L.eaveH * 0.44, 0.11 * S],
        [0, L.eaveH * 0.18, 0.04 * S],
        [0, 0.02 * S, 0.02 * S]
    ];
    const drapeGeo = makeTaperedTube(drapePts, [0.16 * S, 0.13 * S, 0.085 * S, 0.15 * S, 0.18 * S], 12, 8, { profile: 'ribbon', aspect: 0.45, widthHint: [1, 0, 0] });
    const tieRingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.03 * S], [0.095 * S, 0.06 * S], [0, 0.06 * S]], 10);
    for (const sx of [-1, 1]) {
        const px = tentCenterX + sx * (postHalfX - 0.06 * S);
        const drape = makeMesh(`tent_front_drape_${sx > 0 ? 'l' : 'r'}`, drapeGeo, matStripe);
        drape.position.set(px, baseY - 0.01 * S, postHalfZ - 0.06 * S);
        animGroup.add(drape);
        const tie = makeMesh(`tent_drape_tie_${sx > 0 ? 'l' : 'r'}`, tieRingGeo, matRope);
        tie.position.set(px, baseY + L.eaveH * 0.41, postHalfZ + 0.02 * S);
        animGroup.add(tie);
    }
    drapeGeo.dispose();
    tieRingGeo.dispose();

    // 5. Skinned pennant flag at peak (static_diorama optional flag_*)
    const flagStaffH = 0.46 * S;
    const flagStaff = makeMesh('tent_flag_staff', makeRoundedBox(0.036 * S, flagStaffH, 0.036 * S, 0.01 * S, 1, 2.6), matWood);
    flagStaff.position.set(tentCenterX, roofBaseY + L.pitchH + 0.06 * S + flagStaffH * 0.5, 0);
    animGroup.add(flagStaff);

    const flagGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.014 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.04 * S, centered: false
    });
    flagGeo.translate(0.23 * S, 0, 0);
    const flagRig = bindAutoSkinByAxis('flag_pennant', flagGeo, matStripe, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
    });
    flagRig.group.position.set(tentCenterX, roofBaseY + L.pitchH + flagStaffH - 0.14 * S, 0);
    if (flagRig.mesh) flagRig.mesh.receiveShadow = false;

    // 6. Cozy interior: cushions + low driftwood table + tropical cup + string lights
    const cushionGeo = makeRoundedBox(0.48 * S, 0.18 * S, 0.44 * S, 0.075 * S, 2, 2.3);
    for (const [ci, cx, cz, ry, matC] of [
        [1, tentCenterX - 0.54 * S, -0.42 * S, 0.24, matStripe],
        [2, tentCenterX + 0.48 * S, -0.46 * S, -0.30, matSurf]
    ]) {
        const cush = makeMesh(`tent_cushion_${ci}`, cushionGeo, matC);
        cush.position.set(cx, baseY + 0.11 * S, cz);
        cush.rotation.set(0.08 * (rand() - 0.5), ry, 0.06 * (rand() - 0.5));
        animGroup.add(cush);
    }
    cushionGeo.dispose();

    const tableTopY = baseY + 0.34 * S;
    const lowTableTop = markNamedPart(makeMesh('tent_low_table', makeRoundedBox(0.76 * S, 0.06 * S, 0.52 * S, 0.02 * S, 2, 2.5), matWood));
    lowTableTop.position.set(tentCenterX, tableTopY, 0.18 * S);
    animGroup.add(lowTableTop);
    const tLegGeo = makeRoundedBox(0.06 * S, 0.32 * S, 0.06 * S, 0.015 * S, 1, 2.6);
    for (const lx of [-0.30 * S, 0.30 * S]) {
        for (const lz of [-0.18 * S, 0.18 * S]) {
            const leg = makeMesh(`table_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, tLegGeo, matWood);
            leg.position.set(tentCenterX + lx, baseY + 0.17 * S, 0.18 * S + lz);
            animGroup.add(leg);
        }
    }
    tLegGeo.dispose();

    const cupGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.066 * S, 0.13 * S], [0.056 * S, 0.145 * S], [0, 0.135 * S]
    ], 10);
    const cup = makeMesh('tent_drink_cup', cupGeo, matSurf);
    cup.position.set(tentCenterX + 0.14 * S, tableTopY + 0.025 * S, 0.16 * S);
    animGroup.add(cup);
    cupGeo.dispose();

    // 3 compact warm fairy-lantern bulbs tucked under front eave rail
    const bulbGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.15 });
    for (let bi = -1; bi <= 1; bi++) {
        const bulb = makeMesh(`tent_fairy_bulb_${bi + 2}`, bulbGeo, matGlow, false);
        bulb.position.set(tentCenterX + bi * (L.tentW * 0.28), roofBaseY - 0.11 * S, postHalfZ - 0.04 * S);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    // 7. 4 Corner guy ropes + angled wooden stakes (clamped strictly inside plinth)
    const maxStakeX = L.plinthW * 0.5 - 0.14 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.14 * S;
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake * 0.65, 0.04 * S], [L.rStake, 0.24 * S], [L.rStake * 1.15, 0.28 * S], [0, 0.30 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topX = tentCenterX + sx * postHalfX;
            const topZ = sz * postHalfZ;
            const stX = Math.max(-maxStakeX, Math.min(maxStakeX, tentCenterX + sx * (postHalfX + 0.44 * S)));
            const stZ = Math.max(-maxStakeZ, Math.min(maxStakeZ, sz * (postHalfZ + 0.42 * S)));
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matWood);
            stake.position.set(stX, baseY - 0.06 * S, stZ);
            stake.rotation.set(sz * 0.32, 0, -sx * 0.32);
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guy_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [topX, roofBaseY - 0.04 * S, topZ],
                [stX, baseY + 0.14 * S, stZ],
                0.011 * S, matRope, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    stakeGeo.dispose();

    // Decorative coastal pebbles clamped to plinth
    const rockGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.1 });
    for (const [ri, rx, rz, rs] of [
        [1, tentCenterX - postHalfX - 0.24 * S, postHalfZ - 0.18 * S, 1.0],
        [2, tentCenterX - postHalfX - 0.12 * S, -postHalfZ - 0.22 * S, 0.78]
    ]) {
        const rock = makeMesh(`beach_pebble_${ri}`, rockGeo, matStone);
        rock.position.set(Math.max(-maxStakeX, Math.min(maxStakeX, rx)), baseY + 0.03 * S, Math.max(-maxStakeZ, Math.min(maxStakeZ, rz)));
        rock.scale.setScalar(rs);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 8. Asymmetric Side Awning Wing + Harbor Lantern + Beach Cooler & Surfboard
    if (hasSideAwningAndGear) {
        const wingStartX = tentCenterX + postHalfX;
        const wingEndX = Math.min(maxStakeX - 0.06 * S, wingStartX + L.awningSpan);
        const wingW = wingEndX - wingStartX;
        const wingMidX = (wingStartX + wingEndX) * 0.5;
        const wingOuterY = baseY + L.eaveH - 0.24 * S;

        const awningPanel = markNamedPart(makeMesh('tent_side_awning', makeRoundedBox(wingW + 0.12 * S, 0.055 * S, L.tentD * 0.86, 0.02 * S, 2, 2.45), matStripe));
        awningPanel.position.set(wingMidX, (roofBaseY + wingOuterY) * 0.5, 0);
        awningPanel.rotation.z = -Math.atan2(roofBaseY - wingOuterY, wingW);
        animGroup.add(awningPanel);

        for (const sz of [-1, 1]) {
            const az = sz * (L.tentD * 0.36);
            makeStrutBetween(
                `awning_pole_${sz > 0 ? 'f' : 'b'}`,
                [wingEndX, baseY - 0.04 * S, az],
                [wingEndX, wingOuterY + 0.04 * S, az],
                L.rPole * 0.84, matWood, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Vintage beach cooler box under side awning
        const coolerX = wingMidX + 0.04 * S;
        const coolerBody = markNamedPart(makeMesh('beach_cooler_box', makeRoundedBox(0.56 * S, 0.38 * S, 0.38 * S, 0.04 * S, 2, 2.45), matCooler));
        coolerBody.position.set(coolerX, baseY + 0.18 * S, -0.32 * S);
        coolerBody.rotation.y = -0.18;
        animGroup.add(coolerBody);

        const coolerLid = makeMesh('beach_cooler_lid', makeRoundedBox(0.59 * S, 0.09 * S, 0.41 * S, 0.03 * S, 2, 2.45), matCanvas);
        coolerLid.position.set(coolerX, baseY + 0.40 * S, -0.32 * S);
        coolerLid.rotation.y = -0.18;
        animGroup.add(coolerLid);

        const coolerLatch = makeMesh('beach_cooler_latch', makeRoundedBox(0.09 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6), matBrass);
        coolerLatch.position.set(coolerX + 0.03 * S, baseY + 0.36 * S, -0.11 * S);
        coolerLatch.rotation.y = -0.18;
        animGroup.add(coolerLatch);

        // Leaning stylized surfboard propped against right-front eave pole
        const surfPts = [
            [0, 0], [0.16 * S, 0.12 * S], [0.22 * S, 0.56 * S],
            [0.20 * S, 1.08 * S], [0.10 * S, 1.38 * S], [0, 1.48 * S],
            [-0.10 * S, 1.38 * S], [-0.20 * S, 1.08 * S], [-0.22 * S, 0.56 * S], [-0.16 * S, 0.12 * S]
        ];
        const surfBoard = markNamedPart(makeMesh('beach_surfboard', makeBeveledExtrude(surfPts, 0.065 * S, 0.022 * S, { cornerRadius: 0.02 * S }), matSurf));
        surfBoard.position.set(wingStartX + 0.24 * S, baseY - 0.02 * S, postHalfZ - 0.14 * S);
        surfBoard.rotation.set(-0.16, 0.34, 0.18);
        animGroup.add(surfBoard);

        // Front-left hanging brass harbor lantern
        const lantX = tentCenterX - postHalfX - 0.24 * S;
        const lantZ = postHalfZ + 0.10 * S;
        const lantTopY = roofBaseY - 0.16 * S;
        makeStrutBetween('lantern_bracket_arm', [tentCenterX - postHalfX, lantTopY + 0.06 * S, postHalfZ], [lantX, lantTopY + 0.06 * S, lantZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_hang_rod', [lantX, lantTopY + 0.06 * S, lantZ], [lantX, lantTopY - 0.10 * S, lantZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lantCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.10 * S, 0.05 * S], [0.03 * S, 0.10 * S], [0, 0.11 * S]], 10);
        const lantCap = makeMesh('harbor_lantern_cap', lantCapGeo, matBrass);
        lantCap.position.set(lantX, lantTopY - 0.18 * S, lantZ);
        animGroup.add(lantCap);
        lantCapGeo.dispose();

        const lantGlass = makeMesh('harbor_lantern_glass', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.095 * S, 0.11 * S], [0.085 * S, 0.20 * S], [0, 0.20 * S]], 10), matGlass, false);
        lantGlass.position.set(lantX, lantTopY - 0.38 * S, lantZ);
        animGroup.add(lantGlass);

        const lantCore = makeMesh('harbor_lantern_core', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.4 }), matGlow, false);
        lantCore.position.set(lantX, lantTopY - 0.28 * S, lantZ);
        animGroup.add(lantCore);

        const lantBase = makeMesh('harbor_lantern_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.05 * S], [0, 0.05 * S]], 10), matBrass);
        lantBase.position.set(lantX, lantTopY - 0.43 * S, lantZ);
        animGroup.add(lantBase);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [tentCenterX, baseY, postHalfZ + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [tentCenterX, roofBaseY + L.pitchH + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [tentCenterX, tableTopY + 0.03 * S, 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_beach_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([canopyMesh, backWall], { name: 'col_tent_shelter', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}