// Asset: otoscope_diagnostic | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical-grade diagnostic otoscope with knurled battery handle, rheostat dimmer, fiber-optic speculum,
// swivel 3x magnifying eyepiece, optional pneumatic insufflator bulb, and desktop charging telemetry dock.

export const meta = {
    id: 'otoscope_diagnostic',
    name: 'Diagnostic Otoscope',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'diagnostic_instrument', 'clinical_optical'],
    sceneTags: ['medical', 'clinical', 'otoscope', 'diagnostic', 'ent', 'science', 'optical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_cobalt', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        speculumSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasInsufflator: { type: 'boolean', group: 'structure', default: true },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Pro Docked',
            values: { colorway: 'clinical_white', accentColor: '', speculumSize: 1.0, hasInsufflator: true, hasChargingDock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pediatric Pocket Unit',
            values: { colorway: 'surgical_cobalt', accentColor: '', speculumSize: 0.75, hasInsufflator: false, hasChargingDock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand ENT Workstation',
            values: { colorway: 'obsidian_pro', accentColor: '', speculumSize: 1.25, hasInsufflator: true, hasChargingDock: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Fiber-Optic Exam',
            values: { colorway: 'clinical_white', accentColor: '#00E5FF', speculumSize: 1.05, hasInsufflator: true, hasChargingDock: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Standard Dock',
            values: { colorway: 'surgical_cobalt', accentColor: '#3FB950', speculumSize: 1.15, hasInsufflator: false, hasChargingDock: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stethoscope_clinical', 'ophthalmoscope_diagnostic', 'pulse_oximeter_pro', 'thermometer_infrared'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_cobalt', 'obsidian_pro'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const speculumSize = clamp(options.speculumSize, 0.75, 1.30, 1.0);
    const hasInsufflator = options.hasInsufflator !== undefined ? Boolean(options.hasInsufflator) : true;
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, speculumSize, hasInsufflator, hasChargingDock, nightMode, scale: S });

    const PALETTES = {
        clinical_white: {
            shell: '#EEF3F7', trim: '#2E3640', chrome: '#C5D0DA', knurled: '#A9B6C2',
            rubber: '#252B33', speculum: '#22272F', bulb: '#2B323B', glow: '#00E5FF', switchAccent: '#D94350'
        },
        surgical_cobalt: {
            shell: '#2F6FD6', trim: '#1E2A3A', chrome: '#CAD4DF', knurled: '#B2BECA',
            rubber: '#202833', speculum: '#1D232B', bulb: '#28364A', glow: '#3FB950', switchAccent: '#FF9E2C'
        },
        obsidian_pro: {
            shell: '#353C46', trim: '#1C2026', chrome: '#D4A24C', knurled: '#7E8894',
            rubber: '#1E2228', speculum: '#191D22', bulb: '#262A30', glow: '#FF9E2C', switchAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const dockFootH = 0.022 * S;
    const dockH = 0.140 * S;
    const dockBaseY = dockFootH - 0.008 * S;
    const dockTopY = dockBaseY + dockH;
    const handleBaseY = hasChargingDock ? dockTopY + 0.014 * S : 0;
    const handleH = 0.560 * S;
    const rheostatY = handleBaseY + handleH;
    const headCenterY = rheostatY + 0.195 * S;
    const specLen = 0.255 * speculumSize * S;

    const L = strictLayout({
        S,
        dockW: 0.680 * S,
        dockH,
        dockD: 0.560 * S,
        dockFootH,
        dockBaseY,
        dockTopY,
        handleBaseY,
        handleH,
        rHandle: 0.092 * S,
        rheostatY,
        rheostatH: 0.072 * S,
        headCenterY,
        headRearZ: -0.145 * S,
        headFrontZ: 0.168 * S,
        speculumSize,
        specLen,
        rSpecBase: 0.060 * S,
        rSpecTip: 0.020 * speculumSize * S,
        rLens: 0.078 * S,
        rBulb: 0.066 * S,
        bulbH: 0.175 * S,
        bulbX: 0.250 * S,
        bulbCenterY: hasChargingDock ? dockTopY + 0.145 * S : handleBaseY + 0.340 * S,
        bulbZ: 0.020 * S,
        rMedallion: 0.044 * S
    });

    const matShell = makeMat('mat_oto_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.16
    });
    const matChrome = makeMat('mat_oto_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matKnurled = makeMat('mat_oto_knurled', 'metal_hardware', {
        color: pal.knurled, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_oto_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matSpeculum = makeMat('mat_oto_speculum', 'secondary_trim', {
        color: pal.speculum, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matBulb = makeMat('mat_oto_bulb', 'secondary_trim', {
        color: pal.bulb, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matSwitch = makeMat('mat_oto_switch', 'cloth_accent', {
        color: pal.switchAccent, roughness: 0.42, metalness: 0.10
    });
    const matGlass = makeMat('mat_oto_glass', 'glass_clear', {
        color: '#BCEBFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_oto_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oto_shell) matByName.mat_oto_shell.color.set(p.shell);
        if (matByName.mat_oto_chrome) matByName.mat_oto_chrome.color.set(p.chrome);
        if (matByName.mat_oto_knurled) matByName.mat_oto_knurled.color.set(p.knurled);
        if (matByName.mat_oto_rubber) matByName.mat_oto_rubber.color.set(p.rubber);
        if (matByName.mat_oto_speculum) matByName.mat_oto_speculum.color.set(p.speculum);
        if (matByName.mat_oto_bulb) matByName.mat_oto_bulb.color.set(p.bulb);
        if (matByName.mat_oto_switch) matByName.mat_oto_switch.color.set(p.switchAccent);
        if (matByName.mat_oto_glow) {
            matByName.mat_oto_glow.color.set(g);
            setDayEmissive(matByName.mat_oto_glow, g, 0.38);
            setNightEmissive(matByName.mat_oto_glow, g, 1.65);
        }
        if (matByName.mat_oto_dock_screen) {
            setDayEmissive(matByName.mat_oto_dock_screen, g, 0.30);
            setNightEmissive(matByName.mat_oto_dock_screen, g, 1.25);
        }
    });

    // ---- 1. Charging Dock & Telemetry Base (Optional Structure) ----
    if (hasChargingDock) {
        const dockBase = markNamedPart(makeMesh(
            'otoscope_dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, roleProfile.smoothness),
            matShell
        ));
        dockBase.position.set(0, L.dockBaseY + L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const footGeo = makeRoundedBox(0.105 * S, L.dockFootH, 0.105 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`otoscope_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.dockW * 0.38), L.dockFootH * 0.5, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockDeck = makeMesh(
            'otoscope_dock_deck',
            makeRecessedPanel(L.dockW * 0.84, 0.030 * S, L.dockD * 0.80, 0.032 * S, 0.016 * S, 0.007 * S, { upAxis: '+y' }),
            matRubber
        );
        dockDeck.position.set(0, L.dockTopY - 0.005 * S, 0);
        animGroup.add(dockDeck);

        const wellGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.142 * S, -0.012 * S],
            [0.136 * S, 0.035 * S],
            [0.124 * S, 0.088 * S],
            [0.114 * S, 0.098 * S],
            [0.100 * S, 0.098 * S],
            [0.096 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 24);
        const chargeWell = markNamedPart(makeMesh('otoscope_charge_well', wellGeo, matChrome));
        chargeWell.position.set(0, L.dockTopY, 0);
        animGroup.add(chargeWell);

        const chargeLedGeo = new THREE.TorusGeometry(0.110 * S, 0.009 * S, 8, 28);
        const chargeLed = makeMesh('otoscope_charge_led_ring', chargeLedGeo, matGlow, false);
        chargeLed.rotation.x = Math.PI * 0.5;
        chargeLed.position.set(0, L.dockTopY + 0.096 * S, 0);
        animGroup.add(chargeLed);
        chargeLedGeo.dispose();

        // Front telemetry plaque bezel + 512px clinical display
        const plaqueBezel = markNamedPart(makeMesh(
            'otoscope_dock_bezel',
            makeRoundedBox(0.310 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, 2.55),
            matChrome
        ));
        mountOnBounds(plaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matScreen = makeCanvasDecal('mat_oto_dock_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E6F1FA';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('OT-900 PRO', 28, 56, 230);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('LED 5500K  3.0X', 28, 102, 260);
            ctx2d.fillStyle = '#1E2C3A';
            ctx2d.fillRect(320, 32, 152, 34);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.fillRect(326, 38, 134, 22);
            ctx2d.fillStyle = '#B8C9D9';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('CHG 98%', 332, 102, 140);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('otoscope_dock_screen', plaqueBezel, matScreen, [0.265 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rear service bay + USB-C port + vents for BACK 3/4 polish
        const rearBay = makeMesh(
            'otoscope_dock_rear_bay',
            makeRecessedPanel(0.340 * S, 0.068 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
            matRubber
        );
        mountOnBounds(rearBay, dockBase, '-z', 0.014 * S, [0, 0, 0], animGroup);

        const usbPort = makeMesh('otoscope_dock_usb_port', makeRoundedBox(0.064 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4), matChrome);
        usbPort.position.set(0, L.dockBaseY + L.dockH * 0.5, -L.dockD * 0.5 - 0.002 * S);
        animGroup.add(usbPort);

        // Spare disposable specula tray on -X deck (3 stepped sizes)
        const spareSpecs = [
            { tag: 's', z: -0.115 * S, h: 0.095 * S, rBase: 0.030 * S, rTip: 0.010 * S },
            { tag: 'm', z: 0.0, h: 0.115 * S, rBase: 0.034 * S, rTip: 0.013 * S },
            { tag: 'l', z: 0.115 * S, h: 0.132 * S, rBase: 0.038 * S, rTip: 0.016 * S }
        ];
        const spareCollarGeo = makeLatheProfile([
            [0, -0.010 * S], [0.044 * S, -0.010 * S], [0.044 * S, 0.018 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
        ], 16);
        for (const sp of spareSpecs) {
            const sx = -0.215 * S;
            const collar = makeMesh(`otoscope_spare_collar_${sp.tag}`, spareCollarGeo, matChrome);
            collar.position.set(sx, L.dockTopY - 0.002 * S, sp.z);
            animGroup.add(collar);

            const tipGeo = makeLatheProfile([
                [0, 0], [sp.rBase, 0], [sp.rBase * 0.96, 0.018 * S],
                [sp.rTip * 1.18, sp.h * 0.85], [sp.rTip, sp.h], [sp.rTip * 0.62, sp.h],
                [sp.rTip * 0.55, sp.h * 0.55], [0, sp.h * 0.50]
            ], 16);
            const tipMesh = makeMesh(`otoscope_spare_speculum_${sp.tag}`, tipGeo, matSpeculum);
            tipMesh.position.set(sx, L.dockTopY + 0.012 * S, sp.z);
            animGroup.add(tipMesh);
        }
        spareCollarGeo.dispose();

        if (hasInsufflator) {
            const cradleArm = makeStrutBetween(
                'otoscope_bulb_cradle_arm',
                [L.dockW * 0.34, L.dockTopY - 0.018 * S, L.bulbZ],
                [L.bulbX, L.bulbCenterY - L.bulbH * 0.44, L.bulbZ],
                [0.018 * S, 0.015 * S],
                matChrome,
                { embed: 0.012 * S, parent: animGroup }
            );
            const cradleCupGeo = makeLatheProfile([
                [0, -0.012 * S], [0.060 * S, -0.012 * S], [0.076 * S, 0.025 * S],
                [0.078 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.064 * S, 0.014 * S], [0, 0.014 * S]
            ], 20);
            const cradleCup = makeMesh('otoscope_bulb_cradle_cup', cradleCupGeo, matShell);
            cradleCup.position.set(L.bulbX, L.bulbCenterY - L.bulbH * 0.46, L.bulbZ);
            animGroup.add(cradleCup);
            void cradleArm;
        }
    }

    // ---- 2. Battery Handle, Ergonomic Grips, Pocket Clip & Rheostat Dimmer ----
    const endCapGeo = makeLatheProfile([
        [0, 0], [L.rHandle * 0.90, 0], [L.rHandle * 1.02, 0.014 * S],
        [L.rHandle * 1.02, 0.058 * S], [L.rHandle * 0.96, 0.070 * S], [0, 0.070 * S]
    ], 24);
    const endCap = markNamedPart(makeMesh('otoscope_end_cap', endCapGeo, matChrome));
    endCap.position.set(0, L.handleBaseY, 0);
    animGroup.add(endCap);

    const barrelGeo = makeLatheProfile([
        [0, 0.058 * S], [L.rHandle * 0.96, 0.058 * S], [L.rHandle * 1.00, 0.140 * S],
        [L.rHandle * 1.04, 0.310 * S], [L.rHandle * 1.00, 0.480 * S],
        [L.rHandle * 0.97, L.handleH + 0.008 * S], [0, L.handleH + 0.008 * S]
    ], 24);
    const handleBarrel = markNamedPart(makeMesh('otoscope_handle_barrel', barrelGeo, matKnurled));
    handleBarrel.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleBarrel);

    // Ergonomic rubber grip inlays on left/right flanks
    const gripInlayGeo = makeRoundedBox(0.022 * S, 0.300 * S, 0.068 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const inlay = makeMesh(`otoscope_grip_inlay_${sx > 0 ? 'l' : 'r'}`, gripInlayGeo, matRubber);
        inlay.position.set(sx * (L.rHandle * 0.94), L.handleBaseY + 0.310 * S, 0);
        animGroup.add(inlay);
    }
    gripInlayGeo.dispose();

    // Accent trim rings framing the knurled barrel
    const bandGeo = new THREE.TorusGeometry(L.rHandle * 1.01, 0.009 * S, 8, 24);
    for (const [idx, yOff] of [0.095 * S, 0.515 * S].entries()) {
        const band = makeMesh(`otoscope_handle_band_${idx + 1}`, bandGeo, matChrome);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, L.handleBaseY + yOff, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Rear chrome spring pocket clip (-Z face)
    const clipCollar = makeMesh(
        'otoscope_clip_collar',
        makeLatheProfile([
            [0, -0.016 * S], [L.rHandle * 1.06, -0.016 * S], [L.rHandle * 1.06, 0.016 * S], [0, 0.016 * S]
        ], 20),
        matChrome
    );
    clipCollar.position.set(0, L.handleBaseY + 0.490 * S, 0);
    animGroup.add(clipCollar);

    const clipGeo = makeTaperedTube([
        [0, L.handleBaseY + 0.490 * S, -L.rHandle * 0.96],
        [0, L.handleBaseY + 0.482 * S, -L.rHandle * 1.32],
        [0, L.handleBaseY + 0.380 * S, -L.rHandle * 1.34],
        [0, L.handleBaseY + 0.250 * S, -L.rHandle * 1.24],
        [0, L.handleBaseY + 0.225 * S, -L.rHandle * 1.12]
    ], [0.015 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.015 * S], 18, 10, {
        profile: 'strap', aspect: 0.42, widthHint: [1, 0, 0]
    });
    const pocketClip = markNamedPart(makeMesh('otoscope_pocket_clip', clipGeo, matChrome));
    animGroup.add(pocketClip);

    // Rheostat dimmer collar pivot (rotary control)
    const rheostatPivot = markNamedPart(mountPivotAtLocal('rheostat_pivot', animGroup, [0, L.rheostatY, 0], {
        role: 'dimmer_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));
    const rheoGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rHandle * 1.08, -0.008 * S], [L.rHandle * 1.14, 0.014 * S],
        [L.rHandle * 1.14, L.rheostatH - 0.012 * S], [L.rHandle * 1.04, L.rheostatH], [0, L.rheostatH]
    ], 24);
    rheostatPivot.add(makeMesh('otoscope_rheostat_ring', rheoGeo, matRubber));

    const powerLedGeo = new THREE.TorusGeometry(L.rHandle * 1.09, 0.008 * S, 8, 24);
    const powerLed = makeMesh('otoscope_power_led_ring', powerLedGeo, matGlow, false);
    powerLed.rotation.x = Math.PI * 0.5;
    powerLed.position.set(0, L.rheostatH * 0.5, 0);
    rheostatPivot.add(powerLed);
    powerLedGeo.dispose();

    const powerNub = makeMesh('otoscope_power_switch', makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4), matSwitch);
    powerNub.position.set(0, L.rheostatH * 0.5, L.rHandle * 1.12);
    rheostatPivot.add(powerNub);

    // Bayonet chrome neck bridging handle to diagnostic head
    const neckGeo = makeLatheProfile([
        [0, 0], [0.084 * S, 0], [0.078 * S, 0.045 * S], [0.068 * S, 0.095 * S], [0.074 * S, 0.135 * S], [0, 0.135 * S]
    ], 20);
    const neckCollar = markNamedPart(makeMesh('otoscope_neck_collar', neckGeo, matChrome));
    neckCollar.position.set(0, L.rheostatY + L.rheostatH - 0.008 * S, 0);
    animGroup.add(neckCollar);

    // ---- 3. Sculpted Diagnostic Head, Speculum & Fiber-Optic Core ----
    const headGeo = makeLoftSurface([
        [0, 0, L.headRearZ],
        [0, 0, -0.065 * S],
        [0, 0, 0.035 * S],
        [0, 0, 0.125 * S],
        [0, 0, L.headFrontZ]
    ], [
        { t: 0.0, profile: 'circle', scaleX: 0.092 * S, scaleY: 0.098 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.106 * S },
        { t: 0.60, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.096 * S },
        { t: 0.86, profile: 'circle', scaleX: 0.074 * S, scaleY: 0.078 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.070 * S }
    ], { tubularSeg: 18, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const headBody = markNamedPart(makeMesh('otoscope_head_body', headGeo, matShell));
    headBody.position.set(0, L.headCenterY, 0);
    animGroup.add(headBody);

    // Dorsal spine crest + speculum release button (top-down focal detail)
    const headCrest = makeMesh('otoscope_head_crest', makeRoundedBox(0.056 * S, 0.036 * S, 0.190 * S, 0.014 * S, 2, 2.5), matRubber);
    headCrest.position.set(0, L.headCenterY + 0.094 * S, -0.010 * S);
    animGroup.add(headCrest);

    const ejectBtn = makeMesh('otoscope_eject_button', makeRoundedBox(0.038 * S, 0.024 * S, 0.054 * S, 0.008 * S, 2, 2.4), matChrome);
    ejectBtn.position.set(0, L.headCenterY + 0.106 * S, 0.088 * S);
    animGroup.add(ejectBtn);

    // Side optical calibration medallion (-X face) + circular 256px decal (visible in all presets)
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.014 * S], [L.rMedallion * 0.90, 0.018 * S], [0, 0.018 * S]
    ], 20);
    const sideMedallion = markNamedPart(makeMesh('otoscope_side_medallion', medGeo, matChrome));
    sideMedallion.rotation.z = Math.PI * 0.5;
    sideMedallion.position.set(-0.088 * S, L.headCenterY, -0.025 * S);
    animGroup.add(sideMedallion);

    const matMedallion = makeCanvasDecal('mat_oto_medallion_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 68px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('3.0x', w * 0.5, h * 0.54, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('FIBER LED', w * 0.5, h * 0.74, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.15 });
    mountSurfaceDecal('otoscope_medallion_face', sideMedallion, matMedallion, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front chrome bayonet lock ring & twin lugs
    const specCollarGeo = makeLatheProfile([
        [0, -0.014 * S], [0.074 * S, -0.014 * S], [0.078 * S, 0.006 * S],
        [0.074 * S, 0.036 * S], [0.064 * S, 0.042 * S], [0, 0.042 * S]
    ], 24);
    const specCollar = markNamedPart(makeMesh('otoscope_speculum_collar', specCollarGeo, matChrome));
    specCollar.rotation.x = Math.PI * 0.5;
    specCollar.position.set(0, L.headCenterY, L.headFrontZ);
    animGroup.add(specCollar);

    const lugGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`otoscope_lock_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
        lug.position.set(sx * 0.074 * S, L.headCenterY, L.headFrontZ + 0.018 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Tapered disposable ear speculum cone (hollow-look bore)
    const specStartZ = L.headFrontZ + 0.028 * S;
    const specGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rSpecBase * 1.06, -0.012 * S],
        [L.rSpecBase * 1.06, 0.024 * S],
        [L.rSpecBase * 0.94, 0.036 * S],
        [L.rSpecBase * 0.60, L.specLen * 0.45],
        [L.rSpecTip * 1.18, L.specLen * 0.88],
        [L.rSpecTip, L.specLen],
        [L.rSpecTip * 0.68, L.specLen],
        [L.rSpecTip * 0.60, L.specLen * 0.72],
        [L.rSpecBase * 0.42, 0.040 * S],
        [0, 0.036 * S]
    ], 24);
    const speculumMesh = markNamedPart(makeMesh('otoscope_speculum_cone', specGeo, matSpeculum));
    speculumMesh.rotation.x = Math.PI * 0.5;
    speculumMesh.position.set(0, L.headCenterY, specStartZ);
    animGroup.add(speculumMesh);

    // Standard energy core_pivot inside speculum optical throat + distal fiber-optic ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, specStartZ + L.specLen * 0.86], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const distalRingGeo = new THREE.TorusGeometry(L.rSpecTip * 0.84, 0.0045 * S, 8, 20);
    corePivot.add(makeMesh('otoscope_fiber_ring_tip', distalRingGeo, matGlow, false));
    distalRingGeo.dispose();

    const throatBulbGeo = new THREE.SphereGeometry(L.rSpecTip * 0.62, 12, 10);
    const throatBulb = makeMesh('otoscope_fiber_core_bulb', throatBulbGeo, matGlow, false);
    throatBulb.position.set(0, 0, -L.specLen * 0.68);
    corePivot.add(throatBulb);
    throatBulbGeo.dispose();

    // ---- 4. Rear Optical Tunnel & Swivel 3x Magnifying Eyepiece (-Z Face) ----
    const rearTunnelGeo = makeLatheProfile([
        [0, -0.015 * S], [0.084 * S, -0.015 * S], [0.082 * S, 0.018 * S],
        [0.068 * S, 0.022 * S], [0.062 * S, 0.004 * S], [0, 0.004 * S]
    ], 22);
    const rearTunnel = makeMesh('otoscope_optic_tunnel', rearTunnelGeo, matRubber);
    rearTunnel.rotation.x = -Math.PI * 0.5;
    rearTunnel.position.set(0, L.headCenterY, L.headRearZ);
    animGroup.add(rearTunnel);

    const hingeX = 0.072 * S;
    const hingeY = L.headCenterY + 0.056 * S;
    const hingeZ = L.headRearZ - 0.018 * S;
    const lensPivot = markNamedPart(mountPivotAtLocal('lens_pivot', animGroup, [hingeX, hingeY, hingeZ], {
        role: 'swivel_lens', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 0] }
    }));
    const lensOffset = makeOffsetGroup(lensPivot, 'lens_offset', { rot: [0, 0, -0.10], pos: [0, 0, 0] });

    const hingePinGeo = makeLatheProfile([
        [0, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const hingePin = makeMesh('otoscope_lens_hinge_pin', hingePinGeo, matChrome);
    hingePin.rotation.x = -Math.PI * 0.5;
    lensOffset.add(hingePin);

    const lensCenterLocal = [-hingeX, -0.056 * S, -0.010 * S];
    const lensBezelGeo = new THREE.TorusGeometry(L.rLens, 0.011 * S, 10, 26);
    const lensBezel = markNamedPart(makeMesh('otoscope_lens_bezel', lensBezelGeo, matChrome));
    lensBezel.position.set(lensCenterLocal[0], lensCenterLocal[1], lensCenterLocal[2]);
    lensOffset.add(lensBezel);
    lensBezelGeo.dispose();

    const lensStrut = makeStrutBetween(
        'otoscope_lens_hinge_arm',
        [0, 0, -0.008 * S],
        [lensCenterLocal[0] + L.rLens * 0.62, lensCenterLocal[1] + L.rLens * 0.62, lensCenterLocal[2]],
        [0.011 * S, 0.010 * S],
        matChrome,
        { embed: 0.008 * S, parent: lensOffset }
    );
    void lensStrut;

    const lensTab = makeMesh('otoscope_lens_thumb_tab', makeRoundedBox(0.024 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4), matRubber);
    lensTab.position.set(lensCenterLocal[0] - L.rLens - 0.008 * S, lensCenterLocal[1], lensCenterLocal[2]);
    lensOffset.add(lensTab);

    const lensDiscGeo = makeLatheProfile([
        [0, -0.011 * S], [L.rLens * 0.65, -0.008 * S], [L.rLens * 0.94, -0.003 * S],
        [L.rLens * 0.94, 0.003 * S], [L.rLens * 0.65, 0.008 * S], [0, 0.011 * S]
    ], 22);
    const lensGlass = markNamedPart(makeMesh('otoscope_magnifying_lens', lensDiscGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(lensCenterLocal[0], lensCenterLocal[1], lensCenterLocal[2]);
    lensOffset.add(lensGlass);

    // ---- 5. Pneumatic Insufflator Bulb & Hose Assembly (Optional Structure) ----
    if (hasInsufflator) {
        const portGeo = makeLatheProfile([
            [0, -0.018 * S], [0.022 * S, -0.018 * S], [0.022 * S, 0.018 * S],
            [0.016 * S, 0.024 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
        ], 14);
        const insuffPort = markNamedPart(makeMesh('otoscope_insuff_port', portGeo, matChrome));
        insuffPort.rotation.z = -Math.PI * 0.5;
        insuffPort.position.set(0.082 * S, L.headCenterY - 0.026 * S, L.bulbZ);
        animGroup.add(insuffPort);

        const bulbTopY = L.bulbCenterY + L.bulbH * 0.48;
        const hoseGeo = makeTaperedTube([
            [0.114 * S, L.headCenterY - 0.026 * S, L.bulbZ],
            [0.195 * S, L.headCenterY - 0.045 * S, L.bulbZ],
            [0.258 * S, L.headCenterY - 0.140 * S, L.bulbZ],
            [L.bulbX, bulbTopY + 0.075 * S, L.bulbZ],
            [L.bulbX, bulbTopY - 0.010 * S, L.bulbZ]
        ], 0.013 * S, 24, 10, { profile: 'round' });
        const insuffHose = markNamedPart(makeMesh('otoscope_insuff_hose', hoseGeo, matRubber));
        animGroup.add(insuffHose);

        const ferruleGeo = makeLatheProfile([
            [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const bulbFerrule = makeMesh('otoscope_insuff_ferrule', ferruleGeo, matChrome);
        bulbFerrule.position.set(L.bulbX, bulbTopY - 0.012 * S, L.bulbZ);
        animGroup.add(bulbFerrule);

        const bulbGeo = makeLatheProfile([
            [0, -L.bulbH * 0.50],
            [0.028 * S, -L.bulbH * 0.48],
            [L.rBulb * 0.88, -L.bulbH * 0.32],
            [L.rBulb, -L.bulbH * 0.06],
            [L.rBulb * 0.86, L.bulbH * 0.22],
            [0.032 * S, L.bulbH * 0.42],
            [0.022 * S, L.bulbH * 0.50],
            [0, L.bulbH * 0.50]
        ], 22);
        const insuffBulb = markNamedPart(makeMesh('otoscope_insuff_bulb', bulbGeo, matBulb));
        insuffBulb.position.set(L.bulbX, L.bulbCenterY, L.bulbZ);
        animGroup.add(insuffBulb);

        const valveGeo = makeLatheProfile([
            [0, -0.014 * S], [0.019 * S, -0.014 * S], [0.021 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const intakeValve = makeMesh('otoscope_insuff_valve', valveGeo, matChrome);
        intakeValve.position.set(L.bulbX, L.bulbCenterY - L.bulbH * 0.50, L.bulbZ);
        animGroup.add(intakeValve);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.headCenterY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tip_fx', animGroup, [0, L.headCenterY, specStartZ + L.specLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_otoscope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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