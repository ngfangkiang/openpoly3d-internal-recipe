// Asset: elevated_drum_deck | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'elevated_drum_deck',
    name: 'Elevated Drum Deck',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_stage_riser', 'drum_performance_deck', 'openable_cable_hatch', 'sliding_roadcase_drawer'],
    sceneTags: ['music_stage', 'drum_riser', 'stage_deck', 'concert', 'drums', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arena_obsidian', options: ['arena_obsidian', 'crimson_tour', 'neon_synth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 2.30, min: 1.95, max: 2.65, step: 0.15 },
        hasDrumKit: { type: 'boolean', group: 'structure', default: true },
        hasRearTruss: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arena Tour Drum Deck', values: { colorway: 'arena_obsidian', accentColor: '', deckWidth: 2.30, hasDrumKit: true, hasRearTruss: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Bare Modular Riser', values: { colorway: 'arena_obsidian', accentColor: '', deckWidth: 1.95, hasDrumKit: false, hasRearTruss: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Crimson Stadium Rig', values: { colorway: 'crimson_tour', accentColor: '', deckWidth: 2.65, hasDrumKit: true, hasRearTruss: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Neon Encore Showtime', values: { colorway: 'neon_synth', accentColor: '#00E5FF', deckWidth: 2.45, hasDrumKit: true, hasRearTruss: true, openAmount: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Open Acoustic Stage', values: { colorway: 'crimson_tour', accentColor: '#FF9E2C', deckWidth: 2.10, hasDrumKit: true, hasRearTruss: false, openAmount: 0.3, nightMode: false } }
    },
    relatedAssets: ['stage_monitor_wedge', 'concert_lighting_truss', 'dj_mixer_booth', 'backstage_flight_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, lodSeg,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arena_obsidian', 'crimson_tour', 'neon_synth'], 'arena_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 1.95, 2.65, 2.30);
    const hasDrumKit = options.hasDrumKit !== undefined ? Boolean(options.hasDrumKit) : true;
    const hasRearTruss = options.hasRearTruss !== undefined ? Boolean(options.hasRearTruss) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasDrumKit, hasRearTruss, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arena_obsidian: { carpet: '#2A2F38', frame: '#3B424D', shell: '#2658A8', head: '#F2E7D3', brass: '#D4A24C', chrome: '#C2CDD8', rubber: '#1F2329', wood: '#B37D4B', glow: '#FF9E2C' },
        crimson_tour: { carpet: '#2D272A', frame: '#443B3E', shell: '#B8323F', head: '#F6EBD8', brass: '#DFB054', chrome: '#C8D0D8', rubber: '#221E20', wood: '#9C6B3F', glow: '#FF5E3A' },
        neon_synth: { carpet: '#222638', frame: '#333A52', shell: '#5F3DC4', head: '#EEF2FA', brass: '#D9AE5B', chrome: '#B8C6DA', rubber: '#191C28', wood: '#A87952', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arena_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        deckW: deckWidth,
        deckD: 1.72,
        deckH: 0.56,
        deckThick: 0.092,
        carpetH: 0.016,
        legH: 0.484,
        rLeg: 0.032,
        apronH: 0.28,
        drawerW: 0.62,
        drawerH: 0.24,
        drawerD: 0.58,
        drawerStroke: 0.36,
        hatchW: 0.38,
        hatchD: 0.24,
        hatchThick: 0.020,
        stepW: 0.42,
        stepD: 0.48,
        railH: 0.88,
        rKick: 0.28,
        kickDepth: 0.44,
        rSnare: 0.155,
        rTomL: 0.125,
        rTomR: 0.140,
        rFloorTom: 0.185,
        rCrash: 0.20,
        rRide: 0.225,
        rHiHat: 0.15,
        rThrone: 0.165,
        deckTopY: 0.572,
        hasDrumKit: hasDrumKit ? 1 : 0,
        hasRearTruss: hasRearTruss ? 1 : 0
    });

    const sm = roleProfile.smoothness || 2.45;
    const matCarpet = makeMat('mat_deck_carpet', 'primary_surface', { color: pal.carpet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matFrame = makeMat('mat_stage_frame', 'secondary_trim', { color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matChrome = makeMat('mat_chrome_hardware', 'metal_hardware', { color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_brass_cymbal', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matShell = makeMat('mat_drum_shell', 'cloth_accent', { color: pal.shell, roughness: 0.28, metalness: 0.14, clearcoat: 0.45, clearcoatRoughness: 0.16 });
    const matHead = makeMat('mat_drum_head', 'secondary_trim', { color: pal.head, roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matWood = makeMat('mat_wood_accent', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.02 });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matDecalKick = makeCanvasDecal('decal_kick_head', (ctx, w, h) => {
        ctx.fillStyle = pal.head;
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.strokeStyle = '#2A2F38';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.shell;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(cx + w * 0.18, cy + h * 0.16, w * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#1F242C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PULSE', cx, cy - 42, w * 0.72);
        ctx.fillStyle = pal.shell;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STAGE DECK 01', cx, cy + 16, w * 0.72);
    }, { size: 512, roughness: 0.62, metalness: 0.04, clipCircle: true });

    const matDecalPlaque = makeCanvasDecal('decal_stage_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 12;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DRUM DECK · A1', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX LOAD 1200 KG', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arena_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deck_carpet) matByName.mat_deck_carpet.color.set(p.carpet);
        if (matByName.mat_stage_frame) matByName.mat_stage_frame.color.set(p.frame);
        if (matByName.mat_drum_shell) matByName.mat_drum_shell.color.set(p.shell);
        if (matByName.mat_drum_head) matByName.mat_drum_head.color.set(p.head);
        if (matByName.mat_brass_cymbal) matByName.mat_brass_cymbal.color.set(p.brass);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.28);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
    });

    const deckBaseGroup = makeGroup('deck_base_assembly');
    animGroup.add(deckBaseGroup);

    const deckFrame = markNamedPart(makeMesh('deck_frame_outer', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.022, 2, sm)), matFrame));
    deckFrame.position.set(0, L.deckH - L.deckThick * 0.5, 0);
    deckBaseGroup.add(deckFrame);

    const deckCarpet = markNamedPart(makeMesh('deck_carpet_top', makeRoundedBox(L.deckW - 0.08, L.carpetH, L.deckD - 0.08, 0.006, 2, sm), matCarpet));
    deckCarpet.position.set(0, L.deckH + L.carpetH * 0.5 - 0.004, 0);
    deckBaseGroup.add(deckCarpet);

    const frontLed = markNamedPart(makeMesh('deck_led_bar_front', makeRoundedBox(L.deckW - 0.24, 0.020, 0.018, 0.006, 1, 2.5), matGlow, false));
    frontLed.position.set(0, L.deckH - L.deckThick * 0.5, L.deckD * 0.5 + 0.005);
    deckBaseGroup.add(frontLed);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bumper = makeMesh(`deck_corner_bumper_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.deckThick + 0.016, 0.11, 0.014, 2, sm)), matChrome);
            bumper.position.set(sx * (L.deckW * 0.5 - 0.045), L.deckH - L.deckThick * 0.5, sz * (L.deckD * 0.5 - 0.045));
            deckBaseGroup.add(bumper);
        }
    }

    const skirtY = L.deckH - L.deckThick - L.apronH * 0.5 + 0.008;
    const sideFrontW = (L.deckW - L.drawerW - 0.22) * 0.5;
    const frontSkirtL = markNamedPart(makeMesh('deck_front_skirt_l', makeRecessedPanel(sideFrontW, L.apronH, 0.042, 0.028, 0.018, 0.006, { upAxis: '+z' }), matFrame));
    frontSkirtL.position.set(L.drawerW * 0.5 + sideFrontW * 0.5 + 0.04, skirtY, L.deckD * 0.5 - 0.055);
    const frontSkirtR = markNamedPart(makeMesh('deck_front_skirt_r', makeRecessedPanel(sideFrontW, L.apronH, 0.042, 0.028, 0.018, 0.006, { upAxis: '+z' }), matFrame));
    frontSkirtR.position.set(-(L.drawerW * 0.5 + sideFrontW * 0.5 + 0.04), skirtY, L.deckD * 0.5 - 0.055);
    deckBaseGroup.add(frontSkirtL, frontSkirtR);

    const plaqueFrame = makeMesh('deck_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.27, 0.115, 0.016, 0.004, 1, 2.5)), matChrome);
    mountOnBounds(plaqueFrame, frontSkirtL, '+z', 0.002, [0, 0, 0], deckBaseGroup);
    mountSurfaceDecal('decal_stage_plaque_face', plaqueFrame, matDecalPlaque, [0.24, 0.095], { face: '+z', surfaceOffset: 0.0045 });

    const sideSkirtL = makeMesh('deck_side_skirt_l', makeRecessedPanel(0.042, L.apronH, L.deckD - 0.24, 0.028, 0.018, 0.006, { upAxis: '+x' }), matFrame);
    sideSkirtL.position.set(L.deckW * 0.5 - 0.055, skirtY, 0);
    const sideSkirtR = makeMesh('deck_side_skirt_r', makeRecessedPanel(0.042, L.apronH, L.deckD - 0.24, 0.028, 0.018, 0.006, { upAxis: '-x' }), matFrame);
    sideSkirtR.position.set(-L.deckW * 0.5 + 0.055, skirtY, 0);
    const rearPanel = markNamedPart(makeMesh('deck_rear_service_panel', makeRecessedPanel(L.deckW - 0.24, L.apronH, 0.046, 0.030, 0.020, 0.006, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, skirtY, -L.deckD * 0.5 + 0.055);
    const rearCableTray = makeMesh('deck_rear_cable_channel', makeRecessedPanel(L.deckW * 0.52, 0.095, 0.11, 0.014, 0.072, 0.005, { upAxis: '+y' }), matRubber);
    rearCableTray.position.set(0, skirtY - 0.06, -L.deckD * 0.5 + 0.12);
    deckBaseGroup.add(sideSkirtL, sideSkirtR, rearPanel, rearCableTray);

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.38, 0], [L.rLeg * 1.38, 0.034], [L.rLeg * 0.92, 0.042],
        [L.rLeg * 0.92, L.legH * 0.55], [L.rLeg * 1.12, L.legH * 0.56],
        [L.rLeg * 1.12, L.legH], [0, L.legH]
    ], lodSeg(12, 8));
    const footPadGeo = makeLatheProfile([[0, 0], [L.rLeg * 1.52, 0], [L.rLeg * 1.44, 0.026], [0, 0.026]], lodSeg(12, 8));
    const legXs = [-(L.deckW * 0.5 - 0.10), 0, L.deckW * 0.5 - 0.10];
    const legZs = [-(L.deckD * 0.5 - 0.10), L.deckD * 0.5 - 0.10];
    for (const [ix, lx] of legXs.entries()) {
        for (const [iz, lz] of legZs.entries()) {
            const leg = makeMesh(`deck_leg_${ix}_${iz}`, legGeo, matChrome);
            leg.position.set(lx, 0, lz);
            const pad = makeMesh(`deck_foot_pad_${ix}_${iz}`, footPadGeo, matRubber);
            pad.position.set(lx, 0, lz);
            deckBaseGroup.add(leg, pad);
        }
    }
    legGeo.dispose();
    footPadGeo.dispose();

    for (const sx of [-1, 1]) {
        const lx = sx * (L.deckW * 0.5 - 0.10);
        makeStrutBetween(`deck_xbrace_side_a_${sx > 0 ? 'l' : 'r'}`, [lx, 0.10, legZs[0]], [lx, L.deckH - L.deckThick - 0.04, legZs[1]], 0.015, matChrome, { parent: deckBaseGroup, embed: 0.016 });
        makeStrutBetween(`deck_xbrace_side_b_${sx > 0 ? 'l' : 'r'}`, [lx, 0.10, legZs[1]], [lx, L.deckH - L.deckThick - 0.04, legZs[0]], 0.015, matChrome, { parent: deckBaseGroup, embed: 0.016 });
    }
    makeStrutBetween('deck_rear_cross_l', [legXs[0], 0.12, legZs[0]], [legXs[1], L.deckH - L.deckThick - 0.06, legZs[0]], 0.015, matChrome, { parent: deckBaseGroup, embed: 0.016 });
    makeStrutBetween('deck_rear_cross_r', [legXs[2], 0.12, legZs[0]], [legXs[1], L.deckH - L.deckThick - 0.06, legZs[0]], 0.015, matChrome, { parent: deckBaseGroup, embed: 0.016 });

    const drawerHousing = makeMesh('drawer_bay_housing', makeRecessedPanel(L.drawerW + 0.04, L.drawerH + 0.04, L.drawerD + 0.04, 0.020, L.drawerD, 0.005, { upAxis: '+z' }), matRubber);
    drawerHousing.position.set(0, skirtY, L.deckD * 0.5 - L.drawerD * 0.5 - 0.04);
    deckBaseGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_roadcase_pivot', animGroup, [0, skirtY, L.deckD * 0.5 - 0.05], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('roadcase_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022, L.drawerH * 0.78, 0.006, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('roadcase_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022, L.drawerH + 0.018, 0.026, 0.008, 2, sm)), matFrame);
    drawerFace.position.set(0, 0, 0.010);
    const drawerPull = makeMesh('roadcase_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.028, 0.006, 1, 2.5)), matChrome);
    drawerPull.position.set(0, 0.015, 0.030);
    drawerOff.add(drawerBox, drawerFace, drawerPull);
    for (const sx of [-1, 1]) {
        const latch = makeMesh(`roadcase_latch_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052, 0.052, 0.018, 0.005, 1, 2.4), matBrass);
        latch.position.set(sx * (L.drawerW * 0.36), 0.015, 0.026);
        drawerOff.add(latch);
    }
    const spareStickA = makeMesh('drawer_spare_stick_a', makeRoundedBox(0.32, 0.014, 0.014, 0.005, 1, 2.4), matWood);
    spareStickA.position.set(-0.06, -L.drawerH * 0.24, -L.drawerD * 0.36);
    spareStickA.rotation.y = 0.14;
    const spareStickB = makeMesh('drawer_spare_stick_b', makeRoundedBox(0.32, 0.014, 0.014, 0.005, 1, 2.4), matWood);
    spareStickB.position.set(-0.04, -L.drawerH * 0.24, -L.drawerD * 0.30);
    spareStickB.rotation.y = -0.08;
    const coiledCable = makeMesh('drawer_xlr_coil', makeTaperedTube([[0.12, -L.drawerH * 0.22, -L.drawerD * 0.62], [0.22, -L.drawerH * 0.22, -L.drawerD * 0.50], [0.14, -L.drawerH * 0.22, -L.drawerD * 0.38], [0.06, -L.drawerH * 0.22, -L.drawerD * 0.50]], 0.014, 16, 6, { closed: true }), matRubber);
    drawerOff.add(spareStickA, spareStickB, coiledCable);

    const hatchX = L.deckW * 0.34;
    const hatchZ = -L.deckD * 0.22;
    const stageBoxWell = markNamedPart(makeMesh('deck_stagebox_well', makeRecessedPanel(L.hatchW, 0.056, L.hatchD, 0.018, 0.042, 0.005, { upAxis: '+y' }), matRubber));
    stageBoxWell.position.set(hatchX, L.deckTopY - 0.018, hatchZ);
    deckBaseGroup.add(stageBoxWell);
    for (let i = 0; i < 4; i++) {
        const jack = makeMesh(`stagebox_xlr_jack_${i}`, makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.018], [0, 0.018]], 8), i === 0 ? matGlow : matChrome, i !== 0);
        jack.position.set(hatchX - 0.105 + i * 0.070, L.deckTopY - 0.032, hatchZ);
        deckBaseGroup.add(jack);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [hatchX, L.deckTopY + 0.010, hatchZ - L.hatchD * 0.5], {
        role: 'cable_hatch_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.42), 0, 0] });
    const hatchLid = markNamedPart(makeMesh('stagebox_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.012, L.hatchThick, L.hatchD + 0.012, 0.005, 1, 2.4)), matChrome));
    hatchLid.position.set(0, L.hatchThick * 0.5, L.hatchD * 0.5);
    const hatchTab = makeMesh('stagebox_hatch_tab', makeRoundedBox(0.08, 0.010, 0.028, 0.003, 1, 2.4), matBrass);
    hatchTab.position.set(0, L.hatchThick + 0.004, L.hatchD - 0.032);
    lidOff.add(hatchLid, hatchTab);

    const wedgeProfile = [[0, 0], [0.34, 0], [0.34, 0.08], [0.10, 0.25], [0, 0.23]];
    const wedgeGeo = makeBeveledExtrude(wedgeProfile, 0.46, 0.012, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const monGroup = makeGroup(`stage_monitor_${tag}`);
        monGroup.position.set(sx * (L.deckW * 0.37), L.deckTopY - 0.004, L.deckD * 0.33);
        monGroup.rotation.y = sx * -0.52;
        const monBody = markNamedPart(makeMesh(`monitor_wedge_${tag}`, wedgeGeo, matRubber));
        monBody.position.set(0, 0, -0.16);
        const monGrille = makeMesh(`monitor_grille_${tag}`, makeRecessedPanel(0.40, 0.21, 0.022, 0.018, 0.010, 0.004, { upAxis: '+z' }), matFrame);
        monGrille.position.set(0, 0.155, 0.055);
        monGrille.rotation.x = -0.64;
        const monLed = makeMesh(`monitor_led_${tag}`, makeRoundedBox(0.038, 0.014, 0.014, 0.004, 1, 2.4), matGlow, false);
        monLed.position.set(sx * 0.15, 0.06, 0.165);
        monGroup.add(monBody, monGrille, monLed);
        deckBaseGroup.add(monGroup);
    }
    wedgeGeo.dispose();

    const stepGroup = makeGroup('side_access_steps');
    const stepBaseX = -L.deckW * 0.5 - L.stepW * 0.5 + 0.010;
    const stepZ = -L.deckD * 0.16;
    const stepHeights = [L.deckH * 0.36, L.deckH * 0.70];
    const stepOffsets = [L.stepW * 0.42, 0];
    for (let i = 0; i < 2; i++) {
        const tread = makeMesh(`access_step_tread_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stepW * 0.56, 0.034, L.stepD, 0.008, 2, sm)), matFrame);
        tread.position.set(stepBaseX - stepOffsets[i], stepHeights[i], stepZ);
        const grip = makeMesh(`access_step_grip_${i}`, makeRoundedBox(L.stepW * 0.46, 0.010, L.stepD - 0.04, 0.004, 1, 2.4), matRubber);
        grip.position.set(stepBaseX - stepOffsets[i], stepHeights[i] + 0.018, stepZ);
        stepGroup.add(tread, grip);
    }
    for (const sz of [-1, 1]) {
        const zStr = stepZ + sz * (L.stepD * 0.44);
        makeStrutBetween(`step_stringer_${sz > 0 ? 'f' : 'b'}`, [stepBaseX - L.stepW * 0.55, 0.02, zStr], [-L.deckW * 0.5 + 0.04, L.deckH - 0.05, zStr], 0.018, matChrome, { parent: stepGroup, embed: 0.018 });
        const stepFoot = makeMesh(`step_foot_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.07, 0.024, 0.07, 0.006, 1, 2.4), matRubber);
        stepFoot.position.set(stepBaseX - L.stepW * 0.55, 0.012, zStr);
        stepGroup.add(stepFoot);
    }
    deckBaseGroup.add(stepGroup);

    let trussGroup = null;
    if (hasRearTruss) {
        trussGroup = makeGroup('rear_truss_assembly');
        animGroup.add(trussGroup);
        const railZ = -L.deckD * 0.5 + 0.065;
        const postXs = [-(L.deckW * 0.5 - 0.12), 0, L.deckW * 0.5 - 0.12];
        const postGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.035], [0.022, 0.045], [0.022, L.railH], [0.028, L.railH + 0.03], [0, L.railH + 0.03]], lodSeg(10, 8));
        for (const [idx, px] of postXs.entries()) {
            const post = markNamedPart(makeMesh(`rear_rail_post_${idx}`, postGeo, matChrome));
            post.position.set(px, L.deckTopY - 0.014, railZ);
            trussGroup.add(post);
        }
        postGeo.dispose();

        makeStrutBetween('rear_guardrail_top', [postXs[0], L.deckTopY + L.railH - 0.04, railZ], [postXs[2], L.deckTopY + L.railH - 0.04, railZ], 0.020, matChrome, { parent: trussGroup, embed: 0.020 });
        makeStrutBetween('rear_guardrail_mid', [postXs[0], L.deckTopY + L.railH * 0.50, railZ], [postXs[2], L.deckTopY + L.railH * 0.50, railZ], 0.015, matChrome, { parent: trussGroup, embed: 0.020 });
        makeStrutBetween('rear_guardrail_low', [postXs[0], L.deckTopY + 0.14, railZ], [postXs[2], L.deckTopY + 0.14, railZ], 0.014, matFrame, { parent: trussGroup, embed: 0.020 });

        const parCanGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.072, 0.11], [0.066, 0.135], [0, 0.135]], lodSeg(12, 8));
        const lensGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.058, 0.014], [0, 0.014]], lodSeg(12, 8));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * (L.deckW * 0.5 - 0.12);
            const yoke = makeMesh(`stage_par_yoke_${tag}`, makeRoundedBox(0.04, 0.10, 0.04, 0.008, 1, 2.4), matFrame);
            yoke.position.set(px, L.deckTopY + L.railH + 0.06, railZ);
            const parHost = makeGroup(`stage_par_head_${tag}`);
            parHost.position.set(px, L.deckTopY + L.railH + 0.11, railZ + 0.02);
            parHost.rotation.set(1.12, sx * -0.34, 0);
            const parBody = markNamedPart(makeMesh(`stage_par_can_${tag}`, parCanGeo, matFrame));
            parBody.position.set(0, -0.05, 0);
            const parLens = makeMesh(`stage_par_lens_${tag}`, lensGeo, matGlow, false);
            parLens.position.set(0, 0.082, 0);
            parHost.add(parBody, parLens);
            trussGroup.add(yoke, parHost);
        }
        parCanGeo.dispose();
        lensGeo.dispose();
    }

    let drumKitGroup = null;
    if (hasDrumKit) {
        drumKitGroup = makeGroup('hero_drum_kit');
        animGroup.add(drumKitGroup);
        const kitY = L.deckTopY - 0.004;
        const kickZ = 0.20;
        const kickCenterY = kitY + L.rKick + 0.016;

        const kickShellGeo = makeLatheProfile([
            [0, -L.kickDepth * 0.5], [L.rKick * 0.96, -L.kickDepth * 0.5],
            [L.rKick, -L.kickDepth * 0.46], [L.rKick, L.kickDepth * 0.46],
            [L.rKick * 0.96, L.kickDepth * 0.5], [0, L.kickDepth * 0.5]
        ], lodSeg(20, 12));
        const kickShell = markNamedPart(makeMesh('drum_kick_shell', kickShellGeo, matShell));
        kickShell.rotation.x = Math.PI * 0.5;
        kickShell.position.set(0, kickCenterY, kickZ);
        drumKitGroup.add(kickShell);
        kickShellGeo.dispose();

        const hoopGeo = makeLatheProfile([
            [L.rKick * 0.94, 0], [L.rKick * 1.05, 0],
            [L.rKick * 1.05, 0.036], [L.rKick * 0.94, 0.036], [L.rKick * 0.94, 0]
        ], lodSeg(20, 12));
        for (const sz of [-1, 1]) {
            const hoop = makeMesh(`drum_kick_hoop_${sz > 0 ? 'f' : 'b'}`, hoopGeo, matWood);
            hoop.rotation.x = Math.PI * 0.5;
            hoop.position.set(0, kickCenterY, kickZ + sz * (L.kickDepth * 0.46) - (sz > 0 ? 0.018 : 0.018));
            drumKitGroup.add(hoop);
        }
        hoopGeo.dispose();

        const circlePts = [];
        const cSegs = lodSeg(20, 12);
        for (let i = 0; i < cSegs; i++) {
            const a = (i / cSegs) * Math.PI * 2;
            circlePts.push([Math.cos(a) * L.rKick * 0.94, Math.sin(a) * L.rKick * 0.94]);
        }
        const frontHeadGeo = makeBeveledExtrude(circlePts, 0.014, 0.003, { axis: 'z', bevelSegments: 1 });
        const kickFrontHead = markNamedPart(makeMesh('drum_kick_front_head', frontHeadGeo, matHead));
        kickFrontHead.position.set(0, kickCenterY, kickZ + L.kickDepth * 0.5 + 0.002);
        drumKitGroup.add(kickFrontHead);
        frontHeadGeo.dispose();
        mountSurfaceDecal('decal_kick_front_graphic', kickFrontHead, matDecalKick, [L.rKick * 1.72, L.rKick * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

        for (const sx of [-1, 1]) {
            makeStrutBetween(`drum_kick_spur_${sx > 0 ? 'l' : 'r'}`, [sx * (L.rKick * 0.88), kickCenterY - 0.06, kickZ + 0.06], [sx * (L.rKick * 1.32), kitY + 0.006, kickZ + 0.14], 0.010, matChrome, { parent: drumKitGroup, embed: 0.014 });
        }

        const tomPostTopY = kickCenterY + L.rKick + 0.24;
        makeStrutBetween('drum_tom_mount_post', [0, kickCenterY + L.rKick - 0.02, kickZ], [0, tomPostTopY, kickZ - 0.02], 0.014, matChrome, { parent: drumKitGroup, embed: 0.020 });
        const tomConfigs = [
            { tag: 'l', x: -0.17, y: tomPostTopY + 0.02, z: kickZ - 0.06, r: L.rTomL, h: 0.19, rx: -0.42, rz: 0.14 },
            { tag: 'r', x: 0.18, y: tomPostTopY + 0.01, z: kickZ - 0.05, r: L.rTomR, h: 0.21, rx: -0.40, rz: -0.14 }
        ];
        for (const tc of tomConfigs) {
            makeStrutBetween(`drum_tom_arm_${tc.tag}`, [0, tomPostTopY - 0.02, kickZ - 0.02], [tc.x, tc.y, tc.z], 0.010, matChrome, { parent: drumKitGroup, embed: 0.016 });
            const tomGeo = makeLatheProfile([[0, -tc.h * 0.5], [tc.r, -tc.h * 0.5], [tc.r, tc.h * 0.5], [0, tc.h * 0.5]], lodSeg(16, 10));
            const tomRimGeo = makeLatheProfile([[tc.r * 0.94, 0], [tc.r * 1.06, 0], [tc.r * 1.06, 0.018], [tc.r * 0.94, 0.018], [tc.r * 0.94, 0]], lodSeg(16, 10));
            const tomHeadGeo = makeLatheProfile([[0, 0], [tc.r * 0.95, 0], [tc.r * 0.95, 0.010], [0, 0.010]], lodSeg(16, 10));
            const tGrp = makeGroup(`drum_rack_tom_${tc.tag}`);
            tGrp.position.set(tc.x, tc.y, tc.z);
            tGrp.rotation.set(tc.rx, 0, tc.rz);
            tGrp.add(makeMesh(`drum_tom_shell_${tc.tag}`, tomGeo, matShell));
            const rim = makeMesh(`drum_tom_rim_${tc.tag}`, tomRimGeo, matChrome);
            rim.position.y = tc.h * 0.5 - 0.008;
            const head = makeMesh(`drum_tom_head_${tc.tag}`, tomHeadGeo, matHead);
            head.position.y = tc.h * 0.5 - 0.002;
            tGrp.add(rim, head);
            drumKitGroup.add(tGrp);
            tomGeo.dispose(); tomRimGeo.dispose(); tomHeadGeo.dispose();
        }

        const ftX = 0.44, ftZ = -0.10, ftH = 0.34, ftY = kitY + 0.32;
        const ftGeo = makeLatheProfile([[0, -ftH * 0.5], [L.rFloorTom, -ftH * 0.5], [L.rFloorTom, ftH * 0.5], [0, ftH * 0.5]], lodSeg(16, 10));
        const ftHeadGeo = makeLatheProfile([[0, 0], [L.rFloorTom * 0.95, 0], [L.rFloorTom * 0.95, 0.010], [0, 0.010]], lodSeg(16, 10));
        const floorTom = markNamedPart(makeMesh('drum_floor_tom', ftGeo, matShell));
        floorTom.position.set(ftX, ftY, ftZ);
        const ftHead = makeMesh('drum_floor_tom_head', ftHeadGeo, matHead);
        ftHead.position.set(ftX, ftY + ftH * 0.5 - 0.002, ftZ);
        drumKitGroup.add(floorTom, ftHead);
        ftGeo.dispose(); ftHeadGeo.dispose();
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(`floor_tom_leg_${i}`, [ftX + Math.cos(ang) * L.rFloorTom * 0.92, ftY - 0.04, ftZ + Math.sin(ang) * L.rFloorTom * 0.92], [ftX + Math.cos(ang) * L.rFloorTom * 1.18, kitY + 0.004, ftZ + Math.sin(ang) * L.rFloorTom * 1.18], 0.008, matChrome, { parent: drumKitGroup, embed: 0.014 });
        }

        const snX = -0.30, snZ = -0.14, snY = kitY + 0.50;
        const snGeo = makeLatheProfile([[0, -0.065], [L.rSnare, -0.065], [L.rSnare, 0.065], [0, 0.065]], lodSeg(16, 10));
        const snHeadGeo = makeLatheProfile([[0, 0], [L.rSnare * 0.95, 0], [L.rSnare * 0.95, 0.010], [0, 0.010]], lodSeg(16, 10));
        const snareShell = markNamedPart(makeMesh('drum_snare_shell', snGeo, matChrome));
        snareShell.position.set(snX, snY, snZ);
        const snareHead = makeMesh('drum_snare_head', snHeadGeo, matHead);
        snareHead.position.set(snX, snY + 0.063, snZ);
        drumKitGroup.add(snareShell, snareHead);
        snGeo.dispose(); snHeadGeo.dispose();
        makeStrutBetween('snare_stand_post', [snX, kitY + 0.14, snZ], [snX, snY - 0.05, snZ], 0.012, matChrome, { parent: drumKitGroup, embed: 0.016 });
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.3;
            makeStrutBetween(`snare_stand_leg_${i}`, [snX, kitY + 0.16, snZ], [snX + Math.cos(ang) * 0.19, kitY + 0.004, snZ + Math.sin(ang) * 0.19], 0.008, matChrome, { parent: drumKitGroup, embed: 0.014 });
        }
        const stickL = makeMesh('drumstick_l', makeRoundedBox(0.30, 0.012, 0.012, 0.004, 1, 2.4), matWood);
        stickL.position.set(snX - 0.02, snY + 0.078, snZ + 0.02);
        stickL.rotation.y = 0.58;
        const stickR = makeMesh('drumstick_r', makeRoundedBox(0.30, 0.012, 0.012, 0.004, 1, 2.4), matWood);
        stickR.position.set(snX + 0.04, snY + 0.078, snZ - 0.02);
        stickR.rotation.y = -0.44;
        drumKitGroup.add(stickL, stickR);

        const cymbalSpecs = [
            { name: 'hihat', x: -0.54, z: -0.02, h: 0.74, r: L.rHiHat, tiltX: -0.06, tiltZ: 0.04, double: true },
            { name: 'crash', x: -0.46, z: 0.26, h: 1.04, r: L.rCrash, tiltX: -0.26, tiltZ: 0.16, double: false },
            { name: 'ride', x: 0.52, z: 0.18, h: 0.94, r: L.rRide, tiltX: -0.22, tiltZ: -0.18, double: false }
        ];
        for (const cs of cymbalSpecs) {
            makeStrutBetween(`stand_post_${cs.name}`, [cs.x, kitY + 0.14, cs.z], [cs.x, kitY + cs.h, cs.z], 0.010, matChrome, { parent: drumKitGroup, embed: 0.016 });
            for (let i = 0; i < 3; i++) {
                const ang = (i / 3) * Math.PI * 2 + 0.2;
                makeStrutBetween(`stand_leg_${cs.name}_${i}`, [cs.x, kitY + 0.18, cs.z], [cs.x + Math.cos(ang) * 0.20, kitY + 0.004, cs.z + Math.sin(ang) * 0.20], 0.008, matChrome, { parent: drumKitGroup, embed: 0.014 });
            }
            const cymGeo = makeLatheProfile([
                [0, 0], [cs.r, 0], [cs.r * 0.96, 0.008], [cs.r * 0.30, 0.022],
                [cs.r * 0.18, 0.042], [0, 0.044]
            ], lodSeg(18, 10));
            const cym = markNamedPart(makeMesh(`cymbal_${cs.name}`, cymGeo, matBrass));
            cym.position.set(cs.x, kitY + cs.h, cs.z);
            cym.rotation.set(cs.tiltX, 0, cs.tiltZ);
            drumKitGroup.add(cym);
            if (cs.double) {
                const cymBot = makeMesh(`cymbal_${cs.name}_bottom`, cymGeo, matBrass);
                cymBot.position.set(cs.x, kitY + cs.h - 0.018, cs.z);
                cymBot.rotation.set(Math.PI + cs.tiltX, 0, cs.tiltZ);
                drumKitGroup.add(cymBot);
            }
            cymGeo.dispose();
        }

        const thZ = -0.44, thH = 0.44;
        const throneCushionGeo = makeLatheProfile([
            [0, 0], [L.rThrone * 0.90, 0], [L.rThrone, 0.025],
            [L.rThrone, 0.085], [L.rThrone * 0.88, 0.105], [0, 0.108]
        ], lodSeg(16, 10));
        const throneSeat = markNamedPart(makeMesh('drummer_throne_seat', throneCushionGeo, matRubber));
        throneSeat.position.set(0, kitY + thH, thZ);
        drumKitGroup.add(throneSeat);
        throneCushionGeo.dispose();
        makeStrutBetween('throne_post', [0, kitY + 0.15, thZ], [0, kitY + thH + 0.02, thZ], 0.016, matChrome, { parent: drumKitGroup, embed: 0.018 });
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            makeStrutBetween(`throne_leg_${i}`, [0, kitY + 0.18, thZ], [Math.cos(ang) * 0.22, kitY + 0.004, thZ + Math.sin(ang) * 0.22], 0.011, matChrome, { parent: drumKitGroup, embed: 0.016 });
        }
    }

    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.deckTopY + 0.54, -0.44], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.hatchThick + 0.004, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckBaseGroup, { name: 'col_drum_deck_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (drumKitGroup) addAutoCollider(drumKitGroup, { name: 'col_drum_kit', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (trussGroup) addAutoCollider(trussGroup, { name: 'col_rear_truss', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}