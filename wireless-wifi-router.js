// Asset: wireless_wifi_router | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: Tri-band Wi-Fi 7 chassis, articulated paddle antennas, rear 10G/LAN I/O bay, recessed LED visor, optional showcase plinth

export const meta = {
    id: 'wireless_wifi_router',
    name: 'Wireless Wi-Fi 7 Router',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'network_router'],
    sceneTags: ['wifi', 'router', 'wireless', 'electronics', 'ecommerce', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'arctic_minimal', 'cyber_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antennaCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        antennaTilt: { type: 'number', group: 'proportion', default: 0.22, min: 0.0, max: 0.55, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Quad-Antenna', values: { colorway: 'obsidian_stealth', accentColor: '', antennaCount: 4, antennaTilt: 0.22, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Compact Dual', values: { colorway: 'arctic_minimal', accentColor: '', antennaCount: 2, antennaTilt: 0.05, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titanium 6-Antenna Pro', values: { colorway: 'cyber_titanium', accentColor: '', antennaCount: 6, antennaTilt: 0.40, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Pulse', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', antennaCount: 4, antennaTilt: 0.30, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Desk 6-Array', values: { colorway: 'arctic_minimal', accentColor: '#FF9E2C', antennaCount: 6, antennaTilt: 0.15, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mesh_wifi_node', 'gaming_mechanical_keyboard', 'smart_home_hub', 'usb_c_docking_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'arctic_minimal', 'cyber_titanium'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawAnt = clampInt(options.antennaCount, 2, 6, 4);
    const antennaCount = rawAnt % 2 === 0 ? rawAnt : (rawAnt < 4 ? 2 : 6);
    const antennaTilt = clamp(options.antennaTilt, 0.0, 0.55, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, antennaCount, antennaTilt, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_stealth: { body: '#2C313A', trim: '#1B1F26', metal: '#7E8A9A', plinth: '#232730', glow: '#00E5FF', gold: '#D4A24C' },
        arctic_minimal: { body: '#E6ECF2', trim: '#39414C', metal: '#B8C4D0', plinth: '#2B313B', glow: '#2F6FD6', gold: '#D4A24C' },
        cyber_titanium: { body: '#4A5360', trim: '#222730', metal: '#A5B2C2', plinth: '#20242C', glow: '#FF9E2C', gold: '#E0B25A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.12 * S : 0;
    const footHVal = 0.024 * S;
    const lowerHVal = 0.085 * S;
    const upperHVal = 0.098 * S;
    const bodyBaseYVal = plinthHVal + footHVal;
    const lowerCenterYVal = bodyBaseYVal + lowerHVal * 0.5;
    const waistYVal = bodyBaseYVal + lowerHVal;
    const upperCenterYVal = waistYVal + upperHVal * 0.5 - 0.008 * S;
    const topDeckYVal = upperCenterYVal + upperHVal * 0.5;

    const L = strictLayout({
        S,
        plinthW: 1.08 * S,
        plinthH: plinthHVal,
        plinthD: 0.72 * S,
        bodyW: 0.92 * S,
        bodyD: 0.56 * S,
        footH: footHVal,
        lowerH: lowerHVal,
        upperH: upperHVal,
        bodyBaseY: bodyBaseYVal,
        lowerCenterY: lowerCenterYVal,
        waistY: waistYVal,
        upperCenterY: upperCenterYVal,
        topDeckY: topDeckYVal,
        antLen: 0.56 * S,
        antW: 0.068 * S,
        antThick: 0.024 * S
    });

    const matBody = makeMat('mat_router_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.12,
        hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_router_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_router_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGold = makeMat('mat_router_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_router_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_router_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_router_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_router_body) matByName.mat_router_body.color.set(p.body);
        if (matByName.mat_router_trim) matByName.mat_router_trim.color.set(p.trim);
        if (matByName.mat_router_metal) matByName.mat_router_metal.color.set(p.metal);
        if (matByName.mat_router_plinth) matByName.mat_router_plinth.color.set(p.plinth);
        if (matByName.mat_router_glow) {
            matByName.mat_router_glow.color.set(g);
            setDayEmissive(matByName.mat_router_glow, g, 0.38);
            setNightEmissive(matByName.mat_router_glow, g, 1.55);
        }
    });

    // 1. Optional Showcase Plinth & Telemetry Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'router_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'router_plinth_rim',
            makeRoundedBox(L.plinthW * 0.96, 0.018 * S, L.plinthD * 0.94, 0.008 * S, 2, 2.55),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const pFootGeo = makeRoundedBox(0.10 * S, 0.020 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`router_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.42), 0.010 * S, sz * (L.plinthD * 0.38));
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'router_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_router_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.fillText('WI-FI 7 · AXE-10G', 34, 68, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('TRI-BAND 6GHz MESH ROUTER', 34, 118, w - 68);
        }, {
            width: 512, height: 150, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('router_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Router Rubberized Anti-Slip Feet & Primary Sculpted Chassis
    const rFootGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.09 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`router_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rFootGeo, matTrim);
            foot.position.set(sx * (L.bodyW * 0.36), L.plinthH + L.footH * 0.5, sz * (L.bodyD * 0.34));
            animGroup.add(foot);
        }
    }
    rFootGeo.dispose();

    const lowerHull = markNamedPart(makeMesh(
        'router_lower_hull',
        makeRoundedBox(L.bodyW * 0.92, L.lowerH, L.bodyD * 0.90, 0.030 * S, {
            segments: 3, smoothness: 2.55, taper: 1.06, taperAnchor: 'bottom'
        }),
        matTrim
    ));
    lowerHull.position.set(0, L.lowerCenterY, 0);
    animGroup.add(lowerHull);

    const waistBand = markNamedPart(makeMesh(
        'router_waist_band',
        makeRoundedBox(L.bodyW * 0.985, 0.026 * S, L.bodyD * 0.965, 0.012 * S, 2, 2.6),
        matMetal
    ));
    waistBand.position.set(0, L.waistY, 0);
    animGroup.add(waistBand);

    const upperHull = markNamedPart(makeMesh(
        'router_upper_hull',
        makeRoundedBox(L.bodyW, L.upperH, L.bodyD, 0.042 * S, {
            segments: 3, smoothness: 2.6, taper: 0.93, taperAnchor: 'bottom'
        }),
        matBody
    ));
    upperHull.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperHull);

    // 3. Top-Down Thermal Louvers, Central Spine & Floating Signal Core
    const topSpine = markNamedPart(makeMesh(
        'router_top_spine',
        makeRoundedBox(0.24 * S, 0.022 * S, L.bodyD * 0.76, 0.010 * S, 2, 2.55),
        matMetal
    ));
    topSpine.position.set(0, L.topDeckY + 0.005 * S, 0);
    animGroup.add(topSpine);

    const matTopBadge = makeCanvasDecal('mat_router_top_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.70, 56, Math.PI * 1.2, Math.PI * 1.8);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.70, 92, Math.PI * 1.2, Math.PI * 1.8);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WI-FI 7', w * 0.5, h * 0.88, w - 32);
    }, {
        width: 256, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('router_top_badge_decal', topSpine, matTopBadge, [0.16 * S, 0.16 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.09 * S], parent: animGroup
    });

    const coreSocketRing = makeMesh(
        'router_core_bezel',
        makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S],
            [0.044 * S, 0.018 * S], [0, 0.018 * S]
        ], 18),
        matTrim
    );
    coreSocketRing.position.set(0, L.topDeckY + 0.012 * S, -0.075 * S);
    animGroup.add(coreSocketRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topDeckY + 0.046 * S, -0.075 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    corePivot.add(makeMesh(
        'router_signal_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
        matGlow,
        false
    ));

    const louverGeo = makeRoundedBox(0.21 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventBay = makeMesh(
            `router_top_vent_${tag}`,
            makeRecessedPanel(0.24 * S, 0.026 * S, L.bodyD * 0.64, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
            matTrim
        );
        ventBay.position.set(sx * (L.bodyW * 0.28), L.topDeckY - 0.004 * S, 0);
        animGroup.add(ventBay);

        for (let i = 0; i < 4; i++) {
            const lz = (-0.115 + i * 0.076) * S;
            const fin = makeMesh(`router_louver_${tag}_${i + 1}`, louverGeo, matMetal);
            fin.position.set(sx * (L.bodyW * 0.28), L.topDeckY + 0.004 * S, lz);
            animGroup.add(fin);
        }
    }
    louverGeo.dispose();

    // 4. Front Face (+Z) Recessed Telemetry Visor, Status LEDs & WPS Button
    const frontBay = markNamedPart(makeMesh(
        'router_front_visor_bay',
        makeRecessedPanel(L.bodyW * 0.64, 0.062 * S, 0.036 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    ));
    frontBay.position.set(-0.04 * S, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(frontBay);

    const ledNames = ['pwr', 'wan', '24g', '5g', '6g'];
    const ledBezelGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    const ledPipGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.5);
    for (let i = 0; i < ledNames.length; i++) {
        const lx = (-0.24 + i * 0.10) * S;
        const bezel = makeMesh(`router_led_bezel_${ledNames[i]}`, ledBezelGeo, matMetal);
        bezel.position.set(lx, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 - 0.005 * S);
        const pip = makeMesh(`router_led_${ledNames[i]}`, ledPipGeo, matGlow, false);
        pip.position.set(lx, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 + 0.001 * S);
        animGroup.add(bezel, pip);
    }
    ledBezelGeo.dispose();
    ledPipGeo.dispose();

    const frontLens = markNamedPart(makeMesh(
        'router_front_glass_lens',
        makeRoundedBox(L.bodyW * 0.60, 0.046 * S, 0.010 * S, 0.004 * S, 2, 2.5),
        matGlass,
        false
    ));
    frontLens.position.set(-0.04 * S, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(frontLens);

    // Asymmetric Front-Right WPS Tactile Button
    const wpsCollar = makeMesh(
        'router_wps_collar',
        makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 14),
        matMetal
    );
    wpsCollar.rotation.x = Math.PI * 0.5;
    wpsCollar.position.set(L.bodyW * 0.37, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 - 0.008 * S);
    const wpsBtn = markNamedPart(makeMesh(
        'router_wps_button',
        makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.010 * S, 0.020 * S], [0, 0.020 * S]], 14),
        matGlow,
        false
    ));
    wpsBtn.rotation.x = Math.PI * 0.5;
    wpsBtn.position.set(L.bodyW * 0.37, L.upperCenterY - 0.004 * S, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(wpsCollar, wpsBtn);

    // Side Intake Vents (+X / -X using native upAxis)
    for (const sx of [-1, 1]) {
        const sideVent = makeMesh(
            `router_side_vent_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.032 * S, 0.056 * S, L.bodyD * 0.58, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideVent.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.upperCenterY - 0.004 * S, 0);
        animGroup.add(sideVent);
    }

    // 5. Rear Face (-Z) Recessed I/O Port Bay (10G WAN + 4x LAN + USB + DC Power + Switch)
    const rearBay = markNamedPart(makeMesh(
        'router_rear_io_bay',
        makeRecessedPanel(L.bodyW * 0.78, 0.072 * S, 0.036 * S, 0.014 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(rearBay);

    const rj45ShroudGeo = makeRoundedBox(0.052 * S, 0.040 * S, 0.022 * S, 0.005 * S, 2, 2.5);
    const rj45HoleGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    const rj45PinGeo = makeRoundedBox(0.028 * S, 0.006 * S, 0.010 * S, 0.002 * S, 2, 2.4);

    // 10G WAN Port (gold-rimmed) + 4x LAN Ports
    for (let i = 0; i < 5; i++) {
        const px = (-0.28 + i * 0.082) * S;
        const pName = i === 0 ? 'wan_10g' : `lan_${i}`;
        const shroud = makeMesh(`router_port_${pName}`, rj45ShroudGeo, i === 0 ? matGold : matMetal);
        shroud.position.set(px, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.008 * S);
        const hole = makeMesh(`router_port_cavity_${pName}`, rj45HoleGeo, matPlinth);
        hole.position.set(px, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.001 * S);
        const pins = makeMesh(`router_port_pins_${pName}`, rj45PinGeo, matGold);
        pins.position.set(px, L.lowerCenterY + 0.028 * S, -L.bodyD * 0.5 + 0.002 * S);
        animGroup.add(shroud, hole, pins);
    }
    rj45ShroudGeo.dispose();
    rj45HoleGeo.dispose();
    rj45PinGeo.dispose();

    const usbPort = makeMesh('router_port_usb', makeRoundedBox(0.048 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.5), matMetal);
    usbPort.position.set(0.145 * S, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.008 * S);
    const dcJack = makeMesh(
        'router_port_dc',
        makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 14),
        matGold
    );
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(0.235 * S, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.014 * S);
    const pwrSwitch = makeMesh('router_pwr_switch', makeRoundedBox(0.036 * S, 0.036 * S, 0.026 * S, 0.005 * S, 2, 2.5), matBody);
    pwrSwitch.position.set(0.305 * S, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(usbPort, dcJack, pwrSwitch);

    // 6. Articulated External Paddle Antennas (2, 4, or 6)
    const antBladePts = [
        [-L.antW * 0.34, 0],
        [L.antW * 0.34, 0],
        [L.antW * 0.50, L.antLen * 0.22],
        [L.antW * 0.44, L.antLen * 0.88],
        [L.antW * 0.24, L.antLen],
        [-L.antW * 0.24, L.antLen],
        [-L.antW * 0.44, L.antLen * 0.88],
        [-L.antW * 0.50, L.antLen * 0.22]
    ];
    const antBladeGeo = makeBeveledExtrude(antBladePts, L.antThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const antCollarGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.024 * S],
        [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const antKnuckleGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.5);
    const antStripeGeo = makeRoundedBox(L.antW * 0.24, L.antLen * 0.62, L.antThick + 0.006 * S, 0.004 * S, 2, 2.5);
    const antCapGeo = makeRoundedBox(L.antW * 0.52, 0.022 * S, L.antThick + 0.005 * S, 0.005 * S, 2, 2.5);

    const antAnchors = [];
    if (antennaCount === 2) {
        antAnchors.push(
            { name: 'l1', pos: [L.bodyW * 0.38, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: -antennaTilt, pitch: -antennaTilt * 0.55 },
            { name: 'r1', pos: [-L.bodyW * 0.38, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: antennaTilt, pitch: -antennaTilt * 0.55 }
        );
    } else if (antennaCount === 4) {
        antAnchors.push(
            { name: 'l1', pos: [L.bodyW * 0.44, L.waistY + 0.014 * S, -L.bodyD * 0.36], roll: -antennaTilt * 1.15, pitch: -antennaTilt * 0.40 },
            { name: 'l2', pos: [L.bodyW * 0.16, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: -antennaTilt * 0.35, pitch: -antennaTilt * 0.65 },
            { name: 'r2', pos: [-L.bodyW * 0.16, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: antennaTilt * 0.35, pitch: -antennaTilt * 0.65 },
            { name: 'r1', pos: [-L.bodyW * 0.44, L.waistY + 0.014 * S, -L.bodyD * 0.36], roll: antennaTilt * 1.15, pitch: -antennaTilt * 0.40 }
        );
    } else {
        antAnchors.push(
            { name: 'l1', pos: [L.bodyW * 0.48, L.waistY + 0.014 * S, -L.bodyD * 0.12], roll: -antennaTilt * 1.25, pitch: -antennaTilt * 0.25 },
            { name: 'l2', pos: [L.bodyW * 0.42, L.waistY + 0.014 * S, -L.bodyD * 0.46], roll: -antennaTilt * 0.85, pitch: -antennaTilt * 0.55 },
            { name: 'l3', pos: [L.bodyW * 0.14, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: -antennaTilt * 0.25, pitch: -antennaTilt * 0.70 },
            { name: 'r3', pos: [-L.bodyW * 0.14, L.waistY + 0.014 * S, -L.bodyD * 0.48], roll: antennaTilt * 0.25, pitch: -antennaTilt * 0.70 },
            { name: 'r2', pos: [-L.bodyW * 0.42, L.waistY + 0.014 * S, -L.bodyD * 0.46], roll: antennaTilt * 0.85, pitch: -antennaTilt * 0.55 },
            { name: 'r1', pos: [-L.bodyW * 0.48, L.waistY + 0.014 * S, -L.bodyD * 0.12], roll: antennaTilt * 1.25, pitch: -antennaTilt * 0.25 }
        );
    }

    for (let i = 0; i < antAnchors.length; i++) {
        const cfg = antAnchors[i];
        const mountBase = makeMesh(`router_ant_mount_${cfg.name}`, antKnuckleGeo, matMetal);
        mountBase.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        animGroup.add(mountBase);

        const antPivot = mountPivotAtLocal(`antenna_${cfg.name}_pivot`, animGroup, [cfg.pos[0], cfg.pos[1] + 0.016 * S, cfg.pos[2]], {
            role: 'antenna_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-90, 20], z: [-45, 45] }
        });
        if (i < 2) markNamedPart(antPivot);

        const antOffset = makeOffsetGroup(antPivot, `antenna_${cfg.name}_offset`, { rot: [cfg.pitch, 0, cfg.roll] });
        const collar = makeMesh(`router_ant_collar_${cfg.name}`, antCollarGeo, matGold);
        collar.position.set(0, -0.008 * S, 0);
        const blade = makeMesh(`router_ant_blade_${cfg.name}`, antBladeGeo, matBody);
        blade.position.set(0, 0.032 * S, 0);
        const stripe = makeMesh(`router_ant_stripe_${cfg.name}`, antStripeGeo, matTrim);
        stripe.position.set(0, 0.032 * S + L.antLen * 0.50, 0);
        const cap = makeMesh(`router_ant_cap_${cfg.name}`, antCapGeo, matMetal);
        cap.position.set(0, 0.032 * S + L.antLen - 0.014 * S, 0);

        antOffset.add(collar, blade, stripe, cap);
    }
    antBladeGeo.dispose();
    antCollarGeo.dispose();
    antKnuckleGeo.dispose();
    antStripeGeo.dispose();
    antCapGeo.dispose();

    // 7. Sockets & Analytical Colliders
    const labelY = L.waistY + L.antLen * Math.cos(antennaTilt) + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('power_port', animGroup, [0.235 * S, L.lowerCenterY + 0.020 * S, -L.bodyD * 0.5 - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_router_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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