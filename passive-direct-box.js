// Asset: passive_direct_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Passive Transformer-Isolated Direct Injection (DI) Box with Bookend Shell & Articulated Pad Toggle
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only | Forward: +Z

export const meta = {
    id: 'passive_direct_box',
    name: 'Passive Direct Box',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_interface', 'toggle_switch', 'stage_stackable'],
    sceneTags: ['audio', 'di_box', 'music_stage', 'studio', 'pro_audio', 'electronics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stage_green', options: ['stage_green', 'studio_cobalt', 'stealth_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelCount: { type: 'number', group: 'proportion', default: 1, min: 1, max: 2, step: 1 },
        hasProtectiveBumper: { type: 'boolean', group: 'structure', default: true },
        padActive: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stage Mono DI', values: { colorway: 'stage_green', accentColor: '', channelCount: 1, hasProtectiveBumper: true, padActive: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Barebones Mini DI', values: { colorway: 'stealth_noir', accentColor: '', channelCount: 1, hasProtectiveBumper: false, padActive: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Stereo Rack DI', values: { colorway: 'studio_cobalt', accentColor: '', channelCount: 2, hasProtectiveBumper: true, padActive: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Dark Stage Active', values: { colorway: 'stage_green', accentColor: '#00E5FF', channelCount: 1, hasProtectiveBumper: true, padActive: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slim Stereo Studio', values: { colorway: 'studio_cobalt', accentColor: '#FF9E2C', channelCount: 2, hasProtectiveBumper: false, padActive: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_floor_monitor', 'condenser_studio_mic', 'analog_mixing_console', 'coiled_xlr_cable_reel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stage_green', 'studio_cobalt', 'stealth_noir'], 'stage_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelCount = clampInt(options.channelCount, 1, 2, 1);
    const hasProtectiveBumper = options.hasProtectiveBumper !== undefined ? Boolean(options.hasProtectiveBumper) : true;
    const padActive = Boolean(options.padActive);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, channelCount, hasProtectiveBumper, padActive, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stage_green: { body: '#2D6E5E', chassis: '#2E343D', rubber: '#22262C', steel: '#BCC7D2', brass: '#D4A24C', switchCap: '#C93B4B', glow: '#39E68C' },
        studio_cobalt: { body: '#2B5EA8', chassis: '#313946', rubber: '#232830', steel: '#C4CFD9', brass: '#D4A24C', switchCap: '#E8832A', glow: '#00E5FF' },
        stealth_noir: { body: '#3B424D', chassis: '#252A32', rubber: '#1D2026', steel: '#B4C0CC', brass: '#D4A24C', switchCap: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stage_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isStereo = channelCount === 2;
    const L = strictLayout({
        S,
        channelCount,
        footH: 0.012 * S,
        rubberPadH: 0.014 * S,
        panH: 0.018 * S,
        bodyW: (isStereo ? 0.38 : 0.25) * S,
        bodyH: 0.112 * S,
        bodyD: 0.29 * S,
        bookendWall: 0.014 * S,
        bookendOverhang: 0.028 * S,
        bookendD: 0.346 * S,
        panelInsetD: 0.016 * S,
        jackPairSpan: 0.072 * S,
        chSpan: isStereo ? 0.165 * S : 0,
        rFoot: 0.024 * S,
        rJackNut: 0.016 * S,
        rJackBarrel: 0.011 * S,
        rXlrShell: 0.024 * S,
        rXlrPin: 0.0028 * S,
        rScrew: 0.0065 * S,
        rToggleBase: 0.011 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const baseStackY = L.footH + L.rubberPadH;
    const bodyBotY = baseStackY + L.panH - 0.006 * S;
    const bodyCenterY = bodyBotY + L.bodyH * 0.5;
    const bodyTopY = bodyBotY + L.bodyH;
    const bookendOuterW = L.bodyW + L.bookendWall * 2 + 0.004 * S;
    const bookendTopY = bodyTopY + L.bookendWall + 0.004 * S;
    const frontPanelZ = L.bodyD * 0.5;
    const rearPanelZ = -L.bodyD * 0.5;

    const matBody = makeMat('mat_di_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_di_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_di_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_di_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_di_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSwitch = makeMat('mat_di_switch', 'secondary_trim', {
        color: pal.switchCap, roughness: 0.30, metalness: 0.04
    });
    const matGlow = makeMat('mat_di_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stage_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_di_body) matByName.mat_di_body.color.set(p.body);
        if (matByName.mat_di_chassis) matByName.mat_di_chassis.color.set(p.chassis);
        if (matByName.mat_di_rubber) matByName.mat_di_rubber.color.set(p.rubber);
        if (matByName.mat_di_steel) matByName.mat_di_steel.color.set(p.steel);
        if (matByName.mat_di_brass) matByName.mat_di_brass.color.set(p.brass);
        if (matByName.mat_di_switch) matByName.mat_di_switch.color.set(p.switchCap);
        if (matByName.mat_di_glow) {
            matByName.mat_di_glow.color.set(g);
            setDayEmissive(matByName.mat_di_glow, g, 0.16);
            setNightEmissive(matByName.mat_di_glow, g, 1.45);
        }
    });

    // 1. Base Isolation Rubber Feet & Non-Slip Pad
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45],
        [L.rFoot * 0.94, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`di_rubber_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.36), 0, sz * (L.bodyD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rubberPad = markNamedPart(makeMesh(
        'di_base_rubber_pad',
        makeRoundedBox(L.bodyW + 0.012 * S, L.rubberPadH + 0.006 * S, L.bodyD + 0.012 * S, 0.006 * S, 2, 2.5),
        matRubber
    ));
    rubberPad.position.set(0, L.footH + L.rubberPadH * 0.5, 0);
    animGroup.add(rubberPad);

    const lowerPan = markNamedPart(makeMesh(
        'di_lower_chassis_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.panH + 0.008 * S, L.bodyD, 0.006 * S, 2, L.smoothness)),
        matChassis
    ));
    lowerPan.position.set(0, baseStackY + L.panH * 0.5, 0);
    animGroup.add(lowerPan);

    // 2. Main Inner Enclosure Core
    const mainCore = markNamedPart(makeMesh(
        'di_inner_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.bodyH, L.bodyD - 0.008 * S, 0.010 * S, 2, L.smoothness)),
        matChassis
    ));
    mainCore.position.set(0, bodyCenterY, 0);
    animGroup.add(mainCore);

    // 3. Signature Pro-Audio Outer "Bookend" Folded Steel Overhang Shell
    const halfBkW = bookendOuterW * 0.5;
    const bkInnerHalfW = halfBkW - L.bookendWall;
    const bkBotY = baseStackY + 0.004 * S;
    const bkInnerTopY = bookendTopY - L.bookendWall;
    const bookendPts = [
        [-halfBkW, bookendTopY],
        [halfBkW, bookendTopY],
        [halfBkW, bkBotY],
        [bkInnerHalfW, bkBotY],
        [bkInnerHalfW, bkInnerTopY],
        [-bkInnerHalfW, bkInnerTopY],
        [-bkInnerHalfW, bkBotY],
        [-halfBkW, bkBotY]
    ];
    const bookendGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bookendPts, L.bookendD, 0.003 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const bookendShell = markNamedPart(makeMesh('di_bookend_shell', bookendGeo, matBody));
    bookendShell.position.set(0, 0, 0);
    animGroup.add(bookendShell);

    // Side Recessed Grip/Vent Panels & Chassis Screws (+X / -X)
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew * 0.72, 0], [L.rScrew, 0.003 * S],
        [L.rScrew * 0.85, 0.0055 * S], [0, 0.006 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `di_side_recess_${tag}`,
            makeRecessedPanel(0.012 * S, L.bodyH * 0.52, L.bodyD * 0.62, 0.012 * S, 0.007 * S, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matChassis
        );
        sidePanel.position.set(sgn * (halfBkW + 0.002 * S), bodyCenterY, 0);
        animGroup.add(sidePanel);

        for (const sz of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const scr = makeMesh(`di_side_screw_${tag}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'd'}`, screwGeo, matSteel);
                scr.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                scr.position.set(sgn * (halfBkW + 0.002 * S), bodyCenterY + sy * (L.bodyH * 0.36), sz * (L.bookendD * 0.42));
                animGroup.add(scr);
            }
        }
    }

    // 4. Front Connector Bay (+Z) & Rear Balanced XLR Bay (-Z)
    const frontFace = markNamedPart(makeMesh(
        'di_front_faceplate',
        makeRecessedPanel(L.bodyW - 0.014 * S, L.bodyH - 0.014 * S, L.panelInsetD, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
        matChassis
    ));
    frontFace.position.set(0, bodyCenterY, frontPanelZ);
    animGroup.add(frontFace);

    const rearFace = markNamedPart(makeMesh(
        'di_rear_faceplate',
        makeRecessedPanel(L.bodyW - 0.014 * S, L.bodyH - 0.014 * S, L.panelInsetD, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
        matChassis
    ));
    rearFace.position.set(0, bodyCenterY, rearPanelZ);
    animGroup.add(rearFace);

    // Reusable Hardware Geometries (Watertight Annular & Solid Profiles)
    const jackNutGeo = makeLatheProfile([
        [L.rJackBarrel, 0], [L.rJackNut, 0], [L.rJackNut, 0.008 * S],
        [L.rJackNut * 0.88, 0.010 * S], [L.rJackBarrel, 0.010 * S], [L.rJackBarrel, 0]
    ], 6);
    const jackSleeveGeo = makeLatheProfile([
        [L.rJackBarrel * 0.58, 0], [L.rJackBarrel, 0], [L.rJackBarrel, 0.016 * S],
        [L.rJackBarrel * 0.88, 0.018 * S], [L.rJackBarrel * 0.58, 0.018 * S], [L.rJackBarrel * 0.58, 0]
    ], 12);
    const jackBoreGeo = makeLatheProfile([
        [0, 0], [L.rJackBarrel * 0.56, 0], [L.rJackBarrel * 0.56, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const xlrShellGeo = makeLatheProfile([
        [L.rXlrShell * 0.78, 0], [L.rXlrShell, 0], [L.rXlrShell, 0.022 * S],
        [L.rXlrShell * 0.92, 0.024 * S], [L.rXlrShell * 0.78, 0.024 * S], [L.rXlrShell * 0.78, 0]
    ], 14);
    const xlrCoreGeo = makeLatheProfile([
        [0, 0], [L.rXlrShell * 0.76, 0], [L.rXlrShell * 0.76, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const xlrPinGeo = makeLatheProfile([
        [0, 0], [L.rXlrPin, 0], [L.rXlrPin, 0.016 * S], [L.rXlrPin * 0.5, 0.019 * S], [0, 0.019 * S]
    ], 8);
    const toggleCollarGeo = makeLatheProfile([
        [0, 0], [L.rToggleBase, 0], [L.rToggleBase, 0.009 * S], [L.rToggleBase * 0.75, 0.012 * S], [0, 0.012 * S]
    ], 6);
    const toggleBatGeo = makeLatheProfile([
        [0, 0], [0.0032 * S, 0], [0.0048 * S, 0.018 * S], [0.0056 * S, 0.024 * S], [0.0032 * S, 0.027 * S], [0, 0.0275 * S]
    ], 10);
    const pushBtnGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.012 * S], [0.0072 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);

    const chOffsets = isStereo ? [-L.chSpan * 0.5, L.chSpan * 0.5] : [0];
    const jackY = bodyCenterY + 0.010 * S;
    const switchY = bodyCenterY - 0.022 * S;
    const xlrY = bodyCenterY + 0.004 * S;

    for (const [idx, cx] of chOffsets.entries()) {
        const chTag = `ch${idx + 1}`;

        // Front: 1/4" INPUT & THRU Jacks
        for (const [jIdx, jSide] of [-1, 1].entries()) {
            const jTag = jIdx === 0 ? 'in' : 'thru';
            const jx = cx + jSide * (L.jackPairSpan * 0.5);
            const jz = frontPanelZ + 0.001 * S;
            const nut = makeMesh(`di_jack_nut_${chTag}_${jTag}`, jackNutGeo, matSteel);
            nut.rotation.x = Math.PI * 0.5;
            nut.position.set(jx, jackY, jz);
            const sleeve = makeMesh(`di_jack_sleeve_${chTag}_${jTag}`, jackSleeveGeo, jIdx === 0 ? matBrass : matSteel);
            sleeve.rotation.x = Math.PI * 0.5;
            sleeve.position.set(jx, jackY, jz);
            const bore = makeMesh(`di_jack_bore_${chTag}_${jTag}`, jackBoreGeo, matRubber);
            bore.rotation.x = Math.PI * 0.5;
            bore.position.set(jx, jackY, jz);
            animGroup.add(nut, sleeve, bore);
        }

        // Front: Articulated -15dB PAD Toggle Lever (Zeroed Rest Pose + Offset Sink)
        const swX = cx - L.jackPairSpan * 0.38;
        const swZ = frontPanelZ + 0.001 * S;
        const swCollar = makeMesh(`di_pad_collar_${chTag}`, toggleCollarGeo, matSteel);
        swCollar.rotation.x = Math.PI * 0.5;
        swCollar.position.set(swX, switchY, swZ);
        animGroup.add(swCollar);

        const pivotName = idx === 0 ? 'lever_pivot' : `lever_${chTag}_pivot`;
        const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [swX, switchY, swZ + 0.008 * S], {
            role: 'toggle_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-34, 34] }, defaultOpenRatio: padActive ? 1 : 0
        }));
        const togglePitch = padActive ? -0.44 : 0.44;
        const leverOff = makeOffsetGroup(leverPivot, `${pivotName}_offset`, { rot: [togglePitch, 0, 0] });
        const leverBat = makeMesh(`di_pad_lever_bat_${chTag}`, toggleBatGeo, matSteel);
        leverBat.rotation.x = Math.PI * 0.5;
        leverOff.add(leverBat);

        // Front: Polarity / Merge Recessed Tactile Button + Localized Indicator Pip
        const btnX = cx + L.jackPairSpan * 0.42;
        const btnGuard = makeMesh(`di_btn_guard_${chTag}`, toggleCollarGeo, matChassis);
        btnGuard.rotation.x = Math.PI * 0.5;
        btnGuard.position.set(btnX, switchY, swZ);
        const btnCap = makeMesh(`di_polarity_btn_${chTag}`, pushBtnGeo, matSwitch);
        btnCap.rotation.x = Math.PI * 0.5;
        btnCap.position.set(btnX, switchY, swZ + 0.002 * S);
        const ledPip = makeMesh(`di_status_pip_${chTag}`, makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        ledPip.position.set(cx, switchY, frontPanelZ + 0.005 * S);
        animGroup.add(btnGuard, btnCap, ledPip);

        // Rear: 3-Pin Male Balanced XLR Output + Ground Lift Switch
        const xlrX = cx - 0.022 * S;
        const xlrZ = rearPanelZ - 0.001 * S;
        const xlrFlange = markNamedPart(makeMesh(
            `di_xlr_flange_${chTag}`,
            makeRoundedBox(L.rXlrShell * 2.55, L.rXlrShell * 2.55, 0.008 * S, 0.006 * S, 2, 2.5),
            matSteel
        ));
        xlrFlange.position.set(xlrX, xlrY, xlrZ - 0.002 * S);
        const xlrShell = makeMesh(`di_xlr_shell_${chTag}`, xlrShellGeo, matSteel);
        xlrShell.rotation.x = -Math.PI * 0.5;
        xlrShell.position.set(xlrX, xlrY, xlrZ);
        const xlrCore = makeMesh(`di_xlr_core_${chTag}`, xlrCoreGeo, matRubber);
        xlrCore.rotation.x = -Math.PI * 0.5;
        xlrCore.position.set(xlrX, xlrY, xlrZ);
        animGroup.add(xlrFlange, xlrShell, xlrCore);

        const pinOffsets = [[-0.0085 * S, 0.005 * S], [0.0085 * S, 0.005 * S], [0, -0.0085 * S]];
        for (const [pIdx, pOff] of pinOffsets.entries()) {
            const pin = makeMesh(`di_xlr_pin_${chTag}_${pIdx + 1}`, xlrPinGeo, matBrass);
            pin.rotation.x = -Math.PI * 0.5;
            pin.position.set(xlrX + pOff[0], xlrY + pOff[1], xlrZ - 0.005 * S);
            animGroup.add(pin);
        }

        // Rear Ground Lift Button
        const gndX = cx + 0.044 * S;
        const gndGuard = makeMesh(`di_gnd_guard_${chTag}`, toggleCollarGeo, matChassis);
        gndGuard.rotation.x = -Math.PI * 0.5;
        gndGuard.position.set(gndX, xlrY - 0.004 * S, xlrZ);
        const gndBtn = makeMesh(`di_gnd_lift_btn_${chTag}`, pushBtnGeo, matSwitch);
        gndBtn.rotation.x = -Math.PI * 0.5;
        gndBtn.position.set(gndX, xlrY - 0.004 * S, xlrZ - 0.002 * S);
        animGroup.add(gndGuard, gndBtn);
    }

    jackNutGeo.dispose(); jackSleeveGeo.dispose(); jackBoreGeo.dispose();
    xlrShellGeo.dispose(); xlrCoreGeo.dispose(); xlrPinGeo.dispose();
    toggleCollarGeo.dispose(); toggleBatGeo.dispose(); pushBtnGeo.dispose();

    // 5. Top Deck Transformer Shield Badge, Corner Screws & Stage Glow Tape
    const badgeW = L.bodyW * 0.72;
    const badgeD = 0.036 * S;
    const badgePlate = markNamedPart(makeMesh(
        'di_top_spec_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(badgeW, 0.008 * S, badgeD, 0.003 * S, 1, 2.5)),
        matSteel
    ));
    badgePlate.position.set(0, bookendTopY + 0.005 * S, -L.bookendD * 0.34);
    animGroup.add(badgePlate);

    const glowStrip = makeMesh(
        'di_stage_glow_strip',
        makeRoundedBox(L.bodyW * 0.58, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.4),
        matGlow,
        false
    );
    glowStrip.position.set(0, bookendTopY + 0.004 * S, L.bookendD * 0.39);
    animGroup.add(glowStrip);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topScrew = makeMesh(`di_top_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matSteel);
            topScrew.position.set(sx * (halfBkW - 0.026 * S), bookendTopY + 0.002 * S, sz * (L.bookendD * 0.43));
            animGroup.add(topScrew);
        }
    }
    screwGeo.dispose();

    // 6. Optional Heavy-Duty Stage Bumper Guards & Cable Tie-Down Bar (Structure Knob)
    if (hasProtectiveBumper) {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bumper = makeMesh(
                    `di_corner_bumper_${tag}`,
                    makeRoundedBox(0.026 * S, L.bodyH + L.bookendWall + 0.014 * S, 0.028 * S, 0.009 * S, 2, 2.4),
                    matRubber
                );
                bumper.position.set(sx * (halfBkW + 0.006 * S), bodyCenterY + 0.004 * S, sz * (L.bookendD * 0.5 - 0.010 * S));
                animGroup.add(bumper);
            }
        }

        const handleSpan = L.bodyW * 0.38;
        const handleY = bookendTopY + 0.026 * S;
        const handleZ = -L.bookendD * 0.16;
        const handlePts = [
            [-handleSpan * 0.5, bookendTopY - 0.004 * S, handleZ],
            [-handleSpan * 0.44, handleY, handleZ],
            [handleSpan * 0.44, handleY, handleZ],
            [handleSpan * 0.5, bookendTopY - 0.004 * S, handleZ]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 14, 8, {
            profile: 'strap', aspect: 1.35, widthHint: [0, 0, 1]
        });
        const handleBar = markNamedPart(makeMesh('di_top_guard_handle', handleGeo, matChassis));
        animGroup.add(handleBar);
    }

    // 7. Crisp Silkscreen Canvas Decals (Top Block Diagram, Front & Rear Panel Labels)
    const topDecalMat = makeCanvasDecal('mat_di_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(245, 248, 250, 0.88)';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isStereo ? 'PD-2 STEREO DI' : 'PD-1 PASSIVE DI', w * 0.5, 92, w - 80);

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TRANSFORMER ISOLATED · ZERO POWER', w * 0.5, 134, w - 84);

        // Signal Flow Diagram
        ctx.strokeStyle = '#F4F7FA';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(76, 256); ctx.lineTo(156, 256);
        ctx.moveTo(356, 256); ctx.lineTo(436, 256);
        ctx.stroke();

        // Transformer Coils Symbol
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(158, 204, 196, 104);
        ctx.beginPath();
        ctx.moveTo(250, 214); ctx.lineTo(250, 298);
        ctx.moveTo(262, 214); ctx.lineTo(262, 298);
        ctx.stroke();

        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('IN 140kΩ', 112, 240, 110);
        ctx.fillText('MU-METAL', 256, 338, 210);
        ctx.fillText('XLR 150Ω', 400, 240, 110);

        ctx.fillStyle = 'rgba(244, 247, 250, 0.78)';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('1/4" INPUT / THRU   •   -15dB PAD   •   GND LIFT', w * 0.5, 444, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('di_top_silkscreen', bookendShell, topDecalMat, [L.bodyW * 0.84, L.bodyD * 0.62], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.012 * S], conformToSurface: 'auto'
    });

    const frontDecalMat = makeCanvasDecal('mat_di_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(isStereo ? 'CH 1 IN/THRU      CH 2 IN/THRU' : 'INPUT          THRU', w * 0.5, 58, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('-15dB PAD       POLARITY', w * 0.5, 224, w - 40);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('di_front_silkscreen', frontFace, frontDecalMat, [L.bodyW * 0.82, L.bodyH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearDecalMat = makeCanvasDecal('mat_di_rear_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BALANCED XLR OUT   ·   GND LIFT', w * 0.5, 58, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('PIN 1 GND  |  PIN 2 HOT  |  PIN 3 COLD', w * 0.5, 222, w - 40);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('di_rear_silkscreen', rearFace, rearDecalMat, [L.bodyW * 0.82, L.bodyH * 0.72], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Standard Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, bookendTopY + (hasProtectiveBumper ? 0.032 * S : 0.008 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [chOffsets[0] - L.jackPairSpan * 0.5, jackY, frontPanelZ + 0.018 * S], [0, 0, 0], {
        accepts: ['pipe_port', 'prop_small']
    });
    addSocket('slot_2', animGroup, [chOffsets[0] - 0.022 * S, xlrY, rearPanelZ - 0.024 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_di_box_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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