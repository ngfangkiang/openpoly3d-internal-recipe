// Asset: desktop_pc | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mid-tower desktop PC with hinged tempered-glass door, recessed cavity internals, sliding drive tray,
// articulated monitor with 512px telemetry display, mechanical keyboard, mouse, and USB audio DAC.

export const meta = {
    id: 'desktop_pc',
    name: 'Desktop PC',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_pc', 'openable_side_panel', 'adjustable_monitor', 'emissive_screen'],
    sceneTags: ['desktop_pc', 'computer', 'workstation', 'office', 'monitor', 'tower', 'keyboard', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_slate', options: ['studio_slate', 'arctic_silver', 'obsidian_rgb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monitorSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.78, step: 0.07 },
        hasPeripherals: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Slate Workstation', values: { colorway: 'studio_slate', accentColor: '', monitorSpan: 0.62, hasPeripherals: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Setup', values: { colorway: 'arctic_silver', accentColor: '', monitorSpan: 0.50, hasPeripherals: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ultrawide Open Chassis', values: { colorway: 'obsidian_rgb', accentColor: '#00E5FF', monitorSpan: 0.78, hasPeripherals: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Render Rig', values: { colorway: 'obsidian_rgb', accentColor: '#FF3B6B', monitorSpan: 0.69, hasPeripherals: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Silver Display', values: { colorway: 'arctic_silver', accentColor: '#FF9E2C', monitorSpan: 0.71, hasPeripherals: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'ergonomic_mesh_chair', 'studio_monitor_speakers', 'usb_desk_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_slate', 'arctic_silver', 'obsidian_rgb'], 'studio_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monitorSpan = clamp(options.monitorSpan, 0.50, 0.78, 0.62);
    const hasPeripherals = options.hasPeripherals !== undefined ? Boolean(options.hasPeripherals) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monitorSpan, hasPeripherals, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_slate: { chassis: '#343A44', metal: '#B8C4D0', trim: '#252A33', pad: '#2C333D', pcb: '#1E2A2B', key: '#48515E', glow: '#00E5FF', screenBg: '#121926' },
        arctic_silver: { chassis: '#DFE5EC', metal: '#B4C0CC', trim: '#4A5462', pad: '#586474', pcb: '#23313B', key: '#EDF1F5', glow: '#2F6FD6', screenBg: '#162133' },
        obsidian_rgb: { chassis: '#22262E', metal: '#586272', trim: '#171A20', pad: '#1C2028', pcb: '#182026', key: '#313742', glow: '#00E5FF', screenBg: '#0E131D' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const monW = monitorSpan * S;
    const monH = 0.34 * S;
    const pcW = 0.23 * S;
    const pcH = 0.47 * S;
    const pcD = 0.44 * S;
    const footH = 0.022 * S;
    const monX = -0.15 * S;
    const monZ = -0.10 * S;
    const pcX = monX + monW * 0.5 + pcW * 0.5 + 0.075 * S;
    const pcZ = -0.02 * S;

    const L = strictLayout({
        S, monW, monH, monD: 0.036 * S, monX, monZ, monCenterY: 0.345 * S,
        pcW, pcH, pcD, footH, pcX, pcZ,
        pcCenterY: footH + pcH * 0.5,
        wallThick: 0.020 * S,
        driveStroke: 0.075 * S,
        doorMaxRad: (95 * Math.PI) / 180,
        rFoot: 0.018 * S,
        rFan: 0.050 * S,
        rKnob: 0.022 * S,
        rCable: 0.006 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_pc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08
    });
    const matPad = makeMat('mat_pc_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPcb = makeMat('mat_pc_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.52, metalness: 0.16, microKind: 'panel_lines'
    });
    const matKey = makeMat('mat_pc_keycap', 'secondary_trim', {
        color: pal.key, roughness: 0.56, metalness: 0.04
    });
    const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
        color: '#9AD4F5', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_pc_screen_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B2538';
        ctx.fillRect(0, 0, w, 28);
        ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(18, 14, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(34, 14, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(50, 14, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9FB0C8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('OPENPOLY STUDIO // WORKSTATION OS', 74, 18, w - 90);

        ctx.fillStyle = '#172133';
        ctx.fillRect(14, 40, 146, h - 56);
        ctx.fillRect(172, 40, 212, h - 56);
        ctx.fillRect(396, 40, w - 410, h - 56);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 13px monospace';
        ctx.fillText('CPU 38%  54C', 24, 64, 126);
        ctx.fillText('GPU 62%  61C', 24, 88, 126);
        ctx.fillStyle = '#7C90AD';
        ctx.fillText('RAM 24 / 64GB', 24, 112, 126);
        const bars = [0.42, 0.68, 0.55, 0.84, 0.62, 0.76, 0.48];
        bars.forEach((v, i) => {
            const bx = 24 + i * 18;
            const bh = Math.round(v * 72);
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#4A7BD6';
            ctx.fillRect(bx, h - 30 - bh, 11, bh);
        });

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2;
        ctx.strokeRect(210, 74, 136, 98);
        ctx.beginPath();
        ctx.moveTo(210, 172); ctx.lineTo(256, 116); ctx.lineTo(304, 138); ctx.lineTo(346, 86);
        ctx.stroke();
        ctx.fillStyle = '#D6E2F0';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('3D VIEWPORT · 120 FPS', 200, h - 34, 170);

        ctx.fillStyle = '#8FA4C2';
        ctx.font = '11px monospace';
        for (let i = 0; i < 7; i++) {
            ctx.fillStyle = i === 2 ? glowHex : '#5E728F';
            ctx.fillRect(408, 60 + i * 22, 42 + ((i * 29) % 48), 8);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.62 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.62
    });

    const matRearLabel = makeCanvasDecal('mat_pc_rear_label', (ctx, w, h) => {
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6D7A8C';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('OP3D PRO-X1 WORKSTATION', 18, 36, w - 36);
        ctx.fillStyle = '#8C9BB0';
        ctx.font = '14px monospace';
        ctx.fillText('INPUT: 100-240V ~ 850W', 18, 66, w - 36);
        ctx.fillText('DP 2.1 · HDMI · USB4 · 10G', 18, 92, w - 36);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 104, w - 36, 8);
    }, { width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.chassis);
        if (matByName.mat_pc_metal) matByName.mat_pc_metal.color.set(p.metal);
        if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
        if (matByName.mat_pc_pad) matByName.mat_pc_pad.color.set(p.pad);
        if (matByName.mat_pc_keycap) matByName.mat_pc_keycap.color.set(p.key);
        if (matByName.mat_pc_glow) {
            matByName.mat_pc_glow.color.set(g);
            setDayEmissive(matByName.mat_pc_glow, g, 0.35);
            setNightEmissive(matByName.mat_pc_glow, g, 1.55);
        }
        if (matByName.mat_pc_screen_ui) {
            setDayEmissive(matByName.mat_pc_screen_ui, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_pc_screen_ui, '#FFFFFF', 0.62);
        }
    });

    // ---- 1. PC Mid-Tower Chassis (Hollow +X Open Cavity via makeRecessedPanel) ----
    const towerGroup = markNamedPart(K.makeGroup('pc_tower_assembly'));
    animGroup.add(towerGroup);

    const towerShell = markNamedPart(makeMesh(
        'pc_tower_chassis',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.pcW, L.pcH, L.pcD, L.wallThick, L.pcW * 0.78, 0.008 * S, { upAxis: '+x' })),
        matChassis
    ));
    towerShell.position.set(L.pcX, L.pcCenterY, L.pcZ);
    towerGroup.add(towerShell);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.45], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`pc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
            ft.position.set(L.pcX + sx * (L.pcW * 0.5 - 0.036 * S), 0, L.pcZ + sz * (L.pcD * 0.5 - 0.048 * S));
            towerGroup.add(ft);
        }
    }
    footGeo.dispose();

    // Front Airflow Bezel & Slats (+Z face, stepped proud for zero Z-fighting)
    const frontBezel = markNamedPart(makeMesh('pc_front_bezel', makeRoundedBox(L.pcW - 0.016 * S, L.pcH - 0.022 * S, 0.014 * S, 0.006 * S, 2, L.smooth), matTrim));
    frontBezel.position.set(L.pcX, L.pcCenterY, L.pcZ + L.pcD * 0.5 + 0.003 * S);
    towerGroup.add(frontBezel);

    const slatGeo = makeRoundedBox(L.pcW - 0.046 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const sy = L.footH + 0.075 * S + i * 0.044 * S;
        const slat = makeMesh(`pc_front_slat_${i + 1}`, slatGeo, matChassis);
        slat.position.set(L.pcX, sy, L.pcZ + L.pcD * 0.5 + 0.011 * S);
        towerGroup.add(slat);
    }
    slatGeo.dispose();

    // Front Vertical Accent LED Strip & Top-Front Power Button + USB Ports
    const frontLed = makeMesh('pc_front_led_strip', makeRoundedBox(0.008 * S, L.pcH * 0.54, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    frontLed.position.set(L.pcX + L.pcW * 0.5 - 0.018 * S, L.footH + L.pcH * 0.38, L.pcZ + L.pcD * 0.5 + 0.012 * S);
    const pwrBtn = makeMesh('pc_power_button', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 10), matGlow, false);
    pwrBtn.position.set(L.pcX + 0.055 * S, L.footH + L.pcH + 0.001 * S, L.pcZ + L.pcD * 0.5 - 0.036 * S);
    const topFilter = makeMesh('pc_top_mesh_filter', makeRoundedBox(L.pcW - 0.052 * S, 0.008 * S, L.pcD * 0.62, 0.004 * S, 1, 2.5), matTrim);
    topFilter.position.set(L.pcX, L.footH + L.pcH + 0.002 * S, L.pcZ - 0.032 * S);
    towerGroup.add(frontLed, pwrBtn, topFilter);

    // Front Sliding Hot-Swap Drive Tray (prismatic_slide)
    const drivePivot = markNamedPart(mountPivotAtLocal('drawer_drive_pivot', animGroup, [L.pcX, L.footH + L.pcH * 0.84, L.pcZ + L.pcD * 0.5 + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.driveStroke] }, defaultOpenRatio: openAmount
    }));
    const driveOff = makeOffsetGroup(drivePivot, 'drawer_drive_offset', { pos: [0, 0, openAmount * L.driveStroke] });
    const driveTray = makeMesh('pc_drive_tray', makeRecessedPanel(L.pcW - 0.056 * S, 0.044 * S, 0.14 * S, 0.010 * S, 0.032 * S, 0.004 * S, { upAxis: '+y' }), matMetal);
    driveTray.position.set(0, 0, -0.072 * S);
    const driveFace = makeMesh('pc_drive_faceplate', bakeConvexEdgeHighlight(makeRoundedBox(L.pcW - 0.044 * S, 0.052 * S, 0.014 * S, 0.005 * S, 2, 2.5)), matMetal);
    driveFace.position.set(0, 0, 0.006 * S);
    const driveLatch = makeMesh('pc_drive_latch', makeRoundedBox(0.046 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
    driveLatch.position.set(0, 0, 0.014 * S);
    driveOff.add(driveTray, driveFace, driveLatch);

    // Rear Panel Detail (-Z face for back_34 polish)
    const rearIoPlate = makeMesh('pc_rear_io_shield', makeRoundedBox(0.056 * S, 0.15 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
    rearIoPlate.position.set(L.pcX - 0.052 * S, L.footH + L.pcH * 0.64, L.pcZ - L.pcD * 0.5 - 0.003 * S);
    const rearExhaustGrille = makeMesh('pc_rear_exhaust_grille', makeRoundedBox(0.095 * S, 0.095 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
    rearExhaustGrille.position.set(L.pcX + 0.034 * S, L.footH + L.pcH * 0.72, L.pcZ - L.pcD * 0.5 - 0.003 * S);
    const rearPsuBox = makeMesh('pc_rear_psu_inlet', makeRoundedBox(0.145 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    rearPsuBox.position.set(L.pcX, L.footH + 0.062 * S, L.pcZ - L.pcD * 0.5 - 0.004 * S);
    const rearGpuSlots = makeMesh('pc_rear_gpu_slots', makeRoundedBox(0.11 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
    rearGpuSlots.position.set(L.pcX + 0.015 * S, L.footH + L.pcH * 0.40, L.pcZ - L.pcD * 0.5 - 0.003 * S);
    towerGroup.add(rearIoPlate, rearExhaustGrille, rearPsuBox, rearGpuSlots);
    mountSurfaceDecal('pc_rear_spec_decal', rearPsuBox, matRearLabel, [0.12 * S, 0.060 * S], { face: '-z', surfaceOffset: 0.004 * S });

    // ---- 2. Internal PC Hardware (Visible Through Glass & When Open) ----
    const innerBackX = L.pcX - L.pcW * 0.5 + L.wallThick + 0.028 * S;
    const psuShroud = markNamedPart(makeMesh('pc_psu_shroud', makeRoundedBox(L.pcW - 0.056 * S, 0.092 * S, L.pcD - 0.050 * S, 0.006 * S, 1, 2.5), matTrim));
    psuShroud.position.set(L.pcX - 0.008 * S, L.footH + 0.064 * S, L.pcZ);
    const moboMesh = markNamedPart(makeMesh('pc_motherboard', makeRoundedBox(0.014 * S, 0.29 * S, 0.26 * S, 0.004 * S, 1, 2.5), matPcb));
    moboMesh.position.set(innerBackX + 0.008 * S, L.footH + 0.275 * S, L.pcZ - 0.03 * S);
    const cpuBlock = markNamedPart(makeMesh('pc_cpu_cooler', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.082 * S, 0.008 * S, 2, 2.5)), matMetal));
    cpuBlock.position.set(innerBackX + 0.046 * S, L.footH + 0.32 * S, L.pcZ - 0.05 * S);
    const cpuRing = makeMesh('pc_cpu_led_ring', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]], 12), matGlow, false);
    cpuRing.rotation.z = -Math.PI * 0.5;
    cpuRing.position.set(innerBackX + 0.082 * S, L.footH + 0.32 * S, L.pcZ - 0.05 * S);
    towerGroup.add(psuShroud, moboMesh, cpuBlock, cpuRing);

    for (let r = 0; r < 2; r++) {
        const ram = makeMesh(`pc_ram_stick_${r + 1}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim);
        ram.position.set(innerBackX + 0.028 * S, L.footH + 0.32 * S, L.pcZ + 0.025 * S + r * 0.018 * S);
        const ramGlow = makeMesh(`pc_ram_glow_${r + 1}`, makeRoundedBox(0.006 * S, 0.088 * S, 0.007 * S, 0.002 * S, 1, 2.5), matGlow, false);
        ramGlow.position.set(innerBackX + 0.048 * S, L.footH + 0.32 * S, L.pcZ + 0.025 * S + r * 0.018 * S);
        towerGroup.add(ram, ramGlow);
    }

    const gpuBody = markNamedPart(makeMesh('pc_gpu_card', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.046 * S, 0.265 * S, 0.008 * S, 2, 2.5)), matMetal));
    gpuBody.position.set(innerBackX + 0.064 * S, L.footH + 0.195 * S, L.pcZ - 0.01 * S);
    const gpuStrip = makeMesh('pc_gpu_led_strip', makeRoundedBox(0.008 * S, 0.010 * S, 0.19 * S, 0.003 * S, 1, 2.5), matGlow, false);
    gpuStrip.position.set(innerBackX + 0.123 * S, L.footH + 0.198 * S, L.pcZ - 0.01 * S);
    const gpuCable = makeMesh('pc_gpu_power_cable', makeTaperedTube([
        [innerBackX + 0.082 * S, L.footH + 0.178 * S, L.pcZ + 0.075 * S],
        [innerBackX + 0.088 * S, L.footH + 0.135 * S, L.pcZ + 0.098 * S],
        [innerBackX + 0.055 * S, L.footH + 0.105 * S, L.pcZ + 0.082 * S]
    ], L.rCable * 1.2, 8, 6), matPad);
    towerGroup.add(gpuBody, gpuStrip, gpuCable);

    const fanHubGeo = makeLatheProfile([[0, 0], [L.rFan, 0], [L.rFan, 0.018 * S], [0, 0.018 * S]], 12);
    const fanGlowGeo = makeLatheProfile([[0, 0], [L.rFan * 0.78, 0], [L.rFan * 0.78, 0.008 * S], [0, 0.008 * S]], 12);
    for (let f = 0; f < 2; f++) {
        const fy = L.footH + 0.165 * S + f * 0.122 * S;
        const fanFrame = makeMesh(`pc_front_fan_${f + 1}`, fanHubGeo, matTrim);
        fanFrame.rotation.x = Math.PI * 0.5;
        fanFrame.position.set(L.pcX + 0.012 * S, fy, L.pcZ + L.pcD * 0.5 - 0.042 * S);
        const fanLed = makeMesh(`pc_front_fan_led_${f + 1}`, fanGlowGeo, matGlow, false);
        fanLed.rotation.x = Math.PI * 0.5;
        fanLed.position.set(L.pcX + 0.012 * S, fy, L.pcZ + L.pcD * 0.5 - 0.046 * S);
        towerGroup.add(fanFrame, fanLed);
    }
    fanHubGeo.dispose(); fanGlowGeo.dispose();

    // ---- 3. Hinged Tempered-Glass Side Door (door_l_pivot on +X Rear Edge) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.pcX + L.pcW * 0.5, L.pcCenterY, L.pcZ - L.pcD * 0.5 + 0.016 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * L.doorMaxRad, 0] });
    const doorSpanZ = L.pcD - 0.032 * S;
    const doorH = L.pcH - 0.032 * S;
    const railThick = 0.016 * S;
    const doorGlass = markNamedPart(makeMesh('pc_glass_side_panel', makeRoundedBox(0.006 * S, doorH - railThick * 2, doorSpanZ - railThick * 2, 0.002 * S, 1, 2.5), matGlass, false));
    doorGlass.position.set(0.006 * S, 0, doorSpanZ * 0.5);
    const railTop = makeMesh('pc_door_rail_top', makeRoundedBox(0.012 * S, railThick, doorSpanZ, 0.004 * S, 1, 2.5), matTrim);
    railTop.position.set(0.006 * S, doorH * 0.5 - railThick * 0.5, doorSpanZ * 0.5);
    const railBot = makeMesh('pc_door_rail_bot', makeRoundedBox(0.012 * S, railThick, doorSpanZ, 0.004 * S, 1, 2.5), matTrim);
    railBot.position.set(0.006 * S, -doorH * 0.5 + railThick * 0.5, doorSpanZ * 0.5);
    const railRear = makeMesh('pc_door_rail_rear', makeRoundedBox(0.012 * S, doorH - railThick * 2, railThick, 0.004 * S, 1, 2.5), matTrim);
    railRear.position.set(0.006 * S, 0, railThick * 0.5);
    const railFront = makeMesh('pc_door_rail_front', makeRoundedBox(0.012 * S, doorH - railThick * 2, railThick, 0.004 * S, 1, 2.5), matTrim);
    railFront.position.set(0.006 * S, 0, doorSpanZ - railThick * 0.5);
    const doorHandle = makeMesh('pc_door_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal);
    doorHandle.position.set(0.016 * S, 0, doorSpanZ - 0.010 * S);
    doorOff.add(doorGlass, railTop, railBot, railRear, railFront, doorHandle);

    // ---- 4. Articulated Monitor & Stand ----
    const monGroup = markNamedPart(K.makeGroup('monitor_assembly'));
    animGroup.add(monGroup);

    const monBase = markNamedPart(makeMesh('monitor_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.016 * S, 0.19 * S, 0.007 * S, 2, L.smooth)), matMetal));
    monBase.position.set(L.monX, 0.008 * S, L.monZ - 0.01 * S);
    monGroup.add(monBase);

    makeStrutBetween('monitor_stand_column', [L.monX, 0.012 * S, L.monZ - 0.055 * S], [L.monX, L.monCenterY, L.monZ - 0.018 * S], [0.022 * S, 0.018 * S], matMetal, { parent: monGroup, embed: 0.010 * S });
    const cableRing = makeMesh('monitor_cable_grommet', makeRoundedBox(0.036 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
    cableRing.position.set(L.monX, 0.13 * S, L.monZ - 0.048 * S);
    monGroup.add(cableRing);

    const monTiltPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [L.monX, L.monCenterY, L.monZ], {
        role: 'monitor_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-20, 15] }, defaultOpenRatio: 0
    }));
    const monTiltOff = makeOffsetGroup(monTiltPivot, 'monitor_tilt_offset', { rot: [-0.04, 0, 0] });

    const monHousing = markNamedPart(makeMesh('monitor_bezel_frame', bakeConvexEdgeHighlight(makeRecessedPanel(L.monW, L.monH, L.monD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })), matChassis));
    monHousing.position.set(0, 0, 0.014 * S);
    const monScreen = markNamedPart(makeMesh('monitor_screen_panel', makeRoundedBox(L.monW - 0.036 * S, L.monH - 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.5), matTrim));
    monScreen.position.set(0, 0, 0.025 * S);
    const monRearShell = makeMesh('monitor_rear_shell', makeRoundedBox(L.monW * 0.86, L.monH * 0.78, 0.022 * S, 0.010 * S, 2, L.smooth, 0.90), matChassis);
    monRearShell.position.set(0, 0, -0.006 * S);
    const monVesaHub = makeMesh('monitor_vesa_mount', makeRoundedBox(0.11 * S, 0.11 * S, 0.016 * S, 0.006 * S, 1, 2.5), matMetal);
    monVesaHub.position.set(0, 0, -0.020 * S);
    const monRearGlow = makeMesh('monitor_rear_ambient_bar', makeRoundedBox(L.monW * 0.50, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    monRearGlow.position.set(0, L.monH * 0.28, -0.020 * S);
    const monChinLed = makeMesh('monitor_power_led', makeRoundedBox(0.018 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.5), matGlow, false);
    monChinLed.position.set(L.monW * 0.42, -L.monH * 0.5 + 0.008 * S, 0.033 * S);
    const webcamBody = makeMesh('monitor_top_webcam', makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.5), matTrim);
    webcamBody.position.set(0, L.monH * 0.5 + 0.007 * S, 0.016 * S);
    const webcamLens = makeMesh('monitor_webcam_lens', makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.006 * S], [0, 0.006 * S]], 10), matGlass, false);
    webcamLens.rotation.x = Math.PI * 0.5;
    webcamLens.position.set(0, L.monH * 0.5 + 0.007 * S, 0.029 * S);
    monTiltOff.add(monHousing, monScreen, monRearShell, monVesaHub, monRearGlow, monChinLed, webcamBody, webcamLens);
    mountSurfaceDecal('monitor_screen_ui', monScreen, matScreenDecal, [L.monW - 0.042 * S, L.monH - 0.042 * S], { face: '+z', surfaceOffset: 0.003 * S });

    // Interconnect Display Cable (Monitor Rear -> PC Rear I/O)
    const displayCable = makeMesh('pc_display_cable', makeTaperedTube([
        [L.monX + 0.02 * S, 0.16 * S, L.monZ - 0.052 * S],
        [L.monX + L.monW * 0.34, 0.045 * S, L.monZ - 0.14 * S],
        [L.pcX - 0.03 * S, 0.08 * S, L.pcZ - L.pcD * 0.5 - 0.065 * S],
        [L.pcX + 0.015 * S, L.footH + L.pcH * 0.40, L.pcZ - L.pcD * 0.5 - 0.004 * S]
    ], L.rCable, 12, 6), matPad);
    animGroup.add(displayCable);

    // ---- 5. Peripherals (Desk Mat, Mechanical Keyboard, Wireless Mouse & Audio DAC) ----
    let periphGroup = null;
    if (hasPeripherals) {
        periphGroup = markNamedPart(K.makeGroup('peripherals_group'));
        animGroup.add(periphGroup);

        const deskMat = markNamedPart(makeMesh('desk_mat_pad', makeRoundedBox(0.62 * S, 0.006 * S, 0.25 * S, 0.003 * S, 1, 2.6), matPad));
        deskMat.position.set(L.monX + 0.03 * S, 0.003 * S, 0.14 * S);
        periphGroup.add(deskMat);

        // Mechanical Keyboard
        const kbGroup = markNamedPart(K.makeGroup('mechanical_keyboard'));
        kbGroup.position.set(L.monX - 0.04 * S, 0.015 * S, 0.14 * S);
        kbGroup.rotation.x = 0.06;
        periphGroup.add(kbGroup);

        const kbBase = makeMesh('keyboard_chassis', bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.020 * S, 0.128 * S, 0.006 * S, 2, L.smooth)), matMetal);
        const kbGlow = makeMesh('keyboard_underglow', makeRoundedBox(0.34 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false);
        kbGlow.position.set(0, -0.004 * S, -0.064 * S);
        kbGroup.add(kbBase, kbGlow);

        const rowGeo = makeRoundedBox(0.315 * S, 0.012 * S, 0.017 * S, 0.003 * S, 1, 2.4);
        for (let r = 0; r < 4; r++) {
            const row = makeMesh(`keyboard_keyrow_${r + 1}`, rowGeo, matKey);
            row.position.set(0, 0.014 * S, -0.042 * S + r * 0.023 * S);
            kbGroup.add(row);
        }
        rowGeo.dispose();

        const spacebar = makeMesh('keyboard_spacebar', makeRoundedBox(0.14 * S, 0.012 * S, 0.017 * S, 0.003 * S, 1, 2.4), matKey);
        spacebar.position.set(-0.01 * S, 0.014 * S, 0.048 * S);
        const escKey = makeMesh('keyboard_esc_key', makeRoundedBox(0.020 * S, 0.013 * S, 0.017 * S, 0.003 * S, 1, 2.4), matGlow, false);
        escKey.position.set(-0.148 * S, 0.015 * S, -0.042 * S);
        kbGroup.add(spacebar, escKey);

        // Ergonomic Wireless Mouse
        const mouseX = L.monX + 0.22 * S;
        const mouseZ = 0.145 * S;
        const mouseBody = markNamedPart(makeMesh('wireless_mouse_body', makeRoundedBox(0.064 * S, 0.032 * S, 0.108 * S, 0.016 * S, 2, 2.2, 0.88), matChassis));
        mouseBody.position.set(mouseX, 0.020 * S, mouseZ);
        const mouseWheel = makeMesh('wireless_mouse_wheel', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 10), matGlow, false);
        mouseWheel.rotation.z = Math.PI * 0.5;
        mouseWheel.position.set(mouseX - 0.004 * S, 0.034 * S, mouseZ - 0.026 * S);
        periphGroup.add(mouseBody, mouseWheel);

        // Asymmetric Hero Accent: Brushed Aluminum USB Audio DAC / Volume Dial
        const dacX = L.monX - 0.24 * S;
        const dacZ = 0.055 * S;
        const dacBase = makeMesh('audio_dac_base', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.072 * S, 0.008 * S, 2, 2.5)), matTrim);
        dacBase.position.set(dacX, 0.014 * S, dacZ);
        const dacKnob = makeMesh('audio_dac_dial', makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.022 * S], [L.rKnob * 0.86, 0.026 * S], [0, 0.026 * S]], 12), matMetal);
        dacKnob.position.set(dacX, 0.022 * S, dacZ);
        const dacLed = makeMesh('audio_dac_ring', makeLatheProfile([[0, 0], [L.rKnob * 1.08, 0], [L.rKnob * 1.08, 0.004 * S], [0, 0.004 * S]], 12), matGlow, false);
        dacLed.position.set(dacX, 0.023 * S, dacZ);
        periphGroup.add(dacBase, dacKnob, dacLed);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [L.pcX, L.footH + L.pcH, L.pcZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.pcX, L.footH + 0.16 * S, L.pcZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', monTiltOff, [0, L.monH * 0.5 + 0.018 * S, 0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(towerGroup, { name: 'col_pc_tower', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([monGroup, monTiltPivot], { name: 'col_monitor', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (periphGroup) {
        addAutoCollider(periphGroup, { name: 'col_peripherals', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}