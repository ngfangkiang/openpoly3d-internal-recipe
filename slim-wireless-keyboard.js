// Asset: slim_wireless_keyboard | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade low-profile aluminum wireless keyboard with 59 sculpted chiclet keys,
// OLED status strip, knurled rotary dial, optional magnetic wrist rest, and showcase plinth.

export const meta = {
    id: 'slim_wireless_keyboard',
    name: 'Slim Wireless Keyboard',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'key_backlight'],
    sceneTags: ['keyboard', 'wireless', 'slim', 'ecommerce', 'product', 'tech', 'minimal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_frost', options: ['silver_frost', 'space_graphite', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layoutWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasStandPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silver Frost Studio',
            values: { colorway: 'silver_frost', accentColor: '', layoutWidth: 1.0, hasWristRest: true, hasStandPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel 65%',
            values: { colorway: 'silver_frost', accentColor: '', layoutWidth: 0.85, hasWristRest: false, hasStandPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Graphite Pro Edition',
            values: { colorway: 'space_graphite', accentColor: '#FF9E2C', layoutWidth: 1.20, hasWristRest: true, hasStandPlinth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Backlit Mode',
            values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', layoutWidth: 1.05, hasWristRest: true, hasStandPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Plinth Display',
            values: { colorway: 'space_graphite', accentColor: '', layoutWidth: 1.10, hasWristRest: false, hasStandPlinth: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_wireless_mouse', 'ultrawide_studio_monitor', 'usb_c_aluminum_dock', 'minimal_desk_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_frost', 'space_graphite', 'midnight_cobalt'], 'silver_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layoutWidth = clamp(options.layoutWidth, 0.85, 1.20, 1.0);
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasStandPlinth = options.hasStandPlinth !== undefined ? Boolean(options.hasStandPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, layoutWidth, hasWristRest, hasStandPlinth, nightMode, scale: S });

    const PALETTES = {
        silver_frost: {
            chassis: '#D8DFE8',
            keycap: '#F4F6F9',
            keyMod: '#C9D2DD',
            keyAccent: '#2F6FD6',
            metal: '#A9B4C2',
            plinth: '#232830',
            leather: '#48505C',
            glow: '#00E5FF'
        },
        space_graphite: {
            chassis: '#3C424C',
            keycap: '#2B3038',
            keyMod: '#22262E',
            keyAccent: '#D4A24C',
            metal: '#8A94A2',
            plinth: '#1E2229',
            leather: '#353940',
            glow: '#FF9E2C'
        },
        midnight_cobalt: {
            chassis: '#263348',
            keycap: '#1E2736',
            keyMod: '#171E2B',
            keyAccent: '#3A82F6',
            metal: '#9EB2CC',
            plinth: '#181E28',
            leather: '#293242',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const kbW = 1.08 * layoutWidth * S;
    const kbD = 0.42 * S;
    const kbFrontH = 0.036 * S;
    const kbRearH = 0.080 * S;
    const plinthH = 0.11 * S;
    const wristD = 0.155 * S;
    const wristH = 0.030 * S;

    const L = strictLayout({
        S,
        kbW,
        kbD,
        kbFrontH,
        kbRearH,
        kbMidH: (kbFrontH + kbRearH) * 0.5,
        slopeRad: Math.atan2(kbRearH - kbFrontH, kbD),
        displayTiltRad: hasStandPlinth ? 0.16 : 0.0,
        plinthW: kbW + 0.14 * S,
        plinthH,
        plinthD: (hasWristRest ? 0.68 : 0.54) * S,
        wristW: kbW * 0.98,
        wristD,
        wristH,
        kbBaseY: hasStandPlinth ? (plinthH + 0.048 * S) : (0.008 * S),
        kbCenterZ: hasWristRest ? (-0.072 * S) : 0.0,
        rDial: 0.022 * S,
        rCore: 0.011 * S,
        rSpine: 0.022 * S,
        labelY: (hasStandPlinth ? (plinthH + 0.28 * S) : 0.22 * S)
    });

    const matChassis = makeMat('mat_kb_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35
    });
    const matKeycap = makeMat('mat_kb_keycap', 'secondary_trim', {
        color: pal.keycap, roughness: 0.62, metalness: 0.03, microKind: 'rubber'
    });
    const matKeyMod = makeMat('mat_kb_keymod', 'secondary_trim', {
        color: pal.keyMod, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matKeyAccent = makeMat('mat_kb_accent', 'cloth_accent', {
        color: pal.keyAccent, roughness: 0.44, metalness: 0.06
    });
    const matMetal = makeMat('mat_kb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_kb_rubber', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_kb_leather', 'organic_skin', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_kb_glass', 'glass_clear', {
        color: '#A8D8F0', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_kb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kb_chassis) matByName.mat_kb_chassis.color.set(p.chassis);
        if (matByName.mat_kb_keycap) matByName.mat_kb_keycap.color.set(p.keycap);
        if (matByName.mat_kb_keymod) matByName.mat_kb_keymod.color.set(p.keyMod);
        if (matByName.mat_kb_accent) matByName.mat_kb_accent.color.set(p.keyAccent);
        if (matByName.mat_kb_metal) matByName.mat_kb_metal.color.set(p.metal);
        if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.plinth);
        if (matByName.mat_kb_leather) matByName.mat_kb_leather.color.set(p.leather);
        if (matByName.mat_kb_glow) {
            matByName.mat_kb_glow.color.set(g);
            setDayEmissive(matByName.mat_kb_glow, g, 0.28);
            setNightEmissive(matByName.mat_kb_glow, g, 1.45);
        }
    });

    // 1. Optional Showcase Display Plinth + Front Spec Plaque + Cradles
    if (hasStandPlinth) {
        const plinth = markNamedPart(makeMesh(
            'kb_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const trimBand = makeMesh(
            'kb_plinth_trim_band',
            makeRoundedBox(L.plinthW + 0.008 * S, 0.014 * S, L.plinthD + 0.008 * S, 0.006 * S, 2, 2.5),
            matMetal
        );
        trimBand.position.set(0, L.plinthH * 0.22, 0);
        animGroup.add(trimBand);

        const plinthFootGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.085 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`kb_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.42), 0.009 * S, sz * (L.plinthD * 0.40));
                animGroup.add(pFoot);
            }
        }
        plinthFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'kb_spec_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.006 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_kb_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('AIR SLIM K-75 WIRELESS', 28, 66, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('BT 5.3  |  2.4G  |  CNC ALUMINUM', 28, 114, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('kb_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            const cradleX = sx * (L.kbW * 0.30);
            const cradle = makeMesh(
                `kb_display_cradle_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.052 * S, 0.074 * S, L.kbD * 0.66, 0.012 * S, 2, 2.5),
                matMetal
            );
            cradle.position.set(cradleX, L.plinthH + 0.026 * S, L.kbCenterZ - 0.02 * S);
            animGroup.add(cradle);

            makeStrutBetween(
                `kb_cradle_brace_${sx > 0 ? 'l' : 'r'}`,
                [cradleX, L.plinthH - 0.006 * S, L.kbCenterZ - L.kbD * 0.34],
                [cradleX, L.kbBaseY + 0.052 * S, L.kbCenterZ - L.kbD * 0.24],
                0.011 * S, matMetal, { embed: 0.010 * S, parent: animGroup }
            );
        }
    }

    // 2. Keyboard Unibody Assembly (Wedge Extrusion + Sloped Deck Host)
    const kbAnchor = makeGroup('kb_assembly_root');
    animGroup.add(kbAnchor);
    const kbGroup = makeOffsetGroup(kbAnchor, 'kb_tilt_offset', {
        rot: [L.displayTiltRad, 0, 0],
        pos: [0, L.kbBaseY, L.kbCenterZ]
    });

    const wedgePts = [
        [-L.kbD * 0.5, 0],
        [L.kbD * 0.5, 0],
        [L.kbD * 0.5, L.kbFrontH],
        [-L.kbD * 0.5, L.kbRearH]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(wedgePts, L.kbW, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 3
        }),
        0.10
    );
    const chassis = markNamedPart(makeMesh('kb_unibody_chassis', chassisGeo, matChassis));
    kbGroup.add(chassis);

    const chassisSideAccentGeo = makeRoundedBox(0.010 * S, 0.014 * S, L.kbD * 0.78, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sideTrim = makeMesh(`kb_side_chamfer_${sx > 0 ? 'l' : 'r'}`, chassisSideAccentGeo, matMetal);
        sideTrim.position.set(sx * (L.kbW * 0.5 + 0.003 * S), L.kbFrontH * 0.58, 0.01 * S);
        kbGroup.add(sideTrim);
    }
    chassisSideAccentGeo.dispose();

    const kbFootGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const kFoot = makeMesh(`kb_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, kbFootGeo, matRubber);
            kFoot.position.set(sx * (L.kbW * 0.41), -0.002 * S, sz * (L.kbD * 0.39));
            kbGroup.add(kFoot);
        }
    }
    kbFootGeo.dispose();

    // Rear (-Z) Cylindrical Battery Spine, USB-C Port, Power Switch & Spec Badge (BACK 3/4 Polish)
    const spineHalfLen = L.kbW * 0.45;
    const spineGeo = makeLatheProfile([
        [0, -spineHalfLen],
        [L.rSpine * 0.86, -spineHalfLen],
        [L.rSpine, -spineHalfLen + 0.014 * S],
        [L.rSpine, spineHalfLen - 0.014 * S],
        [L.rSpine * 0.86, spineHalfLen],
        [0, spineHalfLen]
    ], 16);
    const rearSpine = markNamedPart(makeMesh('kb_rear_battery_spine', spineGeo, matMetal));
    rearSpine.rotation.z = Math.PI * 0.5;
    rearSpine.position.set(0, L.kbRearH * 0.46, -L.kbD * 0.485);
    kbGroup.add(rearSpine);

    const usbcBay = markNamedPart(makeMesh(
        'kb_rear_usbc_bay',
        makeRecessedPanel(0.058 * S, 0.022 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.002 * S, { upAxis: '-z' }),
        matRubber
    ));
    usbcBay.position.set(L.kbW * 0.24, L.kbRearH * 0.46, -L.kbD * 0.5 - L.rSpine * 0.72);
    kbGroup.add(usbcBay);

    const usbcTongue = makeMesh('kb_rear_usbc_tongue', makeRoundedBox(0.026 * S, 0.005 * S, 0.010 * S, 0.001 * S, 1, 2.2), matMetal);
    usbcTongue.position.set(L.kbW * 0.24, L.kbRearH * 0.46, -L.kbD * 0.5 - L.rSpine * 0.74);
    kbGroup.add(usbcTongue);

    const powerSlot = makeMesh(
        'kb_rear_power_slot',
        makeRecessedPanel(0.056 * S, 0.020 * S, 0.016 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' }),
        matRubber
    );
    powerSlot.position.set(-L.kbW * 0.24, L.kbRearH * 0.46, -L.kbD * 0.5 - L.rSpine * 0.72);
    const powerSlider = makeMesh('kb_rear_power_slider', makeRoundedBox(0.022 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.3), matKeyAccent);
    powerSlider.position.set(-L.kbW * 0.24 - 0.008 * S, L.kbRearH * 0.46, -L.kbD * 0.5 - L.rSpine * 0.78);
    kbGroup.add(powerSlot, powerSlider);

    const rearPlate = makeMesh('kb_rear_spec_plate', makeRoundedBox(0.24 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.4), matRubber);
    rearPlate.position.set(0, L.kbRearH * 0.46, -L.kbD * 0.5 - L.rSpine * 0.76);
    kbGroup.add(rearPlate);

    const matRearBadge = makeCanvasDecal('mat_kb_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6A7485';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MODEL K-75 AIR  |  5V 500mA', 22, 46, w - 44);
        ctx2d.fillStyle = '#8FA0B5';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('FC  CE  RoHS  S/N: OP3D-7500', 22, 82, w - 44);
    }, { width: 512, height: 104, transparent: false });
    mountSurfaceDecal('kb_rear_badge_decal', rearPlate, matRearBadge, [0.22 * S, 0.026 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, parent: kbGroup
    });

    // 3. Sloped Top Deck Host (Aligned Analytically to Wedge Top Plane)
    const deckHost = makeOffsetGroup(kbGroup, 'kb_deck_offset', {
        rot: [L.slopeRad, 0, 0],
        pos: [0, L.kbMidH, 0]
    });

    // Top-Rear Utility Bezel: Brand Bar, Status LEDs, OLED Screen, Rotary Dial & BT Core
    const brandBar = makeMesh('kb_top_brand_trim', makeRoundedBox(L.kbW * 0.24, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4), matMetal);
    brandBar.position.set(-L.kbW * 0.34, 0.002 * S, -L.kbD * 0.38);
    deckHost.add(brandBar);

    const pipGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.006 * S, 8);
    for (let i = 0; i < 3; i++) {
        const pip = makeMesh(`kb_status_led_${i + 1}`, pipGeo, i === 0 ? matGlow : matMetal, false);
        pip.position.set(-L.kbW * 0.16 + i * 0.022 * S, 0.003 * S, -L.kbD * 0.38);
        deckHost.add(pip);
    }
    pipGeo.dispose();

    const oledBezel = markNamedPart(makeMesh(
        'kb_oled_housing',
        makeRoundedBox(0.20 * S, 0.012 * S, 0.044 * S, 0.005 * S, 2, 2.5),
        matRubber
    ));
    oledBezel.position.set(L.kbW * 0.16, 0.003 * S, -L.kbD * 0.38);
    deckHost.add(oledBezel);

    const matOled = makeCanvasDecal('mat_kb_oled_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A0F16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('BT-1  MAC', 26, 68, 220);
        ctx2d.fillStyle = '#E8F2FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('98%', 340, 68, 120);
        ctx2d.fillStyle = '#253244';
        ctx2d.fillRect(26, 98, w - 52, 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 98, (w - 52) * 0.88, 24);
    }, {
        width: 512, height: 152, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('kb_oled_display', oledBezel, matOled, [0.175 * S, 0.034 * S], {
        face: '+y', surfaceOffset: 0.0025 * S, parent: deckHost
    });

    const oledGlass = makeMesh('kb_oled_glass_lens', makeRoundedBox(0.184 * S, 0.003 * S, 0.036 * S, 0.001 * S, 1, 2.2), matGlass, false);
    oledGlass.position.set(L.kbW * 0.16, 0.0115 * S, -L.kbD * 0.38);
    deckHost.add(oledGlass);

    // Articulated Machined Rotary Volume Dial (dial_pivot)
    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', deckHost, [L.kbW * 0.415, 0.004 * S, -L.kbD * 0.38], {
        role: 'rotary_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));
    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial * 1.08, 0],
        [L.rDial * 1.08, 0.005 * S],
        [L.rDial, 0.006 * S],
        [L.rDial, 0.022 * S],
        [L.rDial * 0.86, 0.026 * S],
        [0, 0.026 * S]
    ], 18);
    const dialMesh = makeMesh('kb_rotary_volume_dial', dialGeo, matMetal);
    const dialNotch = makeMesh('kb_dial_index_mark', makeRoundedBox(0.004 * S, 0.004 * S, 0.010 * S, 0.001 * S, 1, 2.2), matGlow, false);
    dialNotch.position.set(0, 0.0265 * S, L.rDial * 0.48);
    dialPivot.add(dialMesh, dialNotch);

    // Wireless Status Core Beacon (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', deckHost, [L.kbW * 0.335, 0.011 * S, -L.kbD * 0.38], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.9 }
    }));
    const coreSocketRing = makeMesh('kb_bt_core_ring', makeLatheProfile([
        [0, 0], [L.rCore * 1.45, 0], [L.rCore * 1.45, 0.006 * S], [L.rCore * 1.1, 0.007 * S], [0, 0.007 * S]
    ], 12), matMetal);
    coreSocketRing.position.set(L.kbW * 0.335, 0.001 * S, -L.kbD * 0.38);
    deckHost.add(coreSocketRing);
    corePivot.add(makeMesh('kb_bt_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false));

    // Recessed Keywell Tray + Under-Key Backlight Diffuser Plate
    const wellW = L.kbW * 0.93;
    const wellD = L.kbD * 0.72;
    const wellZ = L.kbD * 0.088;
    const keywell = markNamedPart(makeMesh(
        'kb_recessed_keywell',
        makeRecessedPanel(wellW, 0.016 * S, wellD, 0.013 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
        matChassis
    ));
    keywell.position.set(0, -0.001 * S, wellZ);
    deckHost.add(keywell);

    const backlightPlate = makeMesh(
        'kb_backlight_diffuser',
        makeRoundedBox(wellW - 0.032 * S, 0.004 * S, wellD - 0.032 * S, 0.001 * S, 1, 2.2),
        matGlow,
        false
    );
    backlightPlate.position.set(0, 0.001 * S, wellZ);
    deckHost.add(backlightPlate);

    // 59 Individual Sculpted Low-Profile Chiclet Keycaps (5 Rows, 14.0u Exact Width Alignment)
    const keyRows = [
        [
            { u: 1.2, role: 'accent' }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 },
            { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.8, role: 'mod' }
        ],
        [
            { u: 1.5, role: 'mod' }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 },
            { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.5, role: 'mod' }
        ],
        [
            { u: 1.8, role: 'mod' }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 },
            { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 2.2, role: 'accent' }
        ],
        [
            { u: 2.2, role: 'mod' }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 },
            { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.0 }, { u: 1.8, role: 'mod' }, { u: 1.0, role: 'mod' }
        ],
        [
            { u: 1.3, role: 'mod' }, { u: 1.3, role: 'mod' }, { u: 1.4, role: 'mod' },
            { u: 5.0, role: 'space' },
            { u: 1.0, role: 'mod' }, { u: 1.0, role: 'mod' },
            { u: 1.0, role: 'mod' }, { u: 1.0, role: 'mod' }, { u: 1.0, role: 'mod' }
        ]
    ];

    const gridW = wellW - 0.042 * S;
    const gridD = wellD - 0.040 * S;
    const unitW = gridW / 14.0;
    const rowPitch = gridD / keyRows.length;
    const keyGap = 0.0085 * S;
    const keyD = rowPitch - keyGap;
    const keyH = 0.014 * S;
    const startX = -gridW * 0.5;
    const startZ = wellZ - gridD * 0.5 + rowPitch * 0.5;

    const unitKeyGeo = makeRoundedBox(unitW - keyGap, keyH, keyD, 0.0032 * S, 1, 2.4);
    for (let r = 0; r < keyRows.length; r++) {
        let cursorU = 0;
        const rowZ = startZ + r * rowPitch;
        for (let c = 0; c < keyRows[r].length; c++) {
            const spec = keyRows[r][c];
            const kW = spec.u * unitW - keyGap;
            const kX = startX + (cursorU + spec.u * 0.5) * unitW;
            const kMat = spec.role === 'accent' ? matKeyAccent : (spec.role === 'mod' ? matKeyMod : matKeycap);
            const isUnit = Math.abs(spec.u - 1.0) < 1e-4;
            const geo = isUnit ? unitKeyGeo : makeRoundedBox(kW, keyH, keyD, 0.0032 * S, 1, 2.4);
            const kMesh = makeMesh(`kb_key_r${r + 1}_c${c + 1}`, geo, kMat);
            kMesh.position.set(kX, 0.0085 * S, rowZ);
            deckHost.add(kMesh);
            if (!isUnit) geo.dispose();
            cursorU += spec.u;
        }
    }
    unitKeyGeo.dispose();

    // 4. Optional Magnetic Leatherette Ergonomic Wrist Rest
    if (hasWristRest) {
        const wristBaseY = hasStandPlinth ? L.plinthH : 0;
        const wristZ = L.kbCenterZ + L.kbD * 0.5 + L.wristD * 0.5 + 0.018 * S;

        const wristTray = makeMesh(
            'kb_wrist_rest_tray',
            makeRoundedBox(L.wristW, L.wristH * 0.42, L.wristD, 0.008 * S, 2, 2.5),
            matChassis
        );
        wristTray.position.set(0, wristBaseY + L.wristH * 0.21, wristZ);

        const wristPad = markNamedPart(makeMesh(
            'kb_wrist_rest_cushion',
            makeRoundedBox(L.wristW - 0.016 * S, L.wristH * 0.72, L.wristD - 0.016 * S, 0.011 * S, 3, 2.25),
            matLeather
        ));
        wristPad.position.set(0, wristBaseY + L.wristH * 0.58, wristZ);
        animGroup.add(wristTray, wristPad);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `kb_magnetic_dock_pin_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.kbW * 0.28), wristBaseY + L.wristH * 0.28, wristZ - L.wristD * 0.46],
                [sx * (L.kbW * 0.28), L.kbBaseY + L.kbFrontH * 0.35, L.kbCenterZ + L.kbD * 0.46],
                0.008 * S, matMetal, { embed: 0.012 * S, parent: animGroup }
            );
        }
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_slim_wireless_keyboard', type: 'box', parentNode: animGroup, layer: 'prop' });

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