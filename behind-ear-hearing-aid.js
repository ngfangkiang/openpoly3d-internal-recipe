// Asset: behind_ear_hearing_aid | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Behind-The-Ear (BTE) Medical Hearing Aid Showcase with Hinged Battery Door & Charging Dock
// Spec: web3d_showcase | rigClass: handheld_showcase | Three.js r187+

export const meta = {
    id: 'behind_ear_hearing_aid',
    name: 'Behind-The-Ear Hearing Aid',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_wearable', 'charging_dock'],
    sceneTags: ['medical', 'clinical', 'audio', 'hearing_aid', 'wearable', 'product', 'showcase', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_champagne', options: ['pearl_champagne', 'clinical_silver', 'graphite_titanium', 'rose_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        tipStyle: { type: 'select', group: 'structure', default: 'open_dome', options: ['open_dome', 'custom_earmold'] },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        batteryDoorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Pearl Champagne Docked',
            values: { colorway: 'pearl_champagne', accentColor: '', scale: 1.0, tipStyle: 'open_dome', hasChargingDock: true, batteryDoorOpen: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Clinical Silver Standalone',
            values: { colorway: 'clinical_silver', accentColor: '', scale: 0.85, tipStyle: 'open_dome', hasChargingDock: false, batteryDoorOpen: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Graphite Custom Earmold',
            values: { colorway: 'graphite_titanium', accentColor: '', scale: 1.15, tipStyle: 'custom_earmold', hasChargingDock: true, batteryDoorOpen: 0.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Battery Service Mode',
            values: { colorway: 'pearl_champagne', accentColor: '#00E5FF', scale: 1.05, tipStyle: 'open_dome', hasChargingDock: true, batteryDoorOpen: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rose Ceramic Earmold',
            values: { colorway: 'rose_ceramic', accentColor: '#FF9E2C', scale: 0.95, tipStyle: 'custom_earmold', hasChargingDock: false, batteryDoorOpen: 0.0, nightMode: false }
        }
    },
    relatedAssets: ['smart_charging_case', 'audiometry_headset', 'digital_otoscope', 'hearing_aid_dryer_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_champagne', 'clinical_silver', 'graphite_titanium', 'rose_ceramic'], 'pearl_champagne');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const tipStyle = pick(options.tipStyle, ['open_dome', 'custom_earmold'], 'open_dome');
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const batteryDoorOpen = clamp(options.batteryDoorOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, tipStyle, hasChargingDock, batteryDoorOpen, nightMode });

    const PALETTES = {
        pearl_champagne: { shell: '#E7DDD2', metal: '#C9A87C', trim: '#3D424B', dock: '#272C35', glass: '#DCEEF7', led: '#00E5FF', idDot: '#D64550' },
        clinical_silver: { shell: '#E4E9EF', metal: '#9AA6B4', trim: '#363E47', dock: '#242A32', glass: '#E2F3FB', led: '#38BDF8', idDot: '#2F6FD6' },
        graphite_titanium: { shell: '#4E5661', metal: '#8F9AA6', trim: '#252930', dock: '#1E2229', glass: '#CBE3F0', led: '#3FB950', idDot: '#D64550' },
        rose_ceramic: { shell: '#DFC3BE', metal: '#C7968B', trim: '#463A3C', dock: '#2D2629', glass: '#F5E4E8', led: '#FF9E2C', idDot: '#D64550' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_champagne;
    const ledHex = resolveHex(accentColor, pal.led);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasChargingDock ? 0.17 * S : 0;
    const baseOffsetY = hasChargingDock ? dockH - 0.028 * S : 0.02 * S;
    const L = strictLayout({
        S,
        dockW: 0.68 * S,
        dockH,
        dockD: 0.62 * S,
        baseOffsetY,
        bodyHalfW: 0.092 * S,
        bodyDepthMid: 0.148 * S,
        bodyTopY: baseOffsetY + 0.86 * S,
        bodyMidY: baseOffsetY + 0.45 * S,
        bodyBotY: baseOffsetY + 0.11 * S,
        rTube: 0.017 * S,
        rPin: 0.011 * S,
        rBattery: 0.056 * S,
        rDome: 0.072 * S,
        rBead: 0.016 * S,
        doorMaxDeg: 56
    });

    const matShell = makeMat('mat_bte_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.08,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14, surfaceFinish: 'glossy'
    });
    const matMetal = makeMat('mat_bte_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_bte_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_bte_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matDock = makeMat('mat_bte_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bte_silicone', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.66, depthWrite: false, side: THREE.FrontSide
    });
    const matCeramic = makeMat('mat_bte_waxguard', 'primary_surface', {
        color: '#F5F7FA', roughness: 0.44, metalness: 0.02
    });
    const matIdDot = makeMat('mat_bte_id_dot', 'cloth_accent', {
        color: pal.idDot, roughness: 0.36, metalness: 0.04
    });
    const matLed = makeMat('mat_bte_led', 'emissive_core', {
        color: ledHex, roughness: 0.10, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_champagne;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_bte_shell) matByName.mat_bte_shell.color.set(p.shell);
        if (matByName.mat_bte_metal) matByName.mat_bte_metal.color.set(p.metal);
        if (matByName.mat_bte_trim) matByName.mat_bte_trim.color.set(p.trim);
        if (matByName.mat_bte_dock) matByName.mat_bte_dock.color.set(p.dock);
        if (matByName.mat_bte_silicone) matByName.mat_bte_silicone.color.set(p.glass);
        if (matByName.mat_bte_id_dot) matByName.mat_bte_id_dot.color.set(p.idDot);
        if (matByName.mat_bte_led) {
            matByName.mat_bte_led.color.set(g);
            setDayEmissive(matByName.mat_bte_led, g, 0.32);
            setNightEmissive(matByName.mat_bte_led, g, 1.55);
        }
    });

    // ---- 1. Optional Weighted Clinical Charging Dock ----
    if (hasChargingDock) {
        const dockBase = markNamedPart(makeMesh(
            'charging_dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.042 * S, 3, roleProfile.smoothness),
            matDock
        ));
        dockBase.position.set(0, L.dockH * 0.5, 0.03 * S);
        animGroup.add(dockBase);

        const footGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * L.dockW * 0.37, 0.011 * S, 0.03 * S + sz * L.dockD * 0.35);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockTrimRing = makeMesh(
            'charging_dock_rim',
            makeRoundedBox(L.dockW * 0.94, 0.026 * S, L.dockD * 0.92, 0.032 * S, 2, 2.6),
            matMetal
        );
        dockTrimRing.position.set(0, L.dockH - 0.012 * S, 0.03 * S);
        animGroup.add(dockTrimRing);

        const cradleBay = markNamedPart(makeMesh(
            'charging_cradle_bay',
            makeRecessedPanel(0.28 * S, 0.042 * S, 0.36 * S, 0.034 * S, 0.028 * S, 0.008 * S, { face: '+y' }),
            matTrim
        ));
        cradleBay.position.set(0, L.dockH + 0.006 * S, -0.05 * S);
        animGroup.add(cradleBay);

        const pogoGeo = makeLatheProfile([
            [0, 0], [L.rPin * 1.25, 0], [L.rPin * 1.25, 0.016 * S],
            [L.rPin * 0.85, 0.020 * S], [L.rPin * 0.85, 0.038 * S], [0, 0.042 * S]
        ], lodSeg(12, 8));
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_pogo_pin_${sx > 0 ? 'l' : 'r'}`, pogoGeo, matGold);
            pin.position.set(sx * 0.034 * S, L.dockH - 0.014 * S, -0.045 * S);
            animGroup.add(pin);
        }
        pogoGeo.dispose();

        const chargeBar = makeMesh(
            'dock_charge_led_bar',
            makeRoundedBox(0.18 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4),
            matLed,
            false
        );
        chargeBar.position.set(0, L.dockH + 0.003 * S, 0.21 * S);
        animGroup.add(chargeBar);

        // Rear USB-C charging port detail for back_34 inspection
        const usbRecess = makeMesh(
            'dock_usbc_recess',
            makeRecessedPanel(0.11 * S, 0.048 * S, 0.032 * S, 0.014 * S, 0.020 * S, 0.005 * S, { face: '-z' }),
            matMetal
        );
        usbRecess.position.set(0, L.dockH * 0.44, 0.03 * S - L.dockD * 0.5 + 0.006 * S);
        const usbTongue = makeMesh(
            'dock_usbc_tongue',
            makeRoundedBox(0.056 * S, 0.010 * S, 0.020 * S, 0.003 * S, 2, 2.2),
            matGold
        );
        usbTongue.position.set(0, L.dockH * 0.44, 0.03 * S - L.dockD * 0.5 - 0.002 * S);
        animGroup.add(usbRecess, usbTongue);

        // Front Clinical Spec / Telemetry Plaque
        const plaqueHousing = markNamedPart(makeMesh(
            'dock_telemetry_bezel',
            makeRoundedBox(0.34 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bte_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = ledHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F2FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('BTE-PRO 312', 28, 58, 260);
            ctx2d.fillStyle = ledHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('98%  |  BT 5.3  |  T-COIL', 28, 104, 320);
            // Stylized audiogram bars on right
            const bars = [0.42, 0.68, 0.85, 0.74, 0.92, 0.62];
            for (let i = 0; i < bars.length; i++) {
                const bh = Math.round(bars[i] * 78);
                ctx2d.fillStyle = i >= 4 ? ledHex : '#64748B';
                ctx2d.fillRect(368 + i * 20, 126 - bh, 12, bh);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
            nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('dock_telemetry_face', plaqueHousing, matPlaque, [0.295 * S, 0.076 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Main BTE Hearing Aid Assembly ----
    const devicePivot = markNamedPart(mountPivotAtLocal('device_pivot', animGroup, [0, L.baseOffsetY, 0], {
        role: 'showcase_hero', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Primary Contoured BTE Housing (Organic Crescent Loft in Y-Z plane)
    const housingPath = [
        [0, 0.03 * S, -0.05 * S],
        [0, 0.14 * S, -0.10 * S],
        [0, 0.30 * S, -0.165 * S],
        [0, 0.49 * S, -0.185 * S],
        [0, 0.68 * S, -0.145 * S],
        [0, 0.81 * S, -0.065 * S],
        [0, 0.875 * S, 0.005 * S]
    ];
    const housingStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.078 * S },
        { t: 0.16, profile: 'circle', scaleX: 0.080 * S, scaleY: 0.118 * S },
        { t: 0.38, profile: 'circle', scaleX: 0.094 * S, scaleY: 0.144 * S },
        { t: 0.56, profile: 'circle', scaleX: 0.096 * S, scaleY: 0.148 * S },
        { t: 0.76, profile: 'circle', scaleX: 0.084 * S, scaleY: 0.128 * S },
        { t: 0.91, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.096 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.060 * S }
    ];
    const bteHousing = markNamedPart(makeMesh(
        'bte_main_housing',
        makeLoftSurface(housingPath, housingStations, {
            tubularSeg: lodSeg(26, 16), radialSeg: lodSeg(18, 12),
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matShell
    ));
    devicePivot.add(bteHousing);

    // Brushed Metallic Spine Inlay Strip wrapping rear curve (-Z)
    const spinePath = [
        [0, 0.15 * S, -0.205 * S],
        [0, 0.31 * S, -0.296 * S],
        [0, 0.50 * S, -0.324 * S],
        [0, 0.69 * S, -0.264 * S],
        [0, 0.82 * S, -0.148 * S]
    ];
    const spineInlay = markNamedPart(makeMesh(
        'bte_spine_inlay',
        makeTaperedTube(spinePath, [0.024 * S, 0.036 * S, 0.038 * S, 0.032 * S, 0.022 * S], lodSeg(18, 12), 10, {
            profile: 'd_trim', aspect: 0.52, normalHint: [0, 0, -1], widthHint: [1, 0, 0]
        }),
        matMetal
    ));
    devicePivot.add(spineInlay);

    // Side Contour Accent Trim Plates (L / R) for clean 3-quarter specular contrast
    for (const sx of [-1, 1]) {
        const sidePlate = makeMesh(
            `bte_side_inlay_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.34 * S, 0.11 * S, 0.008 * S, 2, 2.5),
            matMetal
        );
        sidePlate.position.set(sx * 0.088 * S, 0.49 * S, -0.175 * S);
        sidePlate.rotation.x = 0.08;
        devicePivot.add(sidePlate);
    }

    // Bottom Charging Contact Pads (mate with dock pogo pins)
    const padGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.015 * S], [0, 0.015 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        const contactPad = makeMesh(`bte_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matGold);
        contactPad.position.set(sx * 0.034 * S, 0.024 * S, -0.045 * S);
        devicePivot.add(contactPad);
    }
    padGeo.dispose();

    // ---- 3. Dual Directional Microphone Grilles, Tactile Rocker Switch & Status LED ----
    const micPositions = [
        { name: 'mic_port_upper', y: 0.72 * S, z: -0.252 * S, rx: 0.52 },
        { name: 'mic_port_lower', y: 0.62 * S, z: -0.296 * S, rx: 0.34 }
    ];
    for (const mp of micPositions) {
        const micBezel = makeMesh(
            `${mp.name}_bezel`,
            makeRecessedPanel(0.058 * S, 0.034 * S, 0.024 * S, 0.008 * S, 0.014 * S, 0.004 * S, { face: '-z' }),
            matMetal
        );
        micBezel.position.set(0, mp.y, mp.z);
        micBezel.rotation.x = mp.rx;
        const micMesh = makeMesh(
            `${mp.name}_screen`,
            makeRoundedBox(0.040 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.2),
            matTrim
        );
        micMesh.position.set(0, mp.y, mp.z + 0.003 * S);
        micMesh.rotation.x = mp.rx;
        devicePivot.add(micBezel, micMesh);
    }

    // Tactile Volume / Program Rocker Switch on outer rear spine
    const rockerBase = markNamedPart(makeMesh(
        'bte_rocker_bezel',
        makeRoundedBox(0.056 * S, 0.165 * S, 0.036 * S, 0.012 * S, 2, 2.5),
        matTrim
    ));
    rockerBase.position.set(0, 0.46 * S, -0.326 * S);
    rockerBase.rotation.x = -0.05;
    const rockerCap = makeMesh(
        'bte_rocker_switch',
        makeRoundedBox(0.042 * S, 0.142 * S, 0.028 * S, 0.010 * S, 2, 2.6),
        matMetal
    );
    rockerCap.position.set(0, 0.46 * S, -0.338 * S);
    rockerCap.rotation.x = -0.05;
    const pipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const pipUp = makeMesh('bte_rocker_pip_up', pipGeo, matShell);
    pipUp.position.set(0, 0.505 * S, -0.351 * S);
    const pipDown = makeMesh('bte_rocker_pip_down', pipGeo, matShell);
    pipDown.position.set(0, 0.415 * S, -0.348 * S);
    pipGeo.dispose();
    devicePivot.add(rockerBase, rockerCap, pipUp, pipDown);

    // Status LED & Energy Core Pivot (Localized <= 10% accent)
    const ledBezel = makeMesh(
        'bte_status_led_bezel',
        makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    ledBezel.position.set(0, 0.805 * S, -0.172 * S);
    ledBezel.rotation.x = 0.72;
    devicePivot.add(ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', devicePivot, [0, 0.812 * S, -0.180 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledLens = makeMesh(
        'bte_status_led_lens',
        makeRoundedBox(0.020 * S, 0.020 * S, 0.014 * S, 0.006 * S, 2, 2.4),
        matLed,
        false
    );
    ledLens.rotation.x = 0.72;
    corePivot.add(ledLens);

    // ---- 4. Hinged Lower Battery Door & Size-312 Zinc-Air Button Cell ----
    const batteryCavity = makeMesh(
        'bte_battery_cavity',
        makeRecessedPanel(0.115 * S, 0.145 * S, 0.055 * S, 0.016 * S, 0.038 * S, 0.006 * S, { face: '-z' }),
        matTrim
    );
    batteryCavity.position.set(0, 0.215 * S, -0.228 * S);
    batteryCavity.rotation.x = -0.32;
    devicePivot.add(batteryCavity);

    const batteryDoorPivot = markNamedPart(mountPivotAtLocal('battery_door_pivot', devicePivot, [0, 0.125 * S, -0.218 * S], {
        role: 'battery_door', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [0, L.doorMaxDeg] }, defaultOpenRatio: batteryDoorOpen
    }));
    const openRad = THREE.MathUtils.degToRad(batteryDoorOpen * L.doorMaxDeg);
    const doorOffset = makeOffsetGroup(batteryDoorPivot, 'battery_door_offset', { rot: [openRad, 0, 0] });

    const doorShell = markNamedPart(makeMesh(
        'bte_battery_door_shell',
        makeRoundedBox(0.112 * S, 0.155 * S, 0.052 * S, 0.020 * S, 3, 2.5),
        matShell
    ));
    doorShell.position.set(0, 0.082 * S, -0.026 * S);
    doorShell.rotation.x = -0.26;
    const doorLip = makeMesh(
        'bte_battery_door_lip',
        makeRoundedBox(0.062 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    doorLip.position.set(0, 0.152 * S, -0.068 * S);
    const cellGeo = makeLatheProfile([
        [0, 0], [L.rBattery, 0], [L.rBattery, 0.036 * S], [L.rBattery * 0.92, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(18, 12));
    const batteryCell = markNamedPart(makeMesh('bte_zinc_air_cell', cellGeo, matMetal));
    batteryCell.rotation.z = Math.PI * 0.5;
    batteryCell.position.set(0.020 * S, 0.088 * S, 0.012 * S);
    cellGeo.dispose();

    const batteryContact = makeMesh(
        'bte_battery_contact_clip',
        makeRoundedBox(0.014 * S, 0.085 * S, 0.042 * S, 0.004 * S, 2, 2.2),
        matGold
    );
    batteryContact.position.set(-0.032 * S, 0.088 * S, 0.012 * S);
    doorOffset.add(doorShell, doorLip, batteryCell, batteryContact);

    // ---- 5. Upper Acoustic Collar, Translucent Earhook & Curved Sound Tube ----
    const collarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.045 * S],
        [0.050 * S, 0.072 * S], [0.046 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(18, 12));
    const hookCollar = markNamedPart(makeMesh('bte_earhook_collar', collarGeo, matMetal));
    hookCollar.position.set(0, 0.845 * S, -0.012 * S);
    hookCollar.rotation.x = 0.54;
    devicePivot.add(hookCollar);
    collarGeo.dispose();

    const collarRing = makeMesh(
        'bte_earhook_lock_ring',
        new THREE.TorusGeometry(0.052 * S, 0.009 * S, 8, lodSeg(18, 12)),
        matGold
    );
    collarRing.position.set(0, 0.875 * S, 0.006 * S);
    collarRing.rotation.x = Math.PI * 0.5 + 0.54;
    devicePivot.add(collarRing);

    // Translucent Ergonomic Earhook arching over the ear (+Y -> +Z)
    const earhookPoints = [
        [0, 0.885 * S, 0.012 * S],
        [0, 0.995 * S, 0.082 * S],
        [0, 1.075 * S, 0.185 * S],
        [0, 1.055 * S, 0.295 * S],
        [0, 0.955 * S, 0.365 * S],
        [0, 0.855 * S, 0.388 * S]
    ];
    const earhook = markNamedPart(makeMesh(
        'bte_translucent_earhook',
        makeTaperedTube(earhookPoints, [0.044 * S, 0.040 * S, 0.036 * S, 0.032 * S, 0.027 * S, 0.022 * S], lodSeg(22, 14), lodSeg(14, 10), {
            profile: 'round', capEnds: true
        }),
        matGlass
    ));
    devicePivot.add(earhook);

    // Fine Curved Acoustic Sound Tube leading down into ear-canal tip
    const tubePoints = [
        [0, 0.875 * S, 0.385 * S],
        [0.010 * S, 0.745 * S, 0.402 * S],
        [0.028 * S, 0.615 * S, 0.398 * S],
        [0.056 * S, 0.505 * S, 0.376 * S],
        [0.094 * S, 0.455 * S, 0.348 * S]
    ];
    const soundTube = markNamedPart(makeMesh(
        'bte_acoustic_sound_tube',
        makeTaperedTube(tubePoints, [L.rTube * 1.15, L.rTube, L.rTube, L.rTube, L.rTube * 0.95], lodSeg(20, 12), lodSeg(12, 8), {
            profile: 'round', capEnds: true
        }),
        matGlass
    ));
    devicePivot.add(soundTube);

    // ---- 6. Structure Variant: Open Silicone Dome vs. Custom Acrylic Earmold ----
    const tipAnchorPos = [0.094 * S, 0.455 * S, 0.348 * S];
    const tipPivot = markNamedPart(mountPivotAtLocal('ear_tip_pivot', devicePivot, tipAnchorPos, {
        role: 'ear_tip_mount', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y', 'z'], limitsDeg: { y: [-20, 20], z: [-15, 15] }
    }));

    if (tipStyle === 'open_dome') {
        // Metallic receiver coupler + double-flange translucent silicone dome + ceramic wax guard + retention lock
        const couplerGeo = makeLatheProfile([
            [0, -0.025 * S], [0.022 * S, -0.025 * S], [0.026 * S, 0.012 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
        ], lodSeg(14, 10));
        const coupler = makeMesh('eartip_receiver_coupler', couplerGeo, matTrim);
        coupler.rotation.z = -Math.PI * 0.42;
        tipPivot.add(coupler);
        couplerGeo.dispose();

        const outerDomeGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rDome * 0.96, -0.028 * S], [L.rDome, -0.008 * S],
            [L.rDome * 0.84, 0.032 * S], [L.rDome * 0.44, 0.056 * S], [0, 0.062 * S]
        ], lodSeg(18, 12));
        const outerDome = markNamedPart(makeMesh('eartip_silicone_dome_outer', outerDomeGeo, matGlass));
        outerDome.rotation.z = -Math.PI * 0.42;
        outerDome.position.set(0.018 * S, -0.004 * S, 0);
        tipPivot.add(outerDome);
        outerDomeGeo.dispose();

        const innerDomeGeo = makeLatheProfile([
            [0, 0.026 * S], [L.rDome * 0.64, 0.006 * S], [L.rDome * 0.68, 0.026 * S],
            [L.rDome * 0.46, 0.058 * S], [0, 0.070 * S]
        ], lodSeg(16, 10));
        const innerDome = makeMesh('eartip_silicone_dome_inner', innerDomeGeo, matGlass);
        innerDome.rotation.z = -Math.PI * 0.42;
        innerDome.position.set(0.036 * S, -0.008 * S, 0);
        tipPivot.add(innerDome);
        innerDomeGeo.dispose();

        const waxGuardGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
        ], lodSeg(12, 8));
        const waxGuard = makeMesh('eartip_ceramic_wax_guard', waxGuardGeo, matCeramic);
        waxGuard.rotation.z = -Math.PI * 0.42;
        waxGuard.position.set(0.072 * S, -0.018 * S, 0);
        tipPivot.add(waxGuard);
        waxGuardGeo.dispose();

        // Concha retention lock filament curving smoothly below the dome
        const lockTail = makeMesh(
            'eartip_retention_tail',
            makeTaperedTube([
                [0.004 * S, -0.012 * S, 0],
                [-0.012 * S, -0.078 * S, -0.024 * S],
                [-0.018 * S, -0.128 * S, -0.088 * S],
                [-0.008 * S, -0.112 * S, -0.142 * S]
            ], [0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], lodSeg(14, 10), 8, { profile: 'round', capEnds: true }),
            matGlass
        );
        tipPivot.add(lockTail);
    } else {
        // Sculpted Custom Acrylic Earmold + Canal Nozzle + Vent Port + ID Dot + Removal Filament
        const conchaShell = markNamedPart(makeMesh(
            'earmold_concha_shell',
            makeSmoothBlob(0.082 * S, { wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8), amp: 0.14, freq: 2.2, scaleX: 0.85, scaleY: 1.18, scaleZ: 1.05, seed: 42 }),
            matGlass
        ));
        conchaShell.position.set(0.018 * S, -0.024 * S, -0.012 * S);
        tipPivot.add(conchaShell);

        const canalNozzleGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.044 * S, 0.055 * S], [0.032 * S, 0.105 * S], [0.020 * S, 0.122 * S], [0, 0.125 * S]
        ], lodSeg(16, 10));
        const canalNozzle = markNamedPart(makeMesh('earmold_canal_nozzle', canalNozzleGeo, matGlass));
        canalNozzle.rotation.z = -Math.PI * 0.44;
        canalNozzle.position.set(0.022 * S, -0.014 * S, 0.002 * S);
        tipPivot.add(canalNozzle);
        canalNozzleGeo.dispose();

        const ventPort = makeMesh(
            'earmold_acoustic_vent',
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], lodSeg(10, 8)),
            matTrim
        );
        ventPort.rotation.z = -Math.PI * 0.44;
        ventPort.position.set(0.118 * S, -0.038 * S, -0.012 * S);
        tipPivot.add(ventPort);

        const idDot = makeMesh('earmold_side_id_dot', new THREE.SphereGeometry(0.016 * S, 10, 8), matIdDot);
        idDot.position.set(-0.042 * S, -0.018 * S, -0.028 * S);
        tipPivot.add(idDot);

        const pullFilament = makeMesh(
            'earmold_removal_filament',
            makeTaperedTube([
                [-0.030 * S, -0.072 * S, -0.014 * S],
                [-0.056 * S, -0.118 * S, 0.018 * S],
                [-0.078 * S, -0.145 * S, 0.058 * S]
            ], [0.008 * S, 0.007 * S, 0.007 * S], lodSeg(12, 8), 8, { profile: 'round', capEnds: true }),
            matGlass
        );
        const pullBead = makeMesh('earmold_removal_bead', new THREE.SphereGeometry(L.rBead, 10, 8), matMetal);
        pullBead.position.set(-0.078 * S, -0.145 * S, 0.058 * S);
        tipPivot.add(pullFilament, pullBead);
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.baseOffsetY + 1.20 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(devicePivot, { name: 'col_bte_hearing_aid', type: 'box', parentNode: devicePivot, layer: 'prop' });
    if (hasChargingDock) {
        addAutoCollider(animGroup, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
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