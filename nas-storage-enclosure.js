// Asset: nas_storage_enclosure | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop multi-bay hot-swap NAS storage enclosure with articulated drive caddy & OLED telemetry pod.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'nas_storage_enclosure',
    name: 'NAS Storage Enclosure',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_enclosure', 'hot_swap_drive_bay', 'status_telemetry', 'surface_placement'],
    sceneTags: ['nas', 'storage', 'server', 'office_tech', 'workstation', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_aluminum', options: ['obsidian_aluminum', 'silver_studio', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'select', group: 'structure', default: '4', options: ['2', '4', '6'] },
        hasTopDisplay: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '4-Bay Obsidian Pro', values: { colorway: 'obsidian_aluminum', accentColor: '', bayCount: '4', hasTopDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '2-Bay Compact Silver', values: { colorway: 'silver_studio', accentColor: '', bayCount: '2', hasTopDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: '6-Bay Open Hot-Swap', values: { colorway: 'tactical_slate', accentColor: '', bayCount: '6', hasTopDisplay: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'obsidian_aluminum', accentColor: '#00E5FF', bayCount: '4', hasTopDisplay: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '6-Bay Low-Profile', values: { colorway: 'silver_studio', accentColor: '#FF9E2C', bayCount: '6', hasTopDisplay: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rack_network_switch', 'ups_battery_backup', 'studio_workstation_desk', 'external_nvme_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_aluminum', 'silver_studio', 'tactical_slate'], 'obsidian_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayCount = pick(String(options.bayCount ?? '4'), ['2', '4', '6'], '4');
    const hasTopDisplay = options.hasTopDisplay !== undefined ? Boolean(options.hasTopDisplay) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasTopDisplay, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_aluminum: { chassis: '#343A44', bezel: '#23272F', metal: '#B8C4D0', rubber: '#1C1F25', pcb: '#1E4640', accent: '#00E5FF', driveLed: '#34D399' },
        silver_studio: { chassis: '#BFC8D4', bezel: '#383F4B', metal: '#D4DCE5', rubber: '#262A32', pcb: '#1F4B43', accent: '#2F6FD6', driveLed: '#34D399' },
        tactical_slate: { chassis: '#46505E', bezel: '#262C35', metal: '#D4A24C', rubber: '#1D2128', pcb: '#234A3E', accent: '#FF9E2C', driveLed: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_aluminum;
    const ledHex = resolveHex(accentColor, pal.accent);
    const bayNum = parseInt(bayCount, 10);

    const bayW = 0.056 * S;
    const bayGap = 0.011 * S;
    const baysTotalW = bayNum * bayW + (bayNum - 1) * bayGap;
    const leftMargin = 0.032 * S;
    const ctrlColW = 0.062 * S;
    const bodyW = leftMargin + baysTotalW + 0.024 * S + ctrlColW + 0.022 * S;
    const bodyH = 0.268 * S;
    const bodyD = 0.340 * S;
    const footH = 0.022 * S;
    const bodyCenterY = footH + bodyH * 0.5;
    const bodyTopY = footH + bodyH;
    const podH = hasTopDisplay ? 0.062 * S : 0;

    const L = strictLayout({
        S, bayNum, hasTopDisplay, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, podH,
        topSurfaceY: bodyTopY + (hasTopDisplay ? podH : 0.010 * S),
        bayW, bayGap, baysTotalW, leftMargin, ctrlColW,
        bayH: 0.178 * S, bayCenterY: bodyCenterY - 0.004 * S,
        baysStartX: bodyW * 0.5 - leftMargin - bayW * 0.5,
        ctrlCenterX: -bodyW * 0.5 + 0.022 * S + ctrlColW * 0.5,
        frontZ: bodyD * 0.5, rearZ: -bodyD * 0.5,
        caddyD: 0.225 * S, caddyStroke: 0.165 * S,
        rFoot: 0.024 * S, rBtn: 0.012 * S, rLock: 0.0045 * S, rScrew: 0.004 * S,
        fanCount: bayNum >= 4 ? 2 : 1, rFan: (bayNum >= 4 ? 0.056 : 0.064) * S,
        ioY: footH + 0.056 * S, lanX: -bodyW * 0.18
    });

    const matChassis = makeMat('mat_nas_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBezel = makeMat('mat_nas_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_nas_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_nas_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matPcb = makeMat('mat_nas_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.50, metalness: 0.16
    });
    const matGlass = makeMat('mat_nas_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matLedPrimary = makeMat('mat_nas_led_primary', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLedDrive = makeMat('mat_nas_led_drive', 'emissive_core', {
        color: pal.driveLed, roughness: 0.14, metalness: 0.05,
        emissive: pal.driveLed, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.driveLed, dayEmissiveIntensity: 0.30, nightEmissive: pal.driveLed, nightEmissiveIntensity: 1.45
    });

    const matOledDecal = makeCanvasDecal('mat_nas_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`NAS-${bayNum}BAY RAID-5`, 28, 56, w - 56);
        ctx.fillStyle = '#E2EDF8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`${bayNum * 16}TB POOL  |  34 C`, 28, 104, w - 56);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(28, 128, w - 56, 26);
        ctx.fillStyle = pal.driveLed;
        ctx.fillRect(32, 132, Math.floor((w - 64) * 0.68), 18);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '22px monospace';
        ctx.fillText('10GbE LINK: 940 MB/s  OK', 28, 198, w - 56);
        ctx.fillStyle = ledHex;
        ctx.fillText('IP: 192.168.10.40', 28, 232, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    const matRearLabel = makeCanvasDecal('mat_nas_rear_label', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('OPENPOLY NAS PRO SERIES', 24, 52, w - 48);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '22px monospace';
        ctx.fillText('LAN1 / LAN2 10GbE  |  USB 3.2', 24, 102, w - 48);
        ctx.fillText('INPUT: DC 12V 10A  |  CE FC', 24, 146, w - 48);
        ctx.fillStyle = '#CBD5E1';
        ctx.fillText(`MODEL: OP-NAS${bayNum}00  S/N: 8842-A`, 24, 206, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_aluminum;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_nas_chassis) matByName.mat_nas_chassis.color.set(p.chassis);
        if (matByName.mat_nas_bezel) matByName.mat_nas_bezel.color.set(p.bezel);
        if (matByName.mat_nas_metal) matByName.mat_nas_metal.color.set(p.metal);
        if (matByName.mat_nas_rubber) matByName.mat_nas_rubber.color.set(p.rubber);
        if (matByName.mat_nas_led_primary) {
            matByName.mat_nas_led_primary.color.set(g);
            setDayEmissive(matByName.mat_nas_led_primary, g, 0.35);
            setNightEmissive(matByName.mat_nas_led_primary, g, 1.65);
        }
        if (matByName.mat_nas_led_drive) {
            matByName.mat_nas_led_drive.color.set(p.driveLed);
            setDayEmissive(matByName.mat_nas_led_drive, p.driveLed, 0.30);
            setNightEmissive(matByName.mat_nas_led_drive, p.driveLed, 1.45);
        }
        if (matByName.mat_nas_oled_decal) {
            setDayEmissive(matByName.mat_nas_oled_decal, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_nas_oled_decal, '#FFFFFF', 1.05);
        }
    });

    // 1. Isolation Feet & Lower Skirt
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.005 * S], [L.rFoot * 0.96, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
    const footRingGeo = makeLatheProfile([[0, 0.006 * S], [L.rFoot * 1.04, 0.006 * S], [L.rFoot * 1.04, 0.015 * S], [0, 0.015 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.bodyW * 0.5 - 0.044 * S);
            const fz = sz * (L.bodyD * 0.5 - 0.048 * S);
            const foot = markNamedPart(makeMesh(`nas_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`nas_foot_ring_${tag}`, footRingGeo, matMetal);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose(); footRingGeo.dispose();

    const lowerSkirt = makeMesh('nas_lower_skirt', makeRoundedBox(L.bodyW - 0.024 * S, 0.018 * S, L.bodyD - 0.028 * S, 0.006 * S, 1, 2.5), matBezel);
    lowerSkirt.position.set(0, L.footH + 0.005 * S, 0);
    animGroup.add(lowerSkirt);

    // 2. Main Unibody Aluminum Chassis Shell
    const chassisShell = markNamedPart(makeMesh(
        'nas_chassis_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 3, 2.55)),
        matChassis
    ));
    chassisShell.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassisShell);

    const topAccentBand = makeMesh('nas_top_accent_band', makeRoundedBox(L.bodyW - 0.044 * S, 0.010 * S, L.bodyD - 0.068 * S, 0.004 * S, 1, 2.5), matBezel);
    topAccentBand.position.set(0, L.bodyTopY + 0.002 * S, 0);
    animGroup.add(topAccentBand);

    // Side Cooling Intake Louvers (+X & -X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideVent = markNamedPart(makeMesh(
            `nas_side_vent_${tag}`,
            makeRecessedPanel(0.016 * S, L.bodyH * 0.56, L.bodyD * 0.58, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBezel
        ));
        sideVent.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, -0.010 * S);
        animGroup.add(sideVent);
        for (let i = -1; i <= 1; i++) {
            const slat = makeMesh(`nas_side_slat_${tag}_${i + 2}`, makeRoundedBox(0.008 * S, 0.010 * S, L.bodyD * 0.48, 0.003 * S, 1, 2.5), matMetal);
            slat.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY + i * 0.032 * S, -0.010 * S);
            animGroup.add(slat);
        }
    }

    // 3. Front Recessed Drive Bay Frame & Internal SATA Backplane (+Z)
    const baysCenterX = L.baysStartX - (L.bayNum - 1) * (L.bayW + L.bayGap) * 0.5;
    const frontBayHousing = markNamedPart(makeMesh(
        'nas_front_bay_housing',
        makeRecessedPanel(L.baysTotalW + 0.022 * S, L.bayH + 0.024 * S, 0.056 * S, 0.011 * S, 0.044 * S, 0.005 * S, { upAxis: '+z' }),
        matBezel
    ));
    frontBayHousing.position.set(baysCenterX, L.bayCenterY, L.frontZ - 0.016 * S);
    animGroup.add(frontBayHousing);

    const sataBackplane = makeMesh('nas_sata_backplane', makeRoundedBox(L.baysTotalW + 0.004 * S, L.bayH - 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4), matPcb);
    sataBackplane.position.set(baysCenterX, L.bayCenterY, L.frontZ - 0.032 * S);
    animGroup.add(sataBackplane);

    const sataPortGeo = makeRoundedBox(0.014 * S, 0.046 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < L.bayNum; i++) {
        const bx = L.baysStartX - i * (L.bayW + L.bayGap);
        const port = makeMesh(`nas_sata_connector_${i + 1}`, sataPortGeo, matMetal);
        port.position.set(bx, L.bayCenterY - 0.018 * S, L.frontZ - 0.024 * S);
        animGroup.add(port);
    }
    sataPortGeo.dispose();

    // 4. Front Vertical Control Column (-X side)
    const ctrlHousing = markNamedPart(makeMesh(
        'nas_front_ctrl_panel',
        makeRecessedPanel(L.ctrlColW, L.bayH + 0.024 * S, 0.022 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
        matBezel
    ));
    ctrlHousing.position.set(L.ctrlCenterX, L.bayCenterY, L.frontZ + 0.001 * S);
    animGroup.add(ctrlHousing);

    const statusLens = makeMesh('nas_status_glass', makeRoundedBox(L.ctrlColW * 0.62, 0.068 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
    statusLens.position.set(L.ctrlCenterX, L.bayCenterY + 0.044 * S, L.frontZ + 0.012 * S);
    animGroup.add(statusLens);

    for (let s = 0; s < 3; s++) {
        const led = makeMesh(`nas_status_led_${s + 1}`, makeRoundedBox(L.ctrlColW * 0.42, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), s === 0 ? matLedPrimary : matLedDrive, false);
        led.position.set(L.ctrlCenterX, L.bayCenterY + 0.062 * S - s * 0.018 * S, L.frontZ + 0.006 * S);
        animGroup.add(led);
    }

    const pwrRingGeo = makeLatheProfile([[0, 0], [L.rBtn * 1.18, 0], [L.rBtn * 1.18, 0.010 * S], [0, 0.010 * S]], 12);
    const pwrBtn = markNamedPart(makeMesh('nas_power_button', pwrRingGeo, matMetal));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(L.ctrlCenterX, L.bayCenterY - 0.012 * S, L.frontZ + 0.004 * S);
    const pwrCore = makeMesh('nas_power_led', new THREE.CylinderGeometry(L.rBtn * 0.55, L.rBtn * 0.55, 0.006 * S, 10), matLedPrimary, false);
    pwrCore.rotation.x = Math.PI * 0.5;
    pwrCore.position.set(L.ctrlCenterX, L.bayCenterY - 0.012 * S, L.frontZ + 0.013 * S);
    animGroup.add(pwrBtn, pwrCore);
    pwrRingGeo.dispose();

    const usbFrontCollar = makeMesh('nas_front_usbc_collar', makeRoundedBox(0.024 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matMetal);
    usbFrontCollar.position.set(L.ctrlCenterX, L.bayCenterY - 0.056 * S, L.frontZ + 0.006 * S);
    const usbFrontSlot = makeMesh('nas_front_usbc_slot', makeRoundedBox(0.015 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4), matRubber);
    usbFrontSlot.position.set(L.ctrlCenterX, L.bayCenterY - 0.056 * S, L.frontZ + 0.010 * S);
    animGroup.add(usbFrontCollar, usbFrontSlot);

    // 5. Hot-Swap Drive Caddies (Bay 1 Articulated Prismatic Slide + Hinged Latch; Bays 2..N Seated)
    const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.008 * S], [0, 0.008 * S]], 8);
    const bay1X = L.baysStartX;
    const bay1Pivot = markNamedPart(mountPivotAtLocal('drawer_bay_1_pivot', animGroup, [bay1X, L.bayCenterY, L.frontZ + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.caddyStroke] }, defaultOpenRatio: openAmount
    }));
    const bay1Off = makeOffsetGroup(bay1Pivot, 'drawer_bay_1_offset', { pos: [0, 0, openAmount * L.caddyStroke] });

    const bay1Face = markNamedPart(makeMesh('nas_bay1_faceplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, 0.018 * S, 0.005 * S, 2, 2.5)), matBezel));
    bay1Face.position.set(0, 0, 0);
    const bay1Led = makeMesh('nas_bay1_led', makeRoundedBox(L.bayW * 0.45, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLedDrive, false);
    bay1Led.position.set(0, L.bayH * 0.39, 0.009 * S);
    const bay1Lock = makeMesh('nas_bay1_keylock', lockGeo, matMetal);
    bay1Lock.rotation.x = Math.PI * 0.5;
    bay1Lock.position.set(0, L.bayH * 0.28, 0.006 * S);
    const bay1Tray = markNamedPart(makeMesh('nas_bay1_caddy_tray', makeRecessedPanel(L.bayW - 0.008 * S, L.bayH - 0.020 * S, L.caddyD, 0.006 * S, L.bayH * 0.55, 0.003 * S, { upAxis: '+y' }), matBezel));
    bay1Tray.position.set(0, -0.004 * S, -L.caddyD * 0.5 - 0.006 * S);
    const bay1Hdd = markNamedPart(makeMesh('nas_bay1_hdd_unit', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.022 * S, L.bayH - 0.044 * S, L.caddyD - 0.022 * S, 0.005 * S, 2, 2.5)), matMetal));
    bay1Hdd.position.set(0, 0.002 * S, -L.caddyD * 0.5 - 0.008 * S);
    const bay1HddPcb = makeMesh('nas_bay1_hdd_pcb', makeRoundedBox(L.bayW - 0.026 * S, L.bayH * 0.42, 0.008 * S, 0.002 * S, 1, 2.4), matPcb);
    bay1HddPcb.position.set(0, -0.018 * S, -L.caddyD + 0.006 * S);
    bay1Off.add(bay1Face, bay1Led, bay1Lock, bay1Tray, bay1Hdd, bay1HddPcb);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_bay_1_pivot', bay1Off, [0, -L.bayH * 0.36, 0.010 * S], {
        role: 'caddy_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const latchOff = makeOffsetGroup(latchPivot, 'latch_bay_1_offset', { rot: [openAmount * 0.85, 0, 0] });
    const latchBar = markNamedPart(makeMesh('nas_bay1_latch_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.72, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matMetal));
    latchBar.position.set(0, 0.022 * S, 0.005 * S);
    latchOff.add(latchBar);

    for (let i = 1; i < L.bayNum; i++) {
        const bx = L.baysStartX - i * (L.bayW + L.bayGap);
        const face = markNamedPart(makeMesh(`nas_bay${i + 1}_faceplate`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, 0.018 * S, 0.005 * S, 2, 2.5)), matBezel));
        face.position.set(bx, L.bayCenterY, L.frontZ + 0.006 * S);
        const handle = makeMesh(`nas_bay${i + 1}_latch_handle`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.72, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal);
        handle.position.set(bx, L.bayCenterY - L.bayH * 0.24, L.frontZ + 0.015 * S);
        const led = makeMesh(`nas_bay${i + 1}_led`, makeRoundedBox(L.bayW * 0.45, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLedDrive, false);
        led.position.set(bx, L.bayCenterY + L.bayH * 0.39, L.frontZ + 0.015 * S);
        const lock = makeMesh(`nas_bay${i + 1}_keylock`, lockGeo, matMetal);
        lock.rotation.x = Math.PI * 0.5;
        lock.position.set(bx, L.bayCenterY + L.bayH * 0.28, L.frontZ + 0.012 * S);
        animGroup.add(face, handle, led, lock);
    }
    lockGeo.dispose();

    // 6. Conditional Top OLED Telemetry Pod & Grab Rails
    if (hasTopDisplay) {
        const podW = Math.min(L.bodyW * 0.56, 0.21 * S);
        const podD = 0.095 * S;
        const podBase = markNamedPart(makeMesh('nas_oled_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(podW, L.podH, podD, 0.010 * S, 2, 2.5)), matBezel));
        podBase.position.set(0, L.bodyTopY + L.podH * 0.5 - 0.006 * S, L.bodyD * 0.14);
        animGroup.add(podBase);

        const screenBacking = makeMesh('nas_oled_screen_backing', makeRoundedBox(podW * 0.84, L.podH * 0.68, 0.010 * S, 0.003 * S, 1, 2.5), matRubber);
        screenBacking.position.set(0, L.bodyTopY + L.podH * 0.52 - 0.004 * S, L.bodyD * 0.14 + podD * 0.5 - 0.002 * S);
        animGroup.add(screenBacking);

        mountSurfaceDecal('nas_oled_screen_decal', screenBacking, matOledDecal, [podW * 0.78, L.podH * 0.60], { face: '+z', surfaceOffset: 0.0045 });

        const oledGlass = makeMesh('nas_oled_glass', makeRoundedBox(podW * 0.82, L.podH * 0.66, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
        oledGlass.position.set(0, L.bodyTopY + L.podH * 0.52 - 0.004 * S, L.bodyD * 0.14 + podD * 0.5 + 0.008 * S);
        animGroup.add(oledGlass);

        for (const sgn of [-1, 1]) {
            const railX = sgn * (L.bodyW * 0.5 - 0.036 * S);
            makeStrutBetween(`nas_top_rail_${sgn > 0 ? 'l' : 'r'}`, [railX, L.bodyTopY + 0.022 * S, -L.bodyD * 0.34], [railX, L.bodyTopY + 0.022 * S, L.bodyD * 0.34], 0.007 * S, matMetal, { parent: animGroup });
            for (const sz of [-1, 1]) {
                makeStrutBetween(`nas_top_rail_post_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [railX, L.bodyTopY - 0.006 * S, sz * L.bodyD * 0.30], [railX, L.bodyTopY + 0.024 * S, sz * L.bodyD * 0.30], 0.007 * S, matMetal, { parent: animGroup });
            }
        }
    } else {
        for (let r = -2; r <= 2; r++) {
            const topVent = makeMesh(`nas_top_vent_rib_${r + 3}`, makeRoundedBox(L.bodyW * 0.58, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5), matMetal);
            topVent.position.set(0, L.bodyTopY + 0.007 * S, r * 0.034 * S);
            animGroup.add(topVent);
        }
    }

    // 7. Rear Service Panel, Cooling Fans & I/O Cluster (-Z)
    const rearPanel = markNamedPart(makeMesh(
        'nas_rear_service_panel',
        makeRecessedPanel(L.bodyW - 0.036 * S, L.bodyH - 0.032 * S, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matBezel
    ));
    rearPanel.position.set(0, L.bodyCenterY, L.rearZ - 0.002 * S);
    animGroup.add(rearPanel);

    const fanY = L.bodyCenterY + 0.036 * S;
    const fanOffsets = L.fanCount === 2 ? [-L.bodyW * 0.21, L.bodyW * 0.21] : [0];
    const bladeGeo = makeRoundedBox(L.rFan * 0.72, 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.4);
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 6);
    for (let f = 0; f < fanOffsets.length; f++) {
        const fx = fanOffsets[f];
        const shroudPts = [];
        for (let k = 0; k < 16; k++) {
            const ang = (k / 16) * Math.PI * 2;
            shroudPts.push([fx + Math.cos(ang) * L.rFan, fanY + Math.sin(ang) * L.rFan, L.rearZ - 0.010 * S]);
        }
        const shroud = markNamedPart(makeMesh(`nas_rear_fan_shroud_${f + 1}`, makeTaperedTube(shroudPts, 0.005 * S, 24, 8, { closed: true }), matMetal));
        const hub = makeMesh(`nas_rear_fan_hub_${f + 1}`, new THREE.CylinderGeometry(L.rFan * 0.26, L.rFan * 0.26, 0.012 * S, 10), matRubber);
        hub.rotation.x = Math.PI * 0.5;
        hub.position.set(fx, fanY, L.rearZ - 0.006 * S);
        animGroup.add(shroud, hub);
        for (let b = 0; b < 7; b++) {
            const ang = (b / 7) * Math.PI * 2;
            const blade = makeMesh(`nas_fan_${f + 1}_blade_${b + 1}`, bladeGeo, matChassis);
            blade.position.set(fx + Math.cos(ang) * L.rFan * 0.52, fanY + Math.sin(ang) * L.rFan * 0.52, L.rearZ - 0.005 * S);
            blade.rotation.set(0.32, 0, ang);
            animGroup.add(blade);
        }
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const sc = makeMesh(`nas_fan_${f + 1}_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
                sc.rotation.x = Math.PI * 0.5;
                sc.position.set(fx + sx * L.rFan * 0.88, fanY + sy * L.rFan * 0.88, L.rearZ - 0.010 * S);
                animGroup.add(sc);
            }
        }
    }
    bladeGeo.dispose(); screwGeo.dispose();

    // Rear I/O Ports (Dual 10GbE LAN, Dual USB-A, DC Power Jack, Spec Plate)
    for (let p = 0; p < 2; p++) {
        const px = L.lanX + p * 0.032 * S;
        const lanShield = makeMesh(`nas_rear_lan_${p + 1}`, makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
        lanShield.position.set(px, L.ioY, L.rearZ - 0.008 * S);
        const lanHole = makeMesh(`nas_rear_lan_hole_${p + 1}`, makeRoundedBox(0.014 * S, 0.011 * S, 0.006 * S, 0.002 * S, 1, 2.4), matRubber);
        lanHole.position.set(px, L.ioY, L.rearZ - 0.012 * S);
        const lanLed = makeMesh(`nas_rear_lan_led_${p + 1}`, makeRoundedBox(0.005 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4), matLedDrive, false);
        lanLed.position.set(px + 0.007 * S, L.ioY + 0.006 * S, L.rearZ - 0.013 * S);
        animGroup.add(lanShield, lanHole, lanLed);
    }

    const dcJackGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const dcJack = makeMesh('nas_rear_dc_jack', dcJackGeo, matMetal);
    dcJack.rotation.x = Math.PI * 0.5;
    dcJack.position.set(L.bodyW * 0.30, L.ioY, L.rearZ - 0.014 * S);
    animGroup.add(dcJack);
    dcJackGeo.dispose();

    const rearPlate = makeMesh('nas_rear_spec_plate', makeRoundedBox(0.095 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.5), matChassis);
    rearPlate.position.set(L.bodyW * 0.12, L.ioY, L.rearZ - 0.008 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('nas_rear_spec_decal', rearPlate, matRearLabel, [0.088 * S, 0.038 * S], { face: '-z', surfaceOffset: 0.0045 });

    makeStrutBetween('nas_rear_cable_guard', [-L.bodyW * 0.34, L.footH + 0.024 * S, L.rearZ - 0.018 * S], [L.bodyW * 0.34, L.footH + 0.024 * S, L.rearZ - 0.018 * S], 0.0045 * S, matMetal, { parent: animGroup });

    // 8. Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', bay1Off, [0, 0, -L.caddyD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('rear_port_lan', animGroup, [L.lanX, L.ioY, L.rearZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisShell, { name: 'col_nas_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bay1Off, { name: 'col_nas_bay1', type: 'box', parentNode: bay1Pivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}