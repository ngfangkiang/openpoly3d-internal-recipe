// Asset: gaming_desk | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Ergonomic Z-frame esports gaming desk with sliding accessory drawer, flip-up cable hatch, RGB edge strips & optional ultrawide monitor riser.

export const meta = {
    id: 'gaming_desk',
    name: 'Pro Gaming Desk',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_hatch', 'surface_placement'],
    sceneTags: ['gaming', 'desk', 'esports', 'workstation', 'rgb', 'furniture', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_carbon', options: ['stealth_carbon', 'cyber_white', 'crimson_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.80, step: 0.05 },
        hasMonitorRiser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Carbon Rig', values: { colorway: 'stealth_carbon', accentColor: '', widthSpan: 1.50, hasMonitorRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact White Desk', values: { colorway: 'cyber_white', accentColor: '', widthSpan: 1.25, hasMonitorRiser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Titan Command', values: { colorway: 'crimson_titan', accentColor: '', widthSpan: 1.80, hasMonitorRiser: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight RGB Session', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', widthSpan: 1.55, hasMonitorRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Creator Table', values: { colorway: 'cyber_white', accentColor: '#FF3B6B', widthSpan: 1.60, hasMonitorRiser: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_gaming_chair', 'streaming_mic_boom_arm', 'dual_monitor_pc_tower', 'acoustic_rgb_wall_panels'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_carbon', 'cyber_white', 'crimson_titan'], 'stealth_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.80, 1.50);
    const hasMonitorRiser = options.hasMonitorRiser !== undefined ? Boolean(options.hasMonitorRiser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorRiser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stealth_carbon: { top: '#2B303A', frame: '#1E222A', shroud: '#383F4C', hardware: '#B8C4D0', mat: '#242933', rubber: '#191C22', rgb: '#00E5FF', keycap: '#434C5C' },
        cyber_white: { top: '#E8EDF2', frame: '#C8D1DC', shroud: '#525B6B', hardware: '#D4DCE5', mat: '#343C4A', rubber: '#2A303B', rgb: '#FF3B6B', keycap: '#DCE3EC' },
        crimson_titan: { top: '#282B33', frame: '#1D2027', shroud: '#9E2A38', hardware: '#C4CDD6', mat: '#2B2226', rubber: '#181A20', rgb: '#FF9E2C', keycap: '#3B3F4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_carbon;
    const rgbHex = resolveHex(accentColor, pal.rgb);

    const deskW = widthSpan * S;
    const deskH = 0.75 * S;
    const deskD = 0.78 * S;
    const topThick = 0.044 * S;
    const riserH = 0.115 * S;
    const riserThick = 0.028 * S;
    const L = strictLayout({
        S, deskW, deskH, deskD, topThick,
        apronY: deskH - topThick - 0.058 * S,
        legX: deskW * 0.5 - 0.125 * S,
        skidH: 0.042 * S,
        skidW: 0.068 * S,
        skidD: deskD - 0.08 * S,
        rFoot: 0.024 * S,
        drawerW: Math.min(0.42 * S, deskW * 0.28),
        drawerH: 0.088 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.26 * S,
        hatchW: Math.min(0.56 * S, deskW * 0.40),
        hatchD: 0.115 * S,
        hatchHingeZ: -deskD * 0.5 + 0.048 * S,
        riserW: Math.min(deskW * 0.66, 1.02 * S),
        riserD: 0.24 * S,
        riserH, riserThick,
        riserTopY: deskH + riserH,
        riserZ: -deskD * 0.5 + 0.22 * S,
        hasMonitorRiser
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matTop = makeMat('mat_desk_top', 'primary_surface', {
        color: pal.top, roughness: 0.54, metalness: 0.08,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_desk_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matShroud = makeMat('mat_desk_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.48, metalness: 0.18, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_desk_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matDeskPad = makeMat('mat_desk_mousepad', 'cloth_accent', {
        color: pal.mat, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matKeycap = makeMat('mat_desk_keycap', 'primary_surface', {
        color: pal.keycap, roughness: 0.52, metalness: 0.06
    });
    const matScreenGlass = makeMat('mat_screen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false
    });
    const matRgb = makeMat('mat_desk_rgb', 'emissive_core', {
        color: rgbHex, roughness: 0.14, metalness: 0.05,
        emissive: rgbHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: rgbHex, dayEmissiveIntensity: 0.42,
        nightEmissive: rgbHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const screenDecalMat = makeCanvasDecal('mat_monitor_hud_decal', (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#0B1324');
        bg.addColorStop(0.55, '#13243E');
        bg.addColorStop(1, '#09101D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 36) {
            ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke();
        }

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = 'rgba(0, 229, 255, 0.16)';
        ctx.fillRect(32, 34, 136, 78);
        ctx.fillRect(w - 168, 34, 136, 78);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('FPS 240', 44, 66, 112);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('GPU 58C', 44, 96, 112);
        ctx.fillStyle = '#FF3B6B';
        ctx.fillText('MATCH LIVE', w - 156, 66, 114);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '14px monospace';
        ctx.fillText('PING 12ms', w - 156, 94, 114);

        const cx = w * 0.5, cy = h * 0.56;
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.beginPath(); ctx.arc(cx, cy, 24, -0.8, 2.2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 56, cy); ctx.lineTo(cx - 14, cy);
        ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + 56, cy);
        ctx.moveTo(cx, cy - 52); ctx.lineTo(cx, cy - 14);
        ctx.moveTo(cx, cy + 14); ctx.lineTo(cx, cy + 52);
        ctx.stroke();

        for (let i = 0; i < 10; i++) {
            const bh = 16 + ((i * 19) % 42);
            ctx.fillStyle = i % 3 === 0 ? '#FF3B6B' : '#00E5FF';
            ctx.fillRect(36 + i * 16, h - 32 - bh, 10, bh);
        }
        ctx.fillStyle = '#9FB7D0';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('OPENPOLY3D PRO HUD // 3440x1440', w * 0.5 - 120, h - 30, 240);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_carbon;
        const g = rHex(applied.accentColor, p.rgb);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_shroud) matByName.mat_desk_shroud.color.set(p.shroud);
        if (matByName.mat_desk_hardware) matByName.mat_desk_hardware.color.set(p.hardware);
        if (matByName.mat_desk_mousepad) matByName.mat_desk_mousepad.color.set(p.mat);
        if (matByName.mat_desk_keycap) matByName.mat_desk_keycap.color.set(p.keycap);
        if (matByName.mat_desk_rgb) {
            matByName.mat_desk_rgb.color.set(g);
            setDayEmissive(matByName.mat_desk_rgb, g, 0.42);
            setNightEmissive(matByName.mat_desk_rgb, g, 1.55);
        }
    });

    const hw = L.deskW * 0.5;
    const hd = L.deskD * 0.5;
    const topPts = [
        [-hw + 0.05 * S, -hd],
        [hw - 0.05 * S, -hd],
        [hw, -hd + 0.06 * S],
        [hw, hd - 0.07 * S],
        [hw - 0.08 * S, hd],
        [hw * 0.46, hd],
        [hw * 0.34, hd - 0.058 * S],
        [-hw * 0.34, hd - 0.058 * S],
        [-hw * 0.46, hd],
        [-hw + 0.08 * S, hd],
        [-hw, hd - 0.07 * S],
        [-hw, -hd + 0.06 * S]
    ];
    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topPts, L.topThick, 0.009 * S, {
        axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const tabletop = markNamedPart(makeMesh('desk_tabletop', topGeo, matTop));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const padW = L.deskW * 0.62;
    const padD = L.deskD * 0.44;
    const mousepad = markNamedPart(makeMesh('desk_mousepad', makeRoundedBox(padW, 0.008 * S, padD, 0.004 * S, 1, 2.6), matDeskPad));
    mousepad.position.set(-L.deskW * 0.04, L.deskH + 0.004 * S, 0.11 * S);
    animGroup.add(mousepad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;

        const skid = markNamedPart(makeMesh(`desk_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smooth)), matFrame));
        skid.position.set(lx, L.skidH * 0.5 + 0.016 * S, 0);
        animGroup.add(skid);

        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.012 * S], [L.rFoot * 0.55, 0.024 * S], [0, 0.024 * S]], 10);
        for (const fz of [-L.skidD * 0.40, L.skidD * 0.40]) {
            const foot = makeMesh(`desk_foot_${tag}_${fz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(lx, 0, fz);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const upperRail = makeMesh(`desk_upper_rail_${tag}`, makeRoundedBox(0.056 * S, 0.046 * S, L.skidD - 0.04 * S, 0.008 * S, 1, 2.5), matFrame);
        upperRail.position.set(lx, L.deskH - L.topThick - 0.018 * S, 0);
        animGroup.add(upperRail);

        makeStrutBetween(`desk_z_pillar_main_${tag}`, [lx, L.skidH + 0.01 * S, L.skidD * 0.30], [lx, L.deskH - L.topThick - 0.01 * S, -L.skidD * 0.24], [0.032 * S, 0.030 * S], matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween(`desk_z_brace_rear_${tag}`, [lx, L.skidH + 0.01 * S, -L.skidD * 0.34], [lx, L.deskH * 0.46, 0.02 * S], [0.022 * S, 0.020 * S], matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween(`desk_z_brace_front_${tag}`, [lx, L.deskH * 0.52, -0.02 * S], [lx, L.deskH - L.topThick - 0.01 * S, L.skidD * 0.32], [0.020 * S, 0.018 * S], matHardware, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });

        const shroud = markNamedPart(makeMesh(`desk_leg_shroud_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.24 * S, 0.28 * S, 0.009 * S, 2, 2.4)), matShroud));
        shroud.position.set(lx + sgn * 0.028 * S, L.deskH * 0.48, 0.02 * S);
        shroud.rotation.x = -0.42;
        animGroup.add(shroud);

        const sideRgb = makeMesh(`desk_side_rgb_${tag}`, makeRoundedBox(0.010 * S, 0.16 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRgb, false);
        sideRgb.position.set(lx + sgn * 0.041 * S, L.deskH * 0.48, 0.02 * S);
        sideRgb.rotation.x = -0.42;
        animGroup.add(sideRgb);

        const edgeWing = makeMesh(`desk_top_wing_${tag}`, makeRoundedBox(0.018 * S, 0.032 * S, 0.36 * S, 0.006 * S, 1, 2.5), matShroud);
        edgeWing.position.set(sgn * (hw + 0.004 * S), L.deskH - L.topThick * 0.5, -0.04 * S);
        const wingRgb = makeMesh(`desk_top_rgb_${tag}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.28 * S, 0.003 * S, 1, 2.5), matRgb, false);
        wingRgb.position.set(sgn * (hw + 0.014 * S), L.deskH - L.topThick * 0.5, -0.04 * S);
        animGroup.add(edgeWing, wingRgb);
    }

    makeStrutBetween('desk_rear_stretcher_low', [-L.legX, 0.24 * S, -L.skidD * 0.28], [L.legX, 0.24 * S, -L.skidD * 0.28], 0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('desk_under_crossbeam', [-L.legX, L.deskH - L.topThick - 0.024 * S, -0.04 * S], [L.legX, L.deskH - L.topThick - 0.024 * S, -0.04 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });

    const rearModesty = markNamedPart(makeMesh('desk_rear_panel', makeRecessedPanel(L.deskW - 0.30 * S, 0.22 * S, 0.032 * S, 0.026 * S, 0.016 * S, 0.005 * S, { face: '-z' }), matShroud));
    rearModesty.position.set(0, L.deskH - L.topThick - 0.125 * S, -hd + 0.12 * S);
    const cableTray = markNamedPart(makeMesh('desk_cable_tray', makeRecessedPanel(L.deskW * 0.58, 0.085 * S, 0.11 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, L.deskH - L.topThick - 0.075 * S, -hd + 0.19 * S);
    const rearRgbBar = makeMesh('desk_rear_rgb_bar', makeRoundedBox(L.deskW * 0.52, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matRgb, false);
    rearRgbBar.position.set(0, L.deskH - L.topThick - 0.012 * S, -hd + 0.012 * S);
    animGroup.add(rearModesty, cableTray, rearRgbBar);

    const hatchBay = markNamedPart(makeMesh('desk_cable_bay', makeRecessedPanel(L.hatchW, 0.056 * S, L.hatchD, 0.016 * S, 0.044 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    hatchBay.position.set(0, L.deskH - 0.022 * S, L.hatchHingeZ + L.hatchD * 0.5);
    const powerStrip = makeMesh('desk_power_strip', makeRoundedBox(L.hatchW * 0.62, 0.020 * S, 0.044 * S, 0.005 * S, 1, 2.5), matRubber);
    powerStrip.position.set(0, L.deskH - 0.034 * S, L.hatchHingeZ + L.hatchD * 0.5);
    animGroup.add(hatchBay, powerStrip);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskH + 0.006 * S, L.hatchHingeZ], {
        role: 'cable_hatch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchLid = markNamedPart(makeMesh('desk_cable_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.012 * S, 0.016 * S, L.hatchD + 0.008 * S, 0.005 * S, 2, 2.5)), matShroud));
    hatchLid.position.set(0, 0.006 * S, L.hatchD * 0.5);
    const hatchNotch = makeMesh('desk_cable_hatch_grip', makeRoundedBox(0.08 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5), matHardware);
    hatchNotch.position.set(0, 0.014 * S, L.hatchD - 0.014 * S);
    lidOff.add(hatchLid, hatchNotch);

    const drawerX = L.legX - L.drawerW * 0.5 - 0.065 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, L.apronY, hd - 0.085 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matShroud);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matHardware);
    drawerPull.position.set(0, 0, 0.024 * S);
    const gamepad = makeMesh('desk_drawer_gamepad', makeRoundedBox(0.14 * S, 0.032 * S, 0.088 * S, 0.014 * S, 2, 2.3), matKeycap);
    gamepad.position.set(0, -0.014 * S, -L.drawerD * 0.44);
    gamepad.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, gamepad);

    const hookBracket = makeMesh('desk_headset_bracket', makeRoundedBox(0.044 * S, 0.020 * S, 0.056 * S, 0.005 * S, 1, 2.5), matFrame);
    hookBracket.position.set(-hw + 0.03 * S, L.deskH - L.topThick - 0.008 * S, hd - 0.18 * S);
    const hookPts = [[-hw + 0.02 * S, L.deskH - L.topThick - 0.012 * S, hd - 0.18 * S], [-hw - 0.042 * S, L.deskH - L.topThick - 0.018 * S, hd - 0.18 * S], [-hw - 0.052 * S, L.deskH - L.topThick - 0.052 * S, hd - 0.18 * S], [-hw - 0.032 * S, L.deskH - L.topThick - 0.068 * S, hd - 0.18 * S]];
    const headsetHook = markNamedPart(makeMesh('desk_headset_hook', makeTaperedTube(hookPts, 0.009 * S, 10, 8, { capEnds: true }), matHardware));
    animGroup.add(hookBracket, headsetHook);

    const cupClamp = makeMesh('desk_cup_clamp', makeRoundedBox(0.065 * S, 0.022 * S, 0.052 * S, 0.005 * S, 1, 2.5), matFrame);
    cupClamp.position.set(hw - 0.01 * S, L.deskH - L.topThick - 0.010 * S, hd - 0.18 * S);
    const rCup = 0.048 * S;
    const cupHolderGeo = makeLatheProfile([[0, 0], [rCup * 0.84, 0], [rCup, 0.062 * S], [rCup * 0.86, 0.062 * S], [rCup * 0.74, 0.012 * S], [0, 0.012 * S]], 14);
    const cupHolder = markNamedPart(makeMesh('desk_cup_holder', cupHolderGeo, matShroud));
    cupHolder.position.set(hw + 0.052 * S, L.deskH - L.topThick - 0.060 * S, hd - 0.18 * S);
    animGroup.add(cupClamp, cupHolder);
    cupHolderGeo.dispose();

    const kbMesh = markNamedPart(makeMesh('desk_keyboard', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.022 * S, 0.145 * S, 0.006 * S, 2, 2.5)), matFrame));
    kbMesh.position.set(-0.08 * S, L.deskH + 0.018 * S, 0.12 * S);
    kbMesh.rotation.x = 0.06;
    const keyDeck = makeMesh('desk_keyboard_keys', makeRoundedBox(0.35 * S, 0.010 * S, 0.12 * S, 0.004 * S, 1, 2.6), matKeycap);
    keyDeck.position.set(-0.08 * S, L.deskH + 0.028 * S, 0.12 * S);
    keyDeck.rotation.x = 0.06;
    const kbRgb = makeMesh('desk_keyboard_rgb', makeRoundedBox(0.36 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5), matRgb, false);
    kbRgb.position.set(-0.08 * S, L.deskH + 0.012 * S, 0.190 * S);
    const mouseBody = markNamedPart(makeMesh('desk_gaming_mouse', makeRoundedBox(0.068 * S, 0.034 * S, 0.118 * S, 0.016 * S, 2, 2.2), matShroud));
    mouseBody.position.set(0.22 * S, L.deskH + 0.022 * S, 0.13 * S);
    mouseBody.rotation.y = -0.05;
    const mouseWheel = makeMesh('desk_mouse_scroll', makeRoundedBox(0.010 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRgb, false);
    mouseWheel.position.set(0.22 * S, L.deskH + 0.036 * S, 0.098 * S);
    mouseWheel.rotation.y = -0.05;
    animGroup.add(kbMesh, keyDeck, kbRgb, mouseBody, mouseWheel);

    let riserGroup = null;
    if (hasMonitorRiser) {
        riserGroup = makeGroup('desk_riser_assembly');
        animGroup.add(riserGroup);

        const riserSlab = markNamedPart(makeMesh('desk_monitor_riser', bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserThick, L.riserD, 0.009 * S, 2, smooth)), matTop));
        riserSlab.position.set(0, L.riserTopY - L.riserThick * 0.5, L.riserZ);
        riserGroup.add(riserSlab);

        for (const sgn of [-1, 1]) {
            const rLeg = makeMesh(`desk_riser_leg_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.riserH - L.riserThick * 0.5 + 0.01 * S, L.riserD * 0.78, 0.006 * S, 1, 2.5), matHardware);
            rLeg.position.set(sgn * (L.riserW * 0.42), L.deskH + (L.riserH - L.riserThick * 0.5) * 0.5, L.riserZ);
            riserGroup.add(rLeg);
        }

        const riserRgb = makeMesh('desk_riser_under_rgb', makeRoundedBox(L.riserW * 0.74, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matRgb, false);
        riserRgb.position.set(0, L.riserTopY - L.riserThick - 0.004 * S, L.riserZ + L.riserD * 0.36);
        riserGroup.add(riserRgb);

        const standBase = makeMesh('monitor_stand_base', makeRoundedBox(0.26 * S, 0.018 * S, 0.16 * S, 0.007 * S, 2, 2.5), matFrame);
        standBase.position.set(0, L.riserTopY + 0.009 * S, L.riserZ);
        const standNeck = makeMesh('monitor_stand_neck', makeRoundedBox(0.056 * S, 0.24 * S, 0.042 * S, 0.009 * S, 2, 2.5), matFrame);
        standNeck.position.set(0, L.riserTopY + 0.125 * S, L.riserZ - 0.028 * S);
        standNeck.rotation.x = -0.10;
        riserGroup.add(standBase, standNeck);

        const monW = Math.min(0.76 * S, L.riserW * 0.82);
        const monH = 0.34 * S;
        const monY = L.riserTopY + 0.265 * S;
        const monZ = L.riserZ + 0.025 * S;
        const monBody = markNamedPart(makeMesh('monitor_ultrawide_chassis', bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.036 * S, 0.012 * S, 2, 2.5)), matFrame));
        monBody.position.set(0, monY, monZ);
        riserGroup.add(monBody);

        const monRearCore = makeMesh('monitor_rear_vesa_hub', makeRoundedBox(monW * 0.36, monH * 0.44, 0.024 * S, 0.008 * S, 2, 2.4), matShroud);
        monRearCore.position.set(0, monY, monZ - 0.024 * S);
        const monRearRing = makeMesh('monitor_rear_rgb_accent', makeRoundedBox(monW * 0.24, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5), matRgb, false);
        monRearRing.position.set(0, monY + monH * 0.14, monZ - 0.038 * S);
        riserGroup.add(monRearCore, monRearRing);

        mountSurfaceDecal('monitor_hud_screen', monBody, screenDecalMat, [monW * 0.93, monH * 0.88], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: riserGroup
        });
        const screenGlass = makeMesh('monitor_screen_glass', makeRoundedBox(monW * 0.94, monH * 0.89, 0.004 * S, 0.002 * S, 1, 2.6), matScreenGlass, false);
        screenGlass.position.set(0, monY, monZ + 0.026 * S);
        riserGroup.add(screenGlass);

        const rWoofer = 0.032 * S;
        const wooferGeo = makeLatheProfile([[0, 0], [rWoofer, 0], [rWoofer * 0.78, 0.010 * S], [0, 0.006 * S]], 12);
        for (const sgn of [-1, 1]) {
            const spkTag = sgn > 0 ? 'l' : 'r';
            const spkX = sgn * (L.riserW * 0.5 + 0.088 * S);
            const spkZ = L.riserZ + 0.04 * S;
            const spk = markNamedPart(makeMesh(`desk_speaker_${spkTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.185 * S, 0.125 * S, 0.012 * S, 2, 2.4)), matShroud));
            spk.position.set(spkX, L.deskH + 0.092 * S, spkZ);
            spk.rotation.y = -sgn * 0.24;
            const cone = makeMesh(`desk_speaker_woofer_${spkTag}`, wooferGeo, matRubber);
            cone.rotation.x = Math.PI * 0.5;
            cone.position.set(0, -0.028 * S, 0.062 * S);
            const tweet = makeMesh(`desk_speaker_tweeter_${spkTag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.010 * S, 0.008 * S, 1, 2.4), matHardware);
            tweet.position.set(0, 0.044 * S, 0.062 * S);
            spk.add(cone, tweet);
            riserGroup.add(spk);
        }
        wooferGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.deskH + 0.008 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, hasMonitorRiser ? L.riserTopY : L.deskH, L.riserZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [hw + 0.052 * S, L.deskH - L.topThick - 0.045 * S, hd - 0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, 0.014 * S, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_gaming_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (riserGroup) {
        addAutoCollider(riserGroup, { name: 'col_gaming_desk_riser', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}