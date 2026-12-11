// Asset: glass_gaming_pc | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Dual-glass showcase gaming PC tower with hinged tempered-glass side door,
// illuminated interior hardware (GPU, RAM, AIO liquid cooler / air tower, RGB fans), and rear I/O.

export const meta = {
    id: 'glass_gaming_pc',
    name: 'Glass Gaming PC',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_rig', 'openable_door', 'rgb_lighting', 'surface_placement'],
    sceneTags: ['gaming_pc', 'computer', 'glass', 'creator_studio', 'rgb', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyber', options: ['obsidian_cyber', 'arctic_white', 'titanium_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.64, step: 0.02 },
        fanCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasLiquidCooler: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyber Rig', values: { colorway: 'obsidian_cyber', accentColor: '', towerHeight: 0.54, fanCount: 3, hasLiquidCooler: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Air-Cooled Arctic', values: { colorway: 'arctic_white', accentColor: '', towerHeight: 0.46, fanCount: 2, hasLiquidCooler: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Full-Tower Open Showcase', values: { colorway: 'titanium_amber', accentColor: '', towerHeight: 0.64, fanCount: 3, hasLiquidCooler: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Midnight Neon Overclock', values: { colorway: 'obsidian_cyber', accentColor: '#FF3B6B', towerHeight: 0.56, fanCount: 3, hasLiquidCooler: true, openAmount: 0.25, nightMode: true } },
        alt_silhouette: { label: 'Arctic Dual-Fan AIO', values: { colorway: 'arctic_white', accentColor: '#00E5FF', towerHeight: 0.58, fanCount: 2, hasLiquidCooler: true, openAmount: 0.50, nightMode: false } }
    },
    relatedAssets: ['ultrawide_gaming_monitor', 'mechanical_rgb_keyboard', 'studio_boom_microphone', 'ergonomic_mesh_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyber', 'arctic_white', 'titanium_amber'], 'obsidian_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.46, 0.64, 0.54);
    const fanCount = clampInt(options.fanCount, 2, 3, 3);
    const hasLiquidCooler = options.hasLiquidCooler !== undefined ? Boolean(options.hasLiquidCooler) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, fanCount, hasLiquidCooler, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyber: { chassis: '#262B34', trim: '#191D24', metal: '#B8C4D0', pcb: '#1E242E', glass: '#8FD3F4', glow: '#00E5FF', copper: '#D4A24C' },
        arctic_white: { chassis: '#E4EAF2', trim: '#C6D0DC', metal: '#9AA7B8', pcb: '#2A313D', glass: '#B5E4FA', glow: '#2F6FD6', copper: '#C8A15A' },
        titanium_amber: { chassis: '#464E5B', trim: '#2A303A', metal: '#D4A24C', pcb: '#232830', glass: '#9AC6DE', glow: '#FF9E2C', copper: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const footH = 0.030 * S;
    const caseW = 0.275 * S;
    const caseD = 0.505 * S;
    const caseH = towerHeight * S;
    const wallT = 0.018 * S;
    const shroudH = 0.112 * S;

    const L = strictLayout({
        S, footH, caseW, caseD, caseH, wallT, shroudH,
        halfW: caseW * 0.5,
        halfD: caseD * 0.5,
        bodyBotY: footH,
        bodyTopY: footH + caseH,
        bodyMidY: footH + caseH * 0.5,
        innerBotY: footH + wallT,
        innerTopY: footH + caseH - wallT,
        innerH: caseH - wallT * 2,
        innerW: caseW - wallT * 2,
        innerD: caseD - wallT * 2,
        shroudTopY: footH + wallT + shroudH,
        moboX: -caseW * 0.5 + wallT + 0.014 * S,
        rFoot: 0.024 * S,
        rFan: 0.056 * S,
        rRearFan: 0.048 * S,
        rPump: 0.038 * S,
        rTube: 0.0085 * S,
        doorLen: caseD - wallT * 2,
        doorH: caseH - wallT * 2,
        fanCount,
        hasLiquidCooler
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.30, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pc_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_pc_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPcb = makeMat('mat_pc_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.64, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalAio = makeCanvasDecal('mat_pc_aio_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('42°C', w * 0.5, h * 0.44, w * 0.72);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('5.8 GHz', w * 0.5, h * 0.66, w * 0.68);
    }, {
        size: 512, clipCircle: true, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matDecalPsu = makeCanvasDecal('mat_pc_psu_badge', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D 1000W', 34, h * 0.42, w - 68);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('80+ TITANIUM · MODULAR', 34, h * 0.72, w - 68);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.34, metalness: 0.15,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });

    const matDecalRearIo = makeCanvasDecal('mat_pc_rear_io', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5566';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const portColors = ['#2F6FD6', '#2F6FD6', '#C93B4B', '#C93B4B', '#00E5FF', '#D4A24C'];
        for (let i = 0; i < 6; i++) {
            const py = 40 + i * 68;
            ctx.fillStyle = '#0D1016';
            ctx.fillRect(36, py, 92, 38);
            ctx.fillStyle = portColors[i];
            ctx.fillRect(44, py + 12, 76, 14);
            ctx.fillStyle = '#8C97A8';
            ctx.fillRect(150, py + 6, 70, 26);
        }
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('USB4 · 10G LAN', w * 0.5, h - 28, w - 32);
    }, {
        width: 256, height: 512, transparent: false, roughness: 0.42, metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.chassis);
        if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
        if (matByName.mat_pc_metal) matByName.mat_pc_metal.color.set(p.metal);
        if (matByName.mat_pc_pcb) matByName.mat_pc_pcb.color.set(p.pcb);
        if (matByName.mat_pc_glass) matByName.mat_pc_glass.color.set(p.glass);
        if (matByName.mat_pc_glow) {
            matByName.mat_pc_glow.color.set(g);
            setDayEmissive(matByName.mat_pc_glow, g, 0.45);
            setNightEmissive(matByName.mat_pc_glow, g, 1.65);
        }
    });

    // 1. Isolation Feet (4 corners resting cleanly on y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.008 * S],
        [L.rFoot * 0.96, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    const footTrimGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rFoot * 1.03, 0.008 * S],
        [L.rFoot * 1.03, 0.020 * S], [0, 0.020 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.halfW - 0.044 * S);
            const fz = sz * (L.halfD - 0.056 * S);
            const foot = makeMesh(`pc_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`pc_foot_ring_${tag}`, footTrimGeo, matMetal);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footTrimGeo.dispose();

    // 2. Primary Structural Chassis Shell (Open +X chamber for glass door)
    const baseDeck = markNamedPart(makeMesh('pc_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, L.wallT, L.caseD, 0.008 * S, 2, smooth)), matChassis));
    baseDeck.position.set(0, L.bodyBotY + L.wallT * 0.5, 0);
    const topDeck = markNamedPart(makeMesh('pc_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, L.wallT, L.caseD, 0.008 * S, 2, smooth)), matChassis));
    topDeck.position.set(0, L.bodyTopY - L.wallT * 0.5, 0);
    animGroup.add(baseDeck, topDeck);

    // Top magnetic mesh dust filter & front-top I/O panel
    const topFilter = markNamedPart(makeMesh('pc_top_mesh_filter', makeRecessedPanel(L.caseW * 0.68, 0.012 * S, L.caseD * 0.66, 0.016 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }), matTrim));
    topFilter.position.set(0, L.bodyTopY + 0.002 * S, -0.028 * S);
    const topIoBar = makeMesh('pc_top_io_bar', makeRoundedBox(L.caseW * 0.66, 0.009 * S, 0.044 * S, 0.004 * S, 1, 2.5), matTrim);
    topIoBar.position.set(0, L.bodyTopY + 0.002 * S, L.halfD - 0.048 * S);
    const pwrBtn = makeMesh('pc_power_button', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S], [0, 0.008 * S]], 12), matGlow);
    pwrBtn.position.set(-0.056 * S, L.bodyTopY + 0.005 * S, L.halfD - 0.048 * S);
    animGroup.add(topFilter, topIoBar, pwrBtn);
    for (let u = 0; u < 3; u++) {
        const port = makeMesh(`pc_top_usb_${u}`, makeRoundedBox(0.016 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.5), matMetal);
        port.position.set(-0.012 * S + u * 0.032 * S, L.bodyTopY + 0.006 * S, L.halfD - 0.048 * S);
        animGroup.add(port);
    }

    // Solid -X back-side panel with recessed cable-side vent grille
    const sideRightPanel = markNamedPart(makeMesh('pc_panel_right_solid', makeRecessedPanel(L.wallT, L.innerH, L.innerD, 0.024 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' }), matChassis));
    sideRightPanel.position.set(-L.halfW + L.wallT * 0.5, L.bodyMidY, 0);
    animGroup.add(sideRightPanel);
    for (let v = 0; v < 5; v++) {
        const slat = makeMesh(`pc_side_louver_${v}`, makeRoundedBox(0.008 * S, 0.014 * S, 0.14 * S, 0.002 * S, 1, 2.5), matTrim);
        slat.position.set(-L.halfW + 0.005 * S, L.bodyMidY + (v - 2) * 0.036 * S, 0.12 * S);
        animGroup.add(slat);
    }

    // Rear bulkhead (-Z) with I/O bay, PCIe slots, PSU inlet, and rear exhaust fan
    const rearPanel = markNamedPart(makeMesh('pc_panel_rear', makeRoundedBox(L.innerW, L.innerH, L.wallT, 0.006 * S, 2, smooth), matChassis));
    rearPanel.position.set(0, L.bodyMidY, -L.halfD + L.wallT * 0.5);
    const rearIoBay = makeMesh('pc_rear_io_bay', makeRecessedPanel(0.072 * S, 0.150 * S, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }), matTrim);
    rearIoBay.position.set(-L.halfW + L.wallT + 0.052 * S, L.innerTopY - 0.125 * S, -L.halfD + 0.003 * S);
    const rearPsuBay = makeMesh('pc_rear_psu_bay', makeRecessedPanel(0.155 * S, 0.082 * S, 0.014 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }), matTrim);
    rearPsuBay.position.set(0, L.innerBotY + 0.056 * S, -L.halfD + 0.003 * S);
    animGroup.add(rearPanel, rearIoBay, rearPsuBay);
    mountSurfaceDecal('decal_rear_io', rearIoBay, matDecalRearIo, [0.056 * S, 0.132 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (let s = 0; s < 4; s++) {
        const pcieBar = makeMesh(`pc_rear_pcie_${s}`, makeRoundedBox(0.125 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
        pcieBar.position.set(0.022 * S, L.shroudTopY + 0.042 * S + s * 0.024 * S, -L.halfD + 0.002 * S);
        animGroup.add(pcieBar);
    }

    // 4 Corner Structural Pillars
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pillar = makeMesh(`pc_pillar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.004 * S, L.innerH + 0.016 * S, L.wallT + 0.004 * S, 0.005 * S, 1, smooth)), matChassis);
            pillar.position.set(sx * (L.halfW - L.wallT * 0.5), L.bodyMidY, sz * (L.halfD - L.wallT * 0.5));
            animGroup.add(pillar);
        }
    }

    // Front Tempered Glass Panel (+Z) with anodized side trim strips
    const frontGlass = markNamedPart(makeMesh('pc_front_glass', makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, 0.009 * S, 0.003 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, L.bodyMidY, L.halfD - 0.009 * S);
    animGroup.add(frontGlass);
    for (const sx of [-1, 1]) {
        const ventStrip = makeMesh(`pc_front_vent_trim_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, L.innerH - 0.008 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
        ventStrip.position.set(sx * (L.halfW - L.wallT - 0.004 * S), L.bodyMidY, L.halfD - 0.010 * S);
        animGroup.add(ventStrip);
    }

    // 3. PSU Shroud & Motherboard Assembly
    const psuShroud = markNamedPart(makeMesh('pc_psu_shroud', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.018 * S, L.shroudH, L.innerD - 0.070 * S, 0.008 * S, 2, smooth)), matTrim));
    psuShroud.position.set(-0.004 * S, L.innerBotY + L.shroudH * 0.5 - 0.004 * S, -0.032 * S);
    animGroup.add(psuShroud);
    mountSurfaceDecal('decal_psu_badge', psuShroud, matDecalPsu, [0.165 * S, 0.062 * S], { face: '+x', offsetUV: [-0.04 * S, 0], surfaceOffset: 0.0045 });

    const moboH = Math.min(L.innerH - L.shroudH - 0.055 * S, 0.305 * S);
    const moboD = 0.255 * S;
    const moboY = L.shroudTopY + moboH * 0.5 + 0.016 * S;
    const moboZ = -L.halfD + L.wallT + moboD * 0.5 + 0.016 * S;
    const mobo = markNamedPart(makeMesh('pc_motherboard', makeRoundedBox(0.012 * S, moboH, moboD, 0.004 * S, 1, 2.5), matPcb));
    mobo.position.set(L.moboX, moboY, moboZ);
    const vrmLeft = makeMesh('pc_vrm_heatsink_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, moboH * 0.42, 0.034 * S, 0.005 * S, 1, 2.5)), matMetal);
    vrmLeft.position.set(L.moboX + 0.016 * S, moboY + moboH * 0.22, moboZ - moboD * 0.36);
    const vrmTop = makeMesh('pc_vrm_heatsink_top', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.115 * S, 0.005 * S, 1, 2.5)), matMetal);
    vrmTop.position.set(L.moboX + 0.015 * S, moboY + moboH * 0.41, moboZ - 0.01 * S);
    const nvmeShield = makeMesh('pc_nvme_heatsink', makeRoundedBox(0.010 * S, 0.022 * S, 0.086 * S, 0.003 * S, 1, 2.5), matMetal);
    nvmeShield.position.set(L.moboX + 0.009 * S, moboY - 0.018 * S, moboZ + 0.012 * S);
    animGroup.add(mobo, vrmLeft, vrmTop, nvmeShield);

    // 4x RGB DDR5 RAM Sticks
    for (let r = 0; r < 4; r++) {
        const rz = moboZ + 0.056 * S + r * 0.014 * S;
        const ramBody = makeMesh(`pc_ram_stick_${r}`, makeRoundedBox(0.036 * S, 0.118 * S, 0.008 * S, 0.002 * S, 1, 2.5), matTrim);
        ramBody.position.set(L.moboX + 0.022 * S, moboY + 0.044 * S, rz);
        const ramGlow = makeMesh(`pc_ram_rgb_${r}`, makeRoundedBox(0.007 * S, 0.112 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow);
        ramGlow.position.set(L.moboX + 0.041 * S, moboY + 0.044 * S, rz);
        animGroup.add(ramBody, ramGlow);
    }

    // 4. Flagship 3-Slot GPU + RGB Edge Bar + Anti-Sag Pillar + Braided Power Cables
    const gpuW = 0.132 * S;
    const gpuH = 0.056 * S;
    const gpuD = 0.305 * S;
    const gpuX = L.moboX + gpuW * 0.5 + 0.008 * S;
    const gpuY = L.shroudTopY + 0.092 * S;
    const gpuZ = -L.halfD + L.wallT + gpuD * 0.5 + 0.014 * S;
    const gpuBody = markNamedPart(makeMesh('pc_gpu_body', bakeConvexEdgeHighlight(makeRoundedBox(gpuW, gpuH, gpuD, 0.009 * S, 2, smooth)), matTrim));
    gpuBody.position.set(gpuX, gpuY, gpuZ);
    const gpuBackplate = makeMesh('pc_gpu_backplate', bakeConvexEdgeHighlight(makeRoundedBox(gpuW - 0.006 * S, 0.008 * S, gpuD - 0.008 * S, 0.003 * S, 1, 2.5)), matMetal);
    gpuBackplate.position.set(gpuX, gpuY + gpuH * 0.5 + 0.002 * S, gpuZ);
    const gpuRgbStrip = makeMesh('pc_gpu_rgb_bar', makeRoundedBox(0.008 * S, 0.012 * S, gpuD * 0.78, 0.003 * S, 1, 2.5), matGlow);
    gpuRgbStrip.position.set(gpuX + gpuW * 0.5 + 0.002 * S, gpuY + 0.010 * S, gpuZ + 0.010 * S);
    const gpuSupport = makeStrutBetween('pc_gpu_antisag_post', [gpuX + gpuW * 0.34, L.shroudTopY - 0.006 * S, gpuZ + gpuD * 0.38], [gpuX + gpuW * 0.34, gpuY - gpuH * 0.45, gpuZ + gpuD * 0.38], 0.008 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
    animGroup.add(gpuBody, gpuBackplate, gpuRgbStrip);
    for (let c = 0; c < 2; c++) {
        const cz = gpuZ + 0.068 * S + c * 0.020 * S;
        const cableGeo = makeTaperedTube([
            [gpuX + gpuW * 0.44, gpuY - 0.004 * S, cz],
            [gpuX + gpuW * 0.56, gpuY - 0.022 * S, cz + 0.016 * S],
            [gpuX + gpuW * 0.48, L.shroudTopY + 0.024 * S, cz + 0.022 * S],
            [gpuX + gpuW * 0.28, L.shroudTopY - 0.012 * S, cz + 0.018 * S]
        ], 0.0065 * S, 12, 8, { profile: 'strap', aspect: 1.5 });
        animGroup.add(makeMesh(`pc_gpu_cable_${c}`, cableGeo, matRubber));
        cableGeo.dispose();
    }

    // 5. CPU Cooling Assembly (AIO Liquid Cooler OR Dual-Tower Air Cooler)
    const cpuY = moboY + 0.056 * S;
    const cpuZ = moboZ - 0.018 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.moboX + 0.036 * S, cpuY, cpuZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    if (L.hasLiquidCooler) {
        const pumpGeo = makeLatheProfile([[0, 0], [L.rPump, 0], [L.rPump, 0.044 * S], [L.rPump * 0.88, 0.050 * S], [0, 0.050 * S]], 16);
        const pumpMesh = markNamedPart(makeMesh('pc_aio_pump_block', pumpGeo, matTrim));
        pumpMesh.rotation.z = -Math.PI * 0.5;
        pumpMesh.position.set(-0.028 * S, 0, 0);
        const pumpRingGeo = new THREE.TorusGeometry(L.rPump * 0.96, 0.0045 * S, 8, 20);
        const pumpRing = makeMesh('pc_aio_pump_rgb_ring', pumpRingGeo, matGlow);
        pumpRing.rotation.y = Math.PI * 0.5;
        pumpRing.position.set(0.020 * S, 0, 0);
        corePivot.add(pumpMesh, pumpRing);
        mountSurfaceDecal('decal_aio_lcd', pumpMesh, matDecalAio, [L.rPump * 1.62, L.rPump * 1.62], { face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: corePivot });
        pumpGeo.dispose();
        pumpRingGeo.dispose();

        // Top 240mm/360mm AIO Radiator + twin fans
        const radLen = 0.285 * S;
        const radMesh = markNamedPart(makeMesh('pc_aio_radiator', bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.036 * S, radLen, 0.006 * S, 1, 2.5)), matTrim));
        radMesh.position.set(0, L.innerTopY - 0.018 * S, 0.010 * S);
        animGroup.add(radMesh);
        for (const fz of [-0.064 * S, 0.064 * S]) {
            const topFanRing = makeMesh(`pc_aio_top_fan_${fz > 0 ? 'f' : 'b'}`, new THREE.TorusGeometry(0.048 * S, 0.005 * S, 8, 18), matGlow);
            topFanRing.rotation.x = Math.PI * 0.5;
            topFanRing.position.set(0, L.innerTopY - 0.038 * S, 0.010 * S + fz);
            animGroup.add(topFanRing);
        }

        // Dual braided AIO coolant tubes arcing cleanly from pump block to top radiator
        for (let t = 0; t < 2; t++) {
            const zOff = (t === 0 ? 0.012 : -0.012) * S;
            const xArc = 0.048 * S + t * 0.018 * S;
            const tubeGeo = makeTaperedTube([
                [L.moboX + 0.044 * S, cpuY - 0.012 * S + t * 0.022 * S, cpuZ + 0.026 * S],
                [xArc, cpuY + 0.024 * S, cpuZ + 0.115 * S + zOff],
                [xArc * 0.72, L.innerTopY - 0.068 * S, 0.125 * S + zOff],
                [0.018 * S * (t === 0 ? 1 : -1), L.innerTopY - 0.022 * S, 0.132 * S + zOff]
            ], L.rTube, 18, 8);
            animGroup.add(makeMesh(`pc_aio_tube_${t}`, tubeGeo, matRubber));
            tubeGeo.dispose();
        }
    } else {
        // Dual-Tower Air Cooler with copper heatpipes & RGB front fan
        const finStack = markNamedPart(makeMesh('pc_air_cooler_fins', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.108 * S, 0.098 * S, 0.008 * S, 2, smooth)), matMetal));
        finStack.position.set(0.026 * S, 0, 0);
        const topCap = makeMesh('pc_air_cooler_cap', makeRoundedBox(0.012 * S, 0.104 * S, 0.094 * S, 0.004 * S, 1, 2.5), matTrim);
        topCap.position.set(0.088 * S, 0, 0);
        const coolerFanRing = makeMesh('pc_air_cooler_rgb', new THREE.TorusGeometry(0.042 * S, 0.0045 * S, 8, 18), matGlow);
        coolerFanRing.position.set(0.032 * S, 0, 0.056 * S);
        corePivot.add(finStack, topCap, coolerFanRing);
        for (let hp = 0; hp < 4; hp++) {
            const pipeTip = makeMesh(`pc_air_heatpipe_${hp}`, makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.018 * S], [0, 0.018 * S]], 8), matCopper);
            pipeTip.rotation.z = -Math.PI * 0.5;
            pipeTip.position.set(0.082 * S, -0.033 * S + hp * 0.022 * S, -0.024 * S);
            corePivot.add(pipeTip);
        }
    }

    // 6. Front RGB Intake Fans (2 or 3) + Rear Exhaust Fan
    const buildFan = (namePrefix, pos, rotY, rOuter, parent) => {
        const frameSize = rOuter * 2.08;
        const frame = makeMesh(`${namePrefix}_frame`, makeRoundedBox(frameSize, frameSize, 0.022 * S, 0.005 * S, 1, 2.5), matTrim);
        frame.position.set(pos[0], pos[1], pos[2]);
        frame.rotation.y = rotY;
        const ring = makeMesh(`${namePrefix}_rgb_ring`, new THREE.TorusGeometry(rOuter * 0.88, 0.0055 * S, 8, 20), matGlow);
        ring.position.set(pos[0], pos[1], pos[2] + (rotY === 0 ? 0.008 * S : -0.008 * S));
        ring.rotation.y = rotY;
        const hub = makeMesh(`${namePrefix}_hub`, makeLatheProfile([[0, 0], [rOuter * 0.30, 0], [rOuter * 0.28, 0.018 * S], [0, 0.018 * S]], 10), matMetal);
        hub.position.set(pos[0], pos[1], pos[2] - 0.009 * S);
        hub.rotation.x = Math.PI * 0.5;
        parent.add(frame, ring, hub);
    };

    const fanSpanH = L.innerH - 0.068 * S;
    const fanStartY = L.innerBotY + 0.034 * S + fanSpanH / (L.fanCount * 2);
    const fanStepY = fanSpanH / L.fanCount;
    const frontFanPivot = markNamedPart(mountPivotAtLocal('fan_front_pivot', animGroup, [0, L.bodyMidY, L.halfD - 0.032 * S], {
        role: 'cooling_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 160, spinAxis: 'z' }
    }));
    for (let i = 0; i < L.fanCount; i++) {
        const fy = fanStartY + i * fanStepY;
        buildFan(`pc_front_fan_${i}`, [0, fy, L.halfD - 0.032 * S], 0, L.rFan, animGroup);
    }
    // Center rotor blades on frontFanPivot for clean idle spin showcase
    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const blade = makeMesh(`pc_front_blade_${b}`, makeRoundedBox(0.016 * S, L.rFan * 0.72, 0.004 * S, 0.002 * S, 1, 2.5), matChassis);
        blade.position.set(Math.cos(ang) * L.rFan * 0.44, Math.sin(ang) * L.rFan * 0.44, 0);
        blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
        frontFanPivot.add(blade);
    }
    buildFan('pc_rear_fan', [0.024 * S, L.innerTopY - 0.088 * S, -L.halfD + L.wallT + 0.014 * S], Math.PI, L.rRearFan, animGroup);

    // 7. Hinged Tempered-Glass Side Door (+X showcase side, swings outward around +Y)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.halfW - 0.004 * S, L.bodyMidY, -L.halfD + L.wallT], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 115] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, openAmount * (105 * Math.PI / 180), 0] });

    const doorGlass = markNamedPart(makeMesh('pc_side_glass_pane', makeRoundedBox(0.008 * S, L.doorH - 0.020 * S, L.doorLen - 0.020 * S, 0.003 * S, 1, 2.5), matGlass, false));
    doorGlass.position.set(0, 0, L.doorLen * 0.5);
    const frameThick = 0.014 * S;
    const frameTop = makeMesh('pc_door_frame_top', makeRoundedBox(0.012 * S, frameThick, L.doorLen, 0.003 * S, 1, 2.5), matTrim);
    frameTop.position.set(0, L.doorH * 0.5 - frameThick * 0.5, L.doorLen * 0.5);
    const frameBot = makeMesh('pc_door_frame_bot', makeRoundedBox(0.012 * S, frameThick, L.doorLen, 0.003 * S, 1, 2.5), matTrim);
    frameBot.position.set(0, -L.doorH * 0.5 + frameThick * 0.5, L.doorLen * 0.5);
    const frameRear = makeMesh('pc_door_frame_rear', makeRoundedBox(0.012 * S, L.doorH - frameThick * 2, frameThick, 0.003 * S, 1, 2.5), matTrim);
    frameRear.position.set(0, 0, frameThick * 0.5);
    const frameFront = makeMesh('pc_door_frame_front', makeRoundedBox(0.012 * S, L.doorH - frameThick * 2, frameThick, 0.003 * S, 1, 2.5), matTrim);
    frameFront.position.set(0, 0, L.doorLen - frameThick * 0.5);
    const doorHandle = markNamedPart(makeMesh('pc_door_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal));
    doorHandle.position.set(0.010 * S, 0, L.doorLen - 0.018 * S);
    doorOff.add(doorGlass, frameTop, frameBot, frameRear, frameFront, doorHandle);

    // Twin hinge knuckles bridging rear pillar and glass door
    for (const sy of [-1, 1]) {
        const hingePin = makeMesh(`pc_door_hinge_${sy > 0 ? 'top' : 'bot'}`, makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.032 * S], [0, 0.032 * S]], 10), matMetal);
        hingePin.position.set(0.004 * S, sy * L.doorH * 0.30 - 0.016 * S, 0);
        doorOff.add(hingePin);
    }

    // 8. Sockets & Colliders
    addSocket('top_stack', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0.025 * S, L.shroudTopY, 0.055 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_pc_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOff, { name: 'col_pc_glass_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}