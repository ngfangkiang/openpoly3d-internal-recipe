// Asset: triangle_percussion | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert orchestral triangle percussion stand with velvet tray, pull-out beater drawer, suspended steel triangle & optional stage spotlight.

export const meta = {
    id: 'triangle_percussion',
    name: 'Concert Triangle Percussion',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'percussion_stand', 'openable_drawer', 'surface_placement'],
    sceneTags: ['triangle', 'percussion', 'music_stage', 'orchestra', 'instrument', 'stand', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_chrome', options: ['concert_chrome', 'orchestra_brass', 'studio_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        triangleSize: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        hasStageLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Chrome Stage', values: { colorway: 'concert_chrome', accentColor: '', triangleSize: 0.28, hasStageLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rehearsal Stand', values: { colorway: 'studio_obsidian', accentColor: '', triangleSize: 0.20, hasStageLight: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Symphony Brass Open', values: { colorway: 'orchestra_brass', accentColor: '', triangleSize: 0.36, hasStageLight: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Pit Orchestra Night', values: { colorway: 'concert_chrome', accentColor: '#FF9E2C', triangleSize: 0.28, hasStageLight: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Brass Soloist', values: { colorway: 'orchestra_brass', accentColor: '#00E5FF', triangleSize: 0.32, hasStageLight: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_music_stand', 'orchestra_snare_drum', 'stage_condenser_mic', 'percussion_marimba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_chrome', 'orchestra_brass', 'studio_obsidian'], 'concert_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const triangleSize = clamp(options.triangleSize, 0.20, 0.36, 0.28);
    const hasStageLight = options.hasStageLight !== undefined ? Boolean(options.hasStageLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, triangleSize, hasStageLight, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concert_chrome: { steel: '#D2DCE6', brass: '#D4A24C', stand: '#2E343D', wood: '#6E4726', velvet: '#8C2332', rubber: '#252930', glow: '#FF9E2C' },
        orchestra_brass: { steel: '#E5BD68', brass: '#C89236', stand: '#322B27', wood: '#7A4C2A', velvet: '#1F4B3B', rubber: '#262422', glow: '#FFE08A' },
        studio_obsidian: { steel: '#BCC7D4', brass: '#A6B2BE', stand: '#1F232A', wood: '#3E434D', velvet: '#274C8E', rubber: '#181B20', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const triSide = triangleSize * S;
    const triH = triSide * 0.866025;
    const trayTopY = 0.76 * S;
    const cordLen = 0.056 * S;
    const triClearance = 0.088 * S;
    const clipBottomY = trayTopY + triClearance + triH + cordLen;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45),
        footRadius: 0.27 * S,
        hubLowY: 0.068 * S,
        hubMidY: 0.165 * S,
        colJoinY: 0.44 * S,
        trayTopY,
        trayW: 0.42 * S,
        trayH: 0.064 * S,
        trayD: 0.28 * S,
        drawerW: 0.26 * S,
        drawerH: 0.056 * S,
        drawerD: 0.21 * S,
        drawerStroke: 0.14 * S,
        drawerY: trayTopY - 0.064 * S - 0.036 * S,
        triSide,
        triH,
        rBar: 0.0105 * S,
        cordLen,
        clipBottomY,
        archTopY: clipBottomY + 0.048 * S,
        triZ: 0.02 * S,
        hasStageLight
    });

    const matSteel = makeMat('mat_tri_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_tri_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matStand = makeMat('mat_tri_stand', 'metal_hardware', {
        color: pal.stand, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matWood = makeMat('mat_tri_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_tri_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_tri_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_tri_cord', 'cloth_accent', {
        color: '#E8DFD0', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_tri_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2318';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.moveTo(58, h * 0.24);
        ctx.lineTo(28, h * 0.76);
        ctx.lineTo(84, h * 0.76);
        ctx.strokeStyle = '#F5D387';
        ctx.lineWidth = 7;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.fillStyle = '#F7E5BE';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT TRIANGLE', 106, h * 0.38, w - 124);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('SYMPHONY STAGE SERIES', 106, h * 0.68, w - 124);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tri_steel) matByName.mat_tri_steel.color.set(p.steel);
        if (matByName.mat_tri_brass) matByName.mat_tri_brass.color.set(p.brass);
        if (matByName.mat_tri_stand) matByName.mat_tri_stand.color.set(p.stand);
        if (matByName.mat_tri_wood) matByName.mat_tri_wood.color.set(p.wood);
        if (matByName.mat_tri_velvet) matByName.mat_tri_velvet.color.set(p.velvet);
        if (matByName.mat_tri_rubber) matByName.mat_tri_rubber.color.set(p.rubber);
        if (matByName.mat_tri_glow) {
            matByName.mat_tri_glow.color.set(g);
            setDayEmissive(matByName.mat_tri_glow, g, 0.22);
            setNightEmissive(matByName.mat_tri_glow, g, 1.65);
        }
    });

    // ---- 1. Tripod Stage Stand & Telescoping Column ----
    const hubLowGeo = makeLatheProfile([
        [0, 0.044 * S], [0.028 * S, 0.048 * S], [0.034 * S, 0.068 * S],
        [0.032 * S, 0.092 * S], [0.024 * S, 0.098 * S], [0, 0.098 * S]
    ], 14);
    const hubLow = markNamedPart(makeMesh('stand_hub_lower', hubLowGeo, matStand));
    animGroup.add(hubLow);

    const hubMidGeo = makeLatheProfile([
        [0, 0.135 * S], [0.036 * S, 0.142 * S], [0.044 * S, 0.165 * S],
        [0.042 * S, 0.192 * S], [0.030 * S, 0.205 * S], [0, 0.205 * S]
    ], 14);
    const hubMid = markNamedPart(makeMesh('stand_hub_mid', hubMidGeo, matStand));
    animGroup.add(hubMid);

    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.026 * S],
        [0.018 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);

    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const legTags = ['fl', 'fr', 'b'];
    for (let i = 0; i < 3; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const fx = cx * L.footRadius, fz = cz * L.footRadius;

        const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matRubber));
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);

        makeStrutBetween(
            `stand_leg_${tag}`,
            [cx * 0.026 * S, L.hubMidY, cz * 0.026 * S],
            [fx, 0.024 * S, fz],
            [0.013 * S, 0.011 * S],
            matStand,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `stand_brace_${tag}`,
            [cx * 0.022 * S, L.hubLowY, cz * 0.022 * S],
            [cx * L.footRadius * 0.56, 0.088 * S, cz * L.footRadius * 0.56],
            0.0085 * S,
            matBrass,
            { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
        );
    }
    hubLowGeo.dispose(); hubMidGeo.dispose(); footGeo.dispose();

    const colLowGeo = makeLatheProfile([
        [0, 0.06 * S], [0.021 * S, 0.06 * S], [0.021 * S, L.colJoinY], [0, L.colJoinY]
    ], 14);
    const colLow = markNamedPart(makeMesh('stand_column_lower', colLowGeo, matStand));

    const collarGeo = makeLatheProfile([
        [0, L.colJoinY - 0.022 * S], [0.028 * S, L.colJoinY - 0.018 * S],
        [0.032 * S, L.colJoinY], [0.029 * S, L.colJoinY + 0.028 * S],
        [0.021 * S, L.colJoinY + 0.034 * S], [0, L.colJoinY + 0.034 * S]
    ], 14);
    const collar = markNamedPart(makeMesh('stand_height_collar', collarGeo, matBrass));

    const thumbStem = makeMesh('stand_thumbscrew_stem', makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matStand);
    thumbStem.position.set(0.034 * S, L.colJoinY + 0.006 * S, 0);
    const thumbWing = makeMesh('stand_thumbscrew_wing', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.5)), matRubber);
    thumbWing.position.set(0.052 * S, L.colJoinY + 0.006 * S, 0);

    const colUpGeo = makeLatheProfile([
        [0, L.colJoinY - 0.01 * S], [0.0155 * S, L.colJoinY - 0.01 * S],
        [0.0155 * S, L.drawerY + 0.01 * S], [0, L.drawerY + 0.01 * S]
    ], 14);
    const colUp = markNamedPart(makeMesh('stand_column_upper', colUpGeo, matSteel));

    const flangeGeo = makeLatheProfile([
        [0, L.drawerY - 0.042 * S], [0.024 * S, L.drawerY - 0.038 * S],
        [0.046 * S, L.drawerY - 0.024 * S], [0.046 * S, L.drawerY - 0.010 * S], [0, L.drawerY - 0.010 * S]
    ], 14);
    const flange = makeMesh('stand_tray_flange', flangeGeo, matStand);

    animGroup.add(colLow, collar, thumbStem, thumbWing, colUp, flange);
    colLowGeo.dispose(); collarGeo.dispose(); colUpGeo.dispose(); flangeGeo.dispose();

    // ---- 2. Ergonomic Percussion Tray, Velvet Liner, Plaque & Rear Hardware ----
    const trayBody = markNamedPart(makeMesh(
        'percussion_tray_body',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, 0.030 * S, 0.007 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBody.position.set(0, L.trayTopY - L.trayH * 0.5, 0);
    animGroup.add(trayBody);

    const velvetPad = markNamedPart(makeMesh(
        'tray_velvet_liner',
        makeRoundedBox(L.trayW - 0.050 * S, 0.010 * S, L.trayD - 0.050 * S, 0.004 * S, 1, 2.5),
        matVelvet
    ));
    velvetPad.position.set(0, L.trayTopY - 0.030 * S + 0.005 * S, 0);
    animGroup.add(velvetPad);

    for (const sgn of [-1, 1]) {
        const cornerCap = makeMesh(
            `tray_corner_trim_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.trayH - 0.012 * S, L.trayD + 0.006 * S, 0.006 * S, 2, 2.5)),
            matBrass
        );
        cornerCap.position.set(sgn * (L.trayW * 0.5 - 0.008 * S), L.trayTopY - L.trayH * 0.5, 0);
        animGroup.add(cornerCap);
    }

    const plaqueFrame = markNamedPart(makeMesh(
        'tray_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, trayBody, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('tray_plaque_text', plaqueFrame, plaqueDecalMat, [0.142 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear (-Z) service panel, cable clips & dampener hook for back-3/4 richness
    const rearPlate = markNamedPart(makeMesh(
        'tray_rear_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.046 * S, 0.016 * S, 0.005 * S, 2, 2.5)),
        matStand
    ));
    rearPlate.position.set(0, L.trayTopY - L.trayH * 0.5, -L.trayD * 0.5 - 0.006 * S);
    animGroup.add(rearPlate);

    for (const sx of [-1, 1]) {
        const clip = makeMesh(
            `tray_rear_clip_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        clip.position.set(sx * 0.068 * S, L.trayTopY - L.trayH * 0.5, -L.trayD * 0.5 - 0.016 * S);
        animGroup.add(clip);
    }

    // ---- 3. Under-Tray Pull-Out Beater Drawer (Prismatic Slide) ----
    const drawerHousing = markNamedPart(makeMesh(
        'drawer_housing_bay',
        makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, L.drawerD + 0.022 * S, 0.016 * S, L.drawerD, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, L.drawerY, -0.006 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_beater_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5 + 0.005 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_beater_box',
        makeRecessedPanel(L.drawerW - 0.006 * S, L.drawerH - 0.006 * S, L.drawerD - 0.006 * S, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_beater_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.004 * S);

    const drawerPull = makeMesh(
        'drawer_beater_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.018 * S);

    const spareShaftGeo = makeLatheProfile([[0, -0.08 * S], [0.0045 * S, -0.08 * S], [0.0045 * S, 0.08 * S], [0, 0.08 * S]], 8);
    const spareBeater = makeMesh('drawer_spare_beater', spareShaftGeo, matBrass);
    spareBeater.rotation.z = Math.PI * 0.5;
    spareBeater.position.set(0, -0.010 * S, -L.drawerD * 0.48);
    spareShaftGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPull, spareBeater);

    // ---- 4. Resting Tray Accessories (Felt Mute Clip & Brass Tuning Ring) ----
    const muteYaw = (rand() - 0.5) * 0.14 + 0.22;
    const muteClip = markNamedPart(makeMesh(
        'tray_mute_clip',
        makeRoundedBox(0.072 * S, 0.022 * S, 0.032 * S, 0.007 * S, 2, 2.4),
        matWood
    ));
    muteClip.position.set(-L.trayW * 0.24, L.trayTopY - 0.010 * S, 0.03 * S);
    muteClip.rotation.y = muteYaw;
    const muteFelt = makeMesh('tray_mute_felt', makeRoundedBox(0.044 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5), matRubber);
    muteFelt.position.set(-L.trayW * 0.24 + 0.010 * S, L.trayTopY - 0.012 * S, 0.03 * S);
    muteFelt.rotation.y = muteYaw;
    animGroup.add(muteClip, muteFelt);

    // ---- 5. Curved Suspension Gallows Arch & Spring Clip ----
    const archSocketGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.018 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const archSocket = markNamedPart(makeMesh('arch_base_socket', archSocketGeo, matBrass));
    archSocket.position.set(0, L.trayTopY - 0.014 * S, -L.trayD * 0.36);
    animGroup.add(archSocket);
    archSocketGeo.dispose();

    const archPts = [
        [0, L.trayTopY + 0.010 * S, -L.trayD * 0.36],
        [0, L.trayTopY + (L.archTopY - L.trayTopY) * 0.34, -L.trayD * 0.44],
        [0, L.trayTopY + (L.archTopY - L.trayTopY) * 0.74, -L.trayD * 0.40],
        [0, L.archTopY + 0.012 * S, -L.trayD * 0.22],
        [0, L.archTopY + 0.022 * S, -0.02 * S],
        [0, L.archTopY + 0.008 * S, L.triZ]
    ];
    const archArm = markNamedPart(makeMesh(
        'suspension_arch_arm',
        makeTaperedTube(archPts, [0.013 * S, 0.012 * S, 0.0115 * S, 0.011 * S, 0.0105 * S, 0.010 * S], 28, 12, { capEnds: true }),
        matStand
    ));
    animGroup.add(archArm);

    const clipBody = markNamedPart(makeMesh(
        'suspension_clip_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.034 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    clipBody.position.set(0, L.clipBottomY + 0.024 * S, L.triZ);

    const clipJaw = makeMesh(
        'suspension_clip_jaw',
        makeRoundedBox(0.030 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matRubber
    );
    clipJaw.position.set(0, L.clipBottomY + 0.006 * S, L.triZ);

    for (const sgn of [-1, 1]) {
        const lever = makeMesh(
            `suspension_clip_lever_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, 0.036 * S, 0.024 * S, 0.004 * S, 1, 2.5),
            matSteel
        );
        lever.position.set(sgn * 0.022 * S, L.clipBottomY + 0.036 * S, L.triZ);
        lever.rotation.z = sgn * -0.24;
        animGroup.add(lever);
    }
    animGroup.add(clipBody, clipJaw);

    // ---- 6. Hero Suspended Concert Triangle (Pendulum Swing Joint) ----
    const trianglePivot = markNamedPart(mountPivotAtLocal('triangle_pivot', animGroup, [0, L.clipBottomY, L.triZ], {
        role: 'pendulum_swing', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-28, 28] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 1.15 }
    }));
    const triangleOff = makeOffsetGroup(trianglePivot, 'triangle_swing_offset', { rot: [0, 0, openAmount * 0.20] });

    const cordPts = [
        [0, 0.010 * S, -0.005 * S],
        [0, -L.cordLen * 0.45, -0.011 * S],
        [0, -L.cordLen - L.rBar * 0.85, -0.006 * S],
        [0, -L.cordLen - L.rBar * 0.85, 0.006 * S],
        [0, -L.cordLen * 0.45, 0.011 * S],
        [0, 0.010 * S, 0.005 * S]
    ];
    const cordMesh = markNamedPart(makeMesh(
        'triangle_suspension_cord',
        makeTaperedTube(cordPts, 0.0042 * S, 20, 8, { capEnds: true }),
        matCord
    ));

    // Open-corner equilateral triangle path (open acoustic gap at bottom-right corner)
    const apexY = -L.cordLen;
    const baseY = apexY - L.triH;
    const halfW = L.triSide * 0.5;
    const gap = 0.028 * S;
    const cornerR = 0.022 * S;
    const triPts = [
        [halfW - gap, baseY, 0],
        [0, baseY, 0],
        [-halfW + cornerR * 1.4, baseY, 0],
        [-halfW + cornerR * 0.45, baseY + cornerR * 0.25, 0],
        [-halfW + cornerR * 0.30, baseY + cornerR * 1.15, 0],
        [-halfW * 0.52, apexY - L.triH * 0.48, 0],
        [-cornerR * 0.72, apexY - cornerR * 1.20, 0],
        [-cornerR * 0.30, apexY - cornerR * 0.25, 0],
        [0, apexY, 0],
        [cornerR * 0.30, apexY - cornerR * 0.25, 0],
        [cornerR * 0.72, apexY - cornerR * 1.20, 0],
        [halfW * 0.52, apexY - L.triH * 0.48, 0],
        [halfW - gap * 0.45, baseY + gap * 0.92, 0]
    ];
    const triBarMesh = markNamedPart(makeMesh(
        'triangle_steel_bar',
        bakeConvexEdgeHighlight(makeTaperedTube(triPts, L.rBar, 54, 14, { capEnds: true })),
        matSteel
    ));

    const capGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rBar * 1.06, -0.006 * S], [L.rBar * 1.06, 0.005 * S], [L.rBar * 0.75, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const tipLower = makeMesh('triangle_tip_lower', capGeo, matBrass);
    tipLower.position.set(halfW - gap, baseY, 0);
    tipLower.rotation.z = -Math.PI * 0.5;

    const tipUpper = makeMesh('triangle_tip_upper', capGeo, matBrass);
    tipUpper.position.set(halfW - gap * 0.45, baseY + gap * 0.92, 0);
    tipUpper.rotation.z = Math.PI * 0.833;
    capGeo.dispose();

    triangleOff.add(cordMesh, triBarMesh, tipLower, tipUpper);

    // ---- 7. Articulated Percussion Beater / Striker on Cradle ----
    const cradlePos = [L.trayW * 0.36, L.trayTopY + 0.016 * S, 0.02 * S];
    const beaterCradle = markNamedPart(makeMesh(
        'beater_cradle_clip',
        makeRoundedBox(0.036 * S, 0.040 * S, 0.038 * S, 0.007 * S, 2, 2.5),
        matBrass
    ));
    beaterCradle.position.set(cradlePos[0], cradlePos[1] - 0.008 * S, cradlePos[2]);
    animGroup.add(beaterCradle);

    const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', animGroup, cradlePos, {
        role: 'striker_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-25, 65] }
    }));
    const beaterOff = makeOffsetGroup(beaterPivot, 'beater_strike_offset', {
        rot: [0.12 - openAmount * 0.14, 0, 0.18 + openAmount * 0.32]
    });

    const gripGeo = makeLatheProfile([
        [0, -0.022 * S], [0.011 * S, -0.018 * S], [0.0135 * S, 0.010 * S],
        [0.0125 * S, 0.068 * S], [0.010 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const beaterGrip = markNamedPart(makeMesh('beater_rubber_handle', gripGeo, matRubber));

    const ferGeo = makeLatheProfile([
        [0, 0.078 * S], [0.011 * S, 0.080 * S], [0.009 * S, 0.098 * S], [0, 0.098 * S]
    ], 12);
    const beaterFerrule = makeMesh('beater_brass_ferrule', ferGeo, matBrass);

    const shaftGeo = makeLatheProfile([
        [0, 0.092 * S], [0.0062 * S, 0.092 * S], [0.0052 * S, 0.255 * S], [0, 0.255 * S]
    ], 10);
    const beaterShaft = markNamedPart(makeMesh('beater_steel_shaft', shaftGeo, matSteel));

    const tipGeo = makeLatheProfile([
        [0, 0.246 * S], [0.0085 * S, 0.254 * S], [0.0095 * S, 0.264 * S], [0.0070 * S, 0.274 * S], [0, 0.278 * S]
    ], 12);
    const beaterTip = makeMesh('beater_striker_tip', tipGeo, matBrass);

    beaterOff.add(beaterGrip, beaterFerrule, beaterShaft, beaterTip);
    gripGeo.dispose(); ferGeo.dispose(); shaftGeo.dispose(); tipGeo.dispose();

    // ---- 8. Optional Clip-On Stage Spotlight (Structure Knob) ----
    if (L.hasStageLight) {
        const lx = -L.trayW * 0.42;
        const lz = -L.trayD * 0.28;
        const lightClamp = markNamedPart(makeMesh(
            'stage_light_clamp',
            makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.5),
            matStand
        ));
        lightClamp.position.set(lx, L.trayTopY + 0.010 * S, lz);

        const powerLed = makeMesh(
            'stage_light_status_led',
            makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        );
        powerLed.position.set(lx, L.trayTopY + 0.018 * S, lz + 0.028 * S);

        const neckPts = [
            [lx, L.trayTopY + 0.026 * S, lz],
            [lx - 0.045 * S, L.trayTopY + 0.16 * S, lz - 0.02 * S],
            [lx - 0.055 * S, L.trayTopY + 0.30 * S, lz + 0.01 * S],
            [lx + 0.020 * S, L.trayTopY + 0.36 * S, lz + 0.06 * S]
        ];
        const gooseNeck = markNamedPart(makeMesh(
            'stage_light_gooseneck',
            makeTaperedTube(neckPts, 0.0075 * S, 20, 8, { capEnds: true }),
            matRubber
        ));

        const hoodGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0.004 * S], [0.028 * S, 0.042 * S],
            [0.032 * S, 0.068 * S], [0.026 * S, 0.068 * S], [0.018 * S, 0.044 * S], [0, 0.042 * S]
        ], 14);
        const lampHood = markNamedPart(makeMesh('stage_light_hood', hoodGeo, matStand));
        lampHood.position.set(lx + 0.020 * S, L.trayTopY + 0.36 * S, lz + 0.06 * S);
        lampHood.rotation.set(0.32, 0.18, -1.05);

        const lensGeo = makeLatheProfile([
            [0, 0.046 * S], [0.024 * S, 0.048 * S], [0.022 * S, 0.058 * S], [0, 0.060 * S]
        ], 12);
        const lampLens = markNamedPart(makeMesh('stage_light_lens', lensGeo, matGlow, false));
        lampLens.position.copy(lampHood.position);
        lampLens.rotation.copy(lampHood.rotation);

        animGroup.add(lightClamp, powerLed, gooseNeck, lampHood, lampLens);
        hoodGeo.dispose(); lensGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.trayTopY - 0.020 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.005 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.trayW * 0.24, L.trayTopY - 0.015 * S, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([hubLow, hubMid, colLow, colUp], { name: 'col_stand_base', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([trayBody, drawerHousing, archArm, triBarMesh], { name: 'col_upper_percussion', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}