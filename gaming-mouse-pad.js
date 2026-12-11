// Asset: gaming_mouse_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Commercial Art Bible v1.0

export const meta = {
    id: 'gaming_mouse_pad',
    name: 'RGB Gaming Mouse Pad Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'surface_placement', 'customizable_colorway'],
    sceneTags: ['gaming', 'mousepad', 'esports', 'rgb', 'peripheral', 'tech', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    socketDescriptions: {
        label_anchor: 'Top telemetry banner and UI callout anchor above showcase pad',
        tabletop_center: 'Active tracking pad surface for mounting a gaming mouse or peripheral pickup',
        cup_slot: 'Side accessory coaster dock on the display plinth'
    },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_neon', options: ['cyber_neon', 'stealth_carbon', 'arctic_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.16, step: 0.04 },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.02 },
        hasAccessoryDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Neon Pro XL',
            values: { colorway: 'cyber_neon', accentColor: '', padWidth: 0.92, extrudeDepth: 0.18, hasAccessoryDock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tournament Pad',
            values: { colorway: 'stealth_carbon', accentColor: '', padWidth: 0.72, extrudeDepth: 0.14, hasAccessoryDock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ultrawide Esports Battlestation',
            values: { colorway: 'arctic_pro', accentColor: '', padWidth: 1.16, extrudeDepth: 0.26, hasAccessoryDock: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Overclocked RGB Night Mode',
            values: { colorway: 'cyber_neon', accentColor: '#00E5FF', padWidth: 0.96, extrudeDepth: 0.20, hasAccessoryDock: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tournament Stealth Edition',
            values: { colorway: 'stealth_carbon', accentColor: '#FF9E2C', padWidth: 1.04, extrudeDepth: 0.22, hasAccessoryDock: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'wireless_gaming_mouse',
        'mechanical_rgb_keyboard',
        'pro_esports_headset_stand',
        'curved_gaming_monitor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_neon', 'stealth_carbon', 'arctic_pro'], 'cyber_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 0.72, 1.16, 0.92);
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasAccessoryDock = options.hasAccessoryDock !== undefined ? Boolean(options.hasAccessoryDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway, accentColor, padWidth, extrudeDepth, hasAccessoryDock, nightMode, scale: S
    });

    const PALETTES = {
        cyber_neon:     { weave: '#1E2430', rubber: '#282E38', metal: '#B8C4D0', anodized: '#2F6FD6', acrylic: '#8FD3F4', glow: '#00E5FF' },
        stealth_carbon: { weave: '#22262C', rubber: '#1A1D22', metal: '#7A828E', anodized: '#3A414A', acrylic: '#DCE4EC', glow: '#FF3B6B' },
        arctic_pro:     { weave: '#DCE4EC', rubber: '#525964', metal: '#D4A24C', anodized: '#2F6FD6', acrylic: '#EEF5FB', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_neon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        padW: padWidth * S,
        padD: 0.54 * S,
        plinthW: (padWidth + 0.12) * S,
        plinthH: extrudeDepth * S,
        plinthD: 0.66 * S,
        footH: 0.032 * S,
        riserH: 0.044 * S,
        rubberH: 0.028 * S,
        clothH: 0.022 * S,
        hubW: 0.24 * S,
        hubH: 0.056 * S,
        hubD: 0.092 * S,
        wristW: (padWidth * 0.72) * S,
        wristH: 0.036 * S,
        wristD: 0.088 * S,
        hasAccessoryDock
    });

    const matWeave = makeMat('mat_pad_weave', 'cloth_accent', {
        color: pal.weave, roughness: 0.76, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAnodized = makeMat('mat_pad_anodized', 'primary_surface', {
        color: pal.anodized, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82, hdrClearcoat: 0.55
    });
    const matAcrylic = makeMat('mat_pad_acrylic', 'glass_clear', {
        color: pal.acrylic, roughness: 0.10, metalness: 0.14, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSurfaceDecal = makeCanvasDecal('mat_pad_surface_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.strokeStyle = 'rgba(184, 196, 208, 0.32)';
        ctx2d.lineWidth = 3;
        for (let gx = 64; gx < w - 48; gx += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(gx, 28);
            ctx2d.lineTo(gx, h - 28);
            ctx2d.stroke();
        }
        for (let gy = 48; gy < h - 36; gy += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(28, gy);
            ctx2d.lineTo(w - 28, gy);
            ctx2d.stroke();
        }

        const cx = w * 0.5;
        const cy = h * 0.46;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 46, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(cx - 68, cy - 3, 32, 6);
        ctx2d.fillRect(cx + 36, cy - 3, 32, 6);
        ctx2d.fillRect(cx - 3, cy - 68, 6, 32);
        ctx2d.fillRect(cx - 3, cy + 36, 6, 32);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('OP-GLIDE // 16K DPI', w - 34, h - 32, w * 0.55);
    }, {
        width: 512, height: 256, roughness: 0.62, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pad_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HYPERGLIDE RGB XL', 32, 66, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('MICRO-WEAVE · ZERO SLIP · 1000HZ', 32, 118, w - 64);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_weave) matByName.mat_pad_weave.color.set(p.weave);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_anodized) matByName.mat_pad_anodized.color.set(p.anodized);
        if (matByName.mat_pad_acrylic) matByName.mat_pad_acrylic.color.set(p.acrylic);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.38);
            setNightEmissive(matByName.mat_pad_glow, g, 1.55);
        }
        if (matByName.mat_pad_surface_decal) {
            setDayEmissive(matByName.mat_pad_surface_decal, g, 0.28);
            setNightEmissive(matByName.mat_pad_surface_decal, g, 1.25);
        }
        if (matByName.mat_pad_plaque_decal) {
            setDayEmissive(matByName.mat_pad_plaque_decal, g, 0.32);
            setNightEmissive(matByName.mat_pad_plaque_decal, g, 1.35);
        }
    });

    // 1. Primary Showcase Plinth & Anti-Slip Corner Feet
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.012 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(
                `pad_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                footGeo,
                matMetal
            );
            foot.position.set(
                sx * (L.plinthW * 0.5 - 0.08 * S),
                L.footH * 0.5,
                sz * (L.plinthD * 0.5 - 0.08 * S)
            );
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthY = L.footH - 0.008 * S + L.plinthH * 0.5;
    const plinthTopY = plinthY + L.plinthH * 0.5;
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6);
    const plinthMesh = markNamedPart(makeMesh('pad_showcase_plinth', plinthGeo, matRubber));
    plinthMesh.position.set(0, plinthY, 0);
    animGroup.add(plinthMesh);

    // Front Spec Plaque (mounted via mountOnBounds + mountSurfaceDecal to guarantee zero burial)
    const plaqueBezel = markNamedPart(
        makeMesh('pad_spec_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.096 * S, 0.038 * S, 0.010 * S, 2, 2.6)), matMetal)
    );
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('pad_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.072 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear Telemetry & Cooling Vent Panel (ensures rich BACK 3/4 view & prevents SHOWCASE_BACK_PANCAKE)
    const rearVentGeo = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.64, 0.042 * S, 0.024 * S, 0.026 * S, 0.006 * S);
    const rearVent = markNamedPart(makeMesh('pad_plinth_rear_vent', rearVentGeo, matMetal));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinthY, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearVent);

    // Side Anodized Grip Bumpers
    const sideBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.plinthH * 0.58, L.plinthD * 0.64, 0.010 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sideBumper = makeMesh(`pad_plinth_bumper_${sx > 0 ? 'l' : 'r'}`, sideBumperGeo, matAnodized);
        sideBumper.position.set(sx * (L.plinthW * 0.5 + 0.008 * S), plinthY, 0);
        animGroup.add(sideBumper);
    }
    sideBumperGeo.dispose();

    // 2. Stepped Aluminum Showcase Riser Tray
    const riserY = plinthTopY - 0.008 * S + L.riserH * 0.5;
    const riserTopY = riserY + L.riserH * 0.5;
    const riserTray = markNamedPart(
        makeMesh(
            'pad_aluminum_riser_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(L.padW + 0.036 * S, L.riserH, L.padD + 0.036 * S, 0.024 * S, 3, 2.6)),
            matAnodized
        )
    );
    riserTray.position.set(0, riserY, 0);
    animGroup.add(riserTray);

    // 3. High-Density Anti-Slip Rubber Base Slab & Micro-Weave Speed Cloth Pad
    const rubberY = riserTopY - 0.006 * S + L.rubberH * 0.5;
    const rubberTopY = rubberY + L.rubberH * 0.5;
    const rubberSlab = markNamedPart(
        makeMesh('pad_rubber_grip_base', makeRoundedBox(L.padW, L.rubberH, L.padD, 0.020 * S, 3, 2.5), matRubber)
    );
    rubberSlab.position.set(0, rubberY, 0);
    animGroup.add(rubberSlab);

    const clothY = rubberTopY - 0.004 * S + L.clothH * 0.5;
    const clothTopY = clothY + L.clothH * 0.5;
    const clothPad = markNamedPart(
        makeMesh('pad_micro_weave_surface', makeRoundedBox(L.padW - 0.016 * S, L.clothH, L.padD - 0.016 * S, 0.016 * S, 3, 2.6), matWeave)
    );
    clothPad.position.set(0, clothY, 0);
    animGroup.add(clothPad);

    // Top Graphic & Telemetry Target Decal
    mountSurfaceDecal(
        'pad_top_telemetry_graphic',
        clothPad,
        matSurfaceDecal,
        [(L.padW - 0.08 * S), (L.padD - 0.14 * S)],
        {
            face: '+y',
            offsetUV: [0, 0.02 * S],
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        }
    );

    // 4. 360-Degree Continuous RGB Fiber-Optic Light Pipe & Acrylic Diffuser Collar
    const hw = L.padW * 0.5 + 0.003 * S;
    const hd = L.padD * 0.5 + 0.003 * S;
    const cOff = 0.032 * S;
    const rgbLoopPts = [
        [-hw + cOff, rubberTopY, hd],
        [hw - cOff, rubberTopY, hd],
        [hw, rubberTopY, hd - cOff],
        [hw, rubberTopY, -hd + cOff],
        [hw - cOff, rubberTopY, -hd],
        [-hw + cOff, rubberTopY, -hd],
        [-hw, rubberTopY, -hd + cOff],
        [-hw, rubberTopY, hd - cOff]
    ];
    const rgbPipeGeo = makeTaperedTube(rgbLoopPts, 0.0085 * S, 40, 8, { closed: true, profile: 'round' });
    const rgbPipeMesh = markNamedPart(makeMesh('pad_rgb_light_pipe', rgbPipeGeo, matGlow, false));
    animGroup.add(rgbPipeMesh);

    // Corner Stitch Clamps & Acrylic Light Diffusers (Chunky 1.5x Vinyl Hardware)
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.044 * S, 0.008 * S, 2, 2.5));
    const lensGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.028 * S, 0.006 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.padW * 0.5 - 0.012 * S);
            const cz = sz * (L.padD * 0.5 - 0.012 * S);
            const clip = makeMesh(`pad_corner_clip_${tag}`, clipGeo, matMetal);
            clip.position.set(cx, rubberTopY + 0.004 * S, cz);
            const lens = makeMesh(`pad_corner_diffuser_${tag}`, lensGeo, matAcrylic);
            lens.position.set(cx + sx * 0.005 * S, rubberTopY + 0.006 * S, cz + sz * 0.005 * S);
            animGroup.add(clip, lens);
        }
    }
    clipGeo.dispose();
    lensGeo.dispose();

    // 5. Rear-Top RGB Controller Hub, Tactile Mode Buttons, Rotary Dial & Energy Core Gem
    const hubZ = -L.padD * 0.5 + L.hubD * 0.35;
    const hubY = clothTopY - 0.008 * S + L.hubH * 0.5;
    const hubTopY = hubY + L.hubH * 0.5;
    const ctrlHub = markNamedPart(
        makeMesh('pad_controller_hub', bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.014 * S, 2, 2.6)), matMetal)
    );
    ctrlHub.position.set(0, hubY, hubZ);
    animGroup.add(ctrlHub);

    const hubBay = makeMesh(
        'pad_controller_bay',
        makeRecessedPanel(L.hubW * 0.82, 0.024 * S, L.hubD * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
        matRubber
    );
    hubBay.position.set(0, hubTopY - 0.006 * S, hubZ);
    animGroup.add(hubBay);

    // Tactile DPI / Lighting Mode Buttons
    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.5));
    const btnMode = makeMesh('pad_hub_btn_mode', btnGeo, matAnodized);
    btnMode.position.set(-0.062 * S, hubTopY + 0.004 * S, hubZ + 0.008 * S);
    const btnBrightness = makeMesh('pad_hub_btn_brightness', btnGeo, matGlow, false);
    btnBrightness.position.set(0.062 * S, hubTopY + 0.004 * S, hubZ + 0.008 * S);
    animGroup.add(btnMode, btnBrightness);
    btnGeo.dispose();

    // Braided USB-C Power Strain-Relief Boot & Cord Exiting -Z
    const bootMesh = makeMesh(
        'pad_usb_strain_boot',
        bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.5)),
        matRubber
    );
    bootMesh.position.set(0, hubY - 0.004 * S, hubZ - L.hubD * 0.5 - 0.014 * S);
    animGroup.add(bootMesh);

    const cordPts = [
        [0, hubY - 0.004 * S, hubZ - L.hubD * 0.5 - 0.028 * S],
        [0, plinthY + 0.02 * S, -L.plinthD * 0.5 - 0.018 * S],
        [0, L.footH + 0.018 * S, -L.plinthD * 0.5 + 0.02 * S]
    ];
    const cordMesh = makeMesh(
        'pad_braided_usb_cable',
        makeTaperedTube(cordPts, [0.011 * S, 0.010 * S, 0.011 * S], 14, 8),
        matWeave
    );
    animGroup.add(cordMesh);

    // Floating Power & Telemetry Energy Core (`core_pivot`) above Controller Hub
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, hubTopY + 0.068 * S, hubZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'pad_telemetry_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))),
        matGlow,
        false
    );
    corePivot.add(coreGem);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, hubTopY + 0.068 * S, hubZ], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloRingGeo = new THREE.TorusGeometry(0.068 * S, 0.0065 * S, 8, 24);
    const haloRing = makeMesh('pad_telemetry_orbit_ring', haloRingGeo, matAcrylic);
    haloRing.rotation.set(0.38, 0, 0.22);
    ringPivot.add(haloRing);
    haloRingGeo.dispose();

    // 6. Ergonomic Memory-Foam Front Wrist Rest Cushion (+Z)
    const wristZ = L.padD * 0.5 - L.wristD * 0.5 - 0.018 * S;
    const wristY = clothTopY - 0.006 * S + L.wristH * 0.5;
    const wristCushion = markNamedPart(
        makeMesh(
            'pad_wrist_rest_cushion',
            makeRoundedBox(L.wristW, L.wristH, L.wristD, 0.016 * S, 3, 2.2),
            matRubber
        )
    );
    wristCushion.position.set(0, wristY, wristZ);
    animGroup.add(wristCushion);

    const wristBadge = makeMesh(
        'pad_wrist_metal_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.6)),
        matMetal
    );
    wristBadge.position.set(0, wristY + L.wristH * 0.5 - 0.003 * S, wristZ + L.wristD * 0.22);
    animGroup.add(wristBadge);

    // 7. Structure Knob: Detachable Magnetic Mouse Bungee Arm & Qi Coaster Dock (`hasAccessoryDock`)
    if (L.hasAccessoryDock) {
        const bungeeX = -L.padW * 0.32;
        const bungeeZ = hubZ + 0.006 * S;
        const bungeeBase = markNamedPart(
            makeMesh(
                'pad_bungee_dock_base',
                bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.5)),
                matAnodized
            )
        );
        bungeeBase.position.set(bungeeX, clothTopY + 0.010 * S, bungeeZ);
        animGroup.add(bungeeBase);

        makeStrutBetween(
            'pad_bungee_spring_arm',
            [bungeeX, clothTopY + 0.022 * S, bungeeZ],
            [bungeeX + 0.035 * S, clothTopY + 0.145 * S, bungeeZ + 0.085 * S],
            [0.012 * S, 0.007 * S],
            matMetal,
            { parent: animGroup, embed: 0.012 * S }
        );

        const bungeeClip = makeMesh(
            'pad_bungee_cable_guide',
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.036 * S, 0.007 * S, 2, 2.5)),
            matGlow,
            false
        );
        bungeeClip.position.set(bungeeX + 0.035 * S, clothTopY + 0.145 * S, bungeeZ + 0.085 * S);
        animGroup.add(bungeeClip);

        const qiX = L.padW * 0.34;
        const qiZ = -L.padD * 0.22;
        const qiRing = markNamedPart(
            makeMesh(
                'pad_qi_charging_coaster',
                makeRecessedPanel(0.13 * S, 0.016 * S, 0.13 * S, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
                matMetal
            )
        );
        qiRing.position.set(qiX, clothTopY + 0.003 * S, qiZ);
        const qiCore = makeMesh(
            'pad_qi_charging_core',
            makeRoundedBox(0.048 * S, 0.010 * S, 0.048 * S, 0.004 * S, 2, 2.5),
            matGlow,
            false
        );
        qiCore.position.set(qiX, clothTopY + 0.004 * S, qiZ);
        animGroup.add(qiRing, qiCore);
    }

    // 8. Hardware Interface Contracts: Standard Sockets & Physics Colliders
    addSocket('label_anchor', animGroup, [0, hubTopY + 0.20 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('tabletop_center', animGroup, [0, clothTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', animGroup, [L.padW * 0.34, clothTopY + 0.006 * S, -L.padD * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, {
        name: 'col_gaming_mouse_pad_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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