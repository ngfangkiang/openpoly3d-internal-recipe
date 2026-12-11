// Asset: gaming_pc_tower | Pack: office_tech | OpenPoly3D V1.0 Recipe
// RGB Tempered-Glass Gaming PC Tower with hinged side door, spinning intake fans, GPU & AIO/Air cooler
export const meta = {
    id: 'gaming_pc_tower',
    name: 'RGB Tempered-Glass Gaming PC Tower',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_pc', 'openable_glass_panel', 'rgb_showcase', 'surface_placement'],
    sceneTags: ['gaming_pc', 'computer', 'workstation', 'office_tech', 'rgb', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_rgb', options: ['obsidian_rgb', 'glacier_white', 'titanium_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisDepth: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.62, step: 0.06 },
        hasLiquidCooler: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian RGB Tower', values: { colorway: 'obsidian_rgb', accentColor: '', chassisDepth: 0.52, hasLiquidCooler: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Glacier Air', values: { colorway: 'glacier_white', accentColor: '', chassisDepth: 0.44, hasLiquidCooler: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full-Tower Open Rig', values: { colorway: 'titanium_stealth', accentColor: '#FF9E2C', chassisDepth: 0.62, hasLiquidCooler: true, openAmount: 0.7, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Cyber Glow', values: { colorway: 'obsidian_rgb', accentColor: '#00E5FF', chassisDepth: 0.52, hasLiquidCooler: true, openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Glacier Air Showcase', values: { colorway: 'glacier_white', accentColor: '#FF3B6B', chassisDepth: 0.56, hasLiquidCooler: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ultrawide_gaming_monitor', 'mechanical_rgb_keyboard', 'ergonomic_gaming_chair', 'dual_arm_creator_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_rgb', 'glacier_white', 'titanium_stealth'], 'obsidian_rgb');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisDepth = clamp(options.chassisDepth, 0.44, 0.62, 0.52);
    const hasLiquidCooler = options.hasLiquidCooler !== undefined ? Boolean(options.hasLiquidCooler) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisDepth, hasLiquidCooler, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_rgb: { chassis: '#242933', trim: '#191D24', metal: '#B8C4D0', pcb: '#1E242E', copper: '#D48A4C', glow: '#00E5FF', glass: '#8FD3F4' },
        glacier_white: { chassis: '#E4EAF0', trim: '#C2CBD6', metal: '#9AA8B8', pcb: '#272E38', copper: '#D4A24C', glow: '#FF3B6B', glass: '#B8E2F8' },
        titanium_stealth: { chassis: '#4A525E', trim: '#2A303A', metal: '#C6D0DA', pcb: '#1B2028', copper: '#D4A24C', glow: '#FF9E2C', glass: '#9BC8E0' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_rgb;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.032 * S;
    const baseY = footH - 0.006 * S;
    const caseW = 0.26 * S;
    const caseH = 0.54 * S;
    const caseD = chassisDepth * S;
    const wallT = 0.014 * S;
    const moboX = -caseW * 0.5 + wallT * 2.4;
    const psuH = 0.125 * S;

    const L = strictLayout({
        S, footH, baseY, caseW, caseH, caseD, wallT, moboX, psuH,
        rFan: 0.056 * S,
        rPump: 0.036 * S,
        rFoot: 0.024 * S,
        gpuY: baseY + psuH + 0.115 * S,
        cpuY: baseY + psuH + 0.255 * S,
        cpuZ: -0.025 * S,
        doorHingeX: caseW * 0.5 - 0.004 * S,
        doorHingeZ: -caseD * 0.5 + 0.018 * S,
        doorLen: caseD - 0.036 * S,
        doorH: caseH - wallT * 1.8
    });

    const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pc_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_pc_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPcb = makeMat('mat_pc_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.74, metalness: 0.06
    });
    const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_pc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_rgb;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.chassis);
        if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
        if (matByName.mat_pc_metal) matByName.mat_pc_metal.color.set(p.metal);
        if (matByName.mat_pc_copper) matByName.mat_pc_copper.color.set(p.copper);
        if (matByName.mat_pc_glass) matByName.mat_pc_glass.color.set(p.glass);
        if (matByName.mat_pc_glow) {
            matByName.mat_pc_glow.color.set(g);
            setDayEmissive(matByName.mat_pc_glow, g, 0.45);
            setNightEmissive(matByName.mat_pc_glow, g, 1.55);
        }
    });

    // 1. Anodized Feet with Rubber Pads
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.008 * S],
        [L.rFoot * 0.96, L.footH], [0, L.footH]
    ], 10);
    const padGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.88, 0], [L.rFoot * 0.88, 0.006 * S], [0, 0.006 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.caseW * 0.5 - 0.036 * S);
            const fz = sz * (L.caseD * 0.5 - 0.052 * S);
            const foot = markNamedPart(makeMesh(`pc_foot_${tag}`, footGeo, matMetal));
            foot.position.set(fx, 0, fz);
            const pad = makeMesh(`pc_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose();
    padGeo.dispose();

    // 2. Hollow 5-Wall Chassis Shell (aoOccluder = false for clean bright interior)
    const floorPlate = markNamedPart(makeMesh('pc_floor_plate', makeRoundedBox(L.caseW, L.wallT, L.caseD, 0.005 * S, 2, roleProfile.smoothness), matChassis));
    floorPlate.position.set(0, L.baseY + L.wallT * 0.5, 0);
    floorPlate.userData.aoOccluder = false;

    const topFrame = markNamedPart(makeMesh('pc_top_frame', makeRecessedPanel(L.caseW, L.wallT * 1.6, L.caseD, 0.026 * S, L.wallT * 0.85, 0.005 * S, { upAxis: '+y' }), matChassis));
    topFrame.position.set(0, L.baseY + L.caseH - L.wallT * 0.8, 0);
    topFrame.userData.aoOccluder = false;

    const topFilter = makeMesh('pc_top_dust_filter', makeRoundedBox(L.caseW - 0.058 * S, 0.005 * S, L.caseD - 0.12 * S, 0.002 * S, 1, 2.5), matTrim);
    topFilter.position.set(0, L.baseY + L.caseH - L.wallT * 0.35, -0.022 * S);

    // Top-Front I/O Cluster
    const ioBar = makeMesh('pc_top_io_bar', makeRoundedBox(L.caseW - 0.072 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.5), matTrim);
    ioBar.position.set(0, L.baseY + L.caseH + 0.002 * S, L.caseD * 0.5 - 0.034 * S);
    const pwrBtnGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0, 0.006 * S]], 10);
    const pwrBtn = makeMesh('pc_power_button', pwrBtnGeo, matGlow, false);
    pwrBtn.position.set(0.052 * S, L.baseY + L.caseH + 0.005 * S, L.caseD * 0.5 - 0.034 * S);
    pwrBtnGeo.dispose();
    for (let i = 0; i < 3; i++) {
        const port = makeMesh(`pc_top_usb_${i + 1}`, makeRoundedBox(0.014 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matMetal);
        port.position.set(-0.048 * S + i * 0.026 * S, L.baseY + L.caseH + 0.006 * S, L.caseD * 0.5 - 0.034 * S);
        animGroup.add(port);
    }

    const rightPanel = markNamedPart(makeMesh('pc_right_panel', makeRecessedPanel(L.wallT * 1.2, L.caseH - L.wallT * 1.4, L.caseD - L.wallT * 1.4, 0.028 * S, 0.006 * S, 0.004 * S, { upAxis: '-x' }), matChassis));
    rightPanel.position.set(-L.caseW * 0.5 + L.wallT * 0.6, L.baseY + L.caseH * 0.5, 0);
    rightPanel.userData.aoOccluder = false;

    const moboTray = makeMesh('pc_mobo_tray', makeRoundedBox(0.008 * S, L.caseH - L.wallT * 2.4, L.caseD - 0.08 * S, 0.002 * S, 1, 2.5), matTrim);
    moboTray.position.set(L.moboX - 0.004 * S, L.baseY + L.caseH * 0.5, -0.014 * S);
    moboTray.userData.aoOccluder = false;

    const rearPanel = markNamedPart(makeMesh('pc_rear_panel', makeRecessedPanel(L.caseW - L.wallT * 1.2, L.caseH - L.wallT * 1.4, L.wallT * 1.2, 0.022 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' }), matChassis));
    rearPanel.position.set(0, L.baseY + L.caseH * 0.5, -L.caseD * 0.5 + L.wallT * 0.6);
    rearPanel.userData.aoOccluder = false;

    const frontBezel = markNamedPart(makeMesh('pc_front_bezel', makeRecessedPanel(L.caseW, L.caseH, 0.036 * S, 0.022 * S, 0.024 * S, 0.007 * S, { upAxis: '+z' }), matChassis));
    frontBezel.position.set(0, L.baseY + L.caseH * 0.5, L.caseD * 0.5 - 0.012 * S);
    frontBezel.userData.aoOccluder = false;

    const frontGlass = makeMesh('pc_front_glass', makeRoundedBox(L.caseW - 0.034 * S, L.caseH - 0.072 * S, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, L.baseY + L.caseH * 0.5 + 0.012 * S, L.caseD * 0.5 + 0.006 * S);

    // Front Lower Brand Badge Decal
    const frontBadgePlate = makeMesh('pc_front_badge_plate', makeRoundedBox(0.086 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim);
    frontBadgePlate.position.set(0, L.baseY + 0.026 * S, L.caseD * 0.5 + 0.006 * S);
    const matFrontBadge = makeCanvasDecal('mat_pc_front_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX RIG', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('pc_front_badge_decal', frontBadgePlate, matFrontBadge, [0.078 * S, 0.020 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Structural Left-Side Corner Pillars
    const pillarGeo = makeRoundedBox(0.018 * S, L.caseH - L.wallT * 1.4, 0.018 * S, 0.004 * S, 1, 2.5);
    const pillarFL = makeMesh('pc_pillar_fl', pillarGeo, matChassis);
    pillarFL.position.set(L.caseW * 0.5 - 0.012 * S, L.baseY + L.caseH * 0.5, L.caseD * 0.5 - 0.024 * S);
    const pillarBL = makeMesh('pc_pillar_bl', pillarGeo, matChassis);
    pillarBL.position.set(L.caseW * 0.5 - 0.012 * S, L.baseY + L.caseH * 0.5, -L.caseD * 0.5 + 0.014 * S);
    pillarGeo.dispose();

    animGroup.add(floorPlate, topFrame, topFilter, ioBar, pwrBtn, rightPanel, moboTray, rearPanel, frontBezel, frontGlass, frontBadgePlate, pillarFL, pillarBL);

    // 3. Three Spinning Front 120mm RGB Intake Fans
    const fanRingGeo = new THREE.TorusGeometry(L.rFan, 0.006 * S, 8, 20);
    const fanFrameGeo = makeRoundedBox(L.rFan * 2.15, L.rFan * 2.15, 0.018 * S, 0.006 * S, 1, 2.5);
    const fanHubGeo = makeLatheProfile([[0, -0.007 * S], [0.016 * S, -0.007 * S], [0.016 * S, 0.008 * S], [0, 0.008 * S]], 10);
    fanHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.018 * S, L.rFan * 0.72, 0.004 * S, 0.002 * S, 1, 2.4);

    for (let i = 0; i < 3; i++) {
        const fy = L.baseY + 0.115 * S + i * (L.rFan * 2.38);
        const fz = L.caseD * 0.5 - 0.020 * S;
        const frame = makeMesh(`pc_front_fan_frame_${i + 1}`, fanFrameGeo, matTrim);
        frame.position.set(0, fy, fz - 0.004 * S);
        const rgbRing = makeMesh(`pc_front_fan_rgb_${i + 1}`, fanRingGeo, matGlow, false);
        rgbRing.position.set(0, fy, fz + 0.006 * S);
        animGroup.add(frame, rgbRing);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${i + 1}_pivot`, animGroup, [0, fy, fz + 0.002 * S], {
            role: 'cooling_fan', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 110 + i * 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        fanPivot.add(makeMesh(`pc_front_fan_hub_${i + 1}`, fanHubGeo, matMetal));
        for (let b = 0; b < 5; b++) {
            const ang = (b / 5) * Math.PI * 2;
            const blade = makeMesh(`pc_front_fan_${i + 1}_blade_${b + 1}`, bladeGeo, matTrim);
            blade.position.set(Math.cos(ang) * L.rFan * 0.46, Math.sin(ang) * L.rFan * 0.46, 0);
            blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }
    }
    fanRingGeo.dispose();
    fanFrameGeo.dispose();
    fanHubGeo.dispose();
    bladeGeo.dispose();

    // 4. PSU Shroud & Telemetry Decal
    const psuLen = L.caseD - 0.088 * S;
    const psuShroud = markNamedPart(makeMesh('pc_psu_shroud', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - L.wallT * 2.4, L.psuH, psuLen, 0.006 * S, 2, 2.5)), matTrim));
    psuShroud.position.set(0.004 * S, L.baseY + L.wallT + L.psuH * 0.5 - 0.004 * S, -0.016 * S);
    animGroup.add(psuShroud);

    const matPsuBadge = makeCanvasDecal('mat_pc_psu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('1000W', 34, h * 0.44, 210);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PLATINUM', 36, h * 0.76, 210);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(280, h * 0.36, 180, 18);
        ctx2d.fillStyle = '#525E70';
        ctx2d.fillRect(280, h * 0.62, 130, 14);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('pc_psu_badge_decal', psuShroud, matPsuBadge, [0.16 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.04 * S, 0], parent: animGroup });

    // 5. ATX Motherboard, VRM Heatsinks & 4x RGB DDR5 RAM
    const moboH = L.caseH - L.psuH - 0.085 * S;
    const moboD = L.caseD * 0.54;
    const mobo = markNamedPart(makeMesh('pc_motherboard', makeRoundedBox(0.008 * S, moboH, moboD, 0.002 * S, 1, 2.4), matPcb));
    mobo.position.set(L.moboX + 0.008 * S, L.baseY + L.psuH + moboH * 0.5 + 0.025 * S, -0.04 * S);
    const vrmRear = makeMesh('pc_vrm_heatsink_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.115 * S, 0.036 * S, 0.004 * S, 2, 2.5)), matMetal);
    vrmRear.position.set(L.moboX + 0.020 * S, L.cpuY + 0.015 * S, L.cpuZ - 0.088 * S);
    const vrmTop = makeMesh('pc_vrm_heatsink_top', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.095 * S, 0.004 * S, 2, 2.5)), matMetal);
    vrmTop.position.set(L.moboX + 0.019 * S, L.cpuY + 0.078 * S, L.cpuZ - 0.012 * S);
    const nvmeCover = makeMesh('pc_nvme_heatsink', makeRoundedBox(0.010 * S, 0.024 * S, 0.088 * S, 0.003 * S, 1, 2.5), matMetal);
    nvmeCover.position.set(L.moboX + 0.015 * S, L.gpuY + 0.045 * S, L.cpuZ + 0.010 * S);
    animGroup.add(mobo, vrmRear, vrmTop, nvmeCover);

    const ramBodyGeo = makeRoundedBox(0.036 * S, 0.112 * S, 0.007 * S, 0.002 * S, 1, 2.5);
    const ramGlowGeo = makeRoundedBox(0.007 * S, 0.106 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const rz = L.cpuZ + 0.068 * S + i * 0.013 * S;
        const ram = makeMesh(`pc_ram_stick_${i + 1}`, ramBodyGeo, matTrim);
        ram.position.set(L.moboX + 0.028 * S, L.cpuY + 0.008 * S, rz);
        const ramLed = makeMesh(`pc_ram_rgb_${i + 1}`, ramGlowGeo, matGlow, false);
        ramLed.position.set(L.moboX + 0.046 * S, L.cpuY + 0.008 * S, rz);
        animGroup.add(ram, ramLed);
    }
    ramBodyGeo.dispose();
    ramGlowGeo.dispose();

    // 6. Flagship Triple-Fan GPU, Anti-Sag Pillar & Braided PCIe Cables
    const gpuLen = L.caseD * 0.56;
    const gpuW = 0.118 * S;
    const gpuH = 0.056 * S;
    const gpuCenterZ = -L.caseD * 0.5 + L.wallT + gpuLen * 0.5 + 0.014 * S;
    const gpuShroud = markNamedPart(makeMesh('pc_gpu_shroud', bakeConvexEdgeHighlight(makeRoundedBox(gpuW, gpuH, gpuLen, 0.008 * S, 2, 2.5)), matTrim));
    gpuShroud.position.set(L.moboX + 0.014 * S + gpuW * 0.5, L.gpuY, gpuCenterZ);
    const gpuBackplate = makeMesh('pc_gpu_backplate', makeRoundedBox(gpuW - 0.004 * S, 0.006 * S, gpuLen - 0.006 * S, 0.002 * S, 1, 2.5), matMetal);
    gpuBackplate.position.set(L.moboX + 0.014 * S + gpuW * 0.5, L.gpuY + gpuH * 0.5 + 0.002 * S, gpuCenterZ);
    const gpuLed = makeMesh('pc_gpu_rgb_strip', makeRoundedBox(0.008 * S, 0.012 * S, gpuLen * 0.72, 0.003 * S, 1, 2.5), matGlow, false);
    gpuLed.position.set(L.moboX + 0.016 * S + gpuW + 0.001 * S, L.gpuY + 0.006 * S, gpuCenterZ + 0.01 * S);
    const gpuStand = makeStrutBetween('pc_gpu_antisag_pillar',
        [L.moboX + 0.014 * S + gpuW * 0.78, L.baseY + L.wallT + L.psuH - 0.004 * S, gpuCenterZ + gpuLen * 0.42],
        [L.moboX + 0.014 * S + gpuW * 0.78, L.gpuY - gpuH * 0.5 + 0.004 * S, gpuCenterZ + gpuLen * 0.42],
        0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
    );
    const pcieCableGeo = makeTaperedTube([
        [L.moboX + 0.014 * S + gpuW * 0.85, L.gpuY, gpuCenterZ + gpuLen * 0.24],
        [L.moboX + 0.014 * S + gpuW * 0.96, L.gpuY - 0.036 * S, gpuCenterZ + gpuLen * 0.28],
        [L.moboX + 0.06 * S, L.baseY + L.wallT + L.psuH - 0.005 * S, gpuCenterZ + gpuLen * 0.26]
    ], 0.007 * S, 12, 8, { profile: 'strap', aspect: 1.8 });
    const pcieCable = makeMesh('pc_gpu_power_cable', pcieCableGeo, matRubber);
    animGroup.add(gpuShroud, gpuBackplate, gpuLed, pcieCable);
    pcieCableGeo.dispose();

    // 7. CPU Cooler: AIO Liquid Cooler vs Dual-Tower Air Cooler (Structure Knob)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.moboX + 0.044 * S, L.cpuY, L.cpuZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasLiquidCooler) {
        const radLen = L.caseD * 0.64;
        const radY = L.baseY + L.caseH - L.wallT * 1.6 - 0.022 * S;
        const radiator = markNamedPart(makeMesh('pc_aio_radiator', makeRoundedBox(0.135 * S, 0.036 * S, radLen, 0.005 * S, 2, 2.5), matTrim));
        radiator.position.set(0.012 * S, radY, -0.018 * S);
        animGroup.add(radiator);

        for (const fz of [-0.075 * S, 0.055 * S]) {
            const topFanRing = makeMesh(`pc_rad_fan_ring_${fz > 0 ? 'f' : 'b'}`, new THREE.TorusGeometry(0.048 * S, 0.005 * S, 8, 18), matGlow, false);
            topFanRing.rotation.x = Math.PI * 0.5;
            topFanRing.position.set(0.012 * S, radY - 0.020 * S, fz);
            animGroup.add(topFanRing);
        }

        const pumpGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rPump, -0.028 * S], [L.rPump * 1.04, 0.014 * S],
            [L.rPump * 0.94, 0.022 * S], [0, 0.022 * S]
        ], 16);
        pumpGeo.rotateZ(-Math.PI * 0.5);
        const pumpBody = markNamedPart(makeMesh('pc_aio_pump_block', pumpGeo, matMetal));
        const pumpRingGeo = new THREE.TorusGeometry(L.rPump * 0.96, 0.004 * S, 8, 20);
        pumpRingGeo.rotateY(Math.PI * 0.5);
        const pumpRing = makeMesh('pc_aio_pump_rgb', pumpRingGeo, matGlow, false);
        pumpRing.position.set(0.020 * S, 0, 0);
        corePivot.add(pumpBody, pumpRing);
        pumpGeo.dispose();
        pumpRingGeo.dispose();

        const matOled = makeCanvasDecal('mat_pc_aio_oled', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0C1018';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0.25 * Math.PI, 1.85 * Math.PI);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 68px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('42°C', w * 0.5, h * 0.46, w * 0.68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('CPU AIO', w * 0.5, h * 0.72, w * 0.62);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true });
        mountSurfaceDecal('pc_aio_oled_decal', pumpBody, matOled, [L.rPump * 1.65, L.rPump * 1.65], { face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: corePivot });

        for (let t = 0; t < 2; t++) {
            const zOff = (t === 0 ? 0.012 : -0.012) * S;
            const xArc = 0.048 * S + t * 0.016 * S;
            const tubeGeo = makeTaperedTube([
                [L.moboX + 0.046 * S, L.cpuY + 0.022 * S, L.cpuZ + 0.024 * S + zOff],
                [L.moboX + 0.078 * S + xArc * 0.35, L.cpuY + 0.068 * S, L.cpuZ + 0.095 * S + zOff],
                [0.032 * S + xArc * 0.2, radY - 0.034 * S, L.cpuZ + 0.135 * S + zOff],
                [0.014 * S, radY - 0.012 * S, radLen * 0.36 + zOff]
            ], 0.0065 * S, 16, 8);
            animGroup.add(makeMesh(`pc_aio_coolant_tube_${t + 1}`, tubeGeo, matRubber));
            tubeGeo.dispose();
        }
    } else {
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.118 * S, 0.044 * S, 0.005 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tower = markNamedPart(makeMesh(`pc_air_cooler_tower_${sgn > 0 ? 'f' : 'b'}`, towerGeo, matMetal));
            tower.position.set(0.034 * S, 0, sgn * 0.034 * S);
            const cap = makeMesh(`pc_air_cooler_cap_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.008 * S, 0.114 * S, 0.042 * S, 0.003 * S, 1, 2.5), matTrim);
            cap.position.set(0.092 * S, 0, sgn * 0.034 * S);
            corePivot.add(tower, cap);
        }
        towerGeo.dispose();
        const midFan = makeMesh('pc_air_cooler_fan', makeRoundedBox(0.098 * S, 0.104 * S, 0.022 * S, 0.004 * S, 1, 2.5), matTrim);
        midFan.position.set(0.034 * S, 0, 0);
        const coolerGlow = makeMesh('pc_air_cooler_rgb', makeRoundedBox(0.006 * S, 0.082 * S, 0.014 * S, 0.002 * S, 1, 2.4), matGlow, false);
        coolerGlow.position.set(0.096 * S, 0, 0);
        corePivot.add(midFan, coolerGlow);
        for (const sy of [-0.028 * S, 0.028 * S]) {
            makeStrutBetween(`pc_air_heatpipe_${sy > 0 ? 't' : 'b'}`,
                [-0.022 * S, sy * 0.5, 0], [0.092 * S, sy, 0], 0.0045 * S, matCopper, { parent: corePivot, embed: 0.004 * S });
        }
    }

    // 8. Rear Exterior Detail (Back 3/4 Polish: I/O Shield, Exhaust Fan, PCIe Slots, PSU Inlet)
    const rearZ = -L.caseD * 0.5 - 0.003 * S;
    const ioShield = makeMesh('pc_rear_io_shield', makeRoundedBox(0.046 * S, 0.145 * S, 0.008 * S, 0.002 * S, 1, 2.5), matMetal);
    ioShield.position.set(-0.048 * S, L.cpuY, rearZ);
    const rearExhaustRing = makeMesh('pc_rear_exhaust_ring', new THREE.TorusGeometry(0.046 * S, 0.006 * S, 8, 18), matTrim);
    rearExhaustRing.position.set(0.032 * S, L.cpuY + 0.015 * S, rearZ - 0.002 * S);
    const rearExhaustHub = makeMesh('pc_rear_exhaust_hub', makeRoundedBox(0.026 * S, 0.026 * S, 0.010 * S, 0.005 * S, 1, 2.5), matMetal);
    rearExhaustHub.position.set(0.032 * S, L.cpuY + 0.015 * S, rearZ - 0.002 * S);
    const pciePlateGeo = makeRoundedBox(0.112 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let s = 0; s < 5; s++) {
        const slot = makeMesh(`pc_rear_pcie_slot_${s + 1}`, pciePlateGeo, s < 2 ? matMetal : matTrim);
        slot.position.set(0.016 * S, L.gpuY + 0.026 * S - s * 0.020 * S, rearZ);
        animGroup.add(slot);
    }
    pciePlateGeo.dispose();

    const psuBackPlate = makeMesh('pc_rear_psu_plate', makeRoundedBox(0.145 * S, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim);
    psuBackPlate.position.set(0, L.baseY + L.wallT + L.psuH * 0.48, rearZ);
    const psuPlug = makeMesh('pc_rear_ac_inlet', makeRoundedBox(0.028 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.4), matRubber);
    psuPlug.position.set(-0.038 * S, L.baseY + L.wallT + L.psuH * 0.44, rearZ - 0.004 * S);
    const psuSwitch = makeMesh('pc_rear_psu_switch', makeRoundedBox(0.018 * S, 0.014 * S, 0.009 * S, 0.002 * S, 1, 2.4), matMetal);
    psuSwitch.position.set(0.006 * S, L.baseY + L.wallT + L.psuH * 0.44, rearZ - 0.004 * S);
    animGroup.add(ioShield, rearExhaustRing, rearExhaustHub, psuBackPlate, psuPlug, psuSwitch);

    // 9. Hinged Tempered-Glass Side Door (+X face, hinged at rear -Z edge, swings outward +Y)
    const openAng = openAmount * (105 * Math.PI / 180);
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.baseY + L.caseH * 0.5, L.doorHingeZ], {
        role: 'side_panel_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 115] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, openAng, 0] });

    const borderW = 0.020 * S;
    const frameThick = 0.010 * S;
    const glassPane = markNamedPart(makeMesh('pc_side_glass_pane', makeRoundedBox(0.005 * S, L.doorH - borderW * 1.6, L.doorLen - borderW * 1.6, 0.002 * S, 1, 2.5), matGlass, false));
    glassPane.position.set(0.002 * S, 0, L.doorLen * 0.5);

    const railHorizGeo = makeRoundedBox(frameThick, borderW, L.doorLen, 0.003 * S, 1, 2.5);
    const railTop = makeMesh('pc_door_rail_top', railHorizGeo, matTrim);
    railTop.position.set(0.002 * S, L.doorH * 0.5 - borderW * 0.5, L.doorLen * 0.5);
    const railBot = makeMesh('pc_door_rail_bot', railHorizGeo, matTrim);
    railBot.position.set(0.002 * S, -L.doorH * 0.5 + borderW * 0.5, L.doorLen * 0.5);
    railHorizGeo.dispose();

    const railVertGeo = makeRoundedBox(frameThick, L.doorH - borderW * 2.0, borderW, 0.003 * S, 1, 2.5);
    const railRear = makeMesh('pc_door_rail_rear', railVertGeo, matTrim);
    railRear.position.set(0.002 * S, 0, borderW * 0.5);
    const railFront = makeMesh('pc_door_rail_front', railVertGeo, matTrim);
    railFront.position.set(0.002 * S, 0, L.doorLen - borderW * 0.5);
    railVertGeo.dispose();

    const handleTab = makeMesh('pc_door_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.088 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matMetal);
    handleTab.position.set(0.010 * S, 0, L.doorLen - 0.010 * S);

    const hingeGeo = makeLatheProfile([[0, -0.016 * S], [0.007 * S, -0.016 * S], [0.007 * S, 0.016 * S], [0, 0.016 * S]], 8);
    for (const sy of [-L.doorH * 0.34, L.doorH * 0.34]) {
        const hinge = makeMesh(`pc_door_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hinge.position.set(0, sy, 0);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();
    doorOff.add(glassPane, railTop, railBot, railRear, railFront, handleTab);

    // 10. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.baseY + L.caseH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.moboX + 0.095 * S, L.baseY + L.wallT + L.psuH, 0.075 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('label_anchor', animGroup, [0, L.baseY + L.caseH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_gaming_pc_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}