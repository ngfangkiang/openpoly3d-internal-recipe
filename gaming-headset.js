// Asset: gaming_headset | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'gaming_headset',
    name: 'Pro Gaming Headset Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'articulated_mic'],
    sceneTags: ['gaming', 'headset', 'audio', 'ecommerce', 'esports', 'electronics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_carbon', options: ['cyber_carbon', 'arctic_frost', 'phantom_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.04 },
        hasBoomMic: { type: 'boolean', group: 'structure', default: true },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Carbon Pro', values: { colorway: 'cyber_carbon', accentColor: '', cupDepth: 0.22, hasBoomMic: true, hasStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Slim Studio', values: { colorway: 'arctic_frost', accentColor: '', cupDepth: 0.16, hasBoomMic: false, hasStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Phantom Gold Collector', values: { colorway: 'phantom_gold', accentColor: '', cupDepth: 0.28, hasBoomMic: true, hasStand: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Esports RGB', values: { colorway: 'cyber_carbon', accentColor: '#00E5FF', cupDepth: 0.24, hasBoomMic: true, hasStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Wireless Stand', values: { colorway: 'arctic_frost', accentColor: '#FF3B6B', cupDepth: 0.22, hasBoomMic: false, hasStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mechanical_gaming_keyboard', 'ergonomic_gaming_mouse', 'studio_condenser_mic', 'curved_gaming_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_carbon', 'arctic_frost', 'phantom_gold'], 'cyber_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupDepth = clamp(options.cupDepth, 0.16, 0.28, 0.22);
    const hasBoomMic = options.hasBoomMic !== undefined ? Boolean(options.hasBoomMic) : true;
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupDepth, hasBoomMic, hasStand, nightMode, scale: S });

    const PALETTES = {
        cyber_carbon: { shell: '#2B313B', metal: '#8F9AA8', leather: '#232730', plinth: '#1E222A', fabric: '#171A20', glow: '#00E5FF' },
        arctic_frost: { shell: '#E7EDF4', metal: '#B8C4D0', leather: '#D2DAE4', plinth: '#2A313C', fabric: '#39414E', glow: '#2F6FD6' },
        phantom_gold: { shell: '#262428', metal: '#D4A24C', leather: '#332924', plinth: '#201D1E', fabric: '#1B1819', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hasStand,
        hasBoomMic,
        plinthW: 0.64 * S,
        plinthH: 0.11 * S,
        plinthD: 0.56 * S,
        cupY: (hasStand ? 0.45 : 0.34) * S,
        cupHalfX: 0.34 * S,
        cupH: 0.40 * S,
        cupZ: 0.33 * S,
        cupThick: cupDepth * S,
        padThick: 0.068 * S,
        archTopY: (hasStand ? 0.45 : 0.34) * S + 0.53 * S,
        archSpanX: 0.385 * S,
        archBaseY: (hasStand ? 0.45 : 0.34) * S + 0.19 * S,
        rBand: 0.074 * S,
        rCushion: 0.062 * S,
        standColZ: -0.18 * S,
        cradleY: (hasStand ? 0.45 : 0.34) * S + 0.478 * S
    });

    const matShell = makeMat('mat_headset_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.08,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.18,
        microTexture: true, microKind: 'carbon_weave', normalScale: 0.42
    });
    const matMetal = makeMat('mat_headset_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_headset_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'leather', normalScale: 0.55
    });
    const matPlinth = makeMat('mat_headset_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matFabric = makeMat('mat_headset_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
    });
    const matKnurl = makeMat('mat_headset_knurl', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.85,
        microTexture: true, microKind: 'knurled_grip', normalScale: 0.65
    });
    const matGlass = makeMat('mat_headset_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_headset_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_headset_shell) matByName.mat_headset_shell.color.set(p.shell);
        if (matByName.mat_headset_metal) matByName.mat_headset_metal.color.set(p.metal);
        if (matByName.mat_headset_knurl) matByName.mat_headset_knurl.color.set(p.metal);
        if (matByName.mat_headset_leather) matByName.mat_headset_leather.color.set(p.leather);
        if (matByName.mat_headset_plinth) matByName.mat_headset_plinth.color.set(p.plinth);
        if (matByName.mat_headset_fabric) matByName.mat_headset_fabric.color.set(p.fabric);
        if (matByName.mat_headset_glow) {
            matByName.mat_headset_glow.color.set(g);
            setDayEmissive(matByName.mat_headset_glow, g, 0.42);
            setNightEmissive(matByName.mat_headset_glow, g, 1.55);
        }
    });

    const matSideBadge = makeCanvasDecal('mat_headset_side_badge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 86, cy + 12);
        ctx2d.lineTo(cx - 42, cy - 52);
        ctx2d.lineTo(cx, cy + 28);
        ctx2d.lineTo(cx + 46, cy - 42);
        ctx2d.lineTo(cx + 88, cy + 12);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PULSE-X', cx, cy + 92, w * 0.68);
    }, {
        size: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    // ---- 1. Headband Arch, Top Crest Spine & Inner Memory-Foam Cushion ----
    const archPts = [];
    const archSamples = 17;
    const archRx = L.archSpanX;
    const archRy = L.archTopY - L.archBaseY;
    for (let i = 0; i < archSamples; i++) {
        const u = i / (archSamples - 1);
        const theta = Math.PI * (1 - u);
        const x = Math.cos(theta) * archRx;
        const y = L.archBaseY + Math.pow(Math.sin(theta), 0.88) * archRy;
        archPts.push([x, y, 0]);
    }

    const headbandArch = markNamedPart(makeMesh(
        'headset_headband_arch',
        makeTaperedTube(archPts, L.rBand, 28, 12, {
            profile: 'strap', aspect: 0.28, widthHint: [0, 0, 1], capEnds: true
        }),
        matShell
    ));
    animGroup.add(headbandArch);

    const crestPts = [];
    for (let i = 3; i <= archSamples - 4; i++) {
        const p = archPts[i];
        crestPts.push([p[0] * 1.022, p[1] + 0.017 * S, 0]);
    }
    const headbandCrest = makeMesh(
        'headset_headband_crest',
        makeTaperedTube(crestPts, 0.032 * S, 18, 8, {
            profile: 'strap', aspect: 0.26, widthHint: [0, 0, 1], capEnds: true
        }),
        matMetal
    );
    animGroup.add(headbandCrest);

    const cushionPts = [];
    for (let i = 3; i <= archSamples - 4; i++) {
        const p = archPts[i];
        cushionPts.push([p[0] * 0.925, p[1] - 0.028 * S, 0]);
    }
    const headbandCushion = markNamedPart(makeMesh(
        'headset_headband_cushion',
        makeTaperedTube(cushionPts, L.rCushion, 20, 10, {
            profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1], capEnds: true
        }),
        matLeather
    ));
    animGroup.add(headbandCushion);

    const clampGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.155 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const clampMesh = makeMesh(`headset_band_clamp_${side}`, clampGeo, matMetal);
        clampMesh.position.set(sgn * (L.archSpanX * 0.87), L.archBaseY + archRy * 0.56, 0);
        clampMesh.rotation.z = -sgn * 0.82;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // ---- 2. Symmetrical Yoke Sliders, Swivel Forks & Multi-Layer Earcups ----
    const cupShellPairs = [
        [0, 0.0],
        [0.145 * S, 0.0],
        [0.162 * S, 0.025 * S],
        [0.164 * S, L.cupThick * 0.56],
        [0.148 * S, L.cupThick * 0.86],
        [0.118 * S, L.cupThick * 0.98],
        [0, L.cupThick]
    ];
    const cupShellGeo = makeLatheProfile(cupShellPairs, 22, [1.0, 1.0, 1.22], 32);
    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    const gimbalCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.024 * S, 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cupX = sgn * L.cupHalfX;
        const cupInnerX = cupX - sgn * (L.cupThick * 0.5);
        const cupOuterX = cupX + sgn * (L.cupThick * 0.5);

        // Slider sleeve & adjuster block
        const sliderBlock = markNamedPart(makeMesh(
            `headset_slider_${side}`,
            makeRoundedBox(0.052 * S, 0.115 * S, 0.125 * S, 0.014 * S, 2, roleProfile.smoothness),
            matPlinth
        ));
        sliderBlock.position.set(sgn * (L.archSpanX - 0.004 * S), L.archBaseY - 0.025 * S, 0);
        animGroup.add(sliderBlock);

        const sliderRail = makeMesh(
            `headset_slider_rail_${side}`,
            makeRoundedBox(0.022 * S, 0.12 * S, 0.072 * S, 0.006 * S, 2, 2.5),
            matMetal
        );
        sliderRail.position.set(sgn * (L.archSpanX - 0.004 * S), L.archBaseY - 0.095 * S, 0);
        animGroup.add(sliderRail);

        for (const sz of [-1, 1]) {
            const rv = makeMesh(`headset_slider_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rv.rotation.z = Math.PI * 0.5;
            rv.position.set(sgn * (L.archSpanX + 0.022 * S), L.archBaseY - 0.025 * S, sz * 0.036 * S);
            animGroup.add(rv);

            // Yoke fork arm connecting slider rail to front/rear earcup gimbal boss
            const yokeStart = [sgn * (L.archSpanX - 0.004 * S), L.archBaseY - 0.135 * S, sz * 0.024 * S];
            const yokeMid = [cupOuterX + sgn * 0.024 * S, L.cupY + 0.095 * S, sz * 0.135 * S];
            const yokeEnd = [cupX, L.cupY, sz * (L.cupZ * 0.49)];
            const yokeArm = makeMesh(
                `headset_yoke_${side}_${sz > 0 ? 'f' : 'b'}`,
                makeTaperedTube([yokeStart, yokeMid, yokeEnd], [0.015 * S, 0.013 * S, 0.014 * S], 12, 8, {
                    profile: 'round', capEnds: true
                }),
                matMetal
            );
            animGroup.add(yokeArm);

            const gimbalCap = makeMesh(`headset_gimbal_${side}_${sz > 0 ? 'f' : 'b'}`, gimbalCapGeo, matMetal);
            gimbalCap.rotation.x = Math.PI * 0.5;
            gimbalCap.position.set(cupX, L.cupY, sz * (L.cupZ * 0.49 + 0.004 * S));
            animGroup.add(gimbalCap);
        }

        // Main acoustic earcup housing (lathe Y axis rotated to point outward along +/-X)
        const cupShell = markNamedPart(makeMesh(`headset_earcup_${side}`, cupShellGeo, matShell));
        cupShell.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cupShell.rotation.x = Math.PI * 0.5;
        cupShell.position.set(cupInnerX, L.cupY, 0);
        animGroup.add(cupShell);

        // Recessed outer faceplate vent bay (uses upAxis +/-x directly with zero rotation!)
        const faceRecess = makeMesh(
            `headset_cup_recess_${side}`,
            makeRecessedPanel(0.036 * S, 0.245 * S, 0.205 * S, 0.024 * S, 0.020 * S, 0.007 * S, {
                upAxis: sgn > 0 ? '+x' : '-x'
            }),
            matPlinth
        );
        faceRecess.position.set(cupOuterX - sgn * 0.010 * S, L.cupY, 0);
        animGroup.add(faceRecess);

        // Localized RGB accent ring nestled inside faceplate bezel
        const rgbRingGeo = new THREE.TorusGeometry(0.095 * S, 0.010 * S, 8, 24);
        const rgbRing = makeMesh(`headset_rgb_ring_${side}`, rgbRingGeo, matGlow, false);
        rgbRing.rotation.y = Math.PI * 0.5;
        rgbRing.scale.set(0.88, 1.12, 1.0);
        rgbRing.position.set(cupOuterX + sgn * 0.008 * S, L.cupY, 0);
        animGroup.add(rgbRing);
        rgbRingGeo.dispose();

        // Center medallion boss + circular 512px branding decal
        const medBossGeo = new THREE.CylinderGeometry(0.072 * S, 0.078 * S, 0.022 * S, 18);
        const medBoss = makeMesh(`headset_medallion_boss_${side}`, medBossGeo, matMetal);
        medBoss.rotation.z = Math.PI * 0.5;
        medBoss.position.set(cupOuterX + sgn * 0.006 * S, L.cupY, 0);
        animGroup.add(medBoss);
        medBossGeo.dispose();

        mountSurfaceDecal(`headset_brand_decal_${side}`, medBoss, matSideBadge, [0.124 * S, 0.124 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Translucent acrylic accent ring cover
        const lensRingGeo = new THREE.TorusGeometry(0.095 * S, 0.013 * S, 8, 24);
        const lensRing = makeMesh(`headset_lens_ring_${side}`, lensRingGeo, matGlass, false);
        lensRing.rotation.y = Math.PI * 0.5;
        lensRing.scale.set(0.88, 1.12, 1.0);
        lensRing.position.set(cupOuterX + sgn * 0.012 * S, L.cupY, 0);
        animGroup.add(lensRing);
        lensRingGeo.dispose();

        // Plush oval memory-foam ear cushion
        const padGeo = new THREE.TorusGeometry(0.118 * S, L.padThick * 0.56, 12, 24);
        const earPad = markNamedPart(makeMesh(`headset_earpad_${side}`, padGeo, matLeather));
        earPad.rotation.y = Math.PI * 0.5;
        earPad.scale.set(0.92, 1.18, 0.92);
        earPad.position.set(cupInnerX - sgn * (L.padThick * 0.36), L.cupY, 0);
        animGroup.add(earPad);
        padGeo.dispose();

        // Inner acoustic scrim & driver baffle ring
        const scrimGeo = new THREE.CylinderGeometry(0.122 * S, 0.122 * S, 0.018 * S, 18);
        const scrim = makeMesh(`headset_scrim_${side}`, scrimGeo, matFabric);
        scrim.rotation.z = Math.PI * 0.5;
        scrim.scale.set(1.16, 1.0, 0.90);
        scrim.position.set(cupInnerX - sgn * 0.004 * S, L.cupY, 0);
        animGroup.add(scrim);
        scrimGeo.dispose();

        const driverRingGeo = new THREE.TorusGeometry(0.062 * S, 0.007 * S, 8, 18);
        const driverRing = makeMesh(`headset_driver_ring_${side}`, driverRingGeo, matMetal);
        driverRing.rotation.y = Math.PI * 0.5;
        driverRing.position.set(cupInnerX - sgn * 0.014 * S, L.cupY, 0);
        animGroup.add(driverRing);
        driverRingGeo.dispose();
    }
    cupShellGeo.dispose();
    rivetGeo.dispose();
    gimbalCapGeo.dispose();

    // ---- 3. Rear-Edge Hardware Controls (Back-3/4 Polish & Functional Asymmetry) ----
    const leftCupX = L.cupHalfX;
    const volWheelGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.022 * S, 14);
    const volWheel = markNamedPart(makeMesh('headset_volume_wheel', volWheelGeo, matKnurl));
    volWheel.rotation.z = Math.PI * 0.5;
    volWheel.position.set(leftCupX + 0.018 * S, L.cupY - 0.065 * S, -L.cupZ * 0.46);
    animGroup.add(volWheel);
    volWheelGeo.dispose();

    const muteBtn = makeMesh('headset_mute_button', makeRoundedBox(0.026 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.5), matPlinth);
    muteBtn.position.set(leftCupX + 0.012 * S, L.cupY - 0.118 * S, -L.cupZ * 0.36);
    animGroup.add(muteBtn);

    const usbCollarGeo = new THREE.CylinderGeometry(0.016 * S, 0.019 * S, 0.030 * S, 10);
    const usbCollar = makeMesh('headset_usbc_port', usbCollarGeo, matMetal);
    usbCollar.position.set(leftCupX + 0.005 * S, L.cupY - L.cupH * 0.49, -0.025 * S);
    animGroup.add(usbCollar);
    usbCollarGeo.dispose();

    const rightCupX = -L.cupHalfX;
    const eqRocker = makeMesh('headset_eq_rocker', makeRoundedBox(0.024 * S, 0.056 * S, 0.024 * S, 0.006 * S, 2, 2.5), matMetal);
    eqRocker.position.set(rightCupX - 0.014 * S, L.cupY - 0.075 * S, -L.cupZ * 0.45);
    animGroup.add(eqRocker);

    const statusLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const statusLed = makeMesh('headset_status_led', statusLedGeo, matGlow, false);
    statusLed.position.set(rightCupX - 0.014 * S, L.cupY - 0.128 * S, -L.cupZ * 0.38);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // ---- 4. Articulated Boom Microphone (hasBoomMic Structure Knob) ----
    if (L.hasBoomMic) {
        const micPivot = markNamedPart(mountPivotAtLocal('mic_boom_pivot', animGroup, [
            leftCupX + L.cupThick * 0.18, L.cupY - 0.105 * S, L.cupZ * 0.36
        ], {
            role: 'mic_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 25] }
        }));

        const micHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.030 * S, 12);
        const micHub = makeMesh('headset_mic_hub', micHubGeo, matMetal);
        micHub.rotation.z = Math.PI * 0.5;
        micPivot.add(micHub);
        micHubGeo.dispose();

        const boomPts = [
            [0, 0, 0],
            [0.018 * S, -0.022 * S, 0.105 * S],
            [-0.032 * S, -0.034 * S, 0.215 * S],
            [-0.145 * S, -0.028 * S, 0.295 * S],
            [-0.245 * S, -0.018 * S, 0.318 * S]
        ];
        const boomTube = makeMesh(
            'headset_mic_gooseneck',
            makeTaperedTube(boomPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 18, 8, {
                profile: 'round', capEnds: true
            }),
            matPlinth
        );
        micPivot.add(boomTube);

        const micTipPos = [-0.258 * S, -0.017 * S, 0.319 * S];
        const micCapsule = markNamedPart(makeMesh(
            'headset_mic_capsule',
            makeRoundedBox(0.072 * S, 0.036 * S, 0.038 * S, 0.014 * S, 2, 2.5),
            matMetal
        ));
        micCapsule.position.set(micTipPos[0], micTipPos[1], micTipPos[2]);
        micCapsule.rotation.y = 0.18;
        micPivot.add(micCapsule);

        const popFilter = makeMesh(
            'headset_mic_popfilter',
            makeRoundedBox(0.052 * S, 0.044 * S, 0.046 * S, 0.018 * S, 2, 2.6),
            matFabric
        );
        popFilter.position.set(micTipPos[0] - 0.026 * S, micTipPos[1], micTipPos[2] + 0.004 * S);
        popFilter.rotation.y = 0.18;
        micPivot.add(popFilter);

        const micLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const micLed = makeMesh('headset_mic_led', micLedGeo, matGlow, false);
        micLed.position.set(micTipPos[0] - 0.052 * S, micTipPos[1], micTipPos[2] + 0.009 * S);
        micPivot.add(micLed);
        micLedGeo.dispose();
    }

    // ---- 5. Weighted Aluminum Showcase Stand & Front Telemetry Plaque (hasStand) ----
    let plinthMesh = null;
    if (L.hasStand) {
        plinthMesh = markNamedPart(makeMesh(
            'showcase_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.6)),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const deckPlate = makeMesh(
            'showcase_plinth_deck',
            makeRoundedBox(L.plinthW - 0.048 * S, 0.018 * S, L.plinthD - 0.048 * S, 0.010 * S, 2, 2.5),
            matMetal
        );
        deckPlate.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(deckPlate);

        const baseRgbBar = makeMesh(
            'showcase_plinth_rgb_bar',
            makeRoundedBox(L.plinthW * 0.62, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.5),
            matGlow, false
        );
        baseRgbBar.position.set(0, 0.024 * S, L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(baseRgbBar);

        const footGeo = makeRoundedBox(0.105 * S, 0.024 * S, 0.105 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.011 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_headset_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PULSE-X PRO', 28, h * 0.38, w * 0.64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('7.1 SPATIAL • 50MM', 28, h * 0.72, w * 0.64);
            const bars = [0.38, 0.72, 0.95, 0.60, 0.82];
            for (let i = 0; i < bars.length; i++) {
                const bh = bars[i] * (h * 0.48);
                ctx2d.fillRect(w - 135 + i * 22, h * 0.78 - bh, 14, bh);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Swept vertical aluminum column rising from rear plinth to headband cradle
        const standPts = [
            [0, L.plinthH - 0.015 * S, L.standColZ],
            [0, L.plinthH + 0.24 * S, L.standColZ - 0.025 * S],
            [0, L.cradleY - 0.19 * S, L.standColZ * 0.72],
            [0, L.cradleY - 0.035 * S, -0.02 * S],
            [0, L.cradleY - 0.005 * S, 0]
        ];
        const standColumn = markNamedPart(makeMesh(
            'showcase_stand_column',
            makeTaperedTube(standPts, [0.056 * S, 0.044 * S, 0.038 * S, 0.034 * S, 0.034 * S], 20, 10, {
                profile: 'strap', aspect: 0.46, widthHint: [1, 0, 0], capEnds: true
            }),
            matMetal
        ));
        animGroup.add(standColumn);

        // Rear structural spine rib & cable-management clip (Back-3/4 detail)
        const rearRib = makeStrutBetween(
            'showcase_stand_rear_rib',
            [0, L.plinthH + 0.02 * S, L.standColZ - 0.048 * S],
            [0, L.cradleY - 0.24 * S, L.standColZ - 0.032 * S],
            [0.016 * S, 0.012 * S],
            matPlinth,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
        animGroup.add(rearRib);

        const cableClip = makeMesh(
            'showcase_cable_clip',
            makeRoundedBox(0.064 * S, 0.046 * S, 0.042 * S, 0.010 * S, 2, 2.5),
            matPlinth
        );
        cableClip.position.set(0, L.plinthH + 0.22 * S, L.standColZ - 0.044 * S);
        animGroup.add(cableClip);

        // Contoured headband cradle saddle supporting inner cushion cleanly
        const cradleBase = markNamedPart(makeMesh(
            'showcase_stand_cradle',
            makeRoundedBox(0.145 * S, 0.034 * S, 0.165 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        cradleBase.position.set(0, L.cradleY - 0.012 * S, 0);
        animGroup.add(cradleBase);

        const cradlePad = makeMesh(
            'showcase_cradle_pad',
            makeRoundedBox(0.132 * S, 0.018 * S, 0.152 * S, 0.008 * S, 2, 2.5),
            matPlinth
        );
        cradlePad.position.set(0, L.cradleY + 0.008 * S, 0);
        animGroup.add(cradlePad);
    }

    // ---- 6. Standard Showcase Socket & Analytical Physics Colliders ----
    addSocket('label_anchor', animGroup, [0, L.archTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_headset_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_stand_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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