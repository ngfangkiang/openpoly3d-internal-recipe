// Asset: smart_hearing_aid | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Behind-The-Ear (RIC) Smart Hearing Aid with magnetic charging dock, acoustic tube, silicone dome & orbital wave ring.
export const meta = {
    id: 'smart_hearing_aid',
    name: 'Smart RIC Hearing Aid Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['medical', 'hearing_aid', 'wearable', 'audio', 'clinical', 'ecommerce', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_pearl', options: ['clinical_pearl', 'champagne_gold', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasAcousticRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Pearl Docked', values: { colorway: 'clinical_pearl', accentColor: '', bodyThickness: 1.0, hasChargingDock: true, hasAcousticRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Countertop', values: { colorway: 'clinical_pearl', accentColor: '', bodyThickness: 0.85, hasChargingDock: false, hasAcousticRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Champagne Gold Flagship', values: { colorway: 'champagne_gold', accentColor: '', bodyThickness: 1.20, hasChargingDock: true, hasAcousticRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Telemetry', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyThickness: 1.05, hasChargingDock: true, hasAcousticRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio Dock Clean', values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', bodyThickness: 0.95, hasChargingDock: true, hasAcousticRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['smart_charging_case', 'wireless_earbuds_pro', 'digital_stethoscope_pro', 'smart_health_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_pearl', 'champagne_gold', 'obsidian_pro'], 'clinical_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.85, 1.20, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasAcousticRing = options.hasAcousticRing !== undefined ? Boolean(options.hasAcousticRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasChargingDock, hasAcousticRing, nightMode, scale: S });

    const PALETTES = {
        clinical_pearl: { shell: '#EEF3F7', metal: '#B8C4D0', dock: '#272E38', trim: '#525964', silicone: '#DCE5EE', gold: '#D4A24C', glow: '#00E5FF' },
        champagne_gold: { shell: '#E7D5BE', metal: '#D4A24C', dock: '#2A2522', trim: '#5A4A3E', silicone: '#EDE2D3', gold: '#E0B562', glow: '#FF9E2C' },
        obsidian_pro: { shell: '#343B46', metal: '#8E9BAA', dock: '#1E222A', trim: '#464F5C', silicone: '#4A525E', gold: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyThickness,
        hasChargingDock,
        hasAcousticRing,
        dockW: 0.68 * S,
        dockH: (hasChargingDock ? 0.17 : 0.085) * S,
        dockD: 0.56 * S,
        cradleY: (hasChargingDock ? 0.165 : 0.080) * S,
        aidBaseY: (hasChargingDock ? 0.155 : 0.072) * S,
        aidH: 0.72 * S,
        aidHalfW: 0.095 * S * bodyThickness,
        aidHalfD: 0.125 * S * bodyThickness,
        shellMidY: (hasChargingDock ? 0.50 : 0.42) * S,
        topAnchorY: (hasChargingDock ? 1.12 : 1.04) * S,
        rOrbit: 0.52 * S,
        rPin: 0.011 * S,
        rDomeOuter: 0.088 * S,
        rDomeInner: 0.068 * S
    });

    const matShell = makeMat('mat_aid_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_aid_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDock = makeMat('mat_aid_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matTrimDark = makeMat('mat_aid_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.18, microKind: 'knurled_grip'
    });
    const matGold = makeMat('mat_aid_contacts', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSilicone = makeMat('mat_aid_silicone', 'organic_skin', {
        color: pal.silicone, roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_aid_glass', 'glass_clear', {
        color: '#CFEAF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_aid_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aid_shell) matByName.mat_aid_shell.color.set(p.shell);
        if (matByName.mat_aid_metal) matByName.mat_aid_metal.color.set(p.metal);
        if (matByName.mat_aid_dock) matByName.mat_aid_dock.color.set(p.dock);
        if (matByName.mat_aid_trim) matByName.mat_aid_trim.color.set(p.trim);
        if (matByName.mat_aid_silicone) matByName.mat_aid_silicone.color.set(p.silicone);
        if (matByName.mat_aid_contacts) matByName.mat_aid_contacts.color.set(p.gold);
        if (matByName.mat_aid_glow) {
            matByName.mat_aid_glow.color.set(g);
            setDayEmissive(matByName.mat_aid_glow, g, 0.35);
            setNightEmissive(matByName.mat_aid_glow, g, 1.45);
        }
    });

    // ---- 1. Charging Dock or Minimalist Magnetic Display Puck ----
    if (hasChargingDock) {
        const dockBody = markNamedPart(makeMesh(
            'charging_dock_body',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.042 * S, 3, 2.6),
            matDock
        ));
        dockBody.position.set(0, L.dockH * 0.5 + 0.014 * S, 0);
        animGroup.add(dockBody);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.38), 0.014 * S, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockTopPlate = markNamedPart(makeMesh(
            'dock_top_trim_plate',
            makeRoundedBox(L.dockW * 0.88, 0.022 * S, L.dockD * 0.86, 0.012 * S, 2, 2.6),
            matMetal
        ));
        dockTopPlate.position.set(0, L.dockH + 0.018 * S, 0);
        animGroup.add(dockTopPlate);

        const cradleBay = markNamedPart(makeMesh(
            'dock_cradle_bay',
            makeRecessedPanel(0.30 * S, 0.036 * S, 0.34 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }),
            matDock
        ));
        cradleBay.position.set(0, L.dockH + 0.020 * S, -0.02 * S);
        animGroup.add(cradleBay);

        const pinGeo = makeLatheProfile([
            [0, 0], [L.rPin, 0], [L.rPin, 0.026 * S], [L.rPin * 0.65, 0.034 * S], [0, 0.034 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_pogo_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matGold);
            pin.position.set(sx * 0.036 * S, L.dockH + 0.004 * S, -0.055 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const ledStrip = makeMesh(
            'dock_charge_led_bar',
            makeRoundedBox(0.18 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGlow, false
        );
        ledStrip.position.set(0, L.dockH + 0.018 * S, L.dockD * 0.43 + 0.004 * S);
        animGroup.add(ledStrip);

        const plaqueHousing = markNamedPart(makeMesh(
            'dock_telemetry_bezel',
            makeRoundedBox(0.32 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, dockBody, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matTelemetryDecal = makeCanvasDecal('mat_aid_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('AUDIOPRO X1', 28, 66, 290);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('98%', 380, 64, 100);
            const bars = [0.45, 0.78, 0.95, 0.65, 0.88, 0.52, 0.72, 0.40];
            for (let i = 0; i < bars.length; i++) {
                const bh = Math.round(44 * bars[i]);
                ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#7DD3FC';
                ctx2d.fillRect(30 + i * 26, 134 - bh, 16, bh);
            }
            ctx2d.fillStyle = '#94A3B8';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('RIC · BT 5.4', 260, 128, 220);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_telemetry_screen', plaqueHousing, matTelemetryDecal, [0.275 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearUsbPort = markNamedPart(makeMesh(
            'dock_usbc_recess',
            makeRecessedPanel(0.14 * S, 0.056 * S, 0.032 * S, 0.018 * S, 0.020 * S, 0.006 * S),
            matTrimDark
        ));
        rearUsbPort.rotation.y = Math.PI;
        rearUsbPort.position.set(0, L.dockH * 0.48 + 0.014 * S, -L.dockD * 0.5 + 0.010 * S);
        animGroup.add(rearUsbPort);

        const usbTongue = makeMesh('dock_usbc_tongue', makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4), matMetal);
        usbTongue.position.set(0, L.dockH * 0.48 + 0.014 * S, -L.dockD * 0.5 + 0.004 * S);
        animGroup.add(usbTongue);
    } else {
        const puckGeo = makeLatheProfile([
            [0, 0], [0.25 * S, 0], [0.26 * S, 0.016 * S], [0.24 * S, 0.068 * S],
            [0.21 * S, 0.082 * S], [0.14 * S, 0.074 * S], [0, 0.074 * S]
        ], 24);
        const puck = markNamedPart(makeMesh('minimal_display_puck', puckGeo, matDock));
        animGroup.add(puck);

        const puckRingGeo = new THREE.TorusGeometry(0.225 * S, 0.012 * S, 10, 28);
        const puckRing = makeMesh('minimal_puck_trim_ring', puckRingGeo, matMetal);
        puckRing.rotation.x = Math.PI * 0.5;
        puckRing.position.set(0, 0.076 * S, 0);
        animGroup.add(puckRing);
        puckRingGeo.dispose();
    }

    // ---- 2. Sculpted Ergonomic BTE / RIC Hearing Aid Housing ----
    const makeOvalProfile = (rx, rz, segs = 14) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.84) * rx;
            const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.88) * rz;
            pts.push([sx, sz]);
        }
        return pts;
    };

    const y0 = L.aidBaseY;
    const h = L.aidH;
    const shellPath = [
        [0, y0 + 0.01 * S, -0.02 * S],
        [0, y0 + h * 0.16, -0.075 * S],
        [0, y0 + h * 0.38, -0.125 * S],
        [0, y0 + h * 0.62, -0.115 * S],
        [0, y0 + h * 0.84, -0.045 * S],
        [0, y0 + h * 0.96, 0.055 * S],
        [0, y0 + h * 1.00, 0.125 * S]
    ];

    const sHeel = makeOvalProfile(L.aidHalfW * 0.62, L.aidHalfD * 0.64);
    const sBelly = makeOvalProfile(L.aidHalfW * 0.98, L.aidHalfD * 1.02);
    const sMid = makeOvalProfile(L.aidHalfW * 1.06, L.aidHalfD * 1.10);
    const sUpper = makeOvalProfile(L.aidHalfW * 0.88, L.aidHalfD * 0.92);
    const sNeck = makeOvalProfile(L.aidHalfW * 0.56, L.aidHalfD * 0.58);
    const sCoupler = makeOvalProfile(L.aidHalfW * 0.36, L.aidHalfD * 0.38);

    const shellGeo = makeLoftSurface(shellPath, [
        { t: 0.00, profile: sHeel, scale: 0.85 },
        { t: 0.16, profile: sBelly, scale: 1.0 },
        { t: 0.42, profile: sMid, scale: 1.0 },
        { t: 0.70, profile: sUpper, scale: 1.0 },
        { t: 0.88, profile: sNeck, scale: 1.0 },
        { t: 1.00, profile: sCoupler, scale: 0.92 }
    ], { tubularSeg: 26, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });

    const aidHousing = markNamedPart(makeMesh('hearing_aid_housing', shellGeo, matShell));
    animGroup.add(aidHousing);

    // Sculpted rear metallic spine inlay seam (gives premium dual-material contour on back_34 & side)
    const spinePoints = [
        [0, y0 + h * 0.10, -0.095 * S - L.aidHalfD * 0.50],
        [0, y0 + h * 0.34, -0.135 * S - L.aidHalfD * 0.92],
        [0, y0 + h * 0.60, -0.125 * S - L.aidHalfD * 0.90],
        [0, y0 + h * 0.84, -0.055 * S - L.aidHalfD * 0.68],
        [0, y0 + h * 0.97, 0.040 * S - L.aidHalfD * 0.36]
    ];
    const spineStrip = markNamedPart(makeMesh(
        'aid_metallic_spine_trim',
        makeTaperedTube(spinePoints, [0.022 * S, 0.032 * S, 0.034 * S, 0.028 * S, 0.020 * S], 18, 8, {
            profile: 'd_trim', widthHint: [1, 0, 0], capEnds: true
        }),
        matMetal
    ));
    animGroup.add(spineStrip);

    // Side brushed-metal ergonomic grip inlays on both flanks
    for (const sx of [-1, 1]) {
        const flankInlay = makeMesh(
            `aid_flank_inlay_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, 0.24 * S, 0.088 * S, 0.010 * S, 2, 2.5),
            matMetal
        );
        flankInlay.position.set(sx * (L.aidHalfW * 0.92), y0 + h * 0.44, -0.115 * S);
        flankInlay.rotation.x = 0.08;
        animGroup.add(flankInlay);
    }

    // Tactile Volume Rocker Switch Assembly on rear spine (-Z)
    const rockerBezel = markNamedPart(makeMesh(
        'aid_volume_rocker_bezel',
        makeRecessedPanel(0.068 * S, 0.165 * S, 0.032 * S, 0.014 * S, 0.016 * S, 0.005 * S),
        matTrimDark
    ));
    rockerBezel.rotation.set(-0.14, Math.PI, 0);
    rockerBezel.position.set(0, y0 + h * 0.56, -0.122 * S - L.aidHalfD * 0.94);
    animGroup.add(rockerBezel);

    const rockerPaddle = markNamedPart(makeMesh(
        'aid_volume_rocker_paddle',
        makeRoundedBox(0.042 * S, 0.125 * S, 0.026 * S, 0.009 * S, 2, 2.5),
        matMetal
    ));
    rockerPaddle.rotation.x = 0.14;
    rockerPaddle.position.set(0, y0 + h * 0.56, -0.128 * S - L.aidHalfD * 1.00);
    animGroup.add(rockerPaddle);

    const tactileDot = makeMesh('aid_rocker_tactile_dot', new THREE.SphereGeometry(0.009 * S, 8, 6), matShell);
    tactileDot.position.set(0, y0 + h * 0.61, -0.136 * S - L.aidHalfD * 1.04);
    animGroup.add(tactileDot);

    // Dual Directional Microphone Grilles (top-rear & upper-front shoulders)
    const micRearPort = markNamedPart(makeMesh(
        'aid_mic_grille_rear',
        makeRecessedPanel(0.062 * S, 0.048 * S, 0.026 * S, 0.010 * S, 0.014 * S, 0.004 * S),
        matTrimDark
    ));
    micRearPort.rotation.set(-0.48, Math.PI, 0);
    micRearPort.position.set(0, y0 + h * 0.80, -0.072 * S - L.aidHalfD * 0.78);
    animGroup.add(micRearPort);

    const micTopPort = markNamedPart(makeMesh(
        'aid_mic_grille_top',
        makeRecessedPanel(0.056 * S, 0.024 * S, 0.048 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }),
        matTrimDark
    ));
    micTopPort.rotation.x = 0.36;
    micTopPort.position.set(0, y0 + h * 0.94 + L.aidHalfD * 0.44, 0.020 * S);
    animGroup.add(micTopPort);

    // Battery Latch & Bottom Gold Charging Contact Pads
    const batteryLatch = makeMesh(
        'aid_battery_door_ridge',
        makeRoundedBox(0.064 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.5),
        matTrimDark
    );
    batteryLatch.rotation.x = -0.22;
    batteryLatch.position.set(0, y0 + h * 0.24, -0.105 * S - L.aidHalfD * 0.82);
    animGroup.add(batteryLatch);

    const padGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`aid_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matGold);
        pad.position.set(sx * 0.036 * S, y0 + 0.022 * S, -0.055 * S);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Status LED Energy Core Pivot on upper rear shoulder
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, y0 + h * 0.70, -0.105 * S - L.aidHalfD * 0.94], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('aid_status_led_jewel', makeRoundedBox(0.022 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.5), matGlow, false));

    // ---- 3. Coupler Ferrule, Clear Earhook, RIC Acoustic Tube & Silicone Ear Dome ----
    const couplerOrigin = [0, y0 + h * 0.99, 0.118 * S];
    const ferruleGeo = makeLatheProfile([
        [0, -0.025 * S], [0.044 * S, -0.025 * S], [0.048 * S, 0.005 * S],
        [0.042 * S, 0.036 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const couplerFerrule = markNamedPart(makeMesh('aid_earhook_coupler', ferruleGeo, matMetal));
    couplerFerrule.position.set(couplerOrigin[0], couplerOrigin[1], couplerOrigin[2]);
    couplerFerrule.rotation.x = Math.PI * 0.42;
    animGroup.add(couplerFerrule);

    const earhookPts = [
        [0, y0 + h * 0.99, 0.115 * S],
        [0, y0 + h * 1.03, 0.215 * S],
        [0, y0 + h * 0.96, 0.305 * S],
        [0, y0 + h * 0.82, 0.345 * S],
        [0, y0 + h * 0.66, 0.330 * S]
    ];
    const earhookMesh = markNamedPart(makeMesh(
        'aid_clear_earhook',
        makeTaperedTube(earhookPts, [0.030 * S, 0.027 * S, 0.024 * S, 0.020 * S, 0.016 * S], 20, 12, { capEnds: true }),
        matGlass
    ));
    animGroup.add(earhookMesh);

    // Thin flexible acoustic receiver tube descending cleanly to the ear canal speaker
    const tubePts = [
        [0, y0 + h * 0.68, 0.332 * S],
        [0.008 * S, y0 + h * 0.50, 0.305 * S],
        [0.022 * S, y0 + h * 0.34, 0.245 * S],
        [0.038 * S, y0 + h * 0.25, 0.175 * S]
    ];
    const acousticTube = markNamedPart(makeMesh(
        'aid_receiver_tube',
        makeTaperedTube(tubePts, [0.015 * S, 0.013 * S, 0.013 * S, 0.014 * S], 18, 10, { capEnds: true }),
        matGlass
    ));
    animGroup.add(acousticTube);

    // Concha retention anchor tail (flexible thin stabilizer curved back toward shell)
    const retentionPts = [
        [0.038 * S, y0 + h * 0.25, 0.175 * S],
        [0.048 * S, y0 + h * 0.16, 0.120 * S],
        [0.030 * S, y0 + h * 0.12, 0.045 * S],
        [0.012 * S, y0 + h * 0.15, -0.015 * S]
    ];
    const retentionTail = makeMesh(
        'aid_retention_lock_tail',
        makeTaperedTube(retentionPts, [0.010 * S, 0.008 * S, 0.007 * S, 0.006 * S], 14, 8, { capEnds: true }),
        matSilicone
    );
    animGroup.add(retentionTail);

    // Receiver Speaker Pod + Double-Flange Soft Silicone Ear Dome
    const domeAnchor = [0.042 * S, y0 + h * 0.25, 0.175 * S];
    const receiverPodGeo = makeLatheProfile([
        [0, -0.030 * S], [0.032 * S, -0.030 * S], [0.038 * S, 0.010 * S],
        [0.034 * S, 0.045 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const receiverPod = markNamedPart(makeMesh('aid_receiver_speaker_pod', receiverPodGeo, matMetal));
    receiverPod.position.set(domeAnchor[0], domeAnchor[1], domeAnchor[2]);
    receiverPod.rotation.set(0, 0, -Math.PI * 0.44);
    animGroup.add(receiverPod);

    const domeGeo = makeLatheProfile([
        [0, 0.0],
        [L.rDomeOuter * 0.55, 0.005 * S],
        [L.rDomeOuter, 0.022 * S],
        [L.rDomeOuter * 0.94, 0.048 * S],
        [L.rDomeInner * 0.78, 0.058 * S],
        [L.rDomeInner, 0.082 * S],
        [L.rDomeInner * 0.72, 0.112 * S],
        [L.rDomeInner * 0.34, 0.126 * S],
        [0, 0.128 * S]
    ], 20);
    const siliconeDome = markNamedPart(makeMesh('aid_silicone_ear_dome', domeGeo, matSilicone));
    siliconeDome.position.set(domeAnchor[0] + 0.022 * S, domeAnchor[1] + 0.004 * S, domeAnchor[2]);
    siliconeDome.rotation.set(0, 0, -Math.PI * 0.44);
    animGroup.add(siliconeDome);

    const waxGuard = makeMesh(
        'aid_acoustic_wax_guard',
        makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.012 * S], [0, 0.012 * S]], 12),
        matTrimDark
    );
    waxGuard.position.set(domeAnchor[0] + 0.140 * S, domeAnchor[1] + 0.026 * S, domeAnchor[2]);
    waxGuard.rotation.set(0, 0, -Math.PI * 0.44);
    animGroup.add(waxGuard);

    // Subtle cradle rest post under the earhook/receiver arch when docked
    const cradlePost = makeMesh(
        'aid_front_cradle_rest',
        makeRoundedBox(0.052 * S, 0.14 * S, 0.052 * S, 0.012 * S, 2, 2.5),
        matMetal
    );
    cradlePost.position.set(0.028 * S, L.cradleY + 0.055 * S, 0.145 * S);
    animGroup.add(cradlePost);

    // ---- 4. Optional Orbiting Acoustic Wave Showcase Halo ----
    if (hasAcousticRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shellMidY, 0.04 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 10, 32);
        const orbitRing = makeMesh('acoustic_wave_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(0.52, 0, -0.28);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const pulseGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const node = makeMesh(`acoustic_pulse_node_${sgn > 0 ? 'l' : 'r'}`, pulseGeo, matGlow, false);
            node.position.set(sgn * L.rOrbit * 0.96, sgn * 0.14 * S, 0);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        pulseGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hearing_aid_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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