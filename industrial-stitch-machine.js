// Asset: industrial_stitch_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'industrial_stitch_machine',
    name: 'Industrial Stitch Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'craft_station', 'illuminated_work_area'],
    sceneTags: ['stitch', 'sewing', 'machine', 'tailor', 'factory', 'machinery', 'industrial', 'textile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_teal', options: ['vintage_teal', 'atelier_cream', 'cast_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        spoolCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasExtensionTable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Teal Lockstitch', values: { colorway: 'vintage_teal', accentColor: '', armLength: 1.0, spoolCount: 2, hasExtensionTable: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Stitcher', values: { colorway: 'atelier_cream', accentColor: '', armLength: 0.85, spoolCount: 1, hasExtensionTable: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Arm 3-Spool Heavy', values: { colorway: 'cast_noir', accentColor: '#D4A24C', armLength: 1.25, spoolCount: 3, hasExtensionTable: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Worklamp', values: { colorway: 'vintage_teal', accentColor: '#FF9E2C', armLength: 1.05, spoolCount: 2, hasExtensionTable: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Atelier Cream Triple-Thread', values: { colorway: 'atelier_cream', accentColor: '#C93B4B', armLength: 1.15, spoolCount: 3, hasExtensionTable: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tailor_cutting_table', 'industrial_serger_overlock', 'fabric_bolt_rack', 'steam_press_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_teal', 'atelier_cream', 'cast_noir'], 'vintage_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 0.85, 1.25, 1.0);
    const spoolCount = clampInt(options.spoolCount, 1, 3, 2);
    const hasExtensionTable = options.hasExtensionTable !== undefined ? Boolean(options.hasExtensionTable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, spoolCount, hasExtensionTable, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_teal: { body: '#2F6E6E', trim: '#2A3138', chrome: '#C8D3DE', brass: '#D4A24C', rubber: '#22262C', thread: '#C93B4B', cloth: '#E6D8C0', glow: '#FF9E2C' },
        atelier_cream: { body: '#EFE5D2', trim: '#3B424C', chrome: '#CDD7E0', brass: '#CFA049', rubber: '#262A30', thread: '#2F6FD6', cloth: '#C95A5A', glow: '#FFAD42' },
        cast_noir: { body: '#2B3038', trim: '#1E2228', chrome: '#BCC8D4', brass: '#DDA84B', rubber: '#181B20', thread: '#3B8C5A', cloth: '#D8C7A8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_teal;
    const accentHex = resolveHex(accentColor, pal.thread);
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.35;
    const baseWVal = (0.76 + 0.24 * armLength) * S;
    const baseHVal = 0.11 * S;
    const baseDVal = 0.44 * S;
    const footHVal = 0.036 * S;
    const deckTopYVal = footHVal + baseHVal - 0.008 * S;
    const pillarWVal = 0.24 * S;
    const pillarHVal = 0.36 * S;
    const pillarDVal = 0.23 * S;
    const pillarXVal = baseWVal * 0.5 - pillarWVal * 0.5 - 0.03 * S;
    const armZVal = -0.045 * S;
    const headWVal = 0.17 * S;
    const headHVal = 0.26 * S;
    const headDVal = 0.21 * S;
    const headXVal = -baseWVal * 0.5 + headWVal * 0.5 + 0.07 * S;
    const overarmHVal = 0.165 * S;
    const overarmYVal = deckTopYVal + pillarHVal + overarmHVal * 0.42;
    const overarmWVal = (pillarXVal - headXVal) + pillarWVal * 0.48 + headWVal * 0.46;
    const overarmXVal = (pillarXVal + headXVal) * 0.5 + 0.01 * S;
    const wheelXVal = pillarXVal + pillarWVal * 0.5 + 0.072 * S;
    const wheelYVal = overarmYVal - 0.015 * S;
    const extWVal = 0.32 * S;

    const L = strictLayout({
        S,
        armLength,
        spoolCount,
        hasExtensionTable,
        baseW: baseWVal,
        baseH: baseHVal,
        baseD: baseDVal,
        footH: footHVal,
        deckTopY: deckTopYVal,
        pillarW: pillarWVal,
        pillarH: pillarHVal,
        pillarD: pillarDVal,
        pillarX: pillarXVal,
        armZ: armZVal,
        headW: headWVal,
        headH: headHVal,
        headD: headDVal,
        headX: headXVal,
        overarmH: overarmHVal,
        overarmY: overarmYVal,
        overarmW: overarmWVal,
        overarmX: overarmXVal,
        wheelX: wheelXVal,
        wheelY: wheelYVal,
        rWheel: 0.145 * S,
        rFoot: 0.036 * S,
        rDial: 0.068 * S,
        rSpool: 0.026 * S,
        rMotor: 0.068 * S,
        needleX: headXVal - 0.01 * S,
        needleZ: armZVal + 0.025 * S,
        extW: extWVal
    });

    const matBody = makeMat('mat_stitch_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.36,
        clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_stitch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_stitch_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChromeSpin = makeMat('mat_stitch_chrome_spin', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_stitch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrassSpin = makeMat('mat_stitch_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_stitch_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matThread = makeMat('mat_stitch_thread', 'cloth_accent', {
        color: accentHex, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCloth = makeMat('mat_stitch_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stitch_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlow = makeMat('mat_stitch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_teal;
        const aHex = rHex(applied.accentColor, p.thread);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stitch_body) matByName.mat_stitch_body.color.set(p.body);
        if (matByName.mat_stitch_trim) matByName.mat_stitch_trim.color.set(p.trim);
        if (matByName.mat_stitch_chrome) matByName.mat_stitch_chrome.color.set(p.chrome);
        if (matByName.mat_stitch_chrome_spin) matByName.mat_stitch_chrome_spin.color.set(p.chrome);
        if (matByName.mat_stitch_brass) matByName.mat_stitch_brass.color.set(p.brass);
        if (matByName.mat_stitch_brass_spin) matByName.mat_stitch_brass_spin.color.set(p.brass);
        if (matByName.mat_stitch_thread) matByName.mat_stitch_thread.color.set(aHex);
        if (matByName.mat_stitch_cloth) matByName.mat_stitch_cloth.color.set(p.cloth);
        if (matByName.mat_stitch_glow) {
            matByName.mat_stitch_glow.color.set(gHex);
            setDayEmissive(matByName.mat_stitch_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_stitch_glow, gHex, 1.65);
        }
    });

    // 1. Rubber Anti-Vibration Feet & Sculpted Flatbed Deck
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.45],
        [L.rFoot * 0.78, L.footH], [0, L.footH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stitch_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.41), 0, sz * (L.baseD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseDeck = markNamedPart(makeMesh(
        'stitch_flatbed_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth, 0.96)),
        matBody
    ));
    baseDeck.position.set(0, L.footH + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseDeck);

    const baseTrimLip = makeMesh(
        'stitch_base_trim_lip',
        makeRoundedBox(L.baseW * 0.97, 0.018 * S, L.baseD * 0.96, 0.008 * S, 1, 2.5),
        matTrim
    );
    baseTrimLip.position.set(0, L.footH + 0.004 * S, 0);
    animGroup.add(baseTrimLip);

    // Chrome Needle Plate, Feed Dogs & Sliding Bobbin Cover
    const needlePlate = markNamedPart(makeMesh(
        'stitch_needle_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.014 * S, 0.16 * S, 0.005 * S, 1, 2.6)),
        matChrome
    ));
    needlePlate.position.set(L.needleX + 0.02 * S, L.deckTopY + 0.007 * S, L.needleZ);
    animGroup.add(needlePlate);

    const feedDogGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const dog = makeMesh(`stitch_feed_dog_${sz > 0 ? 'f' : 'b'}`, feedDogGeo, matTrim);
        dog.position.set(L.needleX + 0.005 * S, L.deckTopY + 0.014 * S, L.needleZ + sz * 0.018 * S);
        animGroup.add(dog);
    }
    feedDogGeo.dispose();

    const bobbinPivot = markNamedPart(mountPivotAtLocal('bobbin_cover_pivot', animGroup, [L.needleX - 0.065 * S, L.deckTopY + 0.008 * S, L.needleZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-0.07 * S, 0] }, defaultOpenRatio: 0
    }));
    const bobbinCover = makeMesh('stitch_bobbin_cover', makeRoundedBox(0.095 * S, 0.012 * S, 0.115 * S, 0.004 * S, 1, 2.6), matBrass);
    bobbinCover.position.set(-0.028 * S, 0.003 * S, 0);
    bobbinPivot.add(bobbinCover);

    // 2. Iconic C-Arm Body (Right Pillar + Throat Gusset + Upper Overarm + Left Sewing Head)
    const pillarCollar = makeMesh(
        'stitch_pillar_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.036 * S, 0.034 * S, L.pillarD + 0.036 * S, 0.012 * S, 2, 2.4)),
        matBrass
    );
    pillarCollar.position.set(L.pillarX, L.deckTopY + 0.012 * S, L.armZ);
    animGroup.add(pillarCollar);

    const pillarMesh = markNamedPart(makeMesh(
        'stitch_main_pillar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH + 0.04 * S, L.pillarD, 0.036 * S, 2, smooth, 0.90)),
        matBody
    ));
    pillarMesh.position.set(L.pillarX, L.deckTopY + L.pillarH * 0.5, L.armZ);
    animGroup.add(pillarMesh);

    const gussetPts = [
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.11 * S], [0.065 * S, 0.082 * S], [0.028 * S, 0.042 * S]
    ];
    const throatGusset = makeMesh(
        'stitch_throat_gusset',
        bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.pillarD * 0.80, 0.012 * S, { axis: 'z', bevelSegments: 1 })),
        matBody
    );
    throatGusset.position.set(L.pillarX - L.pillarW * 0.45 - 0.095 * S, L.overarmY - L.overarmH * 0.5 - 0.095 * S, L.armZ);
    animGroup.add(throatGusset);

    const overarmMesh = markNamedPart(makeMesh(
        'stitch_upper_overarm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.overarmW, L.overarmH, L.pillarD * 0.94, 0.038 * S, 2, smooth)),
        matBody
    ));
    overarmMesh.position.set(L.overarmX, L.overarmY, L.armZ);
    animGroup.add(overarmMesh);

    const overarmCrest = makeMesh(
        'stitch_overarm_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.overarmW * 0.84, 0.024 * S, L.pillarD * 0.56, 0.010 * S, 1, 2.4)),
        matBrass
    );
    overarmCrest.position.set(L.overarmX, L.overarmY + L.overarmH * 0.5 + 0.006 * S, L.armZ);
    animGroup.add(overarmCrest);

    const headMesh = markNamedPart(makeMesh(
        'stitch_sewing_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 2, smooth, 0.94)),
        matBody
    ));
    headMesh.position.set(L.headX, L.overarmY - 0.048 * S, L.armZ);
    animGroup.add(headMesh);

    const headFacePlate = markNamedPart(makeMesh(
        'stitch_head_faceplate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.headH * 0.82, L.headD * 0.78, 0.010 * S, 2, 2.4)),
        matChrome
    ));
    headFacePlate.position.set(L.headX - L.headW * 0.5 - 0.008 * S, L.overarmY - 0.050 * S, L.armZ);
    animGroup.add(headFacePlate);

    // Recessed Under-Throat LED Worklamp (Localized Emissive)
    const lampHousing = makeMesh(
        'stitch_worklamp_housing',
        makeRoundedBox(0.085 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    lampHousing.position.set(L.headX + L.headW * 0.5 + 0.032 * S, L.overarmY - L.overarmH * 0.5 - 0.006 * S, L.armZ + 0.015 * S);
    animGroup.add(lampHousing);

    const lampLens = markNamedPart(makeMesh(
        'stitch_worklamp_lens',
        makeRoundedBox(0.062 * S, 0.014 * S, 0.046 * S, 0.005 * S, 1, 2.4),
        matGlow,
        false
    ));
    lampLens.position.set(L.headX + L.headW * 0.5 + 0.032 * S, L.overarmY - L.overarmH * 0.5 - 0.018 * S, L.armZ + 0.015 * S);
    animGroup.add(lampLens);

    // 3. Hero Rotary Handwheel (`rotor_pivot` — Radial-X AO Iron Law)
    const axleShaft = makeStrutBetween(
        'stitch_handwheel_axle',
        [L.pillarX + L.pillarW * 0.30, L.wheelY, L.armZ],
        [L.wheelX + 0.015 * S, L.wheelY, L.armZ],
        0.028 * S,
        matChrome,
        { embed: 0.015 * S, radialSeg: 12, parent: animGroup }
    );
    markNamedPart(axleShaft);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, L.armZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 10, 24);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('stitch_handwheel_rim', wheelRimGeo, matChromeSpin)));
    wheelRimGeo.dispose();

    const wheelPulleyGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rWheel * 0.56, -0.042 * S], [L.rWheel * 0.56, -0.028 * S],
        [L.rWheel * 0.44, -0.022 * S], [L.rWheel * 0.44, -0.008 * S],
        [L.rWheel * 0.56, -0.002 * S], [L.rWheel * 0.56, 0.014 * S],
        [L.rWheel * 0.34, 0.022 * S], [L.rWheel * 0.34, 0.044 * S],
        [L.rWheel * 0.24, 0.056 * S], [0, 0.056 * S]
    ], 16);
    wheelPulleyGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('stitch_handwheel_hub', wheelPulleyGeo, matBrassSpin));
    wheelPulleyGeo.dispose();

    const spokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 0.82, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const spoke = makeMesh(`stitch_handwheel_spoke_${i + 1}`, spokeGeo, matChromeSpin);
        spoke.position.set(0.004 * S, Math.cos(ang) * L.rWheel * 0.50, Math.sin(ang) * L.rWheel * 0.50);
        spoke.rotation.x = ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 4. Articulated Needle Bar (`prismatic_slide`), Presser Foot & Thread Take-Up Lever
    const needleBarPivot = markNamedPart(mountPivotAtLocal('needle_bar_pivot', animGroup, [L.needleX, L.deckTopY + 0.14 * S, L.needleZ], {
        role: 'needle_plunger', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.042 * S, 0.016 * S] }, defaultOpenRatio: 0
    }));

    const needleRodGeo = makeLatheProfile([
        [0, -0.036 * S], [0.011 * S, -0.036 * S], [0.011 * S, 0.155 * S], [0, 0.155 * S]
    ], 10);
    needleBarPivot.add(makeMesh('stitch_needle_rod', needleRodGeo, matChrome));
    needleRodGeo.dispose();

    const needleClamp = makeMesh('stitch_needle_clamp', makeRoundedBox(0.036 * S, 0.026 * S, 0.030 * S, 0.006 * S, 1, 2.5), matBrass);
    needleClamp.position.set(0.005 * S, -0.032 * S, 0);
    needleBarPivot.add(needleClamp);

    const needleTipGeo = makeLatheProfile([
        [0, -0.105 * S], [0.0035 * S, -0.072 * S], [0.0055 * S, -0.034 * S], [0, -0.034 * S]
    ], 8);
    needleBarPivot.add(markNamedPart(makeMesh('stitch_needle_tip', needleTipGeo, matChrome)));
    needleTipGeo.dispose();

    // Presser Foot Bar & Hinged Lifter Lever
    const presserBar = makeStrutBetween(
        'stitch_presser_bar',
        [L.needleX, L.overarmY - 0.12 * S, L.needleZ - 0.034 * S],
        [L.needleX, L.deckTopY + 0.034 * S, L.needleZ - 0.034 * S],
        0.009 * S,
        matChrome,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(presserBar);

    const presserToeGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const toe = makeMesh(`stitch_presser_toe_${sx > 0 ? 'r' : 'l'}`, presserToeGeo, matChrome);
        toe.position.set(L.needleX + sx * 0.016 * S, L.deckTopY + 0.024 * S, L.needleZ - 0.004 * S);
        animGroup.add(toe);
    }
    presserToeGeo.dispose();

    const presserAnkle = makeMesh('stitch_presser_ankle', makeRoundedBox(0.042 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5), matBrass);
    presserAnkle.position.set(L.needleX, L.deckTopY + 0.036 * S, L.needleZ - 0.026 * S);
    animGroup.add(presserAnkle);

    const presserLeverPivot = markNamedPart(mountPivotAtLocal('presser_lever_pivot', animGroup, [L.headX + 0.01 * S, L.overarmY - 0.12 * S, L.armZ - L.headD * 0.5], {
        role: 'presser_lifter', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 35] }
    }));
    const lifterArm = makeMesh('stitch_presser_lifter_arm', makeRoundedBox(0.020 * S, 0.078 * S, 0.026 * S, 0.006 * S, 1, 2.4), matChrome);
    lifterArm.position.set(0, -0.026 * S, -0.018 * S);
    presserLeverPivot.add(lifterArm);

    // Take-up Lever Slot & Tension Knob on Front of Sewing Head
    const takeupSlot = makeMesh(
        'stitch_takeup_slot',
        makeRecessedPanel(0.034 * S, 0.105 * S, 0.022 * S, 0.008 * S, 0.014 * S, 0.003 * S, { face: '+z' }),
        matTrim
    );
    takeupSlot.position.set(L.headX - 0.015 * S, L.overarmY + 0.005 * S, L.armZ + L.headD * 0.5 + 0.004 * S);
    animGroup.add(takeupSlot);

    const takeupLever = makeMesh('stitch_takeup_lever', makeRoundedBox(0.012 * S, 0.024 * S, 0.064 * S, 0.004 * S, 1, 2.5), matChrome);
    takeupLever.position.set(L.headX - 0.015 * S, L.overarmY + 0.032 * S, L.armZ + L.headD * 0.5 + 0.032 * S);
    animGroup.add(takeupLever);

    const tensionGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0.028 * S, 0.018 * S],
        [0.030 * S, 0.034 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    tensionGeo.rotateX(Math.PI * 0.5);
    const tensionKnob = markNamedPart(makeMesh('stitch_tension_dial', tensionGeo, matBrass));
    tensionKnob.position.set(L.headX + 0.026 * S, L.overarmY - 0.088 * S, L.armZ + L.headD * 0.5 - 0.004 * S);
    animGroup.add(tensionKnob);
    tensionGeo.dispose();

    // 5. Front Pillar Controls: Stitch Selector Dial (Circle Decal), Reverse Lever, Power LED & Brand Nameplate
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S], [L.rDial * 0.90, 0.032 * S], [0, 0.032 * S]
    ], 18);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const stitchDial = markNamedPart(makeMesh('stitch_selector_dial', dialBezelGeo, matChrome));
    stitchDial.position.set(L.pillarX, L.deckTopY + L.pillarH * 0.62, L.armZ + L.pillarD * 0.5 - 0.006 * S);
    animGroup.add(stitchDial);
    dialBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_stitch_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.27, h * 0.5 + Math.sin(a) * h * 0.27);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.52);
        ctx2d.lineTo(w * 0.40, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.58);
        ctx2d.lineTo(w * 0.60, h * 0.42);
        ctx2d.lineTo(w * 0.70, h * 0.52);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const dialCapDiam = L.rDial * 0.90 * 2 * 0.90;
    mountSurfaceDecal('stitch_dial_face_decal', stitchDial, matDialDecal, [dialCapDiam, dialCapDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const revSlot = makeMesh(
        'stitch_reverse_slot',
        makeRecessedPanel(0.056 * S, 0.088 * S, 0.020 * S, 0.010 * S, 0.012 * S, 0.003 * S, { face: '+z' }),
        matTrim
    );
    revSlot.position.set(L.pillarX - 0.028 * S, L.deckTopY + L.pillarH * 0.28, L.armZ + L.pillarD * 0.5 + 0.004 * S);
    animGroup.add(revSlot);

    const revHandle = markNamedPart(makeMesh('stitch_reverse_lever', makeRoundedBox(0.036 * S, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.4), matThread));
    revHandle.position.set(L.pillarX - 0.028 * S, L.deckTopY + L.pillarH * 0.31, L.armZ + L.pillarD * 0.5 + 0.022 * S);
    animGroup.add(revHandle);

    const powerBezel = makeMesh('stitch_power_bezel', makeRoundedBox(0.042 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
    powerBezel.position.set(L.pillarX + 0.052 * S, L.deckTopY + L.pillarH * 0.28, L.armZ + L.pillarD * 0.5 + 0.004 * S);
    const powerLed = makeMesh('stitch_power_led', new THREE.SphereGeometry(0.012 * S, 8, 8), matGlow, false);
    powerLed.position.set(L.pillarX + 0.052 * S, L.deckTopY + L.pillarH * 0.28, L.armZ + L.pillarD * 0.5 + 0.014 * S);
    animGroup.add(powerBezel, powerLed);

    const matNameplate = makeCanvasDecal('mat_stitch_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STITCH-PRO 16C', w * 0.5, h * 0.50, w - 56);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('stitch_brand_nameplate', overarmMesh, matNameplate, [L.overarmW * 0.52, 0.068 * S], {
        face: '+z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Top Thread Spools (`spoolCount = 1..3`), Bobbin Winder & Taut Thread Guide
    const pinGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.115 * S], [0, 0.122 * S]], 8);
    const flangeGeo = makeLatheProfile([[0, 0], [L.rSpool * 1.15, 0], [L.rSpool * 1.15, 0.010 * S], [0, 0.010 * S]], 12);
    const threadGeo = makeLatheProfile([[0, 0], [L.rSpool, 0], [L.rSpool * 0.96, 0.072 * S], [0, 0.072 * S]], 12);
    const spoolBaseY = L.overarmY + L.overarmH * 0.5 + 0.016 * S;
    const spoolStartX = L.overarmX + 0.04 * S;
    const spoolSpacing = 0.078 * S;
    const primarySpoolX = spoolStartX - ((spoolCount - 1) * spoolSpacing) * 0.5;

    for (let i = 0; i < spoolCount; i++) {
        const sx = primarySpoolX + i * spoolSpacing;
        const pin = makeMesh(`stitch_spool_pin_${i + 1}`, pinGeo, matChrome);
        pin.position.set(sx, spoolBaseY - 0.012 * S, L.armZ);
        const fBot = makeMesh(`stitch_spool_flange_bot_${i + 1}`, flangeGeo, matWood);
        fBot.position.set(sx, spoolBaseY, L.armZ);
        const fTop = makeMesh(`stitch_spool_flange_top_${i + 1}`, flangeGeo, matWood);
        fTop.position.set(sx, spoolBaseY + 0.082 * S, L.armZ);
        const wound = makeMesh(`stitch_spool_thread_${i + 1}`, threadGeo, i === 0 ? matThread : (i === 1 ? matCloth : matBrass));
        wound.position.set(sx, spoolBaseY + 0.010 * S, L.armZ);
        animGroup.add(pin, fBot, fTop, wound);
    }
    pinGeo.dispose();
    flangeGeo.dispose();
    threadGeo.dispose();

    const winderSpindle = makeMesh(
        'stitch_bobbin_winder',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.008 * S, 0.024 * S], [0.008 * S, 0.062 * S], [0, 0.066 * S]], 10),
        matChrome
    );
    winderSpindle.position.set(L.pillarX + 0.045 * S, spoolBaseY - 0.008 * S, L.armZ + 0.025 * S);
    animGroup.add(winderSpindle);

    const threadPathGeo = makeTaperedTube([
        [primarySpoolX, spoolBaseY + 0.055 * S, L.armZ],
        [L.headX + 0.055 * S, spoolBaseY + 0.032 * S, L.armZ + 0.035 * S],
        [L.headX + 0.026 * S, L.overarmY - 0.066 * S, L.armZ + L.headD * 0.5 + 0.022 * S],
        [L.headX - 0.015 * S, L.overarmY + 0.032 * S, L.armZ + L.headD * 0.5 + 0.048 * S],
        [L.needleX, L.deckTopY + 0.115 * S, L.needleZ + 0.012 * S]
    ], 0.0042 * S, 18, 6);
    animGroup.add(makeMesh('stitch_thread_strand', threadPathGeo, matThread, false));
    threadPathGeo.dispose();

    // 7. Rear Electric Motor, Cooling Louvers & Drive Belt (Back-3/4 Polish)
    const motorZ = L.armZ - L.pillarD * 0.5 - 0.075 * S;
    const motorY = L.deckTopY + L.pillarH * 0.42;
    const motorBracket = makeStrutBetween(
        'stitch_motor_bracket',
        [L.pillarX - 0.01 * S, motorY, L.armZ - L.pillarD * 0.35],
        [L.pillarX - 0.01 * S, motorY, motorZ],
        0.026 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(motorBracket);

    const motorBodyGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rMotor * 0.78, -0.095 * S], [L.rMotor, -0.072 * S],
        [L.rMotor, 0.072 * S], [L.rMotor * 0.82, 0.092 * S], [0, 0.092 * S]
    ], 14);
    motorBodyGeo.rotateZ(-Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('stitch_rear_motor', motorBodyGeo, matTrim));
    motorBody.position.set(L.pillarX - 0.01 * S, motorY, motorZ);
    animGroup.add(motorBody);
    motorBodyGeo.dispose();

    const motorPulleyGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    motorPulleyGeo.rotateZ(-Math.PI * 0.5);
    const motorPulley = makeMesh('stitch_motor_pulley', motorPulleyGeo, matBrass);
    motorPulley.position.set(L.pillarX + 0.088 * S, motorY, motorZ);
    animGroup.add(motorPulley);
    motorPulleyGeo.dispose();

    const beltX = L.wheelX - 0.018 * S;
    const beltGeo = makeTaperedTube([
        [beltX, L.wheelY + 0.056 * S, L.armZ + 0.028 * S],
        [beltX, L.wheelY + 0.030 * S, L.armZ - 0.056 * S],
        [beltX, motorY + 0.032 * S, motorZ - 0.026 * S],
        [beltX, motorY - 0.034 * S, motorZ + 0.008 * S],
        [beltX, L.wheelY - 0.056 * S, L.armZ + 0.020 * S]
    ], 0.009 * S, 24, 6, { closed: true, profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('stitch_drive_belt', beltGeo, matRubber)));
    beltGeo.dispose();

    const rearLouvers = makeMesh(
        'stitch_rear_vent_panel',
        makeRecessedPanel(L.overarmW * 0.42, 0.072 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { face: '-z' }),
        matTrim
    );
    rearLouvers.position.set(L.overarmX - 0.04 * S, L.overarmY, L.armZ - L.pillarD * 0.47 - 0.004 * S);
    animGroup.add(rearLouvers);

    // 8. Optional Flatbed Extension Table + Printed Ruler Decal + Fabric Swatch (`hasExtensionTable`)
    if (hasExtensionTable) {
        const extX = -L.baseW * 0.5 - L.extW * 0.5 + 0.018 * S;
        const extLeaf = markNamedPart(makeMesh(
            'stitch_extension_table',
            bakeConvexEdgeHighlight(makeRoundedBox(L.extW, L.baseH * 0.72, L.baseD * 0.94, 0.020 * S, 2, smooth)),
            matBody
        ));
        extLeaf.position.set(extX, L.deckTopY - L.baseH * 0.36, 0);
        animGroup.add(extLeaf);

        const legGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.020 * S, L.deckTopY - L.baseH * 0.65], [0, L.deckTopY - L.baseH * 0.65]
        ], 10);
        for (const sz of [-1, 1]) {
            const extLeg = makeMesh(`stitch_ext_leg_${sz > 0 ? 'f' : 'b'}`, legGeo, matRubber);
            extLeg.position.set(extX - L.extW * 0.32, 0, sz * (L.baseD * 0.34));
            animGroup.add(extLeg);
        }
        legGeo.dispose();

        const matRuler = makeCanvasDecal('mat_stitch_ruler_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#232932';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 4;
            for (let i = 1; i < 16; i++) {
                const x = (i / 16) * w;
                const tickH = i % 4 === 0 ? h * 0.42 : h * 0.24;
                ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, tickH); ctx2d.stroke();
            }
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CM  5   10   15   20', w * 0.5, h * 0.72, w - 32);
        }, { width: 512, height: 128, transparent: false });
        mountSurfaceDecal('stitch_ruler_decal', extLeaf, matRuler, [L.extW * 0.80, 0.068 * S], {
            face: '+y', offsetUV: [0, -L.baseD * 0.30], surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const fabricSwatch = markNamedPart(makeMesh(
            'stitch_fabric_swatch',
            makeRoundedBox(0.24 * S, 0.010 * S, 0.17 * S, 0.004 * S, 1, 2.3),
            matCloth
        ));
        fabricSwatch.position.set(L.needleX - 0.06 * S, L.deckTopY + 0.019 * S, L.needleZ + 0.01 * S);
        fabricSwatch.rotation.y = 0.06;
        animGroup.add(fabricSwatch);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.pillarX - 0.01 * S, motorY, motorZ - 0.09 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.01 * S, L.footH + L.baseH * 0.45, L.armZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('work_zone', animGroup, [L.needleX, L.deckTopY + 0.016 * S, L.needleZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_machinery_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_handwheel', type: 'capsule', axis: 'x', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}