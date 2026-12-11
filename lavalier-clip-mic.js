// Asset: lavalier_clip_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase

export const meta = {
    id: 'lavalier_clip_mic',
    name: 'Pro Wireless Lavalier Clip Mic',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_capture', 'clip_mount'],
    sceneTags: ['microphone', 'lavalier', 'audio', 'creator', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'arctic_studio', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        windscreen: { type: 'select', group: 'structure', default: 'foam_pop', options: ['foam_pop', 'furry_deadcat', 'bare_grille'] },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pro Dock',
            values: { colorway: 'obsidian_pro', accentColor: '', bodyThickness: 0.18, windscreen: 'foam_pop', hasChargingDock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Transmitter',
            values: { colorway: 'arctic_studio', accentColor: '', bodyThickness: 0.14, windscreen: 'bare_grille', hasChargingDock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Studio Deadcat Edition',
            values: { colorway: 'champagne_gold', accentColor: '', bodyThickness: 0.24, windscreen: 'furry_deadcat', hasChargingDock: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Broadcast Live',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyThickness: 0.20, windscreen: 'bare_grille', hasChargingDock: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Arctic Field Deadcat',
            values: { colorway: 'arctic_studio', accentColor: '#FF9E2C', bodyThickness: 0.16, windscreen: 'furry_deadcat', hasChargingDock: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['studio_boom_mic', 'wireless_receiver_hub', 'creator_ring_light', 'over_ear_monitor_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'arctic_studio', 'champagne_gold'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.14, 0.24, 0.18);
    const windscreen = pick(options.windscreen, ['foam_pop', 'furry_deadcat', 'bare_grille'], 'foam_pop');
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, windscreen, hasChargingDock, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: {
            body: '#2C323B',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            rubber: '#1E2229',
            foam: '#343942',
            fur: '#585F6B',
            plinth: '#232830',
            glow: '#00E5FF',
            rec: '#D93848'
        },
        arctic_studio: {
            body: '#E4EAF0',
            metal: '#9BA8B8',
            brass: '#CFA052',
            rubber: '#2C333E',
            foam: '#454C56',
            fur: '#C8CED6',
            plinth: '#323A46',
            glow: '#2F6FD6',
            rec: '#E04452'
        },
        champagne_gold: {
            body: '#D8C4A0',
            metal: '#C8A45C',
            brass: '#E2BA68',
            rubber: '#2B2622',
            foam: '#3C3530',
            fur: '#7A6C5D',
            plinth: '#282320',
            glow: '#FF9E2C',
            rec: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockPlinthH = hasChargingDock ? 0.15 * S : 0;
    const dockRiserH = hasChargingDock ? 0.11 * S : 0;
    const bodyW = 0.44 * S;
    const bodyH = 0.56 * S;
    const bodyD = bodyThickness * S;
    const bodyY = hasChargingDock ? (dockPlinthH + dockRiserH + bodyH * 0.5) : (bodyH * 0.5 + 0.018 * S);

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: dockPlinthH,
        plinthD: 0.56 * S,
        riserH: dockRiserH,
        bodyW,
        bodyH,
        bodyD,
        bodyY,
        bodyTopY: bodyY + bodyH * 0.5,
        bodyBotY: bodyY - bodyH * 0.5,
        oledW: 0.25 * S,
        oledH: 0.21 * S,
        rCollar: 0.095 * S,
        rCapsule: 0.074 * S,
        capsuleH: 0.155 * S,
        rJack: 0.032 * S,
        rWheel: 0.044 * S,
        rPin: 0.015 * S,
        rFoam: 0.125 * S,
        clipHingeY: bodyY + bodyH * 0.04,
        clipHingeZ: -(bodyD * 0.5 + 0.048 * S),
        hasChargingDock,
        windscreen
    });

    const matBody = makeMat('mat_lav_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_lav_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_lav_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_lav_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_lav_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_lav_foam', 'cloth_accent', {
        color: windscreen === 'furry_deadcat' ? pal.fur : pal.foam,
        roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRecAccent = makeMat('mat_lav_rec_accent', 'secondary_trim', {
        color: pal.rec, roughness: 0.42, metalness: 0.08
    });
    const matGlass = makeMat('mat_lav_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false
    });
    const matGlow = makeMat('mat_lav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_lav_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#253244';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = '#FF4252';
        ctx2d.beginPath();
        ctx2d.arc(46, 46, 12, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('REC  TX-1', 72, 56, w - 180);

        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 92, 34, 58, 24);
        ctx2d.fillStyle = '#0D1219';
        ctx2d.fillRect(w - 46, 38, 8, 16);

        const bars = [0.32, 0.58, 0.85, 0.72, 0.94, 0.64, 0.48, 0.78, 0.60, 0.40, 0.68, 0.52];
        const barW = 24;
        const gap = 10;
        const startX = 48;
        const baseY = h - 98;
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 130);
            ctx2d.fillStyle = bars[i] > 0.82 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(startX + i * (barW + gap), baseY - bh, barW, bh);
        }

        ctx2d.fillStyle = '#9FB2C8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('-12dB  48kHz  32-BIT', 42, h - 34, w - 84);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matRearSpec = makeCanvasDecal('mat_lav_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#556070';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('LAV-TX PRO · 2.4GHz', 32, 66, w - 64);
        ctx2d.fillStyle = '#90A0B2';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('INPUT 5V 1A  CE  FC', 32, 114, w - 64);
    }, { width: 512, height: 160, transparent: false, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lav_body) matByName.mat_lav_body.color.set(p.body);
        if (matByName.mat_lav_metal) matByName.mat_lav_metal.color.set(p.metal);
        if (matByName.mat_lav_brass) matByName.mat_lav_brass.color.set(p.brass);
        if (matByName.mat_lav_rubber) matByName.mat_lav_rubber.color.set(p.rubber);
        if (matByName.mat_lav_plinth) matByName.mat_lav_plinth.color.set(p.plinth);
        if (matByName.mat_lav_foam) matByName.mat_lav_foam.color.set(applied.windscreen === 'furry_deadcat' ? p.fur : p.foam);
        if (matByName.mat_lav_rec_accent) matByName.mat_lav_rec_accent.color.set(p.rec);
        if (matByName.mat_lav_glow) {
            matByName.mat_lav_glow.color.set(g);
            setDayEmissive(matByName.mat_lav_glow, g, 0.38);
            setNightEmissive(matByName.mat_lav_glow, g, 1.55);
        }
        if (matByName.mat_lav_oled_decal) {
            setDayEmissive(matByName.mat_lav_oled_decal, g, 0.42);
            setNightEmissive(matByName.mat_lav_oled_decal, g, 1.15);
        }
        if (matByName.mat_lav_plaque_decal) {
            setDayEmissive(matByName.mat_lav_plaque_decal, g, 0.30);
            setNightEmissive(matByName.mat_lav_plaque_decal, g, 1.25);
        }
    });

    // ---- 1. Studio Magnetic Charging Dock / Display Plinth (Optional Structure) ----
    if (hasChargingDock) {
        const plinth = markNamedPart(makeMesh(
            'lav_dock_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lav_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.38), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockCradle = markNamedPart(makeMesh(
            'lav_dock_cradle',
            makeRecessedPanel(L.bodyW * 1.14, 0.048 * S, L.bodyD * 1.35, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }),
            matMetal
        ));
        dockCradle.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(dockCradle);

        const dockRiser = makeMesh(
            'lav_dock_riser',
            makeRoundedBox(L.bodyW * 0.56, L.riserH + 0.045 * S, L.bodyD * 0.72, 0.022 * S, 2, 2.5),
            matRubber
        );
        dockRiser.position.set(0, L.plinthH + L.riserH * 0.5, 0);
        animGroup.add(dockRiser);

        const pogoGeo = makeLatheProfile([
            [0, 0], [L.rPin * 1.15, 0], [L.rPin * 1.15, 0.018 * S],
            [L.rPin * 0.78, 0.022 * S], [L.rPin * 0.78, 0.042 * S], [0, 0.046 * S]
        ], 10);
        for (const [idx, px] of [-0.075 * S, 0, 0.075 * S].entries()) {
            const pin = makeMesh(`lav_dock_pogo_${idx + 1}`, pogoGeo, matBrass);
            pin.position.set(px, L.plinthH + 0.004 * S, L.bodyD * 0.44);
            animGroup.add(pin);
        }
        pogoGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'lav_dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_lav_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('PRO LAV-TX', 34, 68, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('32-BIT FLOAT · 2.4GHz', 34, 118, w - 68);
        }, {
            width: 512, height: 152, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('lav_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Transmitter Main Body & Front OLED Telemetry Fascia ----
    const bodyGroup = makeGroup('lav_transmitter_group');
    animGroup.add(bodyGroup);

    const bodyShell = markNamedPart(makeMesh(
        'lav_body_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.052 * S, 3, 2.6),
        matBody
    ));
    bodyShell.position.set(0, L.bodyY, 0);
    bodyGroup.add(bodyShell);

    const frontRecess = makeMesh(
        'lav_front_recess',
        makeRecessedPanel(L.bodyW * 0.80, L.bodyH * 0.78, 0.036 * S, 0.028 * S, 0.020 * S, 0.007 * S),
        matRubber
    );
    frontRecess.position.set(0, L.bodyY + 0.01 * S, L.bodyD * 0.5 - 0.008 * S);
    bodyGroup.add(frontRecess);

    const oledBezel = markNamedPart(makeMesh(
        'lav_oled_bezel',
        makeRoundedBox(L.oledW + 0.028 * S, L.oledH + 0.028 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matRubber
    ));
    oledBezel.position.set(0, L.bodyY + 0.048 * S, L.bodyD * 0.5 + 0.002 * S);
    bodyGroup.add(oledBezel);

    mountSurfaceDecal('lav_oled_screen_decal', oledBezel, matOledDecal, [L.oledW, L.oledH], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    const oledGlass = makeMesh(
        'lav_oled_glass',
        makeRoundedBox(L.oledW + 0.016 * S, L.oledH + 0.016 * S, 0.006 * S, 0.004 * S, 2, 2.6),
        matGlass,
        false
    );
    oledGlass.position.set(0, L.bodyY + 0.048 * S, L.bodyD * 0.5 + 0.023 * S);
    bodyGroup.add(oledGlass);

    const ledBar = makeMesh(
        'lav_led_bar',
        makeRoundedBox(L.oledW * 0.66, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.5),
        matGlow,
        false
    );
    ledBar.position.set(0, L.bodyY - 0.135 * S, L.bodyD * 0.5 + 0.006 * S);
    bodyGroup.add(ledBar);

    // Bottom magnetic contact plate & 3 brass pads
    const botPlate = makeMesh(
        'lav_bottom_contact_plate',
        makeRoundedBox(L.bodyW * 0.62, 0.026 * S, L.bodyD * 0.66, 0.008 * S, 2, 2.5),
        matRubber
    );
    botPlate.position.set(0, L.bodyBotY - 0.004 * S, 0);
    bodyGroup.add(botPlate);

    const padGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0, 0.010 * S]], 10);
    for (const [idx, px] of [-0.065 * S, 0, 0.065 * S].entries()) {
        const pad = makeMesh(`lav_contact_pad_${idx + 1}`, padGeo, matBrass);
        pad.position.set(px, L.bodyBotY - 0.018 * S, 0);
        bodyGroup.add(pad);
    }
    padGeo.dispose();

    // ---- 3. Side Controls (USB-C, REC Button, Knurled Gain Wheel, Power) ----
    const usbcRecess = makeMesh(
        'lav_usbc_recess',
        makeRecessedPanel(0.032 * S, 0.095 * S, 0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+x' }),
        matMetal
    );
    usbcRecess.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyY - 0.09 * S, 0);
    bodyGroup.add(usbcRecess);

    const powerBtn = makeMesh(
        'lav_power_button',
        makeRoundedBox(0.026 * S, 0.072 * S, 0.034 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    powerBtn.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyY + 0.09 * S, 0);
    bodyGroup.add(powerBtn);

    const recCollar = makeMesh(
        'lav_rec_button_collar',
        makeLatheProfile([[0, 0], [0.040 * S, 0], [0.040 * S, 0.022 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]], 14),
        matRecAccent
    );
    recCollar.rotation.z = Math.PI * 0.5;
    recCollar.position.set(-(L.bodyW * 0.5 - 0.006 * S), L.bodyY + 0.11 * S, 0);
    bodyGroup.add(recCollar);

    const recCap = makeMesh(
        'lav_rec_button_cap',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.022 * S, 0.033 * S], [0, 0.033 * S]], 14),
        matRubber
    );
    recCap.rotation.z = Math.PI * 0.5;
    recCap.position.set(-(L.bodyW * 0.5 - 0.004 * S), L.bodyY + 0.11 * S, 0);
    bodyGroup.add(recCap);

    const gainWheel = markNamedPart(makeMesh(
        'lav_gain_wheel',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rWheel, 0], [L.rWheel, 0.034 * S],
            [L.rWheel * 0.86, 0.040 * S], [0, 0.040 * S]
        ], 16)),
        matMetal
    ));
    gainWheel.rotation.z = Math.PI * 0.5;
    gainWheel.position.set(-(L.bodyW * 0.5 - 0.008 * S), L.bodyY - 0.07 * S, 0);
    bodyGroup.add(gainWheel);

    // ---- 4. Top Condenser Capsule, TRS Jack & Acoustic Core ----
    const topBezel = makeMesh(
        'lav_top_bezel',
        makeRoundedBox(L.bodyW * 0.84, 0.034 * S, L.bodyD * 0.78, 0.012 * S, 2, 2.5),
        matMetal
    );
    topBezel.position.set(0, L.bodyTopY + 0.005 * S, 0);
    bodyGroup.add(topBezel);

    const capsuleX = -0.055 * S;
    const capsuleBaseY = L.bodyTopY + 0.014 * S;

    const capsuleCollar = markNamedPart(makeMesh(
        'lav_capsule_collar',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCollar, 0], [L.rCollar, 0.032 * S],
            [L.rCollar * 0.86, 0.046 * S], [L.rCollar * 0.86, 0.060 * S], [0, 0.060 * S]
        ], 18)),
        matBrass
    ));
    capsuleCollar.position.set(capsuleX, capsuleBaseY, 0);
    bodyGroup.add(capsuleCollar);

    const capsuleGrille = markNamedPart(makeMesh(
        'lav_capsule_grille',
        makeLatheProfile([
            [0, 0],
            [L.rCapsule * 0.94, 0],
            [L.rCapsule, 0.035 * S],
            [L.rCapsule, L.capsuleH * 0.68],
            [L.rCapsule * 0.84, L.capsuleH * 0.88],
            [L.rCapsule * 0.45, L.capsuleH * 0.98],
            [0, L.capsuleH]
        ], 20),
        matMetal
    ));
    capsuleGrille.position.set(capsuleX, capsuleBaseY + 0.044 * S, 0);
    bodyGroup.add(capsuleGrille);

    for (const [idx, ry] of [0.072 * S, 0.122 * S].entries()) {
        const ringGeo = new THREE.TorusGeometry(L.rCapsule * 1.02, 0.009 * S, 8, 22);
        const ring = makeMesh(`lav_capsule_trim_ring_${idx + 1}`, ringGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(capsuleX, capsuleBaseY + ry, 0);
        bodyGroup.add(ring);
        ringGeo.dispose();
    }

    // Glowing acoustic status core pivot around capsule neck
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [capsuleX, capsuleBaseY + 0.048 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCollar * 0.92, 0.008 * S, 8, 22);
    const coreRing = makeMesh('lav_acoustic_core_ring', coreRingGeo, matGlow, false);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 3.5mm TRS external lavalier input jack on top-left (+X)
    const jackX = 0.115 * S;
    const jackCollar = makeMesh(
        'lav_trs_jack_collar',
        makeLatheProfile([
            [0, 0], [L.rJack * 1.35, 0], [L.rJack * 1.35, 0.024 * S],
            [L.rJack * 1.10, 0.036 * S], [0, 0.036 * S]
        ], 14),
        matBrass
    );
    jackCollar.position.set(jackX, capsuleBaseY, 0);
    bodyGroup.add(jackCollar);

    const jackBore = makeMesh(
        'lav_trs_jack_bore',
        makeLatheProfile([[0, 0], [L.rJack * 0.65, 0], [L.rJack * 0.65, 0.012 * S], [0, 0.012 * S]], 12),
        matRubber
    );
    jackBore.position.set(jackX, capsuleBaseY + 0.028 * S, 0);
    bodyGroup.add(jackBore);

    // ---- 5. Windscreen Structure Modes (foam_pop | furry_deadcat | bare_grille) ----
    let topTipY = capsuleBaseY + 0.044 * S + L.capsuleH;
    if (windscreen === 'foam_pop') {
        const foamH = L.capsuleH * 1.38;
        const foamMesh = markNamedPart(makeMesh(
            'lav_windscreen_foam',
            makeLatheProfile([
                [0, 0],
                [L.rCollar * 0.92, 0],
                [L.rFoam * 0.95, 0.030 * S],
                [L.rFoam, foamH * 0.42],
                [L.rFoam * 0.96, foamH * 0.72],
                [L.rFoam * 0.72, foamH * 0.92],
                [L.rFoam * 0.34, foamH * 0.99],
                [0, foamH]
            ], 22),
            matFoam
        ));
        foamMesh.position.set(capsuleX, capsuleBaseY + 0.032 * S, 0);
        bodyGroup.add(foamMesh);
        topTipY = capsuleBaseY + 0.032 * S + foamH;
    } else if (windscreen === 'furry_deadcat') {
        const lockRing = makeMesh(
            'lav_deadcat_lock_ring',
            makeLatheProfile([
                [0, 0], [L.rCollar * 1.08, 0], [L.rCollar * 1.08, 0.028 * S], [0, 0.028 * S]
            ], 16),
            matRubber
        );
        lockRing.position.set(capsuleX, capsuleBaseY + 0.030 * S, 0);
        bodyGroup.add(lockRing);

        const deadcatY = capsuleBaseY + 0.165 * S;
        const furCore = markNamedPart(makeMesh(
            'lav_deadcat_core',
            makeSmoothBlob(0.155 * S, { wSeg: 18, hSeg: 14, amp: 0.14, freq: 3.4, scaleX: 1.04, scaleY: 1.08, scaleZ: 1.04, seed: 41 }),
            matFoam
        ));
        furCore.position.set(capsuleX, deadcatY, 0);
        bodyGroup.add(furCore);

        const tuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.92, seed: 73 });
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const elev = (i % 2 === 0) ? 0.038 * S : -0.022 * S;
            const rOff = 0.105 * S;
            const tuft = makeMesh(`lav_deadcat_tuft_${i + 1}`, tuftGeo, matFoam);
            tuft.position.set(
                capsuleX + Math.cos(ang) * rOff,
                deadcatY + elev,
                Math.sin(ang) * rOff
            );
            tuft.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
            bodyGroup.add(tuft);
        }
        tuftGeo.dispose();
        topTipY = deadcatY + 0.175 * S;
    }

    // ---- 6. Back-3/4 Articulated Spring Alligator Clip & Rear Serial Plate ----
    const rearPlate = markNamedPart(makeMesh(
        'lav_rear_plate',
        makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.34, 0.022 * S, 0.008 * S, 2, 2.5),
        matRubber
    ));
    rearPlate.position.set(0, L.bodyY + L.bodyH * 0.24, -(L.bodyD * 0.5 + 0.004 * S));
    bodyGroup.add(rearPlate);

    mountSurfaceDecal('lav_rear_spec_decal', rearPlate, matRearSpec, [L.bodyW * 0.66, L.bodyH * 0.24], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    // Twin hinge knuckles bridged into body back
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(
            `lav_clip_knuckle_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.042 * S, 0.072 * S, 0.076 * S, 0.010 * S, 2, 2.5),
            matMetal
        );
        knuckle.position.set(sx * 0.088 * S, L.clipHingeY, -(L.bodyD * 0.5 + 0.024 * S));
        bodyGroup.add(knuckle);
    }

    const hingePin = makeMesh(
        'lav_clip_hinge_pin',
        makeLatheProfile([[0, -0.125 * S], [0.016 * S, -0.125 * S], [0.016 * S, 0.125 * S], [0, 0.125 * S]], 12),
        matBrass
    );
    hingePin.rotation.z = -Math.PI * 0.5;
    hingePin.position.set(0, L.clipHingeY, L.clipHingeZ);
    bodyGroup.add(hingePin);

    const springGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16);
    const springCoil = makeMesh('lav_clip_spring_coil', springGeo, matMetal);
    springCoil.rotation.y = Math.PI * 0.5;
    springCoil.position.set(0, L.clipHingeY, L.clipHingeZ);
    bodyGroup.add(springCoil);
    springGeo.dispose();

    // Zeroed hinged clip jaw pivot
    const clipJawPivot = markNamedPart(mountPivotAtLocal('clip_jaw_pivot', animGroup, [0, L.clipHingeY, L.clipHingeZ], {
        role: 'hinge_jaw',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 0] }
    }));
    const clipJawOffset = makeOffsetGroup(clipJawPivot, 'clip_jaw_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const jawArm = markNamedPart(makeMesh(
        'lav_clip_jaw_arm',
        makeRoundedBox(0.18 * S, 0.34 * S, 0.034 * S, 0.010 * S, 2, 2.5),
        matMetal
    ));
    jawArm.position.set(0, -0.055 * S, -0.024 * S);
    clipJawOffset.add(jawArm);

    const thumbPad = makeMesh(
        'lav_clip_thumb_pad',
        makeRoundedBox(0.16 * S, 0.095 * S, 0.028 * S, 0.009 * S, 2, 2.5),
        matRubber
    );
    thumbPad.position.set(0, 0.075 * S, -0.044 * S);
    thumbPad.rotation.x = 0.18;
    clipJawOffset.add(thumbPad);

    const gripPad = makeMesh(
        'lav_clip_grip_pad',
        makeRoundedBox(0.15 * S, 0.075 * S, 0.024 * S, 0.007 * S, 2, 2.5),
        matRubber
    );
    gripPad.position.set(0, -0.175 * S, -0.006 * S);
    clipJawOffset.add(gripPad);

    const toothGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.005 * S, 2, 2.4);
    for (const [idx, tx] of [-0.052 * S, 0, 0.052 * S].entries()) {
        const tooth = makeMesh(`lav_clip_tooth_${idx + 1}`, toothGeo, matMetal);
        tooth.position.set(tx, -0.205 * S, 0.006 * S);
        clipJawOffset.add(tooth);
    }
    toothGeo.dispose();

    // ---- 7. Sockets & Analytical Physics Collider ----
    addSocket('label_anchor', animGroup, [0, topTipY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('clip_mount', animGroup, [0, L.clipHingeY - 0.14 * S, L.clipHingeZ - 0.055 * S], [0, Math.PI, 0], { provides: 'prop_small' });

    addAutoCollider(animGroup, { name: 'col_lav_mic_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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