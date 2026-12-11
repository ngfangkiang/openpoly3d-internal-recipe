// Asset: rocket_rover_seat | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi rocket rover command seat with suspension base, sliding EVA gear tray,
// reclining composite shell, 4-point harness, asymmetric HUD/joystick armrests, and toggleable roll-cage + boost canisters.

export const meta = {
    id: 'rocket_rover_seat',
    name: 'Rocket Rover Pilot Seat',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pilot_seat', 'reclining_backrest', 'openable_drawer', 'rover_cockpit'],
    sceneTags: ['seat', 'chair', 'rover', 'rocket', 'space', 'cockpit', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.06 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Rover Hero', values: { colorway: 'lunar_white', accentColor: '', seatWidth: 0.62, hasRollCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Orbital Pod', values: { colorway: 'orbital_slate', accentColor: '', seatWidth: 0.54, hasRollCage: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Mars Cruiser', values: { colorway: 'mars_ochre', accentColor: '', seatWidth: 0.72, hasRollCage: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night EVA Telemetry', values: { colorway: 'lunar_white', accentColor: '#00E5FF', seatWidth: 0.60, hasRollCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Mars Seat', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', seatWidth: 0.66, hasRollCage: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_rover_console', 'eva_helmet_stand', 'space_cargo_locker', 'rover_wheel_bench'],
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

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.72, 0.62);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasRollCage, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { shell: '#E6ECF2', cushion: '#2F3846', frame: '#3B4350', metal: '#C2CDD8', harness: '#E05A2B', tank: '#D8E2EC', glow: '#00E5FF' },
        mars_ochre: { shell: '#D97B38', cushion: '#4A3426', frame: '#343A42', metal: '#D4A24C', harness: '#2F6FD6', tank: '#C86D2D', glow: '#FF9E2C' },
        orbital_slate: { shell: '#4E5866', cushion: '#252B34', frame: '#2A3038', metal: '#B8C4D0', harness: '#D4A24C', tank: '#647080', glow: '#38F2AF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.56 * S,
        seatY: 0.45 * S,
        skidW: (seatWidth + 0.04) * S,
        skidD: 0.64 * S,
        skidH: 0.045 * S,
        pedestalW: (seatWidth - 0.10) * S,
        pedestalH: 0.30 * S,
        pedestalD: 0.48 * S,
        trayW: (seatWidth - 0.16) * S,
        trayH: 0.11 * S,
        trayD: 0.42 * S,
        trayStroke: 0.28 * S,
        panH: 0.075 * S,
        cushionH: 0.085 * S,
        backH: 0.72 * S,
        backW: (seatWidth - 0.04) * S,
        backD: 0.105 * S,
        headW: 0.30 * S,
        headH: 0.20 * S,
        armY: 0.64 * S,
        armX: (seatWidth * 0.5 + 0.045) * S,
        rShock: 0.024 * S,
        rTube: 0.022 * S,
        rTank: 0.068 * S,
        tankH: 0.36 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_rover_shell', 'primary_surface', { color: pal.shell, roughness: 0.42, metalness: 0.06, weathering: 'subtle' });
    const matCushion = makeMat('mat_rover_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matFrame = makeMat('mat_rover_frame', 'secondary_trim', { color: pal.frame, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.74, weathering: 'subtle' });
    const matMetal = makeMat('mat_rover_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rover_rubber', 'secondary_trim', { color: '#242930', roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
    const matHarness = makeMat('mat_rover_harness', 'cloth_accent', { color: pal.harness, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTank = makeMat('mat_rover_tank', 'primary_surface', { color: pal.tank, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.45 });
    const matGlass = makeMat('mat_rover_glass', 'glass_clear', { color: '#9CE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_rover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_rover_hud_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ROVER-09 SYS', 30, 62, w - 60);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = '24px monospace';
        ctx.fillText('RCS: 98%  O2: OK', 30, 112, w - 60);
        for (let i = 0; i < 6; i++) {
            const barH = 40 + ((i * 23) % 75);
            ctx.fillStyle = i === 4 ? '#FF9E2C' : glowHex;
            ctx.fillRect(36 + i * 72, h - 42 - barH, 48, barH);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matRearPlate = makeCanvasDecal('mat_rover_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#252B34';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('ASTRO-ROVER', 34, 82, w - 68);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('UNIT MK-IV // EVA-SEAT', 34, 134, w - 68);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#E05A2B' : '#252B34';
            ctx.fillRect(34 + i * 54, 166, 44, 48);
        }
    }, { width: 512, height: 256, transparent: true, roughness: 0.44, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rover_shell) matByName.mat_rover_shell.color.set(p.shell);
        if (matByName.mat_rover_cushion) matByName.mat_rover_cushion.color.set(p.cushion);
        if (matByName.mat_rover_frame) matByName.mat_rover_frame.color.set(p.frame);
        if (matByName.mat_rover_metal) matByName.mat_rover_metal.color.set(p.metal);
        if (matByName.mat_rover_harness) matByName.mat_rover_harness.color.set(p.harness);
        if (matByName.mat_rover_tank) matByName.mat_rover_tank.color.set(p.tank);
        if (matByName.mat_rover_glow) {
            matByName.mat_rover_glow.color.set(g);
            setDayEmissive(matByName.mat_rover_glow, g, 0.28);
            setNightEmissive(matByName.mat_rover_glow, g, 1.55);
        }
        if (matByName.mat_rover_hud_screen) {
            setDayEmissive(matByName.mat_rover_hud_screen, g, 0.30);
            setNightEmissive(matByName.mat_rover_hud_screen, g, 1.15);
        }
    });

    // 1. Floor-bolted Rover Suspension Skid & Shock Pedestal
    const skidBase = markNamedPart(makeMesh('rover_skid_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, L.smooth)), matFrame));
    skidBase.position.set(0, L.skidH * 0.5, 0);
    animGroup.add(skidBase);

    const padGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.016 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0, 0.016 * S]], 6);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`rover_skid_rail_${sTag}`, makeRoundedBox(0.048 * S, 0.038 * S, L.skidD + 0.02 * S, 0.012 * S, 2, L.smooth), matShell);
        sideRail.position.set(sx * (L.skidW * 0.5 - 0.015 * S), L.skidH + 0.008 * S, 0);
        animGroup.add(sideRail);
        for (const sz of [-1, 1]) {
            const cTag = `${sTag}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.skidW * 0.5 - 0.04 * S);
            const pz = sz * (L.skidD * 0.5 - 0.05 * S);
            const footPad = makeMesh(`rover_foot_pad_${cTag}`, padGeo, matRubber);
            footPad.position.set(px, 0, pz);
            const footBolt = makeMesh(`rover_foot_bolt_${cTag}`, boltGeo, matMetal);
            footBolt.position.set(px, L.skidH - 0.002 * S, pz);
            animGroup.add(footPad, footBolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedestalY = L.skidH + L.pedestalH * 0.5 - 0.01 * S;
    const pedestalHousing = markNamedPart(makeMesh('rover_pedestal_housing', makeRecessedPanel(L.pedestalW, L.pedestalH, L.pedestalD, 0.028 * S, L.pedestalD * 0.78, 0.008 * S, { upAxis: '+z' }), matFrame));
    pedestalHousing.position.set(0, pedestalY, -0.02 * S);
    animGroup.add(pedestalHousing);

    const rearVentPanel = makeMesh('rover_pedestal_rear_vent', makeRecessedPanel(L.pedestalW * 0.82, L.pedestalH * 0.72, 0.034 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matShell);
    rearVentPanel.position.set(0, pedestalY, -L.pedestalD * 0.5 - 0.022 * S);
    animGroup.add(rearVentPanel);

    // Quad angled suspension damper struts from floor skid to seat cradle
    const shockSleeveGeo = makeLatheProfile([[0, 0], [L.rShock * 1.35, 0], [L.rShock * 1.35, 0.11 * S], [L.rShock * 1.15, 0.13 * S], [0, 0.13 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = [sx * (L.skidW * 0.44), L.skidH * 0.8, sz * (L.skidD * 0.34)];
            const pTop = [sx * (L.pedestalW * 0.48), L.seatY - L.panH * 0.65, sz * (L.pedestalD * 0.32)];
            makeStrutBetween(`rover_shock_rod_${tag}`, pBot, pTop, [L.rShock * 0.62, L.rShock * 0.62], matMetal, { parent: animGroup, embed: 0.016 * S });
            const sleeve = makeMesh(`rover_shock_coil_${tag}`, shockSleeveGeo, matHarness);
            sleeve.position.set((pBot[0] + pTop[0]) * 0.5, (pBot[1] + pTop[1]) * 0.5 - 0.05 * S, (pBot[2] + pTop[2]) * 0.5);
            animGroup.add(sleeve);
        }
    }
    shockSleeveGeo.dispose();

    // 2. Under-Seat Sliding EVA Gear Tray (prismatic_slide)
    const trayPivotY = L.skidH + L.trayH * 0.5 + 0.055 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, trayPivotY, L.pedestalD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh('rover_gear_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFace = makeMesh('rover_gear_tray_face', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.024 * S, L.trayH + 0.018 * S, 0.028 * S, 0.008 * S, 2, L.smooth)), matShell);
    trayFace.position.set(0, 0, 0.010 * S);
    const trayHandle = makeMesh('rover_gear_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, L.smooth)), matMetal);
    trayHandle.position.set(0, 0.006 * S, 0.032 * S);
    const trayLed = makeMesh('rover_gear_tray_led', makeRoundedBox(0.055 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    trayLed.position.set(L.trayW * 0.34, 0.028 * S, 0.026 * S);
    drawerOff.add(trayBox, trayFace, trayHandle, trayLed);

    // 3. Sculpted Bucket Seat Pan, Cushions & Thigh Bolsters
    const seatPanY = L.seatY - L.cushionH - L.panH * 0.42;
    const seatPan = markNamedPart(makeMesh('rover_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.panH, L.seatD, 0.026 * S, 2, L.smooth)), matShell));
    seatPan.position.set(0, seatPanY, 0.01 * S);
    animGroup.add(seatPan);

    const seatCushionMain = markNamedPart(makeMesh('rover_seat_cushion', makeRoundedBox(L.seatW * 0.72, L.cushionH, L.seatD * 0.86, 0.036 * S, 3, 2.2), matCushion));
    seatCushionMain.position.set(0, L.seatY - L.cushionH * 0.5, 0.02 * S);
    animGroup.add(seatCushionMain);

    const frontThighRoll = makeMesh('rover_thigh_front_roll', makeRoundedBox(L.seatW * 0.68, L.cushionH * 0.82, 0.11 * S, 0.034 * S, 2, 2.2), matCushion);
    frontThighRoll.position.set(0, L.seatY - L.cushionH * 0.52, L.seatD * 0.40);
    animGroup.add(frontThighRoll);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bolster = markNamedPart(makeMesh(`rover_seat_bolster_${tag}`, makeRoundedBox(0.115 * S, 0.135 * S, L.seatD * 0.88, 0.038 * S, 2, 2.25), matCushion));
        bolster.position.set(sx * (L.seatW * 0.5 - 0.055 * S), L.seatY - 0.01 * S, 0.01 * S);
        bolster.rotation.z = -sx * 0.18;
        const bolsterGuard = makeMesh(`rover_bolster_guard_${tag}`, makeRoundedBox(0.036 * S, 0.11 * S, L.seatD * 0.78, 0.012 * S, 2, L.smooth), matShell);
        bolsterGuard.position.set(sx * (L.seatW * 0.5 + 0.002 * S), L.seatY - 0.035 * S, 0.01 * S);
        animGroup.add(bolster, bolsterGuard);
    }

    // 4. Armrests with Asymmetric Hero Accents (Left HUD Telemetry Pad / Right Flight Joystick)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * L.armX;
        makeStrutBetween(`rover_arm_post_f_${tag}`, [sx * (L.seatW * 0.44), seatPanY, 0.10 * S], [ax, L.armY - 0.03 * S, 0.12 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`rover_arm_post_b_${tag}`, [sx * (L.seatW * 0.44), seatPanY, -0.14 * S], [ax, L.armY - 0.03 * S, -0.14 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const armHousing = markNamedPart(makeMesh(`rover_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.052 * S, 0.40 * S, 0.018 * S, 2, L.smooth)), matShell));
        armHousing.position.set(ax, L.armY, -0.01 * S);
        const armPad = makeMesh(`rover_arm_pad_${tag}`, makeRoundedBox(0.082 * S, 0.032 * S, 0.24 * S, 0.014 * S, 2, 2.2), matCushion);
        armPad.position.set(ax, L.armY + 0.030 * S, -0.07 * S);
        animGroup.add(armHousing, armPad);
    }

    // Left Armrest (+X): Angled Rover Telemetry HUD Pod
    const hudPod = markNamedPart(makeMesh('rover_left_hud_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.19 * S, 0.010 * S, 2, L.smooth)), matFrame));
    hudPod.position.set(L.armX + 0.01 * S, L.armY + 0.042 * S, 0.15 * S);
    hudPod.rotation.set(0.32, -0.22, 0);
    animGroup.add(hudPod);
    mountSurfaceDecal('rover_left_hud_screen', hudPod, matHudDecal, [0.115 * S, 0.155 * S], { face: '+y', surfaceOffset: 0.004 * S });

    // Right Armrest (-X): Sculpted Rocket Flight Joystick & Throttle Lever
    const stickX = -L.armX;
    const stickZ = 0.13 * S;
    const bootGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.024 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 10);
    const stickBoot = makeMesh('rover_joystick_boot', bootGeo, matRubber);
    stickBoot.position.set(stickX, L.armY + 0.020 * S, stickZ);
    const gripGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.020 * S, 0.055 * S], [0.024 * S, 0.105 * S], [0.018 * S, 0.135 * S], [0, 0.142 * S]], 10);
    const stickGrip = markNamedPart(makeMesh('rover_flight_joystick', gripGeo, matFrame));
    stickGrip.position.set(stickX, L.armY + 0.056 * S, stickZ);
    stickGrip.rotation.x = 0.14;
    const stickCap = makeMesh('rover_joystick_trigger', makeRoundedBox(0.026 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matHarness);
    stickCap.position.set(stickX, L.armY + 0.188 * S, stickZ + 0.022 * S);
    animGroup.add(stickBoot, stickGrip, stickCap);
    bootGeo.dispose();
    gripGeo.dispose();

    // 5. Articulated Reclining Backrest (hinge_mechanism)
    const hingeY = L.seatY - 0.02 * S;
    const hingeZ = -L.seatD * 0.42;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'seat_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 8] }, defaultOpenRatio: openAmount
    }));
    const reclineRad = -0.14 - openAmount * 0.24;
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineRad, 0, 0] });

    // Dual Side Hinge Knuckles connecting seat pan to backrest
    const knuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.044 * S, -0.022 * S], [0.048 * S, 0], [0.044 * S, 0.022 * S], [0, 0.022 * S]], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const kn = makeMesh(`rover_hinge_knuckle_${tag}`, knuckleGeo, matMetal);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sx * (L.seatW * 0.5 + 0.006 * S), hingeY, hingeZ);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    // Backrest Composite Shell & Lumbar/Shoulder Cushions
    const backShell = markNamedPart(makeMesh('rover_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.032 * S, 2, L.smooth, 0.90)), matShell));
    backShell.position.set(0, L.backH * 0.5, 0);
    backrestOff.add(backShell);

    const lumbarCushion = makeMesh('rover_lumbar_cushion', makeRoundedBox(L.backW * 0.68, L.backH * 0.34, 0.088 * S, 0.034 * S, 3, 2.2), matCushion);
    lumbarCushion.position.set(0, L.backH * 0.24, L.backD * 0.42);
    const upperCushion = makeMesh('rover_upper_back_cushion', makeRoundedBox(L.backW * 0.64, L.backH * 0.44, 0.082 * S, 0.032 * S, 3, 2.2), matCushion);
    upperCushion.position.set(0, L.backH * 0.64, L.backD * 0.40);
    backrestOff.add(lumbarCushion, upperCushion);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shBolster = makeMesh(`rover_shoulder_bolster_${tag}`, makeRoundedBox(0.105 * S, L.backH * 0.78, 0.115 * S, 0.036 * S, 2, 2.25), matCushion);
        shBolster.position.set(sx * (L.backW * 0.42), L.backH * 0.48, L.backD * 0.38);
        shBolster.rotation.y = -sx * 0.22;
        backrestOff.add(shBolster);
    }

    // Rear Backrest Service Bay, Cooling Louvers & Serial Placard (BACK 3/4 polish)
    const rearBay = markNamedPart(makeMesh('rover_back_service_bay', makeRecessedPanel(L.backW * 0.68, L.backH * 0.56, 0.042 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearBay.position.set(0, L.backH * 0.48, -L.backD * 0.5 - 0.012 * S);
    backrestOff.add(rearBay);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`rover_back_louver_${i + 1}`, makeRoundedBox(L.backW * 0.52, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
        louver.position.set(0, L.backH * (0.30 + i * 0.075), -L.backD * 0.5 - 0.024 * S);
        louver.rotation.x = 0.28;
        backrestOff.add(louver);
    }

    const plateMount = makeMesh('rover_rear_plate_mount', makeRoundedBox(0.22 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.5), matFrame);
    plateMount.position.set(0, L.backH * 0.80, -L.backD * 0.5 - 0.008 * S);
    backrestOff.add(plateMount);
    mountSurfaceDecal('rover_rear_serial_decal', plateMount, matRearPlate, [0.195 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.004 * S });

    // Winged EVA Helmet Headrest
    const neckPost = makeMesh('rover_headrest_neck', makeRoundedBox(0.14 * S, 0.09 * S, 0.065 * S, 0.016 * S, 2, L.smooth), matFrame);
    neckPost.position.set(0, L.backH + 0.02 * S, 0);
    const headShell = markNamedPart(makeMesh('rover_headrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, 0.105 * S, 0.036 * S, 2, L.smooth)), matShell));
    headShell.position.set(0, L.backH + L.headH * 0.55, 0.015 * S);
    const headPad = makeMesh('rover_headrest_pad', makeRoundedBox(L.headW * 0.82, L.headH * 0.78, 0.072 * S, 0.030 * S, 3, 2.2), matCushion);
    headPad.position.set(0, L.backH + L.headH * 0.55, 0.048 * S);
    backrestOff.add(neckPost, headShell, headPad);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const earWing = makeMesh(`rover_head_wing_${tag}`, makeRoundedBox(0.055 * S, L.headH * 0.82, 0.13 * S, 0.018 * S, 2, L.smooth), matShell);
        earWing.position.set(sx * (L.headW * 0.5 + 0.015 * S), L.backH + L.headH * 0.55, 0.045 * S);
        earWing.rotation.y = -sx * 0.34;
        backrestOff.add(earWing);
    }

    // Dual 4-Point Rocket Harness Straps & Center Clasp
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strapPts = [
            [sx * 0.125 * S, L.backH * 0.90, -0.01 * S],
            [sx * 0.120 * S, L.backH * 0.86, L.backD * 0.78],
            [sx * 0.105 * S, L.backH * 0.56, L.backD * 0.88],
            [sx * 0.068 * S, L.backH * 0.24, L.backD * 0.86],
            [sx * 0.038 * S, L.backH * 0.14, L.backD * 0.82]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 12, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1] });
        const strapMesh = makeMesh(`rover_harness_strap_${tag}`, strapGeo, matHarness);
        backrestOff.add(strapMesh);
    }
    const buckleClasp = markNamedPart(makeMesh('rover_harness_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.034 * S, 0.014 * S, 2, L.smooth)), matMetal));
    buckleClasp.position.set(0, L.backH * 0.16, L.backD * 0.84);
    const buckleBtn = makeMesh('rover_buckle_release', makeRoundedBox(0.034 * S, 0.030 * S, 0.016 * S, 0.006 * S, 1, 2.5), matHarness);
    buckleBtn.position.set(0, L.backH * 0.16, L.backD * 0.96);
    backrestOff.add(buckleClasp, buckleBtn);

    // 6. Structure Knob (hasRollCage): Overhead Tubular Roll-Bar, Beacon Lamp, Whip Antenna & Twin Rear O2 Canisters
    if (hasRollCage) {
        const hoopX = L.backW * 0.46;
        const hoopTopY = L.backH + L.headH + 0.11 * S;
        const hoopPts = [
            [-hoopX, L.backH * 0.58, -L.backD * 0.30],
            [-hoopX * 1.04, L.backH * 0.92, -L.backD * 0.36],
            [-hoopX * 0.72, hoopTopY, -L.backD * 0.24],
            [0, hoopTopY + 0.025 * S, -L.backD * 0.18],
            [hoopX * 0.72, hoopTopY, -L.backD * 0.24],
            [hoopX * 1.04, L.backH * 0.92, -L.backD * 0.36],
            [hoopX, L.backH * 0.58, -L.backD * 0.30]
        ];
        const rollBar = markNamedPart(makeMesh('rover_overhead_rollbar', makeTaperedTube(hoopPts, L.rTube, 20, 8), matFrame));
        backrestOff.add(rollBar);

        // Top-Center Rover Beacon Work-Light Pod
        const lampHousing = markNamedPart(makeMesh('rover_beacon_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.095 * S, 0.018 * S, 2, L.smooth)), matShell));
        lampHousing.position.set(0, hoopTopY + 0.048 * S, -L.backD * 0.14);
        const lampCore = makeMesh('rover_beacon_core', makeRoundedBox(0.115 * S, 0.028 * S, 0.022 * S, 0.008 * S, 1, 2.5), matGlow, false);
        lampCore.position.set(0, hoopTopY + 0.048 * S, -L.backD * 0.14 + 0.040 * S);
        const lampLens = makeMesh('rover_beacon_lens', makeRoundedBox(0.128 * S, 0.038 * S, 0.016 * S, 0.008 * S, 1, 2.5), matGlass, false);
        lampLens.position.set(0, hoopTopY + 0.048 * S, -L.backD * 0.14 + 0.050 * S);
        backrestOff.add(lampHousing, lampCore, lampLens);

        // Asymmetric Left Whip Antenna on Upper Roll-Bar Shoulder
        const antBasePos = [hoopX * 0.88, hoopTopY - 0.03 * S, -L.backD * 0.28];
        const antPts = [
            antBasePos,
            [antBasePos[0] + 0.02 * S, antBasePos[1] + 0.14 * S, antBasePos[2] - 0.03 * S],
            [antBasePos[0] + 0.04 * S, antBasePos[1] + 0.28 * S, antBasePos[2] - 0.08 * S]
        ];
        const antMesh = makeMesh('rover_comm_antenna', makeTaperedTube(antPts, [0.009 * S, 0.006 * S, 0.004 * S], 10, 6), matMetal);
        const antTip = makeMesh('rover_antenna_beacon', new THREE.SphereGeometry(0.013 * S, 8, 6), matGlow, false);
        antTip.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
        backrestOff.add(antMesh, antTip);

        // Twin Pressurized Rear EVA O2 / Boost Canisters
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.72, 0.015 * S], [L.rTank, 0.055 * S],
            [L.rTank, L.tankH - 0.065 * S], [L.rTank * 0.65, L.tankH - 0.02 * S],
            [L.rTank * 0.34, L.tankH], [L.rTank * 0.34, L.tankH + 0.035 * S], [0, L.tankH + 0.035 * S]
        ], 12);
        const bandGeo = makeLatheProfile([[0, -0.014 * S], [L.rTank * 1.08, -0.014 * S], [L.rTank * 1.08, 0.014 * S], [0, 0.014 * S]], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tx = sx * (L.backW * 0.30);
            const ty = L.backH * 0.18;
            const tz = -L.backD * 0.5 - L.rTank - 0.026 * S;
            const tank = markNamedPart(makeMesh(`rover_o2_tank_${tag}`, tankGeo, matTank));
            tank.position.set(tx, ty, tz);
            const bandLow = makeMesh(`rover_tank_band_low_${tag}`, bandGeo, matMetal);
            bandLow.position.set(tx, ty + L.tankH * 0.28, tz);
            const bandHigh = makeMesh(`rover_tank_band_high_${tag}`, bandGeo, matMetal);
            bandHigh.position.set(tx, ty + L.tankH * 0.72, tz);
            backrestOff.add(tank, bandLow, bandHigh);
            makeStrutBetween(`rover_tank_clamp_${tag}`, [tx, ty + L.tankH * 0.5, -L.backD * 0.44], [tx, ty + L.tankH * 0.5, tz], 0.018 * S, matFrame, { parent: backrestOff, embed: 0.014 * S });
        }
        tankGeo.dispose();
        bandGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, hasRollCage ? L.backH + L.headH + 0.19 * S : L.backH + L.headH + 0.06 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([skidBase, pedestalHousing, seatPan], { name: 'col_rover_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, headShell], { name: 'col_rover_seat_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}