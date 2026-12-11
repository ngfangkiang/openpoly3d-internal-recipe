// Asset: ups_battery_backup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted desktop/floor UPS battery backup tower with OLED telemetry, hot-swap battery cartridge, and rear AC surge bay.

export const meta = {
    id: 'ups_battery_backup',
    name: 'UPS Battery Backup',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['power_backup', 'openable_drawer', 'status_telemetry', 'surface_placement'],
    sceneTags: ['ups', 'battery', 'power', 'office_tech', 'server', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'graphite_rack', 'clinical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.04 },
        outletPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHandleRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Pro 1500VA', values: { colorway: 'obsidian_pro', accentColor: '', towerHeight: 0.44, outletPairs: 3, hasHandleRig: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Desk 650VA', values: { colorway: 'clinical_white', accentColor: '', towerHeight: 0.36, outletPairs: 2, hasHandleRig: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Enterprise 3000VA Open', values: { colorway: 'graphite_rack', accentColor: '', towerHeight: 0.54, outletPairs: 4, hasHandleRig: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Failover Active', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', towerHeight: 0.48, outletPairs: 3, hasHandleRig: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Low-Profile Rack Tower', values: { colorway: 'clinical_white', accentColor: '#FF9E2C', towerHeight: 0.44, outletPairs: 4, hasHandleRig: false, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['golden_artisan_desk', 'network_server_rack', 'dual_monitor_workstation', 'surge_power_strip'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'graphite_rack', 'clinical_white'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.36, 0.54, 0.44);
    const outletPairs = clampInt(options.outletPairs, 2, 4, 3);
    const hasHandleRig = options.hasHandleRig !== undefined ? Boolean(options.hasHandleRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, outletPairs, hasHandleRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_pro: { chassis: '#2B303A', bezel: '#4E5866', trim: '#B8C4D0', rubber: '#1B1F26', battery: '#353C47', glow: '#00E5FF', breaker: '#C93B4B' },
        graphite_rack: { chassis: '#3C4350', bezel: '#262B34', trim: '#C6D0DC', rubber: '#191D23', battery: '#2D333D', glow: '#FF9E2C', breaker: '#D9434E' },
        clinical_white: { chassis: '#E4EAF2', bezel: '#687484', trim: '#BFCBD8', rubber: '#2B313B', battery: '#424A56', glow: '#2F6FD6', breaker: '#D63E4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.018;
    const plinthH = 0.018;
    const plinthTopY = footH + plinthH;
    const bayH = clamp(towerHeight * 0.40, 0.145, 0.215, 0.175);
    const seamH = 0.014;
    const bayTopY = plinthTopY + bayH;
    const upperBotY = bayTopY + seamH;
    const chassisTopY = towerHeight;
    const upperH = chassisTopY - upperBotY;
    const chassisW = 0.225;
    const chassisD = 0.435;
    const bayWall = 0.022;
    const bayDepth = 0.245;
    const sledW = chassisW - bayWall * 2 - 0.012;
    const sledH = bayH - bayWall * 2 - 0.012;
    const sledD = bayDepth - 0.022;
    const batteryStroke = 0.175;
    const handleRiseY = 0.052;
    const topDeckY = chassisTopY + 0.008;

    const L = strictLayout({
        chassisW, chassisD, chassisTopY, topDeckY,
        footH, plinthH, plinthTopY,
        bayH, bayTopY, bayCenterY: plinthTopY + bayH * 0.5, bayWall, bayDepth,
        seamH, upperBotY, upperH, upperCenterY: upperBotY + upperH * 0.5,
        sledW, sledH, sledD, batteryStroke,
        outletPairs, hasHandleRig, handleRiseY, handleTopY: topDeckY + handleRiseY + 0.010,
        rFoot: 0.021, rPowerBtn: 0.018, rFan: 0.044, rCord: 0.0065, rScrew: 0.0065
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matChassis = makeMat('mat_ups_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.56, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBezel = makeMat('mat_ups_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matMetal = makeMat('mat_ups_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_ups_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBattery = makeMat('mat_ups_battery', 'secondary_trim', {
        color: pal.battery, roughness: 0.68, metalness: 0.05
    });
    const matBreaker = makeMat('mat_ups_breaker', 'cloth_accent', {
        color: pal.breaker, roughness: 0.42, metalness: 0.08
    });
    const matCopper = makeMat('mat_ups_copper', 'metal_hardware', {
        color: '#D48C46', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_ups_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_ups_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalLcd = makeCanvasDecal('mat_ups_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#08131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ONLINE · AVR ACTIVE', 26, 52, w - 52);

        ctx.fillStyle = '#D8F3FF';
        ctx.font = 'bold 58px monospace';
        ctx.fillText('230V', 26, 128, 175);
        ctx.fillStyle = '#89C4E1';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('50.0 Hz · 48 MIN', 26, 166, 210);

        const barsX = 250;
        const barsY = 76;
        const barsW = w - barsX - 30;
        ctx.fillStyle = '#89C4E1';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('BATT 100%', barsX, barsY - 8, barsW);
        ctx.strokeStyle = '#3B6F8A';
        ctx.lineWidth = 3;
        ctx.strokeRect(barsX, barsY, barsW, 32);
        const segW = (barsW - 22) / 5;
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = glowHex;
            ctx.fillRect(barsX + 5 + i * (segW + 3), barsY + 5, segW, 22);
        }

        const loadY = 148;
        ctx.fillStyle = '#89C4E1';
        ctx.fillText('LOAD 34%', barsX, loadY - 8, barsW);
        ctx.strokeRect(barsX, loadY, barsW, 28);
        for (let i = 0; i < 2; i++) {
            ctx.fillStyle = '#56E39F';
            ctx.fillRect(barsX + 5 + i * (segW + 3), loadY + 5, segW, 18);
        }

        ctx.fillStyle = '#56E39F';
        ctx.fillRect(26, h - 42, w - 52, 16);
        ctx.fillStyle = '#08131D';
        ctx.font = 'bold 14px monospace';
        ctx.fillText('SMART-UPS PRO · PURE SINE WAVE', 36, h - 29, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matDecalRear = makeCanvasDecal('mat_ups_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA8B8';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BATTERY BACKUP + SURGE', 24, 52, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('1500VA / 900W · 230V~ 50/60Hz', 24, 96, w - 48);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = '20px monospace';
        ctx.fillText('CAUTION: SEALED LEAD-ACID RBC', 24, 140, w - 48);
        ctx.fillText('INPUT BREAKER 10A · IP20 RATED', 24, 178, w - 48);
    }, {
        width: 512, height: 210, roughness: 0.48, metalness: 0.12, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ups_chassis) matByName.mat_ups_chassis.color.set(p.chassis);
        if (matByName.mat_ups_bezel) matByName.mat_ups_bezel.color.set(p.bezel);
        if (matByName.mat_ups_metal) matByName.mat_ups_metal.color.set(p.trim);
        if (matByName.mat_ups_rubber) matByName.mat_ups_rubber.color.set(p.rubber);
        if (matByName.mat_ups_battery) matByName.mat_ups_battery.color.set(p.battery);
        if (matByName.mat_ups_breaker) matByName.mat_ups_breaker.color.set(p.breaker);
        if (matByName.mat_ups_glow) {
            matByName.mat_ups_glow.color.set(g);
            setDayEmissive(matByName.mat_ups_glow, g, 0.32);
            setNightEmissive(matByName.mat_ups_glow, g, 1.55);
        }
        if (matByName.mat_ups_lcd) {
            setDayEmissive(matByName.mat_ups_lcd, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_ups_lcd, '#FFFFFF', 1.15);
        }
    });

    // 1. Rubber Feet & Plinth Base (y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
        [L.rFoot * 0.88, L.footH + 0.008], [0, L.footH + 0.008]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`ups_foot_${tag}`, footGeo, matRubber));
            foot.position.set(sx * (L.chassisW * 0.5 - 0.036), 0, sz * (L.chassisD * 0.5 - 0.048));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('ups_base_plinth', makeRoundedBox(L.chassisW - 0.014, L.plinthH + 0.006, L.chassisD - 0.014, 0.006, 2, smoothVal), matRubber));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Hollow Battery Bay Housing + Mid Seam + Upper Tower Body
    const lowerBay = markNamedPart(makeMesh(
        'ups_lower_bay_housing',
        makeRecessedPanel(L.chassisW, L.bayH, L.chassisD, L.bayWall, L.bayDepth, 0.008, { face: '+z' }),
        matChassis
    ));
    lowerBay.position.set(0, L.bayCenterY, 0);
    animGroup.add(lowerBay);

    const midBand = markNamedPart(makeMesh(
        'ups_chassis_mid_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.008, L.seamH, L.chassisD + 0.008, 0.005, 1, 2.6)),
        matBezel
    ));
    midBand.position.set(0, L.bayTopY + L.seamH * 0.5, 0);
    animGroup.add(midBand);

    const upperBody = markNamedPart(makeMesh(
        'ups_upper_chassis',
        makeRoundedBox(L.chassisW, L.upperH, L.chassisD, 0.016, 2, smoothVal, 0.985),
        matChassis
    ));
    upperBody.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperBody);

    // 3. Front Upper Control Bezel, OLED Screen & Tactile Buttons (+Z)
    const bezelW = L.chassisW - 0.024;
    const bezelH = L.upperH - 0.028;
    const bezelD = 0.024;
    const frontBezel = markNamedPart(makeMesh(
        'ups_front_control_bezel',
        makeRecessedPanel(bezelW, bezelH, bezelD, 0.014, 0.012, 0.006, { face: '+z' }),
        matBezel
    ));
    frontBezel.position.set(0, L.upperCenterY, L.chassisD * 0.5 + 0.004);
    animGroup.add(frontBezel);

    const lcdW = bezelW - 0.036;
    const lcdH = clamp(bezelH * 0.44, 0.056, 0.088, 0.072);
    const lcdY = L.upperCenterY + bezelH * 0.18;
    const lcdBackZ = L.chassisD * 0.5 + 0.006;
    const lcdBacking = markNamedPart(makeMesh('ups_lcd_backing', makeRoundedBox(lcdW, lcdH, 0.008, 0.003, 1, 2.6), matRubber));
    lcdBacking.position.set(0, lcdY, lcdBackZ);
    animGroup.add(lcdBacking);
    mountSurfaceDecal('ups_lcd_screen', lcdBacking, matDecalLcd, [lcdW * 0.94, lcdH * 0.90], { face: '+z', surfaceOffset: 0.0045 });

    const lcdGlass = makeMesh('ups_lcd_glass_lens', makeRoundedBox(lcdW + 0.004, lcdH + 0.004, 0.004, 0.002, 1, 2.6), matGlass, false);
    lcdGlass.position.set(0, lcdY, lcdBackZ + 0.011);
    animGroup.add(lcdGlass);

    // Status LED Bar below LCD
    const ledBarY = lcdY - lcdH * 0.5 - 0.016;
    const ledHousing = makeMesh('ups_status_led_frame', makeRoundedBox(lcdW * 0.82, 0.012, 0.010, 0.003, 1, 2.6), matRubber);
    ledHousing.position.set(0, ledBarY, lcdBackZ + 0.003);
    const ledStrip = markNamedPart(makeMesh('ups_status_led_bar', makeRoundedBox(lcdW * 0.74, 0.006, 0.006, 0.002, 1, 2.6), matGlow, false));
    ledStrip.position.set(0, ledBarY, lcdBackZ + 0.008);
    animGroup.add(ledHousing, ledStrip);

    // Power Button Assembly & Dual Micro-Buttons
    const btnY = L.upperCenterY - bezelH * 0.25;
    const btnRingGeo = makeLatheProfile([
        [0, 0], [L.rPowerBtn, 0], [L.rPowerBtn, 0.010],
        [L.rPowerBtn * 0.80, 0.012], [0, 0.012]
    ], 14);
    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rPowerBtn * 0.68, 0], [L.rPowerBtn * 0.64, 0.016], [0, 0.016]
    ], 14);
    const pwrRing = markNamedPart(makeMesh('ups_power_led_ring', btnRingGeo, matGlow, false));
    pwrRing.rotation.x = Math.PI * 0.5;
    pwrRing.position.set(0, btnY, lcdBackZ + 0.003);
    const pwrCap = markNamedPart(makeMesh('ups_power_button_cap', btnCapGeo, matMetal));
    pwrCap.rotation.x = Math.PI * 0.5;
    pwrCap.position.set(0, btnY, lcdBackZ + 0.004);
    animGroup.add(pwrRing, pwrCap);
    btnRingGeo.dispose(); btnCapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'mute' : 'test';
        const subBtn = makeMesh(`ups_btn_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.014, 0.012, 0.004, 1, 2.6)), matMetal);
        subBtn.position.set(sgn * 0.052, btnY, lcdBackZ + 0.005);
        animGroup.add(subBtn);
    }

    // 4. Articulated Hot-Swap Battery Cartridge Drawer (prismatic_slide on +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_battery_pivot', animGroup, [0, L.bayCenterY, L.chassisD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.batteryStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_battery_offset', { pos: [0, 0, openAmount * L.batteryStroke] });

    const sledBox = markNamedPart(makeMesh(
        'ups_battery_sled',
        makeRecessedPanel(L.sledW, L.sledH, L.sledD, 0.010, L.sledH * 0.72, 0.004, { upAxis: '+y' }),
        matBezel
    ));
    sledBox.position.set(0, 0, -L.sledD * 0.5 - 0.006);
    drawerOff.add(sledBox);

    const cellW = (L.sledW - 0.032) * 0.5;
    const cellH = L.sledH * 0.68;
    const cellD = L.sledD - 0.030;
    const postGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.016], [0, 0.016]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (cellW * 0.5 + 0.004);
        const cell = markNamedPart(makeMesh(`ups_agm_cell_${tag}`, makeRoundedBox(cellW, cellH, cellD, 0.006, 2, 2.5), matBattery));
        cell.position.set(cx, -L.sledH * 0.06, -L.sledD * 0.5 - 0.006);
        const termPos = makeMesh(`ups_cell_term_pos_${tag}`, postGeo, matCopper);
        termPos.position.set(cx - 0.012, cellH * 0.5 - L.sledH * 0.08, -0.048);
        const termNeg = makeMesh(`ups_cell_term_neg_${tag}`, postGeo, matMetal);
        termNeg.position.set(cx + 0.012, cellH * 0.5 - L.sledH * 0.08, -0.048);
        drawerOff.add(cell, termPos, termNeg);
    }
    postGeo.dispose();

    const jumperGeo = makeTaperedTube([
        [-cellW * 0.5 + 0.008, cellH * 0.5 - L.sledH * 0.06 + 0.012, -0.048],
        [0, cellH * 0.5 - L.sledH * 0.06 + 0.026, -0.042],
        [cellW * 0.5 - 0.008, cellH * 0.5 - L.sledH * 0.06 + 0.012, -0.048]
    ], 0.0045, 10, 6);
    const jumper = makeMesh('ups_cell_jumper_cable', jumperGeo, matBreaker);
    drawerOff.add(jumper);
    jumperGeo.dispose();

    const doorW = L.chassisW - 0.018;
    const doorH = L.bayH - 0.018;
    const doorFace = markNamedPart(makeMesh(
        'ups_battery_door_face',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.018, 0.007, 2, smoothVal)),
        matBezel
    ));
    doorFace.position.set(0, 0, 0.006);
    const doorPull = makeMesh('ups_battery_pull_bar', bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.52, 0.016, 0.018, 0.005, 1, 2.6)), matMetal);
    doorPull.position.set(0, doorH * 0.24, 0.020);
    drawerOff.add(doorFace, doorPull);

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.010], [L.rScrew * 0.72, 0.012], [0, 0.012]], 8);
    for (const sgn of [-1, 1]) {
        const scr = makeMesh(`ups_door_thumbscrew_${sgn > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
        scr.rotation.x = Math.PI * 0.5;
        scr.position.set(sgn * (doorW * 0.38), -doorH * 0.30, 0.014);
        drawerOff.add(scr);
    }
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`ups_door_vent_${i}`, makeRoundedBox(doorW * 0.64, 0.008, 0.008, 0.002, 1, 2.6), matRubber);
        slat.position.set(0, -doorH * 0.04 - i * 0.016, 0.015);
        drawerOff.add(slat);
    }

    // 5. Side Cooling Louvers (+X & -X)
    const sideRecessH = L.upperH * 0.62;
    const sideRecessD = L.chassisD * 0.58;
    const slatCount = clampInt(Math.round(sideRecessH / 0.028), 4, 7, 5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `ups_side_intake_${tag}`,
            makeRecessedPanel(0.018, sideRecessH, sideRecessD, 0.012, 0.010, 0.004, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBezel
        ));
        sidePanel.position.set(sgn * (L.chassisW * 0.5 + 0.002), L.upperCenterY, 0.012);
        animGroup.add(sidePanel);

        for (let i = 0; i < slatCount; i++) {
            const frac = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const sy = L.upperCenterY + frac * (sideRecessH - 0.036);
            const louver = makeMesh(`ups_side_louver_${tag}_${i}`, makeRoundedBox(0.008, 0.008, sideRecessD - 0.032, 0.002, 1, 2.6), matRubber);
            louver.position.set(sgn * (L.chassisW * 0.5 + 0.006), sy, 0.012);
            animGroup.add(louver);
        }
    }

    // 6. Back 3/4 Engineering Panel (-Z): Exhaust Fan, AC Outlet Bank, Breaker, RJ45 & Spec Plate
    const rearH = L.chassisTopY - L.plinthTopY - 0.024;
    const rearCenterY = L.plinthTopY + rearH * 0.5 + 0.012;
    const rearW = L.chassisW - 0.022;
    const rearShroud = markNamedPart(makeMesh(
        'ups_rear_io_shroud',
        makeRecessedPanel(rearW, rearH, 0.024, 0.014, 0.014, 0.005, { face: '-z' }),
        matBezel
    ));
    rearShroud.position.set(0, rearCenterY, -L.chassisD * 0.5 - 0.004);
    animGroup.add(rearShroud);

    const rearFloorZ = -L.chassisD * 0.5 - 0.004;
    // Upper-Rear 80mm Exhaust Fan Grille
    const fanY = L.chassisTopY - 0.072;
    const fanShroudGeo = makeLatheProfile([
        [0, 0], [L.rFan, 0], [L.rFan, 0.014],
        [L.rFan * 0.84, 0.014], [L.rFan * 0.84, 0.004], [0, 0.004]
    ], 16);
    const fanShroud = markNamedPart(makeMesh('ups_rear_fan_shroud', fanShroudGeo, matRubber));
    fanShroud.rotation.x = -Math.PI * 0.5;
    fanShroud.position.set(-0.032, fanY, rearFloorZ);
    const fanHub = makeMesh('ups_rear_fan_hub', makeRoundedBox(0.026, 0.026, 0.012, 0.006, 1, 2.6), matMetal);
    fanHub.position.set(-0.032, fanY, rearFloorZ - 0.008);
    animGroup.add(fanShroud, fanHub);
    fanShroudGeo.dispose();

    for (let g = 0; g < 2; g++) {
        const bar = makeMesh(`ups_fan_guard_${g}`, makeRoundedBox(L.rFan * 1.72, 0.005, 0.005, 0.002, 1, 2.6), matMetal);
        bar.position.set(-0.032, fanY, rearFloorZ - 0.014);
        bar.rotation.z = g * Math.PI * 0.5;
        animGroup.add(bar);
    }

    // Breaker Reset Button + RJ45/USB Data Ports (Upper-Right Rear)
    const breakerGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.013, 0.010], [0.009, 0.010], [0.009, 0.019], [0, 0.019]], 10);
    const breaker = markNamedPart(makeMesh('ups_rear_circuit_breaker', breakerGeo, matBreaker));
    breaker.rotation.x = -Math.PI * 0.5;
    breaker.position.set(0.052, fanY + 0.014, rearFloorZ);
    animGroup.add(breaker);
    breakerGeo.dispose();

    const dataBlock = markNamedPart(makeMesh('ups_rear_data_ports', makeRoundedBox(0.044, 0.030, 0.014, 0.004, 1, 2.6), matMetal));
    dataBlock.position.set(0.052, fanY - 0.026, rearFloorZ - 0.006);
    animGroup.add(dataBlock);

    // Dynamic AC Outlet Bank (outletPairs = 2..4 -> 4, 6, or 8 sockets)
    const bankTopY = fanY - 0.064;
    const bankBotY = L.plinthTopY + 0.088;
    const bankSpanY = Math.max(0.08, bankTopY - bankBotY);
    const stepY = bankSpanY / L.outletPairs;
    const outW = 0.046;
    const outH = Math.min(0.034, stepY * 0.78);
    for (let r = 0; r < L.outletPairs; r++) {
        const oy = bankTopY - (r + 0.5) * stepY;
        for (const sgn of [-1, 1]) {
            const colTag = sgn > 0 ? 'batt' : 'surge';
            const ox = sgn * 0.044;
            const socketFace = markNamedPart(makeMesh(`ups_ac_outlet_${colTag}_${r}`, makeRoundedBox(outW, outH, 0.012, 0.004, 1, 2.6), matRubber));
            socketFace.position.set(ox, oy, rearFloorZ - 0.006);
            const slotL = makeMesh(`ups_ac_slot_l_${colTag}_${r}`, makeRoundedBox(0.005, outH * 0.42, 0.006, 0.001, 1, 2.6), matMetal);
            slotL.position.set(ox - 0.010, oy + 0.002, rearFloorZ - 0.011);
            const slotR = makeMesh(`ups_ac_slot_r_${colTag}_${r}`, makeRoundedBox(0.005, outH * 0.42, 0.006, 0.001, 1, 2.6), matMetal);
            slotR.position.set(ox + 0.010, oy + 0.002, rearFloorZ - 0.011);
            animGroup.add(socketFace, slotL, slotR);
        }
    }

    // Rear Spec Decal Plate (Lower Rear)
    const plateBacking = makeMesh('ups_rear_spec_plate', makeRoundedBox(rearW * 0.78, 0.044, 0.008, 0.002, 1, 2.6), matRubber);
    plateBacking.position.set(0, L.plinthTopY + 0.050, rearFloorZ - 0.004);
    animGroup.add(plateBacking);
    mountSurfaceDecal('ups_rear_spec_decal', plateBacking, matDecalRear, [rearW * 0.74, 0.038], { face: '-z', surfaceOffset: 0.0045 });

    // Rear AC Input Grommet
    const grommetGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.012, 0.016], [0.008, 0.026], [0, 0.026]], 10);
    const grommet = markNamedPart(makeMesh('ups_ac_input_grommet', grommetGeo, matRubber));
    grommet.rotation.x = -Math.PI * 0.5;
    grommet.position.set(-0.068, L.plinthTopY + 0.048, rearFloorZ);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // 7. Top-Down Deck Details (+Y) & Optional Carry Handle + Coiled Power Cord
    const topInlay = markNamedPart(makeMesh('ups_top_deck_inlay', makeRoundedBox(L.chassisW - 0.040, 0.010, L.chassisD - 0.056, 0.005, 2, 2.55), matBezel));
    topInlay.position.set(0, L.chassisTopY + 0.003, 0);
    animGroup.add(topInlay);

    for (let i = 0; i < 4; i++) {
        const vz = -0.105 + i * 0.070;
        const topVent = makeMesh(`ups_top_vent_${i}`, makeRoundedBox(L.chassisW - 0.088, 0.006, 0.018, 0.002, 1, 2.6), matRubber);
        topVent.position.set(0, L.topDeckY, vz);
        animGroup.add(topVent);
    }
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ups_top_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
            bolt.position.set(sx * (L.chassisW * 0.5 - 0.036), L.chassisTopY + 0.004, sz * (L.chassisD * 0.5 - 0.044));
            animGroup.add(bolt);
        }
    }
    screwGeo.dispose();

    if (L.hasHandleRig) {
        const hSpanZ = L.chassisD * 0.30;
        for (const sz of [-1, 1]) {
            const stanchion = markNamedPart(makeMesh(`ups_handle_mount_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036, 0.022, 0.032, 0.006, 1, 2.6), matMetal));
            stanchion.position.set(0, L.topDeckY + 0.008, sz * hSpanZ);
            animGroup.add(stanchion);
        }
        const handleGeo = makeTaperedTube([
            [0, L.topDeckY + 0.008, -hSpanZ],
            [0, L.topDeckY + L.handleRiseY, -hSpanZ * 0.72],
            [0, L.topDeckY + L.handleRiseY, hSpanZ * 0.72],
            [0, L.topDeckY + 0.008, hSpanZ]
        ], 0.011, 18, 10, { profile: 'round' });
        const handleBar = markNamedPart(makeMesh('ups_top_carry_handle', handleGeo, matMetal));
        const gripSleeve = makeMesh('ups_handle_rubber_grip', makeRoundedBox(0.028, 0.028, hSpanZ * 1.05, 0.009, 2, 2.5), matRubber);
        gripSleeve.position.set(0, L.topDeckY + L.handleRiseY, 0);
        animGroup.add(handleBar, gripSleeve);
        handleGeo.dispose();

        // Coiled Heavy-Gauge Backup Power Cord on Rear-Right Cleat
        const cordCleat = makeMesh('ups_rear_cord_cleat', makeRoundedBox(0.018, 0.042, 0.036, 0.005, 1, 2.6), matBezel);
        cordCleat.position.set(-L.chassisW * 0.5 - 0.006, L.plinthTopY + 0.088, -L.chassisD * 0.5 + 0.068);
        animGroup.add(cordCleat);

        const cordGeo = makeTaperedTube([
            [-0.068, L.plinthTopY + 0.048, rearFloorZ - 0.018],
            [-0.110, L.plinthTopY + 0.048, rearFloorZ - 0.024],
            [-L.chassisW * 0.5 - 0.016, L.plinthTopY + 0.068, -L.chassisD * 0.5 + 0.032],
            [-L.chassisW * 0.5 - 0.016, L.plinthTopY + 0.110, -L.chassisD * 0.5 + 0.068],
            [-L.chassisW * 0.5 - 0.016, L.plinthTopY + 0.068, -L.chassisD * 0.5 + 0.104],
            [-L.chassisW * 0.5 - 0.014, L.plinthTopY + 0.040, -L.chassisD * 0.5 + 0.068]
        ], L.rCord, 20, 8);
        const powerCord = markNamedPart(makeMesh('ups_coiled_power_cord', cordGeo, matRubber));
        animGroup.add(powerCord);
        cordGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.hasHandleRig ? L.handleTopY : L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.012, -L.sledD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, rearCenterY, rearFloorZ - 0.014], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ups_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}