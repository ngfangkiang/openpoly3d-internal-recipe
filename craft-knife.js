// Asset: craft_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi heavy-duty snap-off craft knife with prismatic_slide blade, lock dial, pocket clip, and skinned wrist lanyard.
// Axes: grip-center [0,0,0], blade tip +Y, cutting edge +Z, spine thickness X.

export const meta = {
    id: 'craft_knife',
    name: 'Precision Craft Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'retractable_blade', 'precision_tool'],
    sceneTags: ['tool', 'knife', 'craft_knife', 'utility', 'blade', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'amber_pro', options: ['amber_pro', 'cobalt_studio', 'crimson_heavy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.04 },
        handleWidth: { type: 'number', group: 'proportion', default: 0.096, min: 0.078, max: 0.118, step: 0.01 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Pro Cutter', values: { finish: 'amber_pro', accentColor: '', bladeLength: 0.22, handleWidth: 0.096, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Precision', values: { finish: 'cobalt_studio', accentColor: '', bladeLength: 0.14, handleWidth: 0.078, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Workshop', values: { finish: 'crimson_heavy', accentColor: '', bladeLength: 0.30, handleWidth: 0.118, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'LED Night Guide', values: { finish: 'cobalt_studio', accentColor: '#00E5FF', bladeLength: 0.24, handleWidth: 0.096, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stubby Heavy Grip', values: { finish: 'crimson_heavy', accentColor: '#FF9E2C', bladeLength: 0.18, handleWidth: 0.114, hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cutting_mat_station', 'precision_caliper', 'hobby_paint_rack', 'toolbox_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['amber_pro', 'cobalt_studio', 'crimson_heavy'], 'amber_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.14, 0.30, 0.22);
    const handleWidth = clamp(options.handleWidth, 0.078, 0.118, 0.096);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, handleWidth, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        amber_pro: { body: '#E8A328', grip: '#2C313A', steel: '#B8C4D0', blade: '#DCE6F0', dark: '#3A414A', lanyard: '#C93B4B', glow: '#FF9E2C' },
        cobalt_studio: { body: '#2F6FD6', grip: '#272C35', steel: '#C2CDD8', blade: '#E0EAF4', dark: '#363E49', lanyard: '#E8A328', glow: '#00E5FF' },
        crimson_heavy: { body: '#C93B4B', grip: '#282B30', steel: '#B2BECB', blade: '#DAE4EE', dark: '#343A42', lanyard: '#3A414A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.amber_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleBotY: -0.175 * S,
        handleTopY: 0.165 * S,
        handleW: handleWidth * S,
        handleThickX: 0.056 * S,
        shellHalfX: 0.028 * S,
        noseTopY: 0.218 * S,
        bladeLen: bladeLength * S,
        bladeW: Math.min(handleWidth * 0.56, 0.054) * S,
        bladeThickX: 0.011 * S,
        tailBotY: -0.212 * S,
        rDial: 0.022 * S,
        rBolt: 0.010 * S,
        rRing: 0.019 * S
    });

    const matBody = makeMat('mat_ck_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.34, weathering: 'subtle'
    });
    const matGrip = makeMat('mat_ck_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_ck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBlade = makeMat('mat_ck_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDark = makeMat('mat_ck_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
    });
    const matLanyard = makeMat('mat_ck_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_ck_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.amber_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ck_body) matByName.mat_ck_body.color.set(p.body);
        if (matByName.mat_ck_grip) matByName.mat_ck_grip.color.set(p.grip);
        if (matByName.mat_ck_steel) matByName.mat_ck_steel.color.set(p.steel);
        if (matByName.mat_ck_blade) matByName.mat_ck_blade.color.set(p.blade);
        if (matByName.mat_ck_dark) matByName.mat_ck_dark.color.set(p.dark);
        if (matByName.mat_ck_lanyard) matByName.mat_ck_lanyard.color.set(p.lanyard);
        if (matByName.mat_ck_glow) {
            matByName.mat_ck_glow.color.set(g);
            setDayEmissive(matByName.mat_ck_glow, g, 0.30);
            setNightEmissive(matByName.mat_ck_glow, g, 1.55);
        }
    });

    const hw = L.handleW * 0.5;

    // Layer 1: Inner steel chassis + sculpted two-half ergonomic vinyl body
    const corePts = [
        [-hw * 0.78, L.handleBotY + 0.008 * S],
        [hw * 0.72, L.handleBotY + 0.008 * S],
        [hw * 0.88, -0.05 * S],
        [hw * 0.76, 0.075 * S],
        [hw * 0.94, 0.145 * S],
        [hw * 0.62, L.handleTopY + 0.020 * S],
        [-hw * 0.66, L.handleTopY + 0.020 * S],
        [-hw * 0.88, 0.04 * S],
        [-hw * 0.92, -0.08 * S]
    ];
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corePts, L.handleThickX * 0.42, 0.005 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.12);
    const coreMesh = markNamedPart(makeMesh('knife_handle_core', coreGeo, matDark));
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const shellPts = [
        [-hw * 0.74, L.handleBotY],
        [hw * 0.68, L.handleBotY],
        [hw * 0.96, -0.065 * S],
        [hw * 0.80, 0.065 * S],
        [hw * 1.12, 0.132 * S],
        [hw * 0.72, L.handleTopY],
        [-hw * 0.70, L.handleTopY],
        [-hw * 0.96, 0.055 * S],
        [-hw * 1.00, -0.075 * S]
    ];
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, L.shellHalfX * 0.84, 0.009 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.10);
    const shellL = markNamedPart(makeMesh('knife_shell_l', shellGeo, matBody));
    shellL.position.set(L.shellHalfX * 0.56, 0, 0);
    animGroup.add(shellL);
    const shellR = markNamedPart(makeMesh('knife_shell_r', shellGeo, matBody));
    shellR.position.set(-L.shellHalfX * 0.56, 0, 0);
    animGroup.add(shellR);
    shellGeo.dispose();

    // Overmolded rubber grip inlays & tactile ribs
    const padPts = [
        [-hw * 0.68, -0.142 * S],
        [hw * 0.56, -0.142 * S],
        [hw * 0.74, -0.055 * S],
        [hw * 0.58, 0.045 * S],
        [-hw * 0.66, 0.045 * S],
        [-hw * 0.76, -0.065 * S]
    ];
    const padGeo = makeBeveledExtrude(padPts, 0.012 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const ribGeo = makeRoundedBox(0.010 * S, 0.011 * S, L.handleW * 0.46, 0.003 * S, 2, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pad = markNamedPart(makeMesh(`knife_grip_pad_${side}`, padGeo, matGrip));
        pad.position.set(sgn * (L.shellHalfX + 0.002 * S), 0, -0.004 * S);
        animGroup.add(pad);

        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`grip_rib_${side}_${i}`, ribGeo, matDark);
            rib.position.set(sgn * (L.shellHalfX + 0.008 * S), (-0.095 + i * 0.038) * S, -0.006 * S);
            rib.rotation.x = 0.14;
            animGroup.add(rib);
        }
    }
    padGeo.dispose();
    ribGeo.dispose();

    const spineBumperGeo = makeRoundedBox(L.handleThickX * 0.76, 0.22 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const spineBumper = markNamedPart(makeMesh('knife_spine_bumper', spineBumperGeo, matGrip));
    spineBumper.position.set(0, -0.035 * S, -hw * 0.94);
    animGroup.add(spineBumper);
    spineBumperGeo.dispose();

    // Layer 2: Recessed slider track (+X) + prismatic_slide retractable blade & thumb lock
    const trackGeo = makeRecessedPanel(0.014 * S, 0.185 * S, 0.032 * S, 0.006 * S, 0.007 * S, 0.002 * S, { upAxis: '+x' });
    const trackMesh = markNamedPart(makeMesh('knife_slider_channel', trackGeo, matDark));
    trackMesh.position.set(L.shellHalfX + 0.007 * S, 0.058 * S, 0.008 * S);
    animGroup.add(trackMesh);
    trackGeo.dispose();

    const bladeSlidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, 0.145 * S, 0], {
        role: 'blade_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [-0.085 * S, 0.045 * S] },
        defaultOpenRatio: 0.65
    }));
    const bladeSlideOffset = makeOffsetGroup(bladeSlidePivot, 'blade_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const bHalf = L.bladeW * 0.5;
    const tipDrop = L.bladeW * 0.85;
    const bladePts = [
        [-bHalf, -0.025 * S],
        [bHalf, -0.025 * S],
        [bHalf, L.bladeLen - tipDrop],
        [-bHalf + 0.004 * S, L.bladeLen],
        [-bHalf, L.bladeLen - 0.004 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.0022 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeSlideOffset.add(bladeMesh);
    bladeGeo.dispose();

    const edgeLen = Math.max(0.04 * S, L.bladeLen - tipDrop + 0.012 * S);
    const edgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.58, edgeLen, 0.010 * S, 0.002 * S, 2, 2.6), 0.18);
    const edgeMesh = makeMesh('knife_blade_bevel_strip', edgeGeo, matSteel);
    edgeMesh.position.set(0, -0.012 * S + edgeLen * 0.5, bHalf - 0.002 * S);
    bladeSlideOffset.add(edgeMesh);
    edgeGeo.dispose();

    // Angled snap-off score grooves across the steel blade
    const scoreCount = Math.max(2, Math.min(5, Math.floor(L.bladeLen / (0.048 * S))));
    const scoreGeo = makeRoundedBox(L.bladeThickX + 0.004 * S, 0.0032 * S, L.bladeW * 0.92, 0.001 * S, 2, 2.4);
    for (let i = 0; i < scoreCount; i++) {
        const scoreY = (0.055 + i * 0.044) * S;
        if (scoreY < L.bladeLen - tipDrop * 0.55) {
            const score = makeMesh(`blade_snap_score_${i}`, scoreGeo, matDark);
            score.position.set(0, scoreY, 0);
            score.rotation.x = -0.68;
            bladeSlideOffset.add(score);
        }
    }
    scoreGeo.dispose();

    const carrierGeo = makeRoundedBox(L.handleThickX * 0.54, 0.042 * S, L.bladeW * 0.82, 0.005 * S, 2, 2.4);
    const carrierMesh = makeMesh('knife_blade_carrier', carrierGeo, matDark);
    carrierMesh.position.set(0.006 * S, -0.048 * S, 0.004 * S);
    bladeSlideOffset.add(carrierMesh);
    carrierGeo.dispose();

    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.036 * S, 0.006 * S, 2, 2.45), 0.12);
    const sliderMesh = markNamedPart(makeMesh('knife_thumb_slider', sliderGeo, matDark));
    sliderMesh.position.set(L.shellHalfX + 0.017 * S, -0.048 * S, 0.008 * S);
    bladeSlideOffset.add(sliderMesh);
    sliderGeo.dispose();

    const sRidgeGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.024 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const sr = makeMesh(`slider_ridge_${i}`, sRidgeGeo, matSteel);
        sr.position.set(L.shellHalfX + 0.026 * S, (-0.062 + i * 0.014) * S, 0.008 * S);
        bladeSlideOffset.add(sr);
    }
    sRidgeGeo.dispose();

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.008 * S],
        [L.rDial * 0.82, 0.012 * S], [L.rDial * 0.45, 0.013 * S], [0, 0.013 * S]
    ], 18), 0.14);
    const dialMesh = markNamedPart(makeMesh('knife_lock_dial', dialGeo, matBody));
    dialMesh.rotation.z = -Math.PI * 0.5;
    dialMesh.position.set(L.shellHalfX + 0.024 * S, -0.048 * S, 0.008 * S);
    bladeSlideOffset.add(dialMesh);
    dialGeo.dispose();

    const lockPipGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const lockPip = makeMesh('knife_lock_indicator', lockPipGeo, matGlow, false);
    lockPip.position.set(L.shellHalfX + 0.034 * S, -0.048 * S, 0.008 * S);
    bladeSlideOffset.add(lockPip);
    lockPipGeo.dispose();

    // Layer 3: Brushed steel nose shroud, work-light core_pivot & rear snap-off breaker cap
    const nosePts = [
        [-hw * 0.68, L.handleTopY - 0.022 * S],
        [hw * 0.80, L.handleTopY - 0.022 * S],
        [bHalf + 0.012 * S, L.noseTopY],
        [-bHalf - 0.012 * S, L.noseTopY]
    ];
    const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, L.handleThickX * 0.78, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const noseMesh = markNamedPart(makeMesh('knife_nose_shroud', noseGeo, matSteel));
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleThickX * 0.56, 0.024 * S, L.bladeW + 0.022 * S, 0.005 * S, 2, 2.5), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('knife_nose_ferrule', ferruleGeo, matDark));
    ferruleMesh.position.set(0, L.noseTopY + 0.006 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const ledHouseGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const ledHouse = markNamedPart(makeMesh('knife_led_housing', ledHouseGeo, matDark));
    ledHouse.position.set(0, L.handleTopY + 0.018 * S, hw * 0.72);
    animGroup.add(ledHouse);
    ledHouseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.handleTopY + 0.029 * S, hw * 0.76], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledLensGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.3);
    corePivot.add(makeMesh('knife_led_lens', ledLensGeo, matGlow, false));
    ledLensGeo.dispose();

    const tailPts = [
        [-hw * 0.64, L.tailBotY],
        [hw * 0.56, L.tailBotY],
        [hw * 0.72, L.handleBotY + 0.012 * S],
        [-hw * 0.76, L.handleBotY + 0.012 * S]
    ];
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailPts, L.handleThickX * 0.84, 0.007 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.12);
    const tailCap = markNamedPart(makeMesh('knife_tail_cap', tailGeo, matDark));
    animGroup.add(tailCap);
    tailGeo.dispose();

    const breakerGeo = makeRoundedBox(0.016 * S, 0.016 * S, L.handleW * 0.44, 0.003 * S, 2, 2.4);
    const breakerBar = makeMesh('knife_breaker_slot', breakerGeo, matSteel);
    breakerBar.position.set(0, L.tailBotY - 0.002 * S, 0);
    animGroup.add(breakerBar);
    breakerGeo.dispose();

    // Layer 4: Asymmetric pocket clip (-X back detail), domed Torx bolts & 512px ruler decal
    const clipBossGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    const clipBoss = markNamedPart(makeMesh('knife_clip_mount', clipBossGeo, matDark));
    clipBoss.position.set(-L.shellHalfX - 0.006 * S, 0.088 * S, -0.004 * S);
    animGroup.add(clipBoss);
    clipBossGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-L.shellHalfX - 0.008 * S, 0.092 * S, -0.004 * S],
        [-L.shellHalfX - 0.024 * S, 0.072 * S, -0.004 * S],
        [-L.shellHalfX - 0.025 * S, -0.035 * S, -0.004 * S],
        [-L.shellHalfX - 0.017 * S, -0.105 * S, -0.004 * S],
        [-L.shellHalfX - 0.026 * S, -0.122 * S, -0.004 * S]
    ], [0.012 * S, 0.011 * S, 0.009 * S, 0.008 * S, 0.009 * S], 16, 8, {
        profile: 'strap', aspect: 0.32, normalHint: [-1, 0, 0]
    }), 0.14);
    const clipMesh = markNamedPart(makeMesh('knife_pocket_clip', clipGeo, matSteel));
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S],
        [L.rBolt * 0.72, 0.0075 * S], [0, 0.008 * S]
    ], 12);
    const boltCoords = [
        [0.122 * S, -0.014 * S],
        [-0.142 * S, -0.012 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        boltCoords.forEach(([by, bz], idx) => {
            const bolt = makeMesh(`handle_screw_${side}_${idx}`, boltGeo, matSteel);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sgn * (L.shellHalfX + 0.002 * S), by, bz);
            animGroup.add(bolt);
        });
    }
    boltGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_ck_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.body;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F5F8';
        for (let i = 0; i <= 10; i++) {
            const tx = 28 + i * ((w - 56) / 10);
            const th = i % 5 === 0 ? 32 : 18;
            ctx2d.fillRect(tx - 2, 16, 4, th);
        }
        ctx2d.fillStyle = pal.body;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'bottom';
        ctx2d.fillText('PRO-18', 26, h - 18, w * 0.52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('LOCK', w - 24, h - 20, w * 0.34);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.20 });
    mountSurfaceDecal('knife_ruler_decal', shellL, badgeMat, [0.024 * S, 0.088 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0.022 * S, 0.015 * S],
        rollDeg: 90,
        parent: animGroup
    });

    // Layer 5: Optional braided wrist lanyard (skinned chain <= 0.14m)
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 14);
        const lanyardRing = markNamedPart(makeMesh('knife_lanyard_ring', ringGeo, matSteel));
        lanyardRing.position.set(0, L.tailBotY - 0.012 * S, -0.008 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.tailBotY - 0.024 * S, -0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard_strap', [
            [0, 0, 0],
            [0.008 * S, -0.058 * S, -0.010 * S],
            [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.009 * S, 0.012 * S, 0.008 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = makeLatheProfile([
            [0, -0.012 * S], [0.010 * S, -0.010 * S], [0.013 * S, 0],
            [0.010 * S, 0.010 * S], [0, 0.012 * S]
        ], 12);
        const beadMesh = makeMesh('knife_lanyard_bead', beadGeo, matBody);
        beadMesh.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(beadMesh);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeSlideOffset, [0, L.bladeLen, -bHalf + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_craft_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}