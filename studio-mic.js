// Asset: studio_mic | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Broadcast Studio Condenser Microphone with Articulated Boom, Shock Mount & Pop Filter
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'studio_mic',
    name: 'Studio Condenser Microphone',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_recording', 'articulated_boom', 'tiltable_capsule', 'on_air_indicator'],
    sceneTags: ['microphone', 'studio', 'podcast', 'creator', 'broadcast', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'studio_silver', 'podcast_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gold Broadcast',
            values: { colorway: 'obsidian_gold', accentColor: '', boomReach: 1.0, hasPopFilter: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Silver Desk Mic',
            values: { colorway: 'studio_silver', accentColor: '', boomReach: 0.75, hasPopFilter: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Crimson Podcast Rig',
            values: { colorway: 'podcast_crimson', accentColor: '', boomReach: 1.30, hasPopFilter: true, tiltAmount: 0.6, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Late Night On-Air Live',
            values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', boomReach: 1.05, hasPopFilter: true, tiltAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Broadcast Arm',
            values: { colorway: 'studio_silver', accentColor: '#00E5FF', boomReach: 1.15, hasPopFilter: false, tiltAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['studio_headphones', 'audio_mixer_console', 'ring_light_stand', 'creator_studio_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'studio_silver', 'podcast_crimson'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.75, 1.30, 1.0);
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasPopFilter, tiltAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: { body: '#2B3038', arm: '#383F4B', trim: '#D4A24C', grille: '#4A5260', rubber: '#1F2329', cloth: '#262A32', glow: '#FF3B6B' },
        studio_silver: { body: '#B8C4D0', arm: '#525964', trim: '#DCE4EC', grille: '#8D99A8', rubber: '#282D35', cloth: '#303640', glow: '#00E5FF' },
        podcast_crimson: { body: '#313640', arm: '#242830', trim: '#C93B4B', grille: '#5A6270', rubber: '#1C2026', cloth: '#252932', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomReach,
        hasPopFilter,
        rBase: 0.118 * S,
        baseH: 0.038 * S,
        riserZ: -0.044 * S,
        riserH: 0.088 * S,
        riserTopY: 0.122 * S,
        rRiser: 0.022 * S,
        boomLowerLen: 0.215 * boomReach * S,
        boomUpperLen: 0.225 * boomReach * S,
        elbowY: 0.198 * boomReach * S,
        elbowZ: -0.072 * boomReach * S,
        tipY: 0.095 * boomReach * S,
        tipZ: 0.198 * boomReach * S,
        rShockOut: 0.056 * S,
        rShockIn: 0.033 * S,
        rMic: 0.028 * S,
        rGrille: 0.030 * S,
        shockCenterY: 0.084 * S,
        micBotY: 0.018 * S,
        micSplitY: 0.138 * S,
        micTopY: 0.228 * S,
        rPop: 0.052 * S,
        popCenterY: 0.184 * S,
        popCenterZ: 0.086 * S,
        vuW: 0.068 * S,
        vuH: 0.022 * S,
        badgeW: 0.022 * S,
        badgeH: 0.026 * S
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
        weathering: roleProfile.weatheringPreset
    });
    const matArm = makeMat('mat_mic_arm', 'secondary_trim', {
        color: pal.arm, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mic_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_pop_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matVuDecal = makeCanvasDecal('dec_mic_vu', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4454';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        const bars = 12;
        const padX = 28;
        const barW = (w - padX * 2) / bars;
        for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i < 7 ? '#34D399' : (i < 10 ? '#FBBF24' : '#F43F5E');
            const bh = h * (0.34 + (i % 3) * 0.04);
            ctx.fillRect(padX + i * barW + 4, h * 0.52 - bh * 0.5, barW - 8, bh);
        }
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ON AIR  -12dB', 28, h - 18, w - 56);
    }, {
        width: 512, height: 192, roughness: 0.18, metalness: 0.05,
        transparent: false,
        dayEmissive: '#223344', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('dec_mic_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1A1F28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.22, Math.PI * 0.2, Math.PI * 0.8, true);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-87', w * 0.5, h * 0.84, w - 32);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_arm) matByName.mat_mic_arm.color.set(p.arm);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.28);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
    });

    // ---- 1. Weighted Desktop Base, Front Control Console & Rear I/O Bay ----
    const baseRubberGeo = makeLatheProfile([
        [0, 0], [L.rBase * 1.01, 0], [L.rBase * 1.02, 0.008 * S], [L.rBase * 0.96, 0.011 * S], [0, 0.011 * S]
    ], 16);
    const baseRubber = makeMesh('base_rubber_ring', baseRubberGeo, matRubber);
    baseRubberGeo.dispose();

    const basePlinthGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rBase, 0.006 * S], [L.rBase, L.baseH * 0.55],
        [L.rBase * 0.93, L.baseH * 0.88], [L.rBase * 0.84, L.baseH], [0, L.baseH]
    ], 16);
    const basePlinth = markNamedPart(makeMesh('base_cast_plinth', basePlinthGeo, matBody));
    basePlinthGeo.dispose();

    const baseTrimGeo = makeLatheProfile([
        [0, L.baseH * 0.72], [L.rBase * 0.955, L.baseH * 0.72],
        [L.rBase * 0.945, L.baseH * 0.82], [0, L.baseH * 0.82]
    ], 16);
    const baseTrim = makeMesh('base_trim_collar', baseTrimGeo, matTrim);
    baseTrimGeo.dispose();

    const frontConsole = markNamedPart(makeMesh(
        'base_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.032 * S, 0.044 * S, 0.006 * S, 2, 2.5)),
        matArm
    ));
    frontConsole.position.set(0, L.baseH * 0.72, L.rBase * 0.72);
    frontConsole.rotation.x = -0.32;

    const gainKnobGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.011 * S, 0.017 * S], [0, 0.017 * S]
    ], 12);
    const gainKnob = markNamedPart(makeMesh('base_gain_knob', gainKnobGeo, matTrim));
    gainKnob.position.set(0.064 * S, L.baseH - 0.002 * S, L.rBase * 0.36);
    gainKnobGeo.dispose();

    const muteBtn = makeMesh('base_mute_btn', makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5), matRubber);
    muteBtn.position.set(-0.062 * S, L.baseH + 0.003 * S, L.rBase * 0.36);
    const muteLed = makeMesh('base_mute_led', makeRoundedBox(0.014 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.4), matGlow, false);
    muteLed.position.set(-0.062 * S, L.baseH + 0.008 * S, L.rBase * 0.36 + 0.006 * S);

    const rearIoBay = markNamedPart(makeMesh(
        'base_rear_io_bay',
        makeRecessedPanel(0.072 * S, 0.026 * S, 0.020 * S, 0.006 * S, 0.009 * S, 0.003 * S),
        matArm
    ));
    rearIoBay.rotation.y = Math.PI;
    rearIoBay.position.set(0, L.baseH * 0.56, -L.rBase * 0.88);

    const xlrPortGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 10);
    const xlrPort = makeMesh('base_xlr_port', xlrPortGeo, matTrim);
    xlrPort.rotation.x = -Math.PI * 0.5;
    xlrPort.position.set(-0.014 * S, L.baseH * 0.56, -L.rBase * 0.90);
    xlrPortGeo.dispose();

    const usbcPort = makeMesh('base_usbc_port', makeRoundedBox(0.014 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), matTrim);
    usbcPort.position.set(0.016 * S, L.baseH * 0.56, -L.rBase * 0.92);

    const baseCableGeo = makeTaperedTube([
        [-0.014 * S, L.baseH * 0.56, -L.rBase * 0.93],
        [-0.018 * S, L.baseH * 0.42, -L.rBase * 1.18],
        [0.012 * S, 0.014 * S, -L.rBase * 1.24]
    ], [0.0055 * S, 0.0045 * S, 0.0045 * S], 10, 8);
    const baseCable = makeMesh('base_cable_tail', baseCableGeo, matRubber);
    baseCableGeo.dispose();

    const riserGeo = makeLatheProfile([
        [0, 0], [L.rRiser * 1.38, 0], [L.rRiser * 1.32, 0.016 * S],
        [L.rRiser * 0.95, 0.024 * S], [L.rRiser * 0.88, L.riserH - 0.014 * S],
        [L.rRiser * 1.15, L.riserH], [0, L.riserH]
    ], 14);
    const riserTurret = markNamedPart(makeMesh('base_riser_turret', riserGeo, matArm));
    riserTurret.position.set(0, L.baseH - 0.006 * S, L.riserZ);
    riserGeo.dispose();

    animGroup.add(
        baseRubber, basePlinth, baseTrim, frontConsole, gainKnob, muteBtn, muteLed,
        rearIoBay, xlrPort, usbcPort, baseCable, riserTurret
    );
    mountSurfaceDecal('dec_vu_meter', frontConsole, matVuDecal, [L.vuW, L.vuH], {
        face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto'
    });

    // ---- 2. Lower Articulated Scissor Boom Arm ----
    const boomLowerPivot = markNamedPart(mountPivotAtLocal('boom_lower_pivot', animGroup, [0, L.riserTopY, L.riserZ], {
        role: 'boom_swivel', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-180, 180] }
    }));
    const boomLowerOff = makeOffsetGroup(boomLowerPivot, 'boom_lower_offset', { rot: [tiltAmount * 0.16, 0, 0] });

    const lowerHub = makeMesh('boom_lower_hub', makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.009 * S, 2, 2.5), matArm);
    boomLowerOff.add(lowerHub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `boom_lower_rail_${tag}`,
            [sgn * 0.012 * S, 0.004 * S, 0.006 * S],
            [sgn * 0.012 * S, L.elbowY, L.elbowZ + 0.006 * S],
            0.0065 * S, matArm, { parent: boomLowerOff, embed: 0.010 * S }
        );
    }
    makeStrutBetween(
        'boom_lower_spring',
        [0, 0.014 * S, -0.014 * S],
        [0, L.elbowY - 0.012 * S, L.elbowZ - 0.014 * S],
        0.0075 * S, matTrim, { parent: boomLowerOff, embed: 0.010 * S }
    );

    const elbowKnuckle = markNamedPart(makeMesh('boom_elbow_knuckle', makeRoundedBox(0.042 * S, 0.034 * S, 0.036 * S, 0.010 * S, 2, 2.5), matArm));
    elbowKnuckle.position.set(0, L.elbowY, L.elbowZ);
    const elbowScrewGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 10);
    const elbowScrew = makeMesh('boom_elbow_screw', elbowScrewGeo, matTrim);
    elbowScrew.rotation.z = -Math.PI * 0.5;
    elbowScrew.position.set(0.020 * S, L.elbowY, L.elbowZ);
    elbowScrewGeo.dispose();
    boomLowerOff.add(elbowKnuckle, elbowScrew);

    // ---- 3. Upper Articulated Boom Arm & Cable Routing ----
    const boomUpperPivot = markNamedPart(mountPivotAtLocal('boom_upper_pivot', boomLowerOff, [0, L.elbowY, L.elbowZ], {
        role: 'boom_elbow', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const boomUpperOff = makeOffsetGroup(boomUpperPivot, 'boom_upper_offset', { rot: [-tiltAmount * 0.26, 0, 0] });

    makeStrutBetween(
        'boom_upper_arm',
        [0, 0, 0],
        [0, L.tipY, L.tipZ],
        [0.0115 * S, 0.0095 * S], matArm, { parent: boomUpperOff, embed: 0.012 * S, radialSeg: 10 }
    );

    const upperCableGeo = makeTaperedTube([
        [0.014 * S, -0.012 * S, 0.012 * S],
        [0.016 * S, L.tipY * 0.48 - 0.014 * S, L.tipZ * 0.50],
        [0.012 * S, L.tipY - 0.012 * S, L.tipZ - 0.010 * S]
    ], 0.0042 * S, 12, 8);
    const upperCable = makeMesh('boom_upper_cable', upperCableGeo, matRubber);
    upperCableGeo.dispose();

    const cableClip = makeMesh('boom_cable_clip', makeRoundedBox(0.032 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4), matTrim);
    cableClip.position.set(0.004 * S, L.tipY * 0.50 - 0.006 * S, L.tipZ * 0.50);

    const tipKnuckle = markNamedPart(makeMesh('boom_tip_knuckle', makeRoundedBox(0.034 * S, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.5), matArm));
    tipKnuckle.position.set(0, L.tipY, L.tipZ);
    const tipScrewGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.010 * S, 0.013 * S], [0, 0.013 * S]], 10);
    const tipScrew = makeMesh('boom_tip_screw', tipScrewGeo, matTrim);
    tipScrew.rotation.z = Math.PI * 0.5;
    tipScrew.position.set(-0.016 * S, L.tipY, L.tipZ);
    tipScrewGeo.dispose();
    boomUpperOff.add(upperCable, cableClip, tipKnuckle, tipScrew);

    // ---- 4. Mic Yoke, Spider Shock Mount & Condenser Capsule ----
    const micYokePivot = markNamedPart(mountPivotAtLocal('mic_yoke_pivot', boomUpperOff, [0, L.tipY, L.tipZ], {
        role: 'mic_tilt', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'z'], limitsDeg: { x: [-55, 55], z: [-30, 30] }
    }));
    const micYokeOff = makeOffsetGroup(micYokePivot, 'mic_yoke_offset', { rot: [tiltAmount * 0.20, 0, 0] });

    const yokeW = L.rShockOut + 0.012 * S;
    const yokeStemGeo = makeLatheProfile([[0, -0.008 * S], [0.012 * S, -0.008 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const yokeStem = makeMesh('mic_yoke_stem', yokeStemGeo, matTrim);
    yokeStemGeo.dispose();

    const yokeUFrameGeo = makeTaperedTube([
        [-yokeW, L.shockCenterY, 0],
        [-yokeW, 0.028 * S, 0],
        [-yokeW * 0.55, 0.016 * S, 0],
        [0, 0.014 * S, 0],
        [yokeW * 0.55, 0.016 * S, 0],
        [yokeW, 0.028 * S, 0],
        [yokeW, L.shockCenterY, 0]
    ], 0.0068 * S, 18, 8);
    const yokeUFrame = markNamedPart(makeMesh('mic_yoke_u_frame', yokeUFrameGeo, matArm));
    yokeUFrameGeo.dispose();
    micYokeOff.add(yokeStem, yokeUFrame);

    const screwKnobGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knob = makeMesh(`mic_yoke_screw_${tag}`, screwKnobGeo, matTrim);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sgn * (yokeW + 0.002 * S), L.shockCenterY, 0);
        micYokeOff.add(knob);
    }
    screwKnobGeo.dispose();

    const shockOuterRing = markNamedPart(makeMesh('shock_outer_ring', new THREE.TorusGeometry(L.rShockOut, 0.0065 * S, 8, 24), matArm));
    shockOuterRing.rotation.x = Math.PI * 0.5;
    shockOuterRing.position.set(0, L.shockCenterY, 0);

    const shockInnerCollar = makeMesh('shock_inner_collar', new THREE.TorusGeometry(L.rShockIn, 0.0055 * S, 8, 20), matTrim);
    shockInnerCollar.rotation.x = Math.PI * 0.5;
    shockInnerCollar.position.set(0, L.shockCenterY, 0);
    micYokeOff.add(shockOuterRing, shockInnerCollar);

    const bandAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of bandAngles.entries()) {
        const c = Math.cos(ang), s = Math.sin(ang);
        makeStrutBetween(
            `shock_band_${idx + 1}`,
            [c * L.rShockOut, L.shockCenterY + 0.005 * S, s * L.rShockOut],
            [c * L.rShockIn, L.shockCenterY - 0.004 * S, s * L.rShockIn],
            0.0026 * S, matRubber, { parent: micYokeOff, embed: 0.006 * S, radialSeg: 6 }
        );
    }

    // Condenser Microphone Body & Multi-Layer Grille Headbasket
    const micBodyGeo = makeLatheProfile([
        [0, L.micBotY],
        [L.rMic * 0.72, L.micBotY],
        [L.rMic * 0.92, L.micBotY + 0.012 * S],
        [L.rMic, L.micBotY + 0.026 * S],
        [L.rMic, L.micSplitY - 0.006 * S],
        [L.rMic * 1.04, L.micSplitY],
        [0, L.micSplitY]
    ], 16);
    const micBody = markNamedPart(makeMesh('mic_lower_body', micBodyGeo, matBody));
    micBodyGeo.dispose();

    const onAirRingGeo = makeLatheProfile([
        [0, L.micSplitY - 0.002 * S],
        [L.rMic * 1.055, L.micSplitY - 0.002 * S],
        [L.rMic * 1.055, L.micSplitY + 0.008 * S],
        [0, L.micSplitY + 0.008 * S]
    ], 16);
    const onAirRing = markNamedPart(makeMesh('mic_on_air_ring', onAirRingGeo, matGlow, false));
    onAirRingGeo.dispose();

    const grilleCollarGeo = makeLatheProfile([
        [0, L.micSplitY + 0.007 * S],
        [L.rGrille * 1.05, L.micSplitY + 0.007 * S],
        [L.rGrille * 1.05, L.micSplitY + 0.016 * S],
        [0, L.micSplitY + 0.016 * S]
    ], 16);
    const grilleCollar = makeMesh('mic_grille_collar', grilleCollarGeo, matTrim);
    grilleCollarGeo.dispose();

    const grilleDomeGeo = makeLatheProfile([
        [0, L.micSplitY + 0.014 * S],
        [L.rGrille, L.micSplitY + 0.014 * S],
        [L.rGrille, L.micTopY - 0.024 * S],
        [L.rGrille * 0.90, L.micTopY - 0.011 * S],
        [L.rGrille * 0.65, L.micTopY - 0.003 * S],
        [0, L.micTopY]
    ], 16);
    const grilleDome = markNamedPart(makeMesh('mic_grille_dome', grilleDomeGeo, matGrille));
    grilleDomeGeo.dispose();

    const grilleCrownGeo = makeLatheProfile([
        [0, L.micTopY - 0.004 * S],
        [L.rGrille * 0.42, L.micTopY - 0.004 * S],
        [L.rGrille * 0.36, L.micTopY + 0.003 * S],
        [0, L.micTopY + 0.004 * S]
    ], 12);
    const grilleCrown = makeMesh('mic_grille_crown', grilleCrownGeo, matTrim);
    grilleCrownGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ribGeo = makeTaperedTube([
            [sgn * (L.rGrille + 0.001 * S), L.micSplitY + 0.014 * S, 0],
            [sgn * (L.rGrille + 0.001 * S), L.micTopY - 0.022 * S, 0],
            [sgn * L.rGrille * 0.72, L.micTopY - 0.005 * S, 0],
            [0, L.micTopY + 0.001 * S, 0]
        ], 0.0036 * S, 10, 6);
        const rib = makeMesh(`mic_grille_rib_${tag}`, ribGeo, matTrim);
        ribGeo.dispose();
        micYokeOff.add(rib);
    }

    const badgePlate = makeMesh(
        'mic_front_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.badgeW + 0.004 * S, L.badgeH + 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.5)),
        matTrim
    );
    badgePlate.position.set(0, L.micSplitY - 0.026 * S, L.rMic - 0.001 * S);

    const rearSwitchBay = makeMesh(
        'mic_rear_switch_bay',
        makeRecessedPanel(0.024 * S, 0.028 * S, 0.009 * S, 0.004 * S, 0.004 * S, 0.0015 * S),
        matArm
    );
    rearSwitchBay.rotation.y = Math.PI;
    rearSwitchBay.position.set(0, L.micSplitY - 0.026 * S, -(L.rMic - 0.001 * S));

    const switchPad = makeMesh('mic_switch_pad', makeRoundedBox(0.008 * S, 0.005 * S, 0.006 * S, 0.001 * S, 1, 2.4), matTrim);
    switchPad.position.set(0, L.micSplitY - 0.020 * S, -(L.rMic + 0.003 * S));
    const switchHpf = makeMesh('mic_switch_hpf', makeRoundedBox(0.008 * S, 0.005 * S, 0.006 * S, 0.001 * S, 1, 2.4), matTrim);
    switchHpf.position.set(0, L.micSplitY - 0.032 * S, -(L.rMic + 0.003 * S));

    const xlrBootGeo = makeLatheProfile([
        [0, L.micBotY - 0.026 * S], [0.007 * S, L.micBotY - 0.026 * S],
        [0.011 * S, L.micBotY - 0.010 * S], [0.012 * S, L.micBotY + 0.004 * S], [0, L.micBotY + 0.004 * S]
    ], 10);
    const xlrBoot = makeMesh('mic_xlr_boot', xlrBootGeo, matRubber);
    xlrBootGeo.dispose();

    const micCableGeo = makeTaperedTube([
        [0, L.micBotY - 0.024 * S, 0],
        [0.006 * S, L.micBotY - 0.044 * S, -0.016 * S],
        [0.010 * S, -0.008 * S, -0.024 * S]
    ], 0.0042 * S, 10, 8);
    const micCable = makeMesh('mic_xlr_cable', micCableGeo, matRubber);
    micCableGeo.dispose();

    micYokeOff.add(
        micBody, onAirRing, grilleCollar, grilleDome, grilleCrown,
        badgePlate, rearSwitchBay, switchPad, switchHpf, xlrBoot, micCable
    );
    mountSurfaceDecal('dec_mic_badge', badgePlate, matBadgeDecal, [L.badgeW, L.badgeH], {
        face: '+z', surfaceOffset: 0.0028, conformToSurface: 'auto'
    });

    // ---- 5. Optional Gooseneck Pop Filter (Structure Knob) ----
    if (L.hasPopFilter) {
        const popClamp = markNamedPart(makeMesh('pop_clamp_body', makeRoundedBox(0.028 * S, 0.020 * S, 0.028 * S, 0.005 * S, 1, 2.5), matArm));
        popClamp.position.set(0, 0.014 * S, 0.008 * S);

        const popScrewGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.008 * S, 0.011 * S], [0, 0.011 * S]], 8);
        const popScrew = makeMesh('pop_clamp_screw', popScrewGeo, matTrim);
        popScrew.rotation.x = Math.PI * 0.5;
        popScrew.position.set(0, 0.014 * S, 0.020 * S);
        popScrewGeo.dispose();

        const gooseneckGeo = makeTaperedTube([
            [0.010 * S, 0.014 * S, 0.016 * S],
            [0.056 * S, 0.068 * S, 0.062 * S],
            [0.044 * S, 0.148 * S, 0.088 * S],
            [0.008 * S, L.popCenterY - L.rPop + 0.006 * S, L.popCenterZ]
        ], 0.0044 * S, 16, 8);
        const gooseneck = makeMesh('pop_gooseneck', gooseneckGeo, matRubber);
        gooseneckGeo.dispose();

        const popFrame = markNamedPart(makeMesh('pop_ring_frame', new THREE.TorusGeometry(L.rPop, 0.0052 * S, 8, 24), matArm));
        popFrame.position.set(0, L.popCenterY, L.popCenterZ);

        const popMeshGeo = new THREE.CylinderGeometry(L.rPop - 0.003 * S, L.rPop - 0.003 * S, 0.0032 * S, 20);
        const popNylon = makeMesh('pop_nylon_mesh', popMeshGeo, matCloth);
        popNylon.rotation.x = Math.PI * 0.5;
        popNylon.position.set(0, L.popCenterY, L.popCenterZ);
        popMeshGeo.dispose();

        micYokeOff.add(popClamp, popScrew, gooseneck, popFrame, popNylon);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('slot_1', animGroup, [0, L.baseH, L.rBase * 0.35], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', micYokeOff, [0, L.micTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [-0.014 * S, L.baseH * 0.56, -L.rBase], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(basePlinth, { name: 'col_mic_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boomUpperOff, { name: 'col_mic_boom', type: 'box', parentNode: boomUpperOff, layer: 'mechanism' });
    addAutoCollider(micYokeOff, { name: 'col_mic_capsule', type: 'capsule', parentNode: micYokeOff, layer: 'prop' });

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