// Asset: wifi_router | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Tri-Band Wi-Fi 7 Hero Router showcase with articulated high-gain antennas, OLED telemetry & rear 10G I/O bay
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'wifi_router',
    name: 'Tri-Band Wi-Fi 7 Hero Router',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'network_router', 'articulated_antennas'],
    sceneTags: ['router', 'wifi', 'network', 'electronics', 'ecommerce', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'arctic_studio', 'titanium_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.92, step: 0.04 },
        antennaCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasSignalHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Quad-Band Hero', values: { colorway: 'obsidian_stealth', accentColor: '', bodyWidth: 0.78, antennaCount: 4, hasSignalHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Minimal Dual-Ant', values: { colorway: 'arctic_studio', accentColor: '', bodyWidth: 0.68, antennaCount: 2, hasSignalHalo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titanium 6-Antenna Flagship', values: { colorway: 'titanium_pro', accentColor: '#FF9E2C', bodyWidth: 0.92, antennaCount: 6, hasSignalHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', bodyWidth: 0.80, antennaCount: 4, hasSignalHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Hex-Array Clean', values: { colorway: 'arctic_studio', accentColor: '#3FB950', bodyWidth: 0.84, antennaCount: 6, hasSignalHalo: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mesh_wifi_node', 'smart_home_hub', 'desktop_nas_server', 'fiber_optic_modem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'arctic_studio', 'titanium_pro'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.68, 0.92, 0.78);
    const antennaCount = clampInt(Math.round(Number(options.antennaCount ?? 4) / 2) * 2, 2, 6, 4);
    const hasSignalHalo = options.hasSignalHalo !== undefined ? Boolean(options.hasSignalHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, antennaCount, hasSignalHalo, nightMode, scale: S });

    const PALETTES = {
        obsidian_stealth: { chassis: '#2D333D', metal: '#8C9AA8', plinth: '#1E222A', darkTrim: '#1A1E24', glow: '#00E5FF', portGold: '#D4A24C' },
        arctic_studio: { chassis: '#E6ECF2', metal: '#B8C4D0', plinth: '#2A303A', darkTrim: '#3A414A', glow: '#2F6FD6', portGold: '#D4A24C' },
        titanium_pro: { chassis: '#5A626E', metal: '#C6CED8', plinth: '#23272E', darkTrim: '#2E333B', glow: '#FF9E2C', portGold: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        bodyH: 0.175 * S,
        bodyD: 0.48 * S,
        plinthW: Math.max(0.84, bodyWidth * 1.16) * S,
        plinthH: 0.11 * S,
        plinthD: 0.64 * S,
        plinthFootH: 0.022 * S,
        routerFootH: 0.032 * S,
        antLen: 0.68 * S,
        antW: 0.056 * S,
        antD: 0.026 * S,
        rCollar: 0.022 * S,
        rHalo: Math.max(0.46, bodyWidth * 0.58) * S,
        antennaCount
    });

    const plinthTopY = L.plinthFootH + L.plinthH;
    const bodyBaseY = plinthTopY + L.routerFootH - 0.010 * S;
    const bodyCenterY = bodyBaseY + L.bodyH * 0.5;
    const bodyTopY = bodyBaseY + L.bodyH;

    const matChassis = makeMat('mat_router_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_router_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_router_gold', 'metal_hardware', {
        color: pal.portGold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_router_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matDarkTrim = makeMat('mat_router_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.70, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_router_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false
    });
    const matGlow = makeMat('mat_router_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_router_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('WI-FI 7 · TRI-BAND', 36, 72, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('10G WAN  |  MLO 320MHz', 36, 122, w - 72);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matFrontScreen = makeCanvasDecal('mat_router_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C1118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A384C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        const leds = ['PWR', 'WAN', '2.4G', '5G', '6G'];
        leds.forEach((lbl, idx) => {
            const cx = 56 + idx * 62;
            ctx2d.fillStyle = idx < 4 ? glowHex : '#3FB950';
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.38, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#B8C4D0';
            ctx2d.font = 'bold 18px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(lbl, cx, h * 0.74, 52);
        });
        ctx2d.textAlign = 'left';
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('9.4 Gbps', 376, h * 0.44, 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('LINK OK', 376, h * 0.74, 120);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matRearLabel = makeCanvasDecal('mat_router_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4DCE6';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('10G WAN   2.5G LAN 1-4   DC 12V   PWR', 24, 44, w - 48);
    }, { width: 512, height: 64, transparent: false });

    const matTopEmblem = makeCanvasDecal('mat_router_top_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AXE-16000 PRO', w * 0.5, 58, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('QUAD-STREAM BEACON', w * 0.5, 92, w - 40);
    }, {
        width: 512, height: 120, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_router_chassis) matByName.mat_router_chassis.color.set(p.chassis);
        if (matByName.mat_router_metal) matByName.mat_router_metal.color.set(p.metal);
        if (matByName.mat_router_plinth) matByName.mat_router_plinth.color.set(p.plinth);
        if (matByName.mat_router_dark_trim) matByName.mat_router_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_router_glow) {
            matByName.mat_router_glow.color.set(g);
            setDayEmissive(matByName.mat_router_glow, g, 0.35);
            setNightEmissive(matByName.mat_router_glow, g, 1.55);
        }
        if (matByName.mat_router_plaque_decal) {
            setDayEmissive(matByName.mat_router_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_router_plaque_decal, g, 1.25);
        }
        if (matByName.mat_router_oled_decal) {
            setDayEmissive(matByName.mat_router_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_router_oled_decal, g, 1.40);
        }
        if (matByName.mat_router_top_decal) {
            setDayEmissive(matByName.mat_router_top_decal, g, 0.20);
            setNightEmissive(matByName.mat_router_top_decal, g, 0.95);
        }
    });

    // 1. Showcase Plinth & Corner Feet
    const plinth = markNamedPart(makeMesh(
        'router_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthFootGeo = makeRoundedBox(0.11 * S, L.plinthFootH + 0.008 * S, 0.11 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pFoot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
            pFoot.position.set(sx * (L.plinthW * 0.41), (L.plinthFootH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.39));
            animGroup.add(pFoot);
        }
    }
    plinthFootGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'router_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.082 * S, 0.038 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('router_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Router Rubber Isolation Feet & Primary Tapered Chassis
    const rFootGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.010 * S], [0.038 * S, L.routerFootH], [0, L.routerFootH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rFoot = makeMesh(`router_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rFootGeo, matPlinth);
            rFoot.position.set(sx * (L.bodyW * 0.36), plinthTopY - 0.006 * S, sz * (L.bodyD * 0.34));
            animGroup.add(rFoot);
        }
    }
    rFootGeo.dispose();

    const chassis = markNamedPart(makeMesh(
        'router_chassis_main',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.040 * S, 3, 2.55, 0.92),
        matChassis
    ));
    chassis.position.set(0, bodyCenterY, 0);
    animGroup.add(chassis);

    const lowerSkirt = makeMesh(
        'router_lower_skirt',
        makeRoundedBox(L.bodyW * 0.94, 0.036 * S, L.bodyD * 0.92, 0.014 * S, 2, 2.5),
        matDarkTrim
    );
    lowerSkirt.position.set(0, bodyBaseY + 0.014 * S, 0);
    animGroup.add(lowerSkirt);

    // 3. Top Thermal Vent Bay, Heatsink Fins, Core Badge & Top-Down Emblem
    const ventBay = markNamedPart(makeMesh(
        'router_top_vent_bay',
        makeRecessedPanel(L.bodyW * 0.62, 0.034 * S, L.bodyD * 0.36, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
        matDarkTrim
    ));
    ventBay.position.set(0, bodyTopY - 0.012 * S, -L.bodyD * 0.14);
    animGroup.add(ventBay);

    const finGeo = makeRoundedBox(L.bodyW * 0.52, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`router_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, bodyTopY - 0.006 * S, -L.bodyD * 0.24 + i * (0.026 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const topEmblemPlate = makeMesh(
        'router_top_emblem_plate',
        makeRoundedBox(L.bodyW * 0.44, 0.016 * S, 0.095 * S, 0.005 * S, 2, 2.5),
        matMetal
    );
    topEmblemPlate.position.set(0, bodyTopY + 0.002 * S, L.bodyD * 0.19);
    animGroup.add(topEmblemPlate);
    mountSurfaceDecal('router_top_emblem_face', topEmblemPlate, matTopEmblem, [L.bodyW * 0.39, 0.076 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bodyTopY + 0.032 * S, -L.bodyD * 0.14], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('router_wifi_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 4. Front Telemetry OLED Display Bay, Glass Lens & Status Glow Strip (+Z)
    const frontBay = markNamedPart(makeMesh(
        'router_front_telemetry_bay',
        makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.52, 0.040 * S, 0.020 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }),
        matDarkTrim
    ));
    frontBay.position.set(0, bodyCenterY + 0.008 * S, L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(frontBay);

    const oledBacker = makeMesh(
        'router_oled_backer',
        makeRoundedBox(L.bodyW * 0.66, L.bodyH * 0.36, 0.014 * S, 0.004 * S, 2, 2.4),
        matPlinth
    );
    oledBacker.position.set(0, bodyCenterY + 0.008 * S, L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(oledBacker);
    mountSurfaceDecal('router_oled_screen', oledBacker, matFrontScreen, [L.bodyW * 0.62, L.bodyH * 0.32], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const frontGlass = makeMesh(
        'router_front_glass_lens',
        makeRoundedBox(L.bodyW * 0.70, L.bodyH * 0.42, 0.008 * S, 0.003 * S, 2, 2.5),
        matGlass, false
    );
    frontGlass.position.set(0, bodyCenterY + 0.008 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontGlass);

    const frontLedBar = markNamedPart(makeMesh(
        'router_front_led_strip',
        makeRoundedBox(L.bodyW * 0.54, 0.012 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matGlow, false
    ));
    frontLedBar.position.set(0, bodyBaseY + 0.028 * S, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(frontLedBar);

    // 5. Asymmetric Side Controls (+X WPS Button & USB-C, -X Cooling Intake)
    const wpsHousing = markNamedPart(makeMesh(
        'router_side_wps_bezel',
        makeRoundedBox(0.026 * S, 0.056 * S, 0.12 * S, 0.008 * S, 2, 2.5),
        matMetal
    ));
    wpsHousing.position.set(L.bodyW * 0.5 - 0.008 * S, bodyCenterY, 0.04 * S);
    const wpsButton = makeMesh('router_wps_button', makeRoundedBox(0.018 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.4), matGlow, false);
    wpsButton.position.set(L.bodyW * 0.5 + 0.004 * S, bodyCenterY, 0.072 * S);
    const usbPort = makeMesh('router_usbc_port', makeRoundedBox(0.016 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    usbPort.position.set(L.bodyW * 0.5 + 0.002 * S, bodyCenterY, 0.010 * S);
    animGroup.add(wpsHousing, wpsButton, usbPort);

    const sideIntake = makeMesh(
        'router_side_intake_louver',
        makeRecessedPanel(0.032 * S, L.bodyH * 0.44, L.bodyD * 0.46, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '-x' }),
        matDarkTrim
    );
    sideIntake.position.set(-L.bodyW * 0.5 + 0.010 * S, bodyCenterY, 0.03 * S);
    animGroup.add(sideIntake);

    // 6. Rear 10G WAN / 2.5G LAN I/O Bay (-Z Back 3/4 Polish)
    const rearBay = markNamedPart(makeMesh(
        'router_rear_io_bay',
        makeRecessedPanel(L.bodyW * 0.82, L.bodyH * 0.58, 0.040 * S, 0.020 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }),
        matDarkTrim
    ));
    rearBay.position.set(0, bodyCenterY - 0.006 * S, -L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(rearBay);

    const rearLabelBar = makeMesh(
        'router_rear_label_bar',
        makeRoundedBox(L.bodyW * 0.72, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        matPlinth
    );
    rearLabelBar.position.set(0, bodyCenterY + L.bodyH * 0.30, -L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(rearLabelBar);
    mountSurfaceDecal('router_rear_label_face', rearLabelBar, matRearLabel, [L.bodyW * 0.68, 0.024 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portOuterGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const portInnerGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const rearPortZ = -L.bodyD * 0.5 + 0.008 * S;
    const wanX = -L.bodyW * 0.28;
    const wanOuter = makeMesh('router_port_wan_10g', portOuterGeo, matGold);
    wanOuter.position.set(wanX, bodyCenterY - 0.008 * S, rearPortZ);
    const wanInner = makeMesh('router_port_wan_cavity', portInnerGeo, matPlinth);
    wanInner.position.set(wanX, bodyCenterY - 0.008 * S, rearPortZ - 0.008 * S);
    animGroup.add(wanOuter, wanInner);

    for (let i = 0; i < 4; i++) {
        const lanX = -L.bodyW * 0.14 + i * (0.068 * S);
        const lanOuter = makeMesh(`router_port_lan_${i + 1}`, portOuterGeo, matMetal);
        lanOuter.position.set(lanX, bodyCenterY - 0.008 * S, rearPortZ);
        const lanInner = makeMesh(`router_port_lan_cavity_${i + 1}`, portInnerGeo, matPlinth);
        lanInner.position.set(lanX, bodyCenterY - 0.008 * S, rearPortZ - 0.008 * S);
        animGroup.add(lanOuter, lanInner);
    }
    portOuterGeo.dispose();
    portInnerGeo.dispose();

    const dcJackGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.020 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const dcJack = makeMesh('router_dc_power_jack', dcJackGeo, matGold);
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(L.bodyW * 0.23, bodyCenterY - 0.008 * S, rearPortZ + 0.006 * S);
    const pwrSwitch = makeMesh('router_rear_pwr_button', makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
    pwrSwitch.position.set(L.bodyW * 0.31, bodyCenterY - 0.008 * S, rearPortZ);
    animGroup.add(dcJack, pwrSwitch);
    dcJackGeo.dispose();

    // 7. Articulated High-Gain Paddle Antennas (2 / 4 / 6)
    const antMounts = [];
    if (antennaCount === 2) {
        antMounts.push(
            { tag: 'l1', pos: [L.bodyW * 0.36, bodyTopY - 0.018 * S, -L.bodyD * 0.44], splayZ: -0.22, splayX: -0.10 },
            { tag: 'r1', pos: [-L.bodyW * 0.36, bodyTopY - 0.018 * S, -L.bodyD * 0.44], splayZ: 0.22, splayX: -0.10 }
        );
    } else if (antennaCount === 4) {
        antMounts.push(
            { tag: 'l1', pos: [L.bodyW * 0.22, bodyTopY - 0.018 * S, -L.bodyD * 0.46], splayZ: -0.10, splayX: -0.12 },
            { tag: 'r1', pos: [-L.bodyW * 0.22, bodyTopY - 0.018 * S, -L.bodyD * 0.46], splayZ: 0.10, splayX: -0.12 },
            { tag: 'l2', pos: [L.bodyW * 0.47, bodyTopY - 0.022 * S, -L.bodyD * 0.20], splayZ: -0.28, splayX: -0.06 },
            { tag: 'r2', pos: [-L.bodyW * 0.47, bodyTopY - 0.022 * S, -L.bodyD * 0.20], splayZ: 0.28, splayX: -0.06 }
        );
    } else {
        antMounts.push(
            { tag: 'l1', pos: [L.bodyW * 0.18, bodyTopY - 0.018 * S, -L.bodyD * 0.46], splayZ: -0.08, splayX: -0.14 },
            { tag: 'r1', pos: [-L.bodyW * 0.18, bodyTopY - 0.018 * S, -L.bodyD * 0.46], splayZ: 0.08, splayX: -0.14 },
            { tag: 'l2', pos: [L.bodyW * 0.47, bodyTopY - 0.022 * S, -L.bodyD * 0.28], splayZ: -0.24, splayX: -0.08 },
            { tag: 'r2', pos: [-L.bodyW * 0.47, bodyTopY - 0.022 * S, -L.bodyD * 0.28], splayZ: 0.24, splayX: -0.08 },
            { tag: 'l3', pos: [L.bodyW * 0.47, bodyTopY - 0.022 * S, 0.04 * S], splayZ: -0.30, splayX: 0.06 },
            { tag: 'r3', pos: [-L.bodyW * 0.47, bodyTopY - 0.022 * S, 0.04 * S], splayZ: 0.30, splayX: 0.06 }
        );
    }

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCollar * 1.15, -0.018 * S], [L.rCollar * 1.25, 0.008 * S],
        [L.rCollar * 0.92, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.044 * S, 10);
    const paddleGeo = makeRoundedBox(L.antW, L.antLen, L.antD, 0.010 * S, 2, 2.5, 0.72);
    const grooveGeo = makeRoundedBox(L.antW * 0.34, L.antLen * 0.74, L.antD + 0.006 * S, 0.004 * S, 2, 2.4, 0.78);
    const tipGeo = makeRoundedBox(L.antW * 0.68, 0.036 * S, L.antD * 0.88, 0.008 * S, 2, 2.5);

    for (const m of antMounts) {
        const collar = makeMesh(`router_sma_collar_${m.tag}`, collarGeo, matGold);
        collar.position.set(m.pos[0], m.pos[1], m.pos[2]);
        animGroup.add(collar);

        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${m.tag}_pivot`, animGroup, [m.pos[0], m.pos[1] + 0.028 * S, m.pos[2]], {
            role: 'antenna_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const antOffset = makeOffsetGroup(antPivot, `antenna_${m.tag}_offset`, { rot: [m.splayX, 0, m.splayZ] });

        const knuckle = makeMesh(`router_ant_knuckle_${m.tag}`, knuckleGeo, matMetal);
        knuckle.rotation.z = Math.PI * 0.5;
        const paddle = makeMesh(`router_ant_paddle_${m.tag}`, paddleGeo, matChassis);
        paddle.position.set(0, L.antLen * 0.5 + 0.010 * S, 0);
        const groove = makeMesh(`router_ant_groove_${m.tag}`, grooveGeo, matDarkTrim);
        groove.position.set(0, L.antLen * 0.48 + 0.010 * S, 0);
        const tip = makeMesh(`router_ant_tip_${m.tag}`, tipGeo, matMetal);
        tip.position.set(0, L.antLen + 0.020 * S, 0);
        antOffset.add(knuckle, paddle, groove, tip);
    }
    collarGeo.dispose();
    knuckleGeo.dispose();
    paddleGeo.dispose();
    grooveGeo.dispose();
    tipGeo.dispose();

    // 8. Optional Orbiting Signal Telemetry Halo
    if (hasSignalHalo) {
        const haloY = bodyTopY + L.antLen * 0.58;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, haloY, -0.06 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rHalo, 0.011 * S, 8, 36);
        const ringMesh = makeMesh('router_signal_orbit_ring', ringGeo, matGlow, false);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, 0.10);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const pkt = makeMesh(`router_signal_node_${idx + 1}`, nodeGeo, matMetal, false);
            pkt.position.set(sgn * L.rHalo, sgn * 0.045 * S, 0);
            pkt.userData.allowFloat = true;
            ringPivot.add(pkt);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, bodyTopY + L.antLen + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, bodyTopY + 0.010 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_router_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}