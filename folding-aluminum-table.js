// Asset: folding_aluminum_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Bi-fold slatted anodized aluminum table with articulated folding U-legs, sliding under-tray, and clamp LED lamp.
export const meta = {
    id: 'folding_aluminum_table',
    name: 'Folding Aluminum Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['folding_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'folding', 'aluminum', 'furniture', 'utility', 'portable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_silver', options: ['anodized_silver', 'tactical_charcoal', 'expedition_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.36, min: 1.06, max: 1.66, step: 0.15 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full', options: ['full', 'tray_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Utility Table', values: { colorway: 'anodized_silver', accentColor: '', widthSpan: 1.36, accessoryKit: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Table', values: { colorway: 'anodized_silver', accentColor: '', widthSpan: 1.06, accessoryKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Charcoal Workbench', values: { colorway: 'tactical_charcoal', accentColor: '', widthSpan: 1.66, accessoryKit: 'full', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Task Station', values: { colorway: 'tactical_charcoal', accentColor: '#FF9E2C', widthSpan: 1.51, accessoryKit: 'full', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Olive Tray Edition', values: { colorway: 'expedition_olive', accentColor: '#00E5FF', widthSpan: 1.36, accessoryKit: 'tray_only', openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['folding_camp_chair', 'portable_led_lantern', 'aluminum_storage_crate', 'collapsible_gear_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_silver', 'tactical_charcoal', 'expedition_olive'], 'anodized_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.06, 1.66, 1.36);
    const accessoryKit = pick(options.accessoryKit, ['full', 'tray_only', 'minimal'], 'full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        anodized_silver: { deck: '#C6D0DA', frame: '#99A5B2', hardware: '#DCE4EC', rubber: '#2B3038', tray: '#4B5563', accent: '#E07A2F', glow: '#FFF2C6' },
        tactical_charcoal: { deck: '#48505C', frame: '#323842', hardware: '#B8C4D0', rubber: '#1F2329', tray: '#2F3640', accent: '#FF9E2C', glow: '#FF9E2C' },
        expedition_olive: { deck: '#6D7A63', frame: '#4E5847', hardware: '#C8D0C4', rubber: '#262B24', tray: '#444E3E', accent: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasUnderTray = accessoryKit !== 'minimal';
    const hasClampLamp = accessoryKit === 'full';
    const tableH = 0.74 * S;
    const frameH = 0.048 * S;
    const frameBotY = tableH - frameH;
    const legMountY = frameBotY + 0.008 * S;
    const legUpperH = legMountY * 0.56;

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 0.70 * S,
        tableH,
        frameH,
        frameBotY,
        frameBorder: 0.036 * S,
        recessDepth: 0.018 * S,
        legMountX: widthSpan * S * 0.5 - 0.14 * S,
        legMountY,
        legSpanZ: 0.255 * S,
        legUpperH,
        legLowerH: legMountY - legUpperH + 0.007 * S,
        rLegUp: 0.016 * S,
        rLegLow: 0.0125 * S,
        rFoot: 0.018 * S,
        rBrace: 0.0085 * S,
        rRivet: 0.0065 * S,
        trayW: 0.42 * S,
        trayH: 0.068 * S,
        trayD: 0.46 * S,
        trayStroke: 0.28 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        hasUnderTray: hasUnderTray ? 1 : 0,
        hasClampLamp: hasClampLamp ? 1 : 0
    });

    const matDeck = makeMat('mat_alu_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_alu_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matTray = makeMat('mat_utility_tray', 'cloth_accent', {
        color: pal.tray, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'woven_basket'
    });
    const matAccent = makeMat('mat_latch_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.08
    });
    const matLampGlow = makeMat('mat_lamp_lens', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_spec_badge', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(18, 22, 18, h - 44);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AL-6061 T6 // FOLDING', 52, h * 0.36, w - 76);
        ctx.fillStyle = '#A8B5C4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MAX LOAD 120 KG · LOCK BEFORE USE', 52, h * 0.72, w - 76);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alu_deck) matByName.mat_alu_deck.color.set(p.deck);
        if (matByName.mat_alu_frame) matByName.mat_alu_frame.color.set(p.frame);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.hardware);
        if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
        if (matByName.mat_utility_tray) matByName.mat_utility_tray.color.set(p.tray);
        if (matByName.mat_latch_accent) matByName.mat_latch_accent.color.set(p.accent);
        if (matByName.mat_lamp_lens) {
            matByName.mat_lamp_lens.color.set(g);
            setDayEmissive(matByName.mat_lamp_lens, g, 0.22);
            setNightEmissive(matByName.mat_lamp_lens, g, 1.55);
        }
    });

    // Primary: Recessed bi-fold aluminum perimeter frame + slatted top deck
    const topFrame = markNamedPart(makeMesh(
        'table_perimeter_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.frameH, L.tableD, L.frameBorder, L.recessDepth, 0.008 * S, { upAxis: '+y' })),
        matFrame
    ));
    topFrame.position.set(0, L.tableH - L.frameH * 0.5, 0);
    animGroup.add(topFrame);

    const innerW = L.tableW - L.frameBorder * 2 - 0.012 * S;
    const innerD = L.tableD - L.frameBorder * 2 - 0.012 * S;
    const halfSlatW = (innerW - 0.012 * S) * 0.5;
    const slatCount = 5;
    const slatGap = 0.008 * S;
    const slatD = (innerD - slatGap * (slatCount - 1)) / slatCount;
    const slatH = 0.015 * S;
    const slatY = L.tableH - L.recessDepth + slatH * 0.5 + 0.001 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(halfSlatW, slatH, slatD, 0.004 * S, 2, L.smoothness));

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (halfSlatW * 0.5 + 0.006 * S);
        for (let i = 0; i < slatCount; i++) {
            const sz = -innerD * 0.5 + slatD * 0.5 + i * (slatD + slatGap);
            const slat = makeMesh(`table_slat_${sideTag}_${i + 1}`, slatGeo, matDeck);
            slat.position.set(sx, slatY, sz);
            animGroup.add(slat);
        }
    }
    slatGeo.dispose();

    // Center bi-fold seam strip & rear hinge knuckles (-Z)
    const centerStrip = makeMesh('table_center_seam_bar', makeRoundedBox(0.012 * S, 0.014 * S, L.tableD - 0.04 * S, 0.003 * S, 1, 2.5), matHardware);
    centerStrip.position.set(0, L.frameBotY + 0.010 * S, 0);
    animGroup.add(centerStrip);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const kn = makeMesh(`table_bifold_hinge_${tag}`, hingeGeo, matHardware);
        kn.position.set(0, L.frameBotY + 0.014 * S, sz * (L.tableD * 0.5 + 0.004 * S));
        animGroup.add(kn);
    }
    hingeGeo.dispose();

    // 4 Polymer corner bumper guards + 1.5x hex rivets
    const bumperGeo = makeRoundedBox(0.064 * S, L.frameH + 0.008 * S, 0.064 * S, 0.014 * S, 2, 2.3);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.024 * S);
            const bz = sz * (L.tableD * 0.5 - 0.024 * S);
            const bumper = makeMesh(`table_corner_bumper_${tag}`, bumperGeo, matRubber);
            bumper.position.set(bx, L.tableH - L.frameH * 0.5, bz);
            const rivet = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matHardware);
            rivet.position.set(bx, L.tableH + 0.005 * S, bz);
            animGroup.add(bumper, rivet);
        }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();

    // Front apron carry handle (+Z, offset to +X) & riveted spec decal (-X)
    const handleX = L.tableW * 0.16;
    const handleZ = L.tableD * 0.5;
    const handleY = L.tableH - L.frameH * 0.5;
    const handleBar = markNamedPart(makeMesh('table_carry_handle', makeRoundedBox(0.16 * S, 0.018 * S, 0.022 * S, 0.007 * S, 2, 2.3), matRubber));
    handleBar.position.set(handleX, handleY, handleZ + 0.026 * S);
    animGroup.add(handleBar);
    const brkGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const brk = makeMesh(`table_handle_bracket_${sx > 0 ? 'l' : 'r'}`, brkGeo, matHardware);
        brk.position.set(handleX + sx * 0.064 * S, handleY, handleZ + 0.012 * S);
        animGroup.add(brk);
    }
    brkGeo.dispose();

    mountSurfaceDecal('table_spec_badge_decal', topFrame, matBadge, [0.18 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-L.tableW * 0.24, 0], offsetMode: 'meters', conformToSurface: 'auto'
    });

    // Rear (-Z) utility bar & under-table longitudinal spine rails + locking lever_pivot
    const rearRail = makeMesh('table_rear_utility_bar', makeRoundedBox(L.tableW * 0.52, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
    rearRail.position.set(0, L.tableH - L.frameH * 0.5, -L.tableD * 0.5 - 0.008 * S);
    animGroup.add(rearRail);

    const spineGeo = makeRoundedBox(L.legMountX * 2 + 0.08 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const spine = makeMesh(`table_under_spine_${sz > 0 ? 'f' : 'b'}`, spineGeo, matFrame);
        spine.position.set(0, L.frameBotY - 0.006 * S, sz * (L.legSpanZ - 0.03 * S));
        animGroup.add(spine);
    }
    spineGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.frameBotY - 0.008 * S, -L.tableD * 0.5 + 0.05 * S], {
        role: 'lock_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.58, 0, 0] });
    const leverArm = makeMesh('table_lock_lever_arm', makeRoundedBox(0.032 * S, 0.016 * S, 0.072 * S, 0.005 * S, 2, 2.4), matAccent);
    leverArm.position.set(0, -0.006 * S, -0.030 * S);
    leverOff.add(leverArm);

    // Articulated folding U-leg frames (left +X, right -X) with telescoping collars & rubber feet
    const legUpGeo = makeLatheProfile([[0, -L.legUpperH], [L.rLegUp, -L.legUpperH], [L.rLegUp, 0], [0, 0]], 10);
    const legLowGeo = makeLatheProfile([[0, -L.legLowerH], [L.rLegLow, -L.legLowerH], [L.rLegLow, 0], [0, 0]], 10);
    const collarGeo = makeLatheProfile([[0, 0], [L.rLegUp * 1.32, 0], [L.rLegUp * 1.36, 0.016 * S], [L.rLegUp * 1.24, 0.044 * S], [0, 0.044 * S]], 10);
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 1.18, 0], [L.rFoot * 1.06, 0.012 * S], [L.rFoot * 0.92, 0.032 * S], [0, 0.032 * S]], 10);
    const trunnionGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5);
    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 6);

    const legPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legMountX;

        for (const sz of [-1, 1]) {
            const trun = makeMesh(`table_leg_trunnion_${tag}_${sz > 0 ? 'f' : 'b'}`, trunnionGeo, matHardware);
            trun.position.set(lx, L.frameBotY - 0.008 * S, sz * L.legSpanZ);
            animGroup.add(trun);
        }

        const legPivot = markNamedPart(mountPivotAtLocal(`leg_frame_${tag}_pivot`, animGroup, [lx, L.legMountY, 0], {
            role: 'folding_leg', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }, defaultOpenRatio: 0
        }));
        legPivots[tag] = legPivot;

        const topBar = makeMesh(`table_leg_topbar_${tag}`, makeRoundedBox(0.028 * S, 0.026 * S, L.legSpanZ * 2 + 0.03 * S, 0.006 * S, 2, 2.5), matFrame);
        topBar.position.set(0, -0.012 * S, 0);
        legPivot.add(topBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * L.legSpanZ;

            const upLeg = makeMesh(`table_leg_up_${tag}_${zTag}`, legUpGeo, matFrame);
            upLeg.position.set(0, -0.010 * S, lz);
            const collar = makeMesh(`table_leg_collar_${tag}_${zTag}`, collarGeo, matRubber);
            collar.position.set(0, -L.legUpperH - 0.016 * S, lz);
            const pin = makeMesh(`table_leg_pin_${tag}_${zTag}`, pinGeo, matAccent);
            pin.rotation.z = Math.PI * 0.5;
            pin.position.set(sgn * (L.rLegUp * 1.25), -L.legUpperH + 0.008 * S, lz);
            const lowLeg = makeMesh(`table_leg_low_${tag}_${zTag}`, legLowGeo, matHardware);
            lowLeg.position.set(0, -L.legUpperH + 0.025 * S, lz);
            const foot = makeMesh(`table_foot_${tag}_${zTag}`, footGeo, matRubber);
            foot.position.set(0, -L.legMountY, lz);

            legPivot.add(upLeg, collar, pin, lowLeg, foot);
            makeStrutBetween(
                `table_leg_brace_${tag}_${zTag}`,
                [0, -L.legUpperH + 0.04 * S, lz],
                [0, -0.016 * S, sz * (L.legSpanZ * 0.28)],
                L.rBrace, matHardware, { parent: legPivot, embed: 0.014 * S }
            );
        }

        makeStrutBetween(
            `table_leg_stretcher_${tag}`,
            [0, -L.legUpperH + 0.01 * S, -L.legSpanZ],
            [0, -L.legUpperH + 0.01 * S, L.legSpanZ],
            0.011 * S, matFrame, { parent: legPivot, embed: 0.015 * S }
        );
    }
    legUpGeo.dispose();
    legLowGeo.dispose();
    collarGeo.dispose();
    footGeo.dispose();
    trunnionGeo.dispose();
    pinGeo.dispose();

    // Optional sliding under-table recessed utility tray (prismatic_slide)
    let drawerOff = null;
    if (hasUnderTray) {
        const trayY = L.frameBotY - L.trayH * 0.5 - 0.018 * S;
        const railGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.trayD + 0.04 * S, 0.004 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`table_tray_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matHardware);
            rail.position.set(sx * (L.trayW * 0.5 + 0.012 * S), L.frameBotY - 0.010 * S, 0.02 * S);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, trayY, L.tableD * 0.5 - 0.08 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
        }));
        drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

        const trayBox = markNamedPart(makeMesh(
            'table_utility_tray',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }),
            matTray
        ));
        trayBox.position.set(0, 0, -L.trayD * 0.5);
        const trayDivider = makeMesh('table_tray_divider', makeRoundedBox(0.010 * S, L.trayH * 0.62, L.trayD - 0.04 * S, 0.003 * S, 1, 2.5), matFrame);
        trayDivider.position.set(-L.trayW * 0.14, -0.004 * S, -L.trayD * 0.5);
        const trayPull = makeMesh('table_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.4)), matAccent);
        trayPull.position.set(0, 0, 0.012 * S);
        drawerOff.add(trayBox, trayDivider, trayPull);
    }

    // Optional clamp-on articulated LED task lamp (hero asymmetry + localized nightMode glow)
    if (hasClampLamp) {
        const cx = L.tableW * 0.5 - 0.16 * S;
        const cz = -L.tableD * 0.5 + 0.02 * S;
        const clampJaw = markNamedPart(makeMesh('table_lamp_clamp', makeRoundedBox(0.056 * S, L.frameH + 0.032 * S, 0.068 * S, 0.008 * S, 2, 2.4), matRubber));
        clampJaw.position.set(cx, L.tableH - L.frameH * 0.5, cz);
        const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 10);
        const clampKnob = makeMesh('table_lamp_knob', knobGeo, matAccent);
        clampKnob.position.set(cx, L.frameBotY - 0.034 * S, cz);
        knobGeo.dispose();
        animGroup.add(clampJaw, clampKnob);

        const poleTop = [cx, L.tableH + 0.34 * S, cz - 0.01 * S];
        const headPos = [cx - 0.12 * S, L.tableH + 0.42 * S, cz + 0.14 * S];
        makeStrutBetween('table_lamp_mast', [cx, L.tableH + 0.01 * S, cz], poleTop, 0.010 * S, matHardware, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('table_lamp_boom', poleTop, headPos, 0.0085 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

        const jointCap = makeMesh('table_lamp_knuckle', new THREE.SphereGeometry(0.016 * S, 8, 6), matRubber);
        jointCap.position.set(poleTop[0], poleTop[1], poleTop[2]);
        const lampHead = markNamedPart(makeMesh('table_lamp_head', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.022 * S, 0.048 * S, 0.007 * S, 2, 2.4)), matFrame));
        lampHead.position.set(headPos[0], headPos[1], headPos[2]);
        lampHead.rotation.set(0.22, -0.28, 0.08);
        const lampLens = makeMesh('table_lamp_led_bar', makeRoundedBox(0.18 * S, 0.008 * S, 0.028 * S, 0.003 * S, 1, 2.6), matLampGlow, false);
        lampLens.position.set(0, -0.011 * S, 0);
        lampHead.add(lampLens);
        animGroup.add(jointCap, lampHead);
    }

    // Standard ergonomic furniture & hinge_mechanism sockets
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-L.tableW * 0.24, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.30, L.tableH, L.tableD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerOff) {
        addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.trayD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else {
        addSocket('interior_socket', animGroup, [0, L.frameBotY - 0.04 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    // Analytical colliders (3 boxes: tabletop + 2 folding leg assemblies)
    addAutoCollider(topFrame, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legPivots.l, { name: 'col_leg_frame_l', type: 'box', parentNode: legPivots.l, layer: 'prop' });
    addAutoCollider(legPivots.r, { name: 'col_leg_frame_r', type: 'box', parentNode: legPivots.r, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}