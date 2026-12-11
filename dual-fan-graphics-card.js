// Asset: dual_fan_graphics_card | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-fan flagship GPU showcase with counter-rotating axial fans, copper heatpipes, I/O bracket, backplate cutout, and optional display plinth.

export const meta = {
    id: 'dual_fan_graphics_card',
    name: 'Dual Fan Graphics Card',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'spinning_dual_fans', 'rgb_lightbar'],
    sceneTags: ['gpu', 'graphics_card', 'hardware', 'pc', 'ecommerce', 'product', 'dual_fan', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'founders_titanium', options: ['founders_titanium', 'obsidian_stealth', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shroudDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasBackplateCutout: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Founders Titanium Edition',
            values: { colorway: 'founders_titanium', accentColor: '', shroudDepth: 0.24, hasPedestal: true, hasBackplateCutout: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dual-Slot Stealth',
            values: { colorway: 'obsidian_stealth', accentColor: '', shroudDepth: 0.18, hasPedestal: false, hasBackplateCutout: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Triple-Slot Arctic Flagship',
            values: { colorway: 'arctic_white', accentColor: '', shroudDepth: 0.30, hasPedestal: true, hasBackplateCutout: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night RGB Showcase',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', shroudDepth: 0.24, hasPedestal: true, hasBackplateCutout: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Freestanding Arctic Flow-Through',
            values: { colorway: 'arctic_white', accentColor: '#FF9E2C', shroudDepth: 0.28, hasPedestal: false, hasBackplateCutout: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mechanical_gaming_keyboard', 'curved_ultrawide_monitor', 'modular_pc_tower_case', 'nvme_heatsink_ssd'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['founders_titanium', 'obsidian_stealth', 'arctic_white'], 'founders_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shroudDepth = clamp(options.shroudDepth, 0.18, 0.30, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasBackplateCutout = options.hasBackplateCutout !== undefined ? Boolean(options.hasBackplateCutout) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shroudDepth, hasPedestal, hasBackplateCutout, nightMode, scale: S });

    const PALETTES = {
        founders_titanium: { shroud: '#3B424C', trim: '#B8C2CE', backplate: '#4A525E', dark: '#23272F', glow: '#00E5FF' },
        obsidian_stealth: { shroud: '#2A2E35', trim: '#565E6B', backplate: '#2E333B', dark: '#1B1E24', glow: '#FF3B6B' },
        arctic_white: { shroud: '#E6ECF2', trim: '#C6D0DC', backplate: '#DCE4EC', dark: '#2A303A', glow: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.founders_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cardW = 1.16 * S;
    const cardH = 0.52 * S;
    const cardD = shroudDepth * S;
    const plinthH = 0.13 * S;
    const riserH = 0.15 * S;
    const cardY = hasPedestal ? (plinthH + riserH + cardH * 0.5) : (cardH * 0.5 + 0.065 * S);

    const L = strictLayout({
        S,
        cardW,
        cardH,
        cardD,
        cardY,
        shroudFrontZ: cardD * 0.5,
        shroudBackZ: -cardD * 0.5,
        fanOffsetX: 0.265 * S,
        rFan: 0.195 * S,
        rHub: 0.062 * S,
        fanHubZ: cardD * 0.5 - 0.022 * S,
        plinthW: 0.86 * S,
        plinthH,
        plinthD: 0.46 * S,
        riserH,
        powerX: 0.24 * S,
        ioX: -cardW * 0.5 - 0.014 * S,
        hasPedestal,
        hasBackplateCutout
    });

    const matShroud = makeMat('mat_gpu_shroud', 'primary_surface', {
        color: pal.shroud, roughness: 0.36, metalness: 0.24, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gpu_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBackplate = makeMat('mat_gpu_backplate', 'primary_surface', {
        color: pal.backplate, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_gpu_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matHeatsink = makeMat('mat_gpu_heatsink', 'metal_hardware', {
        color: '#AEB8C4', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCopper = makeMat('mat_gpu_copper', 'metal_hardware', {
        color: '#C87D4B', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPcb = makeMat('mat_gpu_pcb', 'secondary_trim', {
        color: '#1D242B', roughness: 0.68, metalness: 0.08
    });
    const matGlow = makeMat('mat_gpu_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.founders_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gpu_shroud) matByName.mat_gpu_shroud.color.set(p.shroud);
        if (matByName.mat_gpu_trim) matByName.mat_gpu_trim.color.set(p.trim);
        if (matByName.mat_gpu_backplate) matByName.mat_gpu_backplate.color.set(p.backplate);
        if (matByName.mat_gpu_dark) matByName.mat_gpu_dark.color.set(p.dark);
        if (matByName.mat_gpu_glow) {
            matByName.mat_gpu_glow.color.set(g);
            setDayEmissive(matByName.mat_gpu_glow, g, 0.35);
            setNightEmissive(matByName.mat_gpu_glow, g, 1.45);
        }
    });

    const gpuBodyMeshes = [];

    // 1. Primary Heatsink Core, PCB & Sculpted Front Shroud
    const heatsinkCore = markNamedPart(makeMesh(
        'gpu_heatsink_core',
        makeRoundedBox(L.cardW * 0.95, L.cardH * 0.86, L.cardD * 0.68, 0.014 * S, 2, 2.4),
        matHeatsink
    ));
    heatsinkCore.position.set(0, L.cardY, -0.008 * S);
    animGroup.add(heatsinkCore);
    gpuBodyMeshes.push(heatsinkCore);

    const pcbBoard = markNamedPart(makeMesh(
        'gpu_pcb_board',
        makeRoundedBox(L.cardW * 0.88, L.cardH * 0.88, 0.016 * S, 0.004 * S, 2, 2.4),
        matPcb
    ));
    pcbBoard.position.set(-0.04 * S, L.cardY, L.shroudBackZ + 0.036 * S);
    animGroup.add(pcbBoard);
    gpuBodyMeshes.push(pcbBoard);

    const shroudPts = [
        [-L.cardW * 0.50, -L.cardH * 0.44],
        [-L.cardW * 0.45, -L.cardH * 0.50],
        [L.cardW * 0.45, -L.cardH * 0.50],
        [L.cardW * 0.50, -L.cardH * 0.44],
        [L.cardW * 0.50, L.cardH * 0.44],
        [L.cardW * 0.45, L.cardH * 0.50],
        [-L.cardW * 0.45, L.cardH * 0.50],
        [-L.cardW * 0.50, L.cardH * 0.44]
    ];
    const shroudDepthBody = L.cardD * 0.54;
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, shroudDepthBody, 0.014 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 3
    }));
    const shroudShell = markNamedPart(makeMesh('gpu_shroud_shell', shroudGeo, matShroud));
    shroudShell.position.set(0, L.cardY, L.shroudFrontZ - shroudDepthBody * 0.5 - 0.014 * S);
    animGroup.add(shroudShell);
    gpuBodyMeshes.push(shroudShell);

    // Metallic top & bottom frame rails wrapping the shroud
    const railGeo = makeRoundedBox(L.cardW * 0.94, 0.038 * S, L.cardD * 0.96, 0.010 * S, 2, roleProfile.smoothness);
    for (const sy of [-1, 1]) {
        const rail = makeMesh(`gpu_frame_rail_${sy > 0 ? 'top' : 'bot'}`, railGeo, matTrim);
        rail.position.set(0, L.cardY + sy * (L.cardH * 0.48), 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Central X-bridge trim bar between the two fans
    const centerBridge = makeMesh(
        'gpu_shroud_center_bridge',
        makeRoundedBox(0.085 * S, L.cardH * 0.84, 0.032 * S, 0.010 * S, 2, 2.5),
        matTrim
    );
    centerBridge.position.set(0, L.cardY, L.shroudFrontZ - 0.008 * S);
    animGroup.add(centerBridge);

    // Side beveled cheek plates on the front face
    const cheekGeo = makeRoundedBox(0.056 * S, L.cardH * 0.72, 0.028 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`gpu_front_cheek_${sx > 0 ? 'r' : 'l'}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.cardW * 0.455), L.cardY, L.shroudFrontZ - 0.006 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Dual Recessed Fan Cavities, Bezel Rings & Counter-Rotating Axial Fans
    const matHubDecal = makeCanvasDecal('mat_gpu_hub_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D', w * 0.5, h * 0.5, w * 0.72);
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    const wellGeo = new THREE.CylinderGeometry(L.rFan * 1.03, L.rFan * 1.03, 0.044 * S, 28);
    wellGeo.rotateX(Math.PI * 0.5);

    const bezelProfile = [
        [L.rFan * 1.01, -0.014 * S],
        [L.rFan * 1.12, -0.014 * S],
        [L.rFan * 1.13, 0.006 * S],
        [L.rFan * 1.06, 0.018 * S],
        [L.rFan * 1.01, 0.014 * S],
        [L.rFan * 1.01, -0.014 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 32);
    bezelGeo.rotateX(Math.PI * 0.5);

    const hubProfile = [
        [0, -0.018 * S],
        [L.rHub, -0.018 * S],
        [L.rHub * 0.98, 0.014 * S],
        [L.rHub * 0.86, 0.022 * S],
        [0, 0.022 * S]
    ];
    const hubGeo = makeLatheProfile(hubProfile, 24);
    hubGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(L.rFan * 0.68, 0.056 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    const tipRingGeo = new THREE.TorusGeometry(L.rFan * 0.96, 0.008 * S, 8, 28);

    const fanSpecs = [
        { tag: 'l', x: -L.fanOffsetX, rpm: 54, bladeTilt: 0.44 },
        { tag: 'r', x: L.fanOffsetX, rpm: -54, bladeTilt: -0.44 }
    ];
    for (const fs of fanSpecs) {
        const well = makeMesh(`gpu_fan_well_${fs.tag}`, wellGeo, matDark);
        well.position.set(fs.x, L.cardY, L.shroudFrontZ - 0.028 * S);
        animGroup.add(well);

        const bezel = markNamedPart(makeMesh(`gpu_fan_bezel_${fs.tag}`, bezelGeo, matTrim));
        bezel.position.set(fs.x, L.cardY, L.shroudFrontZ - 0.006 * S);
        animGroup.add(bezel);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${fs.tag}_pivot`, animGroup, [fs.x, L.cardY, L.fanHubZ], {
            role: 'cooling_fan', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: fs.rpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const hubMesh = makeMesh(`gpu_fan_hub_${fs.tag}`, hubGeo, matTrim);
        fanPivot.add(hubMesh);

        mountSurfaceDecal(`gpu_fan_hub_decal_${fs.tag}`, hubMesh, matHubDecal, [L.rHub * 1.56, L.rHub * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: fanPivot
        });

        const bladeCount = 9;
        for (let i = 0; i < bladeCount; i++) {
            const ang = (i / bladeCount) * Math.PI * 2;
            const holder = new THREE.Group();
            holder.rotation.z = ang;
            const blade = makeMesh(`gpu_fan_blade_${fs.tag}_${i + 1}`, bladeGeo, matDark);
            blade.position.set(L.rHub + L.rFan * 0.30, 0, 0.002 * S);
            blade.rotation.x = fs.bladeTilt;
            holder.add(blade);
            fanPivot.add(holder);
        }

        const tipRing = makeMesh(`gpu_fan_tip_ring_${fs.tag}`, tipRingGeo, matDark);
        tipRing.position.set(0, 0, 0.004 * S);
        fanPivot.add(tipRing);
    }
    wellGeo.dispose();
    bezelGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    tipRingGeo.dispose();

    // 3. Top Spine: RGB Lightbar (core_pivot), Nameplate Decal, 16-Pin Power Header & Copper Heatpipes
    const topSpineY = L.cardY + L.cardH * 0.50;
    const topRecess = makeMesh(
        'gpu_top_spine_recess',
        makeRecessedPanel(L.cardW * 0.54, 0.028 * S, L.cardD * 0.56, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
        matDark
    );
    topRecess.position.set(-0.10 * S, topSpineY + 0.008 * S, 0);
    animGroup.add(topRecess);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.10 * S, topSpineY + 0.016 * S, L.cardD * 0.14], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rgbBar = makeMesh('gpu_rgb_lightbar', makeRoundedBox(L.cardW * 0.44, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.4), matGlow, false);
    corePivot.add(rgbBar);

    const matTopNameplate = makeCanvasDecal('mat_gpu_top_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(18, h * 0.78, w - 36, 10);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POLYFORCE RTX-90', w * 0.5, h * 0.44, w - 48);
    }, {
        width: 512, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const topNameplateHost = makeMesh('gpu_top_nameplate_bar', makeRoundedBox(0.42 * S, 0.016 * S, 0.072 * S, 0.004 * S, 2, 2.4), matDark);
    topNameplateHost.position.set(-0.10 * S, topSpineY + 0.014 * S, -L.cardD * 0.10);
    animGroup.add(topNameplateHost);
    mountSurfaceDecal('gpu_top_nameplate_decal', topNameplateHost, matTopNameplate, [0.38 * S, 0.058 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 16-Pin Power Connector Header
    const powerHeader = markNamedPart(makeMesh(
        'gpu_power_header',
        makeRecessedPanel(0.115 * S, 0.036 * S, 0.068 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
        matDark
    ));
    powerHeader.position.set(L.powerX, topSpineY + 0.012 * S, -0.012 * S);
    animGroup.add(powerHeader);

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.016 * S, 6);
    for (let i = 0; i < 6; i++) {
        const px = L.powerX + (-0.035 + i * 0.014) * S;
        const pin = makeMesh(`gpu_power_pin_${i + 1}`, pinGeo, matCopper);
        pin.position.set(px, topSpineY + 0.016 * S, -0.012 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Sweeping Copper Heatpipes along bottom & right exhaust end
    const rPipe = 0.013 * S;
    for (let i = 0; i < 3; i++) {
        const zOff = (-0.036 + i * 0.036) * S;
        const yOff = L.cardY - L.cardH * 0.455 + (i % 2) * 0.006 * S;
        const pipePts = [
            [-L.cardW * 0.36, yOff + 0.03 * S, zOff],
            [-L.cardW * 0.24, yOff, zOff],
            [L.cardW * 0.34, yOff, zOff],
            [L.cardW * 0.46, yOff + 0.04 * S, zOff]
        ];
        const pipe = makeMesh(`gpu_heatpipe_bot_${i + 1}`, makeTaperedTube(pipePts, rPipe, 14, 10), matCopper);
        animGroup.add(pipe);
    }

    // Visible heatsink fin slats along top & right exhaust edges
    const topFinGeo = makeRoundedBox(0.010 * S, 0.036 * S, L.cardD * 0.56, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 8; i++) {
        const fx = (0.32 + i * 0.026) * S;
        const fin = makeMesh(`gpu_top_fin_${i + 1}`, topFinGeo, matHeatsink);
        fin.position.set(fx, topSpineY - 0.004 * S, -0.010 * S);
        animGroup.add(fin);
    }
    topFinGeo.dispose();

    // Right end (+X) exhaust plate with 4 copper heatpipe end-caps
    const rightEndCap = makeMesh('gpu_right_end_plate', makeRoundedBox(0.024 * S, L.cardH * 0.78, L.cardD * 0.76, 0.006 * S, 2, 2.4), matDark);
    rightEndCap.position.set(L.cardW * 0.49, L.cardY, -0.005 * S);
    animGroup.add(rightEndCap);

    const pipeTipGeo = new THREE.CylinderGeometry(rPipe * 1.05, rPipe * 1.05, 0.026 * S, 10);
    pipeTipGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const py = L.cardY + (-0.135 + i * 0.090) * S;
        const tip = makeMesh(`gpu_heatpipe_tip_${i + 1}`, pipeTipGeo, matCopper);
        tip.position.set(L.cardW * 0.505, py, -0.012 * S);
        animGroup.add(tip);
    }
    pipeTipGeo.dispose();

    // 4. Left End (-X): Stainless Steel PCIe I/O Bracket & Display Ports
    const ioBracket = markNamedPart(makeMesh(
        'gpu_io_bracket',
        makeRoundedBox(0.024 * S, L.cardH * 1.04, L.cardD * 0.88, 0.005 * S, 2, 2.4),
        matTrim
    ));
    ioBracket.position.set(L.ioX, L.cardY - 0.010 * S, -0.004 * S);
    animGroup.add(ioBracket);
    gpuBodyMeshes.push(ioBracket);

    const ioFlange = makeMesh('gpu_io_top_flange', makeRoundedBox(0.068 * S, 0.020 * S, L.cardD * 0.86, 0.004 * S, 2, 2.4), matTrim);
    ioFlange.position.set(L.ioX - 0.026 * S, L.cardY + L.cardH * 0.51, -0.004 * S);
    animGroup.add(ioFlange);

    const portGeo = makeRecessedPanel(0.026 * S, 0.052 * S, 0.024 * S, 0.005 * S, 0.012 * S, 0.002 * S, { upAxis: '-x' });
    for (let i = 0; i < 4; i++) {
        const py = L.cardY + (-0.145 + i * 0.092) * S;
        const port = makeMesh(`gpu_io_port_${i + 1}`, portGeo, matDark);
        port.position.set(L.ioX - 0.008 * S, py, L.shroudBackZ + 0.055 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 5. Bottom Edge (-Y): PCIe x16 Gold-Finger Connector Tab
    const pcieTab = markNamedPart(makeMesh(
        'gpu_pcie_connector_tab',
        makeRoundedBox(0.46 * S, 0.062 * S, 0.020 * S, 0.004 * S, 2, 2.3),
        matPcb
    ));
    pcieTab.position.set(-0.22 * S, L.cardY - L.cardH * 0.50 - 0.024 * S, L.shroudBackZ + 0.036 * S);
    animGroup.add(pcieTab);
    gpuBodyMeshes.push(pcieTab);

    const matGoldFingers = makeCanvasDecal('mat_gpu_pcie_fingers', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        const count = 36;
        const step = (w - 32) / count;
        for (let i = 0; i < count; i++) {
            if (i === 7) continue;
            ctx2d.fillRect(16 + i * step, h * 0.14, step * 0.62, h * 0.72);
        }
    }, { width: 512, height: 96, roughness: 0.24, metalness: 0.56 });
    mountSurfaceDecal('gpu_pcie_fingers_front', pcieTab, matGoldFingers, [0.43 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('gpu_pcie_fingers_back', pcieTab, matGoldFingers, [0.43 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 6. Back 3/4 View (-Z): Full-Length Backplate, GPU Die X-Bracket & Flow-Through Cutout
    const backplate = markNamedPart(makeMesh(
        'gpu_backplate',
        makeRoundedBox(L.cardW * 0.96, L.cardH * 0.94, 0.022 * S, 0.008 * S, 2, 2.5),
        matBackplate
    ));
    backplate.position.set(0, L.cardY, L.shroudBackZ + 0.012 * S);
    animGroup.add(backplate);
    gpuBodyMeshes.push(backplate);

    // GPU Die X-Bracket & 4 Spring Screws on left-center of backplate
    const dieX = -0.22 * S;
    const dieRecess = makeMesh(
        'gpu_die_recess',
        makeRecessedPanel(0.16 * S, 0.16 * S, 0.018 * S, 0.016 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
        matDark
    );
    dieRecess.position.set(dieX, L.cardY, L.shroudBackZ + 0.002 * S);
    animGroup.add(dieRecess);

    const xBarGeo = makeRoundedBox(0.155 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const rotZ of [Math.PI * 0.25, -Math.PI * 0.25]) {
        const xBar = makeMesh(`gpu_x_bracket_${rotZ > 0 ? 'a' : 'b'}`, xBarGeo, matTrim);
        xBar.position.set(dieX, L.cardY, L.shroudBackZ - 0.004 * S);
        xBar.rotation.z = rotZ;
        animGroup.add(xBar);
    }
    xBarGeo.dispose();

    const rScrew = 0.011 * S;
    const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.016 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`gpu_x_screw_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matTrim);
            screw.position.set(dieX + sx * 0.056 * S, L.cardY + sy * 0.056 * S, L.shroudBackZ - 0.008 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    // Backplate Tech Graphic Decal
    const matBackDecal = makeCanvasDecal('mat_gpu_backplate_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.24);
        ctx2d.lineTo(w * 0.42, h * 0.24);
        ctx2d.lineTo(w * 0.50, h * 0.42);
        ctx2d.lineTo(w - 24, h * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D8E0EA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D DUAL-FAN', 28, h * 0.72, w - 56);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.16 });
    mountSurfaceDecal('gpu_backplate_graphic', backplate, matBackDecal, [0.40 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [-0.22 * S, 0.15 * S], parent: animGroup
    });

    // Optional Flow-Through Cooling Cutout on Right Side of Backplate
    if (hasBackplateCutout) {
        const ventX = 0.27 * S;
        const cutoutBay = markNamedPart(makeMesh(
            'gpu_backplate_flow_cutout',
            makeRecessedPanel(0.36 * S, 0.32 * S, 0.022 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
            matDark
        ));
        cutoutBay.position.set(ventX, L.cardY, L.shroudBackZ + 0.002 * S);
        animGroup.add(cutoutBay);

        const backFinGeo = makeRoundedBox(0.012 * S, 0.26 * S, 0.016 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < 6; i++) {
            const fx = ventX + (-0.125 + i * 0.050) * S;
            const fin = makeMesh(`gpu_back_flow_fin_${i + 1}`, backFinGeo, matHeatsink);
            fin.position.set(fx, L.cardY, L.shroudBackZ + 0.006 * S);
            animGroup.add(fin);
        }
        backFinGeo.dispose();
    }

    // 7. Optional Display Pedestal, Twin Cradle Risers & Front Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'gpu_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6),
            matDark
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'gpu_plinth_trim_band',
            makeRoundedBox(L.plinthW * 0.96, 0.018 * S, L.plinthD * 0.96, 0.008 * S, 2, 2.5),
            matTrim
        );
        plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`gpu_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * L.plinthW * 0.40, 0.011 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin vertical cradle risers holding the GPU cleanly
        const riserGeo = makeRoundedBox(0.068 * S, L.riserH + 0.04 * S, L.cardD * 0.62, 0.012 * S, 2, 2.5);
        for (const rx of [-0.30 * S, 0.30 * S]) {
            const riser = makeMesh(`gpu_stand_riser_${rx > 0 ? 'r' : 'l'}`, riserGeo, matTrim);
            riser.position.set(rx, L.plinthH + L.riserH * 0.5, 0);
            animGroup.add(riser);
        }
        riserGeo.dispose();

        // Front Spec Plaque mounted via mountOnBounds + mountSurfaceDecal (Zero burial / Zero floating)
        const plaqueHousing = markNamedPart(makeMesh(
            'gpu_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.090 * S, 0.042 * S, 0.010 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_gpu_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DUAL-FAN GPU', 34, h * 0.38, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('16GB GDDR7 · PCIe 5.0', 34, h * 0.72, w - 68);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('gpu_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        addAutoCollider(plinth, { name: 'col_gpu_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, topSpineY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('power_port', animGroup, [L.powerX, topSpineY + 0.025 * S, -0.012 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addAutoCollider(gpuBodyMeshes, { name: 'col_gpu_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}