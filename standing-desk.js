// Asset: standing_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Sit-Stand Motorized Workstation
// Supports dual prismatic_slide joints (height lift + under-desk drawer), 512px telemetry screen & OLED keypad.

export const meta = {
    id: 'standing_desk',
    name: 'Motorized Standing Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'height_adjustable', 'openable_drawer', 'surface_placement'],
    sceneTags: ['desk', 'standing_desk', 'furniture', 'office', 'workstation', 'ergonomic', 'minimal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_aluminum', options: ['walnut_aluminum', 'nordic_oak', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.75, step: 0.05 },
        hasMonitorRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Sit-Stand Hero', values: { colorway: 'walnut_aluminum', accentColor: '', widthSpan: 1.45, hasMonitorRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Desk', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.20, hasMonitorRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Standing Studio', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.75, hasMonitorRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Coding Rig', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthSpan: 1.50, hasMonitorRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full Stand Clean Oak', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasMonitorRig: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'dual_monitor_arm', 'under_desk_pedestal', 'studio_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_aluminum', 'nordic_oak', 'matte_obsidian'], 'walnut_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.75, 1.45);
    const hasMonitorRig = options.hasMonitorRig !== undefined ? Boolean(options.hasMonitorRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_aluminum: { top: '#855733', frame: '#B8C4D0', trim: '#D4DBE2', pad: '#3E4752', rubber: '#282C34', mug: '#FFF6E5', glow: '#00E5FF' },
        nordic_oak: { top: '#D8B98E', frame: '#ECEFF4', trim: '#C2CDD8', pad: '#586E75', rubber: '#3A414A', mug: '#C93B4B', glow: '#FF9E2C' },
        matte_obsidian: { top: '#2E333B', frame: '#363C46', trim: '#8F9AA8', pad: '#1E2229', rubber: '#181B20', mug: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskD: 0.76 * S,
        deskBaseH: 0.75 * S,
        topThick: 0.036 * S,
        liftStroke: 0.40 * S,
        legHalfX: (widthSpan * 0.5 - 0.14) * S,
        legZ: -0.06 * S,
        footLen: 0.68 * S,
        footW: 0.088 * S,
        footH: 0.038 * S,
        colOuterW: 0.094 * S,
        colOuterH: 0.58 * S,
        colMidW: 0.080 * S,
        colInnerW: 0.066 * S,
        drawerW: 0.52 * S,
        drawerH: 0.072 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matTop = makeMat('mat_desk_top', 'wood_natural', {
        color: pal.top, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'none'
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_desk_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMug = makeMat('mat_desk_mug', 'primary_surface', {
        color: pal.mug, roughness: 0.36, metalness: 0.04
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const liveHeightCm = Math.round((0.75 + openAmount * 0.40) * 100);
    const matKeypadDecal = makeCanvasDecal('decal_keypad_oled', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3544';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${liveHeightCm}cm`, 16, 62, 128);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('1  2  3  M', 16, 102, 128);
        ctx.fillStyle = '#D8E3EE';
        ctx.beginPath(); ctx.moveTo(192, 24); ctx.lineTo(214, 52); ctx.lineTo(170, 52); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(192, 104); ctx.lineTo(214, 76); ctx.lineTo(170, 76); ctx.closePath(); ctx.fill();
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_mug) matByName.mat_desk_mug.color.set(p.mug);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.28);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    const rGlide = 0.026 * S;
    const glideGeo = makeLatheProfile([[0, 0], [rGlide, 0], [rGlide * 0.96, 0.012 * S], [rGlide * 0.55, 0.022 * S], [0, 0.022 * S]], 12);
    const baseParts = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legHalfX;

        const foot = markNamedPart(makeMesh(`desk_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.014 * S, 2, L.smooth)), matFrame));
        foot.position.set(lx, 0.012 * S + L.footH * 0.5, 0);
        animGroup.add(foot);
        baseParts.push(foot);

        for (const sz of [-1, 1]) {
            const gTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`desk_glide_${tag}_${gTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, sz * (L.footLen * 0.5 - 0.06 * S));
            animGroup.add(glide);
        }

        const gusset = makeMesh(`desk_foot_gusset_${tag}`, makeRoundedBox(L.colOuterW + 0.018 * S, 0.032 * S, 0.16 * S, 0.010 * S, 2, L.smooth), matTrim);
        gusset.position.set(lx, 0.012 * S + L.footH + 0.008 * S, L.legZ);
        animGroup.add(gusset);

        const colOuter = markNamedPart(makeMesh(`desk_col_outer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colOuterW, L.colOuterH, L.colOuterW, 0.014 * S, 2, L.smooth)), matFrame));
        colOuter.position.set(lx, 0.042 * S + L.colOuterH * 0.5, L.legZ);
        animGroup.add(colOuter);
        baseParts.push(colOuter);

        const collar = makeMesh(`desk_collar_${tag}`, makeRoundedBox(L.colOuterW + 0.010 * S, 0.022 * S, L.colOuterW + 0.010 * S, 0.006 * S, 1, 2.6), matRubber);
        collar.position.set(lx, 0.042 * S + L.colOuterH - 0.004 * S, L.legZ);
        animGroup.add(collar);
    }
    glideGeo.dispose();

    const lowerCrossbar = markNamedPart(makeMesh('desk_lower_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.legHalfX * 2 - L.colOuterW + 0.03 * S, 0.042 * S, 0.042 * S, 0.010 * S, 2, L.smooth)), matFrame));
    lowerCrossbar.position.set(0, 0.24 * S, L.legZ - 0.02 * S);
    animGroup.add(lowerCrossbar);

    const deskLiftPivot = markNamedPart(mountPivotAtLocal('desk_lift_pivot', animGroup, [0, L.deskBaseH, 0], {
        role: 'desk_height_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: openAmount
    }));
    const deskLiftOff = makeOffsetGroup(deskLiftPivot, 'desk_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legHalfX;

        const colMid = makeMesh(`desk_col_mid_${tag}`, makeRoundedBox(L.colMidW, 0.34 * S, L.colMidW, 0.012 * S, 2, L.smooth), matFrame);
        colMid.position.set(lx, -L.topThick - 0.19 * S, L.legZ);
        deskLiftOff.add(colMid);

        const colInner = markNamedPart(makeMesh(`desk_col_inner_${tag}`, makeRoundedBox(L.colInnerW, 0.60 * S, L.colInnerW, 0.010 * S, 2, L.smooth), matTrim));
        colInner.position.set(lx, -L.topThick - 0.34 * S, L.legZ);
        deskLiftOff.add(colInner);

        const topBracket = makeMesh(`desk_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, L.deskD - 0.16 * S, 0.008 * S, 2, L.smooth)), matFrame);
        topBracket.position.set(lx, -L.topThick - 0.016 * S, 0);
        deskLiftOff.add(topBracket);
    }

    const motorBeam = markNamedPart(makeMesh('desk_motor_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.legHalfX * 2 + 0.06 * S, 0.056 * S, 0.11 * S, 0.012 * S, 2, L.smooth)), matFrame));
    motorBeam.position.set(0, -L.topThick - 0.030 * S, L.legZ);
    deskLiftOff.add(motorBeam);

    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 3, L.smooth)), matTop));
    topMesh.position.set(0, -L.topThick * 0.5, 0);
    deskLiftOff.add(topMesh);

    const rGrommet = 0.032 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.008 * S], [rGrommet * 0.72, 0.008 * S], [rGrommet * 0.72, 0.002 * S], [0, 0.002 * S]], 14);
    for (const sgn of [-1, 1]) {
        const grom = makeMesh(`desk_grommet_${sgn > 0 ? 'l' : 'r'}`, grommetGeo, matRubber);
        grom.position.set(sgn * (L.deskW * 0.32), 0.001 * S, -L.deskD * 0.38);
        deskLiftOff.add(grom);
    }
    grommetGeo.dispose();

    const feltMat = makeMesh('desk_felt_mat', makeRoundedBox(L.deskW * 0.54, 0.006 * S, L.deskD * 0.48, 0.003 * S, 1, 2.6), matPad);
    feltMat.position.set(-0.04 * S, 0.003 * S, 0.06 * S);
    deskLiftOff.add(feltMat);

    const cableTrayW = L.deskW * 0.56;
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(cableTrayW, 0.084 * S, 0.11 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, -L.topThick - 0.068 * S, -L.deskD * 0.5 + 0.11 * S);
    deskLiftOff.add(cableTray);

    const powerStrip = makeMesh('desk_power_strip', makeRoundedBox(cableTrayW * 0.62, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.5), matRubber);
    powerStrip.position.set(-0.04 * S, -L.topThick - 0.072 * S, -L.deskD * 0.5 + 0.11 * S);
    const powerLed = makeMesh('desk_power_led', makeRoundedBox(0.014 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(cableTrayW * 0.24, -L.topThick - 0.056 * S, -L.deskD * 0.5 + 0.11 * S);
    deskLiftOff.add(powerStrip, powerLed);

    const biasHousing = makeMesh('desk_bias_light_housing', makeRoundedBox(L.deskW * 0.66, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matRubber);
    biasHousing.position.set(0, -L.topThick * 0.5, -L.deskD * 0.5 - 0.006 * S);
    const biasStrip = makeMesh('desk_bias_light_strip', makeRoundedBox(L.deskW * 0.62, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    biasStrip.position.set(0, -L.topThick * 0.5, -L.deskD * 0.5 - 0.014 * S);
    deskLiftOff.add(biasHousing, biasStrip);

    const keypadHousing = markNamedPart(makeMesh('desk_keypad_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.052 * S, 0.008 * S, 2, L.smooth)), matRubber));
    keypadHousing.position.set(L.deskW * 0.34, -L.topThick - 0.014 * S, L.deskD * 0.5 - 0.012 * S);
    deskLiftOff.add(keypadHousing);
    mountSurfaceDecal('desk_keypad_oled', keypadHousing, matKeypadDecal, [0.092 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.003 * S, parent: deskLiftOff
    });

    const hookCurve = makeTaperedTube([
        [-L.deskW * 0.5 + 0.02 * S, -L.topThick, 0.14 * S],
        [-L.deskW * 0.5 - 0.012 * S, -L.topThick - 0.018 * S, 0.14 * S],
        [-L.deskW * 0.5 - 0.022 * S, -L.topThick - 0.064 * S, 0.14 * S],
        [-L.deskW * 0.5 - 0.052 * S, -L.topThick - 0.072 * S, 0.14 * S],
        [-L.deskW * 0.5 - 0.062 * S, -L.topThick - 0.052 * S, 0.14 * S]
    ], 0.008 * S, 10, 8, { profile: 'strap', aspect: 2.2 });
    const headphoneHook = makeMesh('desk_headphone_hook', hookCurve, matTrim);
    deskLiftOff.add(headphoneHook);

    const drawerX = -0.04 * S;
    const drawerY = -L.topThick - L.drawerH * 0.5 - 0.006 * S;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`desk_drawer_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.024 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.5), matTrim);
        rail.position.set(drawerX + sgn * (L.drawerW * 0.5 + 0.010 * S), drawerY, L.deskD * 0.5 - L.drawerD * 0.5 - 0.04 * S);
        deskLiftOff.add(rail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', deskLiftOff, [drawerX, drawerY, L.deskD * 0.5 - 0.03 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.75
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.75 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, L.smooth)), matTop);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matTrim);
    drawerPull.position.set(0, -0.006 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    if (hasMonitorRig) {
        const armX = -0.14 * S;
        const armZ = -L.deskD * 0.5 + 0.045 * S;
        const clampBase = makeMesh('monitor_clamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.095 * S, 0.010 * S, 2, L.smooth)), matFrame);
        clampBase.position.set(armX, -0.002 * S, armZ);
        deskLiftOff.add(clampBase);

        const rArm = 0.017 * S;
        const pClamp = [armX, 0.028 * S, armZ];
        const pElbow = [armX - 0.08 * S, 0.24 * S, armZ - 0.02 * S];
        const pVesa = [0, 0.35 * S, -L.deskD * 0.26];

        makeStrutBetween('monitor_arm_lower', pClamp, pElbow, rArm, matFrame, { parent: deskLiftOff, embed: 0.012 * S });
        const armKnuckle = makeMesh('monitor_arm_knuckle', makeRoundedBox(0.046 * S, 0.048 * S, 0.046 * S, 0.012 * S, 2, 2.4), matTrim);
        armKnuckle.position.set(pElbow[0], pElbow[1], pElbow[2]);
        deskLiftOff.add(armKnuckle);
        makeStrutBetween('monitor_arm_upper', pElbow, [pVesa[0], pVesa[1], pVesa[2] - 0.022 * S], rArm * 0.88, matTrim, { parent: deskLiftOff, embed: 0.012 * S });

        const vesaPlate = makeMesh('monitor_vesa_plate', makeRoundedBox(0.11 * S, 0.11 * S, 0.020 * S, 0.006 * S, 1, 2.5), matRubber);
        vesaPlate.position.set(pVesa[0], pVesa[1], pVesa[2] - 0.018 * S);
        deskLiftOff.add(vesaPlate);

        const monW = Math.min(L.deskW * 0.52, 0.74 * S);
        const monH = 0.34 * S;
        const monD = 0.032 * S;
        const monitorChassis = markNamedPart(makeMesh('monitor_chassis', makeRecessedPanel(monW, monH, monD, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matRubber));
        monitorChassis.position.set(pVesa[0], pVesa[1], pVesa[2]);
        deskLiftOff.add(monitorChassis);

        const matMonitorUI = makeCanvasDecal('decal_monitor_telemetry', (ctx, w, h) => {
            ctx.fillStyle = '#0F172A';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#1E293B';
            ctx.fillRect(14, 14, w - 28, 30);
            ctx.fillStyle = '#38BDF8';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText('WORKSPACE OS  ·  SIT-STAND TELEMETRY', 24, 34, 340);
            ctx.fillStyle = '#94A3B8';
            ctx.font = 'bold 15px monospace';
            ctx.fillText(`H: ${liveHeightCm}cm`, w - 108, 34, 90);
            ctx.fillStyle = '#1E293B';
            ctx.fillRect(14, 56, 286, 184);
            ctx.fillRect(312, 56, 186, 86);
            ctx.fillRect(312, 154, 186, 86);
            const bars = [48, 82, 64, 118, 96, 134, 108, 124];
            bars.forEach((bh, idx) => {
                ctx.fillStyle = idx === 5 ? glowHex : '#3B82F6';
                ctx.fillRect(30 + idx * 32, 224 - bh, 20, bh);
            });
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText('STAND GOAL: 45m / 60m', 324, 84, 162);
            ctx.fillStyle = '#334155';
            ctx.fillRect(324, 100, 160, 14);
            ctx.fillStyle = glowHex;
            ctx.fillRect(324, 100, 120, 14);
            ctx.fillStyle = '#CBD5E1';
            ctx.fillText('FOCUS SESSION', 324, 182, 162);
            ctx.fillStyle = '#34D399';
            ctx.font = 'bold 24px monospace';
            ctx.fillText('01:24:08', 324, 218, 162);
        }, {
            width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
            emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.90 : 0.40,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
        });

        mountSurfaceDecal('monitor_screen_decal', monitorChassis, matMonitorUI, [monW - 0.032 * S, monH - 0.032 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.002 * S, parent: deskLiftOff
        });

        const monitorGlass = makeMesh('monitor_glass_pane', makeRoundedBox(monW - 0.030 * S, monH - 0.030 * S, 0.004 * S, 0.001 * S, 1, 2.2), matGlass, false);
        monitorGlass.position.set(pVesa[0], pVesa[1], pVesa[2] + monD * 0.5 - 0.004 * S);
        deskLiftOff.add(monitorGlass);

        const lightBar = makeMesh('monitor_light_bar', makeRoundedBox(monW * 0.62, 0.020 * S, 0.026 * S, 0.008 * S, 2, 2.4), matRubber);
        lightBar.position.set(pVesa[0], pVesa[1] + monH * 0.5 + 0.012 * S, pVesa[2] + 0.014 * S);
        const lightEmit = makeMesh('monitor_light_emitter', makeRoundedBox(monW * 0.56, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
        lightEmit.position.set(pVesa[0], pVesa[1] + monH * 0.5 + 0.002 * S, pVesa[2] + 0.020 * S);
        deskLiftOff.add(lightBar, lightEmit);

        const kbBody = makeMesh('desk_keyboard_body', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.016 * S, 0.125 * S, 0.006 * S, 2, 2.5)), matFrame);
        kbBody.position.set(-0.08 * S, 0.012 * S, 0.09 * S);
        kbBody.rotation.x = 0.06;
        const kbKeys = makeMesh('desk_keyboard_keys', makeRoundedBox(0.295 * S, 0.010 * S, 0.102 * S, 0.004 * S, 1, 2.4), matRubber);
        kbKeys.position.set(-0.08 * S, 0.020 * S, 0.088 * S);
        kbKeys.rotation.x = 0.06;
        const mouseBody = makeMesh('desk_mouse_body', makeRoundedBox(0.062 * S, 0.028 * S, 0.105 * S, 0.014 * S, 2, 2.2), matRubber);
        mouseBody.position.set(0.18 * S, 0.016 * S, 0.10 * S);
        mouseBody.rotation.y = -0.08;
        deskLiftOff.add(kbBody, kbKeys, mouseBody);

        const chargerPad = makeMesh('desk_charger_pad', makeRoundedBox(0.10 * S, 0.010 * S, 0.10 * S, 0.028 * S, 2, 2.4), matRubber);
        chargerPad.position.set(L.deskW * 0.34, 0.005 * S, -0.06 * S);
        const chargerLed = makeMesh('desk_charger_led', makeRoundedBox(0.024 * S, 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        chargerLed.position.set(L.deskW * 0.34, 0.009 * S, -0.012 * S);
        deskLiftOff.add(chargerPad, chargerLed);

        const rMug = 0.038 * S;
        const mugGeo = makeLatheProfile([[0, 0], [rMug * 0.92, 0], [rMug, 0.016 * S], [rMug, 0.092 * S], [rMug * 0.84, 0.092 * S], [rMug * 0.84, 0.014 * S], [0, 0.014 * S]], 14);
        const mugX = L.deskW * 0.36;
        const mugZ = 0.14 * S;
        const mug = makeMesh('desk_mug_body', mugGeo, matMug);
        mug.position.set(mugX, 0, mugZ);
        const mugHandleGeo = makeTaperedTube([
            [mugX + rMug * 0.85, 0.074 * S, mugZ],
            [mugX + rMug * 1.48, 0.068 * S, mugZ],
            [mugX + rMug * 1.48, 0.026 * S, mugZ],
            [mugX + rMug * 0.85, 0.020 * S, mugZ]
        ], 0.006 * S, 8, 6);
        const mugHandle = makeMesh('desk_mug_handle', mugHandleGeo, matMug);
        deskLiftOff.add(mug, mugHandle);
        mugGeo.dispose();
    }

    addSocket('tabletop_center', deskLiftOff, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', deskLiftOff, [0, 0, -L.deskD * 0.32], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', deskLiftOff, [L.deskW * 0.36, 0, 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseParts, { name: 'col_desk_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([topMesh, drawerBox], { name: 'col_desk_top', type: 'box', parentNode: deskLiftOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}