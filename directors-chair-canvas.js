// Asset: directors_chair_canvas | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Canvas Director's Chair
// Articulated under-seat script tray (prismatic_slide) + fold-down side table (side_leaf_pivot)

export const meta = {
    id: 'directors_chair_canvas',
    name: 'Canvas Director\'s Chair',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'folding_side_tray', 'openable_drawer', 'studio_prop'],
    sceneTags: ['chair', 'directors_chair', 'canvas', 'furniture', 'studio', 'film', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_cinema', options: ['classic_cinema', 'studio_natural', 'indigo_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.62, step: 0.02 },
        hasSideTray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cinema Black', values: { colorway: 'classic_cinema', accentColor: '', seatWidth: 0.54, hasSideTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Natural Set', values: { colorway: 'studio_natural', accentColor: '', seatWidth: 0.48, hasSideTray: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Indigo Folded', values: { colorway: 'indigo_stage', accentColor: '', seatWidth: 0.62, hasSideTray: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shoot Ready', values: { colorway: 'classic_cinema', accentColor: '#FF9E2C', seatWidth: 0.56, hasSideTray: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Stage Chair', values: { colorway: 'studio_natural', accentColor: '#00E5FF', seatWidth: 0.54, hasSideTray: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_cinema_camera', 'studio_key_light_stand', 'film_clapperboard_prop', 'boom_mic_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cinema', 'studio_natural', 'indigo_stage'], 'classic_cinema');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.62, 0.54);
    const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSideTray, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_cinema: {
            wood: '#6E4726', canvas: '#252930', canvasLight: '#363C47',
            hardware: '#D4A24C', leather: '#4B301C', stencil: '#FFF6E5',
            dark: '#2A2F38', cup: '#C93B4B', glow: '#FF9E2C'
        },
        studio_natural: {
            wood: '#B98A58', canvas: '#E8DEC8', canvasLight: '#F3EBDC',
            hardware: '#C49A4A', leather: '#7C5332', stencil: '#2C313A',
            dark: '#353B45', cup: '#2F6FD6', glow: '#FFF2A6'
        },
        indigo_stage: {
            wood: '#3E3632', canvas: '#274372', canvasLight: '#36588F',
            hardware: '#B8C4D0', leather: '#5A3A22', stencil: '#FFF6E5',
            dark: '#222730', cup: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_cinema;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
    const bevelSegs = roleProfile.bevelSegments >= 2 ? 2 : 2;

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        halfW: seatWidth * 0.5 * S,
        seatD: 0.46 * S,
        halfD: 0.23 * S,
        seatY: 0.46 * S,
        seatRailY: 0.435 * S,
        armY: 0.655 * S,
        backTopY: 0.88 * S,
        glideH: 0.016 * S,
        skidH: 0.032 * S,
        skidW: 0.044 * S,
        skidMidY: 0.032 * S,
        railW: 0.036 * S,
        railH: 0.034 * S,
        rLeg: 0.0145 * S,
        legOffX: 0.0175 * S,
        xLegHalfZ: 0.195 * S,
        xCrossY: 0.2335 * S,
        frontPostZ: 0.195 * S,
        rearPostZ: -0.198 * S,
        postW: 0.034 * S,
        armW: 0.056 * S,
        armH: 0.026 * S,
        armLen: 0.47 * S,
        canvasThick: 0.024 * S,
        backCanvasH: 0.195 * S,
        backCanvasY: 0.755 * S,
        trayW: (seatWidth - 0.12) * S,
        trayH: 0.068 * S,
        trayD: 0.34 * S,
        trayStroke: 0.22 * S,
        sideLeafW: 0.24 * S,
        sideLeafD: 0.36 * S,
        sideLeafThick: 0.022 * S,
        rCup: 0.042 * S,
        rBolt: 0.014 * S,
        rFinial: 0.022 * S,
        rBulb: 0.015 * S
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCanvasHem = makeMat('mat_chair_canvas_hem', 'cloth_accent', {
        color: pal.canvasLight, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_chair_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matDark = makeMat('mat_chair_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.74
    });
    const matCup = makeMat('mat_chair_cup', 'secondary_trim', {
        color: pal.cup, roughness: 0.42, metalness: 0.06
    });
    const matPaper = makeMat('mat_chair_paper', 'secondary_trim', {
        color: '#F4EFE4', roughness: 0.84, metalness: 0.0
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const drawDirectorStencil = (ctx, w, h, isRear) => {
        ctx.clearRect(0, 0, w, h);
        const ink = pal.stencil;
        const accent = glowHex;
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.round(h * 0.032);
        const padX = Math.round(w * 0.06);
        const padY = Math.round(h * 0.12);
        ctx.strokeRect(padX, padY, w - padX * 2, h - padY * 2);

        ctx.fillStyle = accent;
        const barH = Math.round(h * 0.045);
        ctx.fillRect(padX + 10, padY + 8, w - (padX + 10) * 2, barH);
        ctx.fillRect(padX + 10, h - padY - 8 - barH, w - (padX + 10) * 2, barH);

        ctx.fillStyle = ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.round(h * (isRear ? 0.42 : 0.36))}px sans-serif`;
        ctx.fillText('DIRECTOR', w * 0.5, h * 0.52, w * 0.82);

        if (isRear) {
            ctx.font = `700 ${Math.round(h * 0.11)}px sans-serif`;
            ctx.fillStyle = accent;
            ctx.fillText('★  STUDIO PRODUCTION  ★', w * 0.5, h * 0.25, w * 0.78);
        }
    };

    const matDecalRear = makeCanvasDecal('mat_director_stencil_rear', (ctx, w, h) => drawDirectorStencil(ctx, w, h, true), {
        width: 512, height: 256, roughness: 0.84, metalness: 0.0, alphaTest: 0.25
    });
    const matDecalFront = makeCanvasDecal('mat_director_stencil_front', (ctx, w, h) => drawDirectorStencil(ctx, w, h, false), {
        width: 512, height: 256, roughness: 0.84, metalness: 0.0, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cinema;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_canvas_hem) matByName.mat_chair_canvas_hem.color.set(p.canvasLight);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_dark) matByName.mat_chair_dark.color.set(p.dark);
        if (matByName.mat_chair_cup) matByName.mat_chair_cup.color.set(p.cup);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    const glideGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, L.glideH * 0.65],
        [0.018 * S, L.glideH], [0, L.glideH]
    ], 10);
    const boltCapGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.92, 0], [L.rFinial, 0.012 * S],
        [L.rFinial * 0.85, 0.026 * S], [L.rFinial * 0.45, 0.036 * S], [0, 0.038 * S]
    ], 12);
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.5));

    const frameMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.halfW;

        const skid = markNamedPart(makeMesh(`chair_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.seatD + 0.02 * S, 0.009 * S, bevelSegs, smoothVal)), matWood));
        skid.position.set(fx, L.glideH + L.skidH * 0.5, 0);
        animGroup.add(skid);
        frameMeshes.push(skid);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`chair_glide_${tag}_${zTag}`, glideGeo, matDark);
            glide.position.set(fx, 0, sz * (L.halfD - 0.032 * S));
            animGroup.add(glide);
        }

        const outerX = sgn * (L.halfW + L.legOffX);
        const innerX = sgn * (L.halfW - L.legOffX);
        const legOuter = markNamedPart(makeStrutBetween(
            `chair_xleg_outer_${tag}`,
            [outerX, L.skidMidY, L.xLegHalfZ],
            [outerX, L.seatRailY, -L.xLegHalfZ],
            L.rLeg, matWood, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        ));
        const legInner = markNamedPart(makeStrutBetween(
            `chair_xleg_inner_${tag}`,
            [innerX, L.skidMidY, -L.xLegHalfZ],
            [innerX, L.seatRailY, L.xLegHalfZ],
            L.rLeg, matWood, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        ));
        frameMeshes.push(legOuter, legInner);

        makeStrutBetween(
            `chair_scissor_axle_${tag}`,
            [sgn * (L.halfW - L.legOffX - L.rLeg - 0.008 * S), L.xCrossY, 0],
            [sgn * (L.halfW + L.legOffX + L.rLeg + 0.008 * S), L.xCrossY, 0],
            0.009 * S, matHardware, { parent: animGroup, embed: 0.002 * S, radialSeg: 10 }
        );
        const boltOut = makeMesh(`chair_scissor_bolt_out_${tag}`, boltCapGeo, matHardware);
        boltOut.position.set(sgn * (L.halfW + L.legOffX + L.rLeg + 0.004 * S), L.xCrossY, 0);
        boltOut.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const boltIn = makeMesh(`chair_scissor_bolt_in_${tag}`, boltCapGeo, matHardware);
        boltIn.position.set(sgn * (L.halfW - L.legOffX - L.rLeg - 0.004 * S), L.xCrossY, 0);
        boltIn.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(boltOut, boltIn);

        const seatRail = markNamedPart(makeMesh(`chair_seat_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.seatD + 0.01 * S, 0.008 * S, bevelSegs, smoothVal)), matWood));
        seatRail.position.set(fx, L.seatRailY, 0);
        animGroup.add(seatRail);
        frameMeshes.push(seatRail);

        const frontPostH = L.armY - L.seatRailY + 0.018 * S;
        const frontPost = markNamedPart(makeMesh(`chair_front_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, frontPostH, L.postW, 0.008 * S, bevelSegs, smoothVal)), matWood));
        frontPost.position.set(fx, L.seatRailY + frontPostH * 0.5 - 0.008 * S, L.frontPostZ);
        animGroup.add(frontPost);

        const rearPostH = L.backTopY - L.seatRailY + 0.018 * S;
        const rearPost = markNamedPart(makeMesh(`chair_rear_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, rearPostH, L.postW, 0.009 * S, bevelSegs, smoothVal)), matWood));
        rearPost.position.set(fx, L.seatRailY + rearPostH * 0.5 - 0.008 * S, L.rearPostZ);
        animGroup.add(rearPost);

        const finial = makeMesh(`chair_post_finial_${tag}`, finialGeo, matHardware);
        finial.position.set(fx, L.backTopY - 0.004 * S, L.rearPostZ);
        animGroup.add(finial);

        const bracket = makeMesh(`chair_corner_bracket_${tag}`, cornerBracketGeo, matHardware);
        bracket.position.set(fx, L.seatRailY - 0.004 * S, L.rearPostZ);
        animGroup.add(bracket);

        const armrest = markNamedPart(makeMesh(`chair_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armLen, 0.011 * S, bevelSegs, smoothVal)), matWood));
        armrest.position.set(fx, L.armY + L.armH * 0.5 - 0.004 * S, 0.018 * S);
        animGroup.add(armrest);
        frameMeshes.push(armrest);
    }

    glideGeo.dispose();
    boltCapGeo.dispose();
    finialGeo.dispose();
    cornerBracketGeo.dispose();

    const lowerFrontStrut = markNamedPart(makeStrutBetween(
        'chair_stretcher_front',
        [-L.halfW, L.skidMidY + 0.065 * S, L.xLegHalfZ - 0.045 * S],
        [L.halfW, L.skidMidY + 0.065 * S, L.xLegHalfZ - 0.045 * S],
        0.013 * S, matWood, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    ));
    const lowerRearStrut = markNamedPart(makeStrutBetween(
        'chair_stretcher_rear',
        [-L.halfW, L.skidMidY + 0.065 * S, -L.xLegHalfZ + 0.045 * S],
        [L.halfW, L.skidMidY + 0.065 * S, -L.xLegHalfZ + 0.045 * S],
        0.013 * S, matWood, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    ));
    const upperRearStrut = makeStrutBetween(
        'chair_rear_crossbar',
        [-L.halfW, L.seatRailY - 0.01 * S, L.rearPostZ],
        [L.halfW, L.seatRailY - 0.01 * S, L.rearPostZ],
        0.014 * S, matHardware, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );
    frameMeshes.push(lowerFrontStrut, lowerRearStrut, upperRearStrut);

    const seatCanvasW = L.seatW - L.railW * 0.35;
    const seatCanvasD = L.seatD - 0.055 * S;
    const seatCanvas = markNamedPart(makeMesh(
        'chair_seat_canvas',
        makeRoundedBox(seatCanvasW, L.canvasThick, seatCanvasD, 0.010 * S, 3, 2.2),
        matCanvas
    ));
    seatCanvas.position.set(0, L.seatY - L.canvasThick * 0.35, 0.005 * S);
    animGroup.add(seatCanvas);
    frameMeshes.push(seatCanvas);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatSleeve = makeMesh(
            `chair_seat_sleeve_${tag}`,
            makeRoundedBox(L.railW + 0.014 * S, L.railH + 0.012 * S, seatCanvasD - 0.01 * S, 0.009 * S, 2, 2.3),
            matCanvasHem
        );
        seatSleeve.position.set(sgn * L.halfW, L.seatRailY + 0.006 * S, 0.005 * S);
        animGroup.add(seatSleeve);
    }

    const backCanvasW = L.seatW - L.postW * 0.25;
    const backCanvas = markNamedPart(makeMesh(
        'chair_backrest_canvas',
        makeRoundedBox(backCanvasW, L.backCanvasH, L.canvasThick, 0.009 * S, 3, 2.2),
        matCanvas
    ));
    backCanvas.position.set(0, L.backCanvasY, L.rearPostZ);
    animGroup.add(backCanvas);

    const backMeshes = [backCanvas];
    const grommetGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const backSleeve = makeMesh(
            `chair_back_sleeve_${tag}`,
            makeRoundedBox(L.postW + 0.016 * S, L.backCanvasH + 0.008 * S, L.postW + 0.016 * S, 0.009 * S, 2, 2.3),
            matCanvasHem
        );
        backSleeve.position.set(sgn * L.halfW, L.backCanvasY, L.rearPostZ);
        animGroup.add(backSleeve);
        backMeshes.push(backSleeve);

        for (const gy of [-0.055 * S, 0.055 * S]) {
            const grommet = makeMesh(`chair_back_grommet_${tag}_${gy > 0 ? 't' : 'b'}`, grommetGeo, matHardware);
            grommet.position.set(sgn * (L.halfW - 0.004 * S), L.backCanvasY + gy, L.rearPostZ - L.postW * 0.5 - 0.009 * S);
            grommet.rotation.x = -Math.PI * 0.5;
            animGroup.add(grommet);
        }
    }
    grommetGeo.dispose();

    mountSurfaceDecal('decal_director_front', backCanvas, matDecalFront, [backCanvasW * 0.78, L.backCanvasH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_director_rear', backCanvas, matDecalRear, [backCanvasW * 0.82, L.backCanvasH * 0.68], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const trayY = L.seatRailY - L.trayH * 0.5 - 0.022 * S;
    const trayPivotZ = L.halfD - 0.04 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, trayY, trayPivotZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'chair_script_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFront = makeMesh(
        'chair_script_tray_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.006 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh(
        'chair_script_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
        matHardware
    );
    trayPull.position.set(0, 0, 0.022 * S);

    const scriptRoll = makeMesh(
        'chair_script_roll',
        makeTaperedTube([[-L.trayW * 0.34, 0.002 * S, -L.trayD * 0.45], [L.trayW * 0.34, 0.002 * S, -L.trayD * 0.45]], 0.018 * S, 8, 10),
        matPaper
    );
    const scriptBand = makeMesh(
        'chair_script_band',
        makeRoundedBox(0.022 * S, 0.040 * S, 0.040 * S, 0.006 * S, 1, 2.5),
        matCup
    );
    scriptBand.position.set(0, 0.002 * S, -L.trayD * 0.45);
    drawerOff.add(trayBox, trayFront, trayPull, scriptRoll, scriptBand);

    for (const sgn of [-1, 1]) {
        const railRunner = makeMesh(
            `chair_tray_runner_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.020 * S, L.trayD + 0.02 * S, 0.004 * S, 1, 2.5),
            matDark
        );
        railRunner.position.set(sgn * (L.trayW * 0.5 + 0.012 * S), trayY, trayPivotZ - L.trayD * 0.5);
        animGroup.add(railRunner);
    }

    const lightBaseX = L.halfW;
    const lightBaseY = L.backTopY - 0.032 * S;
    const lightBaseZ = L.rearPostZ;
    const lightClip = markNamedPart(makeMesh(
        'studio_light_clip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.052 * S, 0.008 * S, 2, 2.5)),
        matDark
    ));
    lightClip.position.set(lightBaseX, lightBaseY, lightBaseZ);
    const lightNeck = makeMesh(
        'studio_light_gooseneck',
        makeTaperedTube([
            [lightBaseX, lightBaseY + 0.014 * S, lightBaseZ],
            [lightBaseX + 0.035 * S, lightBaseY + 0.11 * S, lightBaseZ + 0.02 * S],
            [lightBaseX - 0.015 * S, lightBaseY + 0.16 * S, lightBaseZ + 0.095 * S]
        ], [0.009 * S, 0.0075 * S, 0.0065 * S], 12, 8),
        matHardware
    );
    const lightHood = markNamedPart(makeMesh(
        'studio_light_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.024 * S, 0.042 * S, 0.008 * S, 2, 2.5)),
        matDark
    ));
    lightHood.position.set(lightBaseX - 0.028 * S, lightBaseY + 0.155 * S, lightBaseZ + 0.112 * S);
    lightHood.rotation.set(0.38, -0.22, 0.12);
    const lightBulb = makeMesh('studio_light_led', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
    lightBulb.position.set(lightBaseX - 0.028 * S, lightBaseY + 0.143 * S, lightBaseZ + 0.118 * S);
    animGroup.add(lightClip, lightNeck, lightHood, lightBulb);

    let cupSocketParent = animGroup;
    let cupSocketPos = [-L.halfW, L.armY + L.armH, 0.14 * S];

    if (hasSideTray) {
        const leafPivotX = -(L.halfW + L.armW * 0.5 + 0.008 * S);
        const leafPivotY = L.armY + L.armH * 0.45;
        const leafFoldRad = openAmount * 1.48;

        const sideLeafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [leafPivotX, leafPivotY, 0.02 * S], {
            role: 'folding_side_tray', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: [0, 86] }, defaultOpenRatio: openAmount
        }));
        const sideLeafOff = makeOffsetGroup(sideLeafPivot, 'side_leaf_offset', { rot: [0, 0, leafFoldRad] });

        const sideDeck = markNamedPart(makeMesh(
            'chair_side_tray_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideLeafW, L.sideLeafThick, L.sideLeafD, 0.008 * S, bevelSegs, smoothVal)),
            matWood
        ));
        sideDeck.position.set(-L.sideLeafW * 0.5 - 0.006 * S, 0, 0);

        const cupRecess = makeMesh(
            'chair_side_cup_holder',
            makeRecessedPanel(L.rCup * 2.25, 0.016 * S, L.rCup * 2.25, 0.012 * S, 0.011 * S, 0.004 * S, { upAxis: '+y' }),
            matDark
        );
        cupRecess.position.set(-L.sideLeafW * 0.5 - 0.006 * S, L.sideLeafThick * 0.5 + 0.006 * S, L.sideLeafD * 0.24);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.036 * S, 0.095 * S], [0.038 * S, 0.105 * S],
            [0.033 * S, 0.112 * S], [0, 0.112 * S]
        ], 12);
        const cupMesh = makeMesh('studio_coffee_cup', cupGeo, matCup);
        cupMesh.position.set(-L.sideLeafW * 0.5 - 0.006 * S, L.sideLeafThick * 0.5 + 0.004 * S, L.sideLeafD * 0.24);
        cupGeo.dispose();

        const cupSleeve = makeMesh(
            'studio_coffee_sleeve',
            makeLatheProfile([[0.031 * S, 0.030 * S], [0.034 * S, 0.072 * S]], 12),
            matLeather
        );
        cupSleeve.position.copy(cupMesh.position);

        for (const hz of [-0.11 * S, 0.11 * S]) {
            const hingeStrap = makeMesh(
                `chair_tray_hinge_${hz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.028 * S, 0.003 * S, 1, 2.5)),
                matHardware
            );
            hingeStrap.position.set(-0.006 * S, L.sideLeafThick * 0.5 + 0.004 * S, hz);
            sideLeafOff.add(hingeStrap);
        }

        sideLeafOff.add(sideDeck, cupRecess, cupMesh, cupSleeve);
        cupSocketParent = sideLeafOff;
        cupSocketPos = [-L.sideLeafW * 0.5 - 0.006 * S, L.sideLeafThick * 0.5 + 0.012 * S, -L.sideLeafD * 0.20];

        const pouchX = L.halfW + L.armW * 0.5 + 0.010 * S;
        const pouch = markNamedPart(makeMesh(
            'chair_side_pouch',
            makeRecessedPanel(0.042 * S, 0.175 * S, 0.22 * S, 0.008 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' }),
            matLeather
        ));
        pouch.position.set(pouchX, L.armY - 0.105 * S, 0.02 * S);
        const pouchStrap = makeMesh(
            'chair_pouch_strap',
            makeRoundedBox(L.armW + 0.016 * S, 0.012 * S, 0.18 * S, 0.004 * S, 1, 2.5),
            matLeather
        );
        pouchStrap.position.set(L.halfW, L.armY + L.armH + 0.002 * S, 0.02 * S);

        const clapperBody = makeMesh(
            'studio_mini_clapper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.11 * S, 0.14 * S, 0.003 * S, 1, 2.6)),
            matDark
        );
        clapperBody.position.set(pouchX, L.armY - 0.025 * S, 0.02 * S);
        clapperBody.rotation.z = -0.06;
        const clapperBar = makeMesh(
            'studio_mini_clapper_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.142 * S, 0.003 * S, 1, 2.6)),
            matPaper
        );
        clapperBar.position.set(pouchX + 0.003 * S, L.armY + 0.036 * S, 0.02 * S);
        clapperBar.rotation.set(0.14, 0, -0.06);
        animGroup.add(pouch, pouchStrap, clapperBody, clapperBar);
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', cupSocketParent, cupSocketPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(frameMeshes, { name: 'col_chair_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backMeshes, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}