// Asset: lavalier_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade wireless studio lavalier microphone with OLED VU display, hinged lapel clip, interchangeable windscreens, and optional magnetic charging dock.

export const meta = {
    id: 'lavalier_mic',
    name: 'Wireless Studio Lavalier Mic',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'audio_equipment'],
    sceneTags: ['lavalier', 'microphone', 'audio', 'creator', 'studio', 'electronics', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'creator_pearl', 'pro_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        windscreenType: { type: 'select', group: 'structure', default: 'foam_cap', options: ['none', 'foam_cap', 'furry_deadcat'] },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Graphite Kit', values: { colorway: 'studio_graphite', accentColor: '', bodyThickness: 0.22, windscreenType: 'foam_cap', hasChargingDock: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pearl Clip-On', values: { colorway: 'creator_pearl', accentColor: '', bodyThickness: 0.18, windscreenType: 'none', hasChargingDock: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Outdoor Deadcat', values: { colorway: 'pro_titanium', accentColor: '', bodyThickness: 0.28, windscreenType: 'furry_deadcat', hasChargingDock: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Broadcast Night', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyThickness: 0.24, windscreenType: 'foam_cap', hasChargingDock: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vlog Pearl Deadcat', values: { colorway: 'creator_pearl', accentColor: '#FF3B6B', bodyThickness: 0.20, windscreenType: 'furry_deadcat', hasChargingDock: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_boom_arm', 'podcast_mixer_console', 'wireless_receiver_rx', 'usb_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'creator_pearl', 'pro_titanium'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.28, 0.22);
    const windscreenType = pick(options.windscreenType, ['none', 'foam_cap', 'furry_deadcat'], 'foam_cap');
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, windscreenType, hasChargingDock, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: { body: '#2B313B', trim: '#1B1F26', metal: '#8E99A8', foam: '#252930', fur: '#5C636E', dock: '#20242C', glow: '#00E5FF', rec: '#FF3B6B' },
        creator_pearl: { body: '#EAECEF', trim: '#323842', metal: '#B8C4D0', foam: '#383E48', fur: '#D9DCE2', dock: '#D8DDE4', glow: '#2F6FD6', rec: '#FF3B6B' },
        pro_titanium: { body: '#5A626E', trim: '#23272E', metal: '#C4CCD4', foam: '#2D3138', fur: '#7B8088', dock: '#2B3038', glow: '#FF9E2C', rec: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockHVal = hasChargingDock ? 0.20 * S : 0;
    const micBaseYVal = hasChargingDock ? (dockHVal - 0.032 * S) : 0;
    const bodyHVal = 0.72 * S;
    const bodyWVal = 0.54 * S;
    const bodyDVal = bodyThickness * S;

    const L = strictLayout({
        S,
        hasChargingDock,
        dockW: 0.76 * S,
        dockH: dockHVal,
        dockD: 0.56 * S,
        micBaseY: micBaseYVal,
        bodyW: bodyWVal,
        bodyH: bodyHVal,
        bodyD: bodyDVal,
        bodyY: micBaseYVal + bodyHVal * 0.5,
        bodyTopY: micBaseYVal + bodyHVal,
        rCapsule: 0.115 * S,
        capsuleH: 0.19 * S,
        rJack: 0.044 * S,
        rDial: 0.068 * S,
        clipHingeY: micBaseYVal + bodyHVal * 0.58,
        clipHingeZ: -bodyDVal * 0.5 - 0.048 * S,
        rSpring: 0.024 * S
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_mic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFoam = makeMat('mat_mic_foam', 'cloth_accent', {
        color: windscreenType === 'furry_deadcat' ? pal.fur : pal.foam,
        roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matDock = makeMat('mat_mic_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRecGlow = makeMat('mat_mic_rec_led', 'emissive_core', {
        color: pal.rec, roughness: 0.14, metalness: 0.06,
        emissive: pal.rec, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: pal.rec, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.rec, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
        if (matByName.mat_mic_dock) matByName.mat_mic_dock.color.set(p.dock);
        if (matByName.mat_mic_foam) {
            matByName.mat_mic_foam.color.set(applied.windscreenType === 'furry_deadcat' ? p.fur : p.foam);
        }
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.35);
            setNightEmissive(matByName.mat_mic_glow, g, 1.45);
        }
    });

    // ---- 1. Optional Magnetic Charging / Showcase Dock ----
    if (L.hasChargingDock) {
        const dockBase = markNamedPart(makeMesh(
            'dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.042 * S, 3, roleProfile.smoothness),
            matDock
        ));
        dockBase.position.set(0, L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const dockWell = makeMesh(
            'dock_charging_well',
            makeRecessedPanel(L.bodyW + 0.09 * S, 0.046 * S, L.bodyD + 0.09 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        dockWell.position.set(0, L.dockH + 0.016 * S, 0);
        animGroup.add(dockWell);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.dockW * 0.39), 0.013 * S, sz * (L.dockD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const pogoGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.026 * S], [0.008 * S, 0.034 * S], [0, 0.034 * S]], 10);
        for (let i = -1; i <= 1; i++) {
            const pin = makeMesh(`dock_pogo_pin_${i + 2}`, pogoGeo, matBrass);
            pin.position.set(i * 0.065 * S, L.dockH - 0.018 * S, 0);
            animGroup.add(pin);
        }
        pogoGeo.dispose();

        const dockLed = makeMesh('dock_charge_led', makeRoundedBox(0.18 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGlow, false);
        dockLed.position.set(0, L.dockH * 0.78, L.dockD * 0.5 + 0.004 * S);
        animGroup.add(dockLed);

        const plaqueHousing = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.040 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.012 * S, [0, -0.025 * S, 0], animGroup);

        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LAV-PRO TX', 34, h * 0.44, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('2.4GHz · 32-BIT FLOAT', 34, h * 0.76, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w - 56, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matDockPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dockRearPort = makeMesh(
            'dock_rear_usbc',
            makeRecessedPanel(0.14 * S, 0.068 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
            matTrim
        );
        dockRearPort.position.set(0, L.dockH * 0.48, -L.dockD * 0.5 - 0.006 * S);
        animGroup.add(dockRearPort);
    }

    // ---- 2. Primary Transmitter Body & Protective Grip Bumper ----
    const micBody = markNamedPart(makeMesh(
        'mic_body_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.055 * S, 3, roleProfile.smoothness),
        matBody
    ));
    micBody.position.set(0, L.bodyY, 0);
    animGroup.add(micBody);

    const bumperBand = makeMesh(
        'mic_body_bumper_band',
        makeRoundedBox(L.bodyW + 0.016 * S, L.bodyH * 0.86, L.bodyD * 0.42, 0.022 * S, 2, 2.5),
        matTrim
    );
    bumperBand.position.set(0, L.bodyY, 0);
    animGroup.add(bumperBand);

    // Bottom charging contacts on transmitter
    const padGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (let i = -1; i <= 1; i++) {
        const pad = makeMesh(`mic_bottom_contact_${i + 2}`, padGeo, matBrass);
        pad.position.set(i * 0.065 * S, L.micBaseY - 0.004 * S, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // ---- 3. Front OLED Telemetry Display & Tactile Controls (+Z) ----
    const screenW = L.bodyW * 0.78;
    const screenH = L.bodyH * 0.52;
    const screenY = L.bodyY + L.bodyH * 0.14;
    const frontOuterZ = L.bodyD * 0.5;

    const frontBezel = markNamedPart(makeMesh(
        'mic_front_recess',
        makeRecessedPanel(screenW, screenH, 0.036 * S, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    frontBezel.position.set(0, screenY, frontOuterZ + 0.008 * S);
    animGroup.add(frontBezel);

    const screenBacking = makeMesh(
        'mic_screen_backing',
        makeRoundedBox(screenW - 0.054 * S, screenH - 0.054 * S, 0.008 * S, 0.004 * S, 2, 2.4),
        matTrim
    );
    screenBacking.position.set(0, screenY, frontOuterZ + 0.011 * S);
    animGroup.add(screenBacking);

    const matOled = makeCanvasDecal('mat_mic_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#141C2B';
        ctx2d.fillRect(0, 0, w, 74);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TX-01 · 48kHz', 28, 38, 290);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 110, 22, 74, 32);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w - 36, 30, 10, 16);
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(54, 128, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.fillText('REC  00:14:28', 88, 130, 390);
        // Live stereo VU meter bars
        const barColors = ['#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#FF9E2C', '#FF9E2C', '#FF3B6B', '#263042', '#263042'];
        for (let r = 0; r < 2; r++) {
            const by = 200 + r * 64;
            ctx2d.fillStyle = '#8E99A8';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(r === 0 ? 'L' : 'R', 28, by + 20, 32);
            for (let b = 0; b < 12; b++) {
                const active = r === 0 ? b < 10 : b < 8;
                ctx2d.fillStyle = active ? barColors[b] : '#1C2433';
                ctx2d.fillRect(68 + b * 34, by, 26, 40);
            }
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let x = 28; x <= w - 28; x += 12) {
            const amp = Math.sin(x * 0.045) * 26 + Math.cos(x * 0.11) * 14;
            const y = 398 + amp;
            if (x === 28) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('LOW-CUT: 80Hz   GAIN: +6dB', 28, h - 38, w - 56);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('mic_oled_face', screenBacking, matOled, [screenW - 0.064 * S, screenH - 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const screenGlass = makeMesh(
        'mic_screen_glass',
        makeRoundedBox(screenW - 0.052 * S, screenH - 0.052 * S, 0.004 * S, 0.002 * S, 2, 2.4),
        matGlass,
        false
    );
    screenGlass.position.set(0, screenY, frontOuterZ + 0.023 * S);
    animGroup.add(screenGlass);

    // Lower front button bay + tactile buttons + LEDs
    const ctrlY = L.bodyY - L.bodyH * 0.28;
    const btnBay = makeMesh(
        'mic_btn_groove',
        makeRecessedPanel(L.bodyW * 0.72, 0.135 * S, 0.028 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    );
    btnBay.position.set(0, ctrlY, frontOuterZ + 0.007 * S);
    animGroup.add(btnBay);

    const btnRec = markNamedPart(makeMesh(
        'mic_btn_rec',
        makeRoundedBox(0.115 * S, 0.066 * S, 0.024 * S, 0.018 * S, 2, 2.5),
        matMetal
    ));
    btnRec.position.set(-0.088 * S, ctrlY, frontOuterZ + 0.018 * S);
    const btnRecDot = makeMesh('mic_btn_rec_dot', new THREE.SphereGeometry(0.016 * S, 10, 8), matRecGlow, false);
    btnRecDot.position.set(-0.088 * S, ctrlY, frontOuterZ + 0.028 * S);

    const btnMute = markNamedPart(makeMesh(
        'mic_btn_mute',
        makeRoundedBox(0.115 * S, 0.066 * S, 0.024 * S, 0.018 * S, 2, 2.5),
        matMetal
    ));
    btnMute.position.set(0.088 * S, ctrlY, frontOuterZ + 0.018 * S);

    const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const ledLink = makeMesh('mic_led_link', ledGeo, matGlow, false);
    ledLink.position.set(-0.036 * S, ctrlY + 0.086 * S, frontOuterZ + 0.004 * S);
    const ledRec = makeMesh('mic_led_rec', ledGeo, matRecGlow, false);
    ledRec.position.set(0.036 * S, ctrlY + 0.086 * S, frontOuterZ + 0.004 * S);
    animGroup.add(btnRec, btnRecDot, btnMute, ledLink, ledRec);
    ledGeo.dispose();

    // ---- 4. Top Acoustic Capsule Crown & 3.5mm TRS External Lav Jack (+Y) ----
    const capsuleX = -0.085 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCapsule * 1.18, 0],
        [L.rCapsule * 1.18, 0.032 * S],
        [L.rCapsule * 1.06, 0.048 * S],
        [L.rCapsule * 1.06, 0.068 * S],
        [0, 0.068 * S]
    ], 24);
    const capsuleCollar = markNamedPart(makeMesh('mic_capsule_collar', collarGeo, matTrim));
    capsuleCollar.position.set(capsuleX, L.bodyTopY - 0.014 * S, 0);
    animGroup.add(capsuleCollar);

    const grilleGeo = makeLatheProfile([
        [0, 0],
        [L.rCapsule * 0.96, 0],
        [L.rCapsule * 0.98, L.capsuleH * 0.56],
        [L.rCapsule * 0.84, L.capsuleH * 0.84],
        [L.rCapsule * 0.48, L.capsuleH * 0.97],
        [0, L.capsuleH]
    ], 24);
    const capsuleGrille = markNamedPart(makeMesh('mic_capsule_grille', grilleGeo, matMetal));
    capsuleGrille.position.set(capsuleX, L.bodyTopY + 0.044 * S, 0);
    animGroup.add(capsuleGrille);

    const capsuleRing = makeMesh('mic_capsule_ring', new THREE.TorusGeometry(L.rCapsule * 1.02, 0.011 * S, 8, 24), matBrass);
    capsuleRing.rotation.x = Math.PI * 0.5;
    capsuleRing.position.set(capsuleX, L.bodyTopY + 0.056 * S, 0);
    animGroup.add(capsuleRing);

    // 3.5mm TRS External Lavalier Input Jack on top-left shoulder (+X)
    const jackX = 0.145 * S;
    const trsNutGeo = makeLatheProfile([
        [0, 0],
        [L.rJack * 1.28, 0],
        [L.rJack * 1.28, 0.026 * S],
        [L.rJack * 1.02, 0.044 * S],
        [L.rJack * 0.85, 0.044 * S],
        [0, 0.044 * S]
    ], 12);
    const trsNut = markNamedPart(makeMesh('mic_trs_nut', trsNutGeo, matBrass));
    trsNut.position.set(jackX, L.bodyTopY - 0.012 * S, 0);
    const trsBoreGeo = makeLatheProfile([[0, 0], [L.rJack * 0.56, 0], [L.rJack * 0.56, 0.018 * S], [0, 0.018 * S]], 12);
    const trsBore = makeMesh('mic_trs_port', trsBoreGeo, matTrim);
    trsBore.position.set(jackX, L.bodyTopY + 0.024 * S, 0);
    animGroup.add(trsNut, trsBore);

    // ---- 5. Interchangeable Windscreen (Structure Knob) ----
    if (windscreenType === 'foam_cap') {
        const foamGeo = makeLatheProfile([
            [0, 0],
            [L.rCapsule * 1.32, 0],
            [L.rCapsule * 1.44, 0.045 * S],
            [L.rCapsule * 1.46, L.capsuleH * 0.82],
            [L.rCapsule * 1.18, L.capsuleH * 1.18],
            [L.rCapsule * 0.62, L.capsuleH * 1.34],
            [0, L.capsuleH * 1.38]
        ], 22);
        const foamCap = markNamedPart(makeMesh('mic_windscreen_foam', foamGeo, matFoam));
        foamCap.position.set(capsuleX, L.bodyTopY + 0.036 * S, 0);
        const foamLip = makeMesh('mic_windscreen_lip', new THREE.TorusGeometry(L.rCapsule * 1.32, 0.016 * S, 8, 22), matTrim);
        foamLip.rotation.x = Math.PI * 0.5;
        foamLip.position.set(capsuleX, L.bodyTopY + 0.040 * S, 0);
        animGroup.add(foamCap, foamLip);
    } else if (windscreenType === 'furry_deadcat') {
        const deadcatGroup = markNamedPart(makeMesh(
            'mic_windscreen_deadcat_core',
            makeSmoothBlob(L.rCapsule * 1.62, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 1.18, scaleZ: 1.05, seed: 41 }),
            matFoam
        ));
        deadcatGroup.position.set(capsuleX, L.bodyTopY + L.capsuleH * 0.78, 0);
        animGroup.add(deadcatGroup);

        const bayonetRing = makeMesh('mic_deadcat_bayonet', new THREE.TorusGeometry(L.rCapsule * 1.24, 0.020 * S, 8, 20), matTrim);
        bayonetRing.rotation.x = Math.PI * 0.5;
        bayonetRing.position.set(capsuleX, L.bodyTopY + 0.042 * S, 0);
        animGroup.add(bayonetRing);

        const tuftGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.8, scaleX: 1.0, scaleY: 1.45, scaleZ: 0.85, seed: 73 });
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const tuft = makeMesh(`mic_deadcat_tuft_${i + 1}`, tuftGeo, matFoam);
            const rRing = L.rCapsule * 1.48;
            tuft.position.set(
                capsuleX + Math.cos(ang) * rRing,
                L.bodyTopY + L.capsuleH * (0.68 + (i % 2) * 0.22),
                Math.sin(ang) * rRing
            );
            tuft.rotation.set(Math.sin(ang) * 0.65, -ang, -Math.cos(ang) * 0.65 + (rand() - 0.5) * 0.14);
            animGroup.add(tuft);
        }
        tuftGeo.dispose();
    }

    // ---- 6. Side Hardware Details (-X USB-C & Rotary Gain Dial | +X Power Switch & Vents) ----
    const sideRightX = -L.bodyW * 0.5;
    const usbcRecess = makeMesh(
        'mic_usbc_recess',
        makeRecessedPanel(0.026 * S, 0.13 * S, 0.068 * S, 0.015 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' }),
        matTrim
    );
    usbcRecess.position.set(sideRightX - 0.006 * S, L.bodyY - L.bodyH * 0.24, 0);
    const usbcTongue = makeMesh('mic_usbc_tongue', makeRoundedBox(0.012 * S, 0.062 * S, 0.014 * S, 0.003 * S, 2, 2.2), matBrass);
    usbcTongue.position.set(sideRightX - 0.009 * S, L.bodyY - L.bodyH * 0.24, 0);
    animGroup.add(usbcRecess, usbcTongue);

    const gainDialPivot = markNamedPart(mountPivotAtLocal('gain_dial_pivot', animGroup, [sideRightX - 0.010 * S, L.bodyY + L.bodyH * 0.16, 0], {
        role: 'control_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-150, 150] }
    }));
    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial * 0.86, 0],
        [L.rDial, 0.012 * S],
        [L.rDial, 0.044 * S],
        [L.rDial * 0.82, 0.056 * S],
        [0, 0.056 * S]
    ], 20);
    const dialMesh = makeMesh('mic_gain_dial', dialGeo, matMetal);
    dialMesh.rotation.z = Math.PI * 0.5;
    dialMesh.position.set(0.014 * S, 0, 0);
    const dialMarker = makeMesh('mic_gain_indicator', makeRoundedBox(0.012 * S, 0.028 * S, 0.010 * S, 0.003 * S, 2, 2.2), matGlow, false);
    dialMarker.position.set(-0.042 * S, L.rDial * 0.56, 0);
    gainDialPivot.add(dialMesh, dialMarker);

    const sideLeftX = L.bodyW * 0.5;
    const powerBay = makeMesh(
        'mic_power_recess',
        makeRecessedPanel(0.026 * S, 0.16 * S, 0.072 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' }),
        matTrim
    );
    powerBay.position.set(sideLeftX + 0.006 * S, L.bodyY + L.bodyH * 0.14, 0);
    const powerSlider = markNamedPart(makeMesh(
        'mic_power_slider',
        makeRoundedBox(0.026 * S, 0.068 * S, 0.036 * S, 0.008 * S, 2, 2.4),
        matMetal
    ));
    powerSlider.position.set(sideLeftX + 0.018 * S, L.bodyY + L.bodyH * 0.16, 0);
    animGroup.add(powerBay, powerSlider);

    const ventGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.095 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`mic_side_vent_${i + 1}`, ventGeo, matTrim);
        vent.position.set(sideLeftX + 0.006 * S, L.bodyY - L.bodyH * 0.16 - i * 0.034 * S, 0);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // ---- 7. Back 3/4 Hero Detail: Magnetic Plate, Spec Decal & Articulated Spring Lapel Clip (-Z) ----
    const rearOuterZ = -L.bodyD * 0.5;
    const rearPlate = markNamedPart(makeMesh(
        'mic_rear_plate',
        makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.72, 0.028 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearPlate.position.set(0, L.bodyY, rearOuterZ - 0.007 * S);
    animGroup.add(rearPlate);

    const rearLabelBacking = makeMesh(
        'mic_rear_label_backing',
        makeRoundedBox(L.bodyW * 0.52, 0.11 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matTrim
    );
    rearLabelBacking.position.set(0, L.bodyY - L.bodyH * 0.20, rearOuterZ - 0.010 * S);
    animGroup.add(rearLabelBacking);

    const matRearSpec = makeCanvasDecal('mat_mic_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E7A8C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MODEL: LAV-TX01  5V=0.5A', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('FCC · CE · 2.4GHz DIGITAL', w * 0.5, h * 0.70, w - 36);
    }, { width: 384, height: 144, transparent: false });
    mountSurfaceDecal('mic_rear_spec_decal', rearLabelBacking, matRearSpec, [L.bodyW * 0.48, 0.095 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Hinge ears & steel axle pin bridging transmitter rear to clip_pivot
    const earGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.072 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`mic_clip_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
        ear.position.set(sx * 0.092 * S, L.clipHingeY, rearOuterZ - 0.028 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.112 * S], [0.013 * S, -0.112 * S], [0.013 * S, 0.112 * S], [0, 0.112 * S]], 12);
    const clipPin = makeMesh('mic_clip_pin', pinGeo, matMetal);
    clipPin.rotation.z = Math.PI * 0.5;
    clipPin.position.set(0, L.clipHingeY, L.clipHingeZ);
    animGroup.add(clipPin);

    const springGeo = makeLatheProfile([
        [0, -0.056 * S],
        [L.rSpring, -0.056 * S],
        [L.rSpring * 1.08, -0.028 * S],
        [L.rSpring, 0],
        [L.rSpring * 1.08, 0.028 * S],
        [L.rSpring, 0.056 * S],
        [0, 0.056 * S]
    ], 14);
    const clipSpring = makeMesh('mic_clip_spring', springGeo, matBrass);
    clipSpring.rotation.z = Math.PI * 0.5;
    clipSpring.position.set(0, L.clipHingeY, L.clipHingeZ);
    animGroup.add(clipSpring);

    // Articulated Spring Clip Lever (Zeroed Rest Pose)
    const clipPivot = markNamedPart(mountPivotAtLocal('clip_pivot', animGroup, [0, L.clipHingeY, L.clipHingeZ], {
        role: 'lapel_clip_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }
    }));
    const clipOffset = makeOffsetGroup(clipPivot, 'clip_offset', { rot: [0, 0, 0] });

    // 2D (u, v) with axis: 'x' maps u -> +Z, v -> +Y
    const clipProfile = [
        [-0.068 * S, 0.175 * S],
        [-0.044 * S, 0.180 * S],
        [-0.010 * S, 0.036 * S],
        [0.014 * S, 0.016 * S],
        [0.014 * S, -0.020 * S],
        [-0.012 * S, -0.042 * S],
        [-0.002 * S, -0.220 * S],
        [0.024 * S, -0.268 * S],
        [0.012 * S, -0.292 * S],
        [-0.036 * S, -0.240 * S],
        [-0.044 * S, -0.012 * S]
    ];
    const clipArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipProfile, 0.145 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const clipArm = markNamedPart(makeMesh('mic_clip_arm', clipArmGeo, matMetal));
    clipOffset.add(clipArm);

    const clipGripPad = makeMesh(
        'mic_clip_grip_pad',
        makeRoundedBox(0.118 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.3),
        matTrim
    );
    clipGripPad.position.set(0, -0.242 * S, 0.018 * S);
    clipOffset.add(clipGripPad);

    const clipThumbRib = makeMesh(
        'mic_clip_thumb_rib',
        makeRoundedBox(0.115 * S, 0.054 * S, 0.018 * S, 0.006 * S, 2, 2.3),
        matTrim
    );
    clipThumbRib.position.set(0, 0.125 * S, -0.056 * S);
    clipThumbRib.rotation.x = 0.24;
    clipOffset.add(clipThumbRib);

    // ---- 8. Sockets & Analytical Colliders ----
    const topAnchorY = L.bodyTopY + (windscreenType === 'none' ? L.capsuleH : L.capsuleH * 1.38) + 0.12 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('trs_input_port', animGroup, [jackX, L.bodyTopY + 0.044 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_lavalier_mic_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(clipOffset, { name: 'col_lavalier_clip', type: 'box', parentNode: clipPivot, layer: 'mechanism' });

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