// Asset: external_rover_seat | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: EVA external rover command seat with suspension plinth, sliding battery drawer, hinged restraint bar, roll cage & telemetry console.

export const meta = {
    id: 'external_rover_seat',
    name: 'External Rover Seat',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'safety_restraint', 'telemetry_console'],
    sceneTags: ['rover', 'seat', 'chair', 'eva', 'space', 'industrial', 'telemetry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.56, max: 0.72, step: 0.04 },
        equipmentKit: { type: 'select', group: 'structure', default: 'full_eva', options: ['full_eva', 'telemetry_pro', 'minimal_frame'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar EVA Command Seat', values: { colorway: 'lunar_white', accentColor: '', seatWidth: 0.64, equipmentKit: 'full_eva', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Utility Frame', values: { colorway: 'orbital_slate', accentColor: '', seatWidth: 0.56, equipmentKit: 'minimal_frame', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Mars Heavy Open Rig', values: { colorway: 'mars_ochre', accentColor: '', seatWidth: 0.72, equipmentKit: 'full_eva', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Telemetry Ops', values: { colorway: 'lunar_white', accentColor: '#00E5FF', seatWidth: 0.64, equipmentKit: 'telemetry_pro', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mars Telemetry Rig', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', seatWidth: 0.68, equipmentKit: 'telemetry_pro', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_cargo_rack', 'eva_control_pedestal', 'rover_battery_pack', 'pressurized_airlock_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.56, 0.72, 0.64);
    const equipmentKit = pick(options.equipmentKit, ['full_eva', 'telemetry_pro', 'minimal_frame'], 'full_eva');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, equipmentKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const hasRollCage = equipmentKit === 'full_eva';
    const hasSideConsole = equipmentKit === 'full_eva' || equipmentKit === 'telemetry_pro';
    const hasRearTanks = equipmentKit === 'full_eva';

    const PALETTES = {
        lunar_white: { frame: '#DCE3EC', cushion: '#3A4658', metal: '#B8C4D0', dark: '#2E333B', brass: '#D4A24C', glow: '#00E5FF', stripe: '#E07A2F' },
        mars_ochre: { frame: '#C96A32', cushion: '#443832', metal: '#A8B2BC', dark: '#2B2D32', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#F2E5C6' },
        orbital_slate: { frame: '#4C5664', cushion: '#2B3648', metal: '#C4D0DC', dark: '#22262E', brass: '#C99846', glow: '#38F2A6', stripe: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.54 * S,
        seatH: 0.45 * S,
        plinthH: 0.055 * S,
        panThick: 0.055 * S,
        cushionH: 0.068 * S,
        backH: 0.56 * S,
        backTopY: 1.03 * S,
        rollTopY: 1.24 * S,
        armY: 0.65 * S,
        drawerW: (seatWidth - 0.16) * S,
        drawerH: 0.13 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        rTube: 0.019 * S,
        rShock: 0.022 * S,
        rTank: 0.052 * S,
        rBolt: 0.015 * S,
        rBeacon: 0.036 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matFrame = makeMat('mat_rover_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matCushion = makeMat('mat_rover_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rover_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_rover_dark', 'secondary_trim', { color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matBrass = makeMat('mat_rover_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matStripe = makeMat('mat_rover_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.50, metalness: 0.06 });
    const matGlass = makeMat('mat_rover_glass', 'glass_clear', { color: '#9EE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_rover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalHud = makeCanvasDecal('decal_rover_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0A131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('EVA ROVER-04', 32, 68, w - 64);
        ctx.fillStyle = '#9AE8FF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('O2  98%  BAT 94%', 32, 128, w - 64);
        ctx.fillStyle = '#193549';
        ctx.fillRect(32, 158, w - 64, 30);
        ctx.fillStyle = glowHex;
        ctx.fillRect(32, 158, (w - 64) * 0.88, 30);
        ctx.strokeStyle = '#38C8FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(32, 260); ctx.lineTo(120, 230); ctx.lineTo(200, 275); ctx.lineTo(290, 215); ctx.lineTo(390, 250); ctx.lineTo(w - 32, 225);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TRACTION: LOCKED', 32, h - 38, w - 64);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_rover_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 18, 0); ctx.lineTo(i - 10, 22); ctx.lineTo(i - 28, 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('EVA-SEAT // MK-4', 18, 68, w - 36);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MAX LOAD 180 KG', 18, 104, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rover_frame) matByName.mat_rover_frame.color.set(p.frame);
        if (matByName.mat_rover_cushion) matByName.mat_rover_cushion.color.set(p.cushion);
        if (matByName.mat_rover_metal) matByName.mat_rover_metal.color.set(p.metal);
        if (matByName.mat_rover_dark) matByName.mat_rover_dark.color.set(p.dark);
        if (matByName.mat_rover_stripe) matByName.mat_rover_stripe.color.set(p.stripe);
        if (matByName.mat_rover_glow) {
            matByName.mat_rover_glow.color.set(g);
            setDayEmissive(matByName.mat_rover_glow, g, 0.25);
            setNightEmissive(matByName.mat_rover_glow, g, 1.45);
        }
        if (matByName.decal_rover_hud) {
            setDayEmissive(matByName.decal_rover_hud, g, 0.30);
            setNightEmissive(matByName.decal_rover_hud, g, 0.95);
        }
    });

    // 1. Bolted Rover Deck Plinth & Shock-Absorber Pedestal
    const plinth = markNamedPart(makeMesh('rover_deck_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.08 * S, L.plinthH, L.seatD + 0.08 * S, 0.014 * S, 2, smooth)), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.014 * S], [L.rBolt * 0.85, 0.026 * S], [0, 0.026 * S]], 6);
    const lugW = 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.seatW * 0.5 + 0.03 * S);
            const lz = sz * (L.seatD * 0.5 + 0.02 * S);
            const lug = makeMesh(`deck_tie_lug_${tag}`, makeRoundedBox(lugW, 0.032 * S, lugW, 0.008 * S, 2, smooth), matMetal);
            lug.position.set(lx, 0.016 * S, lz);
            const bolt = makeMesh(`deck_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(lx, 0.028 * S, lz);
            animGroup.add(lug, bolt);
        }
    }
    boltGeo.dispose();

    const panY = L.seatH - L.cushionH - L.panThick * 0.5;
    const shockGeo = makeLatheProfile([
        [0, 0], [L.rShock * 1.1, 0], [L.rShock * 1.1, 0.12 * S],
        [L.rShock * 1.35, 0.13 * S], [L.rShock * 1.35, 0.155 * S], [L.rShock * 0.85, 0.16 * S],
        [L.rShock * 1.35, 0.18 * S], [L.rShock * 1.35, 0.205 * S], [L.rShock * 0.85, 0.21 * S],
        [L.rShock * 1.35, 0.23 * S], [L.rShock * 1.35, 0.255 * S], [L.rShock * 0.72, 0.26 * S],
        [L.rShock * 0.72, 0.31 * S], [0, 0.31 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const legX = sx * (L.seatW * 0.5 - 0.05 * S);
        makeStrutBetween(`pedestal_leg_front_${tag}`, [legX, L.plinthH - 0.01 * S, L.seatD * 0.36], [legX, panY, L.seatD * 0.28], L.rTube, matMetal, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`pedestal_leg_rear_${tag}`, [legX, L.plinthH - 0.01 * S, -L.seatD * 0.36], [legX, panY, -L.seatD * 0.28], L.rTube, matMetal, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`pedestal_diag_${tag}`, [legX, L.plinthH + 0.01 * S, -L.seatD * 0.30], [legX, panY - 0.01 * S, L.seatD * 0.24], L.rTube * 0.78, matDark, { parent: animGroup, embed: 0.016 * S });
        const shock = markNamedPart(makeMesh(`suspension_shock_${tag}`, shockGeo, matBrass));
        shock.position.set(sx * (L.seatW * 0.5 - 0.095 * S), L.plinthH - 0.01 * S, -L.seatD * 0.06);
        animGroup.add(shock);
    }
    shockGeo.dispose();

    // 2. Under-Seat Recessed Battery Bay & Sliding EVA Tool Drawer
    const drawerCenterY = L.plinthH + L.drawerH * 0.5 + 0.065 * S;
    const bayHousing = markNamedPart(makeMesh('battery_bay_housing', makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.05 * S, L.drawerD + 0.04 * S, 0.025 * S, L.drawerD * 0.88, 0.008 * S, { upAxis: '+z' }), matFrame));
    bayHousing.position.set(0, drawerCenterY, -0.02 * S);
    animGroup.add(bayHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_battery_pivot', animGroup, [0, drawerCenterY, L.drawerD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('battery_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.02 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('battery_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, smooth)), matFrame);
    drawerFront.position.set(0, 0, 0.01 * S);
    const drawerHandle = makeMesh('battery_drawer_handle', makeRoundedBox(0.14 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, smooth), matMetal);
    drawerHandle.position.set(0, 0, 0.03 * S);
    const drawerLed = makeMesh('battery_charge_led', makeRoundedBox(0.065 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, smooth), matGlow, false);
    drawerLed.position.set(L.drawerW * 0.34, L.drawerH * 0.24, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerLed);

    // 3. Contoured Seat Pan & Segmented EVA Cushions
    const seatPan = markNamedPart(makeMesh('seat_chassis_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.panThick, L.seatD, 0.018 * S, 2, smooth)), matFrame));
    seatPan.position.set(0, panY, 0);
    animGroup.add(seatPan);

    const seatCushion = markNamedPart(makeMesh('seat_main_cushion', makeRoundedBox(L.seatW - 0.12 * S, L.cushionH, L.seatD - 0.08 * S, 0.028 * S, 3, 2.25), matCushion));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.02 * S);
    animGroup.add(seatCushion);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_thigh_bolster_${tag}`, makeRoundedBox(0.075 * S, L.cushionH + 0.028 * S, L.seatD - 0.09 * S, 0.024 * S, 2, 2.3), matCushion);
        bolster.position.set(sx * (L.seatW * 0.5 - 0.048 * S), L.seatH - L.cushionH * 0.36, 0.01 * S);
        bolster.rotation.z = sx * 0.14;
        animGroup.add(bolster);
    }

    // 4. Sculpted Backrest Shell, Lumbar Pads & Rear Service Details
    const backTiltX = -0.16;
    const backBaseY = panY + 0.02 * S;
    const backBaseZ = -L.seatD * 0.44;
    const backShell = markNamedPart(makeMesh('backrest_armor_shell', makeRecessedPanel(L.seatW - 0.06 * S, L.backH, 0.068 * S, 0.045 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' }), matFrame));
    backShell.position.set(0, backBaseY + L.backH * 0.5, backBaseZ - 0.03 * S);
    backShell.rotation.x = backTiltX;
    animGroup.add(backShell);

    const lumbarPad = markNamedPart(makeMesh('backrest_lumbar_pad', makeCurvedPatch(L.seatW - 0.14 * S, L.backH * 0.44, 0.055 * S, -0.32, 0.06, { segX: 10, segY: 6 }), matCushion));
    lumbarPad.position.set(0, backBaseY + L.backH * 0.30, backBaseZ + 0.03 * S);
    lumbarPad.rotation.x = backTiltX;
    const upperPad = makeMesh('backrest_upper_pad', makeCurvedPatch(L.seatW - 0.12 * S, L.backH * 0.40, 0.052 * S, -0.28, 0.04, { segX: 10, segY: 6 }), matCushion);
    upperPad.position.set(0, backBaseY + L.backH * 0.74, backBaseZ - 0.01 * S);
    upperPad.rotation.x = backTiltX;
    const headrest = markNamedPart(makeMesh('eva_helmet_headrest', makeRoundedBox(0.28 * S, 0.14 * S, 0.082 * S, 0.026 * S, 2, 2.35), matCushion));
    headrest.position.set(0, L.backTopY - 0.02 * S, backBaseZ - 0.045 * S);
    headrest.rotation.x = backTiltX * 0.7;
    const headrestTrim = makeMesh('headrest_accent_band', makeRoundedBox(0.295 * S, 0.032 * S, 0.088 * S, 0.010 * S, 2, smooth), matStripe);
    headrestTrim.position.set(0, L.backTopY - 0.085 * S, backBaseZ - 0.038 * S);
    headrestTrim.rotation.x = backTiltX * 0.7;
    animGroup.add(lumbarPad, upperPad, headrest, headrestTrim);

    // Rear Plaque & Nameplate (Back 3/4 Detail)
    const rearPlaque = makeMesh('rear_serial_plaque', makeRoundedBox(0.22 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, smooth), matDark);
    mountOnBounds(rearPlaque, backShell, '-z', 0.004 * S, [0, 0.12 * S, 0], animGroup);
    mountSurfaceDecal('rear_plaque_decal', rearPlaque, decalPlaque, [0.195 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

    // Rear Ribbed Spine Brackets connecting Pan to Backrest
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.seatW * 0.5 - 0.04 * S);
        makeStrutBetween(`backrest_spine_${tag}`, [rx, panY, -L.seatD * 0.34], [rx, L.backTopY - 0.04 * S, backBaseZ - 0.055 * S], L.rTube, matMetal, { parent: animGroup, embed: 0.018 * S });
    }

    // 5. Hinged Safety Restraint Lap Bar (Zeroed Pivot + Offset Sink)
    const hingeY = L.armY + 0.02 * S;
    const hingeZ = backBaseZ + 0.05 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'restraint_bar', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'restraint_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

    const barHalfW = L.seatW * 0.5 + 0.025 * S;
    const barFwdZ = L.seatD * 0.68;
    const restraintTube = markNamedPart(makeMesh('safety_restraint_bar', makeTaperedTube([
        [-barHalfW, 0, 0],
        [-barHalfW, -0.02 * S, barFwdZ * 0.55],
        [-barHalfW * 0.86, -0.03 * S, barFwdZ],
        [0, -0.03 * S, barFwdZ + 0.03 * S],
        [barHalfW * 0.86, -0.03 * S, barFwdZ],
        [barHalfW, -0.02 * S, barFwdZ * 0.55],
        [barHalfW, 0, 0]
    ], L.rTube * 0.86, 28, 10), matBrass));
    const lapPad = makeMesh('restraint_lap_pad', makeRoundedBox(L.seatW * 0.56, 0.046 * S, 0.058 * S, 0.018 * S, 2, 2.3), matDark);
    lapPad.position.set(0, -0.03 * S, barFwdZ + 0.025 * S);
    leverOff.add(restraintTube, lapPad);

    const trunnionGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`restraint_trunnion_${tag}`, trunnionGeo, matMetal);
        knuckle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knuckle.position.set(sx * (barHalfW - 0.02 * S), hingeY, hingeZ);
        animGroup.add(knuckle);
    }
    trunnionGeo.dispose();

    // 6. Armrests & Optional Telemetry Console / Joystick
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.seatW * 0.5 + 0.035 * S);
        makeStrutBetween(`armrest_post_${tag}`, [sx * (L.seatW * 0.5 - 0.02 * S), panY, 0.02 * S], [ax, L.armY - 0.03 * S, 0.04 * S], L.rTube * 0.82, matMetal, { parent: animGroup, embed: 0.016 * S });
        const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, makeRoundedBox(0.088 * S, 0.042 * S, 0.34 * S, 0.014 * S, 2, smooth), matDark));
        armPad.position.set(ax, L.armY - 0.015 * S, 0.03 * S);
        animGroup.add(armPad);
    }

    if (hasSideConsole) {
        // Right armrest (-X): Rover Drive Joystick & Telemetry HUD Pod
        const rx = -(L.seatW * 0.5 + 0.045 * S);
        const consolePod = markNamedPart(makeMesh('telemetry_console_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.055 * S, 0.22 * S, 0.012 * S, 2, smooth)), matFrame));
        consolePod.position.set(rx - 0.03 * S, L.armY + 0.022 * S, 0.22 * S);
        consolePod.rotation.x = 0.28;
        animGroup.add(consolePod);
        mountSurfaceDecal('telemetry_hud_screen', consolePod, decalHud, [0.125 * S, 0.085 * S], { face: '+y', offsetUV: [0, -0.045 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

        const stickGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.020 * S, 0.022 * S], [0.010 * S, 0.055 * S], [0.018 * S, 0.095 * S], [0.020 * S, 0.135 * S], [0.014 * S, 0.15 * S], [0, 0.15 * S]], 10);
        const stick = markNamedPart(makeMesh('rover_drive_joystick', stickGeo, matDark));
        stick.position.set(rx - 0.03 * S, L.armY + 0.035 * S, 0.29 * S);
        stick.rotation.x = 0.12;
        const stickTrigger = makeMesh('joystick_cap_led', makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, smooth), matStripe);
        stickTrigger.position.set(rx - 0.03 * S, L.armY + 0.175 * S, 0.308 * S);
        animGroup.add(stick, stickTrigger);
        stickGeo.dispose();

        // Left armrest (+X): Switchboard Pod & E-Stop Button
        const lx = L.seatW * 0.5 + 0.045 * S;
        const switchPod = markNamedPart(makeMesh('left_switchboard_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.048 * S, 0.16 * S, 0.010 * S, 2, smooth)), matFrame));
        switchPod.position.set(lx + 0.018 * S, L.armY + 0.018 * S, 0.18 * S);
        const eStop = makeMesh('emergency_stop_btn', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10), matStripe);
        eStop.position.set(lx + 0.018 * S, L.armY + 0.040 * S, 0.215 * S);
        animGroup.add(switchPod, eStop);
    }

    // 7. Optional Overhead Roll-Cage Hoop, EVA Beacon, Whip Antenna & Rear O2 Tanks
    if (hasRollCage) {
        const hoopHalfW = L.seatW * 0.5 - 0.04 * S;
        const hoopZ = backBaseZ - 0.075 * S;
        const rollCage = markNamedPart(makeMesh('overhead_roll_cage', makeTaperedTube([
            [-hoopHalfW, panY + 0.08 * S, backBaseZ - 0.01 * S],
            [-hoopHalfW, L.backTopY - 0.06 * S, hoopZ],
            [-hoopHalfW * 0.72, L.rollTopY, hoopZ - 0.02 * S],
            [0, L.rollTopY + 0.02 * S, hoopZ - 0.02 * S],
            [hoopHalfW * 0.72, L.rollTopY, hoopZ - 0.02 * S],
            [hoopHalfW, L.backTopY - 0.06 * S, hoopZ],
            [hoopHalfW, panY + 0.08 * S, backBaseZ - 0.01 * S]
        ], L.rTube * 1.12, 30, 10), matMetal));
        animGroup.add(rollCage);

        const beaconBase = makeMesh('eva_beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.1, 0], [L.rBeacon, 0.032 * S], [0, 0.032 * S]], 12), matDark);
        beaconBase.position.set(0, L.rollTopY + 0.03 * S, hoopZ - 0.02 * S);
        const beaconCore = makeMesh('eva_beacon_core', makeLatheProfile([[0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.52, 0.046 * S], [0, 0.056 * S]], 10), matGlow, false);
        beaconCore.position.set(0, L.rollTopY + 0.055 * S, hoopZ - 0.02 * S);
        const beaconDome = markNamedPart(makeMesh('eva_beacon_dome', makeLatheProfile([[0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.045 * S], [L.rBeacon * 0.65, 0.076 * S], [0, 0.084 * S]], 14), matGlass, false));
        beaconDome.position.set(0, L.rollTopY + 0.055 * S, hoopZ - 0.02 * S);
        animGroup.add(beaconBase, beaconCore, beaconDome);

        // Asymmetric Whip Antenna on Rear-Left Roll Hoop
        const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.042 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, smooth), matBrass);
        antBase.position.set(hoopHalfW * 0.72, L.rollTopY + 0.015 * S, hoopZ - 0.02 * S);
        const antWhip = makeMesh('comms_whip_antenna', makeTaperedTube([
            [hoopHalfW * 0.72, L.rollTopY + 0.035 * S, hoopZ - 0.02 * S],
            [hoopHalfW * 0.78, L.rollTopY + 0.24 * S, hoopZ - 0.05 * S],
            [hoopHalfW * 0.85, L.rollTopY + 0.42 * S, hoopZ - 0.11 * S]
        ], [0.008 * S, 0.005 * S, 0.003 * S], 12, 6), matDark);
        animGroup.add(antBase, antWhip);
    }

    if (hasRearTanks) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.75, 0.01 * S], [L.rTank, 0.045 * S],
            [L.rTank, 0.26 * S], [L.rTank * 0.72, 0.30 * S], [L.rTank * 0.32, 0.315 * S],
            [L.rTank * 0.32, 0.35 * S], [0, 0.35 * S]
        ], 14);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tx = sx * 0.095 * S;
            const tank = markNamedPart(makeMesh(`rear_o2_tank_${tag}`, tankGeo, matStripe));
            tank.position.set(tx, backBaseY + 0.05 * S, backBaseZ - 0.105 * S);
            tank.rotation.x = backTiltX;
            const strap = makeMesh(`rear_tank_strap_${tag}`, makeRoundedBox(L.rTank * 2.15, 0.024 * S, L.rTank * 2.15, 0.006 * S, 1, smooth), matDark);
            strap.position.set(tx, backBaseY + 0.20 * S, backBaseZ - 0.115 * S);
            strap.rotation.x = backTiltX;
            animGroup.add(tank, strap);
        }
        tankGeo.dispose();

        // Asymmetric Braided Umbilical Hose from Right O2 Tank to Telemetry Console
        const hose = makeMesh('eva_umbilical_hose', makeTaperedTube([
            [-0.095 * S, backBaseY + 0.37 * S, backBaseZ - 0.14 * S],
            [-L.seatW * 0.48, backBaseY + 0.28 * S, backBaseZ - 0.04 * S],
            [-(L.seatW * 0.5 + 0.04 * S), L.armY - 0.02 * S, 0.08 * S]
        ], 0.011 * S, 14, 8), matDark);
        animGroup.add(hose);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.03 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasRollCage ? L.rollTopY + 0.03 * S : L.backTopY + 0.04 * S, backBaseZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, seatPan, seatCushion, bayHousing], { name: 'col_rover_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, headrest], { name: 'col_rover_seat_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}