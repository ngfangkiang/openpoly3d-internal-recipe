// Asset: external_raid_array | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop multi-bay Thunderbolt external RAID storage tower with prismatic hot-swap drive caddy,
// hinged release latch, recessed OLED telemetry screen, side cooling fins, and rear fan/I-O array.

export const meta = {
    id: 'external_raid_array',
    name: 'External RAID Array',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hot_swap_bays', 'prismatic_drive_caddy', 'status_telemetry', 'stackable_enclosure'],
    sceneTags: ['raid', 'storage', 'nas', 'office', 'tech', 'workstation', 'external_drive', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_silver', options: ['space_silver', 'obsidian_pro', 'studio_champagne'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 2 },
        hasCarryHandle: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: '4-Bay Silver Pro', values: { colorway: 'space_silver', accentColor: '', bayCount: 4, hasCarryHandle: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4-Bay Compact Obsidian', values: { colorway: 'obsidian_pro', accentColor: '', bayCount: 4, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: '6-Bay Studio Tower', values: { colorway: 'studio_champagne', accentColor: '', bayCount: 6, hasCarryHandle: true, openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Array Sync', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bayCount: 4, hasCarryHandle: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '6-Bay Rackless Slab', values: { colorway: 'space_silver', accentColor: '#FF9E2C', bayCount: 6, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['usb_c_docking_station', 'studio_monitor_display', 'mechanical_macro_pad', 'ups_battery_backup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_silver', 'obsidian_pro', 'studio_champagne'], 'space_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawBays = clampInt(options.bayCount, 4, 6, 4);
    const bayCount = rawBays >= 5 ? 6 : 4;
    const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasCarryHandle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        space_silver: {
            shell: '#C2CBD4', bezel: '#353C47', hardware: '#DDE4EC',
            rubber: '#242830', drive: '#2B313B', copper: '#D4A24C',
            led: '#00E5FF', amber: '#FF9E2C'
        },
        obsidian_pro: {
            shell: '#383F4B', bezel: '#21262E', hardware: '#B8C4D0',
            rubber: '#1A1E24', drive: '#262B34', copper: '#D4A24C',
            led: '#00E5FF', amber: '#FF9E2C'
        },
        studio_champagne: {
            shell: '#CFC3B4', bezel: '#3A3836', hardware: '#E4DCD1',
            rubber: '#2A2725', drive: '#32302E', copper: '#C99546',
            led: '#4CD964', amber: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.space_silver;
    const ledHex = resolveHex(accentColor, pal.led);

    const bayH = 0.044 * S;
    const bayGap = 0.008 * S;
    const baysTotalH = bayCount * bayH + (bayCount - 1) * bayGap;
    const footH = 0.022 * S;
    const botPlinthH = 0.056 * S;
    const topCapH = 0.032 * S;
    const bodyH = botPlinthH + baysTotalH + topCapH;
    const bodyW = 0.246 * S;
    const bodyD = 0.284 * S;
    const frontBezelD = 0.036 * S;
    const coreD = bodyD - frontBezelD + 0.006 * S;
    const handleRiseH = 0.046 * S;

    const L = strictLayout({
        S, bayCount, hasCarryHandle,
        bodyW, bodyH, bodyD, coreD, frontBezelD,
        footH, botPlinthH, topCapH,
        bayH, bayGap, baysTotalH,
        chassisCenterY: footH + bodyH * 0.5,
        chassisTopY: footH + bodyH,
        baysStartY: footH + botPlinthH + bayH * 0.5,
        frontZ: bodyD * 0.5,
        rearZ: -bodyD * 0.5,
        coreCenterZ: -frontBezelD * 0.5 + 0.003 * S,
        recessDepth: 0.020 * S,
        caddyW: bodyW - 0.044 * S,
        caddyD: 0.205 * S,
        caddyStroke: 0.135 * S,
        handleRiseH,
        handleTopY: footH + bodyH + handleRiseH + 0.012 * S,
        rFoot: 0.020 * S,
        rFan: bayCount === 6 ? 0.046 * S : 0.056 * S,
        rBtn: 0.011 * S,
        rLock: 0.0045 * S
    });

    const matShell = makeMat('mat_raid_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBezel = makeMat('mat_raid_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.42,
        microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_raid_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_raid_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matDrive = makeMat('mat_raid_drive', 'secondary_trim', {
        color: pal.drive, roughness: 0.50, metalness: 0.34, hdrMetalness: 0.65,
        microKind: 'metal'
    });
    const matCopper = makeMat('mat_raid_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLed = makeMat('mat_raid_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLedAmber = makeMat('mat_raid_led_amber', 'emissive_core', {
        color: pal.amber, roughness: 0.12, metalness: 0.05,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.40,
        nightEmissive: pal.amber, nightEmissiveIntensity: 1.55
    });

    const totalTB = bayCount * 16;
    const matOledDecal = makeCanvasDecal('mat_raid_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#243447';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`RAID 5  ${totalTB}TB`, 26, 56, w - 170);
        ctx.fillStyle = '#9FB6CC';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('2.6 GB/s  36C  OK', 26, 102, w - 170);
        const bars = [0.68, 0.84, 0.72, 0.92, 0.60, 0.78];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 78);
            ctx.fillStyle = i === 3 ? '#FF9E2C' : ledHex;
            ctx.fillRect(w - 134 + i * 18, 110 - bh, 11, bh);
        }
        ctx.fillStyle = '#1E2D3D';
        ctx.fillRect(26, 122, w - 52, 14);
        ctx.fillStyle = ledHex;
        ctx.fillRect(26, 122, Math.round((w - 52) * 0.74), 14);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.30,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    const matRearDecal = makeCanvasDecal('mat_raid_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#586575';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E0E8F0';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`PRO-RAID ${bayCount}B THUNDERBOLT 4`, 24, 52, w - 48);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = '20px monospace';
        ctx.fillText('IN: 12V-12.5A  |  10GbE  |  40Gbps x2', 24, 94, w - 48);
        ctx.fillText('SN: OP3D-RA-2026-048  CE  FCC  RoHS', 24, 130, w - 48);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.45, metalness: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_silver;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_raid_shell) matByName.mat_raid_shell.color.set(p.shell);
        if (matByName.mat_raid_bezel) matByName.mat_raid_bezel.color.set(p.bezel);
        if (matByName.mat_raid_hardware) matByName.mat_raid_hardware.color.set(p.hardware);
        if (matByName.mat_raid_rubber) matByName.mat_raid_rubber.color.set(p.rubber);
        if (matByName.mat_raid_drive) matByName.mat_raid_drive.color.set(p.drive);
        if (matByName.mat_raid_copper) matByName.mat_raid_copper.color.set(p.copper);
        if (matByName.mat_raid_led) {
            matByName.mat_raid_led.color.set(g);
            setDayEmissive(matByName.mat_raid_led, g, 0.45);
            setNightEmissive(matByName.mat_raid_led, g, 1.65);
        }
        if (matByName.mat_raid_led_amber) {
            matByName.mat_raid_led_amber.color.set(p.amber);
            setDayEmissive(matByName.mat_raid_led_amber, p.amber, 0.40);
            setNightEmissive(matByName.mat_raid_led_amber, p.amber, 1.55);
        }
        if (matByName.mat_raid_oled_decal) {
            setDayEmissive(matByName.mat_raid_oled_decal, '#FFFFFF', 0.30);
            setNightEmissive(matByName.mat_raid_oled_decal, '#FFFFFF', 1.05);
        }
    });

    // ---- 1. Anti-Vibration Silicone Feet + Metal Collars ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.005 * S],
        [L.rFoot * 0.92, L.footH], [L.rFoot * 0.80, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 14);
    const footRingGeo = makeLatheProfile([
        [0, L.footH * 0.55], [L.rFoot * 1.04, L.footH * 0.55],
        [L.rFoot * 1.04, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.bodyW * 0.5 - 0.038 * S);
            const fz = sz * (L.bodyD * 0.5 - 0.044 * S);
            const foot = markNamedPart(makeMesh(`raid_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`raid_foot_ring_${tag}`, footRingGeo, matHardware);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    // ---- 2. Main Unibody Aluminum Chassis Core + Front Recessed Bay Bezel ----
    const chassisCore = markNamedPart(makeMesh(
        'raid_chassis_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.coreD, 0.020 * S, 3, 2.55)),
        matShell
    ));
    chassisCore.position.set(0, L.chassisCenterY, L.coreCenterZ);
    animGroup.add(chassisCore);

    const frontTrim = markNamedPart(makeMesh(
        'raid_front_bezel_frame',
        makeRecessedPanel(L.bodyW - 0.014 * S, L.bodyH - 0.014 * S, L.frontBezelD, 0.014 * S, L.recessDepth, 0.005 * S, { upAxis: '+z' }),
        matBezel
    ));
    frontTrim.position.set(0, L.chassisCenterY, L.frontZ - L.frontBezelD * 0.5);
    animGroup.add(frontTrim);

    // Side machined heat-sink ribs (left & right +X/-X polish)
    const finCount = bayCount === 6 ? 6 : 4;
    const finSpanH = L.bodyH * 0.56;
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, L.coreD * 0.72, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (let fi = 0; fi < finCount; fi++) {
            const fy = L.chassisCenterY - finSpanH * 0.5 + (fi / Math.max(1, finCount - 1)) * finSpanH;
            const fin = makeMesh(`raid_side_fin_${tag}_${fi + 1}`, finGeo, matBezel);
            fin.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), fy, L.coreCenterZ - 0.004 * S);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    // Top cooling deck & vent slats (top_down polish)
    const topDeck = markNamedPart(makeMesh(
        'raid_top_vent_deck',
        makeRoundedBox(L.bodyW * 0.72, 0.010 * S, L.coreD * 0.68, 0.004 * S, 2, 2.5),
        matBezel
    ));
    topDeck.position.set(0, L.chassisTopY + 0.002 * S, L.coreCenterZ);
    animGroup.add(topDeck);

    const slatGeo = makeRoundedBox(L.bodyW * 0.60, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    for (let si = 0; si < 5; si++) {
        const sz = L.coreCenterZ + (si - 2) * 0.026 * S;
        const slat = makeMesh(`raid_top_slat_${si + 1}`, slatGeo, matHardware);
        slat.position.set(0, L.chassisTopY + 0.007 * S, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Optional machined top carry handle
    if (L.hasCarryHandle) {
        const handleX = L.bodyW * 0.34;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.036 * S, 0.005 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const post = makeMesh(`raid_handle_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matHardware);
            post.position.set(sx * handleX, L.chassisTopY + 0.008 * S, L.coreCenterZ);
            animGroup.add(post);
        }
        postGeo.dispose();

        const handlePts = [
            [-handleX, L.chassisTopY + 0.012 * S, L.coreCenterZ],
            [-handleX * 0.96, L.chassisTopY + L.handleRiseH, L.coreCenterZ],
            [-handleX * 0.45, L.chassisTopY + L.handleRiseH + 0.006 * S, L.coreCenterZ],
            [handleX * 0.45, L.chassisTopY + L.handleRiseH + 0.006 * S, L.coreCenterZ],
            [handleX * 0.96, L.chassisTopY + L.handleRiseH, L.coreCenterZ],
            [handleX, L.chassisTopY + 0.012 * S, L.coreCenterZ]
        ];
        const handleBar = markNamedPart(makeMesh(
            'raid_carry_handle_bar',
            makeTaperedTube(handlePts, 0.0095 * S, 22, 10, { profile: 'strap', aspect: 1.5, widthHint: [0, 0, 1] }),
            matHardware
        ));
        const gripPts = [
            [-handleX * 0.48, L.chassisTopY + L.handleRiseH + 0.006 * S, L.coreCenterZ],
            [0, L.chassisTopY + L.handleRiseH + 0.007 * S, L.coreCenterZ],
            [handleX * 0.48, L.chassisTopY + L.handleRiseH + 0.006 * S, L.coreCenterZ]
        ];
        const handleGrip = makeMesh(
            'raid_carry_handle_grip',
            makeTaperedTube(gripPts, 0.0115 * S, 10, 10, { profile: 'strap', aspect: 1.45, widthHint: [0, 0, 1] }),
            matRubber
        );
        animGroup.add(handleBar, handleGrip);
    }

    // ---- 3. Lower Front Telemetry OLED Screen + Power Button + Front USB-C ----
    const lowerY = L.footH + L.botPlinthH * 0.50;
    const oledW = L.bodyW * 0.48;
    const oledH = 0.032 * S;
    const oledHousing = markNamedPart(makeMesh(
        'raid_oled_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(oledW + 0.010 * S, oledH + 0.008 * S, 0.014 * S, 0.003 * S, 2, 2.5)),
        matHardware
    ));
    oledHousing.position.set(0, lowerY, L.frontZ - L.recessDepth + 0.012 * S);
    animGroup.add(oledHousing);
    mountSurfaceDecal('raid_oled_screen', oledHousing, matOledDecal, [oledW, oledH], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Tactile Power Button (left of OLED)
    const btnX = -L.bodyW * 0.34;
    const btnRingGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 1.18, 0], [L.rBtn * 1.18, 0.010 * S],
        [L.rBtn * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 0.84, 0], [L.rBtn * 0.80, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const pwrRing = makeMesh('raid_power_ring', btnRingGeo, matLed, false);
    pwrRing.rotation.x = Math.PI * 0.5;
    pwrRing.position.set(btnX, lowerY, L.frontZ - L.recessDepth + 0.006 * S);
    const pwrBtn = markNamedPart(makeMesh('raid_power_button', btnCapGeo, matBezel));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(btnX, lowerY, L.frontZ - L.recessDepth + 0.006 * S);
    animGroup.add(pwrRing, pwrBtn);
    btnRingGeo.dispose();
    btnCapGeo.dispose();

    // Front USB-C 10Gbps port & card slot (right of OLED)
    const frontPortX = L.bodyW * 0.34;
    const frontUsbRim = makeMesh('raid_front_usbc_rim', makeRoundedBox(0.022 * S, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.4), matHardware);
    frontUsbRim.position.set(frontPortX, lowerY + 0.007 * S, L.frontZ - L.recessDepth + 0.010 * S);
    const frontUsbInner = makeMesh('raid_front_usbc_port', makeRoundedBox(0.016 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matRubber);
    frontUsbInner.position.set(frontPortX, lowerY + 0.007 * S, L.frontZ - L.recessDepth + 0.014 * S);
    const sdSlot = makeMesh('raid_front_sd_slot', makeRoundedBox(0.026 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matRubber);
    sdSlot.position.set(frontPortX, lowerY - 0.009 * S, L.frontZ - L.recessDepth + 0.010 * S);
    animGroup.add(frontUsbRim, frontUsbInner, sdSlot);

    // ---- 4. Seated Hot-Swap Drive Bays (0 .. bayCount - 2) ----
    const caddyFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW, L.bayH - 0.004 * S, 0.016 * S, 0.004 * S, 2, 2.5));
    const caddyHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW * 0.54, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const caddyVentGeo = makeRoundedBox(L.caddyW * 0.36, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
    const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.008 * S], [0, 0.008 * S]], 10);
    const ledPillGeo = makeRoundedBox(0.006 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.4);

    for (let bi = 0; bi < L.bayCount - 1; bi++) {
        const by = L.baysStartY + bi * (L.bayH + L.bayGap);
        const bz = L.frontZ - L.recessDepth + 0.010 * S;
        const face = markNamedPart(makeMesh(`raid_bay_${bi + 1}_face`, caddyFaceGeo, matDrive));
        face.position.set(0, by, bz);
        const handle = makeMesh(`raid_bay_${bi + 1}_handle`, caddyHandleGeo, matHardware);
        handle.position.set(-L.caddyW * 0.08, by, bz + 0.012 * S);
        const ventTop = makeMesh(`raid_bay_${bi + 1}_vent_t`, caddyVentGeo, matRubber);
        ventTop.position.set(-L.caddyW * 0.08, by + 0.012 * S, bz + 0.007 * S);
        const ventBot = makeMesh(`raid_bay_${bi + 1}_vent_b`, caddyVentGeo, matRubber);
        ventBot.position.set(-L.caddyW * 0.08, by - 0.012 * S, bz + 0.007 * S);
        const lockCyl = makeMesh(`raid_bay_${bi + 1}_lock`, lockGeo, matCopper);
        lockCyl.rotation.x = Math.PI * 0.5;
        lockCyl.position.set(L.caddyW * 0.34, by, bz + 0.005 * S);
        const led = makeMesh(`raid_bay_${bi + 1}_led`, ledPillGeo, matLed, false);
        led.position.set(L.caddyW * 0.43, by, bz + 0.007 * S);
        animGroup.add(face, handle, ventTop, ventBot, lockCyl, led);
    }

    // ---- 5. Hero Articulated Top Hot-Swap Drive Caddy (Prismatic Slide + Hinged Release Latch) ----
    const topBayY = L.baysStartY + (L.bayCount - 1) * (L.bayH + L.bayGap);
    const topBayZ = L.frontZ - L.recessDepth + 0.010 * S;

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bay_top_pivot', animGroup, [0, topBayY, topBayZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.caddyStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bay_top_offset', { pos: [0, 0, openAmount * L.caddyStroke] });

    const heroFace = markNamedPart(makeMesh('raid_hero_caddy_face', caddyFaceGeo, matDrive));
    const heroVentT = makeMesh('raid_hero_caddy_vent_t', caddyVentGeo, matRubber);
    heroVentT.position.set(-L.caddyW * 0.08, 0.012 * S, 0.007 * S);
    const heroVentB = makeMesh('raid_hero_caddy_vent_b', caddyVentGeo, matRubber);
    heroVentB.position.set(-L.caddyW * 0.08, -0.012 * S, 0.007 * S);
    const heroLock = makeMesh('raid_hero_caddy_lock', lockGeo, matCopper);
    heroLock.rotation.x = Math.PI * 0.5;
    heroLock.position.set(L.caddyW * 0.34, 0, 0.005 * S);
    const heroLed = makeMesh('raid_hero_caddy_led', ledPillGeo, openAmount > 0.05 ? matLedAmber : matLed, false);
    heroLed.position.set(L.caddyW * 0.43, 0, 0.007 * S);

    // Hollow U-channel drive tray + sculpted 3.5" enterprise HDD brick inside
    const trayBox = markNamedPart(makeMesh(
        'raid_hero_caddy_tray',
        makeRecessedPanel(L.caddyW - 0.008 * S, L.bayH - 0.008 * S, L.caddyD, 0.010 * S, (L.bayH - 0.008 * S) * 0.68, 0.003 * S, { upAxis: '+y' }),
        matHardware
    ));
    trayBox.position.set(0, 0, -L.caddyD * 0.5 - 0.004 * S);

    const hddW = L.caddyW - 0.036 * S;
    const hddH = L.bayH - 0.018 * S;
    const hddD = L.caddyD - 0.022 * S;
    const hddBody = markNamedPart(makeMesh(
        'raid_hero_hdd_body',
        bakeConvexEdgeHighlight(makeRoundedBox(hddW, hddH, hddD, 0.004 * S, 2, 2.5)),
        matDrive
    ));
    hddBody.position.set(0, 0.002 * S, -L.caddyD * 0.5 - 0.004 * S);

    const hddLid = makeMesh(
        'raid_hero_hdd_lid',
        makeRoundedBox(hddW * 0.86, 0.004 * S, hddD * 0.86, 0.002 * S, 1, 2.4),
        matShell
    );
    hddLid.position.set(0, 0.002 * S + hddH * 0.5 + 0.001 * S, -L.caddyD * 0.5 - 0.004 * S);

    const hddSata = makeMesh(
        'raid_hero_hdd_sata',
        makeRoundedBox(hddW * 0.42, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4),
        matCopper
    );
    hddSata.position.set(0, -0.002 * S, -L.caddyD + 0.004 * S);

    drawerOff.add(heroFace, heroVentT, heroVentB, heroLock, heroLed, trayBox, hddBody, hddLid, hddSata);

    // Hinged release latch lever mounted on the hero caddy front faceplate
    const latchPivot = markNamedPart(mountPivotAtLocal('lever_latch_pivot', drawerOff, [L.caddyW * 0.22, 0, 0.010 * S], {
        role: 'latch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 52] }, defaultOpenRatio: openAmount
    }));
    const latchOff = makeOffsetGroup(latchPivot, 'lever_latch_offset', { rot: [0, openAmount * 0.78, 0] });
    const latchArm = markNamedPart(makeMesh(
        'raid_latch_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW * 0.56, 0.013 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matHardware
    ));
    latchArm.position.set(-L.caddyW * 0.28, 0, 0.004 * S);
    const latchTab = makeMesh(
        'raid_latch_thumb_tab',
        makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matCopper
    );
    latchTab.position.set(-L.caddyW * 0.54, 0, 0.007 * S);
    latchOff.add(latchArm, latchTab);

    caddyFaceGeo.dispose();
    caddyHandleGeo.dispose();
    caddyVentGeo.dispose();
    lockGeo.dispose();
    ledPillGeo.dispose();

    // ---- 6. Rear Cooling Fan Assembly + I/O Port Cluster + Spec Plate (back_34 Polish) ----
    const rearFaceZ = L.rearZ + 0.003 * S;
    const fanCount = L.bayCount === 6 ? 2 : 1;
    const fanShroudGeo = makeLatheProfile([
        [0, 0], [L.rFan * 1.12, 0], [L.rFan * 1.12, 0.014 * S],
        [L.rFan * 0.96, 0.016 * S], [L.rFan * 0.96, 0.004 * S], [0, 0.004 * S]
    ], 18);
    const fanHubGeo = makeLatheProfile([
        [0, 0], [L.rFan * 0.26, 0], [L.rFan * 0.24, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const bladeGeo = makeRoundedBox(L.rFan * 0.62, 0.016 * S, 0.004 * S, 0.0015 * S, 1, 2.4);

    for (let fi = 0; fi < fanCount; fi++) {
        const fy = fanCount === 2
            ? L.chassisCenterY + (fi === 0 ? 0.068 * S : -0.036 * S)
            : L.chassisCenterY + 0.034 * S;
        const fanGroup = makeGroup(`raid_rear_fan_${fi + 1}`);
        fanGroup.position.set(0, fy, rearFaceZ - 0.006 * S);

        const shroud = markNamedPart(makeMesh(`raid_fan_shroud_${fi + 1}`, fanShroudGeo, matBezel));
        shroud.rotation.x = -Math.PI * 0.5;
        const hub = makeMesh(`raid_fan_hub_${fi + 1}`, fanHubGeo, matHardware);
        hub.rotation.x = -Math.PI * 0.5;
        fanGroup.add(shroud, hub);

        for (let bi = 0; bi < 7; bi++) {
            const ang = (bi / 7) * Math.PI * 2;
            const blade = makeMesh(`raid_fan_blade_${fi + 1}_${bi + 1}`, bladeGeo, matRubber);
            const rMid = L.rFan * 0.56;
            blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, -0.006 * S);
            blade.rotation.set(0.35, 0, ang);
            fanGroup.add(blade);
        }
        animGroup.add(fanGroup);
    }
    fanShroudGeo.dispose();
    fanHubGeo.dispose();
    bladeGeo.dispose();

    // Rear I/O Port Cluster (Thunderbolt 4 x2, 10GbE RJ45, DC Power Jack, Rocker Switch)
    const ioY = L.footH + 0.044 * S;
    const ioBlock = markNamedPart(makeMesh(
        'raid_rear_io_block',
        makeRoundedBox(L.bodyW * 0.78, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.5),
        matBezel
    ));
    ioBlock.position.set(0, ioY, rearFaceZ - 0.005 * S);
    animGroup.add(ioBlock);

    for (let ti = 0; ti < 2; ti++) {
        const tx = -0.062 * S + ti * 0.028 * S;
        const tbPort = makeMesh(`raid_rear_tb4_${ti + 1}`, makeRoundedBox(0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4), matHardware);
        tbPort.position.set(tx, ioY, rearFaceZ - 0.010 * S);
        animGroup.add(tbPort);
    }
    const ethPort = makeMesh('raid_rear_10gbe_port', makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.4), matHardware);
    ethPort.position.set(0.002 * S, ioY, rearFaceZ - 0.010 * S);
    const ethLed = makeMesh('raid_rear_10gbe_led', makeRoundedBox(0.005 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4), matLed, false);
    ethLed.position.set(0.012 * S, ioY + 0.012 * S, rearFaceZ - 0.011 * S);

    const dcJackGeo = makeLatheProfile([[0, 0], [0.0095 * S, 0], [0.0095 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const dcJack = makeMesh('raid_rear_dc_jack', dcJackGeo, matCopper);
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(0.042 * S, ioY, rearFaceZ - 0.008 * S);
    dcJackGeo.dispose();

    const rockerSwitch = makeMesh('raid_rear_rocker_switch', makeRoundedBox(0.016 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4), matRubber);
    rockerSwitch.position.set(0.072 * S, ioY, rearFaceZ - 0.010 * S);
    animGroup.add(ethPort, ethLed, dcJack, rockerSwitch);

    // Rear specification nameplate decal
    const rearPlateY = L.footH + L.bodyH - 0.028 * S;
    const rearPlate = makeMesh(
        'raid_rear_spec_plate_base',
        makeRoundedBox(0.148 * S, 0.042 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matHardware
    );
    rearPlate.position.set(0, rearPlateY, rearFaceZ - 0.004 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('raid_rear_spec_decal', rearPlate, matRearDecal, [0.140 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.hasCarryHandle ? L.handleTopY : L.chassisTopY + 0.010 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, 0.004 * S, -L.caddyD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', animGroup, [0, ioY, rearFaceZ - 0.014 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_raid_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_raid_caddy_top', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}