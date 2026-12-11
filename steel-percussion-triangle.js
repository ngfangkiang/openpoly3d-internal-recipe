// Asset: steel_percussion_triangle | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted concert steel percussion triangle suspended on a weighted acoustic plinth with C-arm clip,
// articulated striker beater lever, felt-lined slide-out beater drawer, and optional stage accessory kit.

export const meta = {
    id: 'steel_percussion_triangle',
    name: 'Steel Percussion Triangle',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['percussion_instrument', 'hinged_striker', 'openable_drawer'],
    sceneTags: ['triangle', 'percussion', 'music', 'instrument', 'steel', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_chrome', options: ['concert_chrome', 'orchestra_brass', 'studio_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        triangleSize: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        hasAccessoryKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Chrome Triangle', values: { colorway: 'concert_chrome', accentColor: '', triangleSize: 0.34, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Inch Practice', values: { colorway: 'concert_chrome', accentColor: '', triangleSize: 0.26, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Symphony 10-Inch Grand', values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', triangleSize: 0.42, hasAccessoryKit: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Encore Glow', values: { colorway: 'concert_chrome', accentColor: '#FF9E2C', triangleSize: 0.36, hasAccessoryKit: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Orchestra Brass Solo', values: { colorway: 'orchestra_brass', accentColor: '', triangleSize: 0.38, hasAccessoryKit: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_snare_drum_stand', 'orchestra_music_stand', 'brass_cymbal_boom_stand', 'studio_metronome_clock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_chrome', 'orchestra_brass', 'studio_obsidian'], 'concert_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const triangleSize = clamp(options.triangleSize, 0.26, 0.42, 0.34);
    const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, triangleSize, hasAccessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concert_chrome: { steel: '#C8D3DF', brass: '#D4A24C', wood: '#7C5130', stand: '#2E343E', rubber: '#262A30', felt: '#9E2B3B', cord: '#E5DEC9', glow: '#FF9E2C' },
        orchestra_brass: { steel: '#DFC793', brass: '#D9A74A', wood: '#5E3820', stand: '#3A322C', rubber: '#2B2522', felt: '#2E5B47', cord: '#EFE6D1', glow: '#FFF0A8' },
        studio_obsidian: { steel: '#AEB9C7', brass: '#B8C4D0', wood: '#383E48', stand: '#20242B', rubber: '#1C2026', felt: '#2F6FD6', cord: '#D6DEE8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const triSide = triangleSize * S;
    const triH = triSide * 0.8660254;
    const footH = 0.016 * S;
    const plinthLowH = 0.022 * S;
    const drawerBayH = 0.068 * S;
    const topDeckH = 0.024 * S;
    const plinthTopY = footH + plinthLowH + drawerBayH + topDeckH;
    const plinthW = Math.max(0.42 * S, triSide * 1.28);
    const plinthD = 0.28 * S;
    const triBotY = plinthTopY + 0.068 * S;
    const triApexY = triBotY + triH;
    const cordDrop = 0.048 * S;
    const cordTopY = triApexY + cordDrop;
    const clipY = cordTopY + 0.028 * S;

    const L = strictLayout({
        S,
        triSide,
        triH,
        rBar: 0.0095 * S,
        rBend: triSide * 0.075,
        gapWidth: 0.032 * S,
        footH,
        rFoot: 0.020 * S,
        plinthLowH,
        drawerBayH,
        topDeckH,
        plinthTopY,
        plinthW,
        plinthD,
        cheekW: 0.055 * S,
        drawerW: plinthW - 0.13 * S,
        drawerH: drawerBayH - 0.012 * S,
        drawerD: plinthD - 0.075 * S,
        drawerStroke: 0.14 * S,
        triZ: 0.018 * S,
        standZ: -plinthD * 0.30,
        rPost: 0.013 * S,
        triBotY,
        triApexY,
        cordDrop,
        cordTopY,
        clipY,
        rCord: 0.0032 * S,
        beaterBaseX: Math.min(plinthW * 0.42, triSide * 0.5 + 0.052 * S),
        beaterPivotY: plinthTopY + 0.145 * S,
        rBeater: 0.0052 * S,
        rKnob: 0.022 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSteel = makeMat('mat_tri_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', normalScale: 0.16
    });
    const matBrass = makeMat('mat_tri_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.14
    });
    const matWood = makeMat('mat_tri_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.25
    });
    const matStand = makeMat('mat_tri_stand', 'secondary_trim', {
        color: pal.stand, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_tri_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.35
    });
    const matFelt = makeMat('mat_tri_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
    });
    const matCord = makeMat('mat_tri_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.78, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.32
    });
    const matGlow = makeMat('mat_tri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_tri_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241D18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.beginPath();
        ctx.moveTo(48, 28);
        ctx.lineTo(26, 72);
        ctx.lineTo(66, 72);
        ctx.strokeStyle = '#E6EEF5';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT STEEL', 88, 42, w - 108);
        ctx.fillStyle = '#C8D3DF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('A440 HARMONIC · SERIES I', 88, 72, w - 108);
    }, { width: 320, height: 100, roughness: 0.34, metalness: 0.35, transparent: false });

    const matRearBadge = makeCanvasDecal('mat_tri_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8A96A6';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#D6DEE8';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACOUSTIC PERCUSSION', w * 0.5, 34, w - 28);
        ctx.fillStyle = '#9EAAB8';
        ctx.font = '14px monospace';
        ctx.fillText('HIGH-CARBON · NO. 0440', w * 0.5, 64, w - 28);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tri_steel) matByName.mat_tri_steel.color.set(p.steel);
        if (matByName.mat_tri_brass) matByName.mat_tri_brass.color.set(p.brass);
        if (matByName.mat_tri_wood) matByName.mat_tri_wood.color.set(p.wood);
        if (matByName.mat_tri_stand) matByName.mat_tri_stand.color.set(p.stand);
        if (matByName.mat_tri_rubber) matByName.mat_tri_rubber.color.set(p.rubber);
        if (matByName.mat_tri_felt) matByName.mat_tri_felt.color.set(p.felt);
        if (matByName.mat_tri_cord) matByName.mat_tri_cord.color.set(p.cord);
        if (matByName.mat_tri_glow) {
            matByName.mat_tri_glow.color.set(g);
            setDayEmissive(matByName.mat_tri_glow, g, 0.22);
            setNightEmissive(matByName.mat_tri_glow, g, 1.55);
        }
    });

    // ---- 1. Weighted Acoustic Hardwood Plinth & Open Drawer Housing ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45],
        [L.rFoot * 0.84, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.038 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthLow = markNamedPart(makeMesh(
        'plinth_lower_base',
        makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.008 * S, 2, L.smoothness),
        matWood
    ));
    plinthLow.position.set(0, L.footH + L.plinthLowH * 0.5, 0);
    animGroup.add(plinthLow);

    const bayCenterY = L.footH + L.plinthLowH + L.drawerBayH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `plinth_cheek_${tag}`,
            makeRoundedBox(L.cheekW, L.drawerBayH + 0.008 * S, L.plinthD - 0.016 * S, 0.007 * S, 2, L.smoothness),
            matWood
        );
        cheek.userData.aoOccluder = false;
        cheek.position.set(sgn * (L.plinthW * 0.5 - L.cheekW * 0.5 - 0.006 * S), bayCenterY, 0);
        animGroup.add(cheek);
    }

    const rearWallD = 0.038 * S;
    const plinthRear = markNamedPart(makeMesh(
        'plinth_rear_wall',
        makeRoundedBox(L.plinthW - L.cheekW * 2 - 0.004 * S, L.drawerBayH + 0.008 * S, rearWallD, 0.006 * S, 2, L.smoothness),
        matWood
    ));
    plinthRear.userData.aoOccluder = false;
    plinthRear.position.set(0, bayCenterY, -L.plinthD * 0.5 + rearWallD * 0.5 + 0.008 * S);
    animGroup.add(plinthRear);

    const topDeck = markNamedPart(makeMesh(
        'plinth_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.014 * S, L.topDeckH, L.plinthD + 0.012 * S, 0.009 * S, 2, L.smoothness)),
        matWood
    ));
    topDeck.position.set(0, L.plinthTopY - L.topDeckH * 0.5, 0);
    animGroup.add(topDeck);

    const frontTrim = makeMesh(
        'plinth_brass_trim_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    frontTrim.position.set(0, L.plinthTopY - L.topDeckH * 0.5, (L.plinthD + 0.012 * S) * 0.5 + 0.002 * S);
    animGroup.add(frontTrim);

    const plaqueFrame = makeMesh(
        'plinth_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, plinthLow, '+z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
    mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaque, [0.106 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045 });

    mountSurfaceDecal('plinth_rear_badge', plinthRear, matRearBadge, [0.13 * S, 0.048 * S], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 2. Slide-Out Felt-Lined Beater & Mute Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_beater_pivot', animGroup, [0, bayCenterY, L.plinthD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_beater_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_tray_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFelt = makeMesh(
        'drawer_felt_liner',
        makeRoundedBox(L.drawerW - 0.032 * S, 0.008 * S, L.drawerD - 0.032 * S, 0.003 * S, 1, 2.4),
        matFelt
    );
    drawerFelt.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_front_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.018 * S, 0.006 * S, 2, L.smoothness)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'drawer_brass_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.020 * S);

    const spareMuteBlock = makeMesh(
        'drawer_spare_mute_pad',
        makeRoundedBox(0.056 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.2),
        matFelt
    );
    spareMuteBlock.position.set(-L.drawerW * 0.22, -L.drawerH * 0.08, -L.drawerD * 0.46);
    spareMuteBlock.rotation.y = 0.08;

    const spareResinCloth = makeMesh(
        'drawer_tuning_fork_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4)),
        matSteel
    );
    spareResinCloth.position.set(L.drawerW * 0.16, -L.drawerH * 0.12, -L.drawerD * 0.44);
    spareResinCloth.rotation.y = -0.05;
    drawerOff.add(drawerBox, drawerFelt, drawerFront, drawerPull, spareMuteBlock, spareResinCloth);

    // ---- 3. Concert C-Arm Suspension Stand & Brass Spring Clip ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S], [0.030 * S, 0.024 * S],
        [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const standFlange = markNamedPart(makeMesh('stand_base_flange', flangeGeo, matBrass));
    standFlange.position.set(0, L.plinthTopY - 0.006 * S, L.standZ);
    animGroup.add(standFlange);
    flangeGeo.dispose();

    const lowerColH = (L.clipY - L.plinthTopY) * 0.56;
    const lowerColGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, lowerColH], [0, lowerColH]
    ], 14);
    const lowerCol = markNamedPart(makeMesh('stand_lower_column', lowerColGeo, matStand));
    lowerCol.position.set(0, L.plinthTopY + 0.018 * S, L.standZ);
    animGroup.add(lowerCol);
    lowerColGeo.dispose();

    const collarY = L.plinthTopY + 0.018 * S + lowerColH;
    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rPost * 1.55, -0.018 * S], [L.rPost * 1.65, 0],
        [L.rPost * 1.55, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const heightCollar = markNamedPart(makeMesh('stand_height_collar', collarGeo, matBrass));
    heightCollar.position.set(0, collarY, L.standZ);
    animGroup.add(heightCollar);
    collarGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.45, 0], [L.rKnob * 0.45, 0.018 * S],
        [L.rKnob, 0.022 * S], [L.rKnob, 0.036 * S], [L.rKnob * 0.82, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const tensionKnob = makeMesh('stand_tension_knob', knobGeo, matRubber);
    tensionKnob.position.set(0, collarY, L.standZ - L.rPost * 1.2);
    tensionKnob.rotation.x = -Math.PI * 0.5;
    animGroup.add(tensionKnob);
    knobGeo.dispose();

    const archPeakY = L.clipY + 0.042 * S;
    const cArmPts = [
        [0, collarY - 0.010 * S, L.standZ],
        [0, L.clipY - 0.020 * S, L.standZ],
        [0, archPeakY - 0.010 * S, L.standZ + 0.018 * S],
        [0, archPeakY, (L.standZ + L.triZ) * 0.5],
        [0, archPeakY - 0.008 * S, L.triZ - 0.012 * S],
        [0, L.clipY + 0.008 * S, L.triZ]
    ];
    const cArm = markNamedPart(makeMesh(
        'stand_c_arm_boom',
        makeTaperedTube(cArmPts, L.rPost * 0.82, 24, 12, { capEnds: true }),
        matStand
    ));
    animGroup.add(cArm);

    const clipBody = markNamedPart(makeMesh(
        'suspension_clip_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.030 * S, 0.007 * S, 2, 2.4)),
        matBrass
    ));
    clipBody.position.set(0, L.clipY, L.triZ);
    animGroup.add(clipBody);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const paddle = makeMesh(
            `suspension_clip_paddle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.022 * S, 0.003 * S, 1, 2.4)),
            matBrass
        );
        paddle.position.set(sgn * 0.018 * S, L.clipY + 0.012 * S, L.triZ);
        paddle.rotation.z = sgn * -0.26;
        const jawPad = makeMesh(
            `suspension_clip_pad_${tag}`,
            makeRoundedBox(0.007 * S, 0.016 * S, 0.020 * S, 0.002 * S, 1, 2.4),
            matRubber
        );
        jawPad.position.set(sgn * 0.011 * S, L.clipY - 0.014 * S, L.triZ);
        animGroup.add(paddle, jawPad);
    }

    const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 8, 16);
    const clipEyelet = makeMesh('suspension_clip_eyelet', eyeletGeo, matBrass);
    clipEyelet.position.set(0, L.cordTopY + 0.006 * S, L.triZ);
    animGroup.add(clipEyelet);
    eyeletGeo.dispose();

    // ---- 4. Hero Suspended Steel Percussion Triangle (triangle_pivot) ----
    const trianglePivot = markNamedPart(mountPivotAtLocal('triangle_pivot', animGroup, [0, L.cordTopY, L.triZ], {
        role: 'pendulum_swing', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-22, 22] }, defaultOpenRatio: openAmount
    }));
    const triOffset = makeOffsetGroup(trianglePivot, 'triangle_swing_offset', {
        rot: [openAmount * 0.08, 0, openAmount * 0.14]
    });

    const cordPts = [
        [0, 0.008 * S, 0.003 * S],
        [0.006 * S, -L.cordDrop * 0.55, 0.005 * S],
        [0.005 * S, -L.cordDrop - L.rBar * 1.15, 0],
        [-0.005 * S, -L.cordDrop - L.rBar * 1.15, 0],
        [-0.006 * S, -L.cordDrop * 0.55, -0.005 * S],
        [0, 0.008 * S, -0.003 * S]
    ];
    const cordLoop = markNamedPart(makeMesh(
        'triangle_suspension_cord',
        makeTaperedTube(cordPts, L.rCord, 18, 8, { closed: true }),
        matCord
    ));
    triOffset.add(cordLoop);

    const yApex = -L.cordDrop;
    const yBot = yApex - L.triH;
    const halfBase = L.triSide * 0.5;
    const rB = L.rBend;
    const gap = L.gapWidth;

    const triPts = [];
    const pStart = [halfBase - 0.5 * gap, yBot + 0.8660254 * gap, 0];
    const pRightTop = [rB * 0.8660254, yApex - 1.5 * rB, 0];
    for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        triPts.push([
            pStart[0] + (pRightTop[0] - pStart[0]) * t,
            pStart[1] + (pRightTop[1] - pStart[1]) * t,
            0
        ]);
    }
    const cTopY = yApex - 2.0 * rB;
    for (let i = 1; i <= 6; i++) {
        const ang = (Math.PI / 6) + (i / 6) * (2 * Math.PI / 3);
        triPts.push([rB * Math.cos(ang), cTopY + rB * Math.sin(ang), 0]);
    }
    const pLeftBot = [-halfBase + rB * 0.8660254, yBot + 1.5 * rB, 0];
    const pLeftTop = [-rB * 0.8660254, yApex - 1.5 * rB, 0];
    for (let i = 1; i <= 5; i++) {
        const t = i / 5;
        triPts.push([
            pLeftTop[0] + (pLeftBot[0] - pLeftTop[0]) * t,
            pLeftTop[1] + (pLeftBot[1] - pLeftTop[1]) * t,
            0
        ]);
    }
    const cBlX = -halfBase + rB * 1.7320508;
    const cBlY = yBot + rB;
    for (let i = 1; i <= 6; i++) {
        const ang = (5 * Math.PI / 6) + (i / 6) * (2 * Math.PI / 3);
        triPts.push([cBlX + rB * Math.cos(ang), cBlY + rB * Math.sin(ang), 0]);
    }
    const pBotStart = [cBlX, yBot, 0];
    const pEnd = [halfBase - gap, yBot, 0];
    for (let i = 1; i <= 5; i++) {
        const t = i / 5;
        triPts.push([
            pBotStart[0] + (pEnd[0] - pBotStart[0]) * t,
            pBotStart[1] + (pEnd[1] - pBotStart[1]) * t,
            0
        ]);
    }

    const triangleBar = markNamedPart(makeMesh(
        'hero_steel_triangle_bar',
        makeTaperedTube(triPts, L.rBar, 64, 14, { closed: false, capEnds: true }),
        matSteel
    ));
    triOffset.add(triangleBar);

    const endCapGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.03, 0], [L.rBar * 1.03, 0.005 * S], [L.rBar * 0.72, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const tipUpper = makeMesh('triangle_gap_tip_upper', endCapGeo, matSteel);
    tipUpper.position.set(pStart[0], pStart[1], 0);
    tipUpper.rotation.z = Math.PI + Math.PI / 6;
    const tipLower = makeMesh('triangle_gap_tip_lower', endCapGeo, matSteel);
    tipLower.position.set(pEnd[0], pEnd[1], 0);
    tipLower.rotation.z = -Math.PI * 0.5;
    triOffset.add(tipUpper, tipLower);
    endCapGeo.dispose();

    // ---- 5. Articulated Striker Beater & Holder Post (lever_pivot) ----
    makeStrutBetween(
        'striker_rest_post',
        [L.beaterBaseX, L.plinthTopY - 0.008 * S, L.triZ + 0.015 * S],
        [L.beaterBaseX, L.beaterPivotY + 0.006 * S, L.triZ + 0.015 * S],
        [0.010 * S, 0.008 * S],
        matStand,
        { parent: animGroup, embed: 0.006 * S }
    );
    const restCollar = makeMesh(
        'striker_rest_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4)),
        matBrass
    );
    restCollar.position.set(L.beaterBaseX, L.beaterPivotY, L.triZ + 0.015 * S);
    animGroup.add(restCollar);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.beaterBaseX, L.beaterPivotY, L.triZ + 0.015 * S], {
        role: 'striker_lever', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-25, 38] }, defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_strike_offset', {
        rot: [0, 0, openAmount * 0.28]
    });

    const gripGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rBeater * 1.9, -0.092 * S], [L.rBeater * 2.1, -0.075 * S],
        [L.rBeater * 1.95, -0.010 * S], [L.rBeater * 1.4, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const beaterGrip = markNamedPart(makeMesh('striker_rubber_grip', gripGeo, matRubber));
    beaterGrip.rotation.z = 0.26;
    gripGeo.dispose();

    const beaterFerruleGeo = makeLatheProfile([
        [0, 0], [L.rBeater * 1.55, 0], [L.rBeater * 1.55, 0.016 * S], [L.rBeater * 1.15, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const beaterFerrule = makeMesh('striker_brass_ferrule', beaterFerruleGeo, matBrass);
    beaterFerrule.rotation.z = 0.26;
    beaterFerruleGeo.dispose();

    const shaftLen = Math.min(0.22 * S, L.triH * 0.72);
    const shaftGeo = makeLatheProfile([
        [0, 0.016 * S], [L.rBeater, 0.016 * S], [L.rBeater * 0.88, shaftLen], [0, shaftLen]
    ], 12);
    const beaterShaft = markNamedPart(makeMesh('striker_steel_shaft', shaftGeo, matSteel));
    beaterShaft.rotation.z = 0.26;
    shaftGeo.dispose();

    const beaterTip = makeMesh('striker_tip_bead', new THREE.SphereGeometry(L.rBeater * 1.25, 10, 8), matSteel);
    beaterTip.position.set(-Math.sin(0.26) * shaftLen, Math.cos(0.26) * shaftLen, 0);
    leverOffset.add(beaterGrip, beaterFerrule, beaterShaft, beaterTip);

    // ---- 6. Optional Concert Accessory Kit (hasAccessoryKit structure knob) ----
    if (hasAccessoryKit) {
        const rackX = -L.plinthW * 0.36;
        for (const sz of [-0.048 * S, 0.048 * S]) {
            const tag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `spare_rack_post_${tag}`,
                [rackX, L.plinthTopY - 0.006 * S, sz],
                [rackX, L.plinthTopY + 0.042 * S, sz],
                0.0065 * S,
                matBrass,
                { parent: animGroup, embed: 0.005 * S }
            );
        }
        const spareShaftGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rBeater * 0.75, -0.09 * S], [L.rBeater * 0.75, 0.09 * S], [0, 0.09 * S]
        ], 10);
        const spareShaft = markNamedPart(makeMesh('spare_beater_shaft', spareShaftGeo, matSteel));
        spareShaft.position.set(rackX, L.plinthTopY + 0.044 * S, 0);
        spareShaft.rotation.x = Math.PI * 0.5;
        spareShaftGeo.dispose();

        const spareGrip = makeMesh(
            'spare_beater_grip',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.056 * S, 0.005 * S, 1, 2.4),
            matRubber
        );
        spareGrip.position.set(rackX, L.plinthTopY + 0.044 * S, 0.068 * S);

        const spareTip = makeMesh('spare_beater_brass_tip', new THREE.SphereGeometry(0.0075 * S, 10, 8), matBrass);
        spareTip.position.set(rackX, L.plinthTopY + 0.044 * S, -0.092 * S);
        animGroup.add(spareShaft, spareGrip, spareTip);

        const muteClipY = L.plinthTopY + lowerColH * 0.45;
        const muteClamp = makeMesh(
            'acoustic_mute_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4)),
            matBrass
        );
        muteClamp.position.set(-0.022 * S, muteClipY, L.standZ);
        const mutePad = makeMesh(
            'acoustic_mute_pad',
            makeRoundedBox(0.024 * S, 0.042 * S, 0.020 * S, 0.006 * S, 2, 2.2),
            matFelt
        );
        mutePad.position.set(-0.040 * S, muteClipY, L.standZ);
        animGroup.add(muteClamp, mutePad);

        const ledBaseY = collarY + 0.032 * S;
        const ledCollar = makeMesh(
            'stage_led_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4)),
            matStand
        );
        ledCollar.position.set(0, ledBaseY, L.standZ);
        animGroup.add(ledCollar);

        const ledArmPts = [
            [0, ledBaseY, L.standZ],
            [0.048 * S, ledBaseY + 0.055 * S, L.standZ + 0.024 * S],
            [0.064 * S, ledBaseY + 0.088 * S, L.standZ + 0.065 * S]
        ];
        const ledArm = makeMesh(
            'stage_led_gooseneck',
            makeTaperedTube(ledArmPts, 0.0048 * S, 14, 8, { capEnds: true }),
            matStand
        );
        const ledHood = markNamedPart(makeMesh(
            'stage_led_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4)),
            matStand
        ));
        ledHood.position.set(0.064 * S, ledBaseY + 0.092 * S, L.standZ + 0.070 * S);
        ledHood.rotation.set(0.42, -0.35, 0);

        const ledLens = makeMesh(
            'stage_led_lens',
            makeRoundedBox(0.028 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.4),
            matGlow,
            false
        );
        ledLens.position.set(0.062 * S, ledBaseY + 0.085 * S, L.standZ + 0.074 * S);
        ledLens.rotation.set(0.42, -0.35, 0);
        animGroup.add(ledArm, ledHood, ledLens);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.16, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', leverOffset, [0, -0.045 * S, 0], [0, 0, 0.26], { accepts: ['tool', 'prop_small'] });

    addAutoCollider([plinthLow, topDeck, lowerCol, cArm], { name: 'col_triangle_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(triangleBar, { name: 'col_triangle_bar', type: 'box', parentNode: triOffset, layer: 'prop' });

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