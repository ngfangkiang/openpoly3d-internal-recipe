// Asset: nas_enclosure | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular desktop hot-swap NAS enclosure with prismatic drive sled, OLED telemetry & rear cooling fans
export const meta = {
    id: 'nas_enclosure',
    name: 'Modular Desktop NAS Enclosure',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_appliance', 'hot_swap_drive_bay', 'status_display', 'surface_placement'],
    sceneTags: ['nas', 'server', 'storage', 'office_tech', 'hardware', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_anodized', options: ['obsidian_anodized', 'silver_studio', 'industrial_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasTopHandle: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: '4-Bay Obsidian NAS', values: { colorway: 'obsidian_anodized', accentColor: '', bayCount: 4, hasTopHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '2-Bay Compact Silver', values: { colorway: 'silver_studio', accentColor: '', bayCount: 2, hasTopHandle: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: '6-Bay Open Hot-Swap', values: { colorway: 'industrial_graphite', accentColor: '#FF9E2C', bayCount: 6, hasTopHandle: true, openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Server Rack Glow', values: { colorway: 'obsidian_anodized', accentColor: '#00E5FF', bayCount: 4, hasTopHandle: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '6-Bay Low-Profile Silver', values: { colorway: 'silver_studio', accentColor: '#3B8C5A', bayCount: 6, hasTopHandle: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desktop_workstation_tower', 'network_switch_rack', 'ups_battery_backup', 'studio_monitor_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_anodized', 'silver_studio', 'industrial_graphite'], 'obsidian_anodized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawBayCount = clampInt(options.bayCount, 2, 6, 4);
    const bayCount = rawBayCount <= 2 ? 2 : (rawBayCount >= 6 ? 6 : 4);
    const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasTopHandle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_anodized: { shell: '#323842', chassis: '#21252C', trim: '#B8C4D0', rubber: '#191C22', hdd: '#8E99A6', pcb: '#1E5B4C', glow: '#00E5FF', pwr: '#3B8C5A' },
        silver_studio: { shell: '#C5CDD6', chassis: '#363C46', trim: '#E2E8EE', rubber: '#262A32', hdd: '#9BA5B2', pcb: '#216353', glow: '#2F6FD6', pwr: '#00E5FF' },
        industrial_graphite: { shell: '#48505C', chassis: '#262B33', trim: '#D4A24C', rubber: '#1C2026', hdd: '#86919E', pcb: '#245947', glow: '#FF9E2C', pwr: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_anodized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.068 * S;
    const bayGap = 0.010 * S;
    const bayAreaW = bayCount * bayW + (bayCount - 1) * bayGap;
    const sideColW = 0.096 * S;
    const framePadX = 0.032 * S;
    const bodyW = bayAreaW + sideColW + framePadX * 2 + 0.018 * S;
    const bodyH = 0.33 * S;
    const bodyD = 0.42 * S;
    const footH = 0.024 * S;

    const L = strictLayout({
        S, bayCount, hasTopHandle,
        bayW, bayGap, bayAreaW, sideColW, framePadX,
        bodyW, bodyH, bodyD, footH,
        shellBaseY: footH,
        shellCenterY: footH + bodyH * 0.5,
        shellTopY: footH + bodyH,
        wallThick: 0.018 * S,
        bayH: bodyH - 0.072 * S,
        bayCageW: bayAreaW + 0.028 * S,
        bayCageH: bodyH - 0.044 * S,
        bayCageD: 0.28 * S,
        bayCenterX: (sideColW + 0.018 * S) * 0.5,
        ctrlCenterX: -(bayAreaW + 0.018 * S) * 0.5,
        trayD: 0.24 * S,
        trayStroke: 0.21 * S,
        rFoot: 0.024 * S,
        rFan: bayCount === 2 ? 0.072 * S : 0.068 * S,
        rBtn: 0.016 * S,
        rScrew: 0.0045 * S,
        handleH: 0.058 * S
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matShell = makeMat('mat_nas_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matChassis = makeMat('mat_nas_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.76, metalness: 0.06,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_nas_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_nas_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matHdd = makeMat('mat_nas_hdd', 'metal_hardware', {
        color: pal.hdd, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matPcb = makeMat('mat_nas_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.52, metalness: 0.14
    });
    const matGlass = makeMat('mat_nas_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_nas_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matPwrLed = makeMat('mat_nas_pwr_led', 'emissive_core', {
        color: pal.pwr, roughness: 0.14, metalness: 0.05,
        emissive: pal.pwr, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: pal.pwr, dayEmissiveIntensity: 0.38,
        nightEmissive: pal.pwr, nightEmissiveIntensity: 1.65
    });

    const matOled = makeCanvasDecal('mat_nas_oled', (ctx, w, h) => {
        ctx.fillStyle = '#09111A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`NAS-${bayCount}B PRO`, 28, 56, w - 56);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('RAID 5 · HEALTHY', 28, 96, w - 56);
        ctx.fillStyle = '#7FB6D9';
        ctx.font = '22px monospace';
        ctx.fillText('18.4 / 32.0 TB  34C', 28, 134, w - 56);
        ctx.fillStyle = '#182838';
        ctx.fillRect(28, 158, w - 56, 26);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 158, Math.round((w - 56) * 0.58), 26);
        ctx.fillStyle = '#56D68B';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('10GbE LINK UP · 420 MB/s', 28, 222, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matRearLabel = makeCanvasDecal('mat_nas_rear_label', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7785';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`OP3D-NAS-${bayCount}00 · 10GbE`, 24, 52, w - 48);
        ctx.fillStyle = '#9BA8B6';
        ctx.font = '20px monospace';
        ctx.fillText('LAN1   LAN2   USB-C  DC 19V', 24, 108, w - 48);
        ctx.fillText('INPUT: 19V === 6.32A MAX', 24, 154, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CE · FCC · CLASS B · ESD SAFE', 24, 208, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_anodized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nas_shell) matByName.mat_nas_shell.color.set(p.shell);
        if (matByName.mat_nas_chassis) matByName.mat_nas_chassis.color.set(p.chassis);
        if (matByName.mat_nas_trim) matByName.mat_nas_trim.color.set(p.trim);
        if (matByName.mat_nas_rubber) matByName.mat_nas_rubber.color.set(p.rubber);
        if (matByName.mat_nas_hdd) matByName.mat_nas_hdd.color.set(p.hdd);
        if (matByName.mat_nas_led) {
            matByName.mat_nas_led.color.set(g);
            setDayEmissive(matByName.mat_nas_led, g, 0.45);
            setNightEmissive(matByName.mat_nas_led, g, 1.85);
        }
        if (matByName.mat_nas_pwr_led) {
            matByName.mat_nas_pwr_led.color.set(p.pwr);
            setDayEmissive(matByName.mat_nas_pwr_led, p.pwr, 0.38);
            setNightEmissive(matByName.mat_nas_pwr_led, p.pwr, 1.65);
        }
        if (matByName.mat_nas_oled) {
            setDayEmissive(matByName.mat_nas_oled, '#FFFFFF', 0.42);
            setNightEmissive(matByName.mat_nas_oled, '#FFFFFF', 1.15);
        }
    });

    // 1. Anti-vibration rubber feet + anodized trim rings
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.005 * S],
        [L.rFoot * 0.96, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 14);
    const footRingGeo = makeLatheProfile([
        [0, L.footH * 0.45], [L.rFoot * 1.06, L.footH * 0.45],
        [L.rFoot * 1.04, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.bodyW * 0.5 - 0.044 * S);
            const fz = sz * (L.bodyD * 0.5 - 0.052 * S);
            const foot = markNamedPart(makeMesh(`nas_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`nas_foot_ring_${tag}`, footRingGeo, matTrim);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    // 2. Primary unibody shell: outer anodized wrap + matte core + true hollow drive bay cavity
    const coreBackD = L.bodyD - L.bayCageD - 0.012 * S;
    const coreBack = markNamedPart(makeMesh('nas_rear_core', makeRoundedBox(L.bodyW - 0.024 * S, L.bodyH - 0.024 * S, coreBackD + 0.024 * S, 0.014 * S, 2, smoothVal), matChassis));
    coreBack.position.set(0, L.shellCenterY, -L.bodyD * 0.5 + coreBackD * 0.5 + 0.012 * S);
    animGroup.add(coreBack);

    const bayCage = markNamedPart(makeMesh('nas_bay_cage', makeRecessedPanel(L.bayCageW, L.bayCageH, L.bayCageD, 0.014 * S, L.bayCageD - 0.024 * S, 0.006 * S, { upAxis: '+z' }), matChassis));
    bayCage.position.set(L.bayCenterX, L.shellCenterY, L.bodyD * 0.5 - L.bayCageD * 0.5 - 0.008 * S);
    animGroup.add(bayCage);

    // Internal SATA backplane PCB visible inside hollow bay cavity
    const backplanePcb = makeMesh('nas_sata_backplane', makeRoundedBox(L.bayAreaW - 0.008 * S, L.bayH - 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5), matPcb);
    backplanePcb.position.set(L.bayCenterX, L.shellCenterY, L.bodyD * 0.5 - L.bayCageD + 0.024 * S);
    animGroup.add(backplanePcb);

    // Front right-side asymmetric control column
    const ctrlCol = markNamedPart(makeMesh('nas_control_column', makeRoundedBox(L.sideColW, L.bayCageH, L.bayCageD, 0.012 * S, 2, smoothVal), matChassis));
    ctrlCol.position.set(L.ctrlCenterX, L.shellCenterY, L.bodyD * 0.5 - L.bayCageD * 0.5 - 0.008 * S);
    animGroup.add(ctrlCol);

    // Outer anodized wrap-around panels (stepped cleanly proud of matte inner core)
    const topPanel = markNamedPart(makeMesh('nas_shell_top', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.wallThick, L.bodyD, 0.008 * S, 2, smoothVal)), matShell));
    topPanel.position.set(0, L.shellTopY - L.wallThick * 0.5, 0);
    const botPanel = markNamedPart(makeMesh('nas_shell_bottom', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.wallThick, L.bodyD, 0.008 * S, 2, smoothVal)), matShell));
    botPanel.position.set(0, L.shellBaseY + L.wallThick * 0.5, 0);
    animGroup.add(topPanel, botPanel);

    const sideWallH = L.bodyH - L.wallThick * 2 + 0.010 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(`nas_shell_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, sideWallH, L.bodyD - 0.006 * S, 0.007 * S, 2, smoothVal)), matShell));
        sidePanel.position.set(sgn * (L.bodyW * 0.5 - L.wallThick * 0.5), L.shellCenterY, 0);
        animGroup.add(sidePanel);

        // Side intake vent trim + decorative brushed rail
        const ventStrip = makeMesh(`nas_side_vent_${tag}`, makeRecessedPanel(0.010 * S, sideWallH * 0.54, L.bodyD * 0.58, 0.012 * S, 0.005 * S, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matChassis);
        ventStrip.position.set(sgn * (L.bodyW * 0.5 + 0.001 * S), L.shellCenterY - 0.012 * S, -0.01 * S);
        const sideRail = makeMesh(`nas_side_rail_${tag}`, makeRoundedBox(0.008 * S, 0.014 * S, L.bodyD * 0.72, 0.003 * S, 1, 2.5), matTrim);
        sideRail.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.shellTopY - L.wallThick - 0.022 * S, 0);
        animGroup.add(ventStrip, sideRail);
    }

    // 3. Top thermal louver channel & optional carrying handle
    const topVentRecess = makeMesh('nas_top_vent_bay', makeRecessedPanel(L.bodyW * 0.76, 0.012 * S, L.bodyD * 0.42, 0.012 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }), matChassis);
    topVentRecess.position.set(0, L.shellTopY + 0.001 * S, -0.04 * S);
    animGroup.add(topVentRecess);

    for (let i = 0; i < 5; i++) {
        const slatZ = -0.105 * S + i * 0.032 * S;
        const slat = makeMesh(`nas_top_slat_${i + 1}`, makeRoundedBox(L.bodyW * 0.68, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5), matTrim);
        slat.position.set(0, L.shellTopY + 0.003 * S, slatZ);
        animGroup.add(slat);
    }

    if (hasTopHandle) {
        const hSpan = Math.min(L.bodyW * 0.52, 0.24 * S);
        const hZ = 0.065 * S;
        for (const sgn of [-1, 1]) {
            const mount = makeMesh(`nas_handle_mount_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.5)), matTrim);
            mount.position.set(sgn * hSpan * 0.5, L.shellTopY + 0.005 * S, hZ);
            animGroup.add(mount);
        }
        const handlePts = [
            [-hSpan * 0.5, L.shellTopY + 0.004 * S, hZ],
            [-hSpan * 0.5, L.shellTopY + L.handleH * 0.85, hZ],
            [-hSpan * 0.36, L.shellTopY + L.handleH, hZ],
            [hSpan * 0.36, L.shellTopY + L.handleH, hZ],
            [hSpan * 0.5, L.shellTopY + L.handleH * 0.85, hZ],
            [hSpan * 0.5, L.shellTopY + 0.004 * S, hZ]
        ];
        const handleBar = markNamedPart(makeMesh('nas_top_handle', makeTaperedTube(handlePts, 0.011 * S, 20, 10, { profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1] }), matTrim));
        animGroup.add(handleBar);
    }

    // 4. Hot-Swap Drive Bays (Bay 1 is prismatic sliding hero sled with 3.5" SATA HDD inside)
    const bayStartX = L.bayCenterX + L.bayAreaW * 0.5 - L.bayW * 0.5;
    const frontFaceZ = L.bodyD * 0.5 - 0.008 * S;
    let drawerOff = null;

    for (let i = 0; i < bayCount; i++) {
        const bx = bayStartX - i * (L.bayW + L.bayGap);
        const isHeroBay = i === 0;
        let bayHost = animGroup;
        let localX = bx;
        let localY = L.shellCenterY;
        let localZ = frontFaceZ;

        if (isHeroBay) {
            const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bay_1_pivot', animGroup, [bx, L.shellCenterY, frontFaceZ], {
                role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
            }));
            drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bay_1_offset', { pos: [0, 0, openAmount * L.trayStroke] });
            bayHost = drawerOff;
            localX = 0;
            localY = 0;
            localZ = 0;

            // Full internal sled frame + 3.5" SATA HDD revealed when openAmount > 0
            const sledFloor = makeMesh('nas_bay_1_sled_floor', makeRoundedBox(L.bayW - 0.006 * S, 0.010 * S, L.trayD, 0.003 * S, 1, 2.5), matTrim);
            sledFloor.position.set(0, -L.bayH * 0.44, -L.trayD * 0.5);
            const hddBody = markNamedPart(makeMesh('nas_bay_1_hdd', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.014 * S, L.bayH * 0.78, L.trayD - 0.024 * S, 0.005 * S, 2, 2.5)), matHdd));
            hddBody.position.set(0, -0.004 * S, -L.trayD * 0.5);
            const hddPcb = makeMesh('nas_bay_1_hdd_pcb', makeRoundedBox(L.bayW - 0.020 * S, L.bayH * 0.62, L.trayD * 0.68, 0.002 * S, 1, 2.5), matPcb);
            hddPcb.position.set(L.bayW * 0.5 - 0.008 * S, -0.004 * S, -L.trayD * 0.52);
            const railTop = makeMesh('nas_bay_1_rail_top', makeRoundedBox(L.bayW - 0.008 * S, 0.010 * S, L.trayD, 0.003 * S, 1, 2.5), matTrim);
            railTop.position.set(0, L.bayH * 0.44, -L.trayD * 0.5);
            bayHost.add(sledFloor, hddBody, hddPcb, railTop);
        }

        // Front drive bay bezel + latch lever + keyhole + activity LED
        const bezel = markNamedPart(makeMesh(`nas_bay_${i + 1}_bezel`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.004 * S, L.bayH, 0.018 * S, 0.005 * S, 2, smoothVal)), matShell));
        bezel.position.set(localX, localY, localZ - 0.006 * S);

        const ventInset = makeMesh(`nas_bay_${i + 1}_vent`, makeRoundedBox(L.bayW * 0.64, L.bayH * 0.48, 0.006 * S, 0.002 * S, 1, 2.5), matChassis);
        ventInset.position.set(localX, localY + L.bayH * 0.06, localZ + 0.002 * S);

        const latch = makeMesh(`nas_bay_${i + 1}_latch`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.68, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matTrim);
        latch.position.set(localX, localY - L.bayH * 0.30, localZ + 0.006 * S);

        const lockDot = makeMesh(`nas_bay_${i + 1}_lock`, makeRoundedBox(0.010 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4), matChassis);
        lockDot.position.set(localX, localY - L.bayH * 0.41, localZ + 0.004 * S);

        const ledPill = makeMesh(`nas_bay_${i + 1}_led`, makeRoundedBox(L.bayW * 0.42, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLed, false);
        ledPill.position.set(localX, localY + L.bayH * 0.39, localZ + 0.004 * S);

        bayHost.add(bezel, ventInset, latch, lockDot, ledPill);
    }

    // 5. Front Control Column: Recessed OLED telemetry screen + power ring + front USB ports
    const oledW = L.sideColW * 0.78;
    const oledH = 0.044 * S;
    const oledY = L.shellCenterY + L.bayH * 0.28;
    const oledFrame = markNamedPart(makeMesh('nas_oled_frame', makeRecessedPanel(oledW + 0.010 * S, oledH + 0.010 * S, 0.014 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' }), matTrim));
    oledFrame.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.001 * S);
    animGroup.add(oledFrame);

    const oledBacking = makeMesh('nas_oled_backing', makeRoundedBox(oledW, oledH, 0.006 * S, 0.001 * S, 1, 2.5), matChassis);
    oledBacking.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.002 * S);
    animGroup.add(oledBacking);
    mountSurfaceDecal('nas_oled_decal', oledBacking, matOled, [oledW * 0.96, oledH * 0.94], { face: '+z', surfaceOffset: 0.0042 });

    const oledGlass = makeMesh('nas_oled_glass', makeRoundedBox(oledW * 0.98, oledH * 0.96, 0.004 * S, 0.001 * S, 1, 2.5), matGlass, false);
    oledGlass.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.012 * S);
    animGroup.add(oledGlass);

    // Status LED indicators (SYS / LAN / DISK)
    for (let k = 0; k < 3; k++) {
        const dotX = L.ctrlCenterX + (k - 1) * 0.018 * S;
        const dot = makeMesh(`nas_status_dot_${k + 1}`, makeRoundedBox(0.008 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4), k === 0 ? matPwrLed : matLed, false);
        dot.position.set(dotX, L.shellCenterY + 0.012 * S, frontFaceZ + 0.004 * S);
        animGroup.add(dot);
    }

    // Power button + glowing halo ring
    const btnY = L.shellCenterY - 0.036 * S;
    const btnGeo = makeLatheProfile([
        [0, 0], [L.rBtn, 0], [L.rBtn, 0.008 * S],
        [L.rBtn * 0.85, 0.011 * S], [0, 0.011 * S]
    ], 14);
    const pwrBtn = markNamedPart(makeMesh('nas_power_button', btnGeo, matTrim));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(L.ctrlCenterX, btnY, frontFaceZ - 0.002 * S);
    const pwrRingGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 1.18, 0], [L.rBtn * 1.18, 0.005 * S], [0, 0.005 * S]
    ], 14);
    const pwrRing = makeMesh('nas_power_ring', pwrRingGeo, matPwrLed, false);
    pwrRing.rotation.x = Math.PI * 0.5;
    pwrRing.position.set(L.ctrlCenterX, btnY, frontFaceZ + 0.001 * S);
    animGroup.add(pwrBtn, pwrRing);
    btnGeo.dispose();
    pwrRingGeo.dispose();

    // Front quick-copy USB-C & USB-A ports
    const usbPlate = makeMesh('nas_front_usb_plate', makeRoundedBox(L.sideColW * 0.64, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
    usbPlate.position.set(L.ctrlCenterX, L.shellCenterY - L.bayH * 0.34, frontFaceZ + 0.001 * S);
    const usbPortA = makeMesh('nas_front_usba', makeRoundedBox(0.018 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.4), matChassis);
    usbPortA.position.set(L.ctrlCenterX, L.shellCenterY - L.bayH * 0.31, frontFaceZ + 0.004 * S);
    const usbPortC = makeMesh('nas_front_usbc', makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matChassis);
    usbPortC.position.set(L.ctrlCenterX, L.shellCenterY - L.bayH * 0.38, frontFaceZ + 0.004 * S);
    animGroup.add(usbPlate, usbPortA, usbPortC);

    // 6. Rear Cooling Fans & I/O Cluster (BACK 3/4 Polish)
    const rearZ = -L.bodyD * 0.5 + 0.008 * S;
    const rearPlate = markNamedPart(makeMesh('nas_rear_plate', makeRecessedPanel(L.bodyW - 0.044 * S, L.bodyH - 0.044 * S, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matChassis));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.shellCenterY, rearZ);
    animGroup.add(rearPlate);

    const fanCount = bayCount === 2 ? 1 : 2;
    const fanY = L.shellCenterY + 0.036 * S;
    const fanRingGeo = makeLatheProfile([
        [0, 0], [L.rFan, 0], [L.rFan, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const fanHubGeo = makeLatheProfile([
        [0, 0], [L.rFan * 0.28, 0], [L.rFan * 0.25, 0.016 * S], [0, 0.016 * S]
    ], 12);

    for (let f = 0; f < fanCount; f++) {
        const fx = fanCount === 1 ? 0 : (f === 0 ? -L.rFan * 1.18 : L.rFan * 1.18);
        const fanHousing = markNamedPart(makeMesh(`nas_rear_fan_${f + 1}_housing`, fanRingGeo, matRubber));
        fanHousing.rotation.x = -Math.PI * 0.5;
        fanHousing.position.set(fx, fanY, rearZ - 0.002 * S);

        const fanHub = makeMesh(`nas_rear_fan_${f + 1}_hub`, fanHubGeo, matTrim);
        fanHub.rotation.x = -Math.PI * 0.5;
        fanHub.position.set(fx, fanY, rearZ - 0.004 * S);

        const grilleGuard = makeMesh(`nas_rear_fan_${f + 1}_grille`, makeRoundedBox(L.rFan * 1.88, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matTrim);
        grilleGuard.position.set(fx, fanY, rearZ - 0.014 * S);
        const grilleGuardV = makeMesh(`nas_rear_fan_${f + 1}_grille_v`, makeRoundedBox(0.006 * S, L.rFan * 1.88, 0.006 * S, 0.002 * S, 1, 2.4), matTrim);
        grilleGuardV.position.set(fx, fanY, rearZ - 0.014 * S);

        animGroup.add(fanHousing, fanHub, grilleGuard, grilleGuardV);
    }
    fanRingGeo.dispose();
    fanHubGeo.dispose();

    // Rear I/O bay: dual 10GbE LAN + USB-C + DC Power + compliance spec plate
    const ioY = L.shellBaseY + 0.062 * S;
    const ioPlate = markNamedPart(makeMesh('nas_rear_io_plate', makeRoundedBox(L.bodyW * 0.72, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim));
    ioPlate.position.set(0, ioY, rearZ - 0.006 * S);
    animGroup.add(ioPlate);

    const ioLabelPlate = makeMesh('nas_rear_label_plate', makeRoundedBox(L.bodyW * 0.42, 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.5), matChassis);
    ioLabelPlate.position.set(-L.bodyW * 0.14, ioY, rearZ - 0.010 * S);
    animGroup.add(ioLabelPlate);
    mountSurfaceDecal('nas_rear_spec_decal', ioLabelPlate, matRearLabel, [L.bodyW * 0.40, 0.033 * S], { face: '-z', surfaceOffset: 0.0042 });

    for (let p = 0; p < 2; p++) {
        const px = L.bodyW * 0.14 + p * 0.034 * S;
        const lanPort = makeMesh(`nas_rear_lan_${p + 1}`, makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.002 * S, 1, 2.4), matChassis);
        lanPort.position.set(px, ioY, rearZ - 0.010 * S);
        const lanLed = makeMesh(`nas_rear_lan_led_${p + 1}`, makeRoundedBox(0.006 * S, 0.005 * S, 0.004 * S, 0.001 * S, 1, 2.4), matLed, false);
        lanLed.position.set(px + 0.006 * S, ioY + 0.012 * S, rearZ - 0.012 * S);
        animGroup.add(lanPort, lanLed);
    }

    const dcJack = makeMesh('nas_rear_dc_jack', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 10), matRubber);
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(L.bodyW * 0.27, ioY, rearZ - 0.008 * S);
    animGroup.add(dcJack);

    // 7. Standard Sockets & Analytical Physics Collider
    const topStackY = hasTopHandle ? L.shellTopY + L.handleH : L.shellTopY;
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerOff) {
        addSocket('interior_socket', drawerOff, [0, 0, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_nas_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}