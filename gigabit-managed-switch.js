// Asset: gigabit_managed_switch | Pack: office_tech | OpenPoly3D V1.0 Recipe
// 1U/2U Enterprise Gigabit Managed Switch with Modular RJ45 Banks, 10G SFP+ Uplinks,
// Openable Top Service Chassis (Internal PCB/Heatsink), and Hot-Swap Sliding PSU Tray.

export const meta = {
    id: 'gigabit_managed_switch',
    name: 'Gigabit Managed Switch',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['network_switch', 'openable_chassis', 'hot_swap_psu', 'stackable_rack_unit'],
    sceneTags: ['switch', 'network', 'gigabit', 'server', 'office_tech', 'rackmount', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'enterprise_slate', options: ['enterprise_slate', 'cloud_silver', 'datacenter_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portBankCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRackEars: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: '24-Port Enterprise Slate', values: { colorway: 'enterprise_slate', accentColor: '', portBankCount: 3, hasRackEars: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '16-Port Desktop Silver', values: { colorway: 'cloud_silver', accentColor: '', portBankCount: 2, hasRackEars: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: '32-Port Open Service Core', values: { colorway: 'datacenter_obsidian', accentColor: '', portBankCount: 4, hasRackEars: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night NOC Telemetry', values: { colorway: 'datacenter_obsidian', accentColor: '#00E5FF', portBankCount: 3, hasRackEars: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '32-Port Cloud Benchtop', values: { colorway: 'cloud_silver', accentColor: '#3FB950', portBankCount: 4, hasRackEars: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['modular_server_rack', 'patch_panel_24port', 'ups_battery_backup', 'network_cable_organizer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['enterprise_slate', 'cloud_silver', 'datacenter_obsidian'], 'enterprise_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portBankCount = clampInt(options.portBankCount, 2, 4, 3);
    const hasRackEars = options.hasRackEars !== undefined ? Boolean(options.hasRackEars) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, portBankCount, hasRackEars, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        enterprise_slate: {
            chassis: '#3E4652', lid: '#4B5563', bezel: '#232830', metal: '#B8C4D0',
            brass: '#D4A24C', rubber: '#262A30', pcb: '#1E6B52',
            ledMain: '#00E5FF', ledAmber: '#FF9E2C', ledOk: '#3FB950'
        },
        cloud_silver: {
            chassis: '#CFD6DF', lid: '#DCE3EC', bezel: '#323842', metal: '#A8B5C4',
            brass: '#D4A24C', rubber: '#2E333B', pcb: '#1F7A5C',
            ledMain: '#2F6FD6', ledAmber: '#FF9E2C', ledOk: '#3FB950'
        },
        datacenter_obsidian: {
            chassis: '#282D36', lid: '#323945', bezel: '#181C22', metal: '#9AA7B5',
            brass: '#D4A24C', rubber: '#1C2026', pcb: '#175E48',
            ledMain: '#00E5FF', ledAmber: '#FF9E2C', ledOk: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.enterprise_slate;
    const glowMainHex = resolveHex(accentColor, pal.ledMain);
    const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

    const chassisWVal = (0.42 + portBankCount * 0.088) * S;
    const footHVal = 0.016 * S;
    const chassisHVal = 0.132 * S;
    const lidThickVal = 0.020 * S;
    const baseHVal = chassisHVal - lidThickVal;
    const chassisDVal = 0.36 * S;

    const L = strictLayout({
        S,
        portBankCount,
        hasRackEars: hasRackEars ? 1 : 0,
        chassisW: chassisWVal,
        chassisH: chassisHVal,
        chassisD: chassisDVal,
        footH: footHVal,
        lidThick: lidThickVal,
        baseH: baseHVal,
        wallThick: 0.020 * S,
        bodyMidY: footHVal + baseHVal * 0.5,
        lidHingeY: footHVal + baseHVal,
        lidHingeZ: -chassisDVal * 0.5 + 0.014 * S,
        frontZ: chassisDVal * 0.5,
        rearZ: -chassisDVal * 0.5,
        cavityFloorY: footHVal + baseHVal * 0.24,
        psuW: 0.115 * S,
        psuH: 0.072 * S,
        psuD: 0.145 * S,
        psuStroke: 0.105 * S,
        psuX: chassisWVal * 0.5 - 0.095 * S,
        bankW: 0.074 * S,
        bankH: 0.044 * S,
        bankGap: 0.012 * S,
        rFoot: 0.022 * S,
        rFan: 0.036 * S,
        rCap: 0.011 * S
    });

    const matChassis = makeMat('mat_sw_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matLid = makeMat('mat_sw_lid', 'primary_surface', {
        color: pal.lid, roughness: 0.40, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matBezel = makeMat('mat_sw_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.74, metalness: 0.05, microKind: 'metal'
    });
    const matMetal = makeMat('mat_sw_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_sw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_sw_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPcb = makeMat('mat_sw_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.52, metalness: 0.12
    });
    const matGlass = makeMat('mat_sw_glass', 'glass_clear', {
        color: '#9ED8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matLedMain = makeMat('mat_sw_led_main', 'emissive_core', {
        color: glowMainHex, roughness: 0.12, metalness: 0.05,
        emissive: glowMainHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowMainHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowMainHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLedAmber = makeMat('mat_sw_led_amber', 'emissive_core', {
        color: pal.ledAmber, roughness: 0.12, metalness: 0.05,
        emissive: pal.ledAmber, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: pal.ledAmber, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.ledAmber, nightEmissiveIntensity: 1.35
    });
    const matLedOk = makeMat('mat_sw_led_ok', 'emissive_core', {
        color: pal.ledOk, roughness: 0.12, metalness: 0.05,
        emissive: pal.ledOk, emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: pal.ledOk, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.ledOk, nightEmissiveIntensity: 1.40
    });

    const totalPorts = portBankCount * 8;
    const matOledDecal = makeCanvasDecal('mat_sw_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowMainHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowMainHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`L3 ${totalPorts}G+4X SFP+`, 26, 58, w - 52);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('PoE+ 370W  41C', 26, 102, w - 52);
        const bars = [0.65, 0.82, 0.45, 0.90, 0.58, 0.74, 0.40, 0.86];
        for (let i = 0; i < bars.length; i++) {
            const bx = 26 + i * 56;
            const bh = Math.round(bars[i] * 78);
            ctx2d.fillStyle = '#1B2838';
            ctx2d.fillRect(bx, 130, 42, 82);
            ctx2d.fillStyle = i % 3 === 0 ? '#3FB950' : glowMainHex;
            ctx2d.fillRect(bx, 212 - bh, 42, bh);
        }
        ctx2d.fillStyle = '#9AA7B5';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('VLAN:OK  LINK:UP', 26, 238, w - 52);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: glowMainHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowMainHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matTopBadge = makeCanvasDecal('mat_sw_top_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowMainHex;
        ctx2d.fillRect(24, 28, 16, h - 56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText(`OP-SW${totalPorts}00G`, 58, 76, w - 82);
        ctx2d.fillStyle = '#9AA7B5';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('MANAGED GIGABIT · L2/L3 CORE', 58, 118, w - 82);
    }, { width: 512, height: 148, transparent: false, roughness: 0.35 });

    const matRearLabel = makeCanvasDecal('mat_sw_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#DCE2EA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#232830';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText(`MODEL: OP-SW${totalPorts}00G`, 24, 52, w - 48);
        ctx2d.font = '22px monospace';
        ctx2d.fillText('AC 100-240V ~ 50/60Hz 6A', 24, 88, w - 48);
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(24 + i * 16, 106, bw, 32);
        }
    }, { width: 512, height: 160, transparent: false, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.enterprise_slate;
        const g = rHex(applied.accentColor, p.ledMain);
        if (matByName.mat_sw_chassis) matByName.mat_sw_chassis.color.set(p.chassis);
        if (matByName.mat_sw_lid) matByName.mat_sw_lid.color.set(p.lid);
        if (matByName.mat_sw_bezel) matByName.mat_sw_bezel.color.set(p.bezel);
        if (matByName.mat_sw_metal) matByName.mat_sw_metal.color.set(p.metal);
        if (matByName.mat_sw_rubber) matByName.mat_sw_rubber.color.set(p.rubber);
        if (matByName.mat_sw_led_main) {
            matByName.mat_sw_led_main.color.set(g);
            setDayEmissive(matByName.mat_sw_led_main, g, 0.35);
            setNightEmissive(matByName.mat_sw_led_main, g, 1.55);
        }
        if (matByName.mat_sw_led_amber) {
            setDayEmissive(matByName.mat_sw_led_amber, p.ledAmber, 0.30);
            setNightEmissive(matByName.mat_sw_led_amber, p.ledAmber, 1.35);
        }
        if (matByName.mat_sw_led_ok) {
            setDayEmissive(matByName.mat_sw_led_ok, p.ledOk, 0.32);
            setNightEmissive(matByName.mat_sw_led_ok, p.ledOk, 1.40);
        }
        if (matByName.mat_sw_oled_decal) {
            setDayEmissive(matByName.mat_sw_oled_decal, g, 0.32);
            setNightEmissive(matByName.mat_sw_oled_decal, g, 1.25);
        }
    });

    // ---- 1. Primary Hollow Chassis Base & 4 Rubber Anti-Vibration Feet ----
    const baseChassis = markNamedPart(makeMesh(
        'switch_chassis_base',
        makeRecessedPanel(L.chassisW, L.baseH, L.chassisD, L.wallThick, L.baseH * 0.76, 0.008 * S, { upAxis: '+y' }),
        matChassis
    ));
    baseChassis.position.set(0, L.bodyMidY, 0);
    animGroup.add(baseChassis);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
        [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`switch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.chassisW * 0.5 - 0.048 * S), 0, sz * (L.chassisD * 0.5 - 0.048 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Front Faceplate (+Z): OLED Telemetry, Console, RJ45 Banks & 10G SFP+ Uplinks ----
    const frontBezelD = 0.022 * S;
    const frontBezel = markNamedPart(makeMesh(
        'switch_front_bezel',
        makeRecessedPanel(L.chassisW - 0.020 * S, L.baseH - 0.016 * S, frontBezelD, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matBezel
    ));
    frontBezel.position.set(0, L.bodyMidY, L.frontZ + frontBezelD * 0.5 - 0.004 * S);
    animGroup.add(frontBezel);
    const facePlaneZ = L.frontZ + frontBezelD - 0.014 * S;

    const oledW = 0.092 * S;
    const oledH = 0.048 * S;
    const oledX = -L.chassisW * 0.5 + 0.072 * S;
    const oledFrame = markNamedPart(makeMesh(
        'switch_oled_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(oledW + 0.014 * S, oledH + 0.014 * S, 0.014 * S, 0.005 * S, 2, smooth)),
        matMetal
    ));
    oledFrame.position.set(oledX, L.bodyMidY + 0.010 * S, facePlaneZ + 0.006 * S);
    animGroup.add(oledFrame);

    mountSurfaceDecal('switch_oled_screen', oledFrame, matOledDecal, [oledW, oledH], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh('switch_oled_lens', makeRoundedBox(oledW + 0.002 * S, oledH + 0.002 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
    oledGlass.position.set(oledX, L.bodyMidY + 0.010 * S, facePlaneZ + 0.019 * S);
    animGroup.add(oledGlass);

    const statusLedGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const statusSpecs = [
        { tag: 'pwr', dx: -0.032 * S, mat: matLedOk },
        { tag: 'sys', dx: -0.011 * S, mat: matLedMain },
        { tag: 'poe', dx: 0.010 * S, mat: matLedAmber },
        { tag: 'cld', dx: 0.031 * S, mat: matLedMain }
    ];
    for (const st of statusSpecs) {
        const led = makeMesh(`switch_status_led_${st.tag}`, statusLedGeo, st.mat, false);
        led.position.set(oledX + st.dx, L.bodyMidY - 0.028 * S, facePlaneZ + 0.008 * S);
        animGroup.add(led);
    }
    statusLedGeo.dispose();

    const consoleX = oledX + 0.074 * S;
    const consoleCage = makeMesh('switch_console_port', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal);
    consoleCage.position.set(consoleX, L.bodyMidY + 0.012 * S, facePlaneZ + 0.006 * S);
    const consoleSlot = makeMesh('switch_console_slot', makeRoundedBox(0.016 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.4), matBezel);
    consoleSlot.position.set(consoleX, L.bodyMidY + 0.012 * S, facePlaneZ + 0.012 * S);
    const usbMgmt = makeMesh('switch_usb_mgmt', makeRoundedBox(0.022 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetal);
    usbMgmt.position.set(consoleX, L.bodyMidY - 0.016 * S, facePlaneZ + 0.005 * S);
    animGroup.add(consoleCage, consoleSlot, usbMgmt);

    // Modular 8-Port Gigabit RJ45 Banks (2 to 4 banks driven by portBankCount)
    const bankSpan = portBankCount * L.bankW + (portBankCount - 1) * L.bankGap;
    const bankCenterShift = 0.012 * S;
    const bankStartX = bankCenterShift - bankSpan * 0.5 + L.bankW * 0.5;
    const bankShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW, L.bankH, 0.016 * S, 0.004 * S, 2, smooth));
    const portRecessGeo = makeRoundedBox(L.bankW - 0.010 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const pinBarGeo = makeRoundedBox(L.bankW - 0.016 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4);
    const bankLedGeo = makeRoundedBox(0.007 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);

    for (let b = 0; b < portBankCount; b++) {
        const bx = bankStartX + b * (L.bankW + L.bankGap);
        const bankShell = markNamedPart(makeMesh(`switch_rj45_bank_${b + 1}`, bankShellGeo, matMetal));
        bankShell.position.set(bx, L.bodyMidY - 0.004 * S, facePlaneZ + 0.007 * S);
        const topRow = makeMesh(`switch_rj45_row_top_${b + 1}`, portRecessGeo, matBezel);
        topRow.position.set(bx, L.bodyMidY + 0.006 * S, facePlaneZ + 0.014 * S);
        const botRow = makeMesh(`switch_rj45_row_bot_${b + 1}`, portRecessGeo, matBezel);
        botRow.position.set(bx, L.bodyMidY - 0.014 * S, facePlaneZ + 0.014 * S);
        const pinTop = makeMesh(`switch_rj45_pins_top_${b + 1}`, pinBarGeo, matBrass);
        pinTop.position.set(bx, L.bodyMidY + 0.010 * S, facePlaneZ + 0.016 * S);
        const pinBot = makeMesh(`switch_rj45_pins_bot_${b + 1}`, pinBarGeo, matBrass);
        pinBot.position.set(bx, L.bodyMidY - 0.018 * S, facePlaneZ + 0.016 * S);
        animGroup.add(bankShell, topRow, botRow, pinTop, pinBot);

        for (let k = 0; k < 4; k++) {
            const lx = bx - L.bankW * 0.33 + k * (L.bankW * 0.22);
            const ledMat = (b + k) % 3 === 0 ? matLedAmber : matLedOk;
            const pLed = makeMesh(`switch_port_led_${b + 1}_${k + 1}`, bankLedGeo, ledMat, false);
            pLed.position.set(lx, L.bodyMidY + L.bankH * 0.5 + 0.006 * S, facePlaneZ + 0.009 * S);
            animGroup.add(pLed);
        }
    }
    bankShellGeo.dispose(); portRecessGeo.dispose(); pinBarGeo.dispose(); bankLedGeo.dispose();

    // Right Zone: 4x 10G SFP+ Fiber Uplink Cages (2 columns x 2 rows)
    const sfpBaseX = L.chassisW * 0.5 - 0.068 * S;
    const sfpCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const sfpPlugGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    const sfpBailGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.006 * S, 0.001 * S, 1, 2.4);
    const sfpLedGeo = makeRoundedBox(0.006 * S, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.4);

    for (let col = 0; col < 2; col++) {
        for (let row = 0; row < 2; row++) {
            const sx = sfpBaseX + (col === 0 ? -0.018 * S : 0.018 * S);
            const sy = L.bodyMidY + (row === 0 ? 0.013 * S : -0.015 * S);
            const cage = makeMesh(`switch_sfp_cage_${col + 1}_${row + 1}`, sfpCageGeo, matMetal);
            cage.position.set(sx, sy, facePlaneZ + 0.008 * S);
            const plug = makeMesh(`switch_sfp_plug_${col + 1}_${row + 1}`, sfpPlugGeo, matBezel);
            plug.position.set(sx, sy, facePlaneZ + 0.015 * S);
            const bail = makeMesh(`switch_sfp_bail_${col + 1}_${row + 1}`, sfpBailGeo, row === 0 ? matLedMain : matBrass);
            bail.position.set(sx, sy - 0.005 * S, facePlaneZ + 0.020 * S);
            const sLed = makeMesh(`switch_sfp_led_${col + 1}_${row + 1}`, sfpLedGeo, col === 0 ? matLedMain : matLedAmber, false);
            sLed.position.set(sx, sy + 0.014 * S, facePlaneZ + 0.010 * S);
            animGroup.add(cage, plug, bail, sLed);
        }
    }
    sfpCageGeo.dispose(); sfpPlugGeo.dispose(); sfpBailGeo.dispose(); sfpLedGeo.dispose();

    // ---- 3. Side Intake Louvers (±X) + Optional 19" Rackmount Ears or Desktop Bumpers ----
    const ventGeoL = makeRecessedPanel(0.018 * S, L.baseH * 0.56, L.chassisD * 0.54, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
    const ventGeoR = makeRecessedPanel(0.018 * S, L.baseH * 0.56, L.chassisD * 0.54, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
    const ventL = markNamedPart(makeMesh('switch_side_vent_l', ventGeoL, matBezel));
    ventL.position.set(L.chassisW * 0.5 + 0.004 * S, L.bodyMidY, -0.02 * S);
    const ventR = markNamedPart(makeMesh('switch_side_vent_r', ventGeoR, matBezel));
    ventR.position.set(-L.chassisW * 0.5 - 0.004 * S, L.bodyMidY, -0.02 * S);
    animGroup.add(ventL, ventR);
    ventGeoL.dispose(); ventGeoR.dispose();

    const louverFinGeo = makeRoundedBox(0.008 * S, 0.006 * S, L.chassisD * 0.46, 0.002 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let f = -1; f <= 1; f++) {
            const fin = makeMesh(`switch_side_fin_${tag}_${f + 2}`, louverFinGeo, matMetal);
            fin.position.set(sgn * (L.chassisW * 0.5 + 0.009 * S), L.bodyMidY + f * 0.016 * S, -0.02 * S);
            animGroup.add(fin);
        }
    }
    louverFinGeo.dispose();

    if (hasRackEars) {
        const earPts = [
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S],
            [0.014 * S, 0.012 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]
        ];
        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, L.baseH * 0.84, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
        const screwGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.008 * S], [0, 0.008 * S]], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ear = markNamedPart(makeMesh(`switch_rack_ear_${tag}`, earGeo, matMetal));
            ear.position.set(sgn * (L.chassisW * 0.5 - 0.002 * S), L.bodyMidY, L.frontZ - 0.008 * S);
            if (sgn < 0) ear.rotation.y = Math.PI;
            animGroup.add(ear);

            const earOutX = sgn * (L.chassisW * 0.5 + 0.032 * S);
            for (const sy of [-1, 1]) {
                const scr = makeMesh(`switch_rack_screw_${tag}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
                scr.rotation.x = Math.PI * 0.5;
                scr.position.set(earOutX, L.bodyMidY + sy * 0.028 * S, L.frontZ + 0.002 * S);
                animGroup.add(scr);
            }
            const hTop = [earOutX, L.bodyMidY + 0.028 * S, L.frontZ + 0.036 * S];
            const hBot = [earOutX, L.bodyMidY - 0.028 * S, L.frontZ + 0.036 * S];
            makeStrutBetween(`switch_handle_bar_${tag}`, hTop, hBot, 0.006 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
            makeStrutBetween(`switch_handle_post_t_${tag}`, [earOutX, L.bodyMidY + 0.028 * S, L.frontZ - 0.004 * S], hTop, 0.0055 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
            makeStrutBetween(`switch_handle_post_b_${tag}`, [earOutX, L.bodyMidY - 0.028 * S, L.frontZ - 0.004 * S], hBot, 0.0055 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
        }
        earGeo.dispose(); screwGeo.dispose();
    } else {
        const bumperGeo = makeRoundedBox(0.020 * S, L.baseH * 0.88, L.chassisD * 0.92, 0.008 * S, 2, smooth);
        for (const sgn of [-1, 1]) {
            const bumper = markNamedPart(makeMesh(`switch_desktop_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
            bumper.position.set(sgn * (L.chassisW * 0.5 + 0.006 * S), L.bodyMidY, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    // ---- 4. Internal Electronics Bay (Visible when Top Service Lid Opens) ----
    const pcbMesh = markNamedPart(makeMesh(
        'switch_internal_pcb',
        makeRoundedBox(L.chassisW - L.wallThick * 2 - 0.016 * S, 0.010 * S, L.chassisD - L.wallThick * 2 - 0.016 * S, 0.003 * S, 1, 2.5),
        matPcb
    ));
    pcbMesh.position.set(0, L.cavityFloorY + 0.005 * S, 0);
    animGroup.add(pcbMesh);

    const asicBase = makeMesh('switch_asic_heatsink_base', makeRoundedBox(0.11 * S, 0.012 * S, 0.11 * S, 0.003 * S, 1, 2.5), matMetal);
    asicBase.position.set(-0.04 * S, L.cavityFloorY + 0.016 * S, 0.01 * S);
    animGroup.add(asicBase);

    const finGeo = makeRoundedBox(0.106 * S, 0.024 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const fz = 0.01 * S - 0.045 * S + i * 0.018 * S;
        const hFin = makeMesh(`switch_heatsink_fin_${i + 1}`, finGeo, matMetal);
        hFin.position.set(-0.04 * S, L.cavityFloorY + 0.032 * S, fz);
        animGroup.add(hFin);
    }
    finGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [L.rCap, 0], [L.rCap, 0.032 * S], [0, 0.032 * S]], 10);
    for (let c = 0; c < 4; c++) {
        const cap = makeMesh(`switch_capacitor_${c + 1}`, capGeo, c % 2 === 0 ? matBezel : matMetal);
        cap.position.set(0.065 * S + (c % 2) * 0.030 * S, L.cavityFloorY + 0.008 * S, 0.035 * S - Math.floor(c / 2) * 0.034 * S);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const chokeGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 16);
    for (let t = 0; t < 2; t++) {
        const choke = makeMesh(`switch_poe_choke_${t + 1}`, chokeGeo, matBrass);
        choke.position.set(-0.155 * S, L.cavityFloorY + 0.024 * S, -0.025 * S + t * 0.052 * S);
        animGroup.add(choke);
    }
    chokeGeo.dispose();

    // ---- 5. Hinged Top Service Lid (lid_pivot at Upper-Rear Rim, Opens Around -X) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.44), 0, 0] });

    const lidCenterZ = L.chassisD * 0.5 - 0.014 * S;
    const lidShell = markNamedPart(makeMesh(
        'switch_top_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.004 * S, L.lidThick, L.chassisD + 0.004 * S, 0.008 * S, 2, smooth)),
        matLid
    ));
    lidShell.position.set(0, L.lidThick * 0.5, lidCenterZ);
    lidOff.add(lidShell);

    const topRibGeo = makeRoundedBox(L.chassisW * 0.72, 0.007 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`switch_top_rib_${r + 1}`, topRibGeo, matChassis);
        rib.position.set(0, L.lidThick + 0.002 * S, lidCenterZ - 0.085 * S + r * 0.042 * S);
        lidOff.add(rib);
    }
    topRibGeo.dispose();

    const badgePlate = makeMesh(
        'switch_top_badge_plate',
        makeRoundedBox(0.20 * S, 0.006 * S, 0.062 * S, 0.003 * S, 1, 2.5),
        matBezel
    );
    badgePlate.position.set(-L.chassisW * 0.20, L.lidThick + 0.002 * S, lidCenterZ + 0.082 * S);
    lidOff.add(badgePlate);

    mountSurfaceDecal('switch_top_badge_decal', badgePlate, matTopBadge, [0.184 * S, 0.050 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: lidOff
    });

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knuck = makeMesh(`switch_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
        knuck.rotation.z = Math.PI * 0.5;
        knuck.position.set(sgn * (L.chassisW * 0.34), L.lidHingeY, L.rearZ - 0.004 * S);
        animGroup.add(knuck);
    }
    hingeKnuckleGeo.dispose();

    // ---- 6. Rear Panel (-Z): Dual Exhaust Fans, Ground Lug, Spec Label & Hot-Swap Sliding PSU ----
    const fanRingGeo = new THREE.TorusGeometry(L.rFan, 0.007 * S, 8, 18);
    const fanHubGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 10);
    const fanBackGeo = makeRoundedBox(L.rFan * 2.1, L.rFan * 2.1, 0.010 * S, 0.004 * S, 1, 2.4);
    for (let fn = 0; fn < 2; fn++) {
        const fx = -L.chassisW * 0.5 + 0.072 * S + fn * 0.092 * S;
        const fBack = makeMesh(`switch_rear_fan_bay_${fn + 1}`, fanBackGeo, matBezel);
        fBack.position.set(fx, L.bodyMidY, L.rearZ - 0.003 * S);
        const fRing = markNamedPart(makeMesh(`switch_rear_fan_ring_${fn + 1}`, fanRingGeo, matMetal));
        fRing.position.set(fx, L.bodyMidY, L.rearZ - 0.008 * S);
        const fHub = makeMesh(`switch_rear_fan_hub_${fn + 1}`, fanHubGeo, matRubber);
        fHub.rotation.x = -Math.PI * 0.5;
        fHub.position.set(fx, L.bodyMidY, L.rearZ - 0.004 * S);
        animGroup.add(fBack, fRing, fHub);
    }
    fanRingGeo.dispose(); fanHubGeo.dispose(); fanBackGeo.dispose();

    const gndLug = makeMesh('switch_rear_ground_lug', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 10), matBrass);
    gndLug.rotation.x = -Math.PI * 0.5;
    gndLug.position.set(-0.02 * S, L.bodyMidY - 0.024 * S, L.rearZ - 0.002 * S);
    animGroup.add(gndLug);

    const rearPlate = makeMesh('switch_rear_spec_plate', makeRoundedBox(0.115 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
    rearPlate.position.set(0.01 * S, L.bodyMidY + 0.014 * S, L.rearZ - 0.004 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('switch_rear_spec_decal', rearPlate, matRearLabel, [0.104 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const psuFrame = markNamedPart(makeMesh(
        'switch_psu_bay_frame',
        makeRecessedPanel(L.psuW + 0.016 * S, L.psuH + 0.016 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
        matBezel
    ));
    psuFrame.position.set(L.psuX, L.bodyMidY, L.rearZ - 0.004 * S);
    animGroup.add(psuFrame);

    const psuPivot = markNamedPart(mountPivotAtLocal('psu_tray_pivot', animGroup, [L.psuX, L.bodyMidY, L.rearZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.psuStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const psuOff = makeOffsetGroup(psuPivot, 'psu_slide_offset', { pos: [0, 0, -openAmount * L.psuStroke] });

    const psuBody = markNamedPart(makeMesh(
        'switch_psu_module',
        bakeConvexEdgeHighlight(makeRoundedBox(L.psuW, L.psuH, L.psuD, 0.005 * S, 2, smooth)),
        matMetal
    ));
    psuBody.position.set(0, 0, L.psuD * 0.5 - 0.014 * S);
    const acInlet = makeMesh('switch_psu_ac_inlet', makeRoundedBox(0.038 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBezel);
    acInlet.position.set(-0.024 * S, 0, -0.015 * S);
    const psuLed = makeMesh('switch_psu_led', makeRoundedBox(0.008 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matLedOk, false);
    psuLed.position.set(0.036 * S, 0.018 * S, -0.015 * S);
    psuOff.add(psuBody, acInlet, psuLed);

    const pTop = [0.034 * S, 0.016 * S, -0.038 * S];
    const pBot = [0.034 * S, -0.018 * S, -0.038 * S];
    makeStrutBetween('switch_psu_handle_bar', pTop, pBot, 0.005 * S, matBrass, { parent: psuOff, embed: 0.003 * S });
    makeStrutBetween('switch_psu_handle_top', [0.034 * S, 0.016 * S, -0.012 * S], pTop, 0.0045 * S, matBrass, { parent: psuOff, embed: 0.004 * S });
    makeStrutBetween('switch_psu_handle_bot', [0.034 * S, -0.018 * S, -0.012 * S], pBot, 0.0045 * S, matBrass, { parent: psuOff, embed: 0.004 * S });

    // ---- 7. Standard Sockets & Analytical Collider ----
    addSocket('top_stack', lidOff, [0, L.lidThick, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [sfpBaseX - 0.018 * S, L.bodyMidY + 0.013 * S, facePlaneZ + 0.022 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [sfpBaseX + 0.018 * S, L.bodyMidY + 0.013 * S, facePlaneZ + 0.022 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_switch_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });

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