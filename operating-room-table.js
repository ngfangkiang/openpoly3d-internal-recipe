// Asset: operating_room_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'operating_room_table',
    name: 'Operating Room Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surgical_table', 'articulated_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['operating_table', 'surgery', 'hospital', 'clinic', 'medical', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sterile_white', options: ['sterile_white', 'surgical_teal', 'trauma_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasSurgicalRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sterile Surgical Hero', values: { colorway: 'sterile_white', accentColor: '', tableLength: 1.96, hasSurgicalRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Table', values: { colorway: 'surgical_teal', accentColor: '', tableLength: 1.76, hasSurgicalRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Articulated Trauma OR', values: { colorway: 'trauma_slate', accentColor: '', tableLength: 2.16, hasSurgicalRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Standby Theatre', values: { colorway: 'sterile_white', accentColor: '#00E5FF', tableLength: 2.06, hasSurgicalRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Imaging Table', values: { colorway: 'surgical_teal', accentColor: '#3B8C5A', tableLength: 1.86, hasSurgicalRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['surgical_overhead_lamp', 'anesthesia_workstation_cart', 'vital_signs_monitor_stand', 'sterile_instrument_trolley'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sterile_white', 'surgical_teal', 'trauma_slate'], 'sterile_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.76, 2.16, 1.96);
    const hasSurgicalRig = options.hasSurgicalRig !== undefined ? Boolean(options.hasSurgicalRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasSurgicalRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sterile_white: { shell: '#EBF0F5', steel: '#B8C4D0', pad: '#2C3744', rubber: '#262B32', accent: '#1F9D8F', glow: '#00E5FF', fluid: '#9EE6FA' },
        surgical_teal: { shell: '#D4EAE8', steel: '#B5C3CE', pad: '#223C42', rubber: '#242B30', accent: '#2F6FD6', glow: '#38F2C6', fluid: '#A8EDFF' },
        trauma_slate: { shell: '#545E6C', steel: '#A8B5C2', pad: '#262B33', rubber: '#1F2329', accent: '#E07A2F', glow: '#FF9E2C', fluid: '#9ADCF5' }
    };
    const pal = PALETTES[colorway] || PALETTES.sterile_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const totalLen = tableLength * S;
    const seatLen = totalLen * 0.30;
    const backLen = totalLen * 0.31;
    const headLen = totalLen * 0.14;
    const legLen = totalLen * 0.25;

    const L = strictLayout({
        S,
        tableW: 0.56 * S,
        totalLen,
        seatLen,
        backLen,
        headLen,
        legLen,
        tableH: 0.81 * S,
        frameY: 0.72 * S,
        frameThick: 0.046 * S,
        padThick: 0.068 * S,
        baseW: 0.58 * S,
        baseD: 1.04 * S,
        baseH: 0.135 * S,
        colW: 0.27 * S,
        colD: 0.34 * S,
        colTopY: 0.69 * S,
        rRail: 0.012 * S,
        rCaster: 0.036 * S,
        rPole: 0.014 * S,
        trayW: 0.40 * S,
        trayH: 0.056 * S,
        trayD: 0.42 * S,
        trayStroke: 0.28 * S,
        sm: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_or_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_or_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_or_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_or_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_or_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.62, metalness: 0.04
    });
    const matGlass = makeMat('mat_or_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFluid = makeMat('mat_or_fluid', 'primary_surface', {
        color: pal.fluid, roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_or_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOverrideDecal = makeCanvasDecal('mat_or_override_ui', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A5068';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#0F1720';
        ctx.fillRect(28, 26, w - 56, 62);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('OR-SYS READY', 44, 66, w - 160);
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath();
        ctx.arc(w - 60, 57, 14, 0, Math.PI * 2);
        ctx.fill();
        const labels = ['UP', 'DN', 'BACK', 'LEG', 'TILT', 'LOCK'];
        for (let i = 0; i < 6; i++) {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const bx = 30 + col * 154;
            const by = 112 + row * 82;
            ctx.fillStyle = i === 5 ? '#C93B4B' : '#263646';
            ctx.fillRect(bx, by, 140, 64);
            ctx.strokeStyle = i === 5 ? '#FF8A80' : '#52708C';
            ctx.lineWidth = 4;
            ctx.strokeRect(bx, by, 140, 64);
            ctx.fillStyle = '#EEF5FB';
            ctx.font = 'bold 24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], bx + 70, by + 40, 124);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.24,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matPendantDecal = makeCanvasDecal('mat_or_pendant_ui', (ctx, w, h) => {
        ctx.fillStyle = '#15202B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0D151D';
        ctx.fillRect(26, 26, w - 52, 110);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HEIGHT 81cm', w * 0.5, 74, w - 72);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BRAKE LOCKED', w * 0.5, 114, w - 72);
        const rows = [['+ H', '- H'], ['BK+', 'BK-'], ['LG+', 'LG-'], ['ZERO', 'LOCK']];
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 2; c++) {
                const bx = 28 + c * 106;
                const by = 158 + r * 80;
                ctx.fillStyle = (r === 3 && c === 1) ? '#C93B4B' : '#243445';
                ctx.fillRect(bx, by, 92, 62);
                ctx.strokeStyle = '#537391';
                ctx.lineWidth = 3;
                ctx.strokeRect(bx, by, 92, 62);
                ctx.fillStyle = '#F2F7FB';
                ctx.font = 'bold 22px sans-serif';
                ctx.fillText(rows[r][c], bx + 46, by + 39, 80);
            }
        }
    }, {
        width: 256, height: 512, transparent: false, roughness: 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sterile_white;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_or_shell) matByName.mat_or_shell.color.set(p.shell);
        if (matByName.mat_or_steel) matByName.mat_or_steel.color.set(p.steel);
        if (matByName.mat_or_pad) matByName.mat_or_pad.color.set(p.pad);
        if (matByName.mat_or_accent) matByName.mat_or_accent.color.set(a);
        if (matByName.mat_or_glow) {
            matByName.mat_or_glow.color.set(g);
            setDayEmissive(matByName.mat_or_glow, g, 0.35);
            setNightEmissive(matByName.mat_or_glow, g, 1.55);
        }
    });

    // ---- 1. Mobile Electro-Hydraulic Pedestal Base ----
    const baseGroup = makeGroup('or_base_group');
    animGroup.add(baseGroup);

    const basePlinth = markNamedPart(makeMesh(
        'base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH * 0.56, L.baseD, 0.022 * S, 2, L.sm)),
        matSteel
    ));
    basePlinth.position.set(0, L.rCaster + L.baseH * 0.28, -0.04 * S);
    baseGroup.add(basePlinth);

    const baseShroud = markNamedPart(makeMesh(
        'base_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, L.baseH * 0.44, L.baseD - 0.06 * S, 0.024 * S, 2, L.sm, 0.92)),
        matShell
    ));
    baseShroud.position.set(0, L.rCaster + L.baseH * 0.72, -0.04 * S);
    baseGroup.add(baseShroud);

    const baseBumper = makeMesh(
        'base_rubber_bumper',
        makeRoundedBox(L.baseW + 0.022 * S, 0.028 * S, L.baseD + 0.022 * S, 0.012 * S, 2, 2.5),
        matRubber
    );
    baseBumper.position.set(0, L.rCaster + 0.016 * S, -0.04 * S);
    baseGroup.add(baseBumper);

    const statusLedFront = makeMesh('base_status_led_f', makeRoundedBox(0.24 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGlow, false);
    statusLedFront.position.set(0, L.rCaster + L.baseH * 0.52, -0.04 * S + L.baseD * 0.5 + 0.002 * S);
    const statusLedRear = makeMesh('base_status_led_b', makeRoundedBox(0.24 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGlow, false);
    statusLedRear.position.set(0, L.rCaster + L.baseH * 0.52, -0.04 * S - L.baseD * 0.5 - 0.002 * S);
    baseGroup.add(statusLedFront, statusLedRear);

    const casterWheelGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCaster * 0.86, -0.018 * S], [L.rCaster, -0.012 * S],
        [L.rCaster, 0.012 * S], [L.rCaster * 0.86, 0.018 * S], [0, 0.018 * S]
    ], 12);
    casterWheelGeo.rotateZ(Math.PI * 0.5);
    const floorPadGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.030 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0.016 * S, 0.060 * S], [0, 0.060 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.baseW * 0.5 - 0.075 * S);
            const cz = -0.04 * S + sz * (L.baseD * 0.5 - 0.095 * S);
            const wheel = makeMesh(`base_caster_${tag}`, casterWheelGeo, matRubber);
            wheel.position.set(cx, L.rCaster, cz);
            const pad = makeMesh(`base_floor_pad_${tag}`, floorPadGeo, matSteel);
            pad.position.set(cx - sx * 0.065 * S, 0, cz - sz * 0.045 * S);
            baseGroup.add(wheel, pad);
        }
    }
    casterWheelGeo.dispose();
    floorPadGeo.dispose();

    const brakePedal = makeMesh('base_brake_pedal', makeRoundedBox(0.18 * S, 0.018 * S, 0.075 * S, 0.006 * S, 1, 2.5), matAccent);
    brakePedal.position.set(0.10 * S, L.rCaster + 0.055 * S, -0.04 * S - L.baseD * 0.5 - 0.032 * S);
    brakePedal.rotation.x = -0.22;
    baseGroup.add(brakePedal);

    const rearPowerBay = makeMesh(
        'base_rear_power_bay',
        makeRecessedPanel(0.18 * S, 0.062 * S, 0.032 * S, 0.012 * S, 0.016 * S, 0.004 * S, { face: '-z' }),
        matRubber
    );
    rearPowerBay.position.set(-0.11 * S, L.rCaster + L.baseH * 0.36, -0.04 * S - L.baseD * 0.5 - 0.006 * S);
    baseGroup.add(rearPowerBay);

    // ---- 2. Telescoping Electro-Hydraulic Central Column ----
    const colGroup = makeGroup('or_column_group');
    animGroup.add(colGroup);

    const colBaseY = L.rCaster + L.baseH * 0.82;
    const colSpanH = L.colTopY - colBaseY;
    const colLower = markNamedPart(makeMesh(
        'column_lower_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colSpanH * 0.44, L.colD, 0.022 * S, 2, L.sm)),
        matShell
    ));
    colLower.position.set(0, colBaseY + colSpanH * 0.22, -0.06 * S);

    const colMid = markNamedPart(makeMesh(
        'column_mid_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW - 0.032 * S, colSpanH * 0.38, L.colD - 0.032 * S, 0.018 * S, 2, L.sm)),
        matSteel
    ));
    colMid.position.set(0, colBaseY + colSpanH * 0.56, -0.06 * S);

    const colUpper = markNamedPart(makeMesh(
        'column_upper_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW - 0.060 * S, colSpanH * 0.32, L.colD - 0.058 * S, 0.016 * S, 2, L.sm)),
        matShell
    ));
    colUpper.position.set(0, colBaseY + colSpanH * 0.86, -0.06 * S);

    const bellowsGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.156 * S, 0.018 * S], [0.136 * S, 0.034 * S],
        [0.156 * S, 0.050 * S], [0.136 * S, 0.066 * S], [0.150 * S, 0.082 * S], [0, 0.082 * S]
    ], 16, [0.92, 1.0, 1.12]);
    const colBellows = makeMesh('column_rubber_bellows', bellowsGeo, matRubber);
    colBellows.position.set(0, colBaseY + colSpanH * 0.38, -0.06 * S);
    bellowsGeo.dispose();

    const overridePanel = markNamedPart(makeMesh(
        'column_override_panel',
        makeRoundedBox(0.19 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.5),
        matRubber
    ));
    overridePanel.position.set(0, colBaseY + colSpanH * 0.24, -0.06 * S - L.colD * 0.5 - 0.008 * S);
    colGroup.add(colLower, colMid, colUpper, colBellows, overridePanel);

    mountSurfaceDecal('decal_override_ui', overridePanel, matOverrideDecal, [0.165 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: colGroup
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `column_tilt_piston_${tag}`,
            [sgn * 0.105 * S, colBaseY + colSpanH * 0.62, -0.06 * S],
            [sgn * 0.165 * S, L.frameY - 0.01 * S, 0.06 * S],
            [0.020 * S, 0.014 * S], matSteel, { parent: colGroup, embed: 0.018 * S }
        );
    }

    // ---- 3. Central Pelvic Deck & Lateral X-Ray/Instrument Slide Tray ----
    const pelvicFrame = markNamedPart(makeMesh(
        'table_pelvic_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.frameThick, L.seatLen, 0.014 * S, 2, L.sm)),
        matSteel
    ));
    pelvicFrame.position.set(0, L.frameY, 0);

    const pelvicPad = markNamedPart(makeMesh(
        'table_pelvic_pad',
        makeRoundedBox(L.tableW - 0.024 * S, L.padThick, L.seatLen - 0.018 * S, 0.024 * S, 3, 2.25),
        matPad
    ));
    pelvicPad.position.set(0, L.frameY + L.frameThick * 0.5 + L.padThick * 0.5 - 0.004 * S, 0);

    const underTrayBay = makeMesh(
        'table_tray_housing',
        makeRecessedPanel(L.tableW - 0.08 * S, L.trayH + 0.022 * S, L.trayD + 0.032 * S, 0.018 * S, 0.06 * S, 0.006 * S, { face: '+x' }),
        matSteel
    );
    underTrayBay.position.set(0, L.frameY - L.frameThick * 0.5 - L.trayH * 0.5, 0);
    animGroup.add(pelvicFrame, pelvicPad, underTrayBay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.tableW * 0.5 + 0.032 * S);
        const rail = makeMesh(`pelvic_side_rail_${tag}`, makeRoundedBox(0.012 * S, 0.026 * S, L.seatLen - 0.05 * S, 0.004 * S, 1, 2.6), matSteel);
        rail.position.set(rx, L.frameY, 0);
        animGroup.add(rail);
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `pelvic_rail_standoff_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sgn * (L.tableW * 0.5 - 0.01 * S), L.frameY, sz * (L.seatLen * 0.36)],
                [rx, L.frameY, sz * (L.seatLen * 0.36)],
                0.009 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
            );
        }
    }

    // Lateral prismatic slide instrument/cassette tray (+X side, zero collision with leg tilt!)
    const drawerTrayPivot = markNamedPart(mountPivotAtLocal(
        'drawer_tray_pivot', animGroup,
        [L.tableW * 0.5 - 0.03 * S, L.frameY - L.frameThick * 0.5 - L.trayH * 0.5, 0],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.trayStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerTrayOff = makeOffsetGroup(drawerTrayPivot, 'drawer_tray_offset', { pos: [openAmount * L.trayStroke, 0, 0] });
    const trayBox = markNamedPart(makeMesh(
        'surgical_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    trayBox.position.set(-L.trayW * 0.5, 0, 0);
    const trayHandle = makeMesh('surgical_tray_handle', makeRoundedBox(0.020 * S, 0.020 * S, 0.14 * S, 0.006 * S, 1, 2.5), matAccent);
    trayHandle.position.set(0.012 * S, 0, 0);
    const kidneyDish = makeMesh('surgical_kidney_dish', makeRoundedBox(0.11 * S, 0.016 * S, 0.18 * S, 0.007 * S, 2, 2.3), matShell);
    kidneyDish.position.set(-L.trayW * 0.42, -L.trayH * 0.24, 0.05 * S);
    drawerTrayOff.add(trayBox, trayHandle, kidneyDish);

    // ---- 4. Articulated Backrest & Headrest (-Z end) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal(
        'backrest_pivot', animGroup, [0, L.frameY, -L.seatLen * 0.5],
        {
            role: 'backrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
        }
    ));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [openAmount * 0.56, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`back_hinge_knuckle_${tag}`, makeRoundedBox(0.044 * S, 0.042 * S, 0.058 * S, 0.012 * S, 2, 2.5), matSteel);
        knuckle.position.set(sgn * (L.tableW * 0.36), 0, 0);
        backrestOff.add(knuckle);
    }

    const backFrame = markNamedPart(makeMesh(
        'backrest_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.frameThick * 0.92, L.backLen, 0.014 * S, 2, L.sm)),
        matSteel
    ));
    backFrame.position.set(0, 0, -L.backLen * 0.5 - 0.010 * S);

    const backPad = markNamedPart(makeMesh(
        'backrest_pad',
        makeRoundedBox(L.tableW - 0.024 * S, L.padThick, L.backLen - 0.016 * S, 0.024 * S, 3, 2.25),
        matPad
    ));
    backPad.position.set(0, L.frameThick * 0.48 + L.padThick * 0.5 - 0.004 * S, -L.backLen * 0.5 - 0.010 * S);
    backrestOff.add(backFrame, backPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.tableW * 0.5 + 0.032 * S);
        const rail = makeMesh(`back_side_rail_${tag}`, makeRoundedBox(0.012 * S, 0.026 * S, L.backLen - 0.06 * S, 0.004 * S, 1, 2.6), matSteel);
        rail.position.set(rx, 0, -L.backLen * 0.5 - 0.010 * S);
        const underRib = makeMesh(`back_under_rib_${tag}`, makeRoundedBox(0.032 * S, 0.024 * S, L.backLen * 0.72, 0.006 * S, 1, 2.5), matShell);
        underRib.position.set(sgn * 0.16 * S, -L.frameThick * 0.55, -L.backLen * 0.5 - 0.010 * S);
        backrestOff.add(rail, underRib);
        makeStrutBetween(`back_rail_st_a_${tag}`, [sgn * (L.tableW * 0.5 - 0.01 * S), 0, -0.09 * S], [rx, 0, -0.09 * S], 0.009 * S, matSteel, { parent: backrestOff, embed: 0.010 * S });
        makeStrutBetween(`back_rail_st_b_${tag}`, [sgn * (L.tableW * 0.5 - 0.01 * S), 0, -L.backLen + 0.07 * S], [rx, 0, -L.backLen + 0.07 * S], 0.009 * S, matSteel, { parent: backrestOff, embed: 0.010 * S });
    }

    const headrestPivot = markNamedPart(mountPivotAtLocal(
        'headrest_pivot', backrestOff, [0, 0, -L.backLen - 0.016 * S],
        {
            role: 'headrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount
        }
    ));
    const headrestOff = makeOffsetGroup(headrestPivot, 'headrest_tilt_offset', { rot: [-openAmount * 0.26, 0, 0] });
    const headFrame = markNamedPart(makeMesh(
        'headrest_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.70, L.frameThick * 0.80, L.headLen, 0.012 * S, 2, L.sm)),
        matSteel
    ));
    headFrame.position.set(0, 0, -L.headLen * 0.5 - 0.012 * S);
    const headPad = markNamedPart(makeMesh(
        'headrest_pad',
        makeRoundedBox(L.tableW * 0.66, L.padThick * 0.96, L.headLen - 0.014 * S, 0.024 * S, 3, 2.2),
        matPad
    ));
    headPad.position.set(0, L.frameThick * 0.42 + L.padThick * 0.48 - 0.004 * S, -L.headLen * 0.5 - 0.012 * S);
    const headLockBar = makeMesh('headrest_lock_bar', makeRoundedBox(L.tableW * 0.52, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAccent);
    headLockBar.position.set(0, -L.frameThick * 0.55, -L.headLen * 0.72);
    headrestOff.add(headFrame, headPad, headLockBar);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `headrest_rod_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.12 * S, 0, 0.018 * S],
            [sgn * 0.12 * S, 0, -0.055 * S],
            0.011 * S, matSteel, { parent: headrestOff, embed: 0.010 * S }
        );
    }

    // ---- 5. Articulated Split Leg Section (+Z end) ----
    const legPivot = markNamedPart(mountPivotAtLocal(
        'leg_section_pivot', animGroup, [0, L.frameY, L.seatLen * 0.5],
        {
            role: 'leg_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 75] }, defaultOpenRatio: openAmount
        }
    ));
    const legOff = makeOffsetGroup(legPivot, 'leg_tilt_offset', { rot: [openAmount * 0.38, 0, 0] });

    const legBoardW = L.tableW * 0.46;
    const legGapX = L.tableW * 0.26;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lKnuckle = makeMesh(`leg_hinge_knuckle_${tag}`, makeRoundedBox(0.042 * S, 0.040 * S, 0.054 * S, 0.010 * S, 2, 2.5), matSteel);
        lKnuckle.position.set(sgn * legGapX, 0, 0);
        const lFrame = markNamedPart(makeMesh(
            `leg_frame_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(legBoardW, L.frameThick * 0.88, L.legLen, 0.012 * S, 2, L.sm)),
            matSteel
        ));
        lFrame.position.set(sgn * legGapX, 0, L.legLen * 0.5 + 0.012 * S);
        const lPad = markNamedPart(makeMesh(
            `leg_pad_${tag}`,
            makeRoundedBox(legBoardW - 0.018 * S, L.padThick * 0.96, L.legLen - 0.016 * S, 0.022 * S, 3, 2.25),
            matPad
        ));
        lPad.position.set(sgn * legGapX, L.frameThick * 0.46 + L.padThick * 0.48 - 0.004 * S, L.legLen * 0.5 + 0.012 * S);
        const lHandle = makeMesh(`leg_release_handle_${tag}`, makeRoundedBox(0.095 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matAccent);
        lHandle.position.set(sgn * legGapX, -L.frameThick * 0.52, L.legLen - 0.04 * S);
        legOff.add(lKnuckle, lFrame, lPad, lHandle);
    }

    // ---- 6. Optional Surgical Rig (Armboards, Anesthesia Arch, IV Pole, Control Pendant) ----
    if (hasSurgicalRig) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.tableW * 0.5 + 0.032 * S);
            const clampMesh = makeMesh(`armboard_clamp_${tag}`, makeRoundedBox(0.048 * S, 0.052 * S, 0.068 * S, 0.008 * S, 2, 2.5), matSteel);
            clampMesh.position.set(rx, L.frameY, -0.10 * S);
            const armGrp = makeGroup(`armboard_group_${tag}`);
            armGrp.position.set(rx + sgn * 0.018 * S, L.frameY + 0.010 * S, -0.10 * S);
            armGrp.rotation.y = sgn * 0.24;
            const armBase = markNamedPart(makeMesh(`armboard_base_${tag}`, makeRoundedBox(0.46 * S, 0.024 * S, 0.145 * S, 0.008 * S, 2, 2.5), matShell));
            armBase.position.set(sgn * 0.23 * S, 0, 0);
            const armPad = makeMesh(`armboard_pad_${tag}`, makeRoundedBox(0.43 * S, 0.036 * S, 0.132 * S, 0.014 * S, 2, 2.25), matPad);
            armPad.position.set(sgn * 0.23 * S, 0.026 * S, 0);
            const armStrap = makeMesh(`armboard_strap_${tag}`, makeRoundedBox(0.052 * S, 0.044 * S, 0.142 * S, 0.006 * S, 1, 2.5), matAccent);
            armStrap.position.set(sgn * 0.28 * S, 0.026 * S, 0);
            armGrp.add(armBase, armPad, armStrap);
            animGroup.add(clampMesh, armGrp);
        }

        // Anesthesia screen L-arch clamped on backrest right rail (-X)
        const archPts = [
            [-(L.tableW * 0.5 + 0.032 * S), 0.01 * S, -L.backLen * 0.72],
            [-(L.tableW * 0.5 + 0.032 * S), 0.44 * S, -L.backLen * 0.72],
            [-(L.tableW * 0.5 + 0.010 * S), 0.54 * S, -L.backLen * 0.72],
            [0.08 * S, 0.56 * S, -L.backLen * 0.72],
            [0.24 * S, 0.54 * S, -L.backLen * 0.72]
        ];
        const archMesh = markNamedPart(makeMesh('anesthesia_screen_arch', makeTaperedTube(archPts, 0.011 * S, 18, 8), matSteel));
        const archClamp = makeMesh('anesthesia_arch_clamp', makeRoundedBox(0.044 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.5), matAccent);
        archClamp.position.set(-(L.tableW * 0.5 + 0.032 * S), 0, -L.backLen * 0.72);
        backrestOff.add(archMesh, archClamp);

        // Rail-mounted IV infusion pole (+X rear rail) + translucent saline bag
        const poleX = L.tableW * 0.5 + 0.036 * S;
        const poleZ = -L.seatLen * 0.44;
        const ivClamp = makeMesh('iv_pole_clamp', makeRoundedBox(0.046 * S, 0.058 * S, 0.054 * S, 0.008 * S, 1, 2.5), matSteel);
        ivClamp.position.set(poleX, L.frameY, poleZ);
        const ivPoleTopY = L.frameY + 0.96 * S;
        makeStrutBetween('iv_pole_mast', [poleX, L.frameY - 0.04 * S, poleZ], [poleX, ivPoleTopY, poleZ], [L.rPole, L.rPole * 0.78], matSteel, { parent: animGroup, embed: 0.012 * S });
        const ivCross = makeMesh('iv_pole_crossbar', makeRoundedBox(0.18 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5), matSteel);
        ivCross.position.set(poleX, ivPoleTopY - 0.01 * S, poleZ);
        const bagX = poleX + 0.072 * S;
        const bagY = ivPoleTopY - 0.14 * S;
        const bagFluid = makeMesh('iv_saline_fluid', makeRoundedBox(0.068 * S, 0.115 * S, 0.026 * S, 0.010 * S, 2, 2.3), matFluid);
        bagFluid.position.set(bagX, bagY - 0.015 * S, poleZ);
        const bagOuter = markNamedPart(makeMesh('iv_saline_bag', makeRoundedBox(0.084 * S, 0.165 * S, 0.038 * S, 0.014 * S, 2, 2.3), matGlass, false));
        bagOuter.position.set(bagX, bagY, poleZ);
        makeStrutBetween('iv_bag_hanger', [bagX, ivPoleTopY - 0.01 * S, poleZ], [bagX, bagY + 0.075 * S, poleZ], 0.005 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
        animGroup.add(ivClamp, ivCross, bagFluid, bagOuter);

        // Wired hand control pendant hooked on right pelvic rail (-X)
        const pendX = -(L.tableW * 0.5 + 0.048 * S);
        const pendY = L.frameY - 0.085 * S;
        const pendZ = 0.09 * S;
        const pendantBody = markNamedPart(makeMesh('hand_control_pendant', makeRoundedBox(0.032 * S, 0.145 * S, 0.082 * S, 0.008 * S, 2, 2.5), matShell));
        pendantBody.position.set(pendX, pendY, pendZ);
        const pendantHook = makeMesh('pendant_rail_hook', makeRoundedBox(0.044 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.5), matRubber);
        pendantHook.position.set(pendX + 0.016 * S, L.frameY + 0.004 * S, pendZ);
        animGroup.add(pendantBody, pendantHook);

        mountSurfaceDecal('decal_pendant_ui', pendantBody, matPendantDecal, [0.066 * S, 0.120 * S], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerTrayOff, [-L.trayW * 0.5, -0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.frameThick * 0.5 + L.padThick, -L.backLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.tableW * 0.5 + 0.04 * S, L.frameY + 0.04 * S, 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(baseGroup, { name: 'col_or_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(colGroup, { name: 'col_or_column', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pelvicFrame, pelvicPad, backFrame, backPad, legOff], { name: 'col_or_deck', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}